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
export const hooks = { cry() {}, splash() {}, thud() {}, king() {}, leaf() {}, dare: () => false, chase() {}, safe() {} };
// 크아앙에 어떻게 구나: charge 달려와 덤빔, hold 제자리에서 버팀(꼬리 휘두르기, 새끼 지키기), 나머지는 도망
const BOLD = { 벨로키랍토르: 'charge', 트리케라톱스: 'charge', 스피노사우루스: 'charge', 케찰코아틀루스: 'charge', 모사사우루스: 'charge', 안킬로사우루스: 'hold', 스테고사우루스: 'hold', 마이아사우라: 'hold' };
const RUN = { 갈리미무스: 27, 콤프소그나투스: 19, 벨로키랍토르: 24, 트리케라톱스: 17, 스피노사우루스: 14, 파라사우롤로푸스: 17, 파키케팔로사우루스: 16, 브라키오사우루스: 6.5, 디플로도쿠스: 6.5, 스테고사우루스: 9, 안킬로사우루스: 8, 마이아사우라: 11, 모사사우루스: 27, 케찰코아틀루스: 34 };
export const FEED = []; // 브라키오사우루스가 뜯어 먹을 큰 나무
const TK = 22 * 1.8 / 14.7;
const MU = 1.8, scaleOf = n => INFO[n].m * MU * (INFO[n].x || 1) / lengthOf(n);
// 무리 하나. mode: graze 풀 뜯기, run 달리기, hunt 사냥꾼, stalk 티라노, tall 높은 잎, butt 박치기, nest 둥지, wade 물가, swim, leap, fly
function pack(name, n, x, z, r, sp, mode, o = {}) {
  const P = { name, mode, x, z, r, sp, a: R(0, 6.28), dir: Math.random() < .5 ? 1 : -1, y: o.y, v: 1, t: R(3, 9), go: 1, fear: 0, said: -999, cry: R(2, 9), m: [], near: 1e9, ...o }, K = scaleOf(name), len = lengthOf(name) * K;
  for (let i = 0; i < n; i++) {
    const kid = i >= n - (o.kids || 0), k = K * (kid ? (o.kidK || .42) : mode === 'tall' ? 1 : R(.92, 1.06)), g = makeDino(name); g.scale.setScalar(k); g.visible = false; g.rotation.order = 'YXZ'; scene.add(g);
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
  const L = W.LAG, F = W.FLOW, V = W.VOLC, at = (name, n, x, z, r, sp, mode, o = {}) => { const h = W.home(x, z, r + (o.pad || 6), o); if (mode === 'tall') { // 가운데를 비우고 둘레에 큰 나무 다섯 그루, 새끼 몫으로 작은 나무 한 그루
      const a0 = R(0, 6.28); o.feed = []; for (let i = 0; i < (o.kids ? 6 : 5); i++) { const kid = i === 5, K = TK * (kid ? .42 : 1), a = a0 + (kid ? 4.65 : i) * 1.16 + (kid ? .28 : 0), S = kid ? 27 : 26, c = Math.cos(a), q = Math.sin(a), sx = h[0] + c * S, sz = h[1] + q * S, D = S + 5.9 * K + (kid ? 1.6 : 3.6), tx = h[0] + c * D, tz = h[1] + q * D, k = clamp((ground(sx, sz) + 10.9 * K - ground(tx, tz)) / 12.6, kid ? .8 : 1.7, kid ? 1.3 : 2.9); o.feed.push({ a, S, sx, sz, tx, tz, k }); FEED.push([tx, tz, k]); } }
    PLAN.push([name, n, h[0], h[1], r, sp, mode, o]); };
  at('갈리미무스', 9, 60, 170, 62, 23, 'run'); at('트리케라톱스', 6, -70, 130, 24, 2.6, 'graze', { kids: 2 }); at('콤프소그나투스', 9, 0, 235, 13, 9, 'tiny'); at('파라사우롤로푸스', 8, 150, 260, 34, 4, 'graze', { kids: 2 });
  at('브라키오사우루스', 4, 130, 40, 24, 2.6, 'tall', { kids: 1, pad: 32 }); at('스테고사우루스', 4, 70, -70, 18, 2.2, 'graze', { kids: 1 }); at('파키케팔로사우루스', 4, -120, 30, 12, 3, 'butt'); at('안킬로사우루스', 3, -160, 200, 16, 2, 'graze', { kids: 1 });
  at('디플로도쿠스', 4, -230, 300, 40, 2.6, 'graze', { kids: 1 }); at('마이아사우라', 9, 250, 180, 15, 0, 'nest', { pad: 16, kids: 5, kidK: .28 }); at('벨로키랍토르', 5, -300, 170, 34, 15, 'hunt'); at('티라노사우루스', 1, -420, 90, 30, 4.4, 'stalk'); at('티라노사우루스', 2, V[0] - 330, V[1] - 40, 32, 4.4, 'stalk', { kids: 1, kidK: .5 });
  at('파라사우롤로푸스', 6, F[0] - 40, F[1] + 40, 30, 4, 'graze', { kids: 1 }); at('갈리미무스', 7, F[0] + 90, F[1] - 60, 52, 22, 'run'); at('트리케라톱스', 4, F[0] - 110, F[1] - 100, 22, 2.6, 'graze', { kids: 1 }); at('디플로도쿠스', 3, 560, 640, 38, 2.6, 'graze'); at('스테고사우루스', 3, -330, 560, 18, 2.2, 'graze'); at('브라키오사우루스', 3, -120, 500, 24, 2.6, 'tall', { pad: 32 }); at('벨로키랍토르', 5, 420, 330, 30, 15, 'hunt'); at('안킬로사우루스', 2, 430, 470, 15, 2, 'graze'); at('파키케팔로사우루스', 4, 90, 420, 12, 3, 'butt'); at('콤프소그나투스', 9, 300, 760, 12, 9, 'tiny');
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
    const roam = P.go || P.fear > 0 || /swim|leap|fly|wade/.test(P.mode) ? 1 : 0; if (!P.go && !P.was && P.name === '트리케라톱스') duel(P); P.was = !P.go; if (!P.go && P.name === '디플로도쿠스' && P.t > 6 && !P.rears) P.rears = 1; else if (P.go) P.rears = 0;
    P.v = lerp(P.v, roam * (P.fear > 0 && !/swim|fly/.test(P.mode) ? 1.7 : 1), 1 - Math.exp(-dt * 2)); P.a += P.dir * P.sp * P.v / P.r * dt;
    if (P.near > 640) { for (const d of P.m) d.g.visible = false; continue; } for (const d of P.m) step(P, d, dt, T, riders);
  }
  schools(dt, T, riders);
}
// 티라노: 가까이 온 아이를 쫓아간다. 언제나 아이보다 조금 느리고 닿지는 않는다. 물, 비탈, 숲은 돌아간다
const CH = { near: 95, high: 75, time: 15, rate: .86, gap: 24 };
function openLand(x, z) { const g = ground(x, z); return g > 1.2 && W.canopyAt(x, z) < 2 && Math.abs(ground(x + 5, z) - ground(x - 5, z)) < 7 && Math.abs(ground(x, z + 5) - ground(x, z - 5)) < 7; }
const loose = (x, z) => ground(x, z) > 1.2 && Math.abs(ground(x + 5, z) - ground(x - 5, z)) < 8 && Math.abs(ground(x, z + 5) - ground(x, z - 5)) < 8, shoal = (x, z) => ground(x, z) > -40 && Math.abs(ground(x + 5, z) - ground(x - 5, z)) < 9 && Math.abs(ground(x, z + 5) - ground(x, z - 5)) < 9;
function walk(h, tx, tz, v, dt, open = openLand) { const w = Math.atan2(tx - h.x, tz - h.z); let best = null; for (const o of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.6, -1.6]) { const a = w + o + (o ? (h.o || 0) * .01 : 0), s = Math.sin(a), c = Math.cos(a); if (open(h.x + s * 7, h.z + c * 7) && open(h.x + s * 15, h.z + c * 15)) { best = a; break; } } if (best === null) { h.v = lerp(h.v, 0, Math.min(1, dt * 4)); return false; } h.yaw += clamp(Math.atan2(Math.sin(best - h.yaw), Math.cos(best - h.yaw)), -dt * 2.6, dt * 2.6); h.v = lerp(h.v, v * Math.max(.25, Math.cos(best - h.yaw)), 1 - Math.exp(-dt * 2.5)); const nx = h.x + Math.sin(h.yaw) * h.v * dt, nz = h.z + Math.cos(h.yaw) * h.v * dt; if (open(nx, nz) || !open(h.x, h.z)) { h.x = nx; h.z = nz; } else h.v *= .8; return true; }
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
// ---------- 무리를 벗어나 혼자 움직이는 동안: flee 도망, charge 덤비기, hold 버티기, duel 뿔 겨루기, back 제자리로
const turn = (f, w, k) => { f.yaw += clamp(Math.atan2(Math.sin(w - f.yaw), Math.cos(w - f.yaw)), -k, k); };
function free(P, d, kind, o = {}) { const p = d.g.position; if (!(p.x || p.z)) return; const w = d.f; d.f = { kind, x: w ? w.x : p.x, z: w ? w.z : p.z, y: p.y, yaw: w ? w.yaw : (d.yaw ?? 0) + Math.PI, v: w ? w.v : d.v || 0, t: 0, c: 0, ox: 0, oz: 0, ...o }; }
function duel(P) { const [a, b] = P.m; if (P.near > 230 || P.fear > 0 || a.f || b.f || a.kid || b.kid) return; const p = a.g.position, q = b.g.position, L = Math.hypot(p.x - q.x, p.z - q.z); if (L > 60 || L < 1) return; const mx = lerp((p.x + q.x) / 2, P.x, .7), mz = lerp((p.z + q.z) / 2, P.z, .7), ux = (p.x - q.x) / L, uz = (p.z - q.z) / L; P.t = Math.max(P.t, 13); P.duel = 0; for (const [d, s] of [[a, 1], [b, -1]]) free(P, d, 'duel', { mx, mz, ux: ux * s, uz: uz * s, s }); }
function act(P, d, dt, T, sx, sz, slotYaw) {
  const f = d.f, r = f.r, ok = P.mode === 'wade' ? shoal : loose, top = (RUN[P.name] || 12) * (d.kid ? .8 : 1); f.t += dt; f.dip = 0; f.hop = 0; f.ox = f.oz = 0;
  if (f.kind === 'flee') { const w = Math.atan2(f.x - f.px, f.z - f.pz) + f.a; if (f.to) { const q = Math.hypot(f.to.x - f.x, f.to.z - f.z); walk(f, f.to.x, f.to.z, q < 5 ? 0 : top, dt, ok); } else walk(f, f.x + Math.sin(w) * 40, f.z + Math.cos(w) * 40, top, dt, ok); if (f.t > f.end) { f.kind = 'back'; f.t = 0; } }
  else if (f.kind === 'charge') {
    const gap = (P.name === '벨로키랍토르' ? 4 : 9) + d.len * .72 + clamp(r.p.y - ground(f.x, f.z), 0, 60) * (P.name === '벨로키랍토르' ? .9 : 1.25), fa = f.lk ?? Math.atan2(-Math.sin(r.yaw), -Math.cos(r.yaw)) + f.a, dx = r.p.x - f.x, dz = r.p.z - f.z, D = Math.hypot(dx, dz) || 1, w = Math.atan2(dx, dz), run = Math.hypot(r.vel.x, r.vel.z), a = Math.atan2(f.x - r.p.x, f.z - r.p.z), b = a + clamp(Math.atan2(Math.sin(fa - a), Math.cos(fa - a)), -.6, .6), X = r.p.x + Math.sin(b) * gap, Z = r.p.z + Math.cos(b) * gap, q = Math.hypot(X - f.x, Z - f.z);
    if (D > gap + 45) f.lk = undefined; else if (D < gap + 14) f.lk ??= b; if (f.t < .7) { f.v *= .9; turn(f, w, dt * 4); } else if (!(f.here && D < gap + 34) && (D > gap + 4 || q > (f.c > 0 ? 9 : 3))) { f.c = 0; f.here = 0; walk(f, X, Z, Math.min(top, Math.max(15, run * .86)) * Math.max(.3, ss(0, 9, q)), dt, ok) || (D < gap + 34 ? f.here = 1 : f.t += dt * 6); }
    else { f.v = lerp(f.v, 0, Math.min(1, dt * 5)); turn(f, w, dt * 3); f.c += dt; const c = (f.c / (P.name === '벨로키랍토르' ? 1.15 : 2) + d.seed) % 1, u = Math.sin(Math.min(1, c / .55) * Math.PI), s = Math.sin(f.yaw), k = Math.cos(f.yaw); f.ox = s * u * 3.4; f.oz = k * u * 3.4; if (P.name === '벨로키랍토르') f.hop = u * 2.6; else if (P.name === '트리케라톱스') f.dip = u * .2; if (c < (f.pc ?? 1)) { d.roar = .8; if (T - (P.yell ?? -9) > 1.7) { P.yell = T; hooks.cry(P, d); } } if (f.pc < .28 && c >= .28 && P.name !== '벨로키랍토르') hooks.thud(P, d, .8); f.pc = c; }
    if (f.t > 13 || D > 175 || !r.on || r.sub && P.mode !== 'wade' || r.idle > 14 || !hooks.dare(P, 1)) { f.kind = 'back'; f.t = 0; } }
  else if (f.kind === 'hold') { f.v = lerp(f.v, 0, Math.min(1, dt * 4)); turn(f, Math.atan2(r.p.x - f.x, r.p.z - f.z) + (P.mode === 'nest' ? 0 : Math.PI * .8), dt * 1.8); if (P.mode === 'nest') { if (d.roar <= 0 && Math.random() < dt * .9) d.roar = 1; } else if (d.swing <= 0) d.swing = 2.4; if (f.t > 6) { f.kind = 'back'; f.t = 0; } }
  else if (f.kind === 'duel') { const L = d.len * .53, X = f.mx + f.ux * L, Z = f.mz + f.uz * L, q = Math.hypot(X - f.x, Z - f.z), face = Math.atan2(-f.ux, -f.uz);
    if (!f.on) { if (q > 2) { walk(f, X, Z, Math.min(5, 1.5 + q), dt, ok); if (f.t > 9) { for (const e of P.m) if (e.f?.kind === 'duel') { e.f.kind = 'back'; e.f.t = 0; } return; } } else { f.v = 0; f.x = lerp(f.x, X, Math.min(1, dt * 3)); f.z = lerp(f.z, Z, Math.min(1, dt * 3)); turn(f, face, dt * 2.5); if (Math.cos(face - f.yaw) > .97) f.on = 1; } if (f.on && ++P.duel === 2) for (const e of P.m) if (e.f?.kind === 'duel') e.f.c = .001; }
    else if (f.c > 0) { f.c += dt; f.x = lerp(f.x, X, Math.min(1, dt * 3)); f.z = lerp(f.z, Z, Math.min(1, dt * 3)); const c = f.c / 1.7 % 1, u = c < .3 ? ss(0, .3, c) * -1 : c < .42 ? lerp(-1, .12, (c - .3) / .12) : .12 * (1 - ss(.7, 1, c)), push = Math.sin(f.c * 1.5) * 1.3 * f.s; f.ox = -f.ux * (u * 2.1) + Math.abs(f.ux) * 0 + f.ux * f.s * push * (c > .42 ? 1 : .6); f.oz = -f.uz * (u * 2.1) + f.uz * f.s * push * (c > .42 ? 1 : .6); f.dip = .1 + .1 * ss(.25, .4, c); f.v = Math.abs(Math.cos(f.c * 1.5)) * 1.6; if (f.s > 0 && f.pc < .42 && c >= .42) hooks.thud(P, d, .7); f.pc = c; if (f.c > 9) { f.kind = 'back'; f.t = 0; } } }
  else { const q = Math.hypot(sx - f.x, sz - f.z), v = Math.min(Math.max(6, P.sp * P.v + 6), P.sp * P.v + .8 + q * .8); if (!walk(f, sx, sz, v, dt, ok)) { f.x += (sx - f.x) / (q || 1) * v * dt; f.z += (sz - f.z) / (q || 1) * v * dt; turn(f, Math.atan2(sx - f.x, sz - f.z), dt * 3); f.v = v; } if (q < .9 || f.t > 40 || !d.g.visible && f.t > 3) d.f = null; }
}
// 하늘과 바다: 가까이 와서 겁을 주거나 멀리 달아난다
function act3(P, d, dt, sx, sy, sz) {
  const f = d.f, air = P.mode === 'fly', r = f.r, top = RUN[P.name] || (air ? 30 : 22); f.t += dt; let X = sx, Y = sy, Z = sz, v = Math.max(18, P.sp + 12);
  if (f.kind === 'charge') { const dx = f.x - r.p.x, dz = f.z - r.p.z, D = Math.hypot(dx, dz) || 1, gap = 10 + d.len * .55; X = r.p.x + dx / D * gap; Z = r.p.z + dz / D * gap; Y = r.p.y + (air ? 3 : -1); v = top; f.face = D < gap + 7 ? Math.atan2(-dx, -dz) : null; if (f.face !== null && d.roar <= 0 && Math.random() < dt * 1.6) { d.roar = 1; hooks.cry(P, d); } if (f.t > 9 || D > 200 || !r.on || r.idle > 14 || !hooks.dare(P, 1) || (air ? r.sub : r.p.y > 30)) { f.kind = 'back'; f.t = 0; f.face = null; } }
  else if (f.kind === 'flee') { const w = Math.atan2(f.x - f.px, f.z - f.pz) + f.a; X = f.x + Math.sin(w) * 50; Z = f.z + Math.cos(w) * 50; Y = f.y + (air ? 14 : -8); v = top; if (f.t > f.end) { f.kind = 'back'; f.t = 0; } }
  const g = ground(X, Z); if (air) Y = Math.max(Y, ground(f.x, f.z) + 12, 5); else { Y = clamp(Y, ground(f.x, f.z) + 4 + d.len * .12, -3); if (f.kind !== 'back' && ground(f.x + (X - f.x) * .3, f.z + (Z - f.z) * .3) > -9) { v = 0; if (f.kind === 'flee') f.t = 99; } }
  const dx = X - f.x, dy = Y - f.y, dz = Z - f.z, q = Math.hypot(dx, dy, dz) || 1; f.v = lerp(f.v, f.kind === 'back' ? P.sp * Math.max(1, P.v) + Math.min(12, q * .8) : Math.min(v, q * 1.6), Math.min(1, dt * 2.5)); f.x += dx / q * f.v * dt; f.y += dy / q * f.v * dt; f.z += dz / q * f.v * dt; if (f.face != null) turn(f, f.face, dt * 3); else if (q > 2) turn(f, Math.atan2(dx, dz), dt * 2.6); f.pitch = clamp(dy / q, -.5, .5) * ss(2, 8, q); if (f.kind === 'back' && f.t > 0 && (q < 1.5 || !d.g.visible && f.t > 3)) d.f = null;
}
// 높은 나무 앞에 서서 잎을 뜯고, 다 먹으면 옆 나무로 옮긴다
function browse(P, d, dt) {
  const F = P.feed; if (d.tr === undefined) { d.tr = d.kid ? 5 : [0, 2, 4][d.i % 3]; d.bt = R(12, 24) + d.i * 6; d.ba = F[d.tr].a; }
  const f = F[d.tr], left = f.a - d.ba, mv = Math.abs(left) > .01; if (mv) d.ba += clamp(left, -1, 1) * Math.min(1, P.sp / f.S * dt / Math.min(1, Math.abs(left)));
  if (!mv && !d.f && (d.bt -= dt) < 0) { d.bt = R(16, 26); if (!d.kid) { const o = [d.tr - 1, d.tr + 1].filter(i => i >= 0 && i < 5 && !P.m.some(e => e !== d && e.tr === i)); if (o.length) d.tr = o[Math.floor(Math.random() * o.length)]; } }
  const s = Math.sign(left), c = Math.cos(d.ba), q = Math.sin(d.ba); return { x: P.x + c * f.S, z: P.z + q * f.S, yaw: mv ? Math.atan2(q * s, -c * s) : Math.atan2(-c, -q), sp: mv ? P.sp : 0, eat: !mv };
}
function step(P, d, dt, T, riders) {
  const g = d.g, p = g.position, M = P.mode, air = M === 'fly', wet = M === 'swim' || M === 'leap'; let x, z, y, yaw, sp = P.sp * P.v, pitch = 0, roll = 0, still = 0; const hip = g.userData.hip * d.k;
  if (M === 'butt') { const pair = d.i >> 1, s = d.i % 2 ? 1 : -1, A = pair * 1.7 + P.a * 0 + 1, cx = P.x + Math.cos(pair * 3.14) * 8, cz = P.z + Math.sin(pair * 3.14 + .6) * 8, c = (T * .16 + pair * .5) % 1; const L = d.len * .52, q = c < .35 ? lerp(9, 7, c / .35) : c < .5 ? lerp(7, 0, Math.pow((c - .35) / .15, 1.5)) : c < .56 ? 0 : lerp(0, 9, ss(.56, 1, c)); x = cx + Math.cos(A) * s * (L + q); z = cz + Math.sin(A) * s * (L + q); yaw = Math.atan2(Math.cos(A) * s, Math.sin(A) * s); sp = c < .35 ? .8 : c < .5 ? 13 : c < .56 ? 0 : 3; d.dip = lerp(d.dip || 0, c > .33 && c < .6 ? .5 : 0, 1 - Math.exp(-dt * 9)); if (s > 0 && d.c < .5 && c >= .5 && P.near < 150) hooks.thud(P, d); d.c = c; }
  else if (M === 'nest' && !d.kid) { const a = d.i * 1.57 + .8; x = P.x + Math.cos(a) * 15; z = P.z + Math.sin(a) * 15; yaw = Math.atan2(Math.cos(a), Math.sin(a)); sp = 0; still = 1; }
  else if (M === 'nest') { d.a = (d.a ?? d.seed) + dt * (.28 + d.seed * .02) * (P.go || P.fear > 0 ? 1 : .15); const r = 4 + (d.i % 3) * 3.2; x = P.x + Math.cos(d.a) * r; z = P.z + Math.sin(d.a) * r; yaw = -d.a + Math.PI; sp = r * .35; }
  else if (M === 'tall') { const b = browse(P, d, dt); x = b.x; z = b.z; yaw = b.yaw; sp = b.sp; d.leafy = b.eat && !d.f; }
  else { const r = P.r + d.side + (M === 'tiny' ? Math.sin(T * 1.3 + d.seed * 5) * 2.4 : 0), a = P.a - P.dir * (d.back + (M === 'tiny' ? Math.sin(T * 1.7 + d.seed * 3) * 2 : 0)) / P.r; x = P.x + Math.cos(a) * r; z = P.z + Math.sin(a) * r; yaw = -a + (P.dir > 0 ? Math.PI : 0); }
  const h = !d.i && P.hunt; if (h) { x = h.x; z = h.z; yaw = h.yaw + Math.PI; sp = h.v; }
  if (d.f && !air && !wet) { act(P, d, dt, T, x, z, yaw); const f = d.f; if (f) { const k = 1 - Math.exp(-dt * 14); d.ox = lerp(d.ox || 0, f.ox, k); d.oz = lerp(d.oz || 0, f.oz, k); x = f.x + d.ox; z = f.z + d.oz; yaw = f.yaw + Math.PI; sp = f.v; } }
  const gy = ground(x, z);
  if (air) { y = P.y + Math.sin(T * .4 + P.a) * 6 + Math.sin(T * .7 + d.seed) * 1.6; roll = P.dir * .2; }
  else if (M === 'leap') { const w = T * 1.05 + d.back * .09 + d.seed * .1, s = Math.sin(w), dp = P.y - 2, top = 7 + d.seed * .35; y = s > 0 ? lerp(dp, top, s) : dp + s * 3; y = Math.max(y, gy + 4); pitch = Math.cos(w) * (s > 0 ? .75 : .2); const u = y > 0 ? 1 : 0; if (d.up >= 0 && u !== d.up && P.near < 260) hooks.splash(x, z, 1); d.up = u; }
  else if (M === 'swim') { y = Math.min(-3, Math.max(P.y + Math.sin(T * .3 + d.seed) * 3.5 + (d.i % 3) * 2.2, gy + 4 + d.len * .12)); pitch = Math.cos(T * .3 + d.seed) * .08; roll = P.dir * .12; }
  else { y = gy - .1; if (M === 'wade') { const f = -hip * .95; if (gy < f) { y = f; d.float = 1; } else d.float = 0; d.dip = lerp(d.dip || 0, Math.sin(T * .35 + d.seed) > .82 && gy < 1 ? .32 : 0, 1 - Math.exp(-dt * 3)); } const L = Math.max(2, d.len * .3), s = Math.sin(yaw), c = Math.cos(yaw); if (!d.float) pitch = clamp((ground(x - s * L, z - c * L) - ground(x + s * L, z + c * L)) / (2 * L), -.45, .45); }
  // 특징 있는 몸짓: 물고기 낚아채기, 물 위로 솟구치기, 숨 쉬러 올라오기, 폴짝 뛰기
  if (!d.f && P.near < 330) { d.tk = (d.tk ?? R(3, 16)) - dt;
    if (P.name === '프테라노돈') { if (d.tk < 0 && d.dv === undefined) { d.tk = R(10, 24); if (gy < -2 && P.y < 120) d.dv = 0; } if (d.dv !== undefined) { d.dv += dt / 6; const w = Math.pow(Math.sin(Math.PI * Math.min(1, d.dv)), 1.6), low = Math.max(1.1, gy + 9); y = lerp(y, low, w); pitch = -Math.cos(Math.PI * d.dv) * .55 * Math.min(1, w * 3); if (d.dv > .5 && !d.fs) { d.fs = 1; if (gy < 0) hooks.splash(x, z, 1); } if (d.dv >= 1) { d.dv = undefined; d.fs = 0; } } }
    else if (P.name === '모사사우루스') { if (d.tk < 0 && d.dv === undefined) { d.tk = R(14, 26); d.dv = 0; } if (d.dv !== undefined) { d.dv += dt / 5.5; const u = d.dv, w = Math.sin(Math.PI * Math.min(1, u)), Y = lerp(y, 4.5, Math.pow(w, 1.3)); pitch = Math.cos(Math.PI * u) * .7 * Math.min(1, w * 2.5); y = Y; const o = Y > -1 ? 1 : 0; if (o !== (d.fs || 0)) { d.fs = o; hooks.splash(x, z, 1); } if (u >= 1) { d.dv = undefined; d.fs = 0; } } }
    else if (P.name === '아르켈론') { if (d.tk < 0) { d.tk = 34; } const w = ss(34, 28, d.tk) * ss(14, 20, d.tk); y = lerp(y, -.9, w); }
    else if (/벨로키|콤프소/.test(P.name)) { if (d.tk < 0) { d.tk = R(2.5, 8); d.hp = .55; } } }
  if (d.f && (air || wet)) { act3(P, d, dt, x, y, z); const f = d.f; if (f) { x = f.x; y = f.y; z = f.z; yaw = f.yaw + Math.PI; pitch = f.pitch; d.dv = undefined; } }
  if (d.hp > 0) { d.hp -= dt; y += Math.sin(Math.max(0, d.hp) / .55 * Math.PI) * (P.name === '벨로키랍토르' ? 2.2 : 1.2); } if (d.f?.hop) y += d.f.hop;
  // 눈에 띄는 만큼만 그린다
  let ds = 1e9, seen = 0; const vis = clamp(150 + d.len * 9, 160, 520) * (air ? 1.35 : 1); for (const r of riders) if (r.on) { const dx = x - r.p.x, dy = y - r.p.y, dz = z - r.p.z, q = Math.hypot(dx, dy, dz); ds = Math.min(ds, q); if (q < vis && (q < d.len + 25 || (h && !h.back) || -dx * Math.sin(r.yaw) - dz * Math.cos(r.yaw) > q * .42 - d.len) && (!wet || y > -4 || r.p.y < 6)) seen = 1; }
  d.ds = ds; g.visible = !!seen; p.set(x, y, z); if (d.roar > 0) d.roar -= dt; if (d.swing > 0) d.swing -= dt; if (!seen) return;
  if (d.yaw === undefined) d.yaw = yaw; d.yaw += Math.atan2(Math.sin(yaw - d.yaw), Math.cos(yaw - d.yaw)) * Math.min(1, dt * (M === 'tall' ? 1.1 : 5) || 1); d.pi = lerp(d.pi ?? pitch, pitch, Math.min(1, dt * 6)); g.rotation.set(d.pi, d.yaw, roll);
  if (g.userData.lod) g.userData.lod(ds > 45 + d.len * 1.7); if (ds > 300 && !air && Math.random() < .5) return;
  if (air) { g.userData.anim(T + d.seed); d.top.set(x, y + 2.4 * d.k, z); return; }
  const roar = d.roar > 0 ? Math.sin(Math.min(1, d.roar) * Math.PI * .5) : 0;
  if (wet) { d.ph += dt * (g.userData.meta.turtle ? 1.6 : g.userData.meta.fish ? 7 : 2.2) * (1 + (P.fear > 0 ? .8 : 0)); O.ph = d.ph; O.roar = roar; g.userData.anim(T + d.seed, O); d.top.set(x, y + d.len * .13, z); return; }
  d.v = lerp(d.v, sp, 1 - Math.exp(-dt * 4)); d.ph += dt * 3.4 * d.v / Math.max(.6, hip) * (d.kid ? .8 : h && d.v > 10 ? .75 : 1); if (d.float) d.ph += dt * 2;
  if (P.mode === 'stalk' && !d.kid && d.v > 1) { const n = Math.floor(d.ph / Math.PI); if (n !== d.stp) { d.stp = n; hooks.thud(P, d, h && !h.back ? 1.25 : .55); } }
  const rest = d.v < .6 && M !== 'butt'; d.eat = lerp(d.eat, rest && roar === 0 && INFO[P.name].food !== 'meat' && M !== 'wade' ? .5 + .5 * Math.sin(T * .5 + d.seed * 2) : 0, 1 - Math.exp(-dt * 1.6));
  d.next -= dt; if (d.next < 0) { d.next = R(6, 14); if (/안킬로|디플로|스테고/.test(P.name)) d.swing = 2.4; if (P.name === '파라사우롤로푸스' && !d.kid && P.near < 150) { let q = 0; for (const e of P.m) e.toot = q += .45; hooks.cry(P, d); } }
  if (d.toot > 0 && (d.toot -= dt) <= 0) d.roar = 1.3; if (P.name === '안킬로사우루스' && d.swing > 0) { const u = Math.floor(d.swing / .8); if (u !== d.sw0 && d.ds < 110) hooks.thud(P, d, .5); d.sw0 = u; }
  if (M === 'tall') { d.leaf = lerp(d.leaf || 0, d.leafy && d.v < .4 ? 1 : 0, 1 - Math.exp(-dt * 1.2)); d.eat = d.leaf * (.5 + .5 * Math.sin(T * 1.05 + d.seed * 2)); if (d.leaf > .8 && d.ds < 170 && (d.lf = (d.lf ?? 0) - dt) < 0) { d.lf = R(.35, .9); const K = d.k, s = Math.sin(d.yaw), c = Math.cos(d.yaw); hooks.leaf(x - s * 6.2 * K, y + 10.6 * K, z - c * 6.2 * K, d.kid ? 2 : 4); } }
  d.rear = lerp(d.rear || 0, P.rears && !d.f && !d.kid && P.t > 1.5 && d.i % 2 === 0 && d.v < .5 ? .5 : 0, 1 - Math.exp(-dt * 1.1)); if (d.rear > .1) d.eat *= .2;
  O.ph = d.ph; O.k = d.float ? .35 : clamp(d.v / 2.5, 0, 1) * (d.v > 10 ? 1.55 : 1); O.eat = d.eat; O.roar = roar; O.swing = d.swing > 0 ? Math.sin(Math.min(1, d.swing / 2.4) * Math.PI) : 0; O.dip = (d.dip || 0) + (d.f?.dip || 0); O.rear = d.rear; O.look = M === 'hunt' && !P.go ? Math.sin(T * 2 + d.seed) * .6 : 0;
  g.userData.anim(T + d.seed, O); O.swing = O.dip = O.look = O.eat = O.rear = 0; d.top.set(x, y + (d.H ||= tallOf(P.name, g) * d.k) + 1.2, z);
}
// 내가 크아앙 하면 둘레 공룡이 놀라 달리거나 대답한다
export function scatter(K, far) { for (const P of packs) if (P !== K && Math.hypot(P.x - K.x, P.z - K.z) < far) P.fear = 6; }
export function shout(p, r) {
  let best = null, bs = 1e9; const brave = hooks.dare({}, 1);
  for (const P of packs) {
    if (P.near > 640) continue; let near = P.near; for (const d of P.m) near = Math.min(near, d.g.position.distanceTo(r.p)); if (near > 190) continue; const b = brave || BOLD[P.name] === 'hold' ? BOLD[P.name] : null, rex = P.mode === 'stalk' && brave; let mad = 0;
    if (rex) { const d = P.m[0], q = d.g.position; if ((q.x || q.z) && !r.sub && !P.hunt) { P.hunt = { r, x: q.x, z: q.z, yaw: (d.yaw ?? 0) + Math.PI, v: 0, t: 0, far: 0, stuck: 0 }; r.prey = P; mad = 1; hooks.chase(P, r, 0); } }
    else if (P.mode === 'stalk') continue;
    for (const d of P.m) { if (rex && !d.kid) continue; const q = d.g.position, D = Math.hypot(q.x - r.p.x, q.z - r.p.z), wet = P.mode === 'swim' || P.mode === 'leap', go = b === 'charge' && !d.kid && (wet ? r.p.y < 25 : !r.sub || P.mode === 'wade');
      if (P.mode === 'leap') continue; if (go) { free(P, d, 'charge', { r, a: (d.i % 2 ? 1 : -1) * (Math.ceil(d.i / 2) - (P.m.length > 1 ? .5 : 0)) * (d.len > 9 ? .42 : .22) }); d.roar = 1.2; mad = 1; }
      else if (b === 'hold' && !d.kid) { free(P, d, 'hold', { r }); d.roar = R(.9, 1.4); }
      else if (D < 210) { const mom = P.mode === 'nest' && d.kid ? P.m[d.i % P.m.filter(e => !e.kid).length].g.position : null; free(P, d, 'flee', { px: r.p.x, pz: r.p.z, a: R(-.5, .5), end: R(5.5, 8), to: mom && { x: mom.x * .8 + P.x * .2, z: mom.z * .8 + P.z * .2 } }); } }
    P.fear = mad || b === 'hold' ? 0 : 5; const w = near - (mad ? 400 : 0); if (w < bs) { bs = w; best = P; }
  } return best; }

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
