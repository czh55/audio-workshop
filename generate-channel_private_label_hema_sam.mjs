import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'docs', 'channel_private_label_hema_sam-总结.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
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
.card.card-red{border-left-color:#ef4444}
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
.footer{text-align:center;color:#94a3b8;font-size:13px;padding:32px 0 16px}`;

const body = `<div class="container">

<h1>78. 当盒马山姆大卖自有品牌，渠道和品牌是敌是友？</h1>
<div class="meta">
  <span class="tag tag-blue">商业有厘头</span>
  <span class="tag tag-purple">渠道自有品牌</span>
  <span class="tag tag-orange">约63分钟</span>
  <span class="tag tag-green">Patrick / 小路</span>
  <span class="tag tag-gray">嘉宾 Sparkle · 益普索</span>
</div>

<div class="summary-line">
<strong>一句话概括：</strong>渠道握着货架、数据与柔性供应链，把自有品牌做成「裁判员兼运动员」——比品牌更便宜约四成到半价，却不必死磕所有品类；品牌方只能在「加入代工 / 差异化专供 / 等死」间做一渠一策，而经济下行正把这场博弈推向加速带。
</div>

<div class="timeline">
  <h3>时间轴（Show Notes）</h3>
  <div class="timeline-item"><span class="timeline-time">00:39</span><span class="timeline-text">逛盒马 / 山姆 / 奥乐齐：满眼自有品牌（奥乐齐可达八成以上）</span></div>
  <div class="timeline-item"><span class="timeline-time">07:07</span><span class="timeline-text">渠道推自有品牌：差异化、利润率、价格控制权与数据优势</span></div>
  <div class="timeline-item"><span class="timeline-time">10:38</span><span class="timeline-text">为何更便宜：省营销费 + 进场促销费，常卖到对标品六成甚至半价</span></div>
  <div class="timeline-item"><span class="timeline-time">17:37</span><span class="timeline-text">哪些品类易被替代 / 哪些相对安全</span></div>
  <div class="timeline-item"><span class="timeline-time">27:22</span><span class="timeline-text">包装模仿：法律灰色带——「有联想但不误导」</span></div>
  <div class="timeline-item"><span class="timeline-time">32:40</span><span class="timeline-text">品牌三条路：加入代工 / 差异化专供 / 等死（山姆还有专属品牌第四路）</span></div>
  <div class="timeline-item"><span class="timeline-time">51:48</span><span class="timeline-text">敢把销售命脉交给渠道吗？集中度与渠道风险</span></div>
  <div class="timeline-item"><span class="timeline-time">55:34</span><span class="timeline-text">经济下行助推逆势增长；中国占比仍低，天花板约 10–20%</span></div>
</div>

<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram">
    <div class="node">渠道强势<br/><small>货架 · 数据 · 柔性供应链</small></div>
    <div class="arrow">→</div>
    <div class="node node-green">自有品牌<br/><small>高毛利 · 半价感 · 粘客</small></div>
    <div class="arrow">→</div>
    <div class="node node-orange">品牌三路径<br/><small>代工 / 专供 / 差异化</small></div>
    <div class="arrow">→</div>
    <div class="node">亦敌亦友<br/><small>一渠一策 · 长期短期</small></div>
  </div>
  <p style="text-align:center;margin-top:8px;font-size:14px;color:#64748b;">从「渠道是桥梁」到「渠道比品牌更懂自己的消费者」——博弈轴心已从供货转向选品与定价权</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p><strong>纠偏1：</strong>「自有品牌只是山寨便宜货」→ 错。山姆自有品牌在品质、创新等维度可胜过部分品牌；渠道本身已成为信任背书。</p>
  <p style="margin-top:8px;"><strong>纠偏2：</strong>「渠道会吃掉所有品类」→ 过激。优先打高频、刚需、价格敏感、差异度低的品类；高研发、强情感、高切换成本品类更安全。</p>
  <p style="margin-top:8px;"><strong>纠偏3：</strong>「包装仿得像就是侵权」→ 未必。法律核心是「有联想但不误导」的模糊带；品牌常因诉讼 ROI 而忍。</p>
  <p style="margin-top:8px;"><strong>纠偏4：</strong>「中国自有品牌已经很猛」→ 体感被头部渠道放大。2024 年全国占比约 1.8%，瑞士超 50%；嘉宾预估天花板约 10% 量级，乐观也不过美国约 20%。</p>
</div>

<!-- 五问卡片 -->
<div class="section">
  <h2 class="sec-title">五问拆解</h2>

  <div class="card">
    <h3>问一：渠道为什么突然猛推自有品牌？</h3>
    <p><strong>在讲什么：</strong>不同渠道阶段与目的不同——小象超市仍初期，奥乐齐自有品牌销售额可超 80%；沃尔玛视其为留客稻草，山姆/盒马则用数据做更贴合客群的产品。</p>
    <p><strong>关键理解：</strong>渠道侧做自有品牌比卖厂商标品毛利率大约高 10 个点；还能摆脱品牌价格体系约束，灵活做促；奥乐齐甚至已有 20%–25% 产线自建，控制权更深。</p>
    <div class="relation"><strong>关系：</strong>货架同质化 → 渠道要差异化 → 先找小厂起量再谈大厂 → 最终「既当裁判员又当运动员」。</div>
    <div class="action"><strong>怎么用：</strong>品牌先画清「该渠道对我贡献多大 / 它处在自有品牌哪一阶段」，再决定让步幅度；别把奥乐齐逻辑套到夫妻老婆店。</div>
    <div class="quote"><span class="speaker speaker-host">小路</span>去盒马满眼日日鲜、工坊；奥乐齐几乎看不到第三方品牌。<br/>
    <span class="speaker speaker-guest">Sparkle</span>渠道自有品牌 margin 可比卖厂商标品高约 10 个点。<br/>
    <span class="speaker speaker-host">Patrick</span>以前渠道抱怨货一样价一样——没有差异化竞争力。</div>
  </div>

  <div class="card card-green">
    <h3>问二：自有品牌凭什么更便宜？</h3>
    <p><strong>在讲什么：</strong>品牌价里常含 10%–30% 营销与 15%–20% 渠道费用（进场、条码、堆头、经销等）；自有品牌省掉这些，只卖「产品本身 + 其他费用」。</p>
    <p><strong>关键理解：</strong>常见价格约对标品六成或半价。买品牌往往买认知降低与情绪价值；买渠道自有品牌更多是买产品功能。例外是山姆——渠道本身已是强信任品牌。</p>
    <div class="relation"><strong>关系：</strong>数据颗粒度变细（盒马花费分层可到七级）+ 大量敏捷白牌代工（起订量可低至几千）→ 像零售界的「柔性小希音」。</div>
    <div class="action"><strong>怎么用：</strong>对消费者：在低情感、高频品上理性试用渠道货；对品牌：审视「营销+渠道费」是否真转化为不可替代体验。</div>
    <div class="quote"><span class="speaker speaker-guest">Sparkle</span>买渠道自有品牌，是节省销售费用和 marketing，只买产品本身。<br/>
    <span class="speaker speaker-host">小路</span>品牌至少降低了我的认知成本与选择成本。<br/>
    <span class="speaker speaker-host">Patrick</span>盒马 App 饮料区前排几乎全是自有——上新速度传统包装饮料跟不上。</div>
  </div>

  <div class="card card-orange">
    <h3>问三：哪些品类危险，哪些相对安全？</h3>
    <p><strong>在讲什么：</strong>渠道优先切高频、复购、价格敏感、刚需：水、牛奶、食饮、生鲜，再扩个护家清。可替代性高、品牌心智浅的品类最危险。</p>
    <p><strong>关键理解：</strong>相对安全：高技术/研发信任（婴幼儿奶粉、功能性食品）、强情感记忆（可乐、奥利奥）、高切换成本（剃须刀片、卫生巾等）、重礼赠场景的大牌。山姆自有礼盒已部分侵入送礼场景；盒马/奥乐齐礼赠仍偏自用。</p>
    <div class="relation"><strong>关系：</strong>盒马/小象互联网基因 + AI 零售模型 → 选品跟进极快（例：盒补补跟进后小象开养生专区）。</div>
    <div class="pitfall"><strong>边界：</strong>「能做」不等于「全替代」——Trader Joe's 全自营伴随 SKU 大幅收缩；综合大卖场维持全 SKU 全自有并不现实。</div>
    <div class="quote"><span class="speaker speaker-guest">Sparkle</span>母婴可切入湿巾纸，但几乎没渠道敢自己做婴幼儿奶粉。<br/>
    <span class="speaker speaker-host">小路</span>我不会送奥乐齐小牛奶，但可能送特仑苏。<br/>
    <span class="speaker speaker-host">Patrick</span>过去两年见过多次用山姆优质冷冻品/礼盒当节日礼。</div>
  </div>

  <div class="card card-purple">
    <h3>问四：包装模仿算不算侵权？品牌忍什么？</h3>
    <p><strong>在讲什么：</strong>一类是奥乐齐式统一 VI（白底蓝字）；一类是「摆在旁边、长得像、便宜一半」的联想式模仿——考验眼力，再考验道德。</p>
    <p><strong>关键理解：</strong>法律模糊带是「有联想但不误导」；到误导才有较大侵权风险。品牌是否起诉看生意影响、诉讼成本与胜率 ROI——奥乐齐体量尚小时大牌常选择忍。小品牌更难维权（例：精酿品牌指控渠道抄袭，进展缓慢）。</p>
    <div class="relation"><strong>关系：</strong>模仿成本远低于原创；渠道挑「包装合心意」的小品牌跟进，风险更低。历史侧：部分本土美妆/洗护曾仿大牌包装，把钱砸进渠道推式铺货（如阿道夫路径）。</div>
    <div class="action"><strong>怎么用：</strong>品牌侧：核心视觉要素加强注册与证据链；同时评估「仿品对我货架转化损失」是否值得打。别指望道德审判替代法律与商业算账。</div>
    <div class="quote"><span class="speaker speaker-guest">Sparkle</span>核心逻辑：有联想但不误导，就不清晰——边界很模糊。<br/>
    <span class="speaker speaker-host">小路</span>看清之后考验道德：想支持正版，又忍不住半价试一下。</div>
  </div>

  <div class="card card-red">
    <h3>问五：打不过就加入？销售命脉敢交给渠道吗？</h3>
    <p><strong>在讲什么：</strong>流行论调三条路——加入代工、差异化、等死。中间态是渠道专供/定制包装口味；山姆还有「专属品牌」第四路（如伊利 Perfect One / 薄飞来，消费者未必知背后是伊利）。</p>
    <p><strong>关键理解：</strong>硬气方如费列罗多只做标品与有限包装定制；乳业因产能利用率仅约 50%–60% 更愿代工养厂。君乐宝用大众线专供换高端线货架；新希望代工一年「小几十亿」并换盒马乳品供应权。真正矛盾是：你是否敢把命脉押在少数渠道——渠道消失时，那部分销量往往「直接蒸发」。</p>
    <div class="relation"><strong>关系：</strong>中腰部两极分化——要么尖端情绪价值（爱马仕式），要么极致性价比代工；中间最容易被挤。Global 品牌若拒代工，可能面对「对手品牌 + 对手代工渠道货」双线挤压（立白 vs 联合利华家清）。</div>
    <div class="action"><strong>怎么用：</strong>Sparkle 建议：长期品牌力 vs 短期销量平衡；业绩渠道 mapping；「一渠一策」——按渠道未来 2–3 年品类策略拆合作路径（曾给乳企做「五大渠道 × 五大品类 × 三条路径」地图）。</div>
    <div class="quote"><span class="speaker speaker-host">小路</span>打不过就加入，加入不了就差异化，差异化不了就等死？<br/>
    <span class="speaker speaker-host">Patrick</span>真正矛盾是：有没有信心把销售命脉交给一个或几个渠道。<br/>
    <span class="speaker speaker-guest">Sparkle</span>经济下行时自有品牌上行；中国 2024 仅约 1.8%，预测天花板大概 10 左右。</div>
  </div>
</div>

<!-- 对比表 -->
<div class="section">
  <h2 class="sec-title">对比表</h2>

  <div class="card">
    <h3>品类：易被替代 vs 相对安全</h3>
    <table>
      <thead>
        <tr><th>维度</th><th>易被替代</th><th>相对安全</th></tr>
      </thead>
      <tbody>
        <tr><td>典型品类</td><td>水、常温/基础牛奶、普通食饮、生鲜、部分家清个护</td><td>婴幼儿奶粉、功能性食品、可乐/奥利奥等情感品、剃须刀片、卫生巾</td></tr>
        <tr><td>消费者逻辑</td><td>高频刚需、价格敏感、品类差异感弱、切换心理负担低</td><td>信研发安全、有回忆情感、切换成本高、礼赠要「有面子」</td></tr>
        <tr><td>渠道优先级</td><td>最先切入、货架最易被挤占</td><td>不优先或不敢碰；礼赠溢价仍偏向大牌（山姆例外部分侵蚀）</td></tr>
        <tr><td>品牌对策</td><td>专供/代工换量与货架；或砍低端线做纯产品战</td><td>守住品牌叙事与 R&amp;D 证明；礼盒与场景溢价</td></tr>
      </tbody>
    </table>
  </div>

  <div class="card card-purple">
    <h3>策略：加入代工 vs 差异化</h3>
    <table>
      <thead>
        <tr><th>维度</th><th>加入代工 / 专供</th><th>差异化 / 守品牌</th></tr>
      </thead>
      <tbody>
        <tr><td>典型做法</td><td>白牌代工、渠道专供、定制口味包装；山姆专属子品牌</td><td>坚持标品、强化创新与情感、做垂直情绪价值、一渠一策谈判</td></tr>
        <tr><td>谁更常选</td><td>产能闲置的乳企、重资产厂、部分中腰部求活</td><td>费列罗等进口强势品牌、高研发品类、Global 家清部分品类</td></tr>
        <tr><td>好处</td><td>拉高产能利用率、省营销调研、换供应权/货架；报表未必变差</td><td>守品牌溢价与长期心智；避免被「渠道货」稀释</td></tr>
        <tr><td>风险</td><td>毛利率结构变化、谈判权下降、渠道出事销量蒸发；助攻对手双线竞争</td><td>货架被代工商挤占；短期销量承压；中腰部易两头不靠</td></tr>
        <tr><td>适用边界</td><td>渠道贡献大、产能要养、品类同质化高</td><td>品牌力足以博弈、品类不可替代性强、多渠道分散风险</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 避坑 + 行动 -->
<div class="section">
  <h2 class="sec-title">避坑与行动</h2>

  <div class="card card-orange">
    <h3>避坑总结</h3>
    <ul>
      <li>把「所有渠道自有品牌」当成同一物种——奥乐齐、山姆、盒马、夫妻老婆店阶段与客群完全不同。</li>
      <li>用全国体感外推渗透率——头部 App 货架很猛，但 2024 全国占比仅约 1.8%，毛细血管渠道仍主导。</li>
      <li>以为打官司必赢或必打——法律在「联想 vs 误导」灰区，ROI 常让大牌选择忍。</li>
      <li>中腰部既不做尖端情绪、也不做极致性价比——最容易被两极挤掉。</li>
      <li>把命脉押在单一强势渠道却无退出预案——渠道变故时销量往往不转移、直接消失。</li>
      <li>CMI 预算仍 90% 砸消费者口味测试——下行期更需前置渠道竞争与趋势研究。</li>
    </ul>
  </div>

  <div class="card card-green">
    <h3>行动清单（可立刻执行）</h3>
    <ol>
      <li>列出 Top 5 渠道：各自有品牌阶段、对你品类的攻击清单、未来 2–3 年策略猜测。</li>
      <li>按 SKU 标红「高频低差异」危险盘，预演专供 / 代工 / 守价三条路径的毛利与货架得失。</li>
      <li>检查包装与命名：核心视觉是否可证明「误导」级证据；小品牌仿盘是否已上架。</li>
      <li>若多品牌矩阵：明确哪条线可牺牲做纯产品战，哪条线必须高端化并分散渠道。</li>
      <li>把研究预算挪一块到「渠道牌序 + 竞对代工地图」——尤其山姆式「产品力平权」渠道。</li>
    </ol>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>渠道自有品牌的本质，是用货架权 + 数据 + 柔性供应链，拿走原属品牌的定价与选品权。</li>
    <li>更便宜来自砍营销与渠道费；粘客来自「渠道即品牌」的信任迁移（山姆最典型）。</li>
    <li>品类有攻防地图：高频价格敏感危险，高研发/强情感/高切换成本相对安全。</li>
    <li>品牌没有单一正确答案，只有「一渠一策」下的代工、专供、差异化组合；中腰部最难。</li>
    <li>经济下行是助推器：中国渗透仍低，未来两三年趋势向上，但全国天花板受渠道分散结构约束。</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>先做危险品类与重点渠道的交叉矩阵，再谈情怀。</li>
    <li>谈判目标从「卖货」升级为「货架保护 + 产能利用率 + 供应权」一揽子交换。</li>
    <li>长期问自己：不可替代价值是什么——功能、情绪，还是场景信任。</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>渠道与品牌不是简单的敌或友，而是「亦敌亦友」的动态均衡：渠道需要品牌填能力空白，品牌需要渠道给流量与产能出口。经济下行逼消费者重问「我到底在为啥付钱」——答不出不可替代价值的品牌，会被半价货架教育出局。</p>
</div>

<div class="footer">商业有厘头 · 78. 当盒马山姆大卖自有品牌，渠道和品牌是敌是友？ · 主播 Patrick / 小路 · 嘉宾 Sparkle（益普索） · https://www.xiaoyuzhoufm.com/episode/69ef914839e27ffab24114e9 · 根据转录稿整理（已校正 ASR：盒马/日日鲜/奥乐齐/自有品牌/益普索）</div>

</div>`;

fs.mkdirSync(path.join(DIR, 'docs'), { recursive: true });
const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
