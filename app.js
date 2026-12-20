(() => {
'use strict';

const GAME_VERSION = '6';
console.log('Mahjong Solitaire', GAME_VERSION);
document.getElementById('versionBadge').textContent = GAME_VERSION;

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
    pool:['🌸','🦋','🍡','🎐','🐇','🍙','🎏','🪷','🫖','🦊','🍫','🎀','🐈','🧁','🍑','🪭'] },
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

/* Darken a hex color — used for the 3D extruded tile side */
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

/* ================= Level layouts =================
   Stepped pyramid: every layer is inset by half a tile and staggered,
   so upper tiles really sit ON TOP of lower ones and lock them. */
const MAX_LAYERS = 7;
function levelConfig(n) {
  // Boards keep growing for ~20 levels, then stay at the maximum size
  // while levels (and fresh random arrangements) continue forever.
  const w = Math.min(6 + Math.floor((n - 1) / 2), 15);   // tiles wide (base layer)
  const h = Math.min(4 + Math.floor(n / 4), 9);          // tiles tall
  const layers = Math.min(1 + Math.floor(n / 2), MAX_LAYERS, w, h);
  return { w, h, layers };
}

function buildPositions(n) {
  const { w, h, layers } = levelConfig(n);
  const pos = [];
  for (let k = 0; k < layers; k++) {
    const cols = w - k, rows = h - k;
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        // half-tile inset per layer -> staircase pyramid with real overlap
        pos.push({ x: 2 * i + k, y: 2 * j + k, z: k });
  }
  // Tiles merge in pairs, so the board must hold an even number of tiles.
  // Trim extras from the top layers/edges.
  while (pos.length % 2) {
    pos.sort((a, b) => b.z - a.z || b.y - a.y || b.x - a.x);
    pos.pop();
  }
  return pos;
}

/* ================= Tile rules =================
   A tile is FREE when:
     - no tile from a higher layer overlaps it at all (even partially —
       the half-tile stagger means any overlap counts), AND
     - it is not wedged between neighbours on both sides of its layer. */
function isFree(t, list) {
  let left = false, right = false;
  for (const o of list) {
    if (o === t) continue;
    const dx = o.x - t.x, dy = o.y - t.y;
    if (Math.abs(dy) < 2) {
      if (o.z > t.z && Math.abs(dx) < 2) return false;   // something stacked on top
      if (o.z === t.z) {
        if (dx === -1 || dx === -2) left = true;
        if (dx === 1 || dx === 2) right = true;
      }
    }
  }
  return !(left && right);
}

const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Build a removal order: repeatedly take 2 currently-free tiles.
   Playing the tiles back in this exact order is always a winning line,
   which makes every generated board solvable. Free-tile state is tracked
   incrementally (instead of rescanning the whole board each step), so even
   500+ tile boards generate in milliseconds. Deep pyramids occasionally
   paint themselves into a corner, so we retry with fresh randomness. */
function removalOrder(tiles) {
  const n = tiles.length;
  const aboveCnt = new Array(n).fill(0);   // alive tiles stacked on top of i
  const leftCnt = new Array(n).fill(0);    // alive same-layer neighbours left of i
  const rightCnt = new Array(n).fill(0);   // ... and right of i
  const below = [];    // below[i]   = tiles i covers (freeing i uncovers them)
  const toRight = [];  // toRight[i] = tiles that have i as their left neighbour
  const toLeft = [];   // toLeft[i]  = tiles that have i as their right neighbour
  for (let i = 0; i < n; i++) { below.push([]); toRight.push([]); toLeft.push([]); }
  for (let i = 0; i < n; i++) {
    const t = tiles[i];
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const o = tiles[j];
      const dx = o.x - t.x, dy = o.y - t.y;
      if (dy <= -2 || dy >= 2) continue;
      if (o.z > t.z) {
        if (dx > -2 && dx < 2) { aboveCnt[i]++; below[j].push(i); }
      } else if (o.z === t.z) {
        if (dx === -1 || dx === -2) { leftCnt[i]++; toRight[j].push(i); }
        else if (dx === 1 || dx === 2) { rightCnt[i]++; toLeft[j].push(i); }
      }
    }
  }
  const freeFn = i => aboveCnt[i] === 0 && (leftCnt[i] === 0 || rightCnt[i] === 0);
  const alive = new Array(n).fill(true);
  const isFreeArr = new Array(n).fill(false);
  const free = [];
  for (let i = 0; i < n; i++) if (freeFn(i)) { isFreeArr[i] = true; free.push(i); }
  let aliveCount = n;
  const order = [];
  while (aliveCount >= 2) {
    if (free.length < 2) return null;                    // failed -> caller retries
    const ai = Math.floor(Math.random() * free.length);
    const a = free[ai];
    let bi = Math.floor(Math.random() * (free.length - 1));
    if (bi >= ai) bi++;
    const b = free[bi];
    order.push([tiles[a], tiles[b]]);
    for (const x of [a, b]) {
      alive[x] = false;
      aliveCount--;
      free.splice(free.indexOf(x), 1);
      for (let k = 0; k < below[x].length; k++) {
        const i = below[x][k];
        if (!alive[i]) continue;
        aboveCnt[i]--;
        if (!isFreeArr[i] && freeFn(i)) { isFreeArr[i] = true; free.push(i); }
      }
      for (let k = 0; k < toRight[x].length; k++) {
        const i = toRight[x][k];
        if (!alive[i]) continue;
        leftCnt[i]--;
        if (!isFreeArr[i] && freeFn(i)) { isFreeArr[i] = true; free.push(i); }
      }
      for (let k = 0; k < toLeft[x].length; k++) {
        const i = toLeft[x][k];
        if (!alive[i]) continue;
        rightCnt[i]--;
        if (!isFreeArr[i] && freeFn(i)) { isFreeArr[i] = true; free.push(i); }
      }
    }
  }
  return order;
}

function assignSolvable(tiles) {
  const pool = shuffleArr(themeFor(level).pool.slice());
  const order = removalOrder(tiles);
  if (order) {
    const uniq = Math.max(4, Math.min(pool.length, 4 + Math.ceil(level * 1.2), order.length));
    const chosen = shuffleArr(pool.slice()).slice(0, uniq);
    order.forEach(([a, b], i) => {
      const s = chosen[i % chosen.length];
      a.sym = b.sym = s;
    });
    return;
  }
  // Extremely rare fallback (shouldn't happen with retries in practice):
  // just pair tiles arbitrarily — the shuffle button is the safety net.
  const shuffled = shuffleArr(tiles.slice());
  for (let i = 0; i + 1 < shuffled.length; i += 2) {
    shuffled[i].sym = shuffled[i + 1].sym = pool[i % pool.length];
  }
}

function dealSolvable(tiles) {
  for (let attempt = 0; attempt < 30; attempt++) {
    tiles.forEach(t => { t.sym = null; });
    if (removalOrder(tiles)) { assignSolvable(tiles); return; }
  }
  assignSolvable(tiles);
}

/* ================= State & persistence ================= */
const SAVE_KEY = 'mahjong-pro-v2';
const store = {
  load() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch { return {}; } },
  save(d) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch {} }
};

let saved = store.load();
let level = Math.max(1, saved.level || 1);
let unlocked = Math.max(level, saved.unlocked || 1);
let soundOn = saved.sound !== false;
let tiles = [];           // {id,x,y,z,sym,alive,buffered,el}
let buffer = [];          // tapped tiles waiting in the tray (max 5)
let undoStack = [];
let theme = null;

const TRAY_MAX = 5;

/* ================= DOM ================= */
const $ = id => document.getElementById(id);
const boardEl = $('board'), wrapEl = $('boardWrap'), trayEl = $('tray');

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
const sMatch  = () => { beep(660, 0.08, 'sine', 0.15); beep(880, 0.10, 'sine', 0.13, 0.06); beep(1100, 0.12, 'sine', 0.11, 0.12); };
const sBad    = () => beep(160, 0.12, 'square', 0.06);
const sWin    = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.18, 'sine', 0.14, i * 0.12));
const sLose   = () => [392, 311, 233, 155].forEach((f, i) => beep(f, 0.22, 'sine', 0.13, i * 0.15));

/* ================= Apply theme to the page ================= */
function applyTheme(lvl) {
  theme = themeFor(lvl);
  const r = document.documentElement.style;
  r.setProperty('--bg', theme.bg);
  r.setProperty('--tile', theme.tile);
  r.setProperty('--tileEdge', theme.tileEdge);
  r.setProperty('--tileSide', shade(theme.tileEdge, 0.55));
  r.setProperty('--accent', theme.accent);
  r.setProperty('--panel', theme.panel);
  document.body.style.background = theme.bg;
}

/* ================= Build / render a level ================= */
function newGame(lvl, restore) {
  level = lvl;
  applyTheme(lvl);
  undoStack = [];
  buffer = [];
  boardEl.innerHTML = '';
  tiles = [];

  if (restore && restore.level === lvl && Array.isArray(restore.tiles)) {
    tiles = restore.tiles.map((t, i) => ({
      id: i, x: t.x, y: t.y, z: t.z, sym: t.sym,
      alive: t.alive, buffered: !!t.b
    }));
    undoStack = restore.undo || [];
    buffer = (restore.buffer || []).map(id => tiles[id]).filter(t => t && t.alive && t.buffered);
  } else {
    tiles = buildPositions(lvl).map((p, i) => ({ id: i, ...p, sym: null, alive: true, buffered: false }));
    dealSolvable(tiles);
  }

  tiles.forEach(t => {
    const el = document.createElement('div');
    el.className = 'tile dealt';
    el.style.setProperty('--x', t.x);
    el.style.setProperty('--y', t.y);
    el.style.setProperty('--z', t.z);
    el.style.zIndex = t.z * 10000 + t.y * 100 + t.x;
    el.style.animationDelay = (Math.random() * 0.25) + 's';
    if (!t.alive || t.buffered) el.style.display = 'none';
    t.el = el;
    el.addEventListener('click', () => onTap(t));
    boardEl.appendChild(el);
    if (t.sym) el.textContent = t.sym;
  });

  $('levelLabel').textContent = 'Level ' + lvl + ' · ' + theme.name;
  renderTray();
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
  const wU = maxX + 2.0;                        // board width in half-units (tile = 1.9u wide)
  const hU = maxY + 2.3 + maxZ * 0.5;           // + room for the 3D depth offset
  const availW = wrapEl.clientWidth - 4;
  const availH = wrapEl.clientHeight - 4;
  const u = Math.max(6, Math.min(availW / wU, availH / hU));
  document.documentElement.style.setProperty('--u', u + 'px');
  document.documentElement.style.setProperty('--d', (u * 0.32) + 'px');  // deeper = more 3D
  boardEl.style.width = (wU * u) + 'px';
  boardEl.style.height = (hU * u) + 'px';
}
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => setTimeout(fit, 120));

/* ================= Buffer tray ================= */
function bufferedCount(sym) { return buffer.reduce((n, t) => n + (t.sym === sym ? 1 : 0), 0); }

function renderTray(merging) {
  trayEl.innerHTML = '';
  for (let i = 0; i < TRAY_MAX; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    const t = buffer[i];
    if (t) {
      slot.textContent = t.sym;
      slot.classList.add('filled');
    }
    trayEl.appendChild(slot);
  }
  // transient extra slot showing the tile that is merging away
  if (merging) {
    const slot = document.createElement('div');
    slot.className = 'slot filled merging';
    slot.textContent = merging.sym;
    trayEl.appendChild(slot);
  }
}

function flashTray() {
  trayEl.classList.remove('deny');
  void trayEl.offsetWidth;
  trayEl.classList.add('deny');
}

/* ================= Game flow ================= */
const boardTiles = () => tiles.filter(t => t.alive && !t.buffered);

// A tap is allowed when the tray has room, or when it completes a merge
function canTap(t) { return buffer.length < TRAY_MAX || bufferedCount(t.sym) >= 1; }

function onTap(t) {
  if (!t.alive || t.buffered) return;
  const board = boardTiles();
  if (!isFree(t, board)) {           // locked by stones stacked on top / wedged in
    sBad();
    t.el.classList.remove('shake');
    void t.el.offsetWidth;
    t.el.classList.add('shake');
    return;
  }
  if (!canTap(t)) {                  // tray is full and this wouldn't merge
    sBad();
    flashTray();
    t.el.classList.remove('shake');
    void t.el.offsetWidth;
    t.el.classList.add('shake');
    return;
  }
  document.querySelectorAll('.tile.hint').forEach(e => e.classList.remove('hint'));

  t.el.style.display = 'none';
  const mate = buffer.find(x => x.sym === t.sym);

  if (mate) {
    // Merge! The tapped tile and its buffered twin leave the game together.
    // ALL state changes happen synchronously here (only the animation is
    // delayed) so a fast second tap can never consume the same buffered
    // tile twice and orphan a stone.
    undoStack.push({ type: 'merge', mateId: mate.id, tapId: t.id });
    mate.alive = false;
    mate.buffered = false;
    t.alive = false;
    buffer = buffer.filter(x => x !== mate);
    sMatch();
    renderTray(mate);                // show the merge animation in the tray
    setTimeout(() => { renderTray(); refresh(); }, 300);
  } else {
    // Straight into the buffer
    t.buffered = true;
    buffer.push(t);
    undoStack.push({ type: 'add', id: t.id });
    sSelect();
    renderTray();
    refresh();
  }
}

function undo() {
  if (!undoStack.length) { sBad(); return; }
  const a = undoStack.pop();
  if (a.type === 'add') {
    const t = tiles[a.id];
    if (!t || !t.alive || !t.buffered) return;
    t.buffered = false;
    t.el.style.display = '';
    buffer = buffer.filter(x => x !== t);
  } else if (a.type === 'merge') {
    // Un-merge: twin goes back to the tray, tapped tile back to the board
    const mate = tiles[a.mateId], tapT = tiles[a.tapId];
    mate.alive = true;
    mate.buffered = true;
    buffer.push(mate);
    tapT.alive = true;
    tapT.buffered = false;
    tapT.el.style.display = '';
  }
  sSelect();
  renderTray();
  refresh();
}

function hint() {
  const board = boardTiles();
  const free = board.filter(t => isFree(t, board) && canTap(t));
  // 1) a free tile that matches something already in the tray
  const inTray = free.find(t => bufferedCount(t.sym) >= 1);
  if (inTray) { pulse([inTray]); return; }
  // 2) two free tiles with the same symbol
  const bySym = new Map();
  for (const t of free) {
    if (bySym.has(t.sym)) { pulse([bySym.get(t.sym), t]); return; }
    bySym.set(t.sym, t);
  }
  sBad();
  show('stuckOverlay');
}

function pulse(list) {
  sSelect();
  list.forEach(t => {
    t.el.classList.remove('hint');
    void t.el.offsetWidth;
    t.el.classList.add('hint');
    setTimeout(() => t.el.classList.remove('hint'), 2200);
  });
}

function reshuffle() {
  const alive = tiles.filter(t => t.alive);
  if (alive.length < 2) return;
  // Return any buffered tiles to the board so the tray starts empty,
  // then re-assign symbols over the remaining tiles -> solvable again
  for (const t of buffer) {
    t.buffered = false;
    t.el.style.display = '';
  }
  buffer = [];
  dealSolvable(alive);
  for (const t of alive) t.el.textContent = t.sym;
  undoStack = [];
  sMatch();
  renderTray();
  refresh();
  hide('stuckOverlay');
}

function anyMove() {
  const board = boardTiles();
  return board.some(t => isFree(t, board) && canTap(t));
}

function refresh() {
  // No visual distinction between free and locked stones — too easy!
  $('tilesLeft').textContent = tiles.filter(t => t.alive).length;

  if (tiles.every(t => !t.alive)) {
    won();
  } else if (buffer.length >= TRAY_MAX) {
    gameOver();
  } else if (!anyMove()) {
    setTimeout(() => {
      if (tiles.some(t => t.alive) && buffer.length < TRAY_MAX && !anyMove()) show('stuckOverlay');
    }, 400);
  }
  save();
}

function gameOver() {
  sLose();
  hide('stuckOverlay');
  setTimeout(() => show('gameOverOverlay'), 350);
}

function won() {
  sWin();
  unlocked = Math.max(unlocked, level + 1);
  $('winTitle').textContent = '🎉 Level ' + level + ' complete!';
  $('winSub').textContent = theme.name + ' cleared. "' + themeFor(level + 1).name + '" awaits!';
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
    tiles: tiles.map(t => ({ x: t.x, y: t.y, z: t.z, sym: t.sym, alive: t.alive, b: !!t.buffered })),
    buffer: buffer.map(t => t.id),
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
  $('btnResume').style.display = tiles.some(t => t.alive) ? '' : 'none';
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
$('btnGoUndo').addEventListener('click', () => { hide('gameOverOverlay'); undo(); });
$('btnGoShuffle').addEventListener('click', () => { hide('gameOverOverlay'); reshuffle(); });
$('btnGoRestart').addEventListener('click', () => { hide('gameOverOverlay'); newGame(level); });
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
document.getElementById('versionBadge').textContent = GAME_VERSION;
newGame(level, saved.game);
})();
