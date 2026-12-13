import { slotLabel, themeHex } from './rooms.js';
import { LINK_COLORS } from './loci.js';

export const $ = id => document.getElementById(id);

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function slugOf(filename) {
  return (filename || '').replace(/-(?:播客)?总结\.svg$/i, '').replace(/\.svg$/i, '');
}

export function openUrlFor(l) {
  if (l.kind === 'topic') {
    return /\.svg$/i.test(l.filename) ? 'viewer.html?f=' + encodeURIComponent(l.filename) : l.filename;
  }
  return l.filename.replace(/\.svg$/i, '.html');
}

function roomColor(room) {
  return themeHex(room.theme);
}

/* ---------- 位点详情面板（数据层） ---------- */

export function renderPanel(l, ctx) {
  const { loci, transcriptSlugs, onJump, onNav, onClose } = ctx;
  const panel = $('panel');
  const item = l.item || {};
  const slug = slugOf(l.filename);
  const actions = [];
  if (l.kind === 'topic') {
    actions.push(`<a class="btn primary" href="${esc(openUrlFor(l))}">打开专栏</a>`);
  } else {
    actions.push(`<a class="btn primary" href="${esc(openUrlFor(l))}">HTML 版</a>`);
    actions.push(`<a class="btn" href="viewer.html?f=${encodeURIComponent(l.filename)}">SVG 长图</a>`);
    if (transcriptSlugs.has(slug)) actions.push(`<a class="btn" href="transcript-viewer.html?slug=${encodeURIComponent(slug)}">原文</a>`);
    if (item.url) actions.push(`<a class="btn" href="${esc(item.url)}" target="_blank" rel="noopener">原播客</a>`);
  }
  const links = loci.linksOf(l).map(k => {
    const other = k.a === l ? k.b : k.a;
    return `<button type="button" class="link-row" data-file="${esc(other.filename)}">
      <span class="link-type" style="background:${LINK_COLORS[k.type] || '#64748b'}">${esc(k.type)}</span>
      <span class="link-body"><b>#${other.seq} ${esc(other.title)}</b><small>${esc(other.room.name)} · ${esc(k.note || '')}</small></span>
    </button>`;
  }).join('');
  const meta = [item.date, item.author, item.duration].filter(Boolean).map(esc).join(' · ');
  const tags = (item.tags || []).slice(0, 8).map(t => `<span class="tag">${esc(t)}</span>`).join('');

  panel.innerHTML = `
    <div class="panel-grip"></div>
    <button type="button" class="panel-close" aria-label="关闭">×</button>
    <div class="panel-loc" style="color:${roomColor(l.room)}">${esc(l.room.name)} · 第 ${l.seq} 位点 · ${esc(slotLabel(l.slot))}</div>
    <div class="panel-hook">◆ ${esc(l.hook)}</div>
    <h2 class="panel-title">${esc(l.title)}</h2>
    ${meta ? `<div class="panel-meta">${meta}</div>` : ''}
    ${item.summary ? `<p class="panel-summary">${esc(item.summary)}</p>` : ''}
    ${tags ? `<div class="panel-tags">${tags}</div>` : ''}
    <div class="panel-actions">${actions.join('')}</div>
    ${l.audio ? `<audio class="panel-audio" controls preload="none" src="audio/${encodeURIComponent(slug)}.mp3"></audio>` : ''}
    ${links ? `<div class="panel-section">关系线</div><div class="panel-links">${links}</div>` : ''}
    <div class="panel-nav">
      <button type="button" class="btn" data-nav="-1">← 上一个位点</button>
      <button type="button" class="btn" data-nav="1">下一个位点 →</button>
    </div>`;
  panel.classList.add('open');
  panel.scrollTop = 0;
  panel.querySelector('.panel-close').onclick = onClose;
  panel.querySelectorAll('[data-nav]').forEach(b => { b.onclick = () => onNav(Number(b.dataset.nav)); });
  panel.querySelectorAll('.link-row').forEach(b => { b.onclick = () => onJump(b.dataset.file); });
}

export function closePanel() {
  const panel = $('panel');
  panel.classList.remove('open');
  panel.querySelector('audio')?.pause();
}

/** 面板上左右滑动切换位点（移动端） */
export function bindPanelSwipe(onNav) {
  const panel = $('panel');
  let start = null;
  panel.addEventListener('touchstart', e => {
    const t = e.touches[0];
    start = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  panel.addEventListener('touchend', e => {
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x, dy = t.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onNav(dx < 0 ? 1 : -1);
  });
}

/* ---------- 房间 HUD（素材层：必记 3 条） ---------- */

export function renderHud(room, palaceStats) {
  const hud = $('roomHud');
  if (!room) {
    hud.innerHTML = `<div class="hud-title">播客记忆宫殿</div>
      <div class="hud-sub">${palaceStats.rooms} 间房 · ${palaceStats.loci} 个位点 · ${palaceStats.links} 条关系线</div>
      <ol class="hud-list"><li>点击房间飞进去，沿路线逐间回忆</li><li>每个画框是一期播客，金句是它的记忆钩子</li><li>「沿路线回忆」只显示钩子，想起来再揭晓</li></ol>`;
    return;
  }
  hud.style.setProperty('--room', roomColor(room));
  hud.innerHTML = `<div class="hud-title">${esc(room.name)}</div>
    <div class="hud-sub">${room.loci.length} 个位点 · 必记 3 条</div>
    <ol class="hud-list">${(room.must_remember || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
}

export function renderRouteBar(palace, onPick) {
  const bar = $('routeBar');
  bar.innerHTML = palace.route.map((id, i) => {
    const room = palace.rooms.find(r => r.id === id);
    const words = room.name.split(' ');
    const label = room.parent ? `${words[0]} ${words[words.length - 1]}` : words[0];
    return `<button type="button" class="route-chip" data-room="${esc(id)}" style="--room:${roomColor(room)}">
      <span class="route-no">${i + 1}</span>${esc(label)}<span class="route-count">${room.loci.length}</span></button>`;
  }).join('');
  bar.querySelectorAll('.route-chip').forEach(b => { b.onclick = () => onPick(b.dataset.room); });
}

export function highlightRoute(roomId) {
  document.querySelectorAll('.route-chip').forEach(b => {
    const on = b.dataset.room === roomId;
    b.classList.toggle('active', on);
    if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
}

/* ---------- 悬停提示 ---------- */

export function showTooltip(l, x, y) {
  const tip = $('tooltip');
  if (!l) { tip.hidden = true; return; }
  tip.hidden = false;
  tip.innerHTML = `<b>#${l.seq} ${esc(l.title)}</b><span>◆ ${esc(l.hook)}</span>`;
  const w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.min(x + 16, innerWidth - w - 8) + 'px';
  tip.style.top = Math.min(y + 16, innerHeight - h - 8) + 'px';
}

/* ---------- 搜索 ---------- */

export function setupSearch(loci, onPick) {
  const input = $('searchInput');
  const box = $('searchResults');
  const hide = () => { box.hidden = true; };
  const run = () => {
    const q = input.value.trim().toLowerCase();
    if (!q) return hide();
    const score = l => {
      const it = l.item || {};
      const has = s => String(s || '').toLowerCase().includes(q);
      return (has(l.title) ? 8 : 0) + (has(l.hook) ? 4 : 0)
        + (has((it.tags || []).join(' ')) || has(it.author) || has(l.room.name) ? 2 : 0) + (has(it.summary) ? 1 : 0);
    };
    const hits = loci.list.map(l => [l, score(l)]).filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1] || a[0].seq - b[0].seq).slice(0, 10).map(([l]) => l);
    box.innerHTML = hits.map(l => `<button type="button" class="search-hit" data-file="${esc(l.filename)}">
        <b>#${l.seq} ${esc(l.title)}</b><small style="color:${roomColor(l.room)}">${esc(l.room.name)} · ${esc(l.hook)}</small></button>`).join('')
      + `<a class="search-more" href="timeline.html?q=${encodeURIComponent(input.value.trim())}">在时间轴里搜总结与原文 →</a>`;
    box.hidden = false;
    box.querySelectorAll('.search-hit').forEach(b => {
      b.onclick = () => { hide(); input.blur(); onPick(b.dataset.file); };
    });
  };
  let timer;
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 150); });
  input.addEventListener('focus', run);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') box.querySelector('.search-hit')?.click();
    if (e.key === 'Escape') { hide(); input.blur(); }
  });
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('.search-wrap')) hide();
  });
}

/* ---------- 路线回忆条 ---------- */

export function renderTourBar(state) {
  const bar = $('tourBar');
  if (!state) { bar.hidden = true; return; }
  const { l, index, total, revealed, playing } = state;
  bar.hidden = false;
  bar.innerHTML = `
    <div class="tour-info">
      <div class="tour-pos">回忆 ${index + 1}/${total} · ${esc(l.room.name)} · #${l.seq}</div>
      <div class="tour-hook">◆ ${esc(l.hook)}</div>
      <div class="tour-answer">${revealed ? esc(l.title) : '想起来是哪一期了吗？'}</div>
    </div>
    <div class="tour-btns">
      <button type="button" class="btn" data-act="prev">←</button>
      <button type="button" class="btn primary" data-act="reveal" ${revealed ? 'disabled' : ''}>揭晓</button>
      <button type="button" class="btn" data-act="toggle">${playing ? '暂停' : '自动'}</button>
      <button type="button" class="btn" data-act="next">→</button>
      <button type="button" class="btn" data-act="detail">详情</button>
      <button type="button" class="btn" data-act="exit">退出</button>
    </div>`;
}
