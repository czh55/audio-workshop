/**
 * 荤辣闲聊 21｜低物欲生活，我在上海一个月花3k
 * → low_desire_shanghai_3k-总结.svg
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'low_desire_shanghai_3k-总结.svg');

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
.speaker-host{background:#dbeafe;color:#1e40af}
.speaker-guest{background:#ede9fe;color:#6b21a8}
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

  <h1>21｜低物欲生活，我在上海一个月花 3k</h1>
  <div class="meta">
    <span class="tag tag-blue">播客</span>
    <span class="tag tag-purple">荤辣闲聊</span>
    <span class="tag tag-orange">约 47 分钟</span>
    <span class="tag tag-green">低物欲 · 弹性消费</span>
    <span class="tag tag-gray">荤仔 · 辣皮</span>
  </div>
  <div class="summary-line">
    搬进「纸醉金迷」的上海，荤仔日常开销仍约 3k（不含房租）：不是苦苦克制，而是不坐班后补偿性消费自然消失、品牌祛魅、新鲜感转向体验。低物欲 = 弹性消费 + 长期主义买质量 + 把预算留给健康、运动与旅行；做饭与独处，成了不花钱的快乐出口。
  </div>

  <div class="timeline">
    <h3>时间轴</h3>
    <div class="timeline-item"><span class="timeline-time">01:40</span><span class="timeline-text">上海月开销 3k 不含房租：自己做饭、不买时装、骑车、单次运动 ≤70</span></div>
    <div class="timeline-item"><span class="timeline-time">05:33</span><span class="timeline-text">不坐班后补偿性消费消失：无情绪损耗 → 无需花钱弥补</span></div>
    <div class="timeline-item"><span class="timeline-time">09:21</span><span class="timeline-text">品牌祛魅：时装编辑工作让人麻木，上海店「看起来贵」却难打动</span></div>
    <div class="timeline-item"><span class="timeline-time">14:56</span><span class="timeline-text">弹性消费不苦：不刻意抠每一分，选择性把钱花在体验与安全感上</span></div>
    <div class="timeline-item"><span class="timeline-time">21:31</span><span class="timeline-text">物欲长期主义：少买、买能用久的；品替崛起，为功能与设计付费</span></div>
    <div class="timeline-item"><span class="timeline-time">36:31</span><span class="timeline-text">不花钱的快乐：做饭、大扫除、菜市场问候——认真生活的安定感</span></div>
    <div class="timeline-item"><span class="timeline-time">44:30</span><span class="timeline-text">投资健康、运动、旅行：产康/长期运动爱好 + 旅行基金约 3 万</span></div>
  </div>

  <div class="map">
    <h2>核心脉络</h2>
    <p style="margin-bottom:8px">从「上海也能低开销」出发，拆清欲望来源，再落到「钱往哪花、快乐从哪来」。</p>
    <div class="diagram">
      <div class="node">3k 日常账<br/>硬性外可控</div>
      <span class="arrow">→</span>
      <div class="node node-orange">补偿消费<br/>自然消退</div>
      <span class="arrow">→</span>
      <div class="node node-purple">品牌祛魅<br/>行业内视角</div>
      <span class="arrow">→</span>
      <div class="node node-green">弹性消费<br/>长期主义</div>
      <span class="arrow">→</span>
      <div class="node">健康体验<br/>不花钱快乐</div>
    </div>
  </div>

  <div class="correction">
    <h3>认知纠偏</h3>
    <p>低物欲 ≠ 苦行僧式省钱，也 ≠ 「上海就该 Fancy」。嘉宾强调：不是克制不去买，而是心理损耗没了、欲望自然降；安全感来自持续赚钱能力，而非囤一大笔现金或背名牌。赚钱最多时未必最会生活——工作是拼图之一，不是人生 100%。</p>
  </div>

  <!-- ========== 五问卡 ========== -->
  <div class="section">
    <h2 class="sec-title">五问卡：把这期听透</h2>

    <div class="card">
      <h3>01 上海月花 3k，账本里到底剩什么</h3>
      <p>
        <span class="speaker speaker-guest">荤仔</span>
        自由职业数月统计：除房租/房贷外日常约 3k——自己做饭、不买时装品牌衣、少打车（住市中心骑车）、每周 1–2 次外出吃饭；运动是单次消费（羽毛球约 60、游泳等 ≤70），生活半径基本是公园 + 体育馆。
      </p>
      <p>
        <span class="speaker speaker-host">辣皮对比</span>
        坐班时曾月消费约 8k–1 万；不坐班后外卖/社交装扮大幅下降，衣服两极：日常运动服 + 偶尔高单价单品。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>低物欲可量化——排除硬性住房后，日常欲望驱动的开支可以被压到很低。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>3k 不是「上海物价低」，而是生活方式选择：做饭、骑车、单次运动、不追时装。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>连着「补偿性消费」——坐班时的外卖、衣服、聚会是另一套账。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>先拆账：硬性（租/贷）vs 日常；再问日常里哪几项其实是「上班配套」。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「日常消费大概就在三千左右……自己做饭……不买有任何一家的衣服……基本上骑单车。」</div></div>
      <div class="boundary"><b>方法边界：</b>3k 模型假设有市中心骑车半径、能自己做饭、且房租另算；换城市/家庭结构数字会变。</div>
    </div>

    <div class="card card-orange">
      <h3>02 不坐班后，补偿性消费为何「自然」消失</h3>
      <p>
        <span class="speaker speaker-guest">荤仔 / 辣皮</span>
        不是刻意克制：同事话题、新品种草、累到想犒劳自己——这些情绪损耗随不坐班一起淡出。不用社交穿搭 → 黑 T + 运动裤可多套复刻；时间自由 → 自己做早饭、在家练，少花钱买「代办」。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>很多消费是对工作损耗的补偿，不是真实物欲。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>欲望下降的机制 = 信息场变了 + 情绪账清了 + 时间可自给。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>对照「必要消费」——吃饭、骑车、单次运动仍在；消失的是「证明自己还行」的面子账。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>下次想买前问：是真需要，还是刚被种草/刚加班想补偿？</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「并不是我们克制自己不去消费了，而是……一定要代償的那种感觉……消失了。」</div></div>
      <div class="boundary"><b>方法边界：</b>仍坐班者也可能低物欲（大环境谨慎），但「补偿消失」这条路径对本集两人更显著。</div>
    </div>

    <div class="card card-purple">
      <h3>03 品牌祛魅：行业内视角如何杀光环</h3>
      <p>
        <span class="speaker speaker-guest">荤仔</span>
        曾做时装/美妆相关编辑：免费样品易得、brief 写作、品牌沟通情绪——对大牌与「新消费」审美麻木；上海店陈列漂亮但千篇一律，「互币」感强：很多东西根本不值这个价。
      </p>
      <p>
        <span class="speaker speaker-host">辣皮</span>
        两人都不易被软广打动；差异是辣皮因工作仍会主动试新品牌，荤仔新鲜感已转向旅行与体验，并迷恋旧物温度。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>光环来自信息差与叙事；见多了门槛升高，冲动下降。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>祛魅后仍可为「功能面料 / 真设计 / 表里如一的行动」付费，只是不为 Logo 故事买单。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>接「品牌 vs 质量」对比：品替有独立价值；高价位反而可被替代。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>拆广告：卖的是理念标签还是可验证的功能/工艺？品牌故事有没有落地动作（如回收计划）？</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「在上海逛街的时候……非常多东西都不值……这就是所谓互币的由来。」</div></div>
      <div class="highlight">「最懂你」三字最危险：小众品牌用人群标签戳中你，不等于做了实质匠人支持或长期坚持。</div>
    </div>

    <div class="card card-green">
      <h3>04 弹性消费 + 长期主义：钱怎么花才不苦</h3>
      <p>
        <span class="speaker speaker-guest">荤仔</span>
        不抠每一处：每周仍与朋友吃饭（三四百到四五百）、每月有娱乐/周边玩。安全感从「预留很多现金」转为「我会持续工作赚钱」。服装买得更精：单价可更高，但件数更少，问「能用多久」；拒绝一次性短快感。
      </p>
      <p>
        <span class="speaker speaker-host">辣皮补充</span>
        日耗（湿巾、袜、瑜伽裤）可工厂货/拼多多；见人衬衫才考虑长期主义。彩妆全面国货、口红只留几支用完回购；健康与运动预算直线上升。Lululemon 孕期护腹舒适「无敌」，日常则未必值得溢价——场景决定品牌价值。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>低物欲是选择把钱花在偏好上，不是全面紧缩。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>长期主义 = 支付能力内 + 耐用/可复用；消耗品另算，不必硬套「买贵的」。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>与「不花钱快乐」互补：弹性预算留给体验与健康，日常乐趣不必靠买。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>分类：消耗品降级；1–2 件见人/功能单品升级；护肤基础功效即可，防晒买专业而非只看大牌。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「我没有刻意在省钱……选择性的把钱花在别的地方」「不太喜欢一次性的东西了。」</div></div>
    </div>

    <div class="card">
      <h3>05 不花钱的快乐，与把预算投向健康/旅行</h3>
      <p>
        做饭带来「今天又好好过日子」的安定与希望感；焦虑时大扫除可分散脑内噪音。菜市场阿姨的节令提醒、与人真实问候——格子间里买不到。工作多数时候是为了赚钱养生活；赚最多时未必最会生活。人生是拼图：自我独处、爱情、工作都不能拗印成唯一。
      </p>
      <p>
        <span class="speaker speaker-host">展望</span>
        辣皮：产康与身体恢复、培养 1–2 项长期运动爱好。荤仔：攒旅行基金约 3 万，想去更远、待更久地体验当地生活。
      </p>
      <div class="qrow"><div class="qnum">1</div><div class="qbody"><b>在讲什么：</b>低物欲的正面收益是找回生活技能与小确幸，预算转向身体与深度体验。</div></div>
      <div class="qrow"><div class="qnum">2</div><div class="qbody"><b>关键理解：</b>「认真生活」不是空话——对曾只会工作的人，做饭本身就是出口。</div></div>
      <div class="qrow"><div class="qnum">3</div><div class="qbody"><b>与其他概念关系：</b>大环境谨慎 → 理性消费；但积极面是慢下来捡回快速年代丢失的东西。</div></div>
      <div class="qrow"><div class="qnum">4</div><div class="qbody"><b>怎么用：</b>本周至少一顿自炊；焦虑时选一件「动手生活」替代冲动下单；为健康/旅行开独立小基金。</div></div>
      <div class="qrow"><div class="qnum">5</div><div class="qbody"><b>原文依据：</b>「更专注于生活中一些不会花钱的快乐」「Always 健康」「旅行基金三万左右。」</div></div>
    </div>
  </div>

  <!-- ========== 对比表 ========== -->
  <div class="section">
    <h2 class="sec-title">对比表</h2>

    <div class="card">
      <h3>必要消费 vs 补偿消费</h3>
      <table>
        <tr><th>维度</th><th>必要 / 偏好消费</th><th>补偿 / 面子消费</th></tr>
        <tr><td>驱动</td><td>真实需要、生活改善、体验偏好</td><td>加班损耗、同事种草、证明「过得还行」</td></tr>
        <tr><td>典型项</td><td>买菜做饭、骑车、单次运动、偶尔聚餐、旅行</td><td>每日外卖、社交穿搭、囤口红色号、新包犒劳</td></tr>
        <tr><td>坐班时</td><td>被时间挤掉（没力气做）</td><td>飙升：辣皮曾月 8k–1 万量级</td></tr>
        <tr><td>不坐班后</td><td>保留甚至更从容（错峰运动）</td><td>自然下降——无情绪账可补</td></tr>
        <tr><td>自检句</td><td>「它能给我生活带来变化吗？」</td><td>「是取悦别人还是取悦自己？」</td></tr>
      </table>
      <div class="relation">关系：低物欲主要砍的是右列；左列可以弹性保留，所以「不苦」。</div>
    </div>

    <div class="card card-purple">
      <h3>品牌 vs 质量（功能 / 设计）</h3>
      <table>
        <tr><th>维度</th><th>为品牌 / 故事买单</th><th>为质量 / 功能 / 真行动买单</th></tr>
        <tr><td>判断标准</td><td>Logo、人群标签、「最懂你」、橱窗 Fancy</td><td>面料功能、耐用年限、设计独特性、项目落地</td></tr>
        <tr><td>例子</td><td>印个 Logo 的贵 T；割韭菜度假线；假意讲故事的小众牌</td><td>专业防晒；登山功能装；三顿半回收计划；孕期真舒服的运动裤</td></tr>
        <tr><td>品替角色</td><td>旧叙事：便宜替代品</td><td>新叙事：品替有独立价值，高价位反而可被取代</td></tr>
        <tr><td>奢侈品</td><td>付钱瞬间快感 &gt; 使用快乐；吃力购买今年易劝退</td><td>真有钱人的日常级；经典款也需变现买家——现金为王更稳</td></tr>
        <tr><td>本期立场</td><td>行业内已麻木，故事十打十要落地</td><td>愿为好设计与专业功能付费，日耗可降级</td></tr>
      </table>
      <div class="pitfall">坑：把「投资属性」安在包上——房子都难投资，消费品更要谨慎；没买家就变不了现。</div>
    </div>
  </div>

  <!-- ========== 避坑 ========== -->
  <div class="section">
    <h2 class="sec-title">避坑总结</h2>
    <div class="card card-red">
      <h3>原文点名的误区</h3>
      <ul>
        <li><b>把克制当低物欲：</b>硬忍容易反弹；本集路径是改信息场与情绪账，让欲望自然降。</li>
        <li><b>用消费证明生活：</b>为工作形象、面子、取悦他人买单，买完走出店门就开始后悔。</li>
        <li><b>迷信品牌故事：</b>「最懂你」+ 情怀包装，若无长期实质行动，只是画饼割韭菜。</li>
        <li><b>消耗品硬套长期主义：</b>常洗常汗的运动服/日耗会坏，工厂货合理；把预算留给见人装与功能装。</li>
        <li><b>奢侈品当投资：</b>新品贬值快、买家变少；快乐多半在刷卡瞬间而非使用。</li>
        <li><b>赚钱 = 会生活：</b>高收入期仍外卖打卡，幸福感未必涨，不安全感可能更强。</li>
        <li><b>人生拗印：</b>工作或爱情占满 100%，失去独处与生活拼图的其他块。</li>
      </ul>
    </div>
  </div>

  <!-- ========== 行动清单 + 结论 ========== -->
  <div class="conclusion">
    <h2>总结与行动</h2>
    <h3>核心要点</h3>
    <ul>
      <li>上海也可低日常开销：3k（不含房租）来自做饭、少时装、骑车、单次运动——不是城市气质决定欲望。</li>
      <li>补偿性消费随不坐班/低损耗消退；弹性消费把钱留给体验、聚餐与安全感，所以不苦。</li>
      <li>品牌祛魅后：为功能与真设计付费，为 Logo 故事说不；品替有独立价值。</li>
      <li>不花钱的快乐（做饭、打扫、节令买菜）与健康/旅行预算，是低物欲的「加项」不是牺牲。</li>
    </ul>
    <h3>行动清单</h3>
    <ol>
      <li>列出上月账单，标出「上班配套 / 补偿 / 面子」三项，下周各砍或替换一件。</li>
      <li>购物前三问：真需要？能用多久？买的是功能还是标签？</li>
      <li>日耗尝试一款工厂货/国货基础款；见人装或专业功能装再升级。</li>
      <li>本周自炊 ≥2 顿，或焦虑时用 20 分钟打扫代替冲动下单。</li>
      <li>开一个「健康或旅行」小金库（哪怕先定目标金额），把省下的补偿消费挪过去。</li>
    </ol>
    <h3>关键认知转变</h3>
    <p>
      低物欲不是清贫美学表演，而是认清欲望来源后的重新分配：从「买给别人看」转向「为身体与体验投资」，从「工作机器」转向「会独处、会过日子」的拼图人生。平静期可以慢慢来——抓小确幸，比高开低走更稳。
    </p>
  </div>

  <div class="footer">荤辣闲聊 · 21｜低物欲生活，我在上海一个月花3k · 基于转录总结 · SVG 自动排版</div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
