/**
 * 东腔西调 Vol.293｜远方与另一种生活：现代人的出走与安顿｜嘉宾：刘擎
 * 输入: liuqing_travel_elsewhere.txt
 * 输出: liuqing_travel_elsewhere-总结.svg
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'liuqing_travel_elsewhere-总结.svg');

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

<h1>Vol.293｜远方与另一种生活：现代人的出走与安顿</h1>
<div class="meta">
  <span class="tag tag-blue">播客</span>
  <span class="tag tag-purple">东腔西调</span>
  <span class="tag tag-orange">约52分钟</span>
  <span class="tag tag-green">旅行哲学</span>
  <span class="tag tag-red">现代自我</span>
  <span class="tag tag-gray">主播何必 × 嘉宾刘擎</span>
</div>

<div class="summary-line">
<strong>一句话概括：</strong>现代人的人生剧本不再给定，旅行成为寻找「素材」与测试「生活在别处」的途径。刘擎认为出走与安顿是同一个人的两面（鲁滨逊式回家又出走）；旅行的启蒙价值不在找到唯一真理，而在看见另一种洞穴，从而意识到眼前生活并非天经地义——并在开放姿态下用他者反观自己。
</div>

<div class="timeline">
  <h3>关键时间节点</h3>
  <div class="timeline-item"><span class="timeline-time">02:13</span><span class="timeline-text">鲁滨逊是现代人缩影：不断回家又出走</span></div>
  <div class="timeline-item"><span class="timeline-time">04:47</span><span class="timeline-text">人生剧本不再给定：需向远方借「素材」</span></div>
  <div class="timeline-item"><span class="timeline-time">09:38</span><span class="timeline-text">新疆到乌兹别克斯坦：相似地理，不同政治烙印</span></div>
  <div class="timeline-item"><span class="timeline-time">13:01</span><span class="timeline-text">从贵族壮游（Grand Tour）到大众旅行</span></div>
  <div class="timeline-item"><span class="timeline-time">20:20</span><span class="timeline-text">空中 WiFi：旅途本身也可从容</span></div>
  <div class="timeline-item"><span class="timeline-time">25:22</span><span class="timeline-text">阿曼：文化复杂远超刻板印象</span></div>
  <div class="timeline-item"><span class="timeline-time">28:48</span><span class="timeline-text">乌兹开车：狂野与守规则并存</span></div>
  <div class="timeline-item"><span class="timeline-time">33:09</span><span class="timeline-text">走马观花与偏见：开放才冲击，封闭会加固成见</span></div>
  <div class="timeline-item"><span class="timeline-time">41:06</span><span class="timeline-text">生活在别处：远方反观自己的节奏与同理心</span></div>
  <div class="timeline-item"><span class="timeline-time">44:10</span><span class="timeline-text">旅行是启蒙：看见另一洞穴，测试是否真想离开</span></div>
</div>

<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram">
    <div class="node">剧本不再给定<br/><small>自愿共同体</small><br/><small>自我需自编</small></div>
    <div class="arrow">→</div>
    <div class="node node-orange">出走寻素材<br/><small>好奇 + 支付力</small><br/><small>看人家怎么活</small></div>
    <div class="arrow">→</div>
    <div class="node">他者冲击<br/><small>打破刻板印象</small><br/><small>复杂优于标签</small></div>
    <div class="arrow">→</div>
    <div class="node node-green">安顿与启蒙<br/><small>反观自身选择</small><br/><small>测试「别处」</small></div>
  </div>
  <p style="text-align:center;color:#64748b;font-size:14px;margin-top:8px;">没有可安顿的「家」，就无所谓远行——漂泊≠远行</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p><strong>错觉1：</strong>旅行必然让人更开放、更幸福 → 若心态封闭，异国景观反而加固成见；「生活在别处」也可能被测出「其实我更需要安定」。<br/>
  <strong>错觉2：</strong>走马观花毫无价值 → 东浩纪式观点：浅游也能冲击信息茧房，但前提是开放形态。<br/>
  <strong>错觉3：</strong>一种文化可用一两个标签概括 → 内部丰富性远大于标签；刻板印象只是脑力省电，不是真相。</p>
</div>

<div class="section">
  <h2 class="sec-title">一、为何现代人要出走？</h2>

  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">刘擎</span>鲁滨逊 = 现代人缩影</h3>
    <p><strong>在讲什么：</strong>林猛《自然社会》借《鲁滨逊漂流记》指出：鲁滨逊「在家待不住」——荒岛、经商、回家结婚草草了事、又再出走——笛福几乎不写「在家」的生活。</p>
    <p><strong>关键理解：</strong>传统社会自我嵌在稳定亲缘共同体里，「我是谁」不用天天追问；现代流动后，共同体变成自愿结成的、意愿会变的不稳定结构，自我敏感性升高，需要素材来编自己的剧本。</p>
    <div class="quote">「现代人他这个剧本不是给定的……你需要有一个素材……看看人家都怎么活的，我可以这样吗，可以那样吗。」</div>
    <div class="relation">关系：出走动机 = 自我理解需求 + 好奇心 + 中产支付力与交通便利 → 旅行成为大众趋势。</div>
  </div>

  <div class="card">
    <h3><span class="speaker speaker-host">何必</span>提问线：十一想走、回来发誓再也不走</h3>
    <p>主播用自身体验开场：明知累仍冲动去远方（中亚），回来发誓明年十一「只想在北京待着」——妻子提醒他去年也这么说过。</p>
    <div class="highlight">刘擎回应：这不是单纯「成瘾」，而是现代人的癖好与习惯——旅行已是生活的一部分；写书待久了就会想走出去。</div>
  </div>

  <div class="card card-green">
    <h3><span class="speaker speaker-guest">刘擎</span>他者作为调试生活的资源</h3>
    <p>西班牙之行：在被贴上「欧猪」标签的国家，看到不一定要极高 GDP 才能有松弛感——晚上喝啤酒、唱歌跳舞可以是常态。</p>
    <p>对照：中国现代化的「落后赶超」紧迫感 + 市场效率 + 功利主义 → 紧张竞争；美国亦进取，「不做有用的事」常被视作浪费。他者提供「可否调低功利刻度」的参考，而非简单优劣判决。</p>
    <div class="action">怎么用：旅行时刻意问「这里什么被默认、什么被允许」——带回可调试的选项，而非打卡清单。</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">二、相似与差异：从新疆到中亚到阿曼</h2>

  <div class="card card-orange">
    <h3><span class="speaker speaker-host">何必</span>新疆 ↔ 乌兹别克：味觉上的政治边界</h3>
    <p>绿洲农业、洋葱羊肉面食、饺子（当地称 Manti，近「馒头」音）高度相似；但苏联影响带来酸奶油蘸饺、土豆馅——一尝就能识别「中亚味」与「中国味」。</p>
    <div class="relation"><span class="speaker speaker-guest">刘擎</span>Nation 兼具文化与政治：早期地理决定大，后来政治边界内交流更强；自然 + 人为共同构成文化。</div>
  </div>

  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">刘擎</span>阿曼访学：惊讶而非防御</h3>
    <p>国际会议主题关乎世界主义；现场看到礼貌、干净、舞蹈音乐幽默，以及同一文化内「包裹的日常」与「奔放的表演」并存。</p>
    <div class="quote">「看到文化上的不同，并不一定是防御性态度……对我来说是惊讶：另一种文化可以同样有非常灿烂的成果。」</div>
    <div class="pitfall">避坑：对伊斯兰/阿拉伯世界抱「蒙昧」刻板印象；短期一周仍浅，但现场冲击能打碎书本外的凝固预判。</div>
  </div>

  <div class="card card-green">
    <h3><span class="speaker speaker-host">何必</span>乌兹司机：狂野启动 × 遇人必刹</h3>
    <p>推背感极强，但路口与行人面前守规则——塔什干、希瓦、布哈拉、撒马尔罕皆然。结果是乘客晕车，却读出文化内部的「狂野 + 现代规则」并存。</p>
    <div class="highlight">共识：任何文化的内部丰富性，远大于一两个标签；刻板印象是脑力算法的省电模式，不是生活常态。</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">三、壮游 → 大众游：休闲取代人生教育？</h2>

  <div class="card">
    <h3><span class="speaker speaker-host">何必</span>Grand Tour 史：贵族子弟的一年到八年</h3>
    <p>西北欧富裕家庭派 15–16 岁孩子：巴黎宫廷 → 意大利/罗马 → 更有钱者至希腊；导师记日记、有奖有罚；多语与共同宫廷文化塑造贵族外交共同体。</p>
    <p>1845 伦敦第一家面向市民的旅行社：火车轮船压缩时空，民族差异感反而被快速对照放大——「英国人 vs 法国人 vs 土耳其」。</p>
  </div>

  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">刘擎</span>贵族特权的大众化缩影</h3>
    <p>现代许多权利与爱好，本是贵族特权；现代化把旅行变成大众物——也是新阶层定义自身的过程。贵族旅行多带使命（教育、外交、调查如托克维尔）；平民主轴更常是满足好奇心。</p>
    <div class="relation">好奇心成为现代人重要的心智组成；交通（含航空）重塑「远方」的感受距离。</div>
  </div>
</div>

<div class="card">
  <h3>对比表①：出走 vs 安顿</h3>
  <table>
    <tr><th>维度</th><th>出走（喜新 / 探索）</th><th>安顿（厌旧的反面：求稳）</th></tr>
    <tr><td>心理动力</td><td>好奇、另类想象、「生活在别处」</td><td>确定性、可靠收入、免灾感</td></tr>
    <tr><td>鲁滨逊形象</td><td>荒岛、再出海、待不住家</td><td>仍要回家；没有家则无「远行」</td></tr>
    <tr><td>旅行功能</td><td>测试是否真想离开；收集剧本素材</td><td>测完可能确认「眼前也不错」</td></tr>
    <tr><td>个体差异</td><td>欲望结构中探索倾向更强者</td><td>保守倾向更强者；比例因人而异</td></tr>
    <tr><td>边界</td><td>一味出走易成漂泊，失去参照</td><td>一味安顿易把现状当天经地义</td></tr>
  </table>
</div>

<div class="card card-orange">
  <h3>对比表②：壮游（Grand Tour）vs 大众游</h3>
  <table>
    <tr><th>维度</th><th>贵族壮游</th><th>现代大众旅行</th></tr>
    <tr><td>时长</td><td>常 1–5 年，甚至 8 年</td><td>数日到数周为主</td></tr>
    <tr><td>目的</td><td>人生教育、语言与宫廷文化、精英共同体</td><td>好奇、休闲、打卡景观</td></tr>
    <tr><td>陪伴结构</td><td>仆人 + 导师（日记奖惩）</td><td>攻略 App、旅行社定制路线</td></tr>
    <tr><td>节奏感</td><td>紧张的学习型游历</td><td>更从容，属休闲一部分</td></tr>
    <tr><td>社会含义</td><td>贵族特权与外交资本</td><td>特权大众化；新阶层自我定义</td></tr>
    <tr><td>风险</td><td>成本极高、排他</td><td>易沦为「见物不见人」的旅游者</td></tr>
  </table>
</div>

<div class="section">
  <h2 class="sec-title">四、浅游、偏见与启蒙</h2>

  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">刘擎</span>旅游者 vs 旅行者</h3>
    <p>引 Emily Thomas《旅行的意义》：1950 年代后真正「旅行」边缘化，兴起定制风景点的旅游业——进入景观拍照，连当地人也成风景，关联感虚幻。</p>
    <p>东浩纪：浅游也可冲击信息茧房。刘擎信一半——<strong>开放形态</strong>才易被冲击；<strong>封闭形态</strong>会用异国素材加固成见。</p>
    <div class="highlight">快递/外卖案例：中国效率领先是事实；西班牙松弛也是事实。开放地看双重性——便捷背后谁付代价；他者提供反思时刻，而非立刻下定论。</div>
  </div>

  <div class="card">
    <h3><span class="speaker speaker-guest">刘擎</span>旅行作为启蒙</h3>
    <p>启蒙不必等于「走出洞穴看见唯一太阳」；也可以是「看见另一个洞穴」，从而意识到自己的洞穴性——眼前安排是演化中的选择，不是天经地义（如亲子「打骂通例」的世代翻转与美剧对照）。</p>
    <div class="quote">「没有抵达的地方，永远对你构成一种生活的另类想象……旅行是给『生活在别处』做测试。」</div>
    <p>测试两种结果：真要改变；或发现「我的生活也不错」。人同时喜新厌旧——两面性，比例因人而异；旅行澄清欲望结构。</p>
  </div>

  <div class="card card-red">
    <h3>避坑总结</h3>
    <ul>
      <li><strong>用攻略堆信息代替理解：</strong>同质打卡文（古城、砍价、抓饭）易让人头晕；何必发现十年前学当地语的留学生长文更有用——耐心讲城市史与可验证的馆子。</li>
      <li><strong>防御性文化接触：</strong>不适 → 防备 → 标签固化；刘擎示范的是惊讶与尊敬，并可批评，而非凝固预判。</li>
      <li><strong>社交媒体预判锁死体验：</strong>防患之心大于包容是生物性默认；包容需习得。信息爆炸下更易「虚假确定性」。</li>
      <li><strong>把当地人当风景：</strong>打卡式旅游见物不见人，关联感空落。</li>
      <li><strong>把远方浪漫化为唯一救赎：</strong>《革命之路》式「巴黎=愿景」——出走冲动与安顿冲动会冲突；远行需相对「家」才有意义。</li>
      <li><strong>以偏概全他国：</strong>美国服务草台、西班牙松弛、中国便利各有弱项与红利；「不要以偏概全」。</li>
    </ul>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">五、方法边界</h2>
  <div class="card card-orange">
    <h3>何种旅行、何种态度，适用到哪里</h3>
    <table>
      <tr><th>做法</th><th>适用</th><th>上限 / 失效条件</th></tr>
      <tr><td>深度壮游式学习</td><td>有时间、语言与导师资源；志在比较研究</td><td>成本高；大众难复制；紧张学习不等于休闲幸福</td></tr>
      <tr><td>开放型浅游</td><td>时间有限仍想破茧房</td><td>心态封闭则无效甚至加固偏见</td></tr>
      <tr><td>生活在别处测试</td><td>对现状不安、想澄清欲望结构</td><td>测完可能更想安顿；不等于必须移民式出走</td></tr>
      <tr><td>日常中的他者关注</td><td>不出远门也能练同理心</td><td>缺乏真实碰撞时仍易抽象空谈</td></tr>
      <tr><td>刻板印象省电</td><td>快速定向、生存警觉</td><td>当真相用则伤害理解与共处</td></tr>
    </table>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>

  <h3>核心要点</h3>
  <ul>
    <li>现代自我的剧本不再给定；旅行是收集「别人如何生活」素材的强动机，也是好奇心的大众化实现。</li>
    <li>出走与安顿是同一现代人的两面（鲁滨逊）：没有可安顿的家乡，远行就退化成漂泊。</li>
    <li>文化冲击的正确姿态是惊讶与开放，而非防御；内部复杂性 &gt; 标签。</li>
    <li>壮游是人生教育，大众游常是休闲；浅游有价值，但取决于开放还是封闭。</li>
    <li>启蒙可以是「看见另一洞穴」；旅行测试「生活在别处」是真愿景还是浪漫投射。</li>
  </ul>

  <h3>行动清单</h3>
  <ol>
    <li><strong>出行前换一份「深源」：</strong>少刷同质打卡，找一篇懂当地语言/长住者写的历史与生活笔记（哪怕过时十年）。</li>
    <li><strong>现场设两个观察题：</strong>①这里什么被默认允许？②我的哪个「天经地义」其实只是选项？</li>
    <li><strong>接触不适时先标「惊讶」再标「对错」：</strong>延迟防御反应 24 小时，记下具体人与场景，而非标签。</li>
    <li><strong>回家做一次「别处测试复盘」：</strong>哪些想改、哪些确认要保留——写出出走/安顿在自己身上的比例。</li>
    <li><strong>日常练他者：</strong>把快递外卖等「便利背后的人」看见；同理心不必等护照盖章。</li>
  </ol>

  <h3>关键认知转变</h3>
  <p>远方的意义，不只是风景与休息，而是给现代人一面镜子：在剧本自编的时代，用另一种生活校准自我——既可能把你推出去，也可能让你更安稳地待在此处。喜新与求安都是人性；旅行的价值，是让你看清自己更靠近哪一边，以及如何带着开放，与差异共处。</p>
</div>

<div class="footer">东腔西调 Vol.293 · 何必 × 刘擎 · 远方与另一种生活 · 基于转录总结 · audio-workshop</div>

</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
