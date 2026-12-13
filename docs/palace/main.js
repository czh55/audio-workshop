import { PalaceScene } from './scene.js';
import { LociLayer, viewPoseFor } from './loci.js';
import {
  $, renderPanel, closePanel, bindPanelSwipe, renderHud, renderRouteBar, highlightRoute,
  showTooltip, setupSearch, renderTourBar,
} from './ui.js';

const COARSE = matchMedia('(pointer: coarse)').matches;
const TOUR_REVEAL_MS = 5000;
const TOUR_NEXT_MS = 2500;

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) {
    return false;
  }
}

async function fetchJson(url, fallback) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) {
    return fallback;
  }
}

async function boot() {
  if (!webglAvailable()) {
    location.replace('timeline.html');
    return;
  }
  const [palace, index, topics, transcripts] = await Promise.all([
    fetchJson('palace.json', null),
    fetchJson('index.json', []),
    fetchJson('topics.json', []),
    fetchJson('transcripts-index.json', { items: [] }),
  ]);
  if (!palace) {
    location.replace('timeline.html');
    return;
  }

  const itemsByFile = new Map(index.map(i => [i.filename, i]));
  const topicByCover = new Map(topics.map(t => [t.cover, t]));
  palace.rooms.forEach(r => r.loci.forEach(l => {
    if (l.kind === 'topic') l.title = topicByCover.get(l.filename)?.title || l.filename;
  }));
  const transcriptSlugs = new Set((transcripts.items || []).map(i => i.slug));

  let loci;
  let tour = null;
  const scene = new PalaceScene($('stage'), palace, {
    onHover: (l, x, y) => showTooltip(l, x, y),
    onClickLocus: l => {
      if (tour) return tourReveal();
      focus(l);
    },
    onClickRoom: room => goRoom(room.id),
    onRoomChange: room => {
      renderHud(room, stats);
      highlightRoute(room ? room.id : null);
    },
  });
  loci = new LociLayer(scene.scene, palace, itemsByFile);
  scene.setLoci(loci);
  const stats = { rooms: palace.rooms.length, loci: loci.list.length, links: loci.links.length };
  $('statLine').textContent = `${stats.rooms} 间房 · ${stats.loci} 个位点`;

  /* ---------- 导航 ---------- */

  function select(l) {
    loci.select(l);
    if (!l) {
      closePanel();
      history.replaceState(null, '', location.pathname);
      return;
    }
    renderPanel(l, {
      loci, transcriptSlugs,
      onJump: file => focus(loci.byFile.get(file)),
      onNav: step => focus(loci.neighbor(l, step)),
      onClose: () => select(null),
    });
    history.replaceState(null, '', '#f=' + encodeURIComponent(l.filename));
  }

  function focus(l, { openPanel = true } = {}) {
    if (!l) return;
    const wide = innerWidth > 760;
    const { pos, look } = viewPoseFor(l, wide ? 2.8 : 3.2, wide && openPanel ? 0.7 : 0, !wide && openPanel ? 1.1 : 0);
    setModeUi('walk');
    scene.enterWalk(pos, look);
    if (openPanel) select(l);
    else loci.select(l);
  }

  function goRoom(roomId) {
    const room = palace.rooms.find(r => r.id === roomId);
    if (!room) return;
    if (COARSE) {
      const first = loci.firstInRoom(roomId);
      if (first) return focus(first);
    }
    setModeUi('walk');
    scene.enterRoom(room);
  }

  function setModeUi(mode) {
    document.body.dataset.mode = mode;
    $('btnMode').textContent = mode === 'map' ? '进入漫游' : '俯视地图';
  }

  $('btnMode').onclick = () => {
    if (scene.mode === 'map') {
      goRoom(scene.currentRoom?.id || palace.route[0]);
    } else {
      select(null);
      setModeUi('map');
      scene.enterMap();
    }
  };

  $('btnLinks').onclick = () => {
    const on = !loci.showAllLinks;
    loci.setShowAllLinks(on);
    $('btnLinks').classList.toggle('active', on);
  };

  renderRouteBar(palace, goRoom);
  setupSearch(loci, file => focus(loci.byFile.get(file)));
  bindPanelSwipe(step => loci.selected && focus(loci.neighbor(loci.selected, step)));

  window.addEventListener('keydown', e => {
    if (e.target instanceof Element && e.target.closest('input, textarea')) return;
    if (e.key === 'Escape') {
      if (tour) stopTour(); else select(null);
    }
    if (tour && e.code === 'Space') { e.preventDefault(); tourReveal(); }
    if (tour && e.key === ']') tourStep(1);
    if (tour && e.key === '[') tourStep(-1);
  });

  // 移动端方向键：按住即走
  document.querySelectorAll('#touchPad [data-key]').forEach(btn => {
    const code = btn.dataset.key;
    const on = e => { e.preventDefault(); scene.keys.add(code); };
    const off = () => scene.keys.delete(code);
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('pointerleave', off);
  });

  /* ---------- 沿路线回忆 ---------- */

  function tourList() {
    return loci.list;
  }

  function startTour() {
    select(null);
    const list = tourList();
    const startRoom = scene.currentRoom ? scene.currentRoom.id : palace.route[0];
    const startIdx = Math.max(0, list.findIndex(l => l.room.id === startRoom));
    tour = { list, index: startIdx, playing: true, timer: null };
    loci.setRecall(true);
    document.body.classList.add('touring');
    $('btnTour').classList.add('active');
    tourShow();
  }

  function stopTour() {
    if (!tour) return;
    clearTimeout(tour.timer);
    tour = null;
    loci.setRecall(false);
    loci.select(null);
    document.body.classList.remove('touring');
    $('btnTour').classList.remove('active');
    renderTourBar(null);
  }

  function tourState() {
    const l = tour.list[tour.index];
    return { l, index: tour.index, total: tour.list.length, revealed: loci.revealed.has(l.filename), playing: tour.playing };
  }

  function tourSchedule() {
    clearTimeout(tour.timer);
    if (!tour.playing) return;
    const revealed = loci.revealed.has(tour.list[tour.index].filename);
    tour.timer = setTimeout(() => {
      if (!tour) return;
      if (revealed) tourStep(1); else tourReveal();
    }, revealed ? TOUR_NEXT_MS : TOUR_REVEAL_MS);
  }

  function tourShow() {
    const l = tour.list[tour.index];
    focus(l, { openPanel: false });
    renderTourBar(tourState());
    tourSchedule();
  }

  function tourReveal() {
    if (!tour) return;
    loci.reveal(tour.list[tour.index]);
    renderTourBar(tourState());
    tourSchedule();
  }

  function tourStep(step) {
    if (!tour) return;
    tour.index = (tour.index + step + tour.list.length) % tour.list.length;
    tourShow();
  }

  $('btnTour').onclick = () => (tour ? stopTour() : startTour());
  $('tourBar').addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act || !tour) return;
    if (act === 'prev') tourStep(-1);
    if (act === 'next') tourStep(1);
    if (act === 'reveal') tourReveal();
    if (act === 'toggle') { tour.playing = !tour.playing; renderTourBar(tourState()); tourSchedule(); }
    if (act === 'detail') { const l = tour.list[tour.index]; stopTour(); focus(l); }
    if (act === 'exit') stopTour();
  });

  /* ---------- 首屏 ---------- */

  const topbar = document.querySelector('.topbar');
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--top', topbar.offsetHeight + 'px');
  }).observe(topbar);

  renderHud(null, stats);
  scene.start();
  $('loading').hidden = true;

  const deep = decodeURIComponent((location.hash.match(/^#f=(.+)$/) || [])[1] || '');
  const deepLocus = deep && loci.byFile.get(deep);
  const hall = palace.rooms.find(r => r.id === palace.route[0]);
  const start = scene.camera.position;
  start.set(scene.mapCenter.x, 80, scene.mapCenter.z + 60);
  scene.camera.lookAt(scene.mapCenter);
  if (deepLocus) {
    focus(deepLocus);
  } else if (COARSE) {
    setModeUi('map');
    scene.enterMap();
  } else {
    setModeUi('walk');
    scene.enterRoom(hall);
  }

  if (!localStorage.getItem('palaceHintSeen')) {
    $('hint').hidden = false;
    $('hintClose').onclick = () => {
      $('hint').hidden = true;
      localStorage.setItem('palaceHintSeen', '1');
    };
  }
}

boot().catch(err => {
  console.error(err);
  $('loading').innerHTML = `记忆宫殿加载失败，<a href="timeline.html">打开时间轴版</a>`;
});
