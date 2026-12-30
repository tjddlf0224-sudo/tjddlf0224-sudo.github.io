import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { U, mat, shader, cards, tint, TEX, FOG, lerp, clamp, ss, hash, noise, fbm, col } from './gfx.js';
import { makeDino, surface, chain, blob } from './beast.js';
export { lerp, clamp, ss };
export const LEN = 2640, SPEED = 14;
// 구역: 숲, 협곡, 물가, 화산, 노을 들판
export const ZONES = [0, 540, 1090, 1650, 2220];
const LOOK = [
  { top: '#1f5fb8', hor: '#9cc6e6', sun: '#ffedc9', si: 3.6, gnd: '#4d5b2c', env: .75, cov: .4, g: '#5f7d2a', rock: '#7d7566', path: '#a98a5c', fog: 330 },
  { top: '#2b62ad', hor: '#eac79a', sun: '#ffe0b4', si: 4.0, gnd: '#8a5a34', env: .7, cov: .33, g: '#a07a48', rock: '#ad6c45', path: '#c2996c', fog: 340 },
  { top: '#1c69ae', hor: '#b5e0e2', sun: '#fff0cf', si: 3.6, gnd: '#4a6b50', env: .8, cov: .4, g: '#567a30', rock: '#6b7270', path: '#a8966a', fog: 330 },
  { top: '#33202c', hor: '#bd6038', sun: '#ffb488', si: 3.8, gnd: '#4a2a22', env: .95, cov: .56, g: '#3c3230', rock: '#3a3032', path: '#6f5c52', fog: 300 },
  { top: '#2c3a78', hor: '#efb490', sun: '#ffd2a4', si: 3.5, gnd: '#54502f', env: .75, cov: .42, g: '#5f8232', rock: '#7c6c60', path: '#b39672', fog: 340 },
].map(l => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, typeof v === 'string' ? col(v) : v])));
export function weights(s) {
  const w = [0, 0, 0, 0, 0]; let i = 0;
  while (i < 4 && s >= ZONES[i + 1]) i++;
  const next = i < 4 ? ss(ZONES[i + 1] - 60, ZONES[i + 1], s) : 0;
  w[i] = 1 - next; if (i < 4) w[i + 1] = next;
  return w;
}
export function look(s) {
  const w = weights(s), o = {};
  for (const k in LOOK[0]) {
    if (typeof LOOK[0][k] === 'number') o[k] = LOOK.reduce((a, l, i) => a + l[k] * w[i], 0);
    else { o[k] = new THREE.Color(0, 0, 0); LOOK.forEach((l, i) => { o[k].r += l[k].r * w[i]; o[k].g += l[k].g * w[i]; o[k].b += l[k].b * w[i]; }); }
  }
  return o;
}
export function height(x, s) {
  const a = Math.abs(x), w = weights(s), sd = x > 0 ? 7 : 0, n = noise(a * .06 + sd, s * .045), n2 = noise(a * .2 + sd, s * .16), off = ss(9.5, 14, a);
  let h = 0;
  if (w[0]) h += w[0] * (ss(18, 60, a) * 9 * n + ss(45, 95, a) * 26 * (.5 + n) + n2 * .9 * off);
  if (w[1]) { const edge = 14 + noise(s * .03, sd) * 9, t = Math.floor(n * 3 + ss(0, 26, a - edge) * 4) / 4; h += w[1] * (ss(edge, edge + 3.5, a) * 15 + ss(edge + 9, edge + 13, a) * 14 * (.4 + n) + t * 6 * ss(edge, edge + 3, a) + n2 * 1.2 * off); }
  if (w[2]) h += w[2] * (-.75 + ss(24, 34, a) * 3.2 + ss(40, 50, a) * (15 + 14 * n) + n2 * .6 * ss(24, 30, a));
  if (w[3]) { const lava = ss(13, 15, a) * (1 - ss(21, 24, a)); h += w[3] * (ss(24, 42, a) * 12 * (.3 + n) + ss(50, 90, a) * 26 * n + n2 * 2.4 * ss(23, 27, a) + n2 * .5 * off - lava * 1.9); }
  if (w[4]) h += w[4] * (ss(16, 80, a) * 12 * (.25 + n) + n2 * .5 * off);
  h += (fbm(x * .33 + 40, s * .33) - .5) * 1.5 * off * (w[2] ? 1 - w[2] * .6 : 1);
  return h;
}

const M = {
  ground: mat('GROUND'), rockO: mat('ROCK', { moss: .25, mossC: '#8f7a42' }), rockG: mat('ROCK', { moss: 1 }), rockD: mat('ROCK'), strata: mat('ROCK', { moss: .8, mossC: '#6f7a38' }), bark: mat('BARK'), plant: mat('CLOTH', { roughness: .7 }), egg: mat('EGG'),
  leaves: mat('CARD', { map: TEX.leaves, alphaTest: .42, side: THREE.DoubleSide, sway: .012 }), frond: mat('CARD', { map: TEX.frond, alphaTest: .4, side: THREE.DoubleSide, sway: .012 }), fern: mat('CARD', { map: TEX.fern, alphaTest: .4, side: THREE.DoubleSide, sway: .04 }),
  grass: mat('CARD', { map: TEX.grass, alphaTest: .4, side: THREE.DoubleSide, sway: .09 }), flowers: mat('CARD', { map: TEX.flowers, alphaTest: .4, side: THREE.DoubleSide, sway: .06 }),
  crystal: new THREE.MeshStandardMaterial(),
};
M.crystal = mat('HORN', { emissive: '#ff5a1a', emissiveIntensity: .9, roughness: .2 });

function terrain(s0, s1) {
  const half = [0, 1.6, 3.2, 4.8, 6.4, 7.8, 9, 10, 11, 12, 13, 14, 15, 16, 17.2, 18.4, 19.6, 21, 22.5, 24, 25.5, 27, 29, 31, 33.5, 36, 39, 42, 45, 48.5, 52, 56, 61, 67, 74, 82, 92, 104, 120], xs = [...half.slice(1).reverse().map(v => -v), ...half], nx = xs.length;
  const nz = Math.round((s1 - s0) / 2), N = nx * (nz + 1), A = k => new Float32Array(N * k), pos = A(3), nor = A(3), cc = A(3), mix = A(3), rk = A(3), pt = A(3), wt = A(1), idx = [], H = new Float32Array((nx + 2) * (nz + 3));
  const X = i => i < 0 ? xs[0] - 4 : i >= nx ? xs[nx - 1] + 4 : xs[i], S = j => s0 + (s1 - s0) * j / nz;
  for (let j = -1; j <= nz + 1; j++) for (let i = -1; i <= nx; i++) H[(j + 1) * (nx + 2) + i + 1] = height(X(i), S(j));
  const h = (i, j) => H[(j + 1) * (nx + 2) + i + 1], v = new THREE.Vector3(), c = new THREE.Color();
  for (let j = 0; j <= nz; j++) { const s = S(j), w = weights(s), L = look(s);
    for (let i = 0; i < nx; i++) { const o = j * nx + i, x = xs[i], y = h(i, j); pos.set([x, y, -s], o * 3);
      v.set(-(h(i + 1, j) - h(i - 1, j)) / (X(i + 1) - X(i - 1)), 1, (h(i, j + 1) - h(i, j - 1)) / (S(1) - S(0)) / 2).normalize(); nor.set([v.x, v.y, v.z], o * 3);
      c.copy(L.g).multiplyScalar(.8 + noise(x * .05, s * .05) * .45); cc.set([c.r, c.g, c.b], o * 3); rk.set([L.rock.r, L.rock.g, L.rock.b], o * 3); pt.set([L.path.r, L.path.g, L.path.b], o * 3);
      mix.set([1 - w[2] * ss(ZONES[2], ZONES[2] + 1, s) * .0, clamp((1 - v.y) * 1.9 + w[1] * .18 + w[3] * .55 * ss(10, 13, Math.abs(x)), 0, 1), w[1]], o * 3); wt[o] = w[2]; } }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; idx.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx); }
  const g = new THREE.BufferGeometry(), B = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(a, k)); B('position', pos, 3); B('normal', nor, 3); B('color', cc, 3); B('aMix', mix, 3); B('aRock', rk, 3); B('aPath', pt, 3); B('aWet', wt, 1); g.setIndex(idx);
  const m = new THREE.Mesh(g, M.ground); m.receiveShadow = true; m.frustumCulled = false; m.userData.own = true; return m;
}

// ---------- 소품. 각 소품은 [모양, 재질] 목록
const rnd = (() => { let s = 7; const f = (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647; }; return f; })();
let LQ = 0; // 멀리 있는 소품은 거친 모양으로 바꿔 그린다
const tube = (pts, c) => tint(surface(chain(pts, 0, .15), Math.max(.05, pts[0][3] * .28) * (LQ ? 2 : 1), () => new THREE.Color(1, 1, 1)), c);
const canopy = blobs => { const L = [], z = LQ ? 1.5 : 1; for (const [bx, by, bz, r, N] of blobs) for (let i = 0, n = Math.ceil(N * (LQ ? .36 : 1)); i < n; i++) { const u = rnd(-.55, 1), a = rnd(0, 6.283), q = Math.sqrt(1 - u * u), d = [q * Math.cos(a), u, q * Math.sin(a)], k = r * rnd(.72, 1.02), y = by + d[1] * k * .8; L.push({ p: [bx + d[0] * k, y, bz + d[2] * k], r: [rnd(0, 6.28), rnd(-.9, .9), rnd(0, 6.28)], w: r * z * rnd(.95, 1.35), h: r * z * rnd(.95, 1.35), mid: 1, n: [d[0], d[1] * .9 + .35, d[2]], c: .5 + .62 * ss(-.6, .9, d[1]) * rnd(.85, 1.1) }); } return cards(L); };
const trunk = (h, r, lean, c) => tube([[0, -.4, 0, r * 1.7], [lean * .1, h * .12, 0, r * 1.05], [lean * .4, h * .5, .1, r * .8], [lean, h, 0, r * .5]], c);
const PROP = {
  tree: () => [[mergeGeometries([trunk(6.2, .42, .5, '#6b5138'), tube([[.25, 3.6, 0, .2], [1.8, 5.8, .5, .1]], '#6b5138'), tube([[.2, 4, 0, .18], [-1.6, 6.2, -.4, .09]], '#6b5138')]), M.bark], [canopy([[.4, 7.8, 0, 2.3, 46], [2.1, 6.7, .6, 1.7, 30], [-1.7, 7.0, -.5, 1.8, 32], [.3, 6.6, 1.9, 1.5, 24], [.2, 6.5, -1.9, 1.5, 24]]), M.leaves]],
  tall: () => [[mergeGeometries([trunk(11, .5, -.6, '#5d4a36'), tube([[-.4, 7.5, 0, .2], [1.6, 9.8, .4, .1]], '#5d4a36')]), M.bark], [canopy([[-.5, 13, 0, 2.6, 52], [1.6, 11.2, .4, 1.9, 34], [-2.4, 11.4, -.4, 1.9, 34], [-.4, 10.4, 1.8, 1.6, 24]]), M.leaves]],
  palm: () => { const L = [], t = [1.1, 7.4]; for (let i = 0; i < 17; i++) { const a = i * 2.399, u = i / 17; L.push({ p: [t[0], t[1], 0], r: [a, -lerp(.35, 1.45, u) + .2, rnd(-.25, .25)], w: 1.35, h: rnd(3.6, 4.7), seg: LQ ? 3 : 7, droop: lerp(.42, .62, u), fold: .1, up: .5, shade: .55, c: lerp(1.08, .66, u) }); } return [[tube([[0, -.4, 0, .46], [.05, .6, 0, .3], [.3, 3.6, 0, .23], [1.1, 7.3, 0, .2], [1.1, 7.6, 0, .28]], '#7d6a4d'), M.bark], [cards(L), M.frond]]; },
  fern: () => { const L = []; for (let i = 0; i < (LQ ? 7 : 13); i++) L.push({ p: [0, .02, 0], r: [i * 2.399, lerp(-.25, -1.0, i / (LQ ? 7 : 13)), 0], w: LQ ? .9 : .62, h: rnd(1.3, 1.9), seg: LQ ? 2 : 4, droop: .55, fold: .1, up: .6, shade: .4, c: rnd(.8, 1.15) }); return [[cards(L), M.fern]]; },
  grass: () => { const L = []; for (let i = 0; i < 5; i++) L.push({ p: [rnd(-.7, .7), -.06, rnd(-.7, .7)], r: [rnd(0, 6.28), rnd(-.18, .18), 0], w: rnd(1.5, 2.1), h: rnd(.55, .95), n: [0, 1, 0], shade: .5, c: 1 }); return [[cards(L), M.grass]]; },
  flowers: () => { const L = []; for (let i = 0; i < 3; i++) L.push({ p: [rnd(-.4, .4), -.05, rnd(-.4, .4)], r: [i * 1.05 + rnd(-.2, .2), rnd(-.12, .12), 0], w: 1.5, h: rnd(.95, 1.25), n: [0, 1, 0], shade: .6, c: 1 }); return [[cards(L), M.flowers]]; },
  reed: () => { const L = []; for (let i = 0; i < 7; i++) L.push({ p: [rnd(-.5, .5), 0, rnd(-.5, .5)], r: [rnd(0, 6.28), rnd(-.12, .12), 0], w: 1.1, h: rnd(1.6, 2.6), n: [0, 1, .2], shade: .5, c: .9 }); return [[cards(L), M.grass]]; },
  lily: () => { const a = []; for (let i = 0; i < 5; i++) { const g = new THREE.CircleGeometry(rnd(.4, .85), 26, .25, 5.75); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let k = 1; k < p.count; k++) p.setY(k, .05); g.computeVertexNormals(); g.rotateY(rnd(0, 6)); g.translate(rnd(-1.7, 1.7), .02 + i * .006, rnd(-1.7, 1.7)); a.push(tint(g.toNonIndexed(), i % 2 ? '#3f6b2c' : '#527c34')); } for (let k = 0; k < 14; k++) { const g = new THREE.SphereGeometry(.2, 10, 8); g.scale(.34, .22, 1); g.translate(0, 0, .17); g.rotateX(k < 8 ? -.35 : -.95); g.rotateY(k * (k < 8 ? .785 : 1.05)); g.translate(.2, .16, .1); a.push(tint(g.toNonIndexed(), k < 8 ? '#f3a9c4' : '#fbe0ea')); } return [[mergeGeometries(a), M.plant]]; },
  cactus: () => [[tint(surface([...chain([[0, -.3, 0, .34], [0, 3, 0, .32], [0, 3.3, 0, .2]], 0, .1), ...chain([[0, 1.3, 0, .2], [.85, 1.5, 0, .22], [.9, 2.6, 0, .19]], 0, .1), ...chain([[0, 1.7, 0, .18], [-.7, 1.9, .1, .18], [-.75, 2.7, .1, .15]], 0, .1)], .07, () => new THREE.Color(1, 1, 1)), '#5e7d45', (x, y, z) => .72 + .34 * Math.abs(Math.sin(Math.atan2(z, x) * 7))), M.plant]],
  dead: () => [[mergeGeometries([trunk(5.5, .3, .8, '#2c2422'), tube([[.3, 2.6, 0, .15], [1.9, 4.6, .5, .05]], '#2c2422'), tube([[.35, 3.2, 0, .13], [-1.1, 4.9, -.6, .05]], '#2c2422'), tube([[.7, 4.8, 0, .1], [1.0, 6.4, -.7, .03]], '#2c2422')]), M.bark]],
  bush: () => [[canopy([[0, .75, 0, 1.0, 40], [.8, .5, .2, .7, 22], [-.75, .5, -.1, .72, 22]]), M.leaves], [mergeGeometries(Array.from({ length: LQ ? 10 : 22 }, (_, i) => { const a = i * 2.4, g = new THREE.SphereGeometry(.09, LQ ? 5 : 10, LQ ? 4 : 7); g.translate(Math.cos(a) * rnd(.6, 1.25), rnd(.5, 1.35), Math.sin(a) * rnd(.6, 1)); return tint(g, '#c7262e'); })), M.egg]],
  crystal: () => [[mergeGeometries(Array.from({ length: 7 }, () => { const h = rnd(.9, 2.4), g = new THREE.CylinderGeometry(0, rnd(.16, .3), h, 6, 1); g.translate(0, h / 2, 0); const n = g.toNonIndexed(); n.computeVertexNormals(); n.rotateX(rnd(-.5, .5)); n.rotateZ(rnd(-.5, .5)); n.translate(rnd(-.6, .6), -.1, rnd(-.6, .6)); return tint(n, '#ff9a52'); })), M.crystal]],
};
const stone = (seed, flat, c, strata) => () => { const g = new THREE.IcosahedronGeometry(1, LQ ? 3 : 9), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = .62 + fbm(v.x * 1.3 + seed, v.y * 1.3 + v.z * 1.7 + seed) * .8; v.multiplyScalar(f); v.y = Math.max(v.y * flat, -.4); p.setXYZ(i, v.x, v.y, v.z); } const q = g; q.computeVertexNormals(); const m = new Map(), n = q.attributes.normal, key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(a => a.toFixed(3)).join(); for (let i = 0; i < p.count; i++) { const k = key(i), a = m.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); m.set(k, a); } for (let i = 0; i < p.count; i++) { v.set(...m.get(key(i))).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return [[tint(q, c), strata]]; };
Object.assign(PROP, { rockO: stone(1, .8, '#b8713f', M.rockO), rockD: stone(4, .9, '#4b3f40', M.rockD), rockG: stone(8, .7, '#85806f', M.rockG),
  pillar: () => { const rows = 46, seg = 30, pos = [], cc = [], idx = [], H = 24, C = ['#c98350', '#a9572f', '#d49b63', '#8f4a2b', '#bf6f42'].map(col); for (let j = 0; j <= rows; j++) { const u = j / rows, y = u * H - 1, b = Math.floor(u * 17 + noise(u * 6, 1) * 2), R = (2.5 - u * .7 + hash(b, 4) * .75) * (j === rows ? .02 : 1); for (let i = 0; i <= seg; i++) { const a = i / seg * 6.2832, r = R * (.84 + noise(Math.cos(a) * 1.7 + 5, Math.sin(a) * 1.7 + 5 + y * .05) * .5); pos.push(Math.cos(a) * r, y, Math.sin(a) * r); const k = C[((b % 5) + 5) % 5]; cc.push(k.r, k.g, k.b); } } for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i; idx.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); g.computeVertexNormals(); return [[g, M.strata]]; } });
const PC = {}, NOLOD = ['grass', 'flowers', 'reed', 'lily', 'crystal', 'pillar'];
const prop = k => { if (PC[k]) return PC[k]; const hi = PROP[k](); if (!NOLOD.includes(k)) { LQ = 1; PROP[k]().forEach(([g], i) => { hi[i][0].userData.low = g; }); LQ = 0; } return PC[k] = hi; };
const G = {}; const geo = (k, f) => G[k] || (G[k] = f());
export const warm = Object.keys(PROP).map(k => () => prop(k));

// 이름이 나오는 공룡 둘레에는 큰 나무를 심지 않는다
const CLEAR = [[130, 15], [300, -24], [440, 13], [446, -14], [335, 27], [1380, 27], [660, -12], [960, 13], [1230, -17]];
const blocked = o => CLEAR.some(([s, x]) => Math.sign(o.x) === Math.sign(x) && Math.abs(o.x) < Math.abs(x) + 8 && o.s > s - 62 && o.s < s + 14);
const NOSH = ['grass', 'flowers', 'lily', 'reed'], BIG = ['tree', 'tall', 'palm'];
function scatter(group, s0, s1, key, n, place1) {
  const list = []; n *= (s1 - s0) / 120; n = Math.floor(n + Math.random()); for (let i = 0; i < n; i++) { const o = place1(); if (o && o.s >= s0 && o.s < s1 && !(BIG.includes(key) && blocked(o))) list.push(o); }
  if (!list.length) return;
  const d = new THREE.Object3D(), c = new THREE.Color(), ms = prop(key).map(([g, m]) => { const q = new THREE.InstancedMesh(g, m, list.length); q.frustumCulled = false; q.castShadow = !NOSH.includes(key); q.receiveShadow = true; q.userData.inst = true; q.userData.hi = g; q.userData.cast = q.castShadow; q.renderOrder = s0 / 40 + 2; q.userData.near = key === 'grass' ? 95 : key === 'flowers' || key === 'fern' ? 130 : 0; group.add(q); return q; });
  list.forEach((o, i) => { d.position.set(o.x, o.y ?? height(o.x, o.s) - .06, -o.s); d.rotation.set(0, Math.random() * 6.3, 0); const k = o.k ?? 1; d.scale.set(k, k * (o.ky ?? 1), k); d.updateMatrix(); const j = .78 + Math.random() * .4, h = (Math.random() - .5) * .16; for (const m of ms) { m.setMatrixAt(i, d.matrix); m.setColorAt(i, o.c ? c.copy(o.c).multiplyScalar(j) : c.setRGB(j * (1 + h), j, j * (1 - h))); } });
}
const R = (a, b) => a + Math.random() * (b - a), side = () => Math.random() < .5 ? -1 : 1;

// 커브, 오르막, 흔들림을 미리 정해 둔다 (의자 신호와 화면이 같이 움직인다)
function makeTrack() {
  const ev = []; let s = 70, last = '';
  const shakes = [250, 455, 735, 1000, 1190, 1420, 1745, 1900, 2085];
  while (s < LEN - 150) {
    const sh = shakes.find(q => Math.abs(q - s) < 38);
    if (sh !== undefined && last !== 'S') { ev.push({ s: s, len: 34, t: 'S' }); last = 'S'; s += 52; continue; }
    const opts = ['L', 'R', 'L', 'R', 'U', 'D'].filter(o => o !== last && !(last === 'U' && o !== 'D')); const t = opts[Math.floor(Math.random() * opts.length)];
    const len = t === 'L' || t === 'R' ? R(58, 80) : R(46, 58);
    ev.push({ s, len, t }); last = t; s += len + R(14, 26);
  }
  return ev;
}
export function trackAt(ev, s) {
  let x = 0, y = 0, sh = 0, cur = null;
  for (const e of ev) {
    if (s < e.s - 30 || s > e.s + e.len + 4) continue;
    const w = ss(e.s - 6, e.s + 14, s) * (1 - ss(e.s + e.len - 16, e.s + e.len, s));
    if (e.t === 'L') x -= w; if (e.t === 'R') x += w; if (e.t === 'U') y += w; if (e.t === 'D') y -= w; if (e.t === 'S') sh += w;
    if (s > e.s - 22 && s < e.s + e.len - 8) cur = e;
  }
  return { x, y, sh, cur };
}
export const eggX = s => Math.sin(s * .021) * 4.2 + Math.sin(s * .0083 + 1) * 2.2;

export function buildCourse(kind, mode) {
  const root = new THREE.Group(), secs = [], eggs = [], dinos = [], things = [], fly = kind === 'fly';
  const track = makeTrack();
  const SEC = 40;
  for (let s0 = -40; s0 < LEN + 320; s0 += SEC) {
    const g = new THREE.Group(), s1 = s0 + SEC, mid = (s0 + s1) / 2, w = weights(mid), rs = () => R(s0, s1);
    g.userData = { s0, s1 }; const tr = terrain(s0, s1); tr.renderOrder = s0 / 40 + 2.5; g.add(tr);
    const near = (a, b) => side() * R(a, b), W = i => Math.round(w[i] * 100) / 100;
    const free = s => Math.abs(s - LEN) > 24;
    const GC = { 0: '#ffffff', 1: '#e8c58a', 2: '#f4ffe0', 4: '#fff3c4' }, gr = (z, n, a, b, k = 1) => scatter(g, s0, s1, 'grass', n * W(z), () => { const s = rs(), x = near(0, 1) * 0 + side() * (a + (b - a) * Math.pow(Math.random(), 1.5)); return free(s) && noise(x * .13 + 9, s * .13) > .28 && { x, s, k: R(.75, 1.35) * k, c: col(GC[z]) }; });
    const dn = innerWidth < 700 ? .5 : 1;
    if (w[0]) {
      gr(0, 4600 * dn, 9.4, 46, 1.12);
      scatter(g, s0, s1, 'tree', 36 * W(0), () => ({ x: near(18, 80), s: rs(), k: R(.9, 1.6) }));
      scatter(g, s0, s1, 'tall', 26 * W(0), () => ({ x: near(24, 95), s: rs(), k: R(.9, 1.5) }));
      scatter(g, s0, s1, 'palm', 20 * W(0), () => ({ x: near(13.5, 40), s: rs(), k: R(.85, 1.3) }));
      scatter(g, s0, s1, 'fern', 130 * W(0), () => ({ x: near(10.6, 34), s: rs(), k: R(.7, 1.4) }));
      scatter(g, s0, s1, 'flowers', 60 * W(0), () => ({ x: near(10, 20), s: rs(), k: R(.6, .95) }));
      scatter(g, s0, s1, 'rockG', 16 * W(0), () => ({ x: near(11.5, 40), s: rs(), k: R(.35, 1.7) }));
      scatter(g, s0, s1, 'bush', 16 * W(0), () => ({ x: near(12.5, 30), s: rs(), k: R(.8, 1.5) }));
    }
    if (w[1]) {
      gr(1, 520 * dn, 9.8, 17, .8);
      scatter(g, s0, s1, 'pillar', 8 * W(1), () => ({ x: near(40, 90), s: rs(), k: R(1.1, 2.1) }));
      scatter(g, s0, s1, 'rockO', 60 * W(1), () => ({ x: near(10.8, 19), s: rs(), k: Math.pow(Math.random(), 2) * 1.6 + .18 }));
      scatter(g, s0, s1, 'cactus', 13 * W(1), () => ({ x: near(11, 15), s: rs(), k: R(.7, 1.3) }));
      scatter(g, s0, s1, 'dead', 3 * W(1), () => ({ x: near(12, 15), s: rs(), k: R(.7, 1) }));
    }
    if (w[2]) {
      gr(2, 900 * dn, 28, 42, 1.3);
      scatter(g, s0, s1, 'palm', 32 * W(2), () => ({ x: near(29, 42), s: rs(), k: R(.9, 1.5) }));
      scatter(g, s0, s1, 'fern', 60 * W(2), () => ({ x: near(28, 40), s: rs(), k: R(1, 1.8) }));
      scatter(g, s0, s1, 'reed', 90 * W(2), () => ({ x: near(13, 27), s: rs(), y: -.7, k: R(.8, 1.3) }));
      scatter(g, s0, s1, 'lily', 20 * W(2), () => ({ x: near(11, 23), s: rs(), y: -.1, k: R(.8, 1.3) }));
      scatter(g, s0, s1, 'rockG', 26 * W(2), () => ({ x: near(23, 40), s: rs(), k: R(.4, 2) }));
      scatter(g, s0, s1, 'tree', 20 * W(2), () => ({ x: near(62, 92), s: rs(), k: R(1, 1.7) }));
    }
    if (w[3]) {
      scatter(g, s0, s1, 'rockD', 90 * W(3), () => ({ x: near(23.5, 62), s: rs(), k: Math.pow(Math.random(), 2) * 3.6 + .4 }));
      scatter(g, s0, s1, 'rockD', 60 * W(3), () => ({ x: near(10.4, 13.2), s: rs(), k: R(.12, .5) }));
      scatter(g, s0, s1, 'dead', 18 * W(3), () => ({ x: near(25, 45), s: rs(), k: R(.9, 1.8) }));
      scatter(g, s0, s1, 'crystal', 12 * W(3), () => ({ x: near(10.8, 12.8), s: rs(), k: R(.3, .6) }));
    }
    if (w[4]) {
      gr(4, 4600 * dn, 9.4, 50, 1.1);
      scatter(g, s0, s1, 'flowers', 520 * W(4) * dn, () => { const s = rs(); return free(s) && { x: near(10, 44), s, k: R(.6, 1.05) }; });
      scatter(g, s0, s1, 'tree', 16 * W(4), () => { const s = rs(); return free(s) && { x: near(28, 85), s, k: R(1, 1.7) }; });
      scatter(g, s0, s1, 'rockG', 8 * W(4), () => ({ x: near(13, 40), s: rs(), k: R(.3, 1.1) }));
    }
    const plane = (mat, y, from, to) => { const a = Math.max(s0, from), b = Math.min(s1, to); if (b <= a) return; const m = new THREE.Mesh(geo('plane', () => new THREE.PlaneGeometry(240, 1, 6, 24).rotateX(-Math.PI / 2)), mat); m.scale.z = b - a; m.position.set(0, y, -(a + b) / 2); g.add(m); };
    plane(WATER, -.12, ZONES[2] - 60, ZONES[3] - 22); plane(LAVA, -1.0, ZONES[3] - 22, ZONES[4]);
    if (w[2] > .9) for (let i = 0; i < 2; i++) { if (((s0 + 40) / 40 + i) % 3) continue; // 폭포
      const d = i ? 1 : -1, s = R(s0 + 15, s1 - 15), h = height(d * 56, s);
      const f = new THREE.Mesh(geo('fall', () => new THREE.PlaneGeometry(1, 1, 6, 16)), FALL); f.scale.set(10, h + 2.5, 1); f.position.set(d * 42.5, h / 2 - .6, -s); f.rotation.y = -d * 1.2; g.add(f);
      for (let k = 0; k < 7; k++) { const p = new THREE.Sprite(MIST); p.scale.setScalar(R(4, 9)); p.position.set(d * R(36, 42), R(.4, 3.5), -s + R(-5, 5)); g.add(p); }
    }
    root.add(g); secs.push(g);
  }
  // 알: 알 줄은 eggX 를 따라간다
  const eg = geo('egg', () => { const g = new THREE.SphereGeometry(.56, 40, 28), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - y * .24), y * 1.28, p.getZ(i) * (1 - y * .24)); } g.computeVertexNormals(); return tint(g, '#ffffff'); });
  const EC = Object.values(HUES).map(h => h.c), asks = [];
  const egg = (q, x, c, k = 1, o = {}) => {
    const g = new THREE.Group(), m = new THREE.Mesh(eg, eggMat(c)), h = new THREE.Sprite(haloMat(c)); h.scale.setScalar(2.9); m.castShadow = true; g.add(m, h); g.scale.setScalar(k);
    g.position.set(x, 0, -q); root.add(g); const e = { s: q, x, g, c, k, got: [0, 0], ...o }; eggs.push(e); return e;
  };
  const row = (s, n, i) => { for (let k = 0; k < n; k++) egg(s + k * 11, clamp(eggX(s + k * 11), -7, 7), EC[i % EC.length]); };
  if (mode === 'chair') for (let s = 60, i = 0; s < LEN - 120; i++, s += 71) row(s, 5, i);
  else {
    // 숲과 들판: 하나부터 열까지 세기 / 협곡: 색깔 / 물가: 크고 작은 것 / 화산: 몇 개인지
    row(60, 5, 0); row(130, 5, 2); row(205, 5, 3); row(280, 5, 1); row(355, 5, 4); row(430, 5, 0);
    const names = Object.keys(HUES), shuffle = a => a.map(v => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
    let sideNow = side(); const flip = () => sideNow = Math.random() < .3 ? sideNow : -sideNow;
    const X = 4.6; let bag = [];
    const color = s => { if (!bag.length) bag = shuffle(names); const t = bag.pop(), o = shuffle(names.filter(n => n !== t))[0], d = flip(); const id = asks.length; asks.push({ s, id, t: 'color', c: HUES[t].c, text: t + ' 알', say: t + ' 알은 어디 있을까?' });
      for (const [n, x] of [[t, d], [o, -d]]) for (let k = 0; k < 2; k++) egg(s + k * 5, x * X, HUES[n].c, 1.25, { ask: id, ok: n === t, say: n === t ? `맞아요, ${n} 알!` : `${n} 알이네!` }); };
    const size = (s, big) => { const d = flip(), c = EC[asks.length % EC.length], id = asks.length; asks.push({ s, id, t: big ? 'big' : 'small', c, text: big ? '큰 알' : '작은 알', say: big ? '큰 알은 어디 있을까?' : '작은 알은 어디 있을까?' });
      egg(s, d * X, c, big ? 2.1 : .72, { ask: id, ok: true, say: big ? '맞아요, 큰 알!' : '맞아요, 작은 알!' }); egg(s, -d * X, c, big ? .72 : 2.1, { ask: id, ok: false, say: big ? '작은 알이네!' : '큰 알이네!' }); };
    const KO = ['', '한', '두', '세', '네'], CNT = ['', '하나', '둘', '셋', '넷'];
    const many = (s, n, o) => { const d = flip(), c = EC[asks.length % EC.length], id = asks.length; asks.push({ s, id, t: 'count', n, c, text: KO[n] + ' 개', say: `알이 ${KO[n]} 개 있는 쪽은?` });
      for (const [m, x] of [[n, d], [o, -d]]) for (let k = 0; k < m; k++) egg(s + (k > 1 ? 2.2 : 0), x * X + (m === 1 || (m === 3 && k === 2) ? 0 : (k % 2 ? .95 : -.95)), c, .85, { ask: id, ok: m === n, one: k === 0, say: m === n ? `맞아요! ${CNT.slice(1, n + 1).join(', ')}!` : `${CNT[m]}!` }); };
    color(565); row(605, 3, 1); color(705); color(775); row(815, 3, 0); color(895); row(925, 2, 2); color(1015); color(1080);
    size(1130, true); row(1160, 3, 3); size(1285, false); size(1350, true); row(1440, 3, 4); size(1530, false); size(1600, true);
    many(1670, 2, 1); many(1735, 1, 3); row(1840, 5, 0); many(1965, 3, 1); many(2035, 2, 4); row(2065, 2, 1); many(2165, 3, 2);
    row(2230, 5, 2); row(2305, 5, 3); row(2380, 5, 4); row(2455, 5, 0);
  }
  // 공룡들
  const add = (name, s, x, o = {}) => { const g = makeDino(name); g.scale.setScalar(o.k ?? 1); g.position.set(x, 0, -s); g.rotation.y = o.r ?? 0; root.add(g); const d = { name, s, x, g, walk: o.walk ?? 0, gait: o.gait ?? (o.walk ? 1 : 0), label: o.label !== false, y: o.y, act: o.act, said: false }; dinos.push(d); return d; };
  add('트리케라톱스', 130, 15, { r: .7, walk: 2.5 }); add('트리케라톱스', 146, 20, { r: .5, k: .6, walk: 2.5, label: false });
  add('브라키오사우루스', 300, -24, { r: -1.0, k: 1.25 }); add('브라키오사우루스', 335, 27, { r: 1.4, k: 1.05, label: false }); add('브라키오사우루스', 385, -30, { r: -2, k: .8, label: false });
  add('파라사우롤로푸스', 440, 13.5, { r: 0, walk: 12, gait: 2 }); add('파라사우롤로푸스', 446, -14, { r: 0, walk: 12.6, gait: 2.1, label: false }); add('파라사우롤로푸스', 462, 17, { walk: 11.5, gait: 2, k: .8, label: false });
  add('스테고사우루스', 660, -12.5, { r: -.6, walk: 1.5 }); add('스테고사우루스', 676, -13.5, { r: -.4, k: .55, walk: 1.5, label: false });
  for (let i = 0; i < 6; i++) add('프테라노돈', 830 + i * 9, (i - 2.5) * 6, { r: .2, walk: 9, y: 11 + (i % 3) * 3, k: 1.1, label: i === 0 });
  add('안킬로사우루스', 960, 13, { r: .9, walk: 1.2, k: 1.1 });
  add('플레시오사우루스', 1230, -17, { r: -.5, walk: 3, y: -.5, k: 1.2, gait: 0 }); add('플레시오사우루스', 1256, 19, { r: .6, walk: 3, y: -.5, k: .8, gait: 0, label: false });
  add('브라키오사우루스', 1380, 26, { r: 1.2, k: 1.2, y: -.9 }); add('파라사우롤로푸스', 1500, -14, { r: .2, walk: 5, gait: 1.4, y: -.6, label: false }); add('파라사우롤로푸스', 1512, -17, { r: 0, walk: 5, gait: 1.4, y: -.6, k: .7, label: false });
  add('티라노사우루스', 1790, 30, { act: 'rex', k: 1.15 });
  add('안킬로사우루스', 2010, -27, { r: -1, label: false, y: 1 });
  for (let i = 0; i < 4; i++) add('프테라노돈', 2110 + i * 10, (i - 1.5) * 9, { walk: 8, y: 13 + i % 2 * 3, k: 1.1, label: false });
  ['트리케라톱스', '스테고사우루스', '파라사우롤로푸스', '트리케라톱스', '안킬로사우루스', '파라사우롤로푸스'].forEach((n, i) => add(n, 2330 + i * 34, (i % 2 ? 1 : -1) * (15 + i % 3 * 3), { r: (i % 2 ? 1 : -1) * .9, k: i % 3 === 2 ? .7 : 1, label: false }));
  ['트리케라톱스', '브라키오사우루스', '스테고사우루스', '파라사우롤로푸스', '안킬로사우루스', '트리케라톱스', '티라노사우루스'].forEach((n, i) => { const a = -1.25 + i * .417; add(n, LEN + 14 + Math.cos(a) * 16, Math.sin(a) * 19, { r: Math.PI - a, k: n === '브라키오사우루스' ? .5 : n === '티라노사우루스' ? .5 : .62, act: 'party', label: false }); });
  // 둥지와 무지개
  const nest = new THREE.Group(); nest.position.set(0, 0, -LEN - 16);
  const nm = new THREE.Mesh(geo('nest', () => mergeGeometries(Array.from({ length: 230 }, (_, i) => { const a = i * 2.39996, r = 3.5 + (hash(i, 1) - .5) * 1.7, L = 1.6 + hash(i, 2) * 1.8, g = new THREE.CylinderGeometry(.035, .06, L, 6, 2); g.rotateZ(Math.PI / 2 + (hash(i, 3) - .5) * .7); g.rotateY(-a + Math.PI / 2 + (hash(i, 4) - .5) * .8); g.translate(Math.cos(a) * r, .1 + hash(i, 5) * 1.25 * (1 - Math.abs(r - 3.6) / 1.3), Math.sin(a) * r); return tint(g, ['#8a6540', '#6b4a2c', '#a57d4e'][i % 3]); }))), M.bark); nm.castShadow = nm.receiveShadow = true; nest.add(nm);
  EC.concat(EC.slice(0, 3)).forEach((c, i) => { const m = new THREE.Mesh(eg, eggMat(c)); const a = i / 7 * 6.28; m.scale.setScalar(1.7); m.position.set(i === 7 ? 0 : Math.cos(a) * 1.9, i === 7 ? 2.2 : 1.2, i === 7 ? 0 : Math.sin(a) * 1.9); nest.add(m); });
  root.add(nest);
  { const m = new THREE.Mesh(geo('bow', () => new THREE.RingGeometry(62, 78, 96, 1, 0, Math.PI)), BOW); m.position.set(0, -6, -LEN - 120); root.add(m); }
  // 길 위의 것들: 물웅덩이, 덤불, 하늘길에선 구름
  for (const e of track.filter(e => e.t === 'S')) {
    const z = ZONES.findIndex((q, i) => e.s < (ZONES[i + 1] ?? 1e9));
    for (let k = 0; k < 4; k++) things.push({ s: e.s + 6 + k * 7, x: 0, t: fly ? 'cloud' : ['puddle', 'boulder', 'splash', 'burst', 'puddle'][z] });
  }
  for (let s = 95; s < LEN - 100; s += R(38, 60)) { const w = weights(s), x = clamp(eggX(s) + side() * R(4, 7), -8, 8); if (!fly) things.push({ s, x, t: w[2] > .5 ? 'splash' : w[3] > .5 ? 'rockhit' : 'bush' }); else things.push({ s, x, t: 'cloud' }); }
  for (const t of things) {
    let m; const group = (k, s) => { const g = new THREE.Group(); for (const [a, b] of prop(k)) { const q = new THREE.Mesh(a, b); q.castShadow = q.receiveShadow = true; g.add(q); } g.scale.setScalar(s); return g; };
    if (t.t === 'puddle') { m = new THREE.Mesh(geo('puddle', () => new THREE.PlaneGeometry(2, 2, 1, 1).rotateX(-Math.PI / 2)), PUD); m.scale.set(7.5, 1, 2.6); m.position.set(0, .07, -t.s); m.renderOrder = 1; }
    if (t.t === 'bush') { m = group('bush', .95); m.position.set(t.x, -.1, -t.s); }
    if (t.t === 'rockhit') { m = group('crystal', .75); m.position.set(t.x, 0, -t.s); }
    if (t.t === 'cloud') { m = new THREE.Group(); for (let k = 0; k < 6; k++) { const p = new THREE.Sprite(CLOUDS); p.scale.setScalar(R(3, 4.6)); p.position.set((k - 2.5) * .8 + R(-.3, .3), R(-.5, .6), R(-.6, .6)); m.add(p); } m.position.set(t.x, 5.4, -t.s); }
    if (t.t === 'boulder') { m = group('rockO', 1.5); t.d = side(); m.position.set(t.d * 14, 18, -t.s - 5); }
    if (m) { t.m = m; root.add(m); }
  }
  return { root, secs, eggs, asks, dinos, things, track, kind, dispose() { root.traverse(o => { if (o.userData.own) o.geometry.dispose(); if (o.userData.inst) o.dispose(); }); } };
}
export const HUES = { 노란: { c: '#ffd22e' }, 빨간: { c: '#ff4f4f' }, 파란: { c: '#3f8cff' }, 초록: { c: '#3fcf6b' }, 보라: { c: '#a66bff' } };
const EGG = {}, eggMat = c => { if (EGG[c]) return EGG[c]; const m = EGG[c] = mat('EGG', { envMapIntensity: 1.3, emissive: c, emissiveIntensity: .16 }); m.color.set(c); return m; };
const HAL = {}, haloMat = c => HAL[c] || (HAL[c] = bendSprite(new THREE.SpriteMaterial({ map: TEX.soft, color: col(c).lerp(col('#fff3c0'), .5), transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })));
function bendSprite(m) { m.onBeforeCompile = s => { s.uniforms.uBend = U.uBend; s.uniforms.uCamZ = U.uCamZ; s.vertexShader = 'uniform vec2 uBend;uniform float uCamZ;\n' + s.vertexShader.replace('vec4 mvPosition = modelViewMatrix[ 3 ];', 'vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;'); }; return m; }
const MIST = bendSprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, opacity: .34, depthWrite: false })), CLOUDS = bendSprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, opacity: .85, depthWrite: false, color: new THREE.Color(1.7, 1.7, 1.75) }));
export { MIST };
const SKYF = `vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }`;
const WATER = shader({ transparent: true, fragmentShader: SKYF + `
  void main(){ vec2 p = vP.xz; float ax = abs(p.x); vec2 q = p * .035, e = vec2(.004, 0.); float t = uTime * .02;
    #define W(o) (texture2D(uN, (q + o) * 1. + vec2(t, t * 1.7)).r * .6 + texture2D(uN, (q + o).yx * 2.7 + vec2(-t * 2.1, t * 1.3)).r * .3 + texture2D(uN, (q + o) * 7. + vec2(t * 3., -t * 4.)).r * .1)
    float w0 = W(vec2(0.)); vec3 n = normalize(vec3((w0 - W(e.xy)) * 5.5, 1., (w0 - W(e.yx)) * 5.5));
    vec3 v = normalize(cameraPosition - vP), r = reflect(-v, n); r.y = abs(r.y); float F = .03 + .97 * pow(1. - max(0., dot(n, v)), 5.); F = min(F, .8);
    float bank = smoothstep(19., 26., ax + (w0 - .5) * 9.);
    float ca = texture2D(uN, p * .075 + n.xz * .6 + t).g * texture2D(uN, p * .083 - n.xz * .5 - t * 1.4).g; ca = pow(1. - ca, 7.) * 1.7;
    vec3 deep = mix(vec3(.012, .16, .19), vec3(.05, .30, .28), bank) * (.6 + dot(uSunC, vec3(.3)) * .55); vec3 c = deep + vec3(.5, .75, .6) * ca * .2;
    c = mix(c, skyc(r) * .95, F); vec3 sd = normalize(vec3(.42, .36, -.83)); c += uSunC * (pow(max(0., dot(r, sd)), 700.) * 3.2 + pow(max(0., dot(r, sd)), 60.) * .05);
    float fo = smoothstep(.62, .74, texture2D(uN, p * .12 + vec2(t * 2., 0.)).r + bank * .24 + (w0 - .5) * .5) * smoothstep(.3, .8, bank + .25); c = mix(c, vec3(.92, .97, .96) * (.5 + uSunC.g * .5), fo * .7);
    gl_FragColor = vec4(c, mix(.86, .7, bank) + F * .2 + fo * .3); //FOG
  }` });
const LAVA = shader({ fragmentShader: `
  void main(){ vec2 p = vP.xz * vec2(.05, .032) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }` });
const FALL = shader({ transparent: true, depthWrite: false, fragmentShader: `
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(1. - vUv.y, 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }` });
const PUD = shader({ transparent: true, depthWrite: false, fragmentShader: SKYF + `
  void main(){ vec2 u = vUv * 2. - 1.; float n = texture2D(uN, vP.xz * .06).r; float m = smoothstep(1., .72, length(u) + (n - .5) * 1.1); vec3 v = normalize(cameraPosition - vP); vec3 r = reflect(-v, normalize(vec3((texture2D(uN, vP.xz * .2 + uTime * .02).r - .5) * .12, 1., 0.))); float F = .08 + .9 * pow(1. - max(0., v.y), 4.); vec3 c = mix(vec3(.13, .095, .06), skyc(abs(r)) * .8 + .08, F * .75); gl_FragColor = vec4(c, m * .92); //FOG
  }` });
const BOW = shader({ transparent: true, depthWrite: false, fog: false, fragmentShader: `
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }` });
