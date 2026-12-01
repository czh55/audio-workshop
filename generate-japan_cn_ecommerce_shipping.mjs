/**
 * 范来张口FM Vol.72 · 当日本被划进中国电商包邮区｜在日华人十年网购路 → 总结 SVG
 * 输出必须写入 docs/
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'docs', 'japan_cn_ecommerce_shipping-总结.svg');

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
.node-purple{background:linear-gradient(135deg,#f5f3ff,#ede9fe);border-color:#c4b5fd;color:#5b21b6}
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

const body = `
<div class="container">

  <h1>当日本被划进中国电商包邮区｜在日华人十年网购路｜Vol.72</h1>
  <div class="meta">
    <span class="tag tag-blue">播客</span>
    <span class="tag tag-purple">范来张口FM</span>
    <span class="tag tag-orange">约 74 分钟</span>
    <span class="tag tag-green">老范 · 雪梨</span>
    <span class="tag tag-gray">在日华人 · 跨境电商 · 集运</span>
  </div>
  <div class="summary-line">
    两位在日华人主播用十年亲历串起日本网购地图：日亚/乐天/雅虎各有生态绑人，集运与人肉曾是刚需；2024 起淘宝/拼多多把日本划进跨境包邮区，Temu 再把小商品价格打穿——渠道变了，决策顺序也要跟着变。
  </div>

  <div class="timeline">
    <h3>时间轴</h3>
    <div class="timeline-item"><div class="timeline-time">00:20</div><div class="timeline-text">开场：在日本如何网购 · 双十一 + 黑五 = shopping month</div></div>
    <div class="timeline-item"><div class="timeline-time">01:35</div><div class="timeline-text">日本亚马逊最常用：Prime、配送、积分、自营感</div></div>
    <div class="timeline-item"><div class="timeline-time">14:49</div><div class="timeline-text">洗衣机退货折腾：态度很好、效率极差、意外多出几万积分</div></div>
    <div class="timeline-item"><div class="timeline-time">28:36</div><div class="timeline-text">乐天网站老旧仍爱用：生鲜特产 + 积分绑人</div></div>
    <div class="timeline-item"><div class="timeline-time">39:25</div><div class="timeline-text">日本人多爱积分：point 生活是全国习惯</div></div>
    <div class="timeline-item"><div class="timeline-time">43:15</div><div class="timeline-text">人肉带到集运拼邮：在日华人独有体验</div></div>
    <div class="timeline-item"><div class="timeline-time">57:14</div><div class="timeline-text">淘宝/拼多多包邮日本：199 / 179 门槛，品类仍有限</div></div>
    <div class="timeline-item"><div class="timeline-time">01:01:09</div><div class="timeline-text">Temu 做到日本：小商品近国内价 · 日本人年轻群体也在用</div></div>
    <div class="timeline-item"><div class="timeline-time">01:08:25</div><div class="timeline-text">收快递心理博弈：时段指定、不在联络票、门口放件</div></div>
    <div class="timeline-item"><div class="timeline-time">01:12:23</div><div class="timeline-text">结尾：希望在日购物体验向国内看齐</div></div>
  </div>

  <div class="map">
    <h2>核心脉络：十年变化</h2>
    <div class="diagram">
      <div class="node">人肉带回<br/>托人带货</div>
      <span class="arrow">→</span>
      <div class="node node-orange">集运拼邮<br/>凑 30kg 海运</div>
      <span class="arrow">→</span>
      <div class="node node-green">跨境包邮<br/>淘宝 199 / 拼多多 179</div>
      <span class="arrow">→</span>
      <div class="node node-purple">Temu 本地站<br/>小商品近国内价</div>
    </div>
    <p style="text-align:center;color:#64748b;font-size:14px;margin-top:8px">口令：以前「回国才买得起」，现在「日本也被划进包邮区」——但大件/食品/品牌仍常要走日亚或集运</p>
  </div>

  <div class="correction">
    <h3>认知纠偏（含 ASR 订正）</h3>
    <p>①节目名是「范来张口」不是「范莱章口」。②「日亚」= 日本亚马逊；「佩佩」= PayPay；「TEMP/TEMPO」= Temu；「口缩口」= Costco；「急运」= 集运。③Prime 标/亚马逊仓发 ≠ 一定是亚马逊自营——商家可入仓由亚马逊履约。④乐天界面丑 ≠ 没人用：调查显示乐天与亚马逊过去一年使用率几乎持平（约 69%）。⑤淘宝「日本本地退」≠ 真方便：买家常要自付本地运费，衣服几百块时不如不退。⑥Temu 划线价「九折」是给日本人看的——华人往往一眼知道那才是正常价。</p>
  </div>

  <!-- ========== 五问卡 ========== -->
  <div class="section">
    <h2 class="sec-title">五问卡：把这期听透</h2>

    <div class="card">
      <h3>Q1 · 为什么两人几乎只认日本亚马逊？</h3>
      <p><span class="speaker speaker-host">老范</span>Prime 一年四千多日元，配送快（常次日达）、包邮门槛对非会员已提到约 3500；叠信用卡返点，买大件/猫粮能「变相免费」。</p>
      <p><span class="speaker speaker-guest">雪梨</span>习惯用老范的会员号；日化曾主力在日亚定期购，后被 Costco 半价/折上折取代；小件着急用（滑雪护具）仍会就近下单。</p>
      <p><b>在讲什么：</b>日亚赢在速度 + 标准化履约 + 积分生态，体验接近「日本版京东自营感」。</p>
      <p><b>关键理解：</b>包邮范围大致限本州；冲绳/离岛/部分北海道仍可能有运费。只买 Prime 标或仓发更稳。</p>
      <div class="relation"><b>关系：</b>日亚适合急用、日牌电子、日用品；国产配件/帐篷等小件往往贵 2 倍以上 → 该去淘宝/Temu/集运。</div>
      <div class="action"><b>怎么用：</b>急用且有 Prime → 日亚；非急用先比 Temu/淘宝包邮价。</div>
      <div class="quote"><b>原文依据：</b>「肯定是亚马逊的，日亚没得说」「以前满 2500 包邮，现在是 3500」「我满 2500 都可以从国内运到日本来了」</div>
    </div>

    <div class="card card-orange">
      <h3>Q2 · 洗衣机退货为什么把信任打到七分？</h3>
      <p><span class="speaker speaker-host">老范</span>买海信洗衣机：安装后甩干异响→多部门踢皮球→中文客服承诺「退货+等额积分」→后续日本人客服又推诿→他扮「不会日语」反复拨号找中文客服才取走机器；退款确认又等约两周。积分忘了收回，账户凭空多几万点（1 点≈1 日元），但之后再也不敢在日亚买大件，改去 Costco。</p>
      <p><span class="speaker speaker-guest">雪梨</span>对比淘宝：说明情况常秒退、平台偏消费者；Costco 退货「神仙体验」（电视因打折可退旧买新）。</p>
      <p><b>在讲什么：</b>日本客服「态度满分、办事零分」；非自营售后链路长，消费者要自己扛时间成本。</p>
      <p><b>关键理解：</b>信任崩塌点不是坏货本身，而是「明明无责却要你花数天推动流程」。</p>
      <div class="relation"><b>关系：</b>小件坏了可扔；大件必须优先考虑可本地快速退换的渠道（Costco/线下）。</div>
      <div class="pitfall"><b>避坑：</b>大件拆箱时先别让回收泡沫箱；非自营退货可能要等仓库验货才退款，别急着回购同款。</div>
      <div class="quote"><b>原文依据：</b>「态度特别好，但就是不解决事」「以前九分，现在可能就变成七分」「我在亚马逊买大件，我要犹豫一下」</div>
    </div>

    <div class="card card-purple">
      <h3>Q3 · 乐天又丑又乱，为何日本人还爱用？</h3>
      <p><span class="speaker speaker-host">老范</span>调查约 2000 人：乐天 69.1%、亚马逊 69.4%、雅虎 43%。乐天绑信用卡/手机/积分可叠加抵扣；全国生鲜特产（帝王蟹、果农渔民店）是独有渠道。</p>
      <p><span class="speaker speaker-guest">雪梨</span>界面「上世纪」、找尺寸像考古；密码/登出/积分规则像双十一叠券；她装过又卸——积分复杂到劝退。中老年女性覆盖高，官方不敢大改界面，怕丢主力用户，陷入「不改→吸不了新人」的循环。</p>
      <p><b>在讲什么：</b>乐天 = 积分生态 + 地方特产网络，不是 UI 竞赛赢家。</p>
      <p><b>关键理解：</b>雅虎购物与软银合作 PayPay 后界面现代化，可在 PayPay App 内跳转；水电煤也走 PayPay——但两人购物习惯仍绑在日亚。</p>
      <div class="relation"><b>关系：</b>换生态成本高（信用卡、积分、习惯）= 为什么老用户不迁移，也解释乐天敢不改版。</div>
      <div class="action"><b>怎么用：</b>要买日本地方生鲜/特产再上乐天；日常别为了省几十日元去注册新生态。</div>
      <div class="quote"><b>原文依据：</b>「乐天感觉还活在上个世纪」「庞大且混乱」「除非等这批人……不再用了，他们才会改」</div>
    </div>

    <div class="card card-green">
      <h3>Q4 · 从人肉到集运，再到包邮：决策怎么改？</h3>
      <p><span class="speaker speaker-guest">雪梨</span>手机壳/膜在日本贵且丑，清水壳国内几块包邮、日本动辄数百至两三千日元。早期回国人肉或托人；量有限后改集运：淘宝寄国内仓→凑箱空运/海运。空运禁电池/肉蛋奶水果种子；按体积重与实重取大；常凑满约 30kg 最划算（整箱约四百多人民币量级）。学校拼邮 → 工作后两人硬凑。</p>
      <p><span class="speaker speaker-host">老范</span>大城市物产店多、回国机票便宜时集运需求低；乡下/学校群里转运群是「第三重要群」。第一次用京东官方集运寄投影仪。集运退货极麻烦——脚垫买错型号只能商家退款、东西自扔，运费约摊 200 块打水漂。</p>
      <p><b>在讲什么：</b>2024 淘宝把日本纳入海外包邮（约 199）、年底拼多多约 179；衣服/小商品/部分日用品可直邮，约一周空运。</p>
      <p><b>关键理解：</b>食品、小电器、部分品牌仍常不在包邮范围；集运不会立刻消失，但「随买随寄」场景被切开。</p>
      <div class="highlight">推荐动线（雪梨/老范共识）：日亚太贵 → 先搜 Temu → 没有再淘宝包邮/集运。</div>
      <div class="quote"><b>原文依据：</b>「淘宝其实从 2024 年开始已经把日本纳入到了他的海外包邮地区了」「我都觉得我白急运了」</div>
    </div>

    <div class="card">
      <h3>Q5 · Temu 与收快递，改变的是哪一层体验？</h3>
      <p><span class="speaker speaker-host">老范</span>Temu=拼多多日本站，页面「眼花缭乱」同款逻辑；电烙铁/钻头一堆不到 3000 日元，单价近淘宝。悬挂式烘干机日亚八九千、淘宝 158、Temu 两三千——集运前若先搜 Temu 可省事。日本人年轻女性爱买饰品/收纳；JA 农协也上架米果，甚至有人讨论它会不会变成「新乐天」。</p>
      <p><span class="speaker speaker-guest">雪梨</span>收快递可指定时段，但两小时窗口要赌在家；卫生间错过一次就吃「不在联络票」。亚马逊官方配送多放门口、少扔票；黑猫/邮局常需面交。对策：门口贴「可放门口」、宅配箱、便利店/车站快递柜取件。</p>
      <p><b>在讲什么：</b>跨境供给下沉到日本人本地站；履约侧的「心理博弈」仍是日本特色摩擦。</p>
      <p><b>关键理解：</b>买得到 ≠ 收到轻松——时段指定是便利也是绑架。</p>
      <div class="action"><b>怎么用：</b>能选门口放置/快递柜就选；Prime 用户优先用可指定时段的官方配送。</div>
      <div class="quote"><b>原文依据：</b>「TEM 就是拼多多在日本开的一个购物网站」「你就只能在家里先干点别的事……赌它什么时候来」</div>
    </div>
  </div>

  <!-- ========== 对比表 ========== -->
  <div class="section">
    <h2 class="sec-title">对比表</h2>

    <div class="card">
      <h3>日本本土三巨头：亚马逊 / 乐天 / 雅虎</h3>
      <table>
        <tr><th>维度</th><th>日本亚马逊</th><th>乐天（Rakuten）</th><th>雅虎购物（+PayPay）</th></tr>
        <tr><td>两人偏好</td><td>主力（一致且明显）</td><td>少用/卸载</td><td>界面好看但未迁移习惯</td></tr>
        <tr><td>核心优势</td><td>Prime 次日达、仓发标准化、积分+信用卡叠加</td><td>地方生鲜特产、积分可叠抵扣</td><td>PayPay 一体化、界面现代化</td></tr>
        <tr><td>体验痛点</td><td>非自营大件售后慢；部分小件贵</td><td>页面信息过载、登录/积分规则地狱</td><td>习惯迁移成本高</td></tr>
        <tr><td>用户画像</td><td>35 岁前使用率很高（约八成量级）</td><td>中老年女性粘性极强</td><td>借 PayPay 流量，介于两者之间</td></tr>
        <tr><td>何时用</td><td>急用、日牌、要配送确定性</td><td>帝王蟹/地方水果等独有供给</td><td>已在 PayPay 生态、想少装 App</td></tr>
      </table>
      <div class="relation">关系：三家都在用「积分」锁人；生态绑定比 UI 好坏更能解释留存。</div>
    </div>

    <div class="card card-purple">
      <h3>跨境三剑客：淘宝 / 拼多多 / Temu</h3>
      <table>
        <tr><th>维度</th><th>淘宝跨境包邮</th><th>拼多多跨境</th><th>Temu（日本站）</th></tr>
        <tr><td>包邮门槛</td><td>约 199（2024 起纳日本）</td><td>约 179（同年年底跟进）</td><td>本地站逻辑，小商品近国内价</td></tr>
        <tr><td>强项品类</td><td>衣服、配饰、部分日用品</td><td>同类卷价格</td><td>工具小件、饰品、收纳、部分家具</td></tr>
        <tr><td>弱项</td><td>食品/小电器/部分品牌常不包邮；本地退要自付运费</td><td>品类仍扩中</td><td>页面嘈杂、划线价营销；非 100% 覆盖</td></tr>
        <tr><td>时效体感</td><td>空运约一周多（个例）</td><td>类似跨境节奏</td><td>本地履约感更强（日本人亦在用）</td></tr>
        <tr><td>和集运关系</td><td>切开「小件随买」场景</td><td>同上</td><td>常可替代「为小件专门海运」</td></tr>
      </table>
      <div class="pitfall">坑：悬挂烘干机若只比日亚 vs 淘宝集运，漏掉 Temu 同款价，会「白集运」。</div>
    </div>
  </div>

  <!-- ========== 避坑 ========== -->
  <div class="section">
    <h2 class="sec-title">避坑总结</h2>
    <div class="card card-red">
      <h3>原文点名的陷阱</h3>
      <ul>
        <li><b>把 Prime 标当成自营免责金牌：</b>第三方入仓履约出问题，售后可能踢皮球。</li>
        <li><b>日亚大件只看返点：</b>洗衣机案例证明返点诱惑 &lt; 售后时间成本；优先 Costco/可快速退的线下。</li>
        <li><b>拆箱立刻回收包装：</b>大件先试用再让人收泡沫箱。</li>
        <li><b>乐天积分玩法上头：</b>规则复杂、有效期/上限多，研究成本可能高于省下的钱。</li>
        <li><b>集运禁运与计费：</b>电池/生鲜等不能空运；体积重与实重取大；零食被偷需开箱点数。</li>
        <li><b>集运后想退货：</b>往往只能丢弃换退款，运费沉没（脚垫教训）。</li>
        <li><b>迷信「日本本地退」：</b>自付市内运费动辄 1000–1500 日元/公斤内，衣服不划算。</li>
        <li><b>收件赌时段：</b>窗口内洗澡/出门易吃不在联络票；能放门口/快递柜就不要赌。</li>
        <li><b>只比日亚不比 Temu：</b>同款小家电/工具价差可达数倍。</li>
      </ul>
    </div>
  </div>

  <!-- ========== 行动清单 + 结论 ========== -->
  <div class="conclusion">
    <h2>总结与行动</h2>
    <h3>核心要点</h3>
    <ul>
      <li>十年主线：人肉/托人 → 集运拼邮 → 淘宝/拼多多跨境包邮 → Temu 本地低价，在日华人「买国内货」摩擦持续下降。</li>
      <li>日亚仍是急用与标准化配送王者，但大件售后是信任短板；乐天靠特产+积分活着，雅虎靠 PayPay 现代化却难挖习惯。</li>
      <li>积分是日本购物底层操作系统；换生态的成本常高于单次比价收益。</li>
      <li>包邮尚未覆盖食品/大件/全品牌；集运仍有价值，但决策顺序应改为「Temu → 包邮 → 集运」。</li>
    </ul>
    <h3>行动清单</h3>
    <ol>
      <li>急用日牌/日用品：Prime 日亚；日化耗材优先比 Costco 单价。</li>
      <li>小商品/工具/衣服：打开 Temu → 淘宝/拼多多包邮标 → 仍没有再集运凑 30kg。</li>
      <li>大件家电：优先 Costco 或可快速退换渠道；日亚非自营大件谨慎。</li>
      <li>集运：确认禁运清单；选有去皮打包/仓储口碑的转运商；零食开箱点数。</li>
      <li>收件：下单选门口放置/宅配箱/便利店柜；少用「必须面交」且无法等窗的线路。</li>
    </ol>
    <h3>关键认知转变</h3>
    <p>
      在日华人网购的稀缺性，正从「买不到/运不过来」转向「选哪条链路最省事」。渠道卷到日本，不等于售后与收件摩擦消失——真正升级的是决策顺序：先问急不急、能不能本地退、Temu/包邮有没有同款，再决定要不要为人肉和集运付时间税。
    </p>
  </div>

  <div class="footer">范来张口FM · Vol.72｜当日本被划进中国电商包邮区｜https://www.xiaoyuzhoufm.com/episode/6b0afa9e4f8498e1dc57a4f8 · 基于转录总结 · SVG 自动排版</div>

</div>
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
