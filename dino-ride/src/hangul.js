// 한글공부: 하늘에 뜬 글자를 찾아 통과하면 낱말이 모이고, 다 모으면 그 친구가 나타난다
import * as THREE from 'three';
import { makeDino, lengthOf } from './beast.js';
import { ground, canopyAt, clamp, ss, CEIL } from './world.js';
import { sfx, say, cry, king } from './audio.js';
import { INFO } from './life.js';
import { ZONE, SPLASH, CHASE, SAFE, FIND, WHERE, THIS, LOOK as SEEK } from './lines.js';
const JA = ['기역', '쌍기역', '니은', '디귿', '쌍디귿', '리을', '미음', '비읍', '쌍비읍', '시옷', '쌍시옷', '이응', '지읒', '쌍지읒', '치읓', '키읔', '티읕', '피읖', '히읗'], JM = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const first = w => Math.floor((w.charCodeAt(0) - 0xac00) / 588), bat = w => (w.charCodeAt(w.length - 1) - 0xac00) % 28 > 0;
// [낱말, 공룡 이름 또는 그림]
const HARD = [['티라노', '티라노사우루스'], ['나무', '🌳'], ['스테고', '스테고사우루스'], ['바다', '🌊'], ['브라키오', '브라키오사우루스'], ['구름', '☁️'], ['트리케라', '트리케라톱스'], ['나비', '🦋'], ['안킬로', '안킬로사우루스'], ['하늘', '🌈'], ['랍토르', '벨로키랍토르'], ['포도', '🍇'], ['스피노', '스피노사우루스'], ['고래', '🐳'], ['모사', '모사사우루스'], ['토끼', '🐰'], ['디플로', '디플로도쿠스'], ['사과', '🍎'], ['갈리미', '갈리미무스'], ['우유', '🥛'], ['마이아', '마이아사우라'], ['기차', '🚂']];
const EASY = [['티라노', '티라노사우루스'], ['산', '⛰️'], ['물', '💧'], ['모사', '모사사우루스'], ['꽃', '🌷'], ['새', '🐤'], ['스테고', '스테고사우루스'], ['별', '⭐'], ['곰', '🐻'], ['스피노', '스피노사우루스'], ['차', '🚗'], ['나비', '🦋'], ['안킬로', '안킬로사우루스'], ['달', '🌙'], ['소', '🐮'], ['마이아', '마이아사우라'], ['귤', '🍊'], ['나무', '🌳']];
const POOL = [...new Set((HARD.map(w => w[0]).join('') + '가다마자차파하고구노도로모보수유주호').split(''))];
const starts = w => `${w}${bat(w) ? '은' : '는'} ${JA[first(w)]}${first(w) === 5 ? '로' : '으로'} 시작해요!`;
// 녹음할 문장 [느낌, 문장]
export function lines() { const o = new Map(), add = (k, t) => o.has(t) || o.set(t, k); for (const n in INFO) for (const t of INFO[n].say) add('소개', `${n}! ${t}`); for (const t of Object.values(ZONE)) add('감탄', t); for (const t of [...SPLASH, ...CHASE, ...SAFE]) add('신나게', t); for (const t of [FIND, WHERE, THIS, SEEK]) add('물음', t); for (const [w] of [...HARD, ...EASY]) add('낱말', `${w}!`); for (const [w] of HARD) add('소개', starts(w)); for (const c of new Set([...POOL, ...[...HARD, ...EASY].map(w => w[0]).join('')])) add('글자', c); return [...o].map(([t, k]) => [k, t]); }
const RIM = ['#ff8a3d', '#2fb6c9'], tex = {};
function plate(t, i, emo) { const k = t + i; if (tex[k]) return tex[k]; const c = document.createElement('canvas'); c.width = c.height = 320; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
  if (emo) { x.font = '230px "Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillText(t, 160, 176); } else { x.shadowColor = '#0a1f1488'; x.shadowBlur = 18; x.shadowOffsetY = 6; x.fillStyle = RIM[i]; x.beginPath(); x.arc(160, 156, 138, 0, 7); x.fill(); x.shadowColor = '#0000'; x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(160, 156, 118, 0, 7); x.fill(); x.fillStyle = '#26302a'; x.font = '168px Jua,"Apple SD Gothic Neo",sans-serif'; const m = x.measureText(t); x.fillText(t, 160, 156 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); }
  const q = new THREE.CanvasTexture(c); q.colorSpace = THREE.SRGBColorSpace; q.anisotropy = 4; return tex[k] = q; }
const sprite = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false, color: new THREE.Color(1.03, 1.03, 1.03) })); s.renderOrder = 12; s.visible = false; return s; };
const halo = () => { const s = new THREE.Mesh(new THREE.TorusGeometry(11.6, .32, 10, 48), new THREE.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: .85, fog: false, depthTest: false, depthWrite: false })); s.renderOrder = 11; s.visible = false; return s; };
export const study = { on: false, level: [1, 0] };
const S = [0, 1].map(i => ({ i, w: null, n: 0, at: 0, L: [], miss: 0, wait: 0, ask: 0, show: 0, order: [], g: new THREE.Group(), box: document.getElementById('word' + i) }));
let scene, burst, buzz, quake;
export function setup(sc, b, q, z) { scene = sc; burst = b; quake = q; buzz = z; for (const s of S) { for (let k = 0; k < 3; k++) { const e = sprite(); s.g.add(e); s.L.push({ e, t: '', p: new THREE.Vector3(), a: 0, on: 0, bye: 0 }); } s.ring = halo(); s.pic = sprite(); s.g.add(s.ring, s.pic); s.g.visible = false; scene.add(s.g); } }
export function begin() { for (const s of S) { s.order = []; s.w = null; s.show = 0; s.wait = 1.2; for (const l of s.L) l.on = 0; if (s.dino) { s.g.remove(s.dino); s.dino = null; } s.pic.visible = s.ring.visible = false; s.box.className = 'word'; } }
export function end() { study.on = false; for (const s of S) { s.g.visible = false; s.box.className = 'word'; } }
function next(s) { if (!s.order.length) s.order = [...(study.level[s.i] ? HARD : EASY)]; s.w = s.order.shift(); s.n = 0; s.miss = 0; s.box.innerHTML = [...s.w[0]].map(c => `<b>${c}</b>`).join(''); s.box.className = 'word on'; mark(s); }
function mark(s) { [...s.box.children].forEach((e, k) => e.className = k < s.n ? 'got' : k === s.n ? 'now' : ''); }
const others = (c, n) => { const o = []; while (o.length < n) { const q = POOL[Math.floor(Math.random() * POOL.length)]; if (q !== c && !o.includes(q)) o.push(q); } return o; };
function lay(s, r) { // 앞쪽에 글자를 띄운다
  const c = s.w[0][s.n], hard = study.level[s.i], n = hard ? 2 : 1, T = [c, ...others(c, n - 1)].sort(() => Math.random() - .5), D = hard ? 125 : 95, gap = 36;
  // 물속에서는 육지, 하늘에서는 절벽 위에 걸리지 않는 쪽을 고른다
  const want = r.p.y + 3 + Math.max(-14, Math.min(8, Math.sin(r.pitch) * 40)), spot = (k, d, t) => { const o = (k - (n - 1) / 2) * gap, X = -Math.sin(r.yaw + t), Z = -Math.cos(r.yaw + t), x = r.p.x + X * d - Z * o, z = r.p.z + Z * d + X * o, g = ground(x, z), lo = r.sub ? g + 11 : Math.max(0, g) + 15 + canopyAt(x, z), hi = r.sub ? -9 : CEIL - 8; return [x, clamp(want, Math.min(lo, hi), hi), z, Math.max(0, lo - (r.sub ? Math.min(hi, want + 14) : want + 14))]; };
  let best = null, low = 1e9; for (const t of [0, .35, -.35, .7, -.7, 1.1, -1.1]) for (const d of [D, D * .7]) { const P = [], q = [...Array(n).keys()].reduce((a, k) => { P.push(spot(k, d, t)); return a + P[k][3]; }, 0) + Math.abs(t) * 4 + (d < D ? 1 : 0); if (q < low) { low = q; best = P; } }
  s.L.forEach((l, k) => { l.on = k < n ? 1 : 0; l.bye = 0; if (!l.on) return; l.t = T[k]; l.a = 0; l.e.material.map = plate(l.t, s.i); l.e.material.needsUpdate = true; l.p.set(best[k][0], best[k][1], best[k][2]); });
  s.ask = 0;
}
export function step(dt, T, riders, vol) {
  for (const r of riders) { const s = S[r.i]; s.g.visible = false; if (!study.on || !r.on) { s.box.className = 'word'; continue; }
    if (s.show > 0) { party(s, r, dt, T); continue; } if (s.wait > 0) { s.wait -= dt; continue; } if (!s.w) next(s); const c = s.w[0][s.n];
    const goal = s.L.find(l => l.on && l.t === c); if (!goal) { lay(s, r); continue; }
    s.ask -= dt; if (s.ask <= 0) { s.ask = 8; if (say(study.level[s.i] ? (s.miss ? [c, WHERE] : [c, FIND, c]) : [c], 2) === false) s.ask = 1.2; }
    const fx = -Math.sin(r.yaw), fz = -Math.cos(r.yaw); const ahead = (goal.p.x - r.p.x) * fx + (goal.p.z - r.p.z) * fz, dist = goal.p.distanceTo(r.p); if (ahead < -10 || dist > 210) { s.miss++; lay(s, r); continue; }
    for (const l of s.L) { l.e.visible = l.on > 0 || l.bye > 0; if (l.bye > 0) { l.bye -= dt; l.e.scale.setScalar(21 * (1 + (1 - l.bye / .35) * .8)); l.e.material.opacity = Math.max(0, l.bye / .35); continue; } if (!l.on) continue; l.a = Math.min(1, l.a + dt * 2.5); l.e.material.opacity = l.a;
      { // 높이는 저절로 맞춰지고, 향하고 있는 글자가 마중 나온다
        const D0 = l.p.distanceTo(r.p), sd = (l.p.x - r.p.x) * -fz + (l.p.z - r.p.z) * fx, easy = !study.level[s.i], hy = Math.min(1, dt * (.8 + 3 * ss(110, 25, D0))); l.p.y += (r.p.y + 3 - l.p.y) * hy; const pull = easy ? Math.min(1, dt * (.9 + 3 * ss(95, 20, D0))) : Math.abs(sd) < 15 ? Math.min(1, dt * 2.2 * ss(80, 20, D0)) : 0; l.p.x += fz * sd * pull; l.p.z -= fx * sd * pull; const g = Math.max(r.sub ? -99 : 0, ground(l.p.x, l.p.z)) + 9; if (l.p.y < g) l.p.y = g; }
      l.e.position.copy(l.p); l.e.position.y += Math.sin(T * 1.8 + l.p.x) * .8; l.e.scale.setScalar(21 * (.6 + l.a * .4)); const fr = (l.p.x - r.p.x) * fx + (l.p.z - r.p.z) * fz, sd = Math.abs((l.p.x - r.p.x) * -fz + (l.p.z - r.p.z) * fx), near = !s.L.some(q => q !== l && q.on && Math.abs((q.p.x - r.p.x) * -fz + (q.p.z - r.p.z) * fx) < sd);
      if (near && fr < 11 && fr > -9 && sd < 22 && Math.abs(l.p.y - 3 - r.p.y) < 26 && l.a > .5) { l.on = 0; l.bye = .35; if (l.t === c) { hit(s, r, l, c); break; } else { say([THIS, l.t, c, SEEK], 3); sfx.puff(); s.ask = 5; s.miss++; } } }
    const hint = goal.on && (s.miss > 0 || !study.level[s.i]); s.ring.visible = !!hint; if (hint) { s.ring.position.copy(goal.e.position); s.ring.lookAt(r.p.x, r.p.y, r.p.z); s.ring.scale.setScalar(1 + Math.sin(T * 4) * .06); }
  }
}
function hit(s, r, l, c) {
  sfx.egg(); buzz(r.i); burst(l.p.x, l.p.y, l.p.z, 26, ['#ffe680', '#ffffff', RIM[s.i]], 9, 9, 4, r.vel, { glow: 2.2 }); for (const q of s.L) q.on = 0; s.n++; s.miss = 0; mark(s); const w = s.w[0];
  if (s.n < w.length) { say([c], 3); s.wait = .9; return; }
  s.show = 6.4; s.ring.visible = false; s.box.className = 'word on full'; const f = first(w), dino = INFO[s.w[1]]; setTimeout(sfx.fanfare, 350);
  say(study.level[s.i] ? [c, `${w}!`, starts(w)] : [c, `${w}!`], 3);
  if (dino) { s.dino = makeDino(s.w[1]); const L = lengthOf(s.w[1]); s.dk = Math.min(20 / L, 26 / L); s.dino.rotation.order = 'YXZ'; s.g.add(s.dino); s.king = s.w[1] === '티라노사우루스'; if (s.king) s.show = 9; s.cried = 0; } else { s.pic.material.map = plate(s.w[1], 0, 1); s.pic.material.needsUpdate = true; }
  if (study.level[s.i]) { const e = document.createElement('i'); e.textContent = JM[f]; s.box.prepend(e); }
}
const V = new THREE.Vector3(), O = { ph: 0, k: .5, roar: 0 };
function party(s, r, dt, T) { // 모은 친구가 앞에 나타나 인사한다
  s.show -= dt; const u = Math.min(1, ((s.dino && s.king ? 9 : 6.4) - s.show) * 1.8) * Math.min(1, s.show * 2), t = (s.dino && s.king ? 9 : 6.4) - s.show; for (const l of s.L) { if (l.bye > 0) { l.bye -= dt; l.e.material.opacity = Math.max(0, l.bye / .35); } l.e.visible = l.bye > 0; }
  V.set(0, s.dino ? -2.5 : 3, -34).applyEuler(new THREE.Euler(r.pitch * .92 - .1, r.yaw, 0, 'YXZ')).add(r.p); V.y += 4;
  if (s.dino && !s.cried && t > (s.king ? 3.2 : 2.6)) { s.cried = 1; const I = INFO[s.w[1]]; if (s.king) { king(1); setTimeout(() => quake(.8), 1050); } else cry(I.cry, .8, I.pit); }
  if (s.dino) { s.dino.position.copy(V); s.dino.scale.setScalar(Math.max(.01, s.dk * u)); s.dino.rotation.y = r.yaw + 1.9 + Math.sin(t * .9) * .5; O.ph += dt * 5; O.roar = s.king ? ss(4.1, 4.5, t) * ss(7.6, 6.8, t) : t > 2.4 && t < 4 ? Math.sin((t - 2.4) / 1.6 * Math.PI) : 0; s.dino.userData.anim(T, O); } else { s.pic.visible = true; s.pic.material.opacity = u; s.pic.position.copy(V); s.pic.position.y += Math.sin(t * 3) * .8; s.pic.scale.setScalar(16 * (.4 + .6 * u)); }
  if (Math.random() < dt * 9) burst(V.x + (Math.random() - .5) * 26, V.y + Math.random() * 12, V.z + (Math.random() - .5) * 8, 3, ['#ffe680', '#ffffff', '#ff9ac0'], 3, 4, 3, r.vel, { glow: 2.2 });
  if (s.show <= 0) { if (s.dino) { s.g.remove(s.dino); s.dino = null; } s.pic.visible = false; s.w = null; s.wait = 1; s.box.className = 'word'; }
}
export function warm(r) { const s = S[0]; s.g.visible = !!r; if (r) { s.L.forEach((l, k) => { l.e.visible = true; l.e.material.map = plate('가', 0); l.e.position.set(k * 9, 50, 260); l.e.scale.setScalar(9); }); s.ring.visible = s.pic.visible = true; s.ring.position.set(0, 50, 260); s.pic.position.set(0, 50, 260); s.pic.material.map = plate('⭐', 0, 1); } else { s.ring.visible = s.pic.visible = false; } }
export const view = r => { for (const s of S) s.g.visible = study.on && s.i === r.i && !!s.w; };
export const peek = S;
