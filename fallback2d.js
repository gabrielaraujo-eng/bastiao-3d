'use strict';
/* ---------- Bastião 2D: fallback jogável quando WebGL não está disponível ---------- */
const canvas2d = document.getElementById('game'), ctx2d = canvas2d.getContext('2d');
const TYPES2D = {
  arrow: { n: 'Arqueiro', cost: 50, range: 3.2, damage: 1, rate: .55, col: '#9bdc6c' },
  cannon: { n: 'Canhão', cost: 100, range: 2.8, damage: 3, rate: 1.3, col: '#c98a5a' },
  frost: { n: 'Gelo', cost: 75, range: 2.5, damage: 1, rate: .9, col: '#8fe3ff' },
  tesla: { n: 'Tesla', cost: 150, range: 2.7, damage: 2, rate: 1, col: '#d58bff' },
  sniper: { n: 'Sniper', cost: 175, range: 5.5, damage: 6, rate: 2, col: '#ff7b7b' },
  poison: { n: 'Veneno', cost: 90, range: 2.7, damage: 2, rate: 1, col: '#a3e635' },
  laser: { n: 'Laser', cost: 220, range: 3, damage: 4, rate: .2, col: '#ff5ec4' }
};
const PATH = Array.from({ length: 20 }, (_, x) => ({ x, y: 6 }));
const C = { cols: 20, rows: 12, cell: 32 };
let state = 'menu', gold = 200, lives = 20, wave = 0, score = 0, selected = 'arrow', speed = 1, muted = false;
let towers = [], enemies = [], selectedCell = { x: 3, y: 3 }, last = 0, spawnLeft = 0, spawnClock = 0, pausedAt = 0;
const $2 = s => document.querySelector(s);
const HI_MAX_2D = 1000000000, HI_KEY_2D = 'bastiao3d-hi-1p';
function readHighScore2d() {
  try {
    const raw = localStorage.getItem(HI_KEY_2D);
    if (raw === null) return 0;
    if (!/^\d+$/.test(raw)) throw new Error('recorde inválido');
    const value = Number(raw);
    if (!Number.isSafeInteger(value) || value < 0 || value > HI_MAX_2D) throw new Error('recorde fora do limite');
    return value;
  } catch (e) {
    try { localStorage.removeItem(HI_KEY_2D); } catch (ignored) {}
    return 0;
  }
}
function writeHighScore2d(value) {
  const scoreValue = Number.isFinite(value) ? Math.max(0, Math.min(HI_MAX_2D, Math.floor(value))) : 0;
  try { localStorage.setItem(HI_KEY_2D, String(scoreValue)); } catch (e) {}
  return scoreValue;
}
const pathKey = (x, y) => x + ',' + y;
const pathSet = new Set(PATH.map(p => pathKey(p.x, p.y)));
const sound = () => {};
function resize2d() { const w = Math.max(320, $2('#stage').clientWidth); canvas2d.width = w; canvas2d.height = Math.max(380, Math.min(innerHeight - 120, w * .62)); C.cell = Math.min(canvas2d.width / C.cols, canvas2d.height / C.rows); }
addEventListener('resize', resize2d); resize2d();
function show2dNotice() { $2('#help').innerHTML = '<b>Modo 2D simplificado:</b> WebGL/Three.js não está disponível. A jogabilidade de defesa continua ativa com visual 2D. <br>Toque no mapa para selecionar uma célula e confirme a ação nos controles touch.'; }
function buildShop2d() { $2('#shop').innerHTML = Object.entries(TYPES2D).map(([k, d], i) => `<button class="tw" data-t="${k}" style="--c:${d.col}"><i></i><b>${i + 1}. ${d.n}</b><span>${d.cost}</span><small>Modo 2D simplificado</small></button>`).join(''); }
function showMenu2d() { state = 'menu'; $2('#overlay').innerHTML = '<div class="card"><h2>Bastião 3D — modo 2D</h2><p>WebGL ou Three.js não pôde ser carregado. Este modo simplificado mantém construção, ondas e defesa disponíveis.</p><button class="go" data-a="start">Jogar</button><div class="hi">Recorde local: ' + readHighScore2d() + ' pontos</div></div>'; $2('#overlay').classList.add('on'); }
function reset2d() { gold = 200; lives = 20; wave = 0; score = 0; towers = []; enemies = []; selected = 'arrow'; spawnLeft = 0; state = 'play'; $2('#overlay').classList.remove('on'); }
function startWave2d() { if (state !== 'play' || spawnLeft > 0 || enemies.length) return; wave++; spawnLeft = 5 + wave * 2; spawnClock = 0; }
function towerAt(x, y) { return towers.find(t => t.x === x && t.y === y); }
function act2d(kind) {
  if (state !== 'play') return;
  const t = towerAt(selectedCell.x, selectedCell.y), d = TYPES2D[selected];
  if (kind === 'place') {
    if (t) { const cost = Math.round(TYPES2D[t.type].cost * (t.level === 1 ? .8 : 1.2)); if (t.level >= 3) return; if (gold < cost) return; gold -= cost; t.level++; return; }
    if (pathSet.has(pathKey(selectedCell.x, selectedCell.y)) || gold < d.cost) return;
    gold -= d.cost; towers.push({ x: selectedCell.x, y: selectedCell.y, type: selected, level: 1, cd: 0, mode: 0 });
  } else if (kind === 'sell' && t) { gold += Math.floor(TYPES2D[t.type].cost * t.level * .7); towers = towers.filter(x => x !== t); }
  else if (kind === 'tgt' && t) t.mode = (t.mode + 1) % 3;
  else if (kind === 'abil') { enemies.slice(0, 5).forEach(e => { e.hp = 0; }); }
  else if (kind === 'fix' && lives < 20 && gold >= 150) { gold -= 150; lives = Math.min(20, lives + 2); }
}
function spawn2d() { const hp = 3 + wave * .8; enemies.push({ x: -.4, y: 6, hp, max: hp, speed: .8 + wave * .025 }); spawnLeft--; }
function update2d(dt) {
  if (state !== 'play') return;
  if (spawnLeft > 0) { spawnClock -= dt; if (spawnClock <= 0) { spawn2d(); spawnClock = Math.max(.35, .9 - wave * .02); } }
  enemies.forEach(e => { e.x += e.speed * dt; });
  enemies.filter(e => e.x >= C.cols).forEach(e => { lives--; e.hp = 0; });
  towers.forEach(t => { t.cd -= dt; if (t.cd > 0) return; const d = TYPES2D[t.type], target = enemies.filter(e => e.hp > 0 && Math.hypot(e.x - t.x, e.y - t.y) <= d.range).sort((a, b) => b.x - a.x)[0]; if (target) { target.hp -= d.damage * t.level; t.cd = d.rate; if (target.hp <= 0) { gold += 5 + Math.floor(wave / 3); score += 10; } } });
  enemies = enemies.filter(e => e.hp > 0);
  if (!spawnLeft && !enemies.length && wave) { gold += 20 + wave * 3; if (wave >= 30) finish2d(true); }
  if (lives <= 0) finish2d(false);
}
function finish2d(win) { state = 'end'; const best = Math.max(readHighScore2d(), Math.max(0, Math.min(HI_MAX_2D, Math.floor(score)))); writeHighScore2d(best); $2('#overlay').innerHTML = `<div class="card"><h2>${win ? 'Vitória!' : 'A base caiu'}</h2><p>${win ? 'Você segurou as 30 ondas no modo 2D.' : 'A defesa terminou na onda ' + wave + '.'}</p><p>Pontos: <b>${score}</b> · Recorde: ${best}</p><button class="go" data-a="menu">Menu principal</button></div>`; $2('#overlay').classList.add('on'); }
let selectionKey2d = '';
function draw2d() {
  const s = C.cell; ctx2d.clearRect(0, 0, canvas2d.width, canvas2d.height); ctx2d.fillStyle = '#16322d'; ctx2d.fillRect(0, 0, C.cols * s, C.rows * s);
  for (let y = 0; y < C.rows; y++) for (let x = 0; x < C.cols; x++) { ctx2d.fillStyle = pathSet.has(pathKey(x, y)) ? '#a98e5e' : ((x + y) % 2 ? '#2c5a4a' : '#275244'); ctx2d.fillRect(x * s + 1, y * s + 1, s - 2, s - 2); }
  ctx2d.strokeStyle = '#fff'; ctx2d.lineWidth = 3; ctx2d.setLineDash([5, 3]); ctx2d.strokeRect(selectedCell.x * s + 2, selectedCell.y * s + 2, s - 4, s - 4); ctx2d.setLineDash([]);
  ctx2d.strokeStyle = '#f2b134'; ctx2d.lineWidth = 2; ctx2d.beginPath(); ctx2d.moveTo(selectedCell.x * s + 5, selectedCell.y * s + 5); ctx2d.lineTo((selectedCell.x + 1) * s - 5, (selectedCell.y + 1) * s - 5); ctx2d.moveTo((selectedCell.x + 1) * s - 5, selectedCell.y * s + 5); ctx2d.lineTo(selectedCell.x * s + 5, (selectedCell.y + 1) * s - 5); ctx2d.stroke();
  const selectedTower = towerAt(selectedCell.x, selectedCell.y), selectedDef = TYPES2D[selectedTower ? selectedTower.type : selected];
  const selectedOk = !!selectedTower || (!pathSet.has(pathKey(selectedCell.x, selectedCell.y)) && gold >= selectedDef.cost);
  const selectionKey = `${selectedCell.x},${selectedCell.y}:${selectedTower ? selectedTower.type + selectedTower.level : selected}:${selectedOk}`;
  const status = $2('#selection-status');
  if (status && selectionKey2d !== selectionKey) { selectionKey2d = selectionKey; status.classList.toggle('bad', !selectedOk); status.textContent = selectedTower ? `◆ Célula ${selectedCell.x + 1},${selectedCell.y + 1}: ${selectedDef.n} nível ${selectedTower.level}.` : selectedOk ? `✓ Célula ${selectedCell.x + 1},${selectedCell.y + 1} disponível para construir ${selectedDef.n}.` : `⚠ Célula ${selectedCell.x + 1},${selectedCell.y + 1} bloqueada ou sem ouro para ${selectedDef.n}.`; }
  towers.forEach(t => { const d = TYPES2D[t.type]; ctx2d.fillStyle = d.col; ctx2d.beginPath(); ctx2d.arc((t.x + .5) * s, (t.y + .5) * s, s * (.24 + t.level * .06), 0, 7); ctx2d.fill(); ctx2d.fillStyle = '#09201a'; ctx2d.font = `${Math.max(10, s * .28)}px sans-serif`; ctx2d.textAlign = 'center'; ctx2d.fillText(t.level, (t.x + .5) * s, (t.y + .6) * s); });
  enemies.forEach(e => { ctx2d.fillStyle = '#ef5b5b'; ctx2d.beginPath(); ctx2d.arc(e.x * s, (e.y + .5) * s, s * .25, 0, 7); ctx2d.fill(); ctx2d.fillStyle = '#1b1111'; ctx2d.fillRect(e.x * s - s * .25, e.y * s + s * .08, s * .5 * (e.hp / e.max), 3); });
  ctx2d.fillStyle = '#7fd28a'; ctx2d.fillRect(19 * s, 5.2 * s, .8 * s, 1.6 * s);
}
function updateHud2d() { $2('#hLives').textContent = lives; $2('#hWave').textContent = wave + '/30'; $2('#hEnemies').textContent = enemies.length + spawnLeft; $2('#hScore').textContent = score; $2('#hTimer').textContent = spawnLeft || enemies.length ? 'em curso' : 'pronto'; document.querySelectorAll('.tw').forEach(b => { b.classList.toggle('sel', b.dataset.t === selected); b.classList.toggle('no', gold < TYPES2D[b.dataset.t].cost); }); $2('#bPause').textContent = state === 'pause' ? 'Continuar (P)' : 'Pausar (P)'; $2('#bSpeed').textContent = 'Velocidade ' + speed + 'x'; }
canvas2d.addEventListener('pointerdown', e => { if (state !== 'play') return; const r = canvas2d.getBoundingClientRect(); selectedCell.x = Math.max(0, Math.min(19, Math.floor((e.clientX - r.left) / r.width * 20))); selectedCell.y = Math.max(0, Math.min(11, Math.floor((e.clientY - r.top) / r.height * 12))); });
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) selected = b.dataset.t; if (b.dataset.touchAction) act2d(b.dataset.touchAction); if (b.id === 'bWave') startWave2d(); if (b.id === 'bFix') act2d('fix'); if (b.id === 'bPause') { if (state === 'play') state = 'pause'; else if (state === 'pause') state = 'play'; } if (b.id === 'bSpeed') speed = speed % 3 + 1; if (b.id === 'bMute') { muted = !muted; b.textContent = 'Som: ' + (muted ? 'desligado' : 'ligado'); } if (b.dataset.a === 'start') reset2d(); if (b.dataset.a === 'menu') showMenu2d(); });
document.addEventListener('keydown', e => { if (e.key.toLowerCase() === 'p') { if (state === 'play') state = 'pause'; else if (state === 'pause') state = 'play'; } if (e.key === ' ') { e.preventDefault(); startWave2d(); } });
let last2d = performance.now(); function frame2d(now) { const dt = Math.min(.05, (now - last2d) / 1000) * speed; last2d = now; update2d(dt); draw2d(); updateHud2d(); requestAnimationFrame(frame2d); }
buildShop2d(); show2dNotice(); showMenu2d(); requestAnimationFrame(frame2d);
