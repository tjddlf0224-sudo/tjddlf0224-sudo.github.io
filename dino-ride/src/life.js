// 공룡 떼와 바닷속 친구들: 저마다 알려진 모습대로 움직인다
import * as THREE from 'three';
import { makeDino, bodyOf, lengthOf } from './beast.js';
import { mat } from './gfx.js';
import { FISH } from './forms.js';
import * as W from './world.js';
const { ground, clamp, lerp, ss } = W, R = (a = 0, b = 1) => a + Math.random() * (b - a);
// m 몸길이(날개는 편 길이), at 사는 곳, food 먹이, cry 울음, say 들려줄 말
export const INFO = {
  트리케라톱스: { m: 9, at: 'land', food: 'leaf', cry: 'trike', pit: 1, say: ['뿔이 하나, 둘, 셋! 풀을 먹어요.', '머리가 아주 크고 단단해요.'] },
  브라키오사우루스: { m: 22, at: 'land', food: 'leaf', cry: 'long', pit: 0.82, say: ['목이 길어서 높은 나뭇잎을 먹어요.', '기린보다 훨씬 커다래요.'] },
  디플로도쿠스: { m: 26, at: 'land', food: 'leaf', cry: 'long', pit: 1.12, say: ['꼬리가 채찍처럼 길어요.', '머리부터 꼬리까지 아주아주 길어요.'] },
  스테고사우루스: { m: 9, at: 'land', food: 'leaf', cry: 'trike', pit: 0.8, say: ['등에 넓적한 뼈판이 있어요.', '꼬리에 뾰족한 가시가 있어요.'] },
  파라사우롤로푸스: { m: 9.5, at: 'land', food: 'leaf', cry: 'horn', pit: 0.88, say: ['머리에 긴 볏이 있어요. 뿌우!', '친구들과 떼를 지어 다녀요.'] },
  마이아사우라: { m: 9, at: 'land', food: 'leaf', cry: 'horn', pit: 1.25, say: ['아기를 돌보는 엄마 공룡이에요.', '둥지에 알을 낳아요.'] },
  안킬로사우루스: { m: 7.5, at: 'land', food: 'leaf', cry: 'trike', pit: 1.22, say: ['꼬리 방망이를 휙휙 휘둘러요.', '몸이 갑옷처럼 단단해요.'] },
  티라노사우루스: { m: 12, at: 'land', food: 'meat', cry: 'rex', pit: 0.95, say: ['폭군 도마뱀이라는 뜻이에요. 공룡의 왕이에요!', '이빨이 커다래요. 무는 힘이 아주 세요!', '몸은 큰데 팔은 짧아요.'] },
  벨로키랍토르: { m: 2, x: 1.6, at: 'land', food: 'meat', cry: 'raptor', pit: 1, say: ['깃털이 난 작은 사냥꾼이에요.', '발에 갈고리 발톱이 있어요.'] },
  콤프소그나투스: { m: 1.1, x: 2, at: 'land', food: 'meat', cry: 'chirp', pit: 1.45, say: ['닭처럼 조그마한 공룡이에요.', '작지만 빨라요. 쪼르르!'] },
  갈리미무스: { m: 6, x: 1.1, at: 'land', food: 'leaf', cry: 'chirp', pit: 0.9, say: ['타조처럼 아주 빨리 달려요!', '이빨이 없고 부리가 있어요.'] },
  파키케팔로사우루스: { m: 4.5, x: 1.25, at: 'land', food: 'leaf', cry: 'trike', pit: 1.5, say: ['머리가 돌처럼 단단해요. 쿵!', '머리뼈가 아주 두꺼워요.'] },
  스피노사우루스: { m: 14, at: 'land', food: 'fish', cry: 'rex', pit: 1.25, say: ['등에 커다란 돛이 있어요.', '물가에서 물고기를 잡아먹어요.'] },
  프테라노돈: { m: 6.5, x: 1.5, at: 'sky', food: 'fish', cry: 'ptero', pit: 1.2, say: ['하늘을 나는 공룡의 친척이에요.', '날개를 펴고 훨훨 날아요.'] },
  케찰코아틀루스: { m: 10.5, x: 1.5, at: 'sky', food: 'meat', cry: 'ptero', pit: 0.8, say: ['날개가 비행기처럼 커다래요!', '하늘을 나는 동물 중에 가장 컸어요.'] },
  플레시오사우루스: { m: 3.5, x: 1.5, at: 'sea', food: 'fish', cry: 'sea', pit: 1.05, say: ['지느러미 네 개로 헤엄쳐요.', '공룡이랑 같은 때 바다에 살았어요.'] },
  엘라스모사우루스: { m: 11, at: 'sea', food: 'fish', cry: 'sea', pit: 0.82, say: ['바다에서 목이 가장 길어요.', '긴 목으로 물고기를 잡아요.'] },
  모사사우루스: { m: 14, at: 'sea', food: 'fish', cry: 'mosa', pit: 1, say: ['바다의 커다란 사냥꾼이에요!', '꼬리를 흔들며 빠르게 헤엄쳐요.'] },
  이크티오사우루스: { m: 2.5, x: 1.6, at: 'sea', food: 'fish', cry: 'sea', pit: 1.55, say: ['돌고래처럼 생겼어요. 눈이 아주 커요.', '물 밖으로 폴짝 뛰어올라요!'] },
  아르켈론: { m: 4.5, x: 1.3, at: 'sea', food: 'fish', cry: 'sea', pit: 0.62, say: ['자동차만큼 큰 바다거북이에요.', '넓은 지느러미로 천천히 헤엄쳐요.'] },
};
export const packs = [], dinos = []; let scene, T0 = 0;
export const hooks = { cry() {}, splash() {}, thud() {}, king() {}, dare: () => false, chase() {}, safe() {} };
const MU = 1.8, scaleOf = n => INFO[n].m * MU * (INFO[n].x || 1) / lengthOf(n);
// 무리 하나. mode: graze 풀 뜯기, run 달리기, hunt 사냥꾼, stalk 티라노, tall 높은 잎, butt 박치기, nest 둥지, wade 물가, swim, leap, fly
function pack(name, n, x, z, r, sp, mode, o = {}) {
  const P = { name, mode, x, z, r, sp, a: R(0, 6.28), dir: Math.random() < .5 ? 1 : -1, y: o.y, v: 1, t: R(3, 9), go: 1, fear: 0, said: -999, cry: R(2, 9), m: [], near: 1e9, ...o }, K = scaleOf(name), len = lengthOf(name) * K;
  for (let i = 0; i < n; i++) {
    const kid = i >= n - (o.kids || 0), k = K * (kid ? (o.kidK || .42) : R(.92, 1.06)), g = makeDino(name); g.scale.setScalar(k); g.visible = false; g.rotation.order = 'YXZ'; scene.add(g);
    const gap = Math.max(3, len * .62), row = Math.floor((i + 1) / 2), sd = i % 2 ? 1 : -1; let side = i ? sd * row * gap * .55 + R(-.15, .15) * gap : 0, back = row * gap * .85 + R(-.15, .15) * gap;
    if (mode === 'fly') { side = sd * row * len * .95; back = row * len * .8; } if (mode === 'tiny') { side = R(-6, 6); back = R(0, 16); } if (mode === 'swim') { back = row * gap * 2.1 + R(0, 3); side = sd * row * gap * .9; } if (mode === 'leap') back = row * gap * 1.15;
    const d = { P, i, kid, name, g, k, len: len * (kid ? .42 : 1), side: clamp(side, -r * .75, 60), back, ph: R(0, 6.28), v: 0, eat: 0, roar: 0, swing: 0, seed: R(0, 9), next: R(4, 12), top: new THREE.Vector3(), up: -1 }; P.m.push(d); dinos.push(d);
  }
  packs.push(P); return P;
}
const shore = a => { let r = 900; for (; r < 1250; r += 4) if (ground(Math.cos(a) * r, Math.sin(a) * r) < -.5) break; return [Math.cos(a) * r, Math.sin(a) * r]; };
const sea = (a, dep = -34) => { let r = 1050; for (; r < 1270; r += 6) if (ground(Math.cos(a) * r, Math.sin(a) * r) < dep) break; return [Math.cos(a) * r, Math.sin(a) * r]; };
const PLAN = []; // 나무를 심기 전에 자리부터 잡는다
export function claim() {
  const L = W.LAG, F = W.FLOW, V = W.VOLC, at = (name, n, x, z, r, sp, mode, o = {}) => { const h = W.home(x, z, r + (o.pad || 6), o); PLAN.push([name, n, h[0], h[1], r, sp, mode, o]); };
  at('갈리미무스', 9, 60, 170, 62, 23, 'run'); at('트리케라톱스', 6, -70, 130, 24, 2.6, 'graze', { kids: 2 }); at('콤프소그나투스', 9, 0, 235, 13, 9, 'tiny'); at('파라사우롤로푸스', 8, 150, 260, 34, 4, 'graze', { kids: 2 });
  at('브라키오사우루스', 4, 130, 40, 24, 2, 'tall', { kids: 1 }); at('스테고사우루스', 4, 70, -70, 18, 2.2, 'graze', { kids: 1 }); at('파키케팔로사우루스', 4, -120, 30, 12, 3, 'butt'); at('안킬로사우루스', 3, -160, 200, 16, 2, 'graze', { kids: 1 });
  at('디플로도쿠스', 4, -230, 300, 40, 2.6, 'graze', { kids: 1 }); at('마이아사우라', 9, 250, 180, 15, 0, 'nest', { pad: 16, kids: 5, kidK: .28 }); at('벨로키랍토르', 5, -300, 170, 34, 15, 'hunt'); at('티라노사우루스', 1, -420, 90, 30, 4.4, 'stalk'); at('티라노사우루스', 2, V[0] - 330, V[1] - 40, 32, 4.4, 'stalk', { kids: 1, kidK: .5 });
  at('파라사우롤로푸스', 6, F[0] - 40, F[1] + 40, 30, 4, 'graze', { kids: 1 }); at('갈리미무스', 7, F[0] + 90, F[1] - 60, 52, 22, 'run'); at('트리케라톱스', 4, F[0] - 110, F[1] - 100, 22, 2.6, 'graze', { kids: 1 }); at('디플로도쿠스', 3, 560, 640, 38, 2.6, 'graze'); at('스테고사우루스', 3, -330, 560, 18, 2.2, 'graze'); at('브라키오사우루스', 3, -120, 500, 24, 2, 'tall'); at('벨로키랍토르', 5, 420, 330, 30, 15, 'hunt'); at('안킬로사우루스', 2, 430, 470, 15, 2, 'graze'); at('파키케팔로사우루스', 4, 90, 420, 12, 3, 'butt'); at('콤프소그나투스', 9, 300, 760, 12, 9, 'tiny');
  at('트리케라톱스', 5, -900, 200, 24, 2.6, 'graze', { kids: 1 }); at('갈리미무스', 7, -760, -60, 50, 22, 'run'); at('티라노사우루스', 1, -820, 560, 28, 4.4, 'stalk'); at('파라사우롤로푸스', 6, 60, 800, 30, 4, 'graze'); at('마이아사우라', 7, -620, 760, 15, 0, 'nest', { pad: 16, kids: 4, kidK: .28 });
}
export function settle(s) {
  scene = s; for (const a of PLAN) pack(...a); const L = W.LAG;
  for (const a0 of [1.9, 2.9, .5]) { let a = a0, b = 1e9; for (let i = -12; i <= 12; i++) { const [x, z] = shore(a0 + i * .045); let h = 0; for (let k = 0; k < 12; k++) h = Math.max(h, ground(x + Math.cos(k * .524) * 34, z + Math.sin(k * .524) * 34)); if (h < b) { b = h; a = a0 + i * .045; } } const [x, z] = shore(a); pack('스피노사우루스', 1, x, z, 34, 4, 'wade'); } pack('스피노사우루스', 1, L[0] + 60, L[1] - 30, 60, 5, 'wade');
  pack('이크티오사우루스', 6, L[0], L[1], 78, 17, 'leap', { y: -11 }); pack('엘라스모사우루스', 2, L[0] - 10, L[1] + 10, 92, 7, 'swim', { y: -19, kids: 1, kidK: .5 }); pack('아르켈론', 3, L[0] + 20, L[1] - 20, 56, 4, 'swim', { y: -15, kids: 1 }); pack('플레시오사우루스', 3, L[0], L[1], 45, 8, 'swim', { y: -24 });
  [[1.62, '모사사우루스', 1, -26], [1.35, '아르켈론', 3, -14], [1.95, '엘라스모사우루스', 3, -20], [2.35, '이크티오사우루스', 7, 0], [2.7, '플레시오사우루스', 4, -14], [.95, '이크티오사우루스', 7, 0], [.45, '모사사우루스', 2, -26], [.1, '엘라스모사우루스', 2, -20], [3.25, '모사사우루스', 1, -26], [3.7, '아르켈론', 3, -14], [4.4, '플레시오사우루스', 4, -15], [5.1, '이크티오사우루스', 6, 0], [5.8, '모사사우루스', 1, -26]].forEach(([a, n, c, y]) => { const lp = n === '이크티오사우루스', [x, z] = sea(a, lp ? -24 : y - 10); pack(n, c, x, z, lp ? 60 : 55, { 모사사우루스: 10, 아르켈론: 4, 엘라스모사우루스: 7, 플레시오사우루스: 8, 이크티오사우루스: 18 }[n], lp ? 'leap' : 'swim', { y: lp ? -11 : y }); });
  const F = '프테라노돈', Q = '케찰코아틀루스', rv = i => W.RIVER[i];
  pack(F, 5, rv(112).x, rv(112).z, 40, 13, 'fly', { y: 62 }); pack(F, 7, -60, 60, 130, 16, 'fly', { y: 342 }); pack(F, 5, 0, 60, 165, 14, 'fly', { y: 82 }); pack(F, 5, L[0], L[1], 120, 14, 'fly', { y: 62 }); { const [x, z] = shore(1.7); pack(F, 6, x, z, 90, 14, 'fly', { y: 40 }); }
  pack(Q, 3, 150, 130, 210, 17, 'fly', { y: 128 }); pack(Q, 1, W.SNOW[0] + 120, W.SNOW[1] - 150, 170, 16, 'fly', { y: 190 }); pack(Q, 2, 330, -520, 120, 16, 'fly', { y: 165 });
  // 엄마 공룡 둥지
  for (const P of packs) if (P.mode === 'nest') for (let i = 0; i < 3; i++) { const g = W.makeNest(), a = i * 2.1 + .5, x = P.x + Math.cos(a) * 7, z = P.z + Math.sin(a) * 7; g.position.set(x, ground(x, z), z); g.visible = false; scene.add(g); (P.nests ||= []).push(g); }
  makeFish();
}
const TALL = {}; function tallOf(n, g) { if (TALL[n]) return TALL[n]; const q = g.children.find(m => m.isSkinnedMesh) || g, o = q.geometry; o.computeBoundingBox(); return TALL[n] = o.boundingBox.max.y; }
const O = { ph: 0, k: 0, eat: 0, roar: 0, swing: 0, dip: 0, look: 0 };
export function live(dt, T, riders) {
  T0 = T;
  for (const P of packs) {
    P.near = 1e9; P.who = null; for (const r of riders) if (r.on) { const d = Math.hypot(P.x - r.p.x, P.z - r.p.z, (P.y ?? 10) - r.p.y); if (d < P.near) { P.near = d; P.who = r; } } if (P.mode === 'stalk') chase(P, dt, riders); if (P.nests) for (const g of P.nests) g.visible = P.near < 260;
    P.t -= dt; P.fear = Math.max(0, P.fear - dt); if (P.t <= 0) { P.go = P.go ? 0 : 1; P.t = P.mode === 'run' ? (P.go ? R(16, 30) : R(3, 5)) : P.mode === 'hunt' ? (P.go ? R(6, 11) : R(2, 4)) : P.mode === 'tiny' ? (P.go ? R(1.5, 4) : R(1, 2.5)) : P.mode === 'tall' ? (P.go ? R(5, 8) : R(14, 20)) : P.mode === 'stalk' ? (P.go ? R(12, 18) : R(6.5, 8)) : P.go ? R(7, 12) : R(7, 12); if (!P.go && P.mode === 'stalk' && P.near < 330) { hooks.king(P); } }
    const roam = P.go || P.fear > 0 || /swim|leap|fly|wade/.test(P.mode) ? 1 : 0; P.v = lerp(P.v, roam * (P.fear > 0 && !/swim|leap|fly/.test(P.mode) ? 1.7 : 1), 1 - Math.exp(-dt * 2)); P.a += P.dir * P.sp * P.v / P.r * dt;
    if (P.near > 640) { for (const d of P.m) d.g.visible = false; continue; } for (const d of P.m) step(P, d, dt, T, riders);
  }
  schools(dt, T, riders);
}
// 티라노: 가까이 온 아이를 쫓아간다. 언제나 아이보다 조금 느리고 닿지는 않는다. 물, 비탈, 숲은 돌아간다
const CH = { near: 95, high: 75, time: 15, rate: .86, gap: 24 };
function open(x, z) { const g = ground(x, z); return g > 1.2 && W.canopyAt(x, z) < 2 && Math.abs(ground(x + 5, z) - ground(x - 5, z)) < 7 && Math.abs(ground(x, z + 5) - ground(x, z - 5)) < 7; }
function walk(h, tx, tz, v, dt) { const w = Math.atan2(tx - h.x, tz - h.z); let best = null; for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.6, -1.6]) { const a = w + o + (o ? (h.o || 0) * .01 : 0), s = Math.sin(a), c = Math.cos(a); if (open(h.x + s * 7, h.z + c * 7) && open(h.x + s * 15, h.z + c * 15)) { best = a; break; } } if (best === null) { h.v = lerp(h.v, 0, Math.min(1, dt * 4)); return false; } h.yaw += clamp(Math.atan2(Math.sin(best - h.yaw), Math.cos(best - h.yaw)), -dt * 2.6, dt * 2.6); h.v = lerp(h.v, v * Math.max(.25, Math.cos(best - h.yaw)), 1 - Math.exp(-dt * 2.5)); const nx = h.x + Math.sin(h.yaw) * h.v * dt, nz = h.z + Math.cos(h.yaw) * h.v * dt; if (open(nx, nz) || !open(h.x, h.z)) { h.x = nx; h.z = nz; } else h.v *= .8; return true; }
function chase(P, dt, riders) {
  const d = P.m[0], q = d.g.position; P.rest = (P.rest ?? 0) - dt;
  if (!P.hunt) { if (P.rest > 0 || P.near > 260 || !(q.x || q.z)) return; for (const r of riders) { if (!r.on || r.sub || r.idle > 12 || Math.hypot(q.x - r.p.x, q.z - r.p.z) > CH.near || r.p.y - q.y > CH.high || !hooks.dare(P)) continue; P.hunt = { r, x: q.x, z: q.z, yaw: (d.yaw ?? 0) + Math.PI, v: 0, t: 0, far: 0, stuck: 0 }; r.prey = P; hooks.chase(P, r, 0); break; } return; }
  const h = P.hunt, r = h.r; h.t += dt; const dx = r.p.x - h.x, dz = r.p.z - h.z, D = Math.hypot(dx, dz); P.near = Math.min(P.near, Math.hypot(D, r.p.y - q.y));
  if (!h.back) { const run = Math.hypot(r.vel.x, r.vel.z);
    if (h.t < 1.6) { h.v = 0; const w = Math.atan2(dx, dz); h.yaw += Math.atan2(Math.sin(w - h.yaw), Math.cos(w - h.yaw)) * Math.min(1, dt * 4); }
    else { const ok = walk(h, r.p.x, r.p.z, D < CH.gap ? 0 : Math.max(r.stop ? 7 : 0, Math.min(25, run * CH.rate)) * ss(CH.gap, CH.gap + 14, D), dt); h.stuck = ok ? 0 : h.stuck + dt; if (!h.said && h.t > 3.4) { h.said = 1; hooks.chase(P, r, 1); } if (D < 42 && d.roar <= 0 && Math.random() < dt * .8) d.roar = .9; }
    if (h.t > CH.time || D > 165 || h.stuck > 1.2 || r.sub || !r.on || r.p.y - q.y > CH.high + 30 || r.idle > 14 || !hooks.dare(P, 1)) { h.back = 1; h.t = 0; r.prey = null; P.rest = 22; hooks.safe(P, r, D); } return; }
  const a = P.a - P.dir * d.back / P.r, R0 = P.r + d.side, X = P.x + Math.cos(a) * R0, Z = P.z + Math.sin(a) * R0; walk(h, X, Z, 9, dt); if (Math.hypot(X - h.x, Z - h.z) < 4 || (h.t > 6 && P.near > 330) || h.t > 60 && !d.g.visible) P.hunt = null;
}
function step(P, d, dt, T, riders) {
  const g = d.g, p = g.position, M = P.mode, air = M === 'fly', wet = M === 'swim' || M === 'leap'; let x, z, y, yaw, sp = P.sp * P.v, pitch = 0, roll = 0, still = 0; const hip = g.userData.hip * d.k;
  if (M === 'butt') { const pair = d.i >> 1, s = d.i % 2 ? 1 : -1, A = pair * 1.7 + P.a * 0 + 1, cx = P.x + Math.cos(pair * 3.14) * 8, cz = P.z + Math.sin(pair * 3.14 + .6) * 8, c = (T * .16 + pair * .5) % 1; const L = d.len * .52, q = c < .35 ? lerp(9, 7, c / .35) : c < .5 ? lerp(7, 0, Math.pow((c - .35) / .15, 1.5)) : c < .56 ? 0 : lerp(0, 9, ss(.56, 1, c)); x = cx + Math.cos(A) * s * (L + q); z = cz + Math.sin(A) * s * (L + q); yaw = Math.atan2(Math.cos(A) * s, Math.sin(A) * s); sp = c < .35 ? .8 : c < .5 ? 13 : c < .56 ? 0 : 3; d.dip = lerp(d.dip || 0, c > .33 && c < .6 ? .5 : 0, 1 - Math.exp(-dt * 9)); if (s > 0 && d.c < .5 && c >= .5 && P.near < 150) hooks.thud(P, d); d.c = c; }
  else if (M === 'nest' && !d.kid) { const a = d.i * 1.57 + .8; x = P.x + Math.cos(a) * 15; z = P.z + Math.sin(a) * 15; yaw = Math.atan2(Math.cos(a), Math.sin(a)); sp = 0; still = 1; }
  else if (M === 'nest') { d.a = (d.a ?? d.seed) + dt * (.28 + d.seed * .02) * (P.go || P.fear > 0 ? 1 : .15); const r = 4 + (d.i % 3) * 3.2; x = P.x + Math.cos(d.a) * r; z = P.z + Math.sin(d.a) * r; yaw = -d.a + Math.PI; sp = r * .35; }
  else { const r = P.r + d.side + (M === 'tiny' ? Math.sin(T * 1.3 + d.seed * 5) * 2.4 : 0), a = P.a - P.dir * (d.back + (M === 'tiny' ? Math.sin(T * 1.7 + d.seed * 3) * 2 : 0)) / P.r; x = P.x + Math.cos(a) * r; z = P.z + Math.sin(a) * r; yaw = -a + (P.dir > 0 ? Math.PI : 0); }
  const h = !d.i && P.hunt; if (h) { x = h.x; z = h.z; yaw = h.yaw + Math.PI; sp = h.v; }
  const gy = ground(x, z);
  if (air) { y = P.y + Math.sin(T * .4 + P.a) * 6 + Math.sin(T * .7 + d.seed) * 1.6; roll = P.dir * .2; }
  else if (M === 'leap') { const w = T * 1.05 + d.back * .09 + d.seed * .1, s = Math.sin(w), dp = P.y - 2, top = 7 + d.seed * .35; y = s > 0 ? lerp(dp, top, s) : dp + s * 3; y = Math.max(y, gy + 4); pitch = Math.cos(w) * (s > 0 ? .75 : .2); const u = y > 0 ? 1 : 0; if (d.up >= 0 && u !== d.up && P.near < 260) hooks.splash(x, z, 1); d.up = u; }
  else if (M === 'swim') { y = Math.min(-3, Math.max(P.y + Math.sin(T * .3 + d.seed) * 3.5 + (d.i % 3) * 2.2, gy + 4 + d.len * .12)); pitch = Math.cos(T * .3 + d.seed) * .08; roll = P.dir * .12; }
  else { y = gy - .1; if (M === 'wade') { const f = -hip * .95; if (gy < f) { y = f; d.float = 1; } else d.float = 0; d.dip = lerp(d.dip || 0, Math.sin(T * .35 + d.seed) > .82 && gy < 1 ? .32 : 0, 1 - Math.exp(-dt * 3)); } const L = Math.max(2, d.len * .3), s = Math.sin(yaw), c = Math.cos(yaw); if (!d.float) pitch = clamp((ground(x - s * L, z - c * L) - ground(x + s * L, z + c * L)) / (2 * L), -.45, .45); }
  // 눈에 띄는 만큼만 그린다
  let ds = 1e9, seen = 0; const vis = clamp(150 + d.len * 9, 160, 520) * (air ? 1.35 : 1); for (const r of riders) if (r.on) { const dx = x - r.p.x, dy = y - r.p.y, dz = z - r.p.z, q = Math.hypot(dx, dy, dz); ds = Math.min(ds, q); if (q < vis && (q < d.len + 25 || (h && !h.back) || -dx * Math.sin(r.yaw) - dz * Math.cos(r.yaw) > q * .42 - d.len) && (!wet || y > -4 || r.p.y < 6)) seen = 1; }
  d.ds = ds; g.visible = !!seen; p.set(x, y, z); if (d.roar > 0) d.roar -= dt; if (d.swing > 0) d.swing -= dt; if (!seen) return;
  if (d.yaw === undefined) d.yaw = yaw; d.yaw += Math.atan2(Math.sin(yaw - d.yaw), Math.cos(yaw - d.yaw)) * Math.min(1, dt * 5 || 1); d.pi = lerp(d.pi ?? pitch, pitch, Math.min(1, dt * 6)); g.rotation.set(d.pi, d.yaw, roll);
  if (g.userData.lod) g.userData.lod(ds > 45 + d.len * 1.7); if (ds > 300 && !air && Math.random() < .5) return;
  if (air) { g.userData.anim(T + d.seed); d.top.set(x, y + 2.4 * d.k, z); return; }
  const roar = d.roar > 0 ? Math.sin(Math.min(1, d.roar) * Math.PI * .5) : 0;
  if (wet) { d.ph += dt * (g.userData.meta.turtle ? 1.6 : g.userData.meta.fish ? 7 : 2.2) * (1 + (P.fear > 0 ? .8 : 0)); O.ph = d.ph; O.roar = roar; g.userData.anim(T + d.seed, O); d.top.set(x, y + d.len * .13, z); return; }
  d.v = lerp(d.v, sp, 1 - Math.exp(-dt * 4)); d.ph += dt * 3.4 * d.v / Math.max(.6, hip) * (d.kid ? .8 : h && d.v > 10 ? .75 : 1); if (d.float) d.ph += dt * 2;
  if (P.mode === 'stalk' && !d.kid && d.v > 1) { const n = Math.floor(d.ph / Math.PI); if (n !== d.stp) { d.stp = n; hooks.thud(P, d, h && !h.back ? 1.25 : .55); } }
  const rest = d.v < .6 && M !== 'butt'; d.eat = lerp(d.eat, rest && roar === 0 && INFO[P.name].food !== 'meat' && M !== 'wade' ? .5 + .5 * Math.sin(T * .5 + d.seed * 2) : 0, 1 - Math.exp(-dt * 1.6));
  d.next -= dt; if (d.next < 0) { d.next = R(6, 14); if (/안킬로|디플로|스테고/.test(P.name)) d.swing = 2.4; }
  O.ph = d.ph; O.k = d.float ? .35 : clamp(d.v / 2.5, 0, 1) * (d.v > 10 ? 1.55 : 1); O.eat = d.eat; O.roar = roar; O.swing = d.swing > 0 ? Math.sin(Math.min(1, d.swing / 2.4) * Math.PI) : 0; O.dip = d.dip || 0; O.look = M === 'hunt' && !P.go ? Math.sin(T * 2 + d.seed) * .6 : 0;
  g.userData.anim(T + d.seed, O); O.swing = O.dip = O.look = O.eat = 0; d.top.set(x, y + (d.H ||= tallOf(P.name, g) * d.k) + 1.2, z);
}
// 내가 크아앙 하면 둘레 공룡이 놀라 달리거나 대답한다
export function scatter(K, far) { for (const P of packs) if (P !== K && Math.hypot(P.x - K.x, P.z - K.z) < far) P.fear = 6; }
export function shout(p) { let best = null; for (const P of packs) { if (P.near > 190) continue; P.fear = 3.5; for (const d of P.m) if (d.g.visible && !/run|tiny/.test(P.mode)) d.roar = R(.9, 1.6); if (!best || P.near < best.near) best = P; } return best; }

// ---------- 알록달록 물고기 떼
const kinds = {}, shoals = []; const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e3 = new THREE.Euler(0, 0, 0, 'YXZ'), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), CAP = 260;
function makeFish() {
  const mt = mat('FISH'); FISH.forEach(n => { const m = new THREE.InstancedMesh(bodyOf(n), mt, CAP); m.count = 0; m.frustumCulled = false; m.visible = false; scene.add(m); kinds[n] = m; });
  const L = W.LAG, put = (x, z, i) => { const g = ground(x, z); if (g > -9) return; const n = FISH[i % 5], am = n === '암모나이트'; shoals.push({ n, x, z, y: Math.max(g + 5, Math.min(-4, g * R(.35, .8))), r: R(7, 20), sp: am ? 1.6 : R(4, 7.5), a: R(0, 6.28), dir: Math.random() < .5 ? 1 : -1, f: Array.from({ length: am ? 7 : 24 }, () => [R(-4.5, 4.5), R(-3, 3), R(0, 15), am ? R(1, 2) : R(.8, 1.6), R(0, 6)]) }); };
  for (let i = 0; i < 24; i++) { const a = i * 2.39996, r = Math.sqrt((i + .5) / 24) * 140; put(L[0] + Math.cos(a) * r, L[1] + Math.sin(a) * r, i); } for (let i = 0; i < 190; i++) { const a = i * 2.39996, r = R(1060, 1330); put(Math.cos(a) * r, Math.sin(a) * r, i); } for (let i = 8; i < 250; i += 7) put(W.RIVER[i].x, W.RIVER[i].z, i);
}
function schools(dt, T, riders) {
  const on = riders.filter(r => r.on && r.p.y < 6); for (const n in kinds) { kinds[n].count = 0; }
  if (on.length) for (const s of shoals) {
    let d = 1e9; for (const r of on) d = Math.min(d, Math.hypot(s.x - r.p.x, s.z - r.p.z)); s.a += s.dir * s.sp / s.r * dt * (d < 16 ? 2.4 : 1); if (d > 190) continue; const m = kinds[s.n];
    for (const [ox, oy, b, k, ph] of s.f) { if (m.count >= CAP) break; const a = s.a - s.dir * b / s.r, r = s.r + ox + Math.sin(T * .9 + ph) * .8, x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r; m4.compose(v3.set(x, Math.min(-.8, s.y + oy + Math.sin(T * .7 + ph) * .7), z), q4.setFromEuler(e3.set(Math.cos(T * .7 + ph) * .1, -a + (s.dir > 0 ? Math.PI : 0), 0)), s3.setScalar(k)).toArray(m.instanceMatrix.array, m.count * 16); m.count++; }
  }
  for (const n in kinds) { const m = kinds[n]; m.visible = m.count > 0; if (m.count) m.instanceMatrix.needsUpdate = true; }
}
