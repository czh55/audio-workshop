/**
 * 日本浮游 062 · 日本连锁餐厅 TOP10 → 总结 SVG
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'japan_chain_restaurants_top10-总结.svg');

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

  <h1>062. 日本连锁餐厅 TOP10 有哪些？什么好吃？在日本成功的秘诀是？</h1>
  <div class="meta">
    <span class="tag tag-blue">播客</span>
    <span class="tag tag-purple">日本浮游</span>
    <span class="tag tag-orange">约 108 分钟</span>
    <span class="tag tag-green">苏菲 · 秋竹</span>
    <span class="tag tag-gray">连锁餐饮 · TOP10 · 出海</span>
  </div>
  <div class="summary-line">
    从萨利亚涨价道歉切入：日本连锁靠全国统一定价、极高行业集中度与规模供应链，把「便宜又稳定」做成国民基础设施；按店铺数盘点 TOP10（麦当劳到松屋），再给手机点单/早餐/优惠券省钱法，最后拆解通缩时代长大的成功逻辑，以及中国品牌出海日本的误区与机会。
  </div>

  <div class="timeline">
    <h3>时间轴</h3>
    <div class="timeline-item"><div class="timeline-time">05:49</div><div class="timeline-text">连锁餐厅特点：统一定价 · 高集中度 · 规模效应</div></div>
    <div class="timeline-item"><div class="timeline-time">11:01</div><div class="timeline-text">第一名 麦当劳：高中生放学据点 · 性价比统治级</div></div>
    <div class="timeline-item"><div class="timeline-time">19:05</div><div class="timeline-text">第二名 好とん（好麦道）：现做便当 vs 便利店</div></div>
    <div class="timeline-item"><div class="timeline-time">28:07</div><div class="timeline-text">第三名 星巴克：咖啡大众化 = 买空间使用权</div></div>
    <div class="timeline-item"><div class="timeline-time">35:18</div><div class="timeline-text">第四名 すき家：牛肉饭店铺数天王</div></div>
    <div class="timeline-item"><div class="timeline-time">38:40</div><div class="timeline-text">第五名 摩斯汉堡：日式汉堡 · 现做高品质</div></div>
    <div class="timeline-item"><div class="timeline-time">48:00</div><div class="timeline-text">第六名 肯德基：圣诞节炸鸡 · 专精做鸡</div></div>
    <div class="timeline-item"><div class="timeline-time">52:57</div><div class="timeline-text">第七名 ガスト：家庭餐厅 · 带娃万能场</div></div>
    <div class="timeline-item"><div class="timeline-time">58:03</div><div class="timeline-text">第八名 吉野家：牛肉饭极致 · 供应链执念</div></div>
    <div class="timeline-item"><div class="timeline-time">62:34</div><div class="timeline-text">第九名 CoCo 壱番屋：咖喱饭定制之王</div></div>
    <div class="timeline-item"><div class="timeline-time">65:59</div><div class="timeline-text">第十名 松屋：中华起家 · 菜单最多样</div></div>
    <div class="timeline-item"><div class="timeline-time">71:02</div><div class="timeline-text">省钱攻略：手机点单 · 早餐 · 券 · 株主优待</div></div>
    <div class="timeline-item"><div class="timeline-time">79:26</div><div class="timeline-text">为何成功：通缩长大 · 忠诚度 · 抢铺位</div></div>
    <div class="timeline-item"><div class="timeline-time">88:16</div><div class="timeline-text">中国品牌在日现状：少数破圈 · 多数困在华人圈</div></div>
    <div class="timeline-item"><div class="timeline-time">93:27</div><div class="timeline-text">出海误区：加盟照搬 · 一年开百店 · 渠道错位</div></div>
    <div class="timeline-item"><div class="timeline-time">102:43</div><div class="timeline-text">机会：先分清「渔工/渔私」· 本地化生根</div></div>
  </div>

  <div class="map">
    <h2>核心脉络</h2>
    <div class="diagram">
      <div class="node">连锁基建<br/>统一定价 · 高集中度</div>
      <span class="arrow">→</span>
      <div class="node node-green">TOP10 国民店<br/>店数 = 覆盖力</div>
      <span class="arrow">→</span>
      <div class="node node-orange">消费者攻略<br/>点单 · 早餐 · 券</div>
      <span class="arrow">→</span>
      <div class="node node-purple">经营启示<br/>通缩长大 · 出海生根</div>
    </div>
    <p style="text-align:center;color:#64748b;font-size:14px;margin-top:8px">口令：日本连锁不是「路边摊更便宜」——大店把规模摊薄，小店拼氛围特色</p>
  </div>

  <div class="correction">
    <h3>认知纠偏</h3>
    <p>①萨利亚虽出名但进不了店铺数 TOP10——国内知名≠日本店数王。②日本最大连锁竟是美式麦当劳，不是本土品牌。③便利店便当≠ほっともっと现做便当；后者更接近「热乎盒饭」。④星巴克贵仍排第三：多数人买的是座位使用权，不是咖啡口感。⑤日本すき家/吉野家定位是「廉价快餐」，别拿国内客单预期硬套。⑥「女生不敢一个人吃牛丼」是上世纪刻板印象——调查显示大量女性会独自去。⑦中国品牌在日赚钱≠已破圈到日本大众；华人圈高客单也能很赚（如海底捞），但铺店逻辑完全不同。</p>
  </div>

  <div class="section">
    <h2 class="sec-title">正文五问（在讲什么 → 关键理解 → 关系 → 怎么用 → 依据）</h2>

    <div class="card">
      <h3>Q1 · 日本连锁为什么「又贵又便宜」？</h3>
      <p><b>在讲什么：</b>全国价格统一、口味稳定；行业集中度极高（全盛集团一家约占全国餐饮 5%，中国前五合计不到 2%）。</p>
      <p><b>关键理解：</b>国土小、物价与人力地区差小 → 能统一定价；规模供应链 + 招工福利 → 边际成本低，连锁往往比路边小店更便宜。</p>
      <div class="relation"><b>关系：</b>高集中度 → 便宜稳定 → App/积分/联名玩法丰富 → 消费者形成「攻略文化」。</div>
      <div class="action"><b>怎么用：</b>旅日优先把连锁当地铁底仓：预算可控、品质可预期；想氛围再冲独立小店。</div>
      <div class="quote"><b>原文依据：</b>「日本最大型的餐饮企业……仅一家就占有全日本 5% 的市场份额」「国内前 5 家……加起来才占不到全国 2%」</div>
    </div>

    <div class="card card-green">
      <h3>Q2 · TOP10 各自解决什么吃饭场景？</h3>
      <p><b>在讲什么：</b>按店铺数：麦当劳、ほっともっと、星巴克、すき家、摩斯、肯德基、ガスト、吉野家、CoCo 壱番屋、松屋。</p>
      <p><b>关键理解：</b>店数榜 = 「国民基础设施」榜。麦当劳赢在整夜营业+学生据点；ほっともっと赢在现炸热便当；星巴克赢在空间稳定性；三大牛丼+咖喱覆盖廉价正餐；ガスト覆盖带娃全家；肯德基垄断圣诞炸鸡仪式。</p>
      <div class="relation"><b>关系：</b>场景互补而非互相替代——早餐麦当劳/牛丼、午间便当、咖啡位星巴克、带娃ガスト、节日肯德基。</div>
      <div class="action"><b>怎么用：</b>旅行把午餐/晚餐留给特色店，连锁早餐与手机点单吃「底仓」；带小孩首选家庭餐厅。</div>
      <div class="quote"><b>原文依据：</b>「日本最大规模的餐饮连锁店……是日本麦当劳……2985 家」「萨利亚……其实并没有在前十里面」</div>
    </div>

    <div class="card card-orange">
      <h3>Q3 · 消费者怎么真省钱、少排队？</h3>
      <p><b>在讲什么：</b>手机提前点单、早餐套餐、官方 App/LINE 券、订阅会员、株主优待券（含二手市场）。</p>
      <p><b>关键理解：</b>日本人对手机点单普及度仍低——柜台长队、取餐区空空是常态；官方券力度大于第三方；股东优待是「变相股息」。</p>
      <div class="relation"><b>关系：</b>连锁数字化工具完备 ↔ 当地用户渗透不足 = 旅行者的套利窗口。</div>
      <div class="action"><b>怎么用：</b>到店前用官方 App 下单；优先吃早餐套；死忠粉再算订阅是否回本。</div>
      <div class="quote"><b>原文依据：</b>「一大堆日本人在排队，而手机点单的取餐区就空空如也」「官方的应用或者是 LINE 公众号……折扣力度绝对是最高的」</div>
    </div>

    <div class="card card-purple">
      <h3>Q4 · 逆风年代连锁为何仍能长大？</h3>
      <p><b>在讲什么：</b>多数巨头在泡沫破裂后的通缩/「失去的 30 年」里渐进长大；近 5 年上市连锁营收利润仍显著增长。</p>
      <p><b>关键理解：</b>通缩逼出价格战 → 规模供应链与标准化优势放大；顾客忠诚度极高、店铺更替慢 → 优质铺位稀缺，大企业专养「蹲铺」团队形成马太效应。</p>
      <div class="relation"><b>关系：</b>忠诚度稳 → 商圈换店慢 → 铺位稀缺 → 大企业优先拿铺 → 更多连锁进新商场 → 小店更难。</div>
      <div class="action"><b>怎么用：</b>做生意别只读「宏观逆风」：看谁在逆风里吃份额；对标国内，问自己是否在打「规模+标准」仗。</div>
      <div class="quote"><b>原文依据：</b>「大部分……是在……通缩时代……一点点成长起来的」「同样一条繁华街……中国三年换掉 50%，日本可能只换掉 10%」</div>
    </div>

    <div class="card">
      <h3>Q5 · 中国品牌出海日本卡在哪？机会呢？</h3>
      <p><b>在讲什么：</b>多数品牌仍困在华人客群；真正破圈到全国大众的屈指可数（阳国福、鼎泰丰、贡茶、春水堂等）。失败常因加盟照搬、一年开百店幻想、只靠小红书 KOC。</p>
      <p><b>关键理解：</b>瓶颈是优质铺位 + 店长人才，不是「钱不够」——日本麦当劳/星巴克一年也铺不出 100 家；口味只是评价维度之一。先分清「渔工」（旗舰话题）还是「渔私」（真做收入支柱）。</p>
      <div class="relation"><b>关系：</b>华人加盟链不可复制到地方 → 走不出圈；本地运营商合作（如鼎泰丰找高岛屋系）才像麦当劳日本法人那样生根。</div>
      <div class="action"><b>怎么用：</b>出海前写清目标是公关旗舰还是利润支柱；渠道优先 Tabelog / Uber Eats，别只刷小红书。</div>
      <div class="quote"><b>原文依据：</b>「就算是……日本麦当劳、星巴克……一年之内铺 100 家店……都做不到」「一头大象十个月能生一只小象，但是十头大象一个月并不能生」</div>
      <div class="pitfall"><b>避坑：</b>别用国内茶饮味觉记忆评判贡茶「不好喝就不该成功」——本地没有同一套口味参照系，环境/地段/营销/创意同样买单。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">对比表① · TOP10 吃什么、怎么选</h2>
    <div class="card">
      <h3>店铺数榜 · 场景 · 必点</h3>
      <table>
        <tr><th>名次 / 店</th><th>店数量级</th><th>场景定位</th><th>推荐 / 要点</th></tr>
        <tr><td>1 麦当劳</td><td>≈2985</td><td>学生据点 · 深夜 · 廉价套餐</td><td>芝士蛋麦满分套；照烧鸡/炸虾堡；乐园餐联名周边</td></tr>
        <tr><td>2 ほっともっと</td><td>≈2427</td><td>现做热便当</td><td>海苔便当、唐扬、南蛮鸡、野菜炒肉、幕之内；官网可提前订</td></tr>
        <tr><td>3 星巴克</td><td>≈1983</td><td>买座位 · 学习/会议</td><td>季节星冰乐、氮气泡咖啡、司康务必加热</td></tr>
        <tr><td>4 すき家</td><td>≈1960</td><td>牛丼店数王 · 极廉价</td><td>葱牛丼、萝卜泥醋风、明太子等日式搭配；国内菜单差异大</td></tr>
        <tr><td>5 摩斯汉堡</td><td>≈1307</td><td>日式现做 · 偏女性友好</td><td>招牌 Mos Burger（厚番茄+肉酱袋吃法）、米汉堡、粗薯条</td></tr>
        <tr><td>6 肯德基</td><td>≈1270</td><td>专精炸鸡 · 圣诞仪式</td><td>原味鸡（上校称接近原始配方）；圣诞需提前约 1 个月预订</td></tr>
        <tr><td>7 ガスト</td><td>≈1247</td><td>家庭餐厅 · 带娃万能</td><td>芝士夹心汉堡肉、牛排/蛋包饭、拼盘约千元档；仅日本</td></tr>
        <tr><td>8 吉野家</td><td>≈1241</td><td>牛丼口味极致</td><td>原版牛丼；鳗鱼饭/鳗牛双拼；疯牛病期间宁可不卖牛丼</td></tr>
        <tr><td>9 CoCo 壱番屋</td><td>≈1203</td><td>正宗日式咖喱</td><td>5 酱汁×12 辣度×配菜海选；酱汁可免费续</td></tr>
        <tr><td>10 松屋</td><td>≈1086</td><td>中华起家 · 菜单最杂</td><td>冲原版选吉野家、想多样选松屋、便宜多变选すき家；大使馆联名限定菜</td></tr>
      </table>
      <div class="highlight">三大牛丼速选：要「原版味道」→ 吉野家；要「便宜多变」→ すき家；要「汉堡肉/炸猪排/外国限定」→ 松屋。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">对比表② · 省钱攻略</h2>
    <div class="card card-green">
      <h3>技巧 · 适用 · 边界</h3>
      <table>
        <tr><th>技巧</th><th>怎么做</th><th>收益</th><th>方法边界</th></tr>
        <tr><td>手机点单</td><td>到店前用官方 App / LINE 下单，再去取餐区</td><td>跳过柜台长队</td><td>晚取太久可能被处理；一般晚十几二十分钟 OK</td></tr>
        <tr><td>早餐套餐</td><td>麦当劳/三大牛丼/ガスト/摩斯等约 11 点前</td><td>更便宜 + 限定菜</td><td>旅行顿数有限时，用早餐「多吃一家店」</td></tr>
        <tr><td>官方优惠券</td><td>自家 App / LINE，别只靠第三方新闻 App</td><td>折扣力度通常最大</td><td>需装多 App；死忠再上订阅会员（月约 200 日元）</td></tr>
        <tr><td>株主优待券</td><td>持股一年以上拿券，或二手平台买券</td><td>常比官方 App 券更狠</td><td>需资金/门槛；二手有成本，算清净折扣再买</td></tr>
      </table>
      <div class="action"><b>立刻可做：</b>下次去星巴克或麦当劳，先装官方 App 试一次手机点单——多数当地人还没养成习惯。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">对比表③ · 出海日本：渔工 vs 渔私</h2>
    <div class="card card-orange">
      <h3>目标不同，打法完全不同</h3>
      <table>
        <tr><th>维度</th><th>渔工（旗舰/话题）</th><th>渔私（利润支柱）</th></tr>
        <tr><td>目的</td><td>给投资人看海外故事、开一家算「有布局」</td><td>做成集团新收入柱</td></tr>
        <tr><td>可接受打法</td><td>服务在日华人；甚至只授权品牌配方</td><td>直营试错 → 沉淀本地扩张手册</td></tr>
        <tr><td>合作形态</td><td>可交给本地运营方（如鼎泰丰×高岛屋系、31 冰淇淋×不二家）</td><td>长期办事处 + 本地服务商 + 子品牌本土化（如海底捞烧鸟/居酒屋）</td></tr>
        <tr><td>成功判据</td><td>「开业事实」与媒体曝光</td><td>日本人复购、可复制到非华人区</td></tr>
        <tr><td>失败常见因</td><td>把旗舰当利润故事对外吹牛</td><td>一年开百店、纯华人加盟链、只投小红书</td></tr>
      </table>
      <div class="relation"><b>边界：</b>日本市场铺店慢，但一旦生根壁垒高、收益稳——适合「稳扎稳打」，不适合「资本砸密度」。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">避坑总结</h2>
    <div class="card card-purple">
      <h3>原文提到的陷阱 / 不要做</h3>
      <ul>
        <li><b>用国内菜单预期日本同牌：</b>麦辣鸡腿堡、温泉蛋寿喜风味等常是「中国限定」；日本版更清淡/更廉价定位。</li>
        <li><b>把便利店便当当ほっともっと平替后微波：</b>炸物复热差；正确做法是炸物烤箱回酥、米饭单热、凉菜不热。</li>
        <li><b>以为萨利亚=日本家庭餐厅代表：</b>ガスト才是店数级王者；萨利亚相对「更正经西餐」，且进不了 TOP10。</li>
        <li><b>出海照搬国内加盟：</b>总部给不了日本深度本地化资源 → 只剩华人接加盟 → 走不出华人圈。</li>
        <li><b>口号「一年开 100 家」：</b>铺位筛选+租赁资质+店长养成，物理上不允许短平快铺密度。</li>
        <li><b>营销只养小红书探店博主：</b>触达池窄、一两个月声量耗尽；本地主流是 Tabelog、Uber Eats。</li>
        <li><b>用国内味觉记忆嘲笑本地爆款「不好喝」：</b>口味只是评价之一，环境/地段/营销同样决定买单。</li>
      </ul>
      <div class="pitfall">大企业创新动力不足 → 靠收购中小连锁（如 Skylark 收购資さんうどん）。创业者可把「开到可被收购」当成退出路径，但别幻想自己能一夜铺满日本。</div>
    </div>
  </div>

  <div class="conclusion">
    <h2>总结与行动</h2>
    <h3>核心要点</h3>
    <ul>
      <li>日本连锁的护城河是：统一定价 + 极高集中度 + 规模供应链，把「便宜稳定」做成国民基建。</li>
      <li>TOP10 是场景地图：深夜学生麦当劳、现做便当、星巴克座位、三大牛丼+咖喱、带娃ガスト、圣诞肯德基。</li>
      <li>通缩年代放大了标准化赢家；顾客忠诚与慢换店让优质铺位成为真门槛。</li>
      <li>中国品牌破圈靠本地化生根，不靠华人加盟链与「砸钱开百店」。</li>
    </ul>
    <h3>行动清单</h3>
    <ol>
      <li>下次旅日：装麦当劳/星巴克/一家牛丼官方 App，到店前手机点单一次。</li>
      <li>用早餐套餐「多吃一家」：把正餐名额留给特色店。</li>
      <li>便当选ほっともっと现炸；若买便利店海苔便当，按「炸物烤箱+米饭单热」复热。</li>
      <li>带小孩优先ガスト类家庭餐厅；圣诞想吃肯德基提前约一个月预订。</li>
      <li>若考虑出海日本：先写清渔工/渔私；渠道调研从 Tabelog + Uber Eats 开始，并评估本地运营商合作。</li>
    </ol>
    <h3>关键认知转变</h3>
    <p>别再把日本吃饭想成「小店才地道、连锁只是游客凑合」——在日本，大型连锁往往是性价比与稳定性的最优解；真正难的不是开一家网红店，而是在低换店、高忠诚的生态里抢到铺、养好店长、活成「大家默认会去的那家」。</p>
  </div>

  <div class="footer">日本浮游 062 · 日本连锁餐厅 TOP10 · 基于转录稿总结 · SVG auto-height</div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
