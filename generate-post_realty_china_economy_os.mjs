import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'post_realty_china_economy_os-总结.svg');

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

<h1>我们已经进入“后房地产时代”：中国经济的下一套“操作系统”会是什么？</h1>
<div class="meta">
  <span class="tag tag-blue">播客</span>
  <span class="tag tag-purple">墙裂坛</span>
  <span class="tag tag-orange">约62分钟</span>
  <span class="tag tag-green">嘉宾：朱鹤（CF40）</span>
  <span class="tag tag-red">中国经济新范式</span>
</div>
<div class="summary-line">围绕 CF40 旗舰报告《China's Economy Towards a New Paradigm》，本期核心不是“下一套 OS 是什么成品”，而是：过去五年宏观几乎只发生一件事——房地产大幅调整；当它进入阶段性企稳，冲击在系统性减弱，但企稳≠回到过去。报告用“新范式”描述正在进行的运行状态（实然），而非 IMF 式改革清单（应然）。朱鹤给出的普通人解药是：忘掉宏大叙事，认真过日。</div>

<div class="timeline">
  <h3>关键时间轴</h3>
  <div class="timeline-item"><span class="timeline-time">02:48</span><span class="timeline-text">为何用「新范式」而非「新模式」：描述未来五年运行框架，转型未完成</span></div>
  <div class="timeline-item"><span class="timeline-time">12:01</span><span class="timeline-text">冲击减弱≠回到过去：结构企稳、相对稳态，不是翻回旧 OS</span></div>
  <div class="timeline-item"><span class="timeline-time">17:29</span><span class="timeline-text">AI 提效为何需求不足：缺劳动报酬与最终需求的链接，可加剧供需失衡</span></div>
  <div class="timeline-item"><span class="timeline-time">18:28</span><span class="timeline-text">改革慢与历史幻觉：时间幻觉 + 叙事幻觉；时机/权衡/排序/慢调</span></div>
  <div class="timeline-item"><span class="timeline-time">23:31</span><span class="timeline-text">丹阳镜片到老干妈：新经济渗透旧产业，像生孩子一样漫长</span></div>
  <div class="timeline-item"><span class="timeline-time">25:31</span><span class="timeline-text">AI「表演」vs 解决问题：硬套不算场景，风扇故事=求真务实</span></div>
  <div class="timeline-item"><span class="timeline-time">30:55</span><span class="timeline-text">开源闭源：两种生态共存非小概率；关键是性价比而非场景大小</span></div>
  <div class="timeline-item"><span class="timeline-time">33:17</span><span class="timeline-text">服务业与工资：劳动力涌入快于需求，人均工资起不来</span></div>
  <div class="timeline-item"><span class="timeline-time">36:03</span><span class="timeline-text">灵活就业：本质是社保覆盖问题，不是工作性质问题</span></div>
  <div class="timeline-item"><span class="timeline-time">40:00</span><span class="timeline-text">企业融资变化：少负债多利润；银行资产扩张可与 GDP 脱钩</span></div>
  <div class="timeline-item"><span class="timeline-time">44:35</span><span class="timeline-text">《天下的当代性》：无外、内因主导；汉字文明嵌入的局限</span></div>
  <div class="timeline-item"><span class="timeline-time">50:11</span><span class="timeline-text">出海与人民币：贸易成新生产关系；水星/火星模式与主导货币</span></div>
  <div class="timeline-item"><span class="timeline-time">58:26</span><span class="timeline-text">忘掉新范式认真过日：宏大叙事耽误个人生活</span></div>
</div>

<div class="map">
  <h2>核心脉络</h2>
  <div class="diagram">
    <div class="node">房地产 OS<br/>剧烈调整五年</div>
    <div class="arrow">→</div>
    <div class="node node-orange">结构企稳<br/>冲击系统减弱</div>
    <div class="arrow">≠</div>
    <div class="node">回到旧 OS<br/>房价再起</div>
  </div>
  <div class="diagram" style="margin-top:12px;">
    <div class="node" style="font-size:14px;">新经济=APP<br/>少债多利润</div>
    <div class="arrow">渗透</div>
    <div class="node node-green" style="font-size:14px;">旧产业换零件<br/>忒修斯之船</div>
    <div class="arrow">?</div>
    <div class="node node-orange" style="font-size:14px;">下一套 OS<br/>尚未成形</div>
  </div>
  <div class="diagram" style="margin-top:12px;">
    <div class="node" style="font-size:14px;">IMF：应然改革单</div>
    <div class="arrow">vs</div>
    <div class="node node-green" style="font-size:14px;">CF40：实然运行态</div>
    <div class="arrow">→</div>
    <div class="node" style="font-size:14px;">忘掉叙事·认真过日</div>
  </div>
</div>

<div class="correction">
  <h3>认知纠偏（本期最重要）</h3>
  <p><b>纠偏 1：企稳 ≠ 回到过去。</b>一线/强二线结束最快收缩≠马上再起；房地产对宏观的拖拽在减弱，但旧 OS（房价—投资—财政—信用捆死）不会自动重启。很多人仍在等「什么时候好起来」，问的其实是旧稳态何时回来——答案是：相对稳态≠旧稳态。</p>
  <p><b>纠偏 2：「新范式」不是美好新世界。</b>新≠积极、≠已完成稳定态；它是动态、正在变化中的运行方式。别把「新」听成翻页成功。</p>
  <p><b>纠偏 3：顺差≠汇率低估+消费差+补贴新兴。</b>过去五年下降最快的是投资而非消费；投资收缩可 100%–120% 由房地产解释；补贴大头在传统/建筑/交通/城建，顺差与地产缺口呈镜像。</p>
  <p><b>纠偏 4：灵活就业≠工作本身低端。</b>全职跑滴滴与出租车司机、快递与邮递员性质无本质区别；污名化错位，真问题是社保体系未覆盖。</p>
</div>

<div class="section">
  <h2 class="sec-title">立场速览：主持提问 vs 嘉宾作答</h2>
  <div class="card">
    <h3><span class="speaker speaker-host">主持</span> 读报告衍生的问题清单</h3>
    <p>不愿与外滩年会其他访谈撞车，用「自己读报告时脑子里冒出的问题」推进：新范式 vs 新模式、稳没找到吗、需求弱还要几年、新经济体感为何弱、银行还需要吗、天下秩序与出海/人民币、普通人怎么活。</p>
    <div class="relation">角色：把旗舰报告翻译成企业家/外资银行天天问的「什么时候好起来」，并拉到 OS/APP、水星模式等可对话框架</div>
  </div>
  <div class="card card-purple">
    <h3><span class="speaker speaker-guest">朱鹤</span> CF40：周期性起点 + 财务视角</h3>
    <p>报告折腾约三个月；强调用「新范式」是因为转型未完成，不能拍板说已进入新模式。起點是过去五年——宏观意义上几乎只发生房地产调整，并串起投资、顺差、汇率、低通胀、财政、企业利润、下限压力。</p>
    <div class="quote">「忘掉新范式就是最好的心态……宏大叙事是非常害人的；一个人的一辈子可能走不完历史的一步。」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">正文要点（在讲什么 → 关键理解 → 关系 → 怎么用 → 依据）</h2>

  <div class="card">
    <h3>1. 新范式 ≠ 新模式：实然描述 vs 应然清单</h3>
    <p><b>在讲什么：</b>为何不用「新模式」——模式暗示周期以上已切换、赶超完成；范式是「相对过去五年，未来五年怎么想中国经济」的框架。</p>
    <p><b>关键理解：</b>IMF《Towards a new economic growth model》是 reform agenda（应然：该变什么样）；CF40 是实然：已经开始变成什么、正在运行中的状态。新≠美好，≠稳态已找到。</p>
    <div class="relation">关系：应然清单谁都能背（消费/服务业/财政货币/破产制度）；稀缺的是把进行中的混沌状态说清楚。</div>
    <div class="action">怎么用：读宏观报告先问一句——这是在开药方，还是在量体温？两种文不能混着当投资 timing。</div>
    <div class="quote">主持：新模式替代旧模式听起来像翻书；实际是漫长拉丝，像生孩子——有父母基因，也面临新世界，最后长成什么样不知道。</div>
  </div>

  <div class="card card-green">
    <h3>2. 冲击减弱 ≠ 回到过去：相对稳态怎么理解</h3>
    <p><b>在讲什么：</b>2025 年底前后结构企稳判断曾遭反对；一线/强二线最快收缩阶段过去，不等于马上起来。减震器类比：颠簸减小≠路面变回高速。</p>
    <p><b>关键理解：</b>相对过去五年剧震，2026 起房地产对经济的系统性冲击减小 →「稳当一些」；但现实无绝对稳态，财务视角只能看新成分比例升高的过程。</p>
    <div class="highlight">国际对照：过去 70 年同等幅度房价/新开工/销售调整的经济体，几乎都以危机告终；中国未符合任何金融/经济危机定义——机制尚未说透，但「难受≠危机」是事实。</div>
    <div class="pitfall">外资/企业家惯性：把当下当「阶段」，天天问何时回到从前。线性「开始—标志事件—结束」思维，是报告刻意避开的陷阱。</div>
  </div>

  <div class="card card-orange">
    <h3>3. AI 提效为何仍可能需求不足</h3>
    <p><b>在讲什么：</b>政策含义：短期货币财政仍要把提振名义增速当首要；长期改革方向「大差不差」，但 AI 是双刃。</p>
    <p><b>关键理解：</b>若 AI 提高生产率却缺乏与劳动报酬、最终需求的链接，甚至自我循环/外循环，可能帮不上需求不足，在特定机制下加剧「供强需弱」。</p>
    <div class="relation">关系：地产企稳是有利因素一面；AI 不是自动填补需求的补丁。</div>
    <div class="action">怎么用：评估「新经济故事」时，追问利润与工资/订单的传导链，而不只看研发强度或估值叙事。</div>
  </div>

  <div class="card">
    <h3>4. 改革慢：时间幻觉与叙事幻觉</h3>
    <p><b>在讲什么：</b>提建议≠做政策。现实难点四件：时机、权衡（少有帕累托改进）、排序、大国慢调传统。</p>
    <p><b>关键理解：</b>时间幻觉——身在其中觉得没干事，回看觉得很顺；叙事幻觉——事后觉得改革开放「不就应该吗」，档案里每个争论都无比具体。刺激消费/提社保都能找到十个赞成与十个反对。</p>
    <div class="quote">「了解的信息越多，你会感觉这个过程挺复杂……只能等它水到渠成。」</div>
    <div class="pitfall">短视频时代一个词就能动摇信心；别把「理念有共识却迟迟不动」直接等价成「不想干」。</div>
  </div>

  <div class="card card-purple">
    <h3>5. 丹阳镜片·老干妈：渗透，不是一夜替代房地产</h3>
    <p><b>在讲什么：</b>2025 新经济增加值占比约 10.4% 已超房地产约 8.4%，但体感仍弱。丹阳把微纳光刻思路用于光学曲面（精度 5μm→0.1μm）；老干妈用 AI 筛霉变辣椒降不良率。</p>
    <p><b>关键理解：</b>朱鹤：场景一词很虚，实在一点叫解决问题。硬着上 AI 叫表演。中国企业家特点是求真务实——流水线空箱吹风扇优于复杂识别系统，若 AI 更能挑辣椒就用。</p>
    <div class="relation">忒修斯之船：旧行业换零件到「船已不是原船」仍叫旧名；西方问「还是不是原船」，中国企业家只问「船能不能跑」。</div>
    <div class="highlight">统计陷阱：新经济≠新行业名单；同一行业可并存高研发与不做研发。报告用上市财务/研发强度区分，边界会越来越模糊。</div>
  </div>

  <div class="card">
    <h3>6. 开源 vs 闭源：共存可能，别只比场景大小</h3>
    <p><b>在讲什么：</b>朱鹤在写中美/闭源—开源生态竞争模型：定价、商业模式、融资、技术进步速度都不同；单机制看易「赢家通吃」，合在一起数学上可证共存是参数区间内的非小概率。</p>
    <p><b>关键理解：</b>应用场景大≠优势自动落袋；终局看便宜且有效（性价比）。若替代人是主效益，美国工程师更贵，替代动力未必更小。</p>
    <div class="action">怎么用：别把「中国场景大」当结论；用「是否 work × 是否便宜」评估具体部署。</div>
  </div>

  <div class="card card-green">
    <h3>7. 服务业工资与「灵活就业」</h3>
    <p><b>在讲什么：</b>理想巴萨效应：制造生产率↑ → 服务相对更贵 → 服务业工资↑。现实：制造替代太快 + 地产释放劳动力涌入服务，需求跟不上 → 人均工资起不来（对应「工资怎么没反应」）。</p>
    <p><b>关键理解：</b>灵活就业讨论场域扭曲——不是工作性质、也不是人力资本积累慢的「活该」；归根结底是社保体系未为这类就业做好应对。思想实验：滴滴收编出租车、快递收编邮递员，还叫灵活就业吗？</p>
    <div class="quote">「这些就业没什么不好……关键在于现在的社保体系根本没做好应对。」</div>
    <div class="relation">生产力跑得快，生产关系/分配慢——这是「新范式」里长期拉扯的一层。</div>
  </div>

  <div class="card card-orange">
    <h3>8. 融资 OS：少负债多利润，银行怎么办</h3>
    <p><b>在讲什么：</b>报告定义新经济：企业用更少负债创造更多利润。主持：房地产是 OS（捆投资/财富/地方财政/信用），新经济更像 APP——信用创造弱，社融难再衡量松紧，GDP 增但银行资产未必同步扩。</p>
    <p><b>关键理解：</b>朱鹤未完全想清；冲击周期可能长到给银行转型窗口，但体系或偏「过于庞大」。边际上更多直接融资甚至「不融资」；更长期消费率升、储蓄率降，负债端压力也会变。美国银行仍强——大≠强，不是每家都能活。</p>
    <div class="action">怎么用：别再用旧社融尺子量新范式；看融资结构迁移与银行自身模式，而非单一松紧叙事。</div>
  </div>

  <div class="card">
    <h3>9. 天下·出海·人民币</h3>
    <p><b>在讲什么：</b>赵汀阳《天下的当代性》「无外」：外部性会回流。朱鹤：主因仍是内因——中国经济变大变强引发外部反应，再加速内部调整。周朝以弱御强的设计有当代启发（G0 多强），但理想化：德/秩序嵌在汉字文明里，难直接移植。</p>
    <p><b>关键理解：</b>报告：贸易关系正在成为新的生产关系。主持提水星（贸易信用网络）vs 火星（军事保护）储备货币模式；朱鹤侧：主导货币历史上绑军事强国，但要问人民币国际化目的——是否要变成高消费低储蓄国？企业出海主因是生意方式，经验不足+国内成功经验硬套是摩擦主因，给时间可更好融入。</p>
    <div class="highlight">态度差：人民币国际化更像自下而上「好用就用」；美元逻辑更接近「不用就有硬实力压力」——这是巨大区别。</div>
  </div>

  <div class="card card-purple">
    <h3>10. 普通人：忘掉新范式，认真过日</h3>
    <p><b>在讲什么：</b>结尾心态题。朱鹤把研究与个人生活分开：宏大叙事害人，让人以为个人必须朝某个历史方向走；一辈子可能走不完历史一步。</p>
    <p><b>关键理解：</b>家务/孩子作业等具体事回来，「虚无感」就少；抱怨不妨碍积极生活。生活常态=不断出问题再解决；没问题是休息不是目标。同样药方也适用于高敏感与焦虑：眼前事做好，少内耗。</p>
    <div class="quote">「幸福的生活在问题中吧——遇到问题，解决问题。」</div>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">对比表</h2>
  <div class="card">
    <h3>CF40「新范式」vs IMF「新增长模式」</h3>
    <table>
      <tr><th>维度</th><th>CF40 新范式</th><th>IMF 新模式</th><th>怎么用</th></tr>
      <tr><td>性质</td><td>实然：正在变成什么</td><td>应然：应该变成什么</td><td>先分清量体温还是开药方</td></tr>
      <tr><td>起点</td><td>过去五年地产调整串起宏观</td><td>投资—地产—债务不可持续</td><td>同一现象，问题意识不同</td></tr>
      <tr><td>完成度</td><td>转型未完成，不称「新模式」</td><td>reform agenda 清单</td><td>勿把建议当成已落地时间表</td></tr>
      <tr><td>情绪</td><td>新≠美好，动态不稳定</td><td>隐含「转向正确轨道」</td><td>警惕把「新」听成翻篇成功</td></tr>
    </table>
  </div>
  <div class="card card-purple">
    <h3>企稳冲击减弱 vs 「好起来/回到过去」</h3>
    <table>
      <tr><th>维度</th><th>结构企稳（嘉宾）</th><th>市场惯性期待</th><th>一句话</th></tr>
      <tr><td>房价/销售</td><td>最快收缩阶段过去</td><td>何时再涨、何时复苏</td><td>止跌≠旧周期重启</td></tr>
      <tr><td>宏观变量</td><td>拖拽减弱，相对更稳</td><td>全面「好起来」</td><td>减震≠换回旧路</td></tr>
      <tr><td>危机叙事</td><td>难受+需求不足，但非危机定义</td><td>线性阶段论等待终点事件</td><td>难受≠崩溃标签</td></tr>
      <tr><td>OS 隐喻</td><td>旧版删除中，新稳态未定</td><td>等下一套完整 OS 上线</td><td>APP 渗透中，OS 未到</td></tr>
    </table>
  </div>
  <div class="card card-green">
    <h3>AI 表演 vs 解决问题 · 开源 vs 闭源</h3>
    <table>
      <tr><th>对比</th><th>A</th><th>B</th><th>取舍标准</th></tr>
      <tr><td>用 AI</td><td>硬套「场景」=表演</td><td>解决具体问题才用</td><td>能不能把辣椒/空箱问题更快解决</td></tr>
      <tr><td>新旧经济</td><td>按行业贴标签</td><td>按研发/效率嵌入同一行业</td><td>边界模糊，看财务与渗透</td></tr>
      <tr><td>模型生态</td><td>闭源商业模式</td><td>开源生态</td><td>共存可能；终局看性价比</td></tr>
      <tr><td>场景大小</td><td>中国应用广=必胜</td><td>美国人力贵=替代动力大</td><td>单维叙事不可靠</td></tr>
    </table>
  </div>
  <div class="card card-orange">
    <h3>主持框架 vs 嘉宾框架</h3>
    <table>
      <tr><th>议题</th><th>主持侧</th><th>朱鹤侧</th><th>张力</th></tr>
      <tr><td>OS 下一套</td><td>新经济还是 APP，银行怎么办</td><td>冲击慢、银行或过大但可适应</td><td>问题清晰，答案未完成</td></tr>
      <tr><td>天下/秩序</td><td>无外、出海好外部性、水星模式</td><td>内因主、汉字嵌入难移植、主导货币绑军事</td><td>理想逻辑 vs 务实边界</td></tr>
      <tr><td>人民币</td><td>贸易网络自然被需要</td><td>问目的；自下而上好用就用</td><td>勿用美元逻辑硬套</td></tr>
      <tr><td>普通人</td><td>新范式里如何活</td><td>忘掉新范式认真过日</td><td>研究与生活刻意拆开</td></tr>
    </table>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">方法边界</h2>
  <div class="card">
    <h3>这套框架什么时候管用 / 不管用</h3>
    <ul>
      <li><b>管用：</b>解释过去五年投资、顺差、财政、低通胀等变量为何同向恶化；区分「阶段终点期待」与「结构企稳」。</li>
      <li><b>管用：</b>评估 AI/新经济时，用「问题解决+财务渗透」代替行业贴标签；讨论灵活就业时把矛头对准社保。</li>
      <li><b>边界：</b>不提供「下一套 OS 成品名」与精确复苏日历；银行如何转型、人民币是否走水星崛起，嘉宾明确「没想清楚/不是外行能说清」。</li>
      <li><b>边界：</b>天下体系逻辑推演 ≠ 可出口的国际制度设计；汉字文明嵌入是硬约束之一。</li>
      <li><b>政策边界：</b>短期重名义增速是报告取向；长期改革有共识但落实受时机/权衡/排序/慢调约束——建议≠时间表。</li>
    </ul>
  </div>
</div>

<div class="section">
  <h2 class="sec-title">避坑清单</h2>
  <div class="card card-orange">
    <h3>本期明确点名的坑</h3>
    <ul>
      <li><b>把企稳听成「回到过去」：</b>冲击减弱只是相对过去五年更稳，不是旧房地产 OS 重启。</li>
      <li><b>把新范式听成美好完成态：</b>新≠积极，≠稳态已找到；是进行中的动态。</li>
      <li><b>用旧三板斧解释顺差：</b>低估汇率+消费差+补贴新兴——忽视投资塌方与补贴结构事实。</li>
      <li><b>线性阶段论：</b>总问「这阶段何时结束/何时好起来」——混沌过程未必有标志性终点事件。</li>
      <li><b>把 AI 当需求补丁：</b>缺劳动报酬与最终需求链接时，提效可加剧供需失衡。</li>
      <li><b>改革共识=马上落地：</b>时间幻觉与叙事幻觉会让你误判「不干=不想干」。</li>
      <li><b>AI 表演：</b>硬套场景不等于数字化；不解决问题就别为叙事上 AI。</li>
      <li><b>污名化灵活就业：</b>错把社保缺口说成工作本身低端。</li>
      <li><b>用社融尺子量新范式松紧：</b>少负债多利润下，信用创造逻辑已变。</li>
      <li><b>宏大叙事绑架个人：</b>用历史方向代替眼前可做之事，耽误生活。</li>
    </ul>
  </div>
</div>

<div class="conclusion">
  <h2>总结与行动</h2>
  <h3>核心要点</h3>
  <ul>
    <li>后房地产时代的「新范式」是运行状态描述：转型未完成，冲击减弱但旧 OS 不会自动回来。</li>
    <li>宏观主线仍是房地产调整的余波与镜像（投资、顺差等）；新经济占比已超地产，但以渗透与解决问题的方式嵌入，尚未升格为 OS。</li>
    <li>AI/改革/出海/人民币都带双刃与慢变量；短期政策仍看名义增速，长期改革有共识但落实受多重约束。</li>
    <li>服务业与灵活就业的关键摩擦在分配与社保；银行与融资结构面临长周期重塑。</li>
    <li>对普通人：忘掉新范式，把问题落到具体日子里解决。</li>
  </ul>
  <h3>行动清单</h3>
  <ol>
    <li>读任何「中国经济新××」材料，先贴标签：应然药方还是实然体温？再决定要不要当 timing 依据。</li>
    <li>个人/企业评估地产相关预期：把「止跌/企稳」与「回到涨价信用循环」拆成两格，禁止混填。</li>
    <li>上 AI 前写清：要解决的具体问题、无 AI 时的现有办法、成功率/成本对比——写不出就先别表演。</li>
    <li>看就业与服务业讨论时，追问社保覆盖与工资中位数，而不是停留在「零工经济」贬义标签。</li>
    <li>日常：选一件眼前具体事做完（家务/交付/学习），主动降低宏大叙事占用的带宽——这是嘉宾给出的同款解药。</li>
  </ol>
  <h3>关键认知转变</h3>
  <p>从「下一套操作系统叫什么、何时安装完毕」的成品期待，转向「旧版删除中、冲击减弱中、新成分渗透中」的过程视角。企稳不是回到过去；新经济可能长期仍是 APP；真正可执行的，是分清实然与应然，并把生活从宏大叙事里赎回来。</p>
</div>

<div class="footer">墙裂坛 · 朱鹤（CF40）· 基于转录稿整理 · post_realty_china_economy_os · 约62分钟</div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
