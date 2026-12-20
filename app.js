(() => {
'use strict';

/* ================= Themes (each level looks different) ================= */
const THEMES = [
  { name:'Jade Garden',
    bg:'linear-gradient(160deg,#0b3d2e,#14663f 60%,#1d8a55)',
    tile:'linear-gradient(145deg,#fffdf5,#efe6cc)', tileEdge:'#c9b98a',
    accent:'#ffd54a', panel:'rgba(10,45,32,0.94)',
    pool:['🐼','🎋','🐸','🍃','🪷','🐢','🎍','🍵','🏮','🐟','🌙','⛩️','🦜','🥭','🌸','🧧'] },
  { name:'Sunset Dunes',
    bg:'linear-gradient(160deg,#3d1335,#8a2d4e 55%,#e8703a)',
    tile:'linear-gradient(145deg,#fff7ec,#f5d9b8)', tileEdge:'#cf9b6a',
    accent:'#ffb347', panel:'rgba(55,20,40,0.94)',
    pool:['🌵','🦂','🌞','🦎','🏜️','🐪','🌴','🦩','🧡','🍊','🥥','🌺','⛺','🪸','🦀','🌅'] },
  { name:'Deep Ocean',
    bg:'linear-gradient(160deg,#04173d,#0a3a6e 55%,#1273a8)',
    tile:'linear-gradient(145deg,#f4fbff,#d7ecf7)', tileEdge:'#8fb8d4',
    accent:'#5ad1ff', panel:'rgba(6,25,60,0.94)',
    pool:['🐬','🐙','🦈','🐠','🐡','🦀','🐳','🪼','⭐','🌊','🐚','🧜','🦑','🐋','⚓','🫧'] },
  { name:'Sakura',
    bg:'linear-gradient(160deg,#4a1e33,#93405f 55%,#d97b96)',
    tile:'linear-gradient(145deg,#fffafd,#fbe3ec)', tileEdge:'#d9a3b8',
    accent:'#ff8fb3', panel:'rgba(60,22,42,0.94)',
    pool:['🌸','🦋','🍡','🎐','🐇','🍙','🎏','🌸','🫖','🦊','🍫','🎀','🐈','🧁','🍑','🪭'] },
  { name:'Midnight Neon',
    bg:'linear-gradient(160deg,#0a0a1a,#1c1440 55%,#3d1e6d)',
    tile:'linear-gradient(145deg,#2e2b45,#1d1a33)', tileEdge:'#6c5ce7',
    accent:'#7efbe0', panel:'rgba(15,12,40,0.94)',
    pool:['🚀','🛸','🌌','🪐','⭐','🔮','🎧','🕹️','💾','📱','🤖','👾','🎮','⚡','🌠','🧬'] },
  { name:'Golden Temple',
    bg:'linear-gradient(160deg,#2b1a05,#6e4a12 55%,#b8860b)',
    tile:'linear-gradient(145deg,#fff3d0,#f0d48a)', tileEdge:'#b8933f',
    accent:'#ffe066', panel:'rgba(40,26,6,0.94)',
    pool:['🏛️','🐉','🔔','🪙','👑','🐅','🏮','🧧','🐘','🦚','🍜','🥮','🎴','🀄','🪷','⚜️'] },
  { name:'Arctic Frost',
    bg:'linear-gradient(160deg,#0e2a3d,#2a6080 55%,#7ab5cf)',
    tile:'linear-gradient(145deg,#ffffff,#e3f2fb)', tileEdge:'#9dc3d8',
    accent:'#9be8ff', panel:'rgba(10,35,52,0.94)',
    pool:['❄️','⛄','🐧','🧊','🦭','🏔️','🌨️','🦌','🧣','☃️','🐺','🎿','🛷','🧤','💠','🌬️'] },
  { name:'Tropical Fruit',
    bg:'linear-gradient(160deg,#123d0f,#2e7d32 55%,#8bc34a)',
    tile:'linear-gradient(145deg,#fffef2,#f2f0d8)', tileEdge:'#b5b583',
    accent:'#ffee58', panel:'rgba(18,50,15,0.94)',
    pool:['🍉','🍍','🥭','🍌','🍓','🍇','🍒','🥝','🍑','🍐','🍋','🫐','🥕','🌽','🍅','🥑'] },
  { name:'Lava Rock',
    bg:'linear-gradient(160deg,#1a0505,#5f1010 55%,#b33005)',
    tile:'linear-gradient(145deg,#3a2f2f,#241c1c)', tileEdge:'#8d4a3a',
    accent:'#ff7043', panel:'rgba(30,8,8,0.94)',
    pool:['🌋','🔥','🦖','🐲','🦂','🌶️','🍕','🥩','🍿','🌰','🍄','🦀','🪨','💥','🧨','🥁'] },
  { name:'Lavender Fields',
    bg:'linear-gradient(160deg,#241a3d,#4a3a75 55%,#8f7ec7)',
    tile:'linear-gradient(145deg,#fbf8ff,#e8e0f7)', tileEdge:'#b3a5d9',
    accent:'#d4b3ff', panel:'rgba(32,22,58,0.94)',
    pool:['💜','🪻','🦄','🍇','🫧','🧿','🔮','🦋','🌂','🍠','🎨','🧶','🕊️','🫐','🌾','🍮'] },
];

const themeFor = lvl => THEMES[(lvl - 1) % THEMES.length];

/* ================= Level layouts ================= */
function levelConfig(n) {
  const w = Math.min(6 + Math.floor((n - 1) / 2), 12);      // tiles wide (base layer)
  const h = Math.min(4 + Math.floor(n / 4), 7);             // tiles tall
  let layers = Math.min(1 + Math.floor(n / 2), 5);          // stacked layers
  layers = Math.min(layers, Math.ceil(h / 2));
  return { w, h, layers };
}

function buildPositions(n) {
  const { w, h, layers } = levelConfig(n);
  const pos = [];
  for (let k = 0; k < layers; k++) {
    const cols = w - 2 * k, rows = h - 2 * k;
    if (cols < 1 || rows < 1) break;
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        // inset by k tiles, plus a half-tile stagger so stacks look natural
        pos.push({ x: 2 * i + 2 * k + k, y: 2 * j + 2 * k + k, z: k });
  }
  // Guarantee an even number of tiles
  while (pos.length % 2) {
    pos.sort((a, b) => b.z - a.z || b.y - a.y || b.x - a.x);
    pos.pop();
  }
  return pos;
}

/* ================= Tile rules ================= */
// A tile is free when nothing sits on top of it AND either its left or right side is open.
function isFree(t, list) {
  let left = false, right = false;
  for (const o of list) {
    if (o === t) continue;
    const dx = o.x - t.x, dy = o.y - t.y;
    if (Math.abs(dy) < 2) {
      if (o.z > t.z && Math.abs(dx) < 2) return false;            // covered above
      if (o.z === t.z) {
        if (dx === -1 || dx === -2) left = true;
        if (dx === 1 || dx === 2) right = true;
      }
    }
  }
  return !(left && right);
}

function findPair(alive) {
  const free = alive.filter(t => isFree(t, alive));
  const bySym = new Map();
  for (const t of free) {
    if (bySym.has(t.sym)) return [bySym.get(t.sym), t];
    bySym.set(t.sym, t);
  }
  return null;
}

const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Assign symbols so the puzzle is guaranteed solvable:
   repeatedly pick two currently-free tiles, give them a matching pair, remove them. */
function assignSolvable(tiles) {
  const rem = tiles.slice();
  const order = [];
  while (rem.length >= 2) {
    const free = rem.filter(t => isFree(t, rem));
    if (free.length < 2) break; // fallback below
    const a = free[Math.floor(Math.random() * free.length)];
    let b;
    do { b = free[Math.floor(Math.random() * free.length)]; } while (b === a);
    order.push([a, b]);
    rem.splice(rem.indexOf(a), 1);
    rem.splice(rem.indexOf(b), 1);
  }
  const pairSyms = [];
  const pool = shuffleArr(themeFor(level).pool.slice());
  const uniq = Math.max(4, Math.min(pool.length, 4 + Math.ceil(level * 1.2), order.length));
  const chosen = shuffleArr(pool.slice()).slice(0, uniq);
  for (let i = 0; i < order.length; i++) pairSyms.push(chosen[i % chosen.length]);
  order.forEach(([a, b], i) => { a.sym = b.sym = pairSyms[i]; });
  // Any leftovers (shouldn't normally happen) get matched together
  for (let i = 0; i + 1 < rem.length; i += 2) {
    const s = chosen[i % chosen.length];
    rem[i].sym = rem[i + 1].sym = s;
  }
}

/* ================= State & persistence ================= */
const SAVE_KEY = 'mahjong-pro-v1';
const store = {
  load() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch { return {}; } },
  save(d) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch {} }
};

let saved = store.load();
let level = Math.max(1, saved.level || 1);
let unlocked = Math.max(level, saved.unlocked || 1);
let soundOn = saved.sound !== false;
let tiles = [];          // {id,x,y,z,sym,alive,el}
let sel = null;          // selected tile
let undoStack = [];
let theme = null;

/* ================= DOM ================= */
const $ = id => document.getElementById(id);
const boardEl = $('board'), wrapEl = $('boardWrap');

/* ================= Sound ================= */
let actx = null;
function beep(freq, dur = 0.09, type = 'sine', gain = 0.15, when = 0) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const t = actx.currentTime + when;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  } catch {}
}
const sSelect = () => beep(520, 0.06, 'triangle', 0.12);
const sMatch  = () => { beep(660, 0.08, 'sine', 0.15); beep(880, 0.10, 'sine', 0.13, 0.06); };
const sBad    = () => beep(160, 0.12, 'square', 0.06);
const sWin    = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, 'sine', 0.14, i * 0.12));

/* ================= Apply theme to the page ================= */
function applyTheme(lvl) {
  theme = themeFor(lvl);
  const r = document.documentElement.style;
  r.setProperty('--bg', theme.bg);
  r.setProperty('--tile', theme.tile);
  r.setProperty('--tileEdge', theme.tileEdge);
  r.setProperty('--accent', theme.accent);
  r.setProperty('--panel', theme.panel);
  document.body.style.background = theme.bg;
}

/* ================= Build / render a level ================= */
function newGame(lvl, restore) {
  level = lvl;
  theme = themeFor(lvl);
  applyTheme(lvl);
  sel = null;
  undoStack = [];
  boardEl.innerHTML = '';
  tiles = [];

  if (restore && restore.level === lvl && Array.isArray(restore.tiles)) {
    tiles = restore.tiles.map((t, i) => ({ id: i, x: t.x, y: t.y, z: t.z, sym: t.sym, alive: t.alive }));
    undoStack = restore.undo || [];
  } else {
    tiles = buildPositions(lvl).map((p, i) => ({ id: i, ...p, sym: null, alive: true }));
    assignSolvable(tiles);
  }

  const maxZ = Math.max(0, ...tiles.map(t => t.z));
  tiles.forEach(t => {
    const el = document.createElement('div');
    el.className = 'tile dealt';
    el.style.setProperty('--x', t.x);
    el.style.setProperty('--y', t.y);
    el.style.setProperty('--z', t.z);
    el.style.zIndex = t.z * 10000 + t.y * 100 + t.x;
    el.style.animationDelay = (Math.random() * 0.25) + 's';
    if (!t.alive) el.style.display = 'none';
    t.el = el;
    el.addEventListener('click', () => onTap(t));
    boardEl.appendChild(el);
    if (t.sym) el.textContent = t.sym;
  });

  $('levelLabel').textContent = `Level ${lvl} · ${theme.name}`;
  fit();
  refresh();
  save();
}

/* ================= Responsive sizing ================= */
function fit() {
  if (!tiles.length) return;
  const maxX = Math.max(...tiles.map(t => t.x));
  const maxY = Math.max(...tiles.map(t => t.y));
  const maxZ = Math.max(0, ...tiles.map(t => t.z));
  const wU = maxX + 2.0;                 // board width in half-units (tile = 1.9u wide)
  const hU = maxY + 2.3 + maxZ * 0.35;   // + extra for 3D depth offset
  const availW = wrapEl.clientWidth - 4;
  const availH = wrapEl.clientHeight - 4;
  const u = Math.max(6, Math.min(availW / wU, availH / hU));
  document.documentElement.style.setProperty('--u', u + 'px');
  document.documentElement.style.setProperty('--d', (u * 0.22) + 'px');
  boardEl.style.width = (wU * u) + 'px';
  boardEl.style.height = (hU * u) + 'px';
}
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => setTimeout(fit, 120));

/* ================= Game flow ================= */
function aliveTiles() { return tiles.filter(t => t.alive); }

function onTap(t) {
  if (!t.alive) return;
  const alive = aliveTiles();
  if (!isFree(t, alive)) {
    sBad();
    t.el.classList.remove('shake');
    void t.el.offsetWidth;
    t.el.classList.add('shake');
    return;
  }
  document.querySelectorAll('.tile.hint').forEach(e => e.classList.remove('hint'));

  if (sel === t) { t.el.classList.remove('selected'); sel = null; sSelect(); return; }

  if (sel && sel.sym === t.sym) {
    const a = sel;
    a.el.classList.remove('selected');
    sel = null;
    removePair(a, t);
  } else {
    if (sel) sel.el.classList.remove('selected');
    sel = t;
    t.el.classList.add('selected');
    sSelect();
  }
}

function removePair(a, b) {
  a.alive = b.alive = false;
  undoStack.push([a.id, b.id]);
  sMatch();
  a.el.classList.add('removing');
  b.el.classList.add('removing');
  setTimeout(() => { a.el.style.display = 'none'; b.el.style.display = 'none'; }, 260);
  refresh();
}

function undo() {
  if (!undoStack.length) { sBad(); return; }
  const [ia, ib] = undoStack.pop();
  for (const id of [ia, ib]) {
    const t = tiles[id];
    t.alive = true;
    t.el.style.display = '';
    t.el.classList.remove('removing');
  }
  if (sel) { sel.el.classList.remove('selected'); sel = null; }
  sSelect();
  refresh();
}

function hint() {
  const pair = findPair(aliveTiles());
  if (!pair) { sBad(); show('stuckOverlay'); return; }
  sSelect();
  pair.forEach(t => {
    t.el.classList.remove('hint');
    void t.el.offsetWidth;
    t.el.classList.add('hint');
    setTimeout(() => t.el.classList.remove('hint'), 2200);
  });
}

function reshuffle() {
  const alive = aliveTiles();
  if (alive.length < 2) return;
  // Re-assign symbols on the remaining tiles so it stays solvable
  const rem = alive.slice();
  const order = [];
  while (rem.length >= 2) {
    const free = rem.filter(t => isFree(t, rem));
    if (free.length < 2) break;
    const a = free[Math.floor(Math.random() * free.length)];
    let b;
    do { b = free[Math.floor(Math.random() * free.length)]; } while (b === a);
    order.push([a, b]);
    rem.splice(rem.indexOf(a), 1);
    rem.splice(rem.indexOf(b), 1);
  }
  const pool = shuffleArr(theme.pool.slice());
  for (let i = 0; i < order.length; i++) {
    const s = pool[i % pool.length];
    order[i][0].sym = order[i][1].sym = s;
    order[i][0].el.textContent = s;
    order[i][1].el.textContent = s;
  }
  for (const t of rem) { t.sym = pool[0]; t.el.textContent = pool[0]; }
  if (sel) { sel.el.classList.remove('selected'); sel = null; }
  undoStack = [];
  sMatch();
  refresh();
  hide('stuckOverlay');
}

function refresh() {
  const alive = aliveTiles();
  for (const t of alive) t.el.classList.toggle('blocked', !isFree(t, alive));
  $('tilesLeft').textContent = alive.length;
  if (sel && !sel.alive) sel = null;

  if (alive.length === 0) {
    won();
  } else if (!findPair(alive)) {
    setTimeout(() => { if (aliveTiles().length && !findPair(aliveTiles())) show('stuckOverlay'); }, 350);
  }
  save();
}

function won() {
  sWin();
  unlocked = Math.max(unlocked, level + 1);
  const isLastThemed = level >= 99; // endless, so never truly last
  $('winTitle').textContent = `🎉 Level ${level} complete!`;
  $('winSub').textContent = `${theme.name} cleared. "${themeFor(level + 1).name}" awaits!`;
  saved.game = null;
  persist();
  setTimeout(() => show('winOverlay'), 450);
}

/* ================= Persistence ================= */
function persist() {
  saved = { level, unlocked, sound: soundOn, game: saved.game };
  store.save(saved);
}
function save() {
  saved.level = level;
  saved.unlocked = unlocked;
  saved.sound = soundOn;
  saved.game = {
    level,
    tiles: tiles.map(t => ({ x: t.x, y: t.y, z: t.z, sym: t.sym, alive: t.alive })),
    undo: undoStack
  };
  store.save(saved);
}

/* ================= Overlays ================= */
const show = id => $(id).classList.remove('hidden');
const hide = id => $(id).classList.add('hidden');

function renderLevelGrid() {
  const grid = $('levelGrid');
  grid.innerHTML = '';
  const count = Math.max(unlocked + 5, level + 5);
  for (let i = 1; i <= count; i++) {
    const b = document.createElement('button');
    b.className = 'lvlBtn';
    if (i > unlocked) { b.classList.add('locked'); b.textContent = '🔒'; b.disabled = true; }
    else {
      b.textContent = i;
      if (i === level) b.classList.add('current');
      else if (i < unlocked) b.classList.add('done');
      b.addEventListener('click', () => { hide('menuOverlay'); newGame(i); });
    }
    grid.appendChild(b);
  }
}

function openMenu() {
  renderLevelGrid();
  $('btnSound').textContent = 'Sound: ' + (soundOn ? 'On' : 'Off');
  $('btnResume').style.display = aliveTiles().length ? '' : 'none';
  show('menuOverlay');
}

/* ================= Wire up buttons ================= */
$('btnMenu').addEventListener('click', openMenu);
$('btnMenu2').addEventListener('click', () => { hide('winOverlay'); openMenu(); });
$('btnResume').addEventListener('click', () => hide('menuOverlay'));
$('btnRestart').addEventListener('click', () => { hide('menuOverlay'); newGame(level); });
$('btnHint').addEventListener('click', hint);
$('btnUndo').addEventListener('click', undo);
$('btnShuffle').addEventListener('click', reshuffle);
$('btnNext').addEventListener('click', () => { hide('winOverlay'); newGame(level + 1); });
$('btnReplay').addEventListener('click', () => { hide('winOverlay'); newGame(level); });
$('btnStuckShuffle').addEventListener('click', reshuffle);
$('btnStuckRestart').addEventListener('click', () => { hide('stuckOverlay'); newGame(level); });
$('btnSound').addEventListener('click', () => {
  soundOn = !soundOn;
  $('btnSound').textContent = 'Sound: ' + (soundOn ? 'On' : 'Off');
  if (soundOn) sSelect();
  persist();
});

/* Kill long-press / gesture weirdness on iOS */
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());
document.addEventListener('gesturestart', e => e.preventDefault());

/* ================= Boot ================= */
newGame(level, saved.game);
})();
