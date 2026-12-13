# 播客 → SVG 自动化工作流

当 Cursor Automation 通过 Webhook 收到小宇宙播客链接后，严格按本文档逐步骤执行。**不要跳过或合并任何步骤。**

```
Task Progress:
- [ ] 1. 浏览器提取音频 URL（CDP 获取 audio src）
- [ ] 2. 下载音频（curl -L -o）
- [ ] 3. 安装依赖（ffmpeg + openai-whisper，仅首次）
- [ ] 4. Whisper 转录（--model small --language Chinese）
- [ ] 5. 读取转录稿并总结
- [ ] 6. 生成 SVG（Node .mjs + svg-auto-height.mjs）
- [ ] 6.5 生成语音讲解（edge-tts，从 SVG 提取旁白 → MP3）
- [ ] 6.6 生成 HTML 版本（scripts/svg-to-html.py，SVG 保持不变）
- [ ] 6.7 生成英文双语学习版（可选：en-content JSON → generate_en_html.py / generate_en_audio.py）
- [ ] 7. 更新 index.json
- [ ] 7.5 记忆宫殿入住（见 Step 8.5：写记忆钩子 → scripts/build_palace.py）
- [ ] 8. Git 提交并推送到 main（**必须**，Pages 才能展示）
- [ ] 9. 清理临时文件
```

### CDN 访问限流

- 对 Xiaoyuzhou FM CDN 音频下载的 curl 请求实行全局限流：两次请求的开始时间必须相隔至少 **30 秒**。
- 下载失败（网络错误、403、429 等）时，不得立即重试；每次重试同样等待至少 30 秒，最多 3 次。达到上限后写入含 `"error": true` 的索引条目并停止。
- 禁止并发处理多个播客 URL。

---

## 入口

Webhook payload 格式：

```json
{
  "url": "https://www.xiaoyuzhoufm.com/episode/6a2be5da43a22a695582ad20",
  "date": "2026-06-22"
}
```

| 字段 | 必填 | 说明 |
|------|------|------|
| `url` | 是 | 小宇宙播客链接 |
| `date` | 否 | 前端展示日期，格式 `YYYY-MM-DD`；**未提供时使用当天日期**（服务器本地时区） |

从 payload 中提取 `url` 字段。若缺失，记录错误并结束。

`date` 字段用于 Step 8 写入 `index.json`，时间轴页 `timeline.html` 按此日期分组展示（时间轴、日历打点均读取该字段，**不是**文件生成时间或播客发布时间）。

---

## Step 1：浏览器提取音频 URL

小宇宙的音频 URL 在 `<audio>` 标签内，需用浏览器打开页面提取。

```bash
# 1.1 浏览器打开页面
browser_navigate → {url}

# 1.2 CDP 提取 audio src
browser_cdp: Runtime.evaluate 执行:
document.querySelector('audio')?.src || document.querySelector('audio source')?.src

# 1.3 同时提取播客标题
browser_cdp: Runtime.evaluate 执行:
document.querySelector('.episode-title, h1')?.textContent?.trim()
```

获取到 audio_url 和 title 后进入下一步。若未找到音频链接，记录失败项并结束。

---

## Step 2：下载音频

对 Xiaoyuzhou FM CDN 的 curl 请求必须通过全局节流器，保证与上一次请求相隔至少 30 秒。每次 curl 请求前执行：

```bash
node rate-limit.mjs
curl -L -o "~/Projects/audio-workshop/{slug}.m4a" "{audio_url}" --progress-bar
```

- `{slug}`：从标题提取英文/拼音关键词，≤30 字符，不含空格和特殊字符
- 示例：`curl -L -o "~/Projects/audio-workshop/spacex_history_podcast.m4a" "https://media.xyzcdn.net/xxx.m4a"`

**文件名统一规则（重要）**：本仓库所有播客总结必须统一为 `{slug}-总结.svg`，禁止 `-播客总结.svg`、`-内容总结.svg` 等变体。生成脚本、音频播放器、HTML 转换均以 `-总结` 后缀推导路径；变体会导致语音/HTML 无法关联（历史遗留 `SpaceX开发史-播客总结.svg` 已特殊兼容，新条目不要再用）。

若下载失败（网络错误、403、429 等），重试最多 3 次；每次重试前也必须执行 `node rate-limit.mjs`，不得立即重试。达到上限后写入含 `"error": true` 的索引条目并停止。

---

## Step 3：安装依赖

仅首次运行需要，已安装则跳过：

```bash
# 检查 ffmpeg
which ffmpeg || brew install ffmpeg

# 检查 whisper
python3 -c "import whisper" 2>/dev/null || pip3 install --user openai-whisper

# 设置 PATH
export PATH="$PATH:/Users/chenzhiheng/Library/Python/3.9/bin"
```

---

## Step 4：Whisper 转录

推荐用 `scripts/transcribe_one.py`（faster-whisper small），超长音频用 `scripts/transcribe_tiny.py`：

```bash
cd ~/Projects/audio-workshop
python3 scripts/transcribe_one.py {slug} 4          # 默认 small
python3 scripts/transcribe_one.py {slug} 4 --force # 强制重跑
python3 scripts/transcribe_tiny.py zhang_ailing_analysis  # 11h 等超长
```

**模型选择**：

| 模型 | 中文质量 | 速度 | 适用 |
|------|---------|------|------|
| tiny | 一般 | 极快 | 超长预览 / 11h+ |
| **small** | 较好 | 中等(~1h 音频≈1.5h) | **默认** |
| medium | 很好 | 慢(~1h 音频≈4h) | 高质量需求 |

转录产物（四件套，由 `scripts/transcript_format.py` 统一格式化）：

| 文件 | 内容 |
|------|------|
| `{slug}.txt` | **主阅读稿**：每段 `[MM:SS - MM:SS]` 时间头 + 中文标点正文；停顿 ≥1.2s 空行分段 |
| `{slug}.srt` | 逐句字幕（含毫秒时间轴） |
| `{slug}.vtt` | WebVTT 字幕 |
| `{slug}.json` | 分段 JSON（`start` / `end` / `text`） |

`txt` 示例：

```text
[00:00 - 00:18]
大家好，欢迎来到逛街专家，我是盈露。

[00:19 - 01:05]
我们今天非常荣幸请来了一位飞行嘉宾……
```

**批量转录并发管理（关键经验）**：

- 禁止裸跑多条 `whisper` 并行命令——CPU 争抢会拖慢所有任务，甚至因内存不足导致进程僵死（CPU 时间不再增长、无输出）。
- 批量场景用 `transcribe_manager.py`（保持并发 ≤2，自动跳过已完成、记录每任务日志）。
- 判断进程是否僵死：看 `ps -o time=` 的 CPU 累计时间是否持续增长，而非瞬时 `%CPU`。僵死进程需 `kill -9` 后由 manager 重启。
- 单条命令超时是正常现象（small 模型 ~1h 音频 ≈ 1.5-2h CPU 时间），不要在转录中途重启机器。

---

## Step 5：读取转录稿并总结

读取 `{slug}.txt` 转录稿全文，按以下规则分析。

### 必须包含（继承 web-to-svg）

1. **不罗列名词**：每张卡片回答「在讲什么 → 关键理解 → 与其他概念关系 → 怎么用 → 原文依据」
2. **行动清单**：可立刻执行的 3-5 件事
3. **避坑总结**：原文提到的陷阱/误区/不要做的事
4. **对比分析**：多概念/观点并列时做横向对比表
5. **方法边界**：每种方法/观点的适用上下限

### 播客特有处理

- **标注时间戳关键节点**（Outline 章节）：如 `[02:15] SpaceX 早期融资困境`
- **区分「嘉宾观点」与「主持人提问」**：使用 `.speaker-guest` `.speaker-host` 标签
- **保留有争议的讨论点**，标注各方立场
- **提取关键金句**：用 `.quote` 样式框标注

---

## Step 6：生成 SVG

在仓库根目录创建 `generate-{slug}.mjs` 脚本。**必须使用 `svg-auto-height.mjs` 的 `buildSvg` 函数。**

### 脚本模板

```javascript
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'docs', '{slug}-总结.svg');

const CSS = `/* 见下方完整 CSS */`;

const body = `<!-- 见下方 body 区模板 -->`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
```

### body 区模板

```html
<div class="container">

<!-- 文首区：标题 + 标签 + 一句话概括 + 时间轴 -->
<h1>{播客标题}</h1>
<div class="meta">
  <span class="tag tag-blue">播客</span>
  <span class="tag tag-purple">{主题标签}</span>
  <span class="tag tag-orange">{时长}</span>
</div>
<div class="summary-line">{一句话概括}</div>

<!-- 关键时间轴 -->
<div class="timeline">
  <h3>关键时间轴</h3>
  <div class="timeline-item">
    <span class="timeline-time">00:00</span>
    <span class="timeline-text">开场介绍：主题引出</span>
  </div>
  <div class="timeline-item">
    <span class="timeline-time">12:30</span>
    <span class="timeline-text">核心章节1：...</span>
  </div>
  <!-- 更多时间节点 -->
</div>

<!-- 文首核心概念关系图 -->
<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram"><!-- 节点+箭头 --></div>
</div>

<!-- 认知纠偏（如有） -->
<div class="correction">
  <h3>⚠ 常见误解 / 认知纠偏</h3>
  <p>{纠偏内容}</p>
</div>

<!-- 正文卡片区（按章节分组） -->
<div class="section">
  <h2 class="sec-title">{章节标题}</h2>

  <!-- 概念拆解卡（模板 A） -->
  <div class="card">
    <h3>{概念名称}</h3>
    <p><b>核心机制：</b>用 2-3 句大白话解释</p>
    <p><b>关键理解：</b>为什么这样</p>
    <p><b>典型场景：</b>什么时候用</p>
    <div class="relation">相关概念：和 X 的区别/联系</div>
    <div class="highlight">原文依据：转录稿关键句</div>
  </div>

  <!-- 嘉宾观点卡 -->
  <div class="card card-purple">
    <h3>
      <span class="speaker speaker-guest">嘉宾观点</span>
      {观点摘要}
    </h3>
    <p>{详细阐述}</p>
    <div class="quote">"{嘉宾原话}"</div>
  </div>

  <!-- 避坑清单卡（模板 C） -->
  <div class="card card-orange">
    <h3>⚠ {坑名}</h3>
    <p><b>原因：</b>为什么会踩</p>
    <div class="pitfall">嘉宾说法：{原话}</div>
    <p><b>解法：</b>怎么避免或修复</p>
    <p><b>严重程度：</b>致命 / 小心 / 可忽略</p>
  </div>
</div>

<!-- 多观点对比表（模板 D/E） -->
<div class="card">
  <h3>观点对比</h3>
  <table>
    <tr><th>维度</th><th>嘉宾观点</th><th>主流观点</th><th>一句话结论</th></tr>
    <tr><td>...</td><td>...</td><td>...</td><td>...</td></tr>
    <tr><td>...</td><td>...</td><td>...</td><td>...</td></tr>
    <tr><td>...</td><td>...</td><td>...</td><td>...</td></tr>
  </table>
</div>

<!-- 心法/原则卡（模板 F） -->
<div class="card card-purple">
  <h3>💡 心法：{原则}</h3>
  <p><b>为什么重要：</b>反面案例</p>
  <div class="quote">播客金句</div>
  <div class="action">怎么落地：具体操作</div>
  <p><b>适用边界：</b>什么情况例外</p>
</div>

<!-- 结论区：三段式 -->
<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>要点1</li>
    <li>要点2</li>
    <li>要点3</li>
    <li>要点4</li>
    <li>要点5</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>可立刻做的具体操作1</li>
    <li>可立刻做的具体操作2</li>
    <li>可立刻做的具体操作3</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>以前认为…… 现在理解了……</p>
</div>

</div>
```

### 完整 CSS（必须使用）

```css
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
.container{max-width:1200px;margin:0 auto}
h1{font-size:36px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px}
h2{font-size:26px;font-weight:700;color:#1e40af;margin:32px 0 16px;padding-bottom:8px;border-bottom:2px solid #e2e8f0}
h3{font-size:20px;font-weight:700;color:#334155;margin-bottom:12px}
p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
ul,ol{padding-left:24px;margin:8px 0}
li{font-size:15px;line-height:1.8;color:#475569;margin-bottom:6px}
.tag{display:inline-block;padding:4px 14px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px}
.tag-blue{background:#dbeafe;color:#1e40af}
.tag-green{background:#d1fae5;color:#065f46}
.tag-orange{background:#ffedd5;color:#9a3412}
.tag-purple{background:#ede9fe;color:#6b21a8}
.tag-red{background:#fee2e2;color:#991b1b}
.tag-gray{background:#f1f5f9;color:#64748b}
.meta{margin:12px 0 20px}
.summary-line{font-size:18px;line-height:1.7;color:#334155;padding:20px 24px;background:#fff;border-radius:12px;border-left:4px solid #3b82f6;margin-bottom:20px;box-shadow:0 2px 12px rgba(0,0,0,0.04)}
.timeline{background:#fff;border-radius:16px;padding:24px 28px;margin-bottom:24px;box-shadow:0 2px 12px rgba(0,0,0,0.04)}
.timeline h3{color:#1e40af;margin-bottom:12px}
.timeline-item{display:flex;align-items:baseline;padding:8px 0;border-bottom:1px solid #f1f5f9}
.timeline-time{font-size:14px;font-weight:700;color:#3b82f6;min-width:70px;font-variant-numeric:tabular-nums}
.timeline-text{font-size:15px;color:#475569}
.map{background:#fff;border-radius:20px;padding:36px;margin-bottom:28px;box-shadow:0 4px 24px rgba(0,0,0,0.06)}
.map h2{font-size:24px;margin-top:0;border-bottom:none;padding-bottom:0}
.diagram{display:flex;align-items:center;justify-content:center;gap:20px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:16px;padding:20px 28px;text-align:center;min-width:160px;font-weight:700;font-size:16px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.arrow{font-size:24px;color:#94a3b8}
.correction{background:linear-gradient(135deg,#fef3c7,#fef9c3);border-left:4px solid #f59e0b;padding:20px 24px;border-radius:12px;margin-bottom:24px}
.correction h3{color:#92400e;margin-bottom:8px}
.correction p{color:#92400e;font-size:15px}
.section{margin-bottom:32px}
.sec-title{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:16px;padding-left:16px;border-left:4px solid #3b82f6}
.card{background:#fff;border-radius:16px;padding:32px;margin-bottom:20px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card.card-green{border-left-color:#10b981}
.card.card-orange{border-left-color:#f59e0b}
.card.card-purple{border-left-color:#8b5cf6}
.card h3{font-size:20px;font-weight:700;color:#1e40af;margin-bottom:12px}
.card p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#92400e;border-left:4px solid #f59e0b}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#64748b;border-left:4px solid #cbd5e1;font-style:italic}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#991b1b;border-left:4px solid #ef4444}
.card .action{background:#eff6ff;padding:12px 16px;border-radius:10px;margin:12px 0;font-size:15px;color:#1e40af;border-left:4px solid #3b82f6}
.speaker{display:inline-block;font-size:13px;font-weight:600;padding:2px 10px;border-radius:12px;margin-right:8px}
.speaker-host{background:#dbeafe;color:#1e40af}
.speaker-guest{background:#ede9fe;color:#6b21a8}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}
th{background:#f1f5f9;padding:12px 16px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 16px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
tr:nth-child(even) td{background:#fafbfc}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:32px}
.conclusion h2{font-size:26px;font-weight:800;margin-top:0;margin-bottom:16px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.2);color:#fff}
.conclusion h3{font-size:18px;font-weight:700;color:rgba(255,255,255,0.9);margin:20px 0 10px}
.conclusion p,.conclusion li{color:rgba(255,255,255,0.9);font-size:15px}
.footer{text-align:center;color:#94a3b8;font-size:13px;padding:32px 0 16px}
.source-link{color:#3b82f6;font-size:14px;text-decoration:none;margin-bottom:24px;display:inline-block}
@media (max-width:640px){body,.container{padding:16px 12px!important}.container{max-width:100%!important}h1{font-size:24px!important}h2,.sec-title{font-size:18px!important}h3{font-size:16px!important}p,li{font-size:14px!important}.summary-line{font-size:15px!important;padding:14px 16px!important}.map,.card,.timeline{padding:16px!important;margin-bottom:16px!important}.map h2{font-size:18px!important}.diagram{gap:10px!important;padding:10px 0!important}.node{min-width:100px!important;padding:12px 16px!important;font-size:13px!important}.arrow{font-size:18px!important}.conclusion{padding:20px!important}.footer{padding:20px 0 12px!important}}
```

### 运行

```bash
node generate-{slug}.mjs
```

**Node 路径**：优先 `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node`。

### XML 避坑

- HTML 注释中禁止连续双连字符 `--`
- 文本中裸 `<` 必须转义为 `&lt;`
- `buildSvg` 已内置 `fixSvgXml()` 修复 `&` 和 `<br/>`

---

## Step 6.5：生成语音讲解（edge-tts）

从刚生成的 SVG 提取结构化旁白，合成自然中文 MP3（与 daily-algo 同款 `zh-CN-XiaoxiaoNeural`）。

```bash
pip install -r requirements.txt   # 首次：edge-tts
python3 scripts/generate_svg_audio.py docs/{slug}-总结.svg
```

产出：
- `docs/audio/{slug}.mp3` — 网页播放器使用
- `docs/audio/{slug}.txt` — 旁白稿备份

首页通过 `viewer.html?f={slug}-总结.svg` 播放，优先加载 MP3，**不使用**浏览器 SpeechSynthesis。

批量补全历史条目：

```bash
python3 scripts/generate_svg_audio.py --missing
python3 scripts/generate_svg_audio.py --pregnancy   # 孕期全攻略专题
```

跳过语音：`--skip-audio`（若 generate 流程集成时）

---

## Step 6.6：生成 HTML 版本（SVG 保持不变）

SVG 不变的前提下，为每篇播客总结另生成一份独立 HTML（相同内容，含顶栏 / 音频播放器 / SVG 版切换，自动适配移动端）。

```bash
python3 scripts/svg-to-html.py            # 全部 docs/*.svg（排除 topics/）
python3 scripts/svg-to-html.py foo-总结.svg   # 单篇
```

产出：`docs/{slug}-总结.html`（与 SVG 同名不同扩展名）。

- 时间轴卡片与宫殿位点详情自动出现「HTML 版」链接（`timeline.html` / `palace/ui.js` 由 `filename.replace(/\.svg$/i, '.html')` 推导，无需改 index.json）
- HTML 内顶部工具栏提供「SVG 版 ↗」回链到 `viewer.html?f=...svg`
- 若 `docs/audio/{slug}.mp3` 存在则自动内嵌播放器
- 孕期专题（topics/）不在此范围

**音频路径推导（三处必须一致，勿单独改动）**：

| 位置 | 规则 |
|------|------|
| `viewer.html` `normalizedAudioUrl()` | 去掉文件名尾 `-(?:播客)?总结` → `audio/{slug}.mp3` |
| `scripts/generate_svg_audio.py` `svg_to_audio_path()` | 同上 |
| `scripts/svg-to-html.py` `svg_to_audio_path()` | 同上 |

修改任一处的推导逻辑时，必须同步其余两处。批量补语音用 `--missing`（会自动扫描 docs/ 根目录所有 `-(?:播客)?总结.svg`）。

---

## Step 6.7：生成英文双语学习版（可选）

借鉴 `language_paraphrase` 项目的场景式学习卡形态：把播客知识总结做成**中英对照 + 表达提示 + Paraphrase + 今日可练/避坑/认知转变**的双语学习页，英文朗读用 edge-tts en-US。

### 三件套（内容 / HTML / 音频）

| 工具 | 作用 |
|------|------|
| `scripts/en_scaffold.py` | 从中文 HTML 自动提取结构，生成 `en-content/{slug}.json` 骨架（中文内容 + 空英文字段） |
| `scripts/generate_en_html.py` | 读 `en-content/{slug}.json` → 生成 `docs/{slug}-en.html`（场景式双语学习页，含中/EN 切换、场景地图、逐句中英对照、可点击发音、中文语音讲解按钮） |
| `scripts/generate_en_audio.py` | 读 `en-content/{slug}.json` → 生成 `docs/audio/en/{slug}/s{N}.mp3`（场景整段）+ `s{N}-{idx}.mp3`（逐句）+ `practice-{idx}.mp3`（练习） |

### 标准流程

```bash
# 1. 生成骨架（首次 / 重新生成结构）
python3 scripts/en_scaffold.py {slug}

# 2. AI 填充英文字段（title_en / summary_en / 场景 en+note / paraphrase / practice / pitfalls / shifts）
#    参考高质量范例 en-content/supermarket-choice.json，只填不增删场景与句子

# 3. 生成英文版 HTML + 音频
python3 scripts/generate_en_html.py {slug}
python3 scripts/generate_en_audio.py {slug}

# 4. 标记首页入口（index.json 加 "en": true + title_en；中文 HTML 自动出现 EN 按钮）
python3 scripts/svg-to-html.py "docs/{slug}-总结.svg"
```

### 内容 JSON 结构（与 `en-content/supermarket-choice.json` 完全一致）

| 字段 | 说明 |
|------|------|
| `slug` / `title` / `date` / `platform` / `duration` / `source_url` | meta，来自 index.json |
| `title_en` | 英文标题（AI 填） |
| `eyebrow` | 英文主题分类 |
| `summary_cn` / `summary_en` | 一句话概括（中 / 英） |
| `scenes[]` | 每个场景：`title_cn`/`title_en`/`context`(情境+语域)/`speak`(整段英文口播)/`sentences[]`(每条含 `cn`/`en`/`note` 表达提示)/`paraphrase[]`(intent+phrases+chunks+usage) |
| `practice[]` | 4 条 `{cn, en}` 今日可练 |
| `pitfalls[]` | 4 条 `{wrong, right, why}` 中式英语避坑 |
| `shifts[]` | 3 条 `{before, after}` 认知转变 |
| `voice` / `audio_dir` | 保留默认，勿改 |

### 质量要求

- 英文口语优先，非逐字直译；每句至少 1 条 `表达提示`（关键术语中英对译 + 语境）
- 每个场景 2-4 组 Paraphrase（同义替换说法 + chunks + 场合标注）
- `speak` 为拼接该场景英文句的自然口播段落，专有名词/数字写全
- 首页入口：仅 `index.json` 中 `"en": true` 的条目显示「🌐 EN 双语版」链接，避免 404

### 批量处理

全部 106 篇已生成骨架（`en-content/*.json`）。批量时按 10 篇/批，AI 填充后依次运行生成脚本；英文音频每篇约 25-30 个 MP3（edge-tts），注意勿并发过多避免限流。

---

## Step 7：质量自检

- [ ] 每张卡片能回答"在问什么、关键理解、怎么用"
- [ ] 至少包含 1 处落地建议（可执行的操作步骤）
- [ ] 至少包含 1 处避坑总结（不该做什么）
- [ ] 涉及多方法时有选型/决策表
- [ ] 每个概念都说明了适用边界
- [ ] 多概念间有对比表（如有 2+ 概念）
- [ ] 文首有核心脉络关系图
- [ ] 结论区有三段式（总结 + 行动清单 + 认知转变）
- [ ] 有时间轴关键节点
- [ ] 区分了嘉宾观点与主持人提问
- [ ] SVG 高度正常、XML 无错配标签
- [ ] 生成后运行 `node scripts/fix-svg-heights.mjs docs/{slug}-总结.svg` 确认无截断（或在 viewer 中滚动到底部检查结论区）

---

## Step 8：更新 index.json

读取 `docs/index.json`，将新总结追加到数组开头。

```json
{
  "date": "YYYY-MM-DD",
  "filename": "slug-总结.svg",
  "title": "播客标题",
  "summary": "一句话摘要，≤120字",
  "tags": ["商业", "科技"],
  "url": "https://www.xiaoyuzhoufm.com/episode/原始ID",
  "duration": "3小时01分",
  "svg_height": 12620
}
```

**字段说明**：
- `date`：展示日期 `YYYY-MM-DD`。优先使用 Webhook payload 的 `date`；未提供则用**当天日期**（`date +%Y-%m-%d`）。时间轴页 `timeline.html` 的时间轴与日历均读取此字段
- `filename`：SVG 文件名（在 docs/ 目录下）
- `title`：播客标题
- `summary`：摘要（120 字内）
- `tags`：标签数组（2-4 个）
- `url`：原始播客链接
- `duration`：音频时长
- `svg_height`：SVG 高度像素值（由 `buildSvg` / `fix-svg-heights.mjs` 自动测量，约为内容高度 + 48px）

若失败，记录失败项：

```json
{
  "date": "YYYY-MM-DD",
  "title": "（失败）原始URL",
  "summary": "处理失败",
  "tags": [],
  "url": "https://原始链接",
  "duration": "",
  "error": true,
  "error_message": "具体错误原因"
}
```

---

## Step 8.5：记忆宫殿入住（palace.json）

首页 `index.html` 是 3D 记忆宫殿，房间与位点由 `docs/palace.json` 维护。新条目写入 `index.json` 后必须让它「入住」宫殿。

先读总结，给每个新条目写记忆钩子（一句 ≤18 字的荒诞画面，比如「学生偷抄老师答案却永远考不过老师」），按内容指定房间：

```bash
cat > /tmp/hooks.json <<'JSON'
{
  "{slug}-总结.svg": { "hook": "一句荒诞画面", "room": "food" }
}
JSON
python3 scripts/build_palace.py --hooks /tmp/hooks.json
```

脚本行为：
- 新条目放进 `room` 指定的房间；不写 `room` 时按 `palace.json` 里各房间的 `keywords` 匹配（`timeline.html` 的主题筛选也读这一份），都不命中就进杂物间 `misc`
- 追加到房间的下一个空位点，并分配永久编号 `no`；房间满 72 格自动在旁边开「II」隔间，由母房间直接开门连通
- **已有位点、编号、钩子、关系线、必记 3 条一律不动**（空间记忆不能挪），重复运行结果不变；`room` 只对首次放置生效
- 没提供钩子的新位点会写入 `【待补】标题` 占位，输出里 `pending_hooks` 提示数量，补写后再带 `--hooks` 跑一次即可

房间 id：`hall` 入口大厅（专栏）· `tech-ai` · `auto` · `business` · `photo` · `travel` · `culture` · `growth` · `health` · `food` · `society` · `home` · `misc` 杂物间，以及之后新开的房间（以 `palace.json` 的 `route` 为准）。

### 新类别：杂物间是孵化器

杂物间只是暂存区，条目可以搬走。输出里出现这两类提示时，**必须在最终回复里告诉用户**：

- `? 进了杂物间：标题`：该条没有对口房间
- `* 建议新开房间：杂物间里有 N 条带「标签」标签`：同一标签积累到 3 条，值得单开一间

用户确认开新房间后，一条命令完成开房间和搬家（杂物间里命中新关键词的条目自动搬进去）：

```bash
python3 scripts/build_palace.py --new-room acg --name "动漫·ACG 放映厅" --theme cinema --keywords 动漫,番剧,海贼王
```

- 新房间接在路线末尾，网格紧挨上一间并修好走廊；前端按 `theme` 名字自动配色，不用改代码
- 然后在 `palace.json` 里给新房间写 `must_remember`（必记 3 条）
- 给已有房间补了关键词后，可用 `--rehome-misc` 把杂物间里能归类的条目搬走
- 单条分错房间：`--move "{slug}-总结.svg=food"`（显式人工纠正，会改变该条位置，慎用于已熟悉的旧条目）

可选：在 `palace.json` 的 `links` 里补 1-2 条关系线（`type` 取 `因果` / `对立` / `延伸`）：

```json
{ "from": "{slug}-总结.svg", "to": "已有条目-总结.svg", "type": "延伸", "note": "一句话说明关系" }
```

检查：`python3 scripts/build_palace.py --check` 退出码为 0（无未入住条目），且输出 `pending_hooks=0`。

---

## Step 9：Git 提交与推送到 main（**必须**）

> **此步骤不可跳过。** GitHub Pages 从 `main` 分支的 `docs/` 目录部署，只有推送到 `main` 后首页才能展示新内容。

### 9.1 确认当前分支并提交

开始前确认当前分支：

```bash
git checkout main
git pull origin main
```

**分支策略（两种，按场景选择）：**
- **单条 / 小批量（Automation 默认）**：直接在 `main` 上开发并提交。本项目实际运行中（含 GitHub Actions 重触发）均采用此方式，用户明确要求"提交到 main"。推送前务必 `git pull --rebase origin main` 避免分叉。
- **批量改造 / 高风险变更**：走 `cursor/{slug}` 开发分支，`git merge` 后推送 `main`（见 9.2-9.3）。

提交变更：

```bash
git add docs/{slug}-总结.svg docs/{slug}-总结.html docs/index.json docs/palace.json
git commit -m "podcast: summarize {播客标题}"
```

**转录稿必须归档保存到 git（硬性要求）**：`{slug}.txt` 是唯一完整保留播客内容的地方（原始音频清理后即不可再转录），每次提交都必须把全部转录归档到 `docs/transcripts/` 并提交，禁止只提交总结产物而遗漏转录。

```bash
python3 scripts/build_transcripts_index.py   # 归档根目录 txt/srt/vtt/json → docs/transcripts/ 并生成 docs/transcripts-index.json
git add docs/transcripts/{slug}.{txt,srt,vtt,json} docs/transcripts-index.json
```

- 若该篇为新转录：`build_transcripts_index.py` 会把 `{slug}.txt` 复制进 `docs/transcripts/` 并重建索引
- 若根目录已有该篇但未归档：脚本会补齐复制
- 语音产物（`docs/audio/{slug}.mp3` / `.txt`）单独一个 commit，或与 SVG 同 commit 均可（参考历史：批量总结与 voiceovers 曾分两个 commit）

### 9.2 分支流程（仅批量改造 / 高风险变更时）

```bash
git checkout -B "{dev-branch}"
git add docs/...
git commit -m "podcast: summarize {播客标题}"
git pull --rebase origin main
git push -u origin "{dev-branch}"
```

### 9.3 合并到 main 并推送（仅分支流程）

```bash
git checkout main
git pull origin main
git merge "{dev-branch}"
git push -u origin main
```

> 直接提交 `main` 时跳过 9.2-9.3，改为：`git add ... && git commit && git pull --rebase origin main && git push origin main`。

### 9.4 重试策略

网络失败按 4、8、16、32 秒退避重试。`git pull --rebase origin main` 或 `git merge` 出现冲突时，解决冲突后重新自检再继续推送。

**要求：**
- 最终发布目标是 `origin/main`。禁止以"已推送到开发分支"代替合并到 `main`。
- 推送前确认 `docs/index.json` 与 `docs/{slug}-总结.svg`、`docs/{slug}-总结.html`（若有语音则含 `docs/audio/{slug}.mp3` / `.txt`）均已纳入提交
- 开发分支可以保留也可以后续清理

---

## Step 10：清理

```bash
# 删除生成脚本
rm generate-{slug}.mjs

# 可选：删除原始音频文件节省空间（转录稿必须保留，且已归档到 docs/transcripts/ 并随 git 提交）
# rm {slug}.m4a
```

---

## 完成

变更已推送到 `main` 后，GitHub Pages 会自动部署（约 1 分钟内生效）。

- 首页（3D 记忆宫殿）：`https://chenzhiheng.cn/audio-workshop/`，可用 `#f={slug}-总结.svg` 直达新位点
- 时间轴：`https://chenzhiheng.cn/audio-workshop/timeline.html`

**验收：** 打开时间轴页确认新条目与 SVG 链接可访问，打开宫殿直达链接确认位点与钩子正确；若未出现，检查是否已 push 到 `main` 而非仅停留在 feature 分支。

---

## 产出文件清单

| 文件 | 说明 |
|------|------|
| `{slug}.m4a` | 原始音频（清理时可删） |
| `{slug}.txt` | 纯文本转录稿（**必须归档到 `docs/transcripts/` 并提交**） |
| `{slug}.srt` | SRT 字幕 |
| `{slug}.vtt` | WebVTT 字幕 |
| `{slug}.json` | 分段 JSON（`start` / `end` / `text`） |
| `docs/transcripts/{slug}.txt` | 转录主稿归档（带时间戳段落，供阅读页加载） |
| `docs/transcripts/{slug}.srt` | SRT 归档副本 |
| `docs/transcripts/{slug}.vtt` | VTT 归档副本 |
| `docs/transcripts/{slug}.json` | JSON 归档副本 |
| `docs/transcripts-index.json` | 转录搜索索引（含 slug/title/author/words/file，需提交） |
| `docs/palace.json` | 记忆宫殿房间 / 位点 / 钩子 / 关系线（`scripts/build_palace.py` 增量维护，需提交） |
| `docs/{slug}-总结.svg` | 内容总结长图 |
| `docs/{slug}-总结.html` | 独立 HTML 版（`scripts/svg-to-html.py` 生成） |
| `docs/{slug}-en.html` | 英文双语学习版（可选，`scripts/generate_en_html.py` 生成） |
| `docs/audio/{slug}.mp3` | edge-tts 语音讲解 |
| `docs/audio/{slug}.txt` | 语音旁白稿备份 |
| `docs/audio/en/{slug}/` | 英文版音频目录：场景整段 `s{N}.mp3` + 逐句 `s{N}-{idx}.mp3` + 练习 `practice-{idx}.mp3`（可选） |
| `en-content/{slug}.json` | 英文版内容数据（可选，需提交以支持重新生成） |

**工作区辅助脚本**（`download_batch.mjs` / `transcribe_manager.py`）：批量下载与并发转录工具，未纳入 git 跟踪，属于本地操作工具。

---

## 约束

- 仅处理小宇宙（xiaoyuzhoufm.com）链接
- 不修改非 `docs/` 目录的文件（`generate-{slug}.mjs` 除外，用完删除；根目录 `{slug}.txt` 转录稿仅用于归档到 `docs/transcripts/`，归档完成后可删除）
- 不修改 `.gitignore`（转录白名单 `!/*.txt`、`!docs/transcripts/*.txt`、`!docs/transcripts-index.json` 已内置，无需改动）
- 每个 URL 只处理一次（检查 `index.json` 中是否已存在相同 `url` 的条目）
- 严禁使用 `rsvg-convert` 或 Inkscape 渲染 SVG
- **必须将产出推送到 `main` 分支**，否则 GitHub Pages 无法展示，视为任务未完成
