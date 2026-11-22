/**
 * 钱婧老师的会客厅 Vol.185
 * 褪去天真之后，我们成为在关系中游刃有余的大人了吗？
 * → qianjing_35plus_relationships-总结.svg
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'qianjing_35plus_relationships-总结.svg');

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"PingFang SC","Microsoft YaHei",sans-serif;background:linear-gradient(135deg,#f8fafc,#e2e8f0);padding:48px 60px;color:#1e293b}
.container{max-width:1200px;margin:0 auto}
h1{font-size:34px;font-weight:900;background:linear-gradient(135deg,#1e40af,#3b82f6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;line-height:1.35}
h2{font-size:26px;font-weight:700;color:#1e40af;margin:32px 0 16px;padding-bottom:8px;border-bottom:2px solid #e2e8f0}
h3{font-size:20px;font-weight:700;color:#334155;margin-bottom:12px}
p{font-size:16px;line-height:1.8;color:#475569;margin-bottom:10px}
ul,ol{padding-left:24px;margin:8px 0}
li{font-size:15px;line-height:1.8;color:#475569;margin-bottom:6px}
.tag{display:inline-block;padding:4px 14px;border-radius:20px;font-size:13px;font-weight:600;margin-right:8px;margin-bottom:4px}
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
.diagram{display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;padding:20px 0}
.node{background:linear-gradient(135deg,#eff6ff,#dbeafe);border:2px solid #93c5fd;border-radius:16px;padding:16px 22px;text-align:center;min-width:140px;font-weight:700;font-size:15px;color:#1e40af}
.node-green{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border-color:#6ee7b7;color:#065f46}
.node-orange{background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#9a3412}
.node-purple{background:linear-gradient(135deg,#f5f3ff,#ede9fe);border-color:#c4b5fd;color:#5b21b6}
.arrow{font-size:22px;color:#94a3b8}
.correction{background:linear-gradient(135deg,#fef3c7,#fef9c3);border-left:4px solid #f59e0b;padding:20px 24px;border-radius:12px;margin-bottom:24px}
.correction h3{color:#92400e;margin-bottom:8px}
.correction p{color:#92400e;font-size:15px}
.section{margin-bottom:32px}
.sec-title{font-size:22px;font-weight:700;color:#1e40af;margin-bottom:16px;padding-left:16px;border-left:4px solid #3b82f6}
.card{background:#fff;border-radius:16px;padding:28px 30px;margin-bottom:18px;box-shadow:0 4px 24px rgba(0,0,0,0.06);border-left:5px solid #3b82f6}
.card.card-green{border-left-color:#10b981}
.card.card-orange{border-left-color:#f59e0b}
.card.card-purple{border-left-color:#8b5cf6}
.card.card-red{border-left-color:#ef4444}
.card h3{font-size:19px;font-weight:700;color:#1e40af;margin-bottom:10px}
.card p{font-size:15px;line-height:1.75;color:#475569;margin-bottom:8px}
.card .highlight{background:#fef3c7;padding:12px 16px;border-radius:10px;margin:10px 0;font-size:14px;color:#92400e;border-left:4px solid #f59e0b}
.card .quote{background:#f8fafc;padding:12px 16px;border-radius:10px;margin:10px 0;font-size:14px;color:#64748b;border-left:4px solid #cbd5e1;font-style:italic}
.card .relation{background:#f0fdf4;padding:10px 14px;border-radius:10px;margin:8px 0;font-size:14px;color:#166534}
.card .pitfall{background:#fef2f2;padding:12px 16px;border-radius:10px;margin:10px 0;font-size:14px;color:#991b1b;border-left:4px solid #ef4444}
.card .action{background:#eff6ff;padding:12px 16px;border-radius:10px;margin:10px 0;font-size:14px;color:#1e40af;border-left:4px solid #3b82f6}
.speaker{display:inline-block;font-size:12px;font-weight:600;padding:2px 10px;border-radius:12px;margin-right:6px;margin-bottom:4px}
.speaker-host{background:#ede9fe;color:#6b21a8}
.speaker-caller{background:#dbeafe;color:#1e40af}
.speaker-note{background:#f1f5f9;color:#64748b}
.qrow{display:flex;gap:10px;align-items:flex-start;margin:8px 0}
.qnum{flex-shrink:0;width:26px;height:26px;border-radius:50%;background:#1e40af;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}
.qbody{flex:1;font-size:14px;color:#475569;line-height:1.65}
.qbody b{color:#1e40af}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:14px}
th{background:#f1f5f9;padding:12px 14px;text-align:left;font-weight:700;color:#1e40af;border-bottom:2px solid #cbd5e1}
td{padding:12px 14px;border-bottom:1px solid #e2e8f0;color:#475569;vertical-align:top}
tr:nth-child(even) td{background:#fafbfc}
.boundary{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 18px;margin:10px 0;font-size:14px;color:#475569}
.boundary b{color:#1e40af}
.conclusion{background:linear-gradient(135deg,#1e40af,#3b82f6);color:#fff;border-radius:20px;padding:36px;margin-top:32px}
.conclusion h2{font-size:26px;font-weight:800;margin-top:0;margin-bottom:16px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,0.2);color:#fff}
.conclusion h3{font-size:18px;font-weight:700;color:rgba(255,255,255,0.9);margin:20px 0 10px}
.conclusion p,.conclusion li{color:rgba(255,255,255,0.9);font-size:15px}
.footer{text-align:center;color:#94a3b8;font-size:13px;padding:32px 0 16px}`;

const body = `
<div class="container">

  <h1>Vol.185 褪去天真之后，我们成为在关系中游刃有余的大人了吗？</h1>
  <div class="meta">
    <span class="tag tag-blue">播客</span>
    <span class="tag tag-purple">钱婧老师的会客厅</span>
    <span class="tag tag-orange">约 58 分钟</span>
    <span class="tag tag-green">职场心理学 · 35岁+</span>
    <span class="tag tag-gray">钱婧 · 北师大</span>
  </div>
  <div class="summary-line">
    本集不是「情商技巧合集」，而是把管理摩擦、委屈谦虚、行业不确定、晋升抉择、理想与现实、亲子语言，全部收束到同一条线：35岁+的人际关系，本质是人生层面的自我关系——先真诚面对自己的局限与自私，再谈对他人的宽容与游刃有余。
  </div>

  <div class="timeline">
    <h3>时间轴</h3>
    <div class="timeline-item"><span class="timeline-time">01:19</span><span class="timeline-text">对接员工摩擦被质疑管理 → 如何有效管理沟通</span></div>
    <div class="timeline-item"><span class="timeline-time">10:50</span><span class="timeline-text">当员工时就可以思考怎么学管理</span></div>
    <div class="timeline-item"><span class="timeline-time">15:26</span><span class="timeline-text">职场沟通当成人生体验</span></div>
    <div class="timeline-item"><span class="timeline-time">16:08</span><span class="timeline-text">谦虚的人获得红利，但委屈时做不到</span></div>
    <div class="timeline-item"><span class="timeline-time">20:53</span><span class="timeline-text">聪明人大都会委屈和吃亏（智慧端 vs 下沉端）</span></div>
    <div class="timeline-item"><span class="timeline-time">22:25</span><span class="timeline-text">行业转型期不确定性与领导高要求如何自处</span></div>
    <div class="timeline-item"><span class="timeline-time">35:45</span><span class="timeline-text">训练说话平和讲道理</span></div>
    <div class="timeline-item"><span class="timeline-time">36:06</span><span class="timeline-text">36岁文职要不要冲管理岗</span></div>
    <div class="timeline-item"><span class="timeline-time">42:56</span><span class="timeline-text">理想与现实平衡（学科 / 资源 / 人际）</span></div>
    <div class="timeline-item"><span class="timeline-time">50:50</span><span class="timeline-text">真诚面对自己是人际关系第一步</span></div>
    <div class="timeline-item"><span class="timeline-time">53:02</span><span class="timeline-text">35岁+人际关系是人生层面思考</span></div>
  </div>

  <div class="map">
    <h2>核心脉络</h2>
    <p style="margin-bottom:8px">从「具体职场摩擦」爬升到「智慧与自我关系」，再落到「好好活」。</p>
    <div class="diagram">
      <div class="node">管理沟通<br/>情绪边界</div>
      <span class="arrow">→</span>
      <div class="node node-green">谦虚请教<br/>智慧端聪明</div>
      <span class="arrow">→</span>
      <div class="node node-orange">不确定中<br/>动脑子自处</div>
      <span class="arrow">→</span>
      <div class="node node-purple">晋升选择<br/>理想现实</div>
      <span class="arrow">→</span>
      <div class="node">真诚对己<br/>人生层人际</div>
    </div>
  </div>

  <div class="correction">
    <h3>认知纠偏</h3>
    <p>「游刃有余的大人」≠ 从不委屈、从不吃亏、情商满分。钱婧观点：真正智慧端的聪明往往伴随隐忍与格局，短期不「爽」；下沉端的聪明（偷奸耍滑）短期爽、长期反噬。同时：管理不是天生适合与否，是可学的学科；晋升也不是人生必选项。</p>
  </div>

  <!-- ========== 一、管理沟通 ========== -->
  <div class="section">
    <h2 class="sec-title">一、管理沟通：情绪不是管理手段</h2>

    <div class="card">
      <h3>01 下级「没常识」时，吼人为什么会反噬</h3>
      <p>
        <span class="speaker speaker-caller">来电者情境</span>
        建筑公司总分合并，主导对接的95后下属「常识性漏洞」反复出现；言辞犀利后对方哭诉到嘉一/嘉二，上级质疑其管理能力；本人已提离职。
      </p>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        领导第一素质是不能人身攻击；情绪发泄在任何关系里都不合适。管理是工作本身，厌蠢不能变成口头攻击。对方告状后上级站对方，往往说明本来就不满意，借题发挥。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>管理摩擦的核心不是「对方笨」，而是你把情绪当管理工具，边界失守。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>能干活 ≠ 会管人；管人烦躁尤其聪明人更甚，但烦躁不能出口成伤。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>连着「语言规范与代际价值鸿沟」——年轻人对冒犯的敏感度不同，不上网就看不见红线。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>聊不下去就暂停：「行，现在聊不下去了，下次再约」；对方继续语音轰炸可以不接，但仍然不能吼。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「不能对他的需求予取予求的同时，让他承接咱们的情绪」；「没有人天生适合管理，你需要学习」。</div></div>
      <div class="pitfall">避坑：不要用「剧毒 / 奶妈 / 小学生」等人格贬低语描述下属（哪怕只在心里反复演练，也会泄漏到语气里）。</div>
      <div class="boundary"><b>方法边界：</b>若吼是刻意的手段且能达成目的——节目仍否定其在关系中的正当性；适合场景是「需要文明管理工具」，不适合「宣泄正义感」。</div>
    </div>

    <div class="card card-green">
      <h3>02 当员工时就要学管理；管理没有 SOP 思维导图</h3>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        做领导前当员工时就该琢磨；当上后每周至少每天半小时到一小时学沟通、捋脾气、做 1v1。管理叫艺术，没有思维导图；业务做十年有水平，管理一天没学就想原地起飞——不合理。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>把「管理」从「算个屁」升格为值得投入时间的学科与技艺。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>时间花到哪儿哪儿好；业务口/技术口常轻视管理，所以首次管人会翻车。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>对应公司里的 T 型（技术深耕）与 M 型（带人晋升）双通道——不是人人都该走 M。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>每周固定「管理学习时段」；拉会对齐 SOP；同时承认「人很复杂，千万不要用纯 SOP 观念管理人」。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「为什么管理叫艺术？他没有思维导图，你得慢慢来多尝试，takes time。」</div></div>
      <div class="action">行动：统计本周是否有 ≥2 小时专门琢磨「怎么管人」；没有就先排进日历。</div>
      <div class="boundary"><b>方法边界：</b>SOP 适合流程交付，不适合「脾气与动机」；充分尝试前不要急着自我判死刑「不适合管理」。</div>
    </div>

    <div class="card card-orange">
      <h3>03 基层领导的「夹板气」与人生体验视角</h3>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        上面不同情你只觉你无能，下面觉你活该/傲慢——夹板气是进阶的一部分。进阶不是更爽，是更大挑战。可把对接摩擦当成人生体验，心态平和。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>管理痛苦的结构位置，以及如何不被情绪叙事吞没。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>当领导难，难在不能向外求同情，只能向内学方法与心胸。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>连着后文「沉得住气才配更大责任」——发脾气=不稳重。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>遇第二次同类问题，主动向嘉一/嘉二请教，而不是等下属告状。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「你不要把跟他去对接当成你的 SOP 必须马上立刻解决的一个难题，你可以当成你的人生一个体验。」</div></div>
      <div class="quote">「谦虚的人永远会获得巨大的红利；但是大部分人委屈的时候谦虚不了，觉得别人都欠自己的，低不下头。」</div>
    </div>
  </div>

  <!-- ========== 二、智慧与聪明 ========== -->
  <div class="section">
    <h2 class="sec-title">二、委屈、谦虚与「智慧端聪明」</h2>

    <div class="card card-purple">
      <h3>04 请教话术：把难题提前暴露给上级</h3>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        不必等下属告状。汇报结尾可 small talk：「感谢机会……第一次管人遇到大难题，您怎么解决 / 能不能支两招？」——让上级知道你有难题，还可能真学到东西。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>委屈时刻如何仍能谦虚，把「告状风险」转成「请教红利」。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>所有管过人的朋友都会共情你，但解决只能靠你自己学。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>这是「向上管理」的初级动作，与后文传播岗「被看见是福利」同构。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>准备 30 秒请教脚本；本周至少用一次在真实汇报结尾。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>节目中钱婧当场示范的完整请教句式（约 16:08 段）。</div></div>
      <div class="action">行动：写好自己的「请教结尾」三句话，存进手机备忘录。</div>
    </div>

    <div class="card">
      <h3>05 下沉端聪明 vs 智慧端聪明</h3>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        互联网常教「偷奸耍滑」式聪明，短爽、长反噬。智慧端聪明：隐忍、格局、人际审美、自我消解——大多会委屈和吃亏，但时间拉长后有生命之光与坦荡滋养。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>重新定义「聪明人」——维度有高贵端与下沉端。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>位置越高，呈现 nice 也是工作之一；多数「脾气好」是心胸化解或忍住，不是没脾气。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>连着「有脑子」= 具体问题具体分析、不怕麻烦一点点试、有所为有所不为；以及「沉得住」才配大责任。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>下次想「暗戳戳爽一下」时，问：这是下沉端还是智慧端？拉长时间看会不会反噬。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「往智慧端走的聪明都没有那么爽……大多会委屈和吃亏。」</div></div>
      <div class="relation">普通人的生命力：若非「天然气血充足」，生命力来自这种智慧修炼与自我滋养。</div>
      <div class="boundary"><b>方法边界：</b>隐忍不是无限吞忍；身心出问题要看病。忍=允许现状存在的同时使劲想办法，不是被动挨打。</div>
    </div>
  </div>

  <!-- ========== 三、不确定中自处 ========== -->
  <div class="section">
    <h2 class="sec-title">三、行业转型与高要求下如何自处</h2>

    <div class="card card-orange">
      <h3>06 层层汇报、领导只给终点不给路径</h3>
      <p>
        <span class="speaker speaker-caller">来电者情境</span>
        36岁传播岗，科层五层，方案常被嘉三/嘉四细抠到深夜；行业从约稿转向抖音小红书，领导要结果但路径不清；诉求：挣钱 + 学习；有晋升野心但自认「壮可胜」；专科背景、两孩。
      </p>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        能接触嘉五/被看见是职场福利；要把麻烦转化成「踏实可靠 + 一对一信任」的上升抓手。摸清隐形权力与信息流动；只干活最多到嘉一。专升本可解心魔；两孩反而让忠诚更可信。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>不确定环境中，把「被折腾」重构为「被看见的渠道」与学习场。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>公事公办有天花板；要不要突破是个人选择，但突破能降烦躁、开机会。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>收入可走职级（职级认可）未必绑死职位；别把学历羞耻当命运。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>熬夜可以，但不能白熬——每次改稿后复盘「谁定事、信息怎么流、我如何被看见」。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「一个基层员工能跟嘉五说话，这也是职场上的 Benefits。」</div></div>
      <div class="pitfall">避坑：别把痛风等生理问题随口说成「躯体化」吓到领导；躯体化是心理影响生理的专有概念，两件事分开就医。</div>
      <div class="highlight">训练说话：平和有理、讲道理——钱不是养出来的，是素质被职场审美认可后带来的。</div>
    </div>
  </div>

  <!-- ========== 四、晋升与否 ========== -->
  <div class="section">
    <h2 class="sec-title">四、36岁文职：要不要冲管理岗</h2>

    <div class="card card-green">
      <h3>07 没有诉求就好好干；当领导也是「牛马」</h3>
      <p>
        <span class="speaker speaker-caller">来电者情境</span>
        35–36岁文职，上有主管再有经理；问要不要马上走领导线，还是干好本职；自称情商低、人际关系一般；孩子（约10岁）一起听播。
      </p>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        没有诉求就好好干——人生选择，不是必须。当领导也是给老板干活。更关键建议：别在职场瞎折腾；班正常上；和孩子定运动计划；给孩子植入阳光希望；别把「我不行」挂嘴上——语言代表底层价值。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>晋升不是默认正确答案；亲子语言与自我叙事比「冲管理」更急。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>聪明孩子若被植入丧与无望，会活得更痛苦；上不上培训班不如阳光与希望。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>与管理岗来电者形成对照——一个已经在管人翻车，一个还在问要不要管人。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>先写清「我的职场诉求是什么」；写不出就默认「本职做好 + 家庭能量」。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「如果没有诉求，就好好干着就行……人要过红红火火热火朝天的日子，和钱多钱少没关系。」</div></div>
      <div class="action">行动：本周与孩子一起完成一次户外晒太阳运动；自我检视口头禅里有没有「牛马/我不行」。</div>
    </div>
  </div>

  <!-- ========== 五、理想现实 ========== -->
  <div class="section">
    <h2 class="sec-title">五、理想与现实：学科 / 资源 / 人际</h2>

    <div class="card card-purple">
      <h3>08 科研岗：兴趣驱动、资源有限、人际防备</h3>
      <p>
        <span class="speaker speaker-caller">来电者情境</span>
        36岁教学科研岗，副高近正高排队；学科在学院不受重视、资源有限仍想沿兴趣深耕；非本地非校友、人际防备深；觉得亏欠孩子，却又要 me time / 爬山恢复。
      </p>
      <p>
        <span class="speaker speaker-host">钱婧观点</span>
        求人得人——当初不密交，就因果自负拿不到密交红利，这是个人决策无好坏。别把一切归因「不会来事」；结果论上世界没辜负你（三十六副高）。科研只看 contribution 不看 effort。对孩子：心里亏欠可以，别让孩子感知到被亏欠；逻辑别死循环——赖科研却护着 me time。真诚面对自己的自我与自私。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>理想化人格在资源与人际上的摩擦，以及自我归因偏差。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>外部人际矛盾，往往是内部「没跟自己处好」的投影。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>与「智慧端聪明」同构——接受自己的局限与自私后，才会对他人生起宽容。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>列出「我实际分配给：科研 / 孩子 / me time」的小时数；停止只道德绑架科研时段。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「真诚的面对自己，是人际关系的第一步。人所有的外部矛盾，都是自己没跟自己处好。」</div></div>
      <div class="pitfall">避坑：追求完美=把自己逼死；让孩子感到「父母亏欠我」对成长伤害极大。</div>
      <div class="boundary"><b>方法边界：</b>密交换资源适合「还想要更大发展」的人；满足于自己干一摊也可以，但别事后只懊悔不认账。</div>
    </div>
  </div>

  <!-- ========== 对比表 ========== -->
  <div class="section">
    <h2 class="sec-title">六、对比表</h2>

    <div class="card">
      <h3>管理沟通 vs 硬怼 / 情绪宣泄</h3>
      <table>
        <thead>
          <tr><th>维度</th><th>有效管理沟通</th><th>硬怼 / 吼人</th></tr>
        </thead>
        <tbody>
          <tr><td>目标</td><td>把人捋顺、交付落地、保护权威</td><td>瞬间泄压、证明「我有理」</td></tr>
          <tr><td>手段</td><td>开会对齐、SOP、暂停再约、不接轰炸、向上请教</td><td>言辞犀利、情绪暴露、人格暗示</td></tr>
          <tr><td>对上级观感</td><td>「在学习管理」</td><td>「不适合管理岗」借题发挥</td></tr>
          <tr><td>对下属</td><td>文明工具 + 边界（可不接）</td><td>对方哭诉、告状、关系破裂</td></tr>
          <tr><td>钱婧定性</td><td>管理是学科，takes time</td><td>任何关系里情绪发泄都不合适</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card card-green">
      <h3>晋升管理岗 vs 不晋升（干好本职）</h3>
      <table>
        <thead>
          <tr><th>维度</th><th>冲管理 / 向上经营</th><th>不晋升 / 本职深耕</th></tr>
        </thead>
        <tbody>
          <tr><td>前提</td><td>有明确诉求（钱/权/舞台）且愿意学管人</td><td>无强诉求，或家庭能量优先</td></tr>
          <tr><td>代价</td><td>夹板气、隐忍、委屈、时间投入</td><td>公事公办天花板、少被「当自己人」</td></tr>
          <tr><td>收益</td><td>信任抓手、机会延展、职场可见度</td><td>心理负担低、可把能量给孩子/健康</td></tr>
          <tr><td>适用信号</td><td>已被点「老实但不会向上管理」且想突破</td><td>问「要不要马上冲」却说不清为了什么</td></tr>
          <tr><td>钱婧态度</td><td>个人选择；选了就学、就请教、就沉住气</td><td>完全正当；「好好干着就行」</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card card-orange">
      <h3>下沉端聪明 vs 智慧端聪明</h3>
      <table>
        <thead>
          <tr><th>维度</th><th>下沉端</th><th>智慧端</th></tr>
        </thead>
        <tbody>
          <tr><td>体感</td><td>短句爽、偷感、暗戳戳</td><td>委屈、吃亏、自我消解</td></tr>
          <tr><td>时间轴</td><td>中段或有甜头，拉长易反噬</td><td>起初难过，久了有滋味与坦荡</td></tr>
          <tr><td>人际审美</td><td>算计、占便宜</td><td>觉得好多手段不齿、缩回来</td></tr>
          <tr><td>生命力</td><td>消耗信任</td><td>滋养普通人的「修炼型生命力」</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card card-purple">
      <h3>来电者情境 vs 钱婧观点（速查）</h3>
      <table>
        <thead>
          <tr><th>来电焦点</th><th>来电者叙事</th><th>钱婧重构</th></tr>
        </thead>
        <tbody>
          <tr><td>管人摩擦</td><td>下属没常识 / 故意推托，我委屈</td><td>你缺管理学习时长；情绪不能给人承接</td></tr>
          <tr><td>传播岗高压</td><td>行业卷、领导瞎指挥、我无力</td><td>被看见是福利；摸权力流；别白熬</td></tr>
          <tr><td>文职晋升</td><td>要不要冲领导，我情商低</td><td>无诉求就别冲；先修好自我语言与亲子能量</td></tr>
          <tr><td>科研人际</td><td>理想化、不会来事、亏欠孩子</td><td>因果自负；结果未辜负你；先对自己诚实</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- ========== 避坑汇总 ========== -->
  <div class="section">
    <h2 class="sec-title">七、避坑总结</h2>
    <div class="card card-red">
      <h3>本期点名的陷阱</h3>
      <ul>
        <li>把「吼 / 犀利」当管理效率；让下属承接你的情绪。</li>
        <li>用人身攻击或「年代差=应该懂」的内心独白指导管理。</li>
        <li>用纯 SOP / 思维导图幻想「一次管好人」。</li>
        <li>委屈时放不下身段请教，等着被告状再被动解释。</li>
        <li>把互联网下沉端聪明当智慧；短爽当正确。</li>
        <li>无诉求却焦虑「必须晋升」，同时把丧语料输给孩子。</li>
        <li>一切失败归因「我不会来事」，忽略已有果子与个人选择。</li>
        <li>对孩子表演亏欠；逻辑上护着 me time 却道德绑架工作时段。</li>
        <li>误用「躯体化」标签；刷太多负面职场信息导致世界无好事。</li>
        <li>人生当「找标准答案」——参考答案册不存在。</li>
      </ul>
    </div>
  </div>

  <!-- ========== 结论 ========== -->
  <div class="conclusion">
    <h2>总结与行动</h2>

    <h3>核心要点</h3>
    <ul>
      <li>管理可学：当员工就开始琢磨；当领导后每周投入；情绪暂停优于情绪输出。</li>
      <li>谦虚有红利，但难在委屈时仍低得下头——请教脚本是具体抓手。</li>
      <li>智慧端聪明=会委屈会吃亏的长期主义；下沉端聪明易反噬。</li>
      <li>不确定中：被看见可转化为信任与机会；升不升是选择不是义务。</li>
      <li>35岁+人际：先真诚面对自己的漏洞与自私，再谈对他人的宽容；关系是人生立体自我的一部分。</li>
    </ul>

    <h3>行动清单（可立刻做）</h3>
    <ol>
      <li>若管人：准备「聊不下去就改约」话术 + 「汇报结尾请教」三句话；本周各用一次。</li>
      <li>日历锁定每周 ≥2 小时「管理/向上经营」学习，不与业务会混谈。</li>
      <li>列一张权力/信息流观察表：谁能定事、谁只是传声——跟一周公事后更新。</li>
      <li>写清职场诉求：要钱 / 要位 / 要稳 / 要家庭——写不清则默认不冲管理。</li>
      <li>亲子：删减口头「牛马/我不行」；安排一次共同户外运动；不向孩子表演亏欠。</li>
      <li>自我诚实清单：我的自私、局限、me time——写下来，停止只对外归因。</li>
    </ol>

    <h3>关键认知转变</h3>
    <p>从「我要在关系里永远正确、从不吃亏」转向「我在认领不同阶段的岸」：看山不是山之后，仍能看见山里有河、山外有岸。游刃有余不是技巧炫技，是立体自我建成后，琐碎碰撞都只是冲破中年的经历。</p>
  </div>

  <div class="footer">
    <p>钱婧老师的会客厅 · Vol.185 · 音频工作坊总结 SVG · 约 58 分钟</p>
  </div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
