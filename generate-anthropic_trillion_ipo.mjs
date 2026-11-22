import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'anthropic_trillion_ipo-总结.svg');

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

const body = `
<div class="container">

<h1>Anthropic万亿IPO：一场AI狂欢，还是泡沫破裂前的最后盛宴？</h1>
<div class="meta">
  <span class="tag tag-blue">播客</span>
  <span class="tag tag-purple">听懂涨声</span>
  <span class="tag tag-orange">约73分钟</span>
  <span class="tag tag-green">杨天楠 × Raymond</span>
  <span class="tag tag-red">AI资本市场</span>
</div>
<div class="summary-line">本期解决的核心问题是：当 Anthropic 以万亿级估值冲向二级市场，这到底是硅谷上行期的正常兑现，还是把散户与公募逼成 VC 的最后盛宴？嘉宾 Raymond（苔藓之火）从硅谷一手体感拆收入飞轮、增长放缓与算力承诺；主持人天楠则把问题拉回华尔街定价、中国模型追赶与社会冲击——双方共识是：技术未必停，真正的风险在社会结构跟不上。</div>

<div class="timeline">
  <h3>关键时间轴</h3>
  <div class="timeline-item"><span class="timeline-time">00:00</span><span class="timeline-text">从 SpaceX 聊到 Anthropic：硅谷「不能被时代拉下」的上行期体感</span></div>
  <div class="timeline-item"><span class="timeline-time">07:44</span><span class="timeline-text">Anthropic 如何从 OpenAI 阴影下的黑马跑成第一梯队（Claude Code 飞轮）</span></div>
  <div class="timeline-item"><span class="timeline-time">10:09</span><span class="timeline-text">Token 收入飞轮：客户数 × 单价，ARR 留存可到「100→900」级</span></div>
  <div class="timeline-item"><span class="timeline-time">13:38</span><span class="timeline-text">AI 时代超级个体：高人才密度公司可不靠融资也能跑通</span></div>
  <div class="timeline-item"><span class="timeline-time">17:27</span><span class="timeline-text">AI 制药：市场规模极大，但短期难进估值；营销叙事 vs 真实收入</span></div>
  <div class="timeline-item"><span class="timeline-time">20:00</span><span class="timeline-text">估值回落：中期选举、数据中心民怨、宏观（CPI/利率/油价）</span></div>
  <div class="timeline-item"><span class="timeline-time">25:44</span><span class="timeline-text">增长放缓三重原因：封中国非合规用户、新模型降价、OpenAI 价格战</span></div>
  <div class="timeline-item"><span class="timeline-time">35:15</span><span class="timeline-text">算力投资两难：今日短缺 vs 远期过剩；CapEx 承诺像「爱你一辈子」</span></div>
  <div class="timeline-item"><span class="timeline-time">38:28</span><span class="timeline-text">上市意义：二级市场首次有「纯粹 AI 标的」；硅谷急缺卡，华尔街定价破产</span></div>
  <div class="timeline-item"><span class="timeline-time">46:05</span><span class="timeline-text">为何现在上市：现金已近谷歌级，战略是拉开代差、逼死对手</span></div>
  <div class="timeline-item"><span class="timeline-time">52:20</span><span class="timeline-text">最好/最坏情境：网安+白领扩散 vs 收入见顶+刚性算力承诺死亡螺旋</span></div>
  <div class="timeline-item"><span class="timeline-time">01:00:18</span><span class="timeline-text">民主党控两院会否刹车：延迟有，方向不会停；政治是生意不是开关</span></div>
  <div class="timeline-item"><span class="timeline-time">01:07:45</span><span class="timeline-text">最大风险在社会本身：白领替代、Z世代就业不满、生产关系未准备好</span></div>
</div>

<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram">
    <div class="node">Claude 能力<br/>扩散到更多场景</div>
    <div class="arrow">→</div>
    <div class="node node-green">Token 飞轮<br/>用量×单价暴涨</div>
    <div class="arrow">→</div>
    <div class="node node-orange">万亿估值<br/>+ 巨额 CapEx</div>
  </div>
  <div class="diagram" style="margin-top:12px;">
    <div class="node" style="font-size:14px;">硅谷：今天就要卡</div>
    <div class="arrow">≠</div>
    <div class="node node-orange" style="font-size:14px;">华尔街：定价过剩破产</div>
    <div class="arrow">→</div>
    <div class="node node-green" style="font-size:14px;">IPO：纯 AI 二级标的</div>
  </div>
  <div class="diagram" style="margin-top:12px;">
    <div class="node" style="font-size:14px;">最好：网安+白领扩散</div>
    <div class="arrow">/</div>
    <div class="node node-orange" style="font-size:14px;">最坏：收入平+刚性负债</div>
    <div class="arrow">→</div>
    <div class="node" style="font-size:14px;">真正风险：社会脱节</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p><b>纠偏 1：</b>「Anthropic 上市是因为缺钱」——账上现金已近千亿美金、仅次于谷歌量级；上市更像战略：打开公募融资通路、锁死算力、把竞争推到另一台服务器。</p>
  <p><b>纠偏 2：</b>「八九千亿 CapEx 承诺=马上爆雷」——承诺像「爱你一辈子」：分多年兑现、大量条款可 walk away；真正刚性的是近一两年的几百亿级支出，不是一句总金额。</p>
  <p><b>纠偏 3：</b>「民主党上台=数据中心停建」——美国在灰色地带做生意：可能罚款、延迟、加费，但两党共识级别不会把 AI 显性拖停。</p>
  <p><b>纠偏 4：</b>「中国模型差距单向拉大」——Raymond 用「波浪」形容：悲观→国产突破→乐观→再悲观；股价情绪≠技术终局。</p>
</div>

<div class="section">
  <h2 class="sec-title">立场速览：天楠提问 vs Raymond 作答</h2>
  <div class="card">
    <h3><span class="speaker speaker-host">天楠</span> 文科生外行人框架</h3>
    <p>把巨无霸上市拆成四问：对硅谷意味着什么、对华尔街意味着什么、对中国科技公司意味着什么、对中国资本市场意味着什么。反复追问「下一个 coding 是什么」「最坏有多坏」「社会会不会砸脸」。</p>
    <div class="relation">角色：把硅谷内部叙事翻译成二级市场与普通人可验证的问题清单</div>
  </div>
  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">Raymond</span> 硅谷一手体感</h3>
    <p>刚从美国回来：人人热情、像中国 2014 上行期——「没买要想买，没上车要想上车」。硅谷很多人直接/间接持有 Anthropic；一级缺卡、二级缺纯 AI 标的，两个平行世界。</p>
    <div class="quote">「如果你没买，你要想去买；如果你没上车，你要想上车……不能被时代拉下的那种感觉很强烈。」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">正文五问（在讲什么 → 关键理解 → 关系 → 怎么用 → 依据）</h2>

  <div class="card">
    <h3>问一：Anthropic 凭什么从第二名跑成「无庸置疑」？</h3>
    <p><b>在讲什么：</b>2023 还有人问「已有 OpenAI 你干嘛」；到 Claude Code 与 coding 场景验证，收入与估值从约 3800 亿量级冲向万亿讨论。</p>
    <p><b>关键理解：</b>产品扩散（diffusion）比「发一个更强模型」更重要——同一技术范围内，更多人、更多企业、更多用例持续涌入；Cursor 等应用先把模型用量打爆，再回流到自家 Claude Code。</p>
    <p><b>与其他概念关系：</b>不是一次性赌场加注，而是 A/B/C 轮到亚马逊谷歌战略投资，筹码一轮轮叠上；收购退出（假钱换真钱）比 IPO 更快兑现。</p>
    <div class="action"><b>怎么用：</b>评估 AI 公司时，先看「有没有可扩散的杀手场景」，再看估值叙事；没有 diffusion 证据的「下一代模型」故事要打折。</div>
    <div class="highlight">原文依据：Claude Code 在 2B/2C 都充得很猛；收入=客户数×单价，去年花 100 的用户今年可到 900——卖 token 像卖水电煤。</div>
  </div>

  <div class="card card-green">
    <h3>问二：Token 飞轮与「超级个体」如何改写组织？</h3>
    <p><b>在讲什么：</b>用得好的人用得越多、付费意愿越强；AI 把人均工作半径放大，高人才密度小公司可不靠融资也能活。</p>
    <p><b>关键理解：</b>AI 时代不是无限人，而是无限「智能资源」——挑战从「招不招得到人」变成「能不能把 token/智能用好」，像将军层层带队而非自己当排长。</p>
    <p><b>边界：</b>Startup 追求小概率大钱，容易塌；Small business 赚大概率小钱。AI 让高密度团队在未融资时也能更像前者却少一点崩盘风险——但前提是真会管「智能」。</p>
    <div class="action"><b>怎么用：</b>个人：用 AI 扩大可并行处理的公司/项目数；团队：按用量分层运营（免费/浅用/重度），别把重度用户当普通席位。</div>
    <div class="quote"><span class="speaker speaker-guest">Raymond</span>「以前脑子只能处理 10 间公司，有了 AI 能看 100 间；主业投资外还能做播客、视频——重复劳动与大量创造性劳动被 AI 承担。」</div>
  </div>

  <div class="card card-orange">
    <h3>问三：增长放缓是「见顶」还是叙事噪音？</h3>
    <p><b>在讲什么：</b>7–9 月 ARR 增速明显放缓（约 650→680→710 亿量级），暗盘可跌 40%–50%；10 月回升至约 810 亿，年底指引从曾预期 1000 亿下调到约 770 亿。</p>
    <p><b>关键理解：</b>放缓有三重可解释原因，不等于「该用的人都用满了」：（1）清理以中国为主的非合规用户（披露占比约 10%→7%→2%→10 月归零）；（2）新模型更便宜导致收入先降后随用量回升；（3）OpenAI 价格战（如 Codex 侧）在 9 月底缓和。</p>
    <p><b>关系：</b>市场叙事从「星辰大海」切换到「下一个 coding 是什么」；10 月是定调月（美感恩节/圣诞会扰动 11–12 月用量）。</p>
    <div class="pitfall"><b>避坑：</b>别把单月 ARR 波动直接等同「产品见顶」；先拆合规清理、价格与竞品战，再谈渗透率天花板。</div>
    <div class="highlight">客户分散度改善：财富 500 强中大量公司以「认真用」（如 &gt;10 万美元级）进入；不再是「只有 Meta 狂烧」的集中风险。</div>
  </div>

  <div class="card card-purple">
    <h3>问四：为何此刻上市？最好与最坏各是什么？</h3>
    <p><b>在讲什么：</b>现金已极厚，私市难再融到公募级规模；上市打开融资通道、降低成本，并为冲更大参数/算力「换服务器」。</p>
    <p><b>最好：</b>网络安全被单独拎出成下一增长引擎；白领（非程序员）对 Claude/API 的 diffusion 真正发生——若跑通，明年收入叙事可到更高数量级；生命科学若有突破则是意外惊喜（目前偏营销蓄势）。</p>
    <p><b>最坏：</b>收入月度持平、找不到新场景 → 估值从万亿掉到数千亿 → 融资/发债能力下降，同时刚性算力承诺（近年约 700–1000 亿级）到货必须吃下 → 死亡螺旋。与 SpaceX 的算力协议可提前 90 天撤销；与多数云厂商则更硬。</p>
    <div class="action"><b>怎么用：</b>跟踪两件事：网安与白领 API 是否在财报/路演里变成可量化收入；近一年不可撤销 CapEx 占比，而非口号式总承诺。</div>
    <div class="quote"><span class="speaker speaker-host">天楠</span> 追问中国公司对照：Anthropic 以年化近七百亿美金收入去上市；有的中国模型上市时收入约 1 亿美金——像 40 岁中年人 vs 被迫结婚的 15 岁少年。</div>
  </div>

  <div class="card">
    <h3>问五：政治会刹车吗？真正的最大风险在哪？</h3>
    <p><b>在讲什么：</b>中期选举后共和党失两院，数据中心民怨（抢电抢水、电费与房价叙事）升温；同时对中国模型：封号让蒸馏成本升 5–20 倍甚至更高。</p>
    <p><b>关键理解：</b>政治不会按开关关掉 AI，只会在地方布局上讨价还价；对中国竞争，算法差异不大，卡在算力与专业数据。真正大风险不是 CEO 说难听话，而是 AI 创新速度、需求扩散速度与社会吸纳速度三条曲线脱节——白领替代、初级岗位收缩、Z 世代就业不满回流选票。</p>
    <div class="pitfall"><b>边界：</b>中国接受度（豆包/工作流/学习文化）可能让「生产工具普及」更快，但裁员与分配问题同样会发生；收入最终可能来自「替企业砍成本」而非只靠卖更多产品。</div>
    <div class="quote"><span class="speaker speaker-guest">Raymond</span>「微软裁掉近三分之一，不是不会用 AI，是太会用了……生产力急速扩张，生产关系完全没准备好。」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">观点对比表</h2>
  <div class="card">
    <h3>乐观 vs 悲观</h3>
    <table>
      <tr><th>维度</th><th>乐观叙事</th><th>悲观叙事</th><th>本期落点</th></tr>
      <tr><td>收入</td><td>扩散未完成；网安+白领 API 是下一引擎</td><td>coding 见顶；该用的都用满了</td><td>10 月回升说明未死，但年底指引下调需盯</td></tr>
      <tr><td>估值</td><td>纯 AI 标的稀缺，指数被动配置</td><td>从 2 万亿回落到 1.3–1.4 万亿只是开始</td><td>二级被迫 VC 化，波动是常态</td></tr>
      <tr><td>CapEx</td><td>锁定排产=期权；创新加速需要提前占坑</td><td>负债硬、资产软；供给超需求 5% 就崩价</td><td>拆「刚性近端」与「口头远端」</td></tr>
      <tr><td>AI 制药</td><td>人均多活一岁=GDP 级市场；周期缩短</td><td>短期收入几乎看不见，营销蓄势</td><td>长期看好，短期难进估值模型</td></tr>
      <tr><td>中国竞争</td><td>波浪追赶；开源分流轻量任务</td><td>现金与卡代差拉大；蒸馏变贵</td><td>两派声音并存，勿被单月情绪绑架</td></tr>
    </table>
  </div>
  <div class="card card-purple">
    <h3>硅谷 vs 华尔街</h3>
    <table>
      <tr><th>维度</th><th>硅谷（一级/从业者）</th><th>华尔街（二级/对冲）</th><th>一句话</th></tr>
      <tr><td>时间感</td><td>今天就要算力，晚一步荣誉归别人</td><td>定价 27–28 年过剩与破产（CDS 在涨）</td><td>四个平行世界之一角</td></tr>
      <tr><td>表达工具</td><td>直接买 Anthropic / 去卡多的公司上班</td><td>过去只能用半导体/七姐妹间接表达 AI</td><td>IPO 补上「纯 AI exposure」</td></tr>
      <tr><td>算力公司</td><td>一级追捧 token factory / 推理公司</td><td>对 CoreWeave、Nebius 等定价「何时破产」</td><td>同一主题，买卖的是不同故事</td></tr>
      <tr><td>半导体崩盘</td><td>芯片过剩可能利好模型厂（卡更便宜）</td><td>半导体周期崩=AI 主题一起砸</td><td>AI 使用者与芯片商利益可背离</td></tr>
      <tr><td>中国对照</td><td>收购退出、收入涨得快才撑得住</td><td>国内一级收入上不去就盼路条上市接盘</td><td>「结婚那天最辉煌」风险</td></tr>
    </table>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">避坑清单</h2>
  <div class="card card-orange">
    <h3>本期明确点名的坑</h3>
    <ul>
      <li><b>把暗盘暴跌当终局：</b>7–9 月放缓叙事下暗盘可腰斩级波动，但三重原因解释后 10 月可反转——先拆因子再定价。</li>
      <li><b>用传统 SaaS 留存想象 Token：</b>SaaS 120%–150% 已是顶尖；Token 可「100→900」，别用席位逻辑估上限。</li>
      <li><b>只比单价不比完成任务总成本：</b>便宜模型若多轮抽卡、服务延迟，total cost 未必低。</li>
      <li><b>把训练成本会计争议当唯一真相：</b>有人认为训练应进 COGS、毛利虚高；看经营利润率往往更稳，勿被单一科目带节奏。</li>
      <li><b>CapEx 总金额恐吓：</b>八九千亿到 2045 的树很大，真正要命的是明年刚性到货与收入是否匹配。</li>
      <li><b>以为政治能一键停 AI：</b>自媒体非黑即白；现实是延迟与分赃谈判。</li>
      <li><b>忽视社会脱节：</b>比意识形态更危险的是大规模初级白领替代砸在就业与选票上。</li>
    </ul>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>Anthropic IPO 的关键不是「缺不缺钱」，而是二级市场第一次出现可配置的超大纯 AI 标的，并可能改写算力周期定价。</li>
    <li>收入飞轮成立于 diffusion + Token 水电煤属性；短期放缓可用合规清理、降价与价格战解释，但不能替代「下一场景」验证。</li>
    <li>硅谷与华尔街、中美一二三级，是平行世界；同一 AI 主题下买卖的故事可以完全相反。</li>
    <li>最好看网安与白领 API；最坏是收入平+刚性算力 → 死亡螺旋；政治难停技术，社会可能先崩。</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>读招股书时做一张表：近 12 个月 ARR 月度、非合规收入占比、客户集中度、不可撤销 CapEx——四格填不满就别跟叙事。</li>
    <li>个人/团队：选 1 个「重复劳动」场景，用 API（非仅订阅折扣）跑通，记录 token 账单是否出现「越用越贵」飞轮。</li>
    <li>跟踪「下一 coding」候选：网络安全与非程序员白领 API 是否进入可披露收入，而非只在路演 PPT。</li>
    <li>看中国模型：轻量任务可分流开源，但用「完成任务总成本」对比，不要只比标价；关注蒸馏成本变化。</li>
    <li>组织层面：把「人是否成为 AI 转型阻碍」写进议程——裁员/换人/再培训，比选哪个模型更早决定成败。</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>从「狂欢还是泡沫」的二元选择题，转向「技术曲线、资本承诺曲线、社会吸纳曲线」是否同速。Anthropic 万亿上市可能是盛宴，但真正决定你输赢的，往往不是模型分数，而是你有没有在三条曲线错位时，给自己留好可执行的下一步。</p>
</div>

<div class="footer">听懂涨声 · 杨天楠 × Raymond（苔藓之火） · 基于转录稿整理 · anthropic_trillion_ipo</div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
