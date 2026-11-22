/**
 * 人文清华播客 · 对话人口学家李婷：这代人不生孩子
 * 输入: demography_low_fertility_li_ting.txt
 * 输出: demography_low_fertility_li_ting-总结.svg
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'demography_low_fertility_li_ting-总结.svg');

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

<h1>144 对话人口学家：这代人不生孩子，下一代人会过得更轻松吗？</h1>
<div class="meta">
  <span class="tag tag-blue">播客</span>
  <span class="tag tag-purple">人文清华</span>
  <span class="tag tag-orange">约66分钟</span>
  <span class="tag tag-green">生育率</span>
  <span class="tag tag-red">人口学</span>
  <span class="tag tag-gray">李婷 × 张琳</span>
</div>

<div class="summary-line">
<strong>一句话概括：</strong>中国总和生育率约1.0，已处主要经济体倒数第二；但「人少→房价降、教育不卷、资源变多」不会自动发生——只要社会仍以竞争定义人，分母缩小只抬高标尺。真正张力在「个体化操作系统」与「需要协作的生育硬件」不兼容；优绩主义加码成本，不对称性别革命造成需求错位，AI则同时压低工作预期与想象中的育儿成本。李婷自称「深刻悲观基础上的乐观主义者」：危机常被历史证伪，但适应与调适仍是此生要做的事。
</div>

<div class="timeline">
  <h3>关键时间节点</h3>
  <div class="timeline-item"><span class="timeline-time">04:04</span><span class="timeline-text">超低生育率到底多低：从1.5「陷阱」到中国约1.0</span></div>
  <div class="timeline-item"><span class="timeline-time">06:36</span><span class="timeline-text">人口少了房价教育会不卷吗？并不会</span></div>
  <div class="timeline-item"><span class="timeline-time">09:00</span><span class="timeline-text">人口红利 VS「发展是最好的避孕药」</span></div>
  <div class="timeline-item"><span class="timeline-time">16:00</span><span class="timeline-text">男女大学生怎么看婚育：default已翻转</span></div>
  <div class="timeline-item"><span class="timeline-time">26:00</span><span class="timeline-text">为什么更想要女儿：照料功能与建设银行成本</span></div>
  <div class="timeline-item"><span class="timeline-time">31:18</span><span class="timeline-text">社交媒体婚育讨论为何劝退：先有叙事、后无体验</span></div>
  <div class="timeline-item"><span class="timeline-time">34:41</span><span class="timeline-text">超低生育率是终极宿命吗：家庭→个体更替模式</span></div>
  <div class="timeline-item"><span class="timeline-time">43:43</span><span class="timeline-text">优绩主义为何劝退生育：挤压个人时间+膨胀教育成本</span></div>
  <div class="timeline-item"><span class="timeline-time">47:38</span><span class="timeline-text">婚育是港湾还是风险源：阶层分层与中国例外</span></div>
  <div class="timeline-item"><span class="timeline-time">51:37</span><span class="timeline-text">不对称性别革命：不平等之外是失衡</span></div>
  <div class="timeline-item"><span class="timeline-time">57:52</span><span class="timeline-text">AI对生育率：乐观外包照料 vs 悲观抽走第一阶梯</span></div>
  <div class="timeline-item"><span class="timeline-time">01:01:00</span><span class="timeline-text">人口学家的乐观主义：历史证伪危机，此生仍可调适</span></div>
</div>

<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram">
    <div class="node">现代化<br/><small>教育↑城市化↑</small><br/><small>生育自然下降</small></div>
    <div class="arrow">→</div>
    <div class="node node-orange">个体化社会<br/><small>竞争更替地位</small><br/><small>平台支撑独居</small></div>
    <div class="arrow">→</div>
    <div class="node">生育硬件未变<br/><small>仍需长期协作</small><br/><small>家庭为单位</small></div>
    <div class="arrow">→</div>
    <div class="node node-green">超低生育<br/><small>~1.0 / 东亚最卷</small><br/><small>可缓解难逆转</small></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:14px;margin-top:8px;">李婷比喻：古老电脑硬件（需协作的生育）+ 升级过快的操作系统（个体化竞争）= 不兼容</p>
</div>

<div class="correction">
  <h3>认知纠偏：「人少 → 资源变多 / 不卷」是错的</h3>
  <p><strong>常见幻想：</strong>下一代教育竞争减小、房价降低、学区房不贵、公共资源更宽裕。</p>
  <p><strong>李婷：不会。</strong>① 只要社会以竞争定义人，标尺会抬高——大学稀缺→上大学；大学普及→211/985；再扩→清北。人少只改分母，不改「永远不够分」的逻辑。② 人口下降还会压低企业与市场预期，收缩投资与岗位，走向低欲望社会，而不是人均财富暴涨。③ 唯一可能松绑的，是评价体系多元化——让清北不再是唯一升天通道——这不是人口本身能决定的。</p>
</div>

<div class="section">
  <h2 class="sec-title">一、超低生育率：数字、红利与发展</h2>

  <div class="card">
    <h3>在讲什么：超低生育率到底多低</h3>
    <p><span class="speaker speaker-host">张琳</span>追问官方是否认可「超低生育率」；<span class="speaker speaker-guest">李婷</span>用学术与通俗两套话语拆开。</p>
    <div class="highlight"><strong>关键理解：</strong>总和生育率≈一名妇女平均生几个孩子。西方曾把低于1.5当作「生育陷阱」；如今主流发达经济体与新兴国家大多已在1.5以下，中国约1.0，在主要经济体中倒数第二。更替水平约2.1——一代父母生约两个孩子，人口规模才能接续；跌到1.x意味着代际萎缩，要回升需多代补偿性生育。</div>
    <div class="relation"><strong>关系：</strong>「定义下限」随实际走低不断下移——概念跟着现实跑，不是现实跟着概念停。曾有国家从1.5以下回升，但2015年后主流经济体再度下行。</div>
    <div class="action"><strong>怎么用：</strong>读人口新闻先问：说的是理想子女数、意愿子女数，还是总和生育率？三者落差极大，混谈会误判「不想生」还是「不敢生」。</div>
    <div class="quote"><strong>原文依据：</strong>「目前中国是1.0左右……在这种主要经济体中排入倒数第二」「低于1.5就要进入生育陷阱……但是现在基本上所有主流的发达国家……已经基本上都在1.5以下了」</div>
  </div>

  <div class="card card-orange">
    <h3>在讲什么：人口红利 ≠ 人多就发财</h3>
    <p><span class="speaker speaker-host">张琳</span>抛出「人口红利」与「发展是最好的避孕药」这对看似矛盾的口号。</p>
    <div class="highlight"><strong>关键理解：</strong>人口红利=生育率快速下降后，劳动年龄人口占比高、抚养比低的窗口；但它必须与发展阶段、制度、全球产业位置耦合。中国窗口期刚好叠上「世界工厂」廉价劳动力模式；非洲劳动人口再多，也错过传统低成本制造时代，红利甚至可能变负。</div>
    <div class="relation"><strong>关系：</strong>「发展是最好的避孕药」出自印度抵制西方强制控人口——现代化、城市化、受教育提升会自然压低生育（人口转变理论）。人口爆炸论（罗马俱乐部式工程思维）被欧洲历史数据证伪。发展与生育是互为因果，合拍则顺，不合拍则人多也没用。</div>
    <div class="action"><strong>怎么用：</strong>别把「老龄化/少子化」简化成「缺工人就完了」或「人少就轻松」——先问：当下生产模式还需要哪种人口结构？</div>
    <div class="quote"><strong>原文依据：</strong>「劳动人口红利实现是有条件的……跟你的经济发展的阶段息息相关」「发展是最好的避孕……随着社会现代化……生育率都会下来」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">二、年轻人怎么想：default翻转、成本与风险</h2>

  <div class="card card-purple">
    <h3>在讲什么：男女大学生婚育观（21年 vs 今年）</h3>
    <p><span class="speaker speaker-guest">李婷</span>做了两期大学生调查（21年偏95后；今年偏00/05后）。</p>
    <div class="highlight"><strong>关键理解：</strong>理想子女数五年前约1.8（接近国际「约两个」文化共识），今年意愿显著下降——温和渐进变成剧烈变化。<strong>社会默认模式翻转：</strong>过去问「为什么不结婚/不生」；现在问「你怎么想的要生」「难道还打算结婚吗」。婚育从default变成「很奇怪的选择」。</div>
    <div class="relation"><strong>关系：</strong>理想（文化上觉得几个好）与意愿（自己敢生几个）同时走低，但落差仍在——「不是不想，而是不敢」与「观念上也不再崇尚多生」并存。东亚婚育绑定极紧：婚外生育极低；「不婚自养」理想选项仅约0.8%；丁克不到10%。反向约束出现：打算生才愿结婚，婚育间隔缩短。</div>
    <div class="action"><strong>怎么用：</strong>讨论身边人时，先分清「观念不认同」与「风险/成本吓退」；政策若只砸钱不降低风险叙事，打不动女性侧。</div>
    <div class="pitfall"><strong>避坑：</strong>别用「去夫留子会成主流」吓自己——李婷判断不会成中国主流；真正结构是婚育仍绑定，但进入婚姻的门槛被生育意愿反向筛选。</div>
    <div class="quote"><strong>原文依据：</strong>「default选项……变成结婚生育成为一个……很奇怪的选择」「自己养育孩子……只占0.8%」「婚育绑定仍然很紧密」</div>
  </div>

  <div class="card">
    <h3>在讲什么：男女为何「侧重点」不同</h3>
    <div class="highlight"><strong>关键理解：</strong>女大学生更敏感婚姻/生育风险——职业路径、生育损伤与疼痛、婚姻破裂后怎么办；男大学生更盯现实成本——体面工作、房子、再大一点的房子。双方都在衡量代价，男性也在快速走低，只是幅度不如女性。</div>
    <div class="relation"><strong>关系：</strong>性别角色固化对双方都有害：社会仍默认男性是主要经济支撑，即使女方收入高，男方仍觉得必须有房有业才「够格」——这同时抑制了双方的婚育意愿。</div>
    <div class="action"><strong>怎么用：</strong>谈婚育谈判时，女方议题常是「风险分担条款」，男方议题常是「成本与资格门槛」；对齐这两张清单，比空谈「爱不爱」有效。</div>
    <div class="quote"><strong>原文依据：</strong>「女性特别是……下降得非常快」「男性考虑现实成本多一点，女性是考虑风险和潜在的机会成本更多一点」</div>
  </div>

  <div class="card card-green">
    <h3>在讲什么：为什么更想要女儿</h3>
    <div class="highlight"><strong>关键理解：</strong>五年前后大学生调查一致：偏好生女孩，且城乡、层次、家庭教育背景都同向。功能逻辑变了：老龄照料中女儿出力更多；「更容易带」；养儿子像「建设银行」（婚房、彩礼等），婚后却常去女方过年。双系/母系家庭兴起——大城市六个钱包、轮流带娃，母女关系在资源供给上重要性空前。</div>
    <div class="relation"><strong>关系：</strong>这与「仍希望婚育绑定、男性成家立业」并不矛盾——偏好翻转不等于传统性别角色已消亡；是功能回报变了，不是文化口号变了。</div>
    <div class="action"><strong>怎么用：</strong>别把「更想生女儿」读成「重女轻男新传统」；李婷提醒：真正生过的父母很少「后悔儿子」，儿子女儿效用不同，嘴上偏好≠终身后悔。</div>
    <div class="quote"><strong>原文依据：</strong>「持续的女孩偏好」「生儿子都是建设银行」「双系家庭的一个兴起甚至是母系家庭」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">三、信息、宿命、优绩与性别</h2>

  <div class="card card-orange">
    <h3>在讲什么：社交媒体为何劝退婚育</h3>
    <p><span class="speaker speaker-host">张琳</span>体感：同学圈「虽晚犹生」，与网上极致不生形成反差。</p>
    <div class="highlight"><strong>关键理解：</strong>负面信息更易被放大（演化上的风险警惕）。婚育本有苦有甜，但焦虑点在网上被放大成「共识」，反向掏空信心。更深一层（引韩炳哲《非物》）：过去是身体之知→道理之知；现在是先有信息叙事、再决定要不要体验——叙事够恐怖，就永远不进入体验。</div>
    <div class="relation"><strong>关系：</strong>信息茧房不全是坏——可把「生育损伤如何应对」放进知识库；危险在于把「道理之知」当成终点，放弃身体之知。</div>
    <div class="action"><strong>怎么用：</strong>刷到劝退贴时问：这是补充风险清单，还是替我做了「永不体验」的决定？需要决定时，用一手样本（身边真实父母/伴侣）校准，而不是用算法热度校准。</div>
    <div class="quote"><strong>原文依据：</strong>「先有了信息的空间……先有了叙事……如果叙事很恐怖……就不会再有体验」「从身体之知到道理之知，现在……有了道理之知，你就放弃身体之知」</div>
  </div>

  <div class="card card-red">
    <h3>在讲什么：超低生育是终极宿命吗？</h3>
    <p><span class="speaker speaker-guest">李婷</span>2021起追问五年，发了相关论文，仍未完全想明白——因为要找的是可逆/可适应的机制，不是表面理由。</p>
    <div class="highlight"><strong>关键理解：</strong>根本动力：社会更替从「家庭/身份制共同体」转向「个体竞争成就」。生产、消费、认同都个人化；平台经济（一个人点外卖比两人做饭还省）支撑独居——东亚未婚青年独居比例最高。但生育在生物学上要求长期协作（直立行走→骨盆→本质「早产」、需长时间照料）。硬件（协作生育）与系统（个体化）冲突。</div>
    <div class="relation"><strong>关系：</strong>东亚最低，因优绩主义与考试分流压力最大。完全逆转难；若评价体系多元化、让多数「其实喜欢孩子」的人有空间，可缓解维持。不是「必死」，也不是「政策一喊就回2.1」。</div>
    <div class="action"><strong>怎么用：</strong>个人层面：别把「个体成长」与「家庭协作」当成零和道德审判，而是承认张力后做显式取舍。社会层面：缓解竞争单一标尺，比单纯发补贴更贴近机制。</div>
    <div class="quote"><strong>原文依据：</strong>「很古老的电脑的硬件……操作系统升级太快了，硬件根本跟它不兼容」「东亚是优绩主义最甚……竞争压力最大」</div>
  </div>

  <div class="card">
    <h3>在讲什么：优绩主义为何劝退生育</h3>
    <p><span class="speaker speaker-host">张琳</span>误读链条：优绩者是否会「生更多更好」来碾压？李婷否定。</p>
    <div class="highlight"><strong>关键理解：</strong>两条链：① 生育损己利人、与自我发展抢时间——优绩越盛，天平越偏向个人竞争，生孩子越「不划算」。② 全社会以清北式评价为「升天」，家庭不惜代价砸教育→成本与焦虑无限扩张，再叠加孩子心理健康，把生育的经济/机会成本加码。</div>
    <div class="relation"><strong>关系：</strong>宏观上生育意愿常呈U形：极穷与极富相对更高，中间阶层（工薪/中产）最低——「越富越不生 / 越差越扎堆生」的热搜叙事都过简。</div>
    <div class="action"><strong>怎么用：</strong>若你卡在「再卷一点再配得上生」：识别这是优绩时钟在抢协作窗口；把「够格」标准从外部排名改成可协商的家庭资源配置。</div>
    <div class="quote"><strong>原文依据：</strong>「工作家庭平衡是永远平衡不了的」「优绩主义越盛行……越把生孩子作为不划算的事情」「大概能画成一条U形曲线……最低的是……中间」</div>
  </div>

  <div class="card card-purple">
    <h3>在讲什么：婚育是港湾还是风险源？</h3>
    <div class="highlight"><strong>关键理解：</strong>小红书叙事常把婚姻本身当风险。欧美研究则见阶层分层：中底层不婚/高离婚成「劣势模式」；高社会经济地位结婚更多、更稳——强强联合巩固阶层与财富（「不平等从结婚就开始」）。对中国：变迁中机会仍在，分层没那么绝望，不能直接套美国结论。</div>
    <div class="relation"><strong>关系：</strong>同一制度，对资源充足者是确定性放大器，对脆弱匹配者是风险放大器——「婚育降低不确定性」只在特定阶层成立。</div>
    <div class="action"><strong>怎么用：</strong>评估一段关系时问：对方是风险对冲还是风险输入（负债、照料赤字、暴力）？别用「结婚就稳定了」的抽象命题替代尽调。</div>
    <div class="quote"><strong>原文依据：</strong>「婚姻本身就成为一个风险的来源」「越到社会经济地位高的阶层，结婚的反而越多」「中国没有那么明显的分层……叠个甲」</div>
  </div>

  <div class="card card-orange">
    <h3>在讲什么：不对称的性别革命</h3>
    <p><span class="speaker speaker-host">张琳</span>问父职政策；<span class="speaker speaker-guest">李婷</span>先纠正概念再给机制。</p>
    <div class="highlight"><strong>关键理解：</strong>学术概念：公共领域（教育、就业）性别进步快，私人领域（家务育儿）仍女性主导。李婷补充：不止不平等，是<strong>失衡</strong>——传统分工曾与农业/早期工业匹配（角色不平等但协作平衡）；今天个体化、去性别化竞争下，女性定位已变，家庭需求错位：女要事业被支持，男的default仍是外出挣钱。「操作系统升级了，配置没变。」</div>
    <div class="relation"><strong>关系：</strong>鼓励男性育儿假（如韩国）常遇「修了被歧视」——男性也被锁在个人发展轨道。西方乐观派曾幻想「挑选机制」：体贴顾家的男性最终才能成家，家庭走向平衡——代价是结婚生育进一步收缩。</div>
    <div class="action"><strong>怎么用：</strong>政策与家庭协商都别只喊「男性多做」；要改职场惩罚结构，否则假放了也没人敢休。个人：把「谁支持谁的事业」写成显式契约，而不是默认女方让步。</div>
    <div class="quote"><strong>原文依据：</strong>「不完全是一个不平等问题，是一个失衡的问题」「你说让女性继续牺牲，女性说那我才不干；男性……default模式就是要努力工作……我回不去」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">四、AI与人口学家的乐观主义</h2>

  <div class="card card-green">
    <h3>在讲什么：AI会让人更敢生，还是更不敢？</h3>
    <div class="highlight"><strong>关键理解：</strong>乐观：生育/照料外包、辅助育儿→成本骤降→意愿回升。悲观（正在发生的预期）：AI偏资本、贬低劳动力；年轻人最大资本是劳力，第一阶梯（实习/入门岗）被抽走→迷茫与社会性退出，婚育是典型退出项。结果可能是 mix，甚至意外路径。</div>
    <div class="relation"><strong>关系：</strong>AI同时作用于「育儿成本预期」与「自身立足预期」——后者不稳，前者再降也难兑换成勇气。</div>
    <div class="action"><strong>怎么用：</strong>个人规划别赌「AI带孩子」单一剧本；先加固自己可迁移的能力阶梯，再谈是否把AI当照料辅助。</div>
    <div class="quote"><strong>原文依据：</strong>「AI是一个偏资本的技术……抽走年轻人的第一层阶梯」「我自己都不知道我能怎么样，那我怎么有勇气去结婚甚至带一个孩子」</div>
  </div>

  <div class="card">
    <h3>在讲什么：深刻悲观基础上的乐观主义</h3>
    <div class="highlight"><strong>关键理解：</strong>人与社会有自反性；历史上担忧之事常未按剧本发生——马尔萨斯陷阱写出时工业与生产力已在突破；人口爆炸焦虑推动转型后，世界转入低生育。今天担心超低生育时，社会引擎（含AI）或在提供尚未意识到的出路。若真是「宿命」，能做的是适应；政策价值转为给年轻人与家庭「生活好一点点」——这本身就是文明演化。</div>
    <div class="relation"><strong>关系：</strong>乐观主语落在「过程可调适」，不落在「一定逆转回2.1」。不能左右终局，也能让此生婚育体验「好闻一点点」。</div>
    <div class="action"><strong>怎么用：</strong>把「国家剧本焦虑」降维成「此生此世的舒适与幸福」：支持具体的人多一点确定性，比站队末日或乌托邦更接近李婷的立场。</div>
    <div class="quote"><strong>原文依据：</strong>「怀有深刻的悲观主义基础的一个乐观主义者」「当我们担忧的事情他都不会发生」「即使不能左右他最终的终局，我们也可以在过程中去调整」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">五、嘉宾 vs 主持人 · 观点对照</h2>
  <div class="card">
    <h3>对话角色如何分工</h3>
    <table>
      <tr><th>维度</th><th><span class="speaker speaker-host">主持人张琳</span></th><th><span class="speaker speaker-guest">嘉宾李婷</span></th></tr>
      <tr><td>立场入口</td><td>31岁才做生育决定的当事人；叠甲「已决定仍恐惧」</td><td>人口学者；有一女且访谈时怀孕；后撤看结构</td></tr>
      <tr><td>常抛问题</td><td>人少会不会不卷？明星扎堆生=越差越生？优绩者是否多生碾压？</td><td>纠偏：竞争标尺、U形曲线、优绩是挤压而非多生</td></tr>
      <tr><td>体感素材</td><td>女足队「你怎么想的要生」；同学虽晚犹生 vs 网暴不生</td><td>两期大学生调查；理想/意愿落差；东亚独居数据</td></tr>
      <tr><td>情绪功能</td><td>把公共话题拉回微观挣扎</td><td>拒绝简单价值判断，追机制与适应</td></tr>
      <tr><td>对「下一代更轻松」</td><td>抛出普通人幻想（房价、教育、资源）</td><td>明确「不会」——除了地铁可能不那么挤</td></tr>
    </table>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">六、对比表 · 避坑 · 边界</h2>

  <div class="card">
    <h3>关键概念对比</h3>
    <table>
      <tr><th>对比项</th><th>A</th><th>B</th><th>别混用</th></tr>
      <tr><td>生育度量</td><td>理想子女数（文化上几个好）</td><td>意愿/总和生育率（敢生/实际）</td><td>理想高≠会生出来</td></tr>
      <tr><td>人口故事</td><td>人口红利（窗口×模式匹配）</td><td>发展避孕（现代化压生育）</td><td>人多≠红利；发展≠强制结扎替代品口号而已</td></tr>
      <tr><td>人少后果</td><td>幻想：不卷、房价降、资源宽</td><td>机制：标尺上移+预期收缩</td><td>分母变小不自动改变竞争定义</td></tr>
      <tr><td>性别议题</td><td>不对称革命（公私进度差）</td><td>失衡（需求错位、配置未升级）</td><td>只喊不平等会漏掉男性也被锁死</td></tr>
      <tr><td>婚育功能</td><td>高阶层：确定性/巩固优势</td><td>脆弱匹配：风险源</td><td>「结婚就稳定」不是普遍真理</td></tr>
      <tr><td>AI影响</td><td>照料外包→敢生</td><td>抽走入门岗→不敢生</td><td>技术叙事双刃，看预期落在哪侧</td></tr>
    </table>
  </div>

  <div class="card card-red">
    <h3>避坑总结（原文级误区）</h3>
    <ul>
      <li>以为下一代人少就教育/房价/公共资源自动变轻松——<strong>不会</strong>。</li>
      <li>把非洲/印度「年轻人口多」直接等同中国式人口红利——缺阶段与产业匹配则无效。</li>
      <li>用网上极致「坚决不生」代表全体青年——调查与身边「虽晚犹生」有落差。</li>
      <li>以为优绩主义者会靠「多生优生」碾压——机制是挤压自我发展时间与抬高教育成本。</li>
      <li>把美国婚姻阶层化绝望叙事直接套中国——李婷明确叠甲：中国仍在变迁、机会与分层不同。</li>
      <li>只鼓励男性育儿假却不改职场惩罚——韩国式「敢休被歧视」会空转。</li>
      <li>先被恐怖叙事填满再决定体验——可能永远失去身体之知。</li>
    </ul>
  </div>

  <div class="card card-green">
    <h3>方法边界：这些判断适用哪里</h3>
    <ul>
      <li><strong>结构解释强于道德指责：</strong>适用于理解宏观为何走低；不适用于命令任何个体「该不该生」。</li>
      <li><strong>「可缓解难逆转」：</strong>适用于政策预期管理；不承诺短期回升至更替水平。</li>
      <li><strong>婚育绑定：</strong>适用于当代中国/东亚主流；不否定少数婚外或单亲路径的存在，只是比例极低。</li>
      <li><strong>乐观主义：</strong>适用于「过程调适与生活改善」；不是「危机一定自动好起来」的躺平许可。</li>
    </ul>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>中国约1.0的超低生育率是代际萎缩趋势；人少不会自动带来不卷与资源宽裕。</li>
    <li>深层张力：个体化竞争操作系统 vs 需要长期协作的生育硬件；东亚优绩主义把张力拧到最紧。</li>
    <li>年轻人default已翻转；女性忧风险、男性忧成本；女孩偏好上升反映照料与婚嫁成本功能变化。</li>
    <li>信息社会用叙事抢在体验之前，加速劝退；AI同时承诺降成本与抽走青年阶梯。</li>
    <li>李婷的态度：不简单喊好/坏，追机制；在悲观底色上保留历史自反与此生调适的乐观。</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>读任何「少子化红利」文章：强制写两行——竞争标尺会不会上移？企业预期会不会收缩？</li>
    <li>若在做婚育决定：把「风险清单」（职业/身体/离婚）与「成本清单」（房/教育/时间）分列，再谈爱。</li>
    <li>刷婚育内容时标注：这是补知识库，还是替我做了「永不体验」的决定？</li>
    <li>家庭协商写清「谁的事业被优先支持、育儿假谁休、职场惩罚谁扛」——防操作系统与配置错位。</li>
    <li>把国家人口焦虑降维：本周能帮一个具体家庭减少的不确定性是什么（带娃、钱、信息校对）？</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>从「人少了下一代会更轻松吗？」转到「只要竞争定义人，分母变小只改标尺；真正要问的是协作型生育如何在个体化社会里被重新配置——以及我们能否在不知终局的剧本里，让此刻的生活好闻一点点。」</p>
</div>

<div class="footer">
  <p>人文清华播客 · 144 · 嘉宾李婷（清华社会学系）· 主播张琳 · 音频工作坊整理</p>
</div>

</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
