/**
 * 日本浮游 056 · 日本酒类 + 下酒菜图鉴 → 总结 SVG
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildSvg } from './svg-auto-height.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, 'japan_alcohol_food_guide-总结.svg');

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

  <h1>056. 日本啤酒、清酒、烧酒和它的朋友们</h1>
  <div class="meta">
    <span class="tag tag-blue">播客</span>
    <span class="tag tag-purple">日本浮游</span>
    <span class="tag tag-orange">约 101 分钟</span>
    <span class="tag tag-green">苏菲 · 秋竹</span>
    <span class="tag tag-gray">日本酒类 + 下酒菜图鉴</span>
  </div>
  <div class="summary-line">
    按酒税法把日本市面酒分成发泡性 / 酿造 / 蒸馏 / 混合四大类，再顺着「啤酒 → 清酒 → 烧酒 → 配菜」把怎么选、怎么喝、怎么在家配菜讲成可执行图鉴：先看标签别被口感骗，再按油重/细腻配菜，最后用关东煮「一分煮九分泡」把便利店味道搬回家。
  </div>

  <div class="timeline">
    <h3>时间轴</h3>
    <div class="timeline-item"><div class="timeline-time">01:54</div><div class="timeline-text">日本酒类基本分类（发泡 / 酿造 / 蒸馏 / 混合）</div></div>
    <div class="timeline-item"><div class="timeline-time">09:17</div><div class="timeline-text">四大厂啤酒：朝日 · 麒麟 · 三得利 · 札幌</div></div>
    <div class="timeline-item"><div class="timeline-time">13:45</div><div class="timeline-text">精酿怎么喝、在哪喝</div></div>
    <div class="timeline-item"><div class="timeline-time">18:02</div><div class="timeline-text">Hoppy：真正的「小麦果汁」</div></div>
    <div class="timeline-item"><div class="timeline-time">20:20</div><div class="timeline-text">啤酒下酒菜推荐</div></div>
    <div class="timeline-item"><div class="timeline-time">39:58</div><div class="timeline-text">清酒制造工艺（米、水、米曲、酵母）</div></div>
    <div class="timeline-item"><div class="timeline-time">56:33</div><div class="timeline-text">清酒三种分类（地理 / 特定名称 / 后处理）</div></div>
    <div class="timeline-item"><div class="timeline-time">66:28</div><div class="timeline-text">清酒喝法（温度、徳利、猪口、枡）</div></div>
    <div class="timeline-item"><div class="timeline-time">75:46</div><div class="timeline-text">烧酒分类和喝法</div></div>
    <div class="timeline-item"><div class="timeline-time">80:10</div><div class="timeline-text">清酒 / 烧酒下酒菜</div></div>
    <div class="timeline-item"><div class="timeline-time">87:27</div><div class="timeline-text">家里做关东煮：一分煮、九分泡</div></div>
  </div>

  <div class="map">
    <h2>核心脉络</h2>
    <div class="diagram">
      <div class="node">啤酒 / 发泡酒<br/>碳酸强 · 解腻</div>
      <span class="arrow">→</span>
      <div class="node node-green">清酒（日本酒）<br/>细腻 · 可冷可热</div>
      <span class="arrow">→</span>
      <div class="node node-orange">烧酒<br/>蒸馏 · 原料多样</div>
      <span class="arrow">→</span>
      <div class="node node-purple">下酒菜<br/>油重配啤 · 清淡配清/烧</div>
    </div>
    <p style="text-align:center;color:#64748b;font-size:14px;margin-top:8px">选型口令：先看包装法定名称 → 再选口味轴 → 最后按「油重/细腻」配菜</p>
  </div>

  <div class="correction">
    <h3>认知纠偏</h3>
    <p>①「喝起来像啤酒/清酒」≠法律上的啤酒/日本酒——以酒税法标签为准（发泡酒、合成清酒常见）。②纯米 / 大吟酿不是绝对更「好」，是香气、米味、杂味的取舍。③好吃的食用米≠好酒米；酒米要心白多、蛋白脂肪少。④Hoppy 不是酒（约 0.8%），才是真正的「小麦果汁」。⑤日本在家私自酿酒违法且有食品安全风险。</p>
  </div>

  <div class="section">
    <h2 class="sec-title">一、酒类地图：先认标签，再谈口味</h2>
    <div class="card">
      <h3>四大法定大类（改定后口径）</h3>
      <p>日本酒类按原料、工艺（发酵 / 蒸馏 / 混合）、产品特性（是否含碳酸等）划分。节目按改定后规则讲解。</p>
      <table>
        <tr><th>大类</th><th>在讲什么</th><th>典型代表</th><th>怎么用</th></tr>
        <tr><td>发泡性酒类</td><td>含碳酸、酒精度通常 &lt;11°</td><td>啤酒、发泡酒</td><td>看球 / 纳凉 / 下班一口；配油重菜</td></tr>
        <tr><td>酿造酒</td><td>淀粉/糖发酵，不蒸馏</td><td>清酒、果实酒</td><td>细品；温度窗极宽</td></tr>
        <tr><td>蒸馏酒</td><td>酿造后再蒸馏提纯</td><td>烧酒、威士忌、白兰地</td><td>直饮或加水/碳酸/热水</td></tr>
        <tr><td>混合酒</td><td>在酿造/蒸馏酒中加香料糖等</td><td>味醂、Chu-hai、冰结、合成清酒</td><td>调味或轻松微醺；别当「日本酒」</td></tr>
      </table>
      <div class="highlight">啤酒 vs 发泡酒：改定后啤酒要求麦芽占比超过 50%，且辅料种类/占比受限；不满足则落入发泡酒。发泡酒成本更低，但很多人是为了不同香气/低热量而选，不只是平替。</div>
      <div class="pitfall">避坑：包装上没写「日本酒」却像清酒、写着「发泡酒」却像啤酒——都是合规标签，不是偷工减料玄学。2026 秋酒税法改定细节见节目讲麒麟的那期。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">二、啤酒：四大厂选型 + 精酿场景 + Hoppy</h2>
    <div class="card">
      <h3>喝日本啤酒前先调预期</h3>
      <p>日本主流啤酒常 ≥5°（精酿可近 10°），普遍高于国内约 4° 的主流产品；炭酸更强、泡沫更绵密，也更容易「一肚子炭酸喝不下去」。日本人几乎只喝冰镇，理想泡沫与酒液约 3:7，少见直接对罐喝。</p>
      <div class="action">行动：倒酒先贴壁半杯控泡，再抬高冲泡沫；家里可把杯子预冻；百元店啤酒杯就能拉开体验差。</div>
      <div class="relation">关系：炭酸强 + 苦味 = 强解腻 → 天然适合油炸、坚果、烧鸟一类重油重盐菜。</div>
    </div>

    <div class="card card-green">
      <h3>选型对比表：四大厂</h3>
      <table>
        <tr><th>品牌</th><th>代表作 / 罐色记忆</th><th>口味轴</th><th>适合谁</th></tr>
        <tr><td>朝日 Asahi</td><td>Super Dry（银罐）</td><td>辛口、高发酵、キレ爽快，「像被刀切开」</td><td>要俐落刺激、喝完一个「爽」字</td></tr>
        <tr><td>麒麟 Kirin</td><td>一番榨（淡黄罐）</td><td>只用第一道麦汁，追麦芽纯度与略苦香</td><td>喜欢麦芽本味的人</td></tr>
        <tr><td>三得利 Suntory</td><td>The Premium Malt's</td><td>华丽、纤细、复杂，泡沫细腻</td><td>想喝「公主感」层次，而非直给</td></tr>
        <tr><td>札幌 Sapporo</td><td>黑标 Kuro Label；高端 Yebisu（惠比寿）</td><td>整体平衡最好；Yebisu 100% 麦芽，更近精酿</td><td>愿多花一点钱要平衡/瓶装保存更好</td></tr>
      </table>
      <div class="quote">超市一眼认罐色：银罐朝日辛口、淡黄麒麟一番榨、Premium 三得利华丽、白罐黑圆札幌黑标——主播观点：四大厂里个人最爱瓶装 Yebisu。</div>
    </div>

    <div class="card card-orange">
      <h3>精酿：怎么喝、在哪喝</h3>
      <p>酒税法没有「精酿」法定定义，指相对大厂小批量手工酿造；旧称「地啤酒」，现多叫 Craft Beer。特点是个性强、口味细，适合慢慢找自己喜欢的一款。</p>
      <ul>
        <li>店喝优先：龙头鲜打新鲜度与泡沫优于罐装；谷歌搜「Craft Beer」。</li>
        <li>连锁参考：Vector Beer、Craft Beer Market；常有 ≥8 种，也有试喝套餐（如千余日元选 3 种）+ 六边形风味图。</li>
        <li>Taproom：紧邻酒厂，新鲜度「爆表」；关键词可按 IPA / Ale / 黑啤 / Fruity 筛。</li>
        <li>伴手礼：温泉/金泽等地精酿 + 当地香肠培根，把度假场景打包回家。</li>
      </ul>
      <div class="action">行动：第一次精酿先点试喝套，记「苦/酸/果香」哪一轴上头，再深挖同轴品牌。</div>
    </div>

    <div class="card card-purple">
      <h3>Hoppy：情怀向的「小麦果汁」</h3>
      <p>酒精约 0.8%，日本不算酒。1940 年代啤酒贵时，用麦芽味碳酸软饮掺便宜烧酒模拟啤酒；今天成怀旧调味饮。讲究「三冷」：烧酒冷、Hoppy 冷、杯子冷，再混合才正宗。</p>
      <div class="pitfall">避坑：直接加冰会因淡薄廉价感更难喝；能点到的啤酒屋/烤串店已经很少，看到就值得试一口。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">三、啤酒下酒菜：油重解腻一条线</h2>
    <div class="card">
      <h3>在讲什么 → 怎么用</h3>
      <p>啤酒/发泡酒炭酸与苦味提供清爽解腻，配重油重盐最稳。节目重点给「超市熟食区 / 便利店就能搞定」的家常解。</p>
      <table>
        <tr><th>类别</th><th>代表</th><th>关键理解</th><th>家里怎么做 / 买</th></tr>
        <tr><td>炸物</td><td>唐扬、矶边扬、火腿排、可乐饼</td><td>表面酥脆 + 油脂对冲炭酸</td><td>超市熟食烤箱回脆；矶边扬糊加青海苔，竹轮可塞芝士条</td></tr>
        <tr><td>零食</td><td>柿种、混合坚果、仿芝士条/鱼条</td><td>坚果油脂缓冲苦味，烘焙香与麦芽香同族互强</td><td>柿种:花生 ≈ 7:3；芥末味适合伴手礼；Mix nuts 专为下酒调盐</td></tr>
        <tr><td>毛豆</td><td>枝豆</td><td>居酒屋「头料理」秒上，边剥边点菜</td><td>冷冻毛豆水龙头冲解冻即食；也可辣蒜橄榄油版</td></tr>
        <tr><td>烧鸟</td><td>超市串烧</td><td>冷湿直接吃会打折；热度=灵魂</td><td>平底锅不放油 + 淋日本酒/料酒半蒸半煎；或用千圆醉机器红外慢烤收汁</td></tr>
      </table>
      <div class="highlight">坚果科学向：油脂像舌面保护膜减轻苦味；麦芽发酵香与烘焙香同族互强；腰果核桃含 B1 助代谢——所以「炒花生下酒」不是玄学。</div>
      <div class="relation">关系：啤酒线 = 炭酸解腻轴；清酒/烧酒线 = 细腻不抢戏轴。同一道菜两边都能配，但默认推荐不同。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">四、清酒：工艺 → 三种分类 → 喝法</h2>
    <div class="card">
      <h3>制造工艺：并行复式发酵</h3>
      <p>原料极简：大米 + 水 + 米曲（糖化）+ 酵母（发酵成酒精）。与啤酒/葡萄酒分步不同，清酒糖化与发酵在同一桶并行，控制极难，故操作要精细。后处理含过滤、加热杀菌、加水调度数等，有的种类会跳过。</p>
      <ul>
        <li><b>酒米 ≠ 食用米</b>：要易被米曲分解、蛋白脂肪少（减杂味）、粒大硬耐精米，并有「心白」蜂窝结构。三大酒米：山田锦（华丽果香六边形战士）、五百万石（淡丽辛口、难磨到大吟酿）、美山锦（杂味少、花香利落）。</li>
        <li><b>水</b>：仕込み水用量是米重 30–50 倍，最终酒约 80% 是水；关西多软水柔细，关东多硬水爽快；好水源决定酒造位置，东北米水双优。</li>
        <li><b>米曲</b>：黄曲霉单一菌种，各厂差别在加量/时机/温度等「商业机密」。</li>
        <li><b>酵母</b>：协会酵母编号统一供应；老酒造有「家养/酒造酵母」野酵母个性强但难标准化。</li>
      </ul>
      <div class="quote">只放米+水+米曲、不放酵母 → 甘酒 Amazake（&lt;1%，不算酒，可在家用电饭煲做，小孩也能喝）。</div>
      <div class="pitfall">避坑：日本私自酿酒违法；杂菌风险高；吃坏也不走医保。想喝就买店里的。</div>
      <div class="action">第一次横向对比：买三种不同酒米的酒，差别比同米不同等级更明显。</div>
    </div>

    <div class="card card-green">
      <h3>选型对比表：清酒三种分类</h3>
      <table>
        <tr><th>分类轴</th><th>怎么读标签</th><th>关键理解</th><th>边界</th></tr>
        <tr>
          <td>地理表示</td>
          <td>清酒 ⊃ 日本酒 ⊃ 山梨/山形/京都清酒等</td>
          <td>「日本酒」必须日本产米；清酒工艺别处也能做。类比苏威、波尔多。</td>
          <td>国内有些「清酒」未必是日本酒地理表示</td>
        </tr>
        <tr>
          <td>特定名称<br/>（酿造酒精 × 精米步合）</td>
          <td>有「纯米」= 未加酿造酒精；本酿造 60–70%、吟酿 50–60%、大吟酿 ≤50%</td>
          <td>加酿造酒精可提花果香、抑杂菌、口感更俐落；纯米米香更浓、更黏舌。精米步合越低外层杂味越少、成本越高，也可能丢掉「分味」。</td>
          <td>纯米/大吟酿 ≠ 客观更好，是偏好轴</td>
        </tr>
        <tr>
          <td>后处理</td>
          <td>原酒（不稀释）、生酒（不加热）、生贮藏酒、古酒/熟成酒</td>
          <td>生酒/生原酒鲜度爆表，保质短，酒造现买冷藏；古酒色深浓厚，小众硬核。</td>
          <td>超市常见多为加热杀菌后的常规酒</td>
        </tr>
      </table>
      <div class="highlight">出海策略：Sake 对标葡萄酒赛（IWC），按酸度/香气体系被西餐厅当白葡萄酒用——主播认为值得中国传统食品出海参考。中国是日本酒第一大出口国。</div>
    </div>

    <div class="card card-orange">
      <h3>喝法：温度窗 + 容器会改味道</h3>
      <p>清酒罕见地覆盖约 5–55°C。店里常问温度；不确定就问「おすすめは何ですか」。店常用：冷酒（冰箱冷藏约 5–15°）、常温（ひや）、ぬる燗约 40°、熱燗约 50°。少数酒（如部分纯米大吟酿）只适合冷饮。</p>
      <ul>
        <li><b>徳利 + 猪口</b>：徳利细颈利保温、可捏凹槽；猪口两三口喝完，避免温度跑掉。经典三指捏杯姿势=下班约酒暗号。</li>
        <li><b>猪口形状</b>：平盘形舌头接触面大，收口形偏舌中——味蕾分布不同，味道会变。</li>
        <li><b>枡（木升）</b>：杯满溢出到木升，先凑杯沿喝掉张力顶，再取杯；木头香会盖细腻酒，更适合一般酒，不宜热酒/顶级大吟酿。</li>
      </ul>
      <div class="action">行动：同一款酒点冷与热各半对比；居酒屋若有猪口拼盘，主动换杯型试味。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">五、烧酒：甲乙类、原料与喝法</h2>
    <div class="card card-purple">
      <h3>选型对比表：烧酒</h3>
      <table>
        <tr><th>维度</th><th>选项</th><th>理解</th><th>怎么喝 / 怎么选</th></tr>
        <tr><td>蒸馏</td><td>乙类=本格（单式） vs 甲类（连续多次）</td><td>本格保留原料香，复杂可直饮；甲类更纯净，适合做基酒不抢鸡尾酒味</td><td>想品原料选本格；调酒/苏打选甲类或麦烧酒</td></tr>
        <tr><td>原料</td><td>芋（红薯）、麦、米、黑糖、荞麦、土豆；冲绳泡盛（泰国米）</td><td>有淀粉几乎都能做；尝原料是乐趣本身</td><td>入门推：冲绳泡盛偏甜+冷水；鹿儿岛芋烧酒微甜润滑</td></tr>
        <tr><td>度数</td><td>约 25–45°</td><td>高于清酒，大众少纯饮</td><td>ロック / お湯割り / 水割り / ソーダ割り；流行烧酒版 Highball</td></tr>
      </table>
      <div class="action">购买：常见品牌超市/便利店小瓶（一人小酌）；高端去百货酒区；细品找 Sake Bar / 日本酒バー地酒。居酒屋避开超大众连锁，看手写毛笔酒单更靠谱。</div>
      <div class="relation">关系：烧酒与清酒常一起聊——同属日本传统本土酒，但一个酿造细品、一个蒸馏提纯；配菜逻辑相近（清淡不抢戏）。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">六、清酒 / 烧酒下酒菜 + 家里关东煮</h2>
    <div class="card">
      <h3>细腻偏甜 → 清淡、可细品、传统日式</h3>
      <p>相对啤酒，清酒/烧酒更纤细偏甜，适合不喧宾夺主的菜；搭配仍自由，以下是常见推荐而非铁律。标配刺身寿司之外，节目偏「超市买回家」路线。</p>
      <ul>
        <li><b>刺身</b>：买整块さく现切；金枪鱼可「便宜品种选脂肪好部位」或「贵品种买赤身」控性价比；稳定选项：三文鱼、扇贝柱、甜虾、海胆、鲑鱼子。</li>
        <li><b>散寿司</b>：电饭锅米饭 + 超市ちらし专用调味料 + 另备刺身海苔，卖相差味道不输店。</li>
        <li><b>酒盗 / 盐辛系</b>：重口发酵海鲜，像皮蛋臭豆腐——爱恨分明；开瓶味大；顶级「日本三大珍味」：海鼠肠・唐墨・云丹。</li>
        <li><b>素菜平衡</b>：清酒不解腻如啤酒，需素菜平衡——おひたし、扬出豆腐/茄子、土豆沙拉、盐昆布沙拉、梅水晶、渍物。</li>
      </ul>
    </div>

    <div class="card card-green">
      <h3>关东煮：一分靠煮，九分靠泡</h3>
      <p>清酒/烧酒量少，关东煮热汤补水兼「行酒」。便利店好吃因低温慢煮十小时以上入味；家里袋装/自制常翻车，因为缺「泡」。</p>
      <ol>
        <li>萝卜清水（或淘米水）预煮约 30 分钟去辛；鸡蛋可同煮。</li>
        <li>汤底随便：袋装粉包 / 浓口酱油+日本酒+昆布柴鱼 / 甚至剩乌冬出汁——鲜味最终大半来自食材溶出。</li>
        <li>食材入汤小火 5–10 分钟关火，再保温闷 ≥8 小时：土锅裹浴巾、低温調理器 ≥80°、或铸铁锅（法宝锅）保温 4h 再加热一轮。</li>
      </ol>
      <div class="highlight">关键认知转变：关东煮鲜甜不靠神秘秘方汤底，靠长时间让料味回到汤里。最便宜超市货 + 粉包，泡够也能鲜。</div>
      <div class="action">行动：今晚先预煮萝卜，关火后整锅保温到第二天——比反复大火煮更接近便利店。</div>
    </div>
  </div>

  <div class="section">
    <h2 class="sec-title">七、方法边界</h2>
    <div class="card">
      <h3>每种路径的适用上下限</h3>
      <table>
        <tr><th>方法 / 选择</th><th>适用</th><th>上限 / 不适用</th></tr>
        <tr><td>大厂罐装啤酒</td><td>看球、便利店、稳定口味、入门</td><td>要个性风味请转精酿店鲜打</td></tr>
        <tr><td>发泡酒</td><td>研究差异、特定香气/热量取向</td><td>喝酒机会有限时，主播更推真啤酒</td></tr>
        <tr><td>纯米 / 大吟酿标签</td><td>表达原料与工艺定位</td><td>不能当「好喝排序」；有人偏爱高精米步合</td></tr>
        <tr><td>枡木升</td><td>仪式感、一般酒、伴手礼</td><td>不宜热酒与细腻顶级酒（木香掩盖）</td></tr>
        <tr><td>烧酒纯饮</td><td>本格爱好者</td><td>大众更适合水/汤/苏打割；度数高易过量</td></tr>
        <tr><td>超市熟食回热</td><td>懒人看球、独居</td><td>达不到店里现炸现烤上限，但性价比最高</td></tr>
        <tr><td>在家酿清酒</td><td>—</td><td>日本违法 + 安全风险；甘酒除外</td></tr>
      </table>
    </div>
  </div>

  <div class="conclusion">
    <h2>总结与行动</h2>
    <h3>核心要点</h3>
    <ul>
      <li>先读法定名称（啤酒/发泡酒/日本酒/混合酒），再谈口感偏好。</li>
      <li>啤酒走「炭酸解腻」：四大厂按辛口–麦芽–华丽–平衡选型；精酿店喝；菜走炸物坚果毛豆烧鸟。</li>
      <li>清酒走「并行发酵 + 三轴分类」：地理 / 纯米×精米步合 / 生・原・古；5–55°C 温度与容器都会改味。</li>
      <li>烧酒看本格 vs 甲类与原料；入门泡盛/芋烧酒 + 水或苏打。</li>
      <li>清酒烧酒配清淡细品菜；关东煮胜负在「泡」不在秘方汤。</li>
    </ul>
    <h3>行动清单</h3>
    <ol>
      <li>超市买四大厂各一罐，盲喝标「辛口 / 麦芽 / 华丽 / 平衡」。</li>
      <li>地图搜 Craft Beer，点一次试喝套 + 记关键词。</li>
      <li>清酒入门：不同酒米各一瓶，或同酒冷热对比；酒造行程必买生酒小瓶。</li>
      <li>啤酒夜：柿种+花生 7:3，或平底锅日本酒回热超市烧鸟。</li>
      <li>清酒夜：散寿司或扬出豆腐 + 按「一分煮九分泡」做一锅关东煮。</li>
    </ol>
    <h3>避坑速查</h3>
    <ul>
      <li>别被「口感像××」骗过标签；2026 改定后仍以包装名称为准。</li>
      <li>日本啤酒更烈更炭酸——配菜、慢喝，别沿用国内「狂灌竖口」。</li>
      <li>未满 20 岁不得购酒饮酒；成年也勿过量、勿过频。</li>
      <li>别在家酿清酒；甘酒可以。木升别装热酒/大吟酿细品。</li>
    </ul>
    <h3>关键认知转变</h3>
    <p>从「酒名听过但分不清」变成「标签 → 工艺轴 → 配菜轴」三步决策：啤酒解腻、清酒细品可调温、烧酒认原料与稀释法；下酒菜不是菜谱堆砌，而是碳酸轴 vs 纤细轴两套匹配逻辑——回家也能用超市货复现大半体验。</p>
  </div>

  <div class="footer">日本浮游 · 056 · 苏菲 / 秋竹 · 根据转录稿整理 · 下期预告：洋酒（威士忌、红酒、果实酒、鸡尾酒）</div>

</div>
`;

const { svg, height } = await buildSvg({ css: CSS, body, width: 1320 });
fs.writeFileSync(OUT, svg, 'utf8');
console.log('Generated:', OUT, 'height:', height, 'px');
