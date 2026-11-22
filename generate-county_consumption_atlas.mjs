import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'county_consumption_atlas-总结.svg');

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

const body = `<div class="container">

<h1>85. 县城消费图鉴｜那些一线城市看不到的消费真相</h1>
<div class="meta">
  <span class="tag tag-blue">商业有厘头</span>
  <span class="tag tag-purple">县域消费</span>
  <span class="tag tag-orange">约55分钟</span>
  <span class="tag tag-green">衣食行玩购社交</span>
  <span class="tag tag-gray">Patrick / Cecilia · 陆建新 · Shadow</span>
</div>

<div class="summary-line">
<strong>一句话概括：</strong>县域不是一线的缩小版，而是覆盖 7.24 亿人口、54 万亿 GDP 的「鲜活现代化市集」——消费力来自产业与厂子，决策服从熟人社会与性价比，品牌渗透靠渠道与口碑，而非一二线打法的降级复制。
</div>

<div class="timeline">
  <h3>时间轴（Show Notes）</h3>
  <div class="timeline-item"><span class="timeline-time">03:05</span><span class="timeline-text">县域基本盘：7.24 亿人口、1867 个县级单元、南北差异巨大</span></div>
  <div class="timeline-item"><span class="timeline-time">09:43</span><span class="timeline-text">衣｜居家平价（拼多多/直播）· 出门显贵（爱步/歌迪/朗姿）</span></div>
  <div class="timeline-item"><span class="timeline-time">18:33</span><span class="timeline-text">食｜网红遇冷、本土老店常青；咖啡奶茶偏年轻场景</span></div>
  <div class="timeline-item"><span class="timeline-time">27:42</span><span class="timeline-text">行｜家家有车；四线新能源渗透率从 26% 飙到 55%</span></div>
  <div class="timeline-item"><span class="timeline-time">32:18</span><span class="timeline-text">玩｜麻将/绿道/健身房增速；低线电影票反比一线贵</span></div>
  <div class="timeline-item"><span class="timeline-time">40:14</span><span class="timeline-text">购｜买菜高度社区化；华为折叠屏成为社交代派</span></div>
  <div class="timeline-item"><span class="timeline-time">45:58</span><span class="timeline-text">社交｜熟人社会口碑 &gt; 大众点评；人情压力影响购买</span></div>
  <div class="timeline-item"><span class="timeline-time">49:57</span><span class="timeline-text">AI 抹平信息差：爸妈用豆包；县城是不同商业物种</span></div>
</div>

<div class="map">
  <h2>核心脉络图</h2>
  <div class="diagram">
    <div class="node">县域基本盘<br/><small>7.24亿人 · 产业厂子</small></div>
    <div class="arrow">→</div>
    <div class="node node-green">双轨消费<br/><small>居家平价 / 出门显贵</small></div>
    <div class="arrow">→</div>
    <div class="node node-orange">熟人社会<br/><small>口碑 · 人情 · 场景</small></div>
    <div class="arrow">→</div>
    <div class="node">渠道与 AI<br/><small>渗透差异 · 信息平权</small></div>
  </div>
  <p style="text-align:center;margin-top:8px;font-size:14px;color:#64748b;">衣食行玩购社交六板块，共同服从「生活半径小 + 性价比优先 + 熟人背书」</p>
</div>

<div class="correction">
  <h3>认知纠偏</h3>
  <p><strong>纠偏1：</strong>「下沉市场没消费力」→ 错。县域人口与 GDP 本身就是中国经济底盘；缺的往往是渠道渗透能力，不是购买力。</p>
  <p style="margin-top:8px;"><strong>纠偏2：</strong>「县城 = 一线缩小版」→ 错。品类发展路径完全不同，甚至县与县之间（迁安 vs 泊头、桐庐 vs 中西部）差距比想象大得多。</p>
  <p style="margin-top:8px;"><strong>纠偏3：</strong>「全国一碗水端平铺渠道」→ 不可行。南北产业结构、年轻人比重、流动性不同，必须当「不同商业物种」做本地化。</p>
  <p style="margin-top:8px;"><strong>纠偏4：</strong>「低线电影票更便宜」→ 反直觉：2025 春节档低线均价约 51 元，可比一二线高出约 18.6%。</p>
</div>

<!-- 一、基本盘 -->
<div class="section">
  <h2 class="sec-title">一、县域基本盘：不是边缘，是底盘</h2>

  <div class="card">
    <h3>7.24 亿人与「厂子支撑的消费力」</h3>
    <p><strong>在讲什么：</strong>主持人先立数据盘：1867 个县级单元、县域人口 7.24 亿（51.3%）、GDP 约 54 万亿（近 40%）、国土约 90%；再请嘉宾对照北方工业县城与南方特色产业县。</p>
    <p><strong>关键理解：</strong>消费力高度不均——义乌人均可支配收入可超一线，中西部县城可能只有约 1/3；「赶花钱」人群往往来自厂子、生意与特色产业，而非平均工资叙事。</p>
    <div class="relation"><strong>关系：</strong>房价与生活成本较低 → 住房压力小 → 可支配收入更多投向车、衣、3C、社交场合穿着。</div>
    <div class="action"><strong>怎么用：</strong>做县域生意先问「本地 GDP 靠什么」与「年轻人是否回流」，再谈品类；不要用全国均值估需求。</div>
    <div class="quote"><span class="speaker speaker-host">主持人 Cecilia</span>县域有 7.24 亿人口，占全国 51.3%……绝对是中国经济的真正底盘。<br/>
    <span class="speaker speaker-guest">嘉宾 陆建新</span>迁安工业收入占比约 70%，品牌与价格跟北京相差不大。<br/>
    <span class="speaker speaker-guest">嘉宾 Shadow</span>泊头是铸造之乡；回家发现同款衣服比北京买的还贵两三百。</div>
  </div>
</div>

<!-- 二、衣 -->
<div class="section">
  <h2 class="sec-title">二、衣｜居家平价，出门显贵</h2>

  <div class="card card-green">
    <h3>双轨穿衣：拼多多拖鞋 vs 爱步/歌迪</h3>
    <p><strong>在讲什么：</strong>县城穿衣呈现两极化——日常高度包容、线上拼多多/抖音直播极火；一旦有生意或社交场合，就认标志性品牌（爱步鞋、斐乐、歌迪、朗姿、之禾等）。</p>
    <p><strong>关键理解：</strong>认 logo 不认每季新款 → 奥莱、唯品会、折扣渠道更契合；歌迪甚至可送充值卡当「有面」礼物。耐克认勾但倾向打折买。</p>
    <div class="relation"><strong>关系：</strong>与一线「潮流迭代」不同，县域更接近「稳定符号消费」；年轻人圈子可出现 PXG 等「洋气」运动品牌，但专卖店未必有 Nike，常靠渠道商。</div>
    <div class="action"><strong>怎么用：</strong>服饰/鞋履进县域：① 保证 logo 清晰的性价比货盘；② 重视中年女装线下铺设；③ 奥莱/折扣区可作增长抓手（2025 新开奥莱 11 家均在三四线）。</div>
    <div class="quote"><span class="speaker speaker-guest">Shadow</span>出门要穿爱步，自己口头：咱们也穿上爱步了。<br/>
    <span class="speaker speaker-host">Patrick</span>下楼逛超市拖鞋 + 阿迪就很融入；大家对品牌更包容，少比试链。<br/>
    <span class="speaker speaker-host">Cecilia</span>歌迪全国过半门店在三线及以下，瞄准中年女性。</div>
    <div class="pitfall"><strong>边界：</strong>南北不同——南方产业链更丰富、款式杂且便宜；北方品牌与正式风格更固定。不可一套货盘打全国。</div>
  </div>
</div>

<!-- 三、食 -->
<div class="section">
  <h2 class="sec-title">三、食｜网红遇冷，老店常青</h2>

  <div class="card card-orange">
    <h3>场景决定饮品，口碑决定餐饮</h3>
    <p><strong>在讲什么：</strong>瑞幸/库迪/蜜雪/茶百道等下沉很深（三线及以下门店占比常超 30%），但「打工人人手一杯」的心境在回乡场景几乎消失；餐饮上百货未必依赖大连锁，二三十年本地老店更稳。</p>
    <p><strong>关键理解：</strong>口味固定 + 熟人社会 → 第一炮打不响就再没人去；流动人口多的县更易接受 fusion，老龄化/低流动性县则老店护城河极深。</p>
    <div class="relation"><strong>关系：</strong>与「衣」的双轨类似——日常烟火气（烧烤、热干面、无牌饮品店）与偶尔社交（咖啡馆约朋友）并存；星巴克更像商场歇脚，不是第三空间办公。</div>
    <div class="action"><strong>怎么用：</strong>新餐饮/饮品进县城，优先绑定「年轻人聚会/等人」场景，或嫁接本地招牌菜体系；别假设商场餐饮层一定是人流引擎。</div>
    <div class="quote"><span class="speaker speaker-guest">陆建新</span>同龄人说不喝咖啡奶茶——中午必须睡觉。<br/>
    <span class="speaker speaker-guest">Shadow</span>麻辣火锅鸡老店开二三十年；聚餐基本就那几家固定店。<br/>
    <span class="speaker speaker-host">Patrick</span>回县城拿着咖啡逛街会觉得格格不入；更想烤串啤酒。</div>
  </div>
</div>

<!-- 四、行 -->
<div class="section">
  <h2 class="sec-title">四、行｜新能源渗透，核心价位十万级</h2>

  <div class="card">
    <h3>公交弱 → 家家有车 → 电车下沉加速</h3>
    <p><strong>在讲什么：</strong>公交班次与覆盖不足，电三轮补最后一公里；滴滴起步价可低至五六元甚至过马路也打车。新能源在四五线渗透率快速爬升（节目引用：四线约从 26% 到 55%），一线则近乎持平。</p>
    <p><strong>关键理解：</strong>全国汽车核心价位仍在约 10 万；县域多见比亚迪、埃安、荣威，吉利星愿（约 6–10 万）成四五线热销；理想/问界/小米等高价电车少见。结婚配车、双职工各一辆、闲时开网约车是常见路径。</p>
    <div class="relation"><strong>关系：</strong>车多但道路规划滞后 → 堵车 → 短途买菜反而骑电动车更快；与「购」里社区化买菜互相强化。</div>
    <div class="action"><strong>怎么用：</strong>车企/出行服务盯 6–15 万性价比电车与售后便利；别用北上广「25 万+ 主流」假设下沉。</div>
    <div class="quote"><span class="speaker speaker-guest">陆建新</span>村里都能打到滴滴；年轻人过马路也打车，起步价很便宜。<br/>
    <span class="speaker speaker-host">Cecilia</span>四五线卖最好的不是 BBA，是吉利星愿。<br/>
    <span class="speaker speaker-guest">Shadow</span>比亚迪特别多；很少看到理想问界。</div>
  </div>
</div>

<!-- 五、玩 -->
<div class="section">
  <h2 class="sec-title">五、玩｜慢生活与反直觉票价</h2>

  <div class="card card-purple">
    <h3>麻将绿道健身 + 电影票更贵</h3>
    <p><strong>在讲什么：</strong>中老年麻将/扑克/台球/网吧仍在；退休群体幸福感高——绿道、钓鱼、骑行、合唱团、羽毛球圈子。三四线健身房增速可达一线两倍以上（金属狗等「县城版乐刻」）。剧本杀/密室在三线及以下年增超 35%，四线及以下甚至约 51%。</p>
    <p><strong>关键理解：</strong>一线「花钱省时间」，回乡「花钱耗时间」（泡澡按摩选更久的那家）。电影因供给少、旺季要回本，低线春节档票价可显著高于北上广（如安徽大年初一 79.9 vs 一线约 49.8）。</p>
    <div class="relation"><strong>关系：</strong>慢时间感削弱咖啡外卖效率逻辑，强化户外与熟人休闲；与「食」里不喝打工人咖啡同一心境。</div>
    <div class="action"><strong>怎么用：</strong>休闲业态优先低固定成本（台球、社区健身）；高投入巨型密室需谨慎评估县城客流与回本周期。旅居避暑（如多伦租房 1000+/月）是退休消费切口。</div>
    <div class="quote"><span class="speaker speaker-guest">陆建新</span>春节回家觉得县城电影票至少不比北京便宜。<br/>
    <span class="speaker speaker-host">Patrick</span>北上广花钱省时间；回家花钱耗时间。<br/>
    <span class="speaker speaker-guest">Shadow</span>爸迷健身拉同龄人办卡；妈合唱团还买演出服。</div>
  </div>
</div>

<!-- 六、购 -->
<div class="section">
  <h2 class="sec-title">六、购｜社区买菜与折叠屏代派</h2>

  <div class="card card-green">
    <h3>半径五分钟 vs 社交型 3C</h3>
    <p><strong>在讲什么：</strong>买菜高度社区化——门口菜摊、本地连锁超市进居民点；叮咚/小象即便有也「远不如出门买」。反向开车去镇/村买特产馒头猪肉是「健康美味」本地定义。零食折扣店（如赵一鸣）受欢迎；超市升级生鲜、明亮化、鲜果切。</p>
    <p><strong>关键理解：</strong>手机上男性极认华为尤其折叠/三折叠——社交场合「刮刮一折」很气派；线下苏宁式比价+赠品仍有效。穿衣消费频率下降，吃与生鲜体验在升级；新城住宅区催生多商业中心。</p>
    <div class="relation"><strong>关系：</strong>社区化买菜 ↔ 电动车短途 ↔ 熟人推荐；折叠屏则接上「出门显贵」的符号逻辑。</div>
    <div class="action"><strong>怎么用：</strong>零售深耕 denser 网点而非中心仓速度神话；3C 用「孩子给父母换折叠」的人情故事做沟通。</div>
    <div class="quote"><span class="speaker speaker-host">Patrick</span>出门五分钟买调料；反向开一小时找村里特产。<br/>
    <span class="speaker speaker-guest">陆建新</span>华为折叠机社交很代派；线下店比价还能再便宜两百还送一堆。<br/>
    <span class="speaker speaker-guest">Shadow</span>门口两家赵一鸣，爸都会去买。</div>
  </div>
</div>

<!-- 七、社交与AI -->
<div class="section">
  <h2 class="sec-title">七、社交与 AI｜口碑与信息平权</h2>

  <div class="card card-orange">
    <h3>100 个 KOL 不如隔壁老王</h3>
    <p><strong>在讲什么：</strong>吃饭、台球、换折叠屏都是人传人；大众点评「不准」——低分店可能更好吃。上门做菜、私房蛋糕从熟人圈起盘。泰州朋友感到「人情绑架」：车要买亲戚的品牌、酒要亲戚的酒、空调要朋友卖的美的。</p>
    <p><strong>关键理解：</strong>嘉宾 Shadow 认为「一定因熟人而买」的压力因人而异，但「下意识先问熟人」几乎普遍。Patrick 总结：互联网打通后品牌包容性更强，更盯功能与性价比；生活高度场景化，营销不能只走高大上。</p>
    <div class="relation"><strong>关系：</strong>熟人社会解释了老店、固定馆子、渠道渗透难；AI（豆包）成为被低估的新渠道——父母主动用，县级在信息获取上更平权。</div>
    <div class="action"><strong>怎么用：</strong>投放权重向「本地意见领袖/邻里样板」倾斜；同时布局 AI 助手内的品牌可见度（问答场景）。</div>
    <div class="quote"><span class="speaker speaker-host">Cecilia</span>可能 100 个 KOL 都比不过隔壁老王的推荐。<br/>
    <span class="speaker speaker-guest">陆建新</span>从没教爸妈用 chatbot，他们却都会用豆包，遇事先问。<br/>
    <span class="speaker speaker-host">Patrick</span>县城不是缩小版一线，是非常鲜活、干净整洁的现代化市集。</div>
    <div class="highlight"><strong>方法边界：</strong>年轻人回流多的县能撑新业态；空心老龄化县则完全另一套结构——年轻人比重是消费结构的分水岭。</div>
  </div>
</div>

<!-- 对比表 -->
<div class="section">
  <h2 class="sec-title">八、对比表与避坑 / 行动清单</h2>

  <div class="card">
    <h3>一线视角 vs 县域现实</h3>
    <table>
      <thead>
        <tr><th>维度</th><th>一线城市常见假设</th><th>县域现场（节目证据）</th></tr>
      </thead>
      <tbody>
        <tr><td>消费力</td><td>下沉弱、只买便宜货</td><td>产业/厂子支撑；同款衣可贵过北京；折叠屏代派</td></tr>
        <tr><td>穿衣</td><td>追新季潮流</td><td>居家平价 + 出门稳定 logo；奥莱/折扣优先</td></tr>
        <tr><td>餐饮</td><td>连锁与网红店引流</td><td>本地老店+熟人复购；商场可以几乎没有大餐饮</td></tr>
        <tr><td>出行</td><td>地铁公交为主 / 车 25 万+</td><td>家家有车；核心价位约 10 万；电车渗透飙升</td></tr>
        <tr><td>娱乐定价</td><td>低线更便宜</td><td>电影票旺季可显著更贵；健身房反而增速快</td></tr>
        <tr><td>买菜</td><td>即时零售/App</td><td>社区网点五分钟可达；App 慢就不如出门</td></tr>
        <tr><td>决策信息</td><td>大众点评 / 中心化媒体</td><td>熟人口碑；豆包等 AI 抹平信息差</td></tr>
        <tr><td>时间观</td><td>花钱买效率</td><td>花钱耗时间；慢节奏与户外幸福</td></tr>
      </tbody>
    </table>
  </div>

  <div class="card card-orange">
    <h3>避坑总结</h3>
    <ul>
      <li>用「一线降级」模板铺全国渠道——忽略县际差异与渠道毛细血管能力。</li>
      <li>假设县城「没人喝咖啡/没消费力」——真实是场景与人群分层，不是全盘缺失。</li>
      <li>迷信大众点评星级做选址——熟人社会里评分体系经常失灵。</li>
      <li>高投入业态（巨型密室等）按一线逻辑下沉——租金回收与客流半径未必成立。</li>
      <li>只盯平均工资——忽视厂主/生意人的头部消费与全家托举结构。</li>
      <li>忽略 AI 问答成为爸妈第一信息入口——品牌「搜不到/答不出」等于隐形。</li>
    </ul>
  </div>

  <div class="card card-green">
    <h3>行动清单（可立刻执行）</h3>
    <ol>
      <li>画一张目标县的「产业地图」：厂子/特色产业/年轻人回流率，再决定品类优先级。</li>
      <li>服饰/3C：准备「显贵符号 + 折扣可达」双货盘，测试奥莱/线下比价赠品组合。</li>
      <li>餐饮/休闲：先嵌入 3–5 个本地意见领袖试吃/试玩，再谈投放；老店合作优于硬开网红店。</li>
      <li>零售：加密社区店而非只拼中心仓时效；生鲜卖相与明亮动线按「升级版市集」设计。</li>
      <li>内容与增长：把豆包等 AI 问答场景列入监测；用「隔壁老王」式案例替代纯 KOL 堆量。</li>
    </ol>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>县域是底盘级市场：人口与 GDP 体量巨大，但内部方差极大，不能当单一市场。</li>
    <li>消费逻辑是双轨：日常性价比与线上平价，社交场合认稳定品牌符号。</li>
    <li>决策基础设施是熟人社会 + 生活半径小；渠道能力比「品牌高大上」更决定胜负。</li>
    <li>新能源车、社区零售、本地健身等在快速变化；电影票等供给约束品类会出现反直觉高价。</li>
    <li>AI 正在抹平信息差，可能成为低线品牌心智的新战场。</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>把目标区县当「物种」研究，而不是一线 SKU 打折清仓。</li>
    <li>营销预算从中心化媒体挪一部分给邻里样板与 AI 可见度。</li>
    <li>产品定价锚在功能与性价比，符号溢价留给明确社交场景。</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>从「下沉 = 低价穷人市场」转向「现代化市集 + 产业阶层 + 熟人网络」。一线看不见的真相，往往不是更穷，而是另一套时间观、信任链与渠道语法——读懂它，才谈得上进入它。</p>
</div>

<div class="footer">商业有厘头 · 85. 县城消费图鉴 · 主播 Patrick / Cecilia · 嘉宾 陆建新（迁安）/ Shadow（泊头） · 根据转录稿整理</div>

</div>`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
