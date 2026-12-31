import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { U, mat, shader, cards, tint, TEX, FOG, lerp, clamp, ss, hash, noise, fbm, col } from './gfx.js';
import { surface, chain } from './beast.js';
export { lerp, clamp, ss };
export const LOOK = [
  { top: '#1f5fb8', hor: '#9cc6e6', sun: '#ffedc9', si: 3.6, gnd: '#4d5b2c', env: .75, cov: .4, g: '#5f7d2a', rock: '#7d7566', path: '#a98a5c', fog: 330 },
  { top: '#2b62ad', hor: '#eac79a', sun: '#ffe0b4', si: 4.0, gnd: '#8a5a34', env: .7, cov: .33, g: '#a07a48', rock: '#ad6c45', path: '#c2996c', fog: 340 },
  { top: '#1c69ae', hor: '#b5e0e2', sun: '#fff0cf', si: 3.6, gnd: '#4a6b50', env: .8, cov: .4, g: '#567a30', rock: '#6b7270', path: '#a8966a', fog: 330 },
  { top: '#33202c', hor: '#bd6038', sun: '#ffb488', si: 3.8, gnd: '#4a2a22', env: .95, cov: .56, g: '#3c3230', rock: '#3a3032', path: '#6f5c52', fog: 300 },
  { top: '#2c3a78', hor: '#efb490', sun: '#ffd2a4', si: 3.5, gnd: '#54502f', env: .75, cov: .42, g: '#5f8232', rock: '#7c6c60', path: '#b39672', fog: 340 },
].map(l => Object.fromEntries(Object.entries(l).map(([k, v]) => [k, typeof v === 'string' ? col(v) : v])));
const M = {
  ground: mat('GROUND'), rockO: mat('ROCK', { moss: .25, mossC: '#8f7a42' }), rockG: mat('ROCK', { moss: 1 }), rockD: mat('ROCK'), strata: mat('ROCK', { moss: .8, mossC: '#6f7a38' }), bark: mat('BARK'), plant: mat('CLOTH', { roughness: .7 }), fruit: mat('CLOTH', { roughness: .6, sway: .012 }), egg: mat('EGG'),
  leaves: mat('CARD', { map: TEX.leaves, alphaTest: .42, side: THREE.DoubleSide, sway: .012 }), frond: mat('CARD', { map: TEX.frond, alphaTest: .4, side: THREE.DoubleSide, sway: .012 }), blade: mat('CARD', { map: TEX.blade, alphaTest: .4, side: THREE.DoubleSide, sway: .012 }), fern: mat('CARD', { map: TEX.fern, alphaTest: .4, side: THREE.DoubleSide, sway: .04 }),
  grass: mat('CARD', { map: TEX.grass, alphaTest: .4, side: THREE.DoubleSide, sway: .09 }), flowers: mat('CARD', { map: TEX.flowers, alphaTest: .4, side: THREE.DoubleSide, sway: .06 }),
  crystal: new THREE.MeshStandardMaterial(), coral: mat('HORN', { roughness: .55, emissive: '#ffffff', emissiveIntensity: .0 }), kelp: mat('CARD', { map: TEX.kelp, alphaTest: .35, side: THREE.DoubleSide, sway: .035 }), fan: mat('CARD', { map: TEX.fan, alphaTest: .35, side: THREE.DoubleSide, sway: .03 }),
};
M.crystal = mat('HORN', { emissive: '#ff5a1a', emissiveIntensity: .9, roughness: .2 });

// ---------- 소품. 각 소품은 [모양, 재질] 목록
const rnd = (() => { let s = 7; const f = (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (b - a) * s / 2147483647; }; return f; })();
let LQ = 0; // 멀리 있는 소품은 거친 모양으로 바꿔 그린다
const tube = (pts, c) => tint(surface(chain(pts, 0, .15), Math.max(.05, pts[0][3] * .28) * (LQ ? 2 : 1), () => new THREE.Color(1, 1, 1)), c);
const canopy = blobs => { const L = [], z = LQ ? 1.5 : 1; for (const [bx, by, bz, r, N] of blobs) for (let i = 0, n = Math.ceil(N * (LQ ? .36 : 1)); i < n; i++) { const u = rnd(-.55, 1), a = rnd(0, 6.283), q = Math.sqrt(1 - u * u), d = [q * Math.cos(a), u, q * Math.sin(a)], k = r * rnd(.72, 1.02), y = by + d[1] * k * .8; L.push({ p: [bx + d[0] * k, y, bz + d[2] * k], r: [rnd(0, 6.28), rnd(-.9, .9), rnd(0, 6.28)], w: r * z * rnd(.95, 1.35), h: r * z * rnd(.95, 1.35), mid: 1, n: [d[0], d[1] * .9 + .35, d[2]], c: .5 + .62 * ss(-.6, .9, d[1]) * rnd(.85, 1.1) }); } return cards(L); };
const trunk = (h, r, lean, c) => tube([[0, -.4, 0, r * 1.7], [lean * .1, h * .12, 0, r * 1.05], [lean * .4, h * .5, .1, r * .8], [lean, h, 0, r * .5]], c);
const PROP = {
  tree: () => [[mergeGeometries([trunk(6.2, .42, .5, '#6b5138'), tube([[.25, 3.6, 0, .2], [1.8, 5.8, .5, .1]], '#6b5138'), tube([[.2, 4, 0, .18], [-1.6, 6.2, -.4, .09]], '#6b5138')]), M.bark], [canopy([[.4, 7.8, 0, 2.3, 46], [2.1, 6.7, .6, 1.7, 30], [-1.7, 7.0, -.5, 1.8, 32], [.3, 6.6, 1.9, 1.5, 24], [.2, 6.5, -1.9, 1.5, 24]]), M.leaves]],
  tall: () => [[mergeGeometries([trunk(11, .5, -.6, '#5d4a36'), tube([[-.4, 7.5, 0, .2], [1.6, 9.8, .4, .1]], '#5d4a36')]), M.bark], [canopy([[-.5, 13, 0, 2.6, 52], [1.6, 11.2, .4, 1.9, 34], [-2.4, 11.4, -.4, 1.9, 34], [-.4, 10.4, 1.8, 1.6, 24]]), M.leaves]],
  // 마디진 줄기 끝에 넓은 잎이 별처럼 퍼지고 가운데 주황 열매가 달린 야자
  palm: () => { const L = [], P = [], F = [], one = (x0, x, h, k, z) => { P.push(tint(surface(chain([[x0, -.4, 0, .44 * k], [x0 + (x - x0) * .12, h * .14, z * .1, .29 * k], [x0 + (x - x0) * .5, h * .55, z * .5, .24 * k], [x, h, z, .2 * k]], 0, .15), LQ ? .2 : .085, () => new THREE.Color(1, 1, 1)), '#8a7466', (a, y) => .72 + .42 * Math.pow(Math.abs(Math.sin(y * 5.2)), .5)));
    for (let i = 0, n = LQ ? 8 : 13; i < n; i++) { const u = i / n; L.push({ p: [x, h, z], r: [i * 2.399 + x, -lerp(.5, 1.75, u), rnd(-.2, .2)], w: rnd(1.15, 1.4) * k * (LQ ? 1.25 : 1), h: rnd(2.7, 3.4) * k, seg: LQ ? 2 : 6, droop: lerp(.3, .5, u), fold: .13, up: .5, shade: .6, c: lerp(1.12, .72, u) }); }
    for (let i = 0; i < (LQ ? 1 : 9); i++) { const g = new THREE.SphereGeometry(LQ ? .36 * k : .17 * k, LQ ? 6 : 9, LQ ? 5 : 7), a = i * 2.4, r = LQ ? 0 : .24 * Math.sqrt(i / 9) * k; g.translate(x + Math.cos(a) * r, h + .2 * k - r * .4, z + Math.sin(a) * r); F.push(tint(g, i % 2 ? '#d9761e' : '#e8982c')); } };
    one(0, 1.3, 7.8, 1, .1); one(.3, -1.5, 5.6, .8, .5); return [[mergeGeometries(P), M.bark], [cards(L), M.blade], [mergeGeometries(F), M.fruit]]; },
  // 파인애플 같은 비늘 줄기의 소철
  cycad: () => { const L = [], T = new THREE.CylinderGeometry(.42, .52, 2.3, LQ ? 12 : 48, LQ ? 5 : 40, true), p = T.attributes.position, sc = (x, y, z) => { const u = Math.atan2(z, x) / 6.2832 * 9, v = y * 2.1; return Math.pow(Math.abs(Math.sin((u + v) * 3.1416) * Math.sin((u - v) * 3.1416)), .55); }; if (!LQ) for (let i = 0; i < p.count; i++) { const k = .92 + .24 * sc(p.getX(i), p.getY(i), p.getZ(i)); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } T.computeVertexNormals(); tint(T, '#a98a3c', (x, y, z) => LQ ? .75 : .3 + .8 * sc(x, y, z)); T.translate(0, 1, 0);
    const F = new THREE.SphereGeometry(.5, LQ ? 7 : 20, LQ ? 5 : 14); F.scale(1, .75, 1); tint(F, '#d99a34', (x, y, z) => .6 + .55 * noise(x * 9 + 4, z * 9 + y * 9)); F.translate(0, 2.2, 0);
    for (let i = 0, n = LQ ? 10 : 20; i < n; i++) { const u = i / n; L.push({ p: [0, 2.25, 0], r: [i * 2.399, -lerp(.25, 1.5, u), rnd(-.2, .2)], w: LQ ? 1.4 : 1.1, h: rnd(2.7, 3.4), seg: LQ ? 3 : 6, droop: lerp(.35, .55, u), fold: .1, up: .5, shade: .55, c: lerp(1.1, .7, u) }); }
    return [[mergeGeometries([T, F]), M.plant], [cards(L), M.frond]]; },
  fern: () => { const L = []; for (let i = 0; i < (LQ ? 7 : 13); i++) L.push({ p: [0, .02, 0], r: [i * 2.399, lerp(-.25, -1.0, i / (LQ ? 7 : 13)), 0], w: LQ ? .9 : .62, h: rnd(1.3, 1.9), seg: LQ ? 2 : 4, droop: .55, fold: .1, up: .6, shade: .4, c: rnd(.8, 1.15) }); return [[cards(L), M.fern]]; },
  grass: () => { const L = []; for (let i = 0; i < 6; i++) L.push({ p: [rnd(-.8, .8), -.06, rnd(-.8, .8)], r: [i * 1.05 + rnd(-.4, .4), rnd(-.85, -.25), 0], w: rnd(1.1, 1.6), h: rnd(.6, 1.05), n: [0, 1, 0], shade: .78, c: 1 }); return [[cards(L), M.grass]]; },
  flowers: () => { const L = []; for (let i = 0; i < 3; i++) L.push({ p: [rnd(-.4, .4), -.05, rnd(-.4, .4)], r: [i * 1.05 + rnd(-.2, .2), rnd(-.12, .12), 0], w: 1.5, h: rnd(.95, 1.25), n: [0, 1, 0], shade: .6, c: 1 }); return [[cards(L), M.flowers]]; },
  reed: () => { const L = []; for (let i = 0; i < 7; i++) L.push({ p: [rnd(-.5, .5), 0, rnd(-.5, .5)], r: [rnd(0, 6.28), rnd(-.12, .12), 0], w: 1.1, h: rnd(1.6, 2.6), n: [0, 1, .2], shade: .5, c: .9 }); return [[cards(L), M.grass]]; },
  lily: () => { const a = []; for (let i = 0; i < 5; i++) { const g = new THREE.CircleGeometry(rnd(.4, .85), 26, .25, 5.75); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let k = 1; k < p.count; k++) p.setY(k, .05); g.computeVertexNormals(); g.rotateY(rnd(0, 6)); g.translate(rnd(-1.7, 1.7), .02 + i * .006, rnd(-1.7, 1.7)); a.push(tint(g.toNonIndexed(), i % 2 ? '#3f6b2c' : '#527c34')); } for (let k = 0; k < 14; k++) { const g = new THREE.SphereGeometry(.2, 10, 8); g.scale(.34, .22, 1); g.translate(0, 0, .17); g.rotateX(k < 8 ? -.35 : -.95); g.rotateY(k * (k < 8 ? .785 : 1.05)); g.translate(.2, .16, .1); a.push(tint(g.toNonIndexed(), k < 8 ? '#f3a9c4' : '#fbe0ea')); } return [[mergeGeometries(a), M.plant]]; },
  cactus: () => [[tint(surface([...chain([[0, -.3, 0, .34], [0, 3, 0, .32], [0, 3.3, 0, .2]], 0, .1), ...chain([[0, 1.3, 0, .2], [.85, 1.5, 0, .22], [.9, 2.6, 0, .19]], 0, .1), ...chain([[0, 1.7, 0, .18], [-.7, 1.9, .1, .18], [-.75, 2.7, .1, .15]], 0, .1)], .07, () => new THREE.Color(1, 1, 1)), '#5e7d45', (x, y, z) => .72 + .34 * Math.abs(Math.sin(Math.atan2(z, x) * 7))), M.plant]],
  dead: () => [[mergeGeometries([trunk(5.5, .3, .8, '#2c2422'), tube([[.3, 2.6, 0, .15], [1.9, 4.6, .5, .05]], '#2c2422'), tube([[.35, 3.2, 0, .13], [-1.1, 4.9, -.6, .05]], '#2c2422'), tube([[.7, 4.8, 0, .1], [1.0, 6.4, -.7, .03]], '#2c2422')]), M.bark]],
  bush: () => [[canopy([[0, .75, 0, 1.0, 40], [.8, .5, .2, .7, 22], [-.75, .5, -.1, .72, 22]]), M.leaves], [mergeGeometries(Array.from({ length: LQ ? 10 : 22 }, (_, i) => { const a = i * 2.4, g = new THREE.SphereGeometry(.09, LQ ? 5 : 10, LQ ? 4 : 7); g.translate(Math.cos(a) * rnd(.6, 1.25), rnd(.5, 1.35), Math.sin(a) * rnd(.6, 1)); return tint(g, '#c7262e'); })), M.egg]],
  coralA: () => { const c = [], br = (x, y, z, dx, dz, L, r, n) => { const X = x + dx * L, Y = y + L * rnd(.75, 1), Z = z + dz * L; c.push(...chain([[x, y, z, r], [X, Y, Z, r * .72]], 0, .07)); if (n) for (let i = 0; i < (LQ ? 2 : 3); i++) { const a = rnd(0, 6.28); br(X, Y, Z, Math.cos(a) * .75, Math.sin(a) * .75, L * .74, r * .74, n - 1); } else c.push({ a: [X, Y, Z], b: [X, Y + .05, Z], ra: r * .95, rb: r * .95, w: 1, k: .05, bone: 0 }); }; for (let i = 0; i < 3; i++) { const a = i * 2.1; br(Math.cos(a) * .15, -.2, Math.sin(a) * .15, Math.cos(a) * .4, Math.sin(a) * .4, .85, .17, 2); } return [[tint(surface(c, LQ ? .13 : .065, () => new THREE.Color(1, 1, 1)), '#ffffff', (x, y) => .55 + .5 * ss(0, 2, y)), M.coral]]; },
  coralB: () => { const g = new THREE.SphereGeometry(1.1, LQ ? 18 : 48, LQ ? 12 : 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + .055 * Math.sin((noise(x * 2 + 4, z * 2 + y * 2) * 9 + x * 3) * 3.2) + (noise(x * 1.4 + 9, z * 1.4) - .5) * .3; p.setXYZ(i, x * f, Math.max(-.2, y * f * .72), z * f); } g.computeVertexNormals(); return [[tint(g, '#ffffff', (x, y) => .55 + .5 * y), M.coral]]; },
  coralC: () => [[tint(surface(Array.from({ length: 6 }, (_, i) => { const a = i * 1.9, r = i ? .55 : 0, h = 1 + hash(i, 9) * 1.5; return [...chain([[Math.cos(a) * r, -.2, Math.sin(a) * r, .2], [Math.cos(a) * r * 1.25, h, Math.sin(a) * r * 1.25, .3]], 0, .08), { a: [Math.cos(a) * r * 1.25, h - .3, Math.sin(a) * r * 1.25], b: [Math.cos(a) * r * 1.3, h + .5, Math.sin(a) * r * 1.3], ra: .17, rb: .22, w: 1, k: .05, cut: true, bone: 0 }]; }).flat(), LQ ? .13 : .07, () => new THREE.Color(1, 1, 1)), '#ffffff', (x, y) => .5 + .3 * y), M.coral]],
  fan: () => [[cards(Array.from({ length: 3 }, (_, i) => ({ p: [rnd(-.25, .25), -.1, rnd(-.2, .2)], r: [i * 1.1 + rnd(-.3, .3), rnd(-.15, .15), 0], w: rnd(2, 2.6), h: rnd(1.9, 2.5), shade: .6, c: 1 }))), M.fan]],
  kelp: () => { const L = []; for (let i = 0; i < (LQ ? 3 : 6); i++) L.push({ p: [rnd(-.7, .7), -.1, rnd(-.7, .7)], r: [rnd(0, 6.28), rnd(-.1, .1), 0], w: LQ ? 1.1 : .8, h: rnd(4.5, 8), seg: 5, droop: .12, shade: .55, c: rnd(.9, 1.2) }); return [[cards(L), M.kelp]]; },
  shell: () => [[mergeGeometries([0, 1, 2].map(k => { const a = k * 2.2, g = new THREE.CylinderGeometry(.42, .42, .16, 5); g.dispose(); const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.283, r = .26 + .24 * Math.pow(Math.abs(Math.cos(t * 2.5)), 1.4); i ? s.lineTo(Math.cos(t) * r * 1.4, Math.sin(t) * r * 1.4) : s.moveTo(r * 1.4, 0); } const e = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .06, bevelThickness: .07, bevelSegments: 3, curveSegments: 4 }); e.rotateX(-Math.PI / 2); e.translate(Math.cos(a) * 1.3, .1, Math.sin(a) * 1.3); return tint(e, ['#ff8a3a', '#ff5d7a', '#ffd04a'][k]); })), M.coral]],
  crystal: () => [[mergeGeometries(Array.from({ length: 7 }, () => { const h = rnd(.9, 2.4), g = new THREE.CylinderGeometry(0, rnd(.16, .3), h, 6, 1); g.translate(0, h / 2, 0); const n = g.toNonIndexed(); n.computeVertexNormals(); n.rotateX(rnd(-.5, .5)); n.rotateZ(rnd(-.5, .5)); n.translate(rnd(-.6, .6), -.1, rnd(-.6, .6)); return tint(n, '#ff9a52'); })), M.crystal]],
};
const stone = (seed, flat, c, strata) => () => { const g = new THREE.IcosahedronGeometry(1, LQ ? 3 : 9), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = .62 + fbm(v.x * 1.3 + seed, v.y * 1.3 + v.z * 1.7 + seed) * .8; v.multiplyScalar(f); v.y = Math.max(v.y * flat, -.4); p.setXYZ(i, v.x, v.y, v.z); } const q = g; q.computeVertexNormals(); const m = new Map(), n = q.attributes.normal, key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(a => a.toFixed(3)).join(); for (let i = 0; i < p.count; i++) { const k = key(i), a = m.get(k) || [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); m.set(k, a); } for (let i = 0; i < p.count; i++) { v.set(...m.get(key(i))).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return [[tint(q, c), strata]]; };
Object.assign(PROP, { rockO: stone(1, .8, '#b8713f', M.rockO), rockD: stone(4, .9, '#4b3f40', M.rockD), rockG: stone(8, .7, '#85806f', M.rockG),
  pillar: () => { const rows = 46, seg = 30, pos = [], cc = [], idx = [], H = 24, C = ['#c98350', '#a9572f', '#d49b63', '#8f4a2b', '#bf6f42'].map(col); for (let j = 0; j <= rows; j++) { const u = j / rows, y = u * H - 1, b = Math.floor(u * 17 + noise(u * 6, 1) * 2), R = (2.5 - u * .7 + hash(b, 4) * .75) * (j === rows ? .02 : 1); for (let i = 0; i <= seg; i++) { const a = i / seg * 6.2832, r = R * (.84 + noise(Math.cos(a) * 1.7 + 5, Math.sin(a) * 1.7 + 5 + y * .05) * .5); pos.push(Math.cos(a) * r, y, Math.sin(a) * r); const k = C[((b % 5) + 5) % 5]; cc.push(k.r, k.g, k.b); } } for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i; idx.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); g.computeVertexNormals(); return [[g, M.strata]]; } });
const PC = {}, NOLOD = ['shell', 'fan', 'grass', 'flowers', 'reed', 'lily', 'crystal', 'pillar'];
const prop = k => { if (PC[k]) return PC[k]; const hi = PROP[k](); if (!NOLOD.includes(k)) { LQ = 1; PROP[k]().forEach(([g], i) => { hi[i][0].userData.low = g; }); LQ = 0; } return PC[k] = hi; };
const G = {}; const geo = (k, f) => G[k] || (G[k] = f());
const USED = ['tree', 'tall', 'palm', 'cycad', 'fern', 'grass', 'flowers', 'bush', 'cactus', 'dead', 'rockO', 'rockG', 'rockD', 'pillar', 'coralA', 'coralB', 'coralC', 'fan', 'kelp', 'shell'];
export const warm = USED.map(k => () => prop(k));


// ---------- 섬. 3m 간격 높이 그림 한 장에서 땅, 부딪힘, 물가를 모두 만든다
export const SZ = 2880, HALF = SZ / 2, STEP = 3, N = SZ / STEP + 1, CEIL = 430;
export const DEEP = -60;
const H = new Float32Array(N * N).fill(DEEP);
const spline = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'); return c.getSpacedPoints(n); };
export const RIVER = spline([[-1420, -300], [-1080, -470], [-800, -540], [-480, -410], [-200, -560], [80, -430], [330, -600], [640, -540], [880, -740], [1000, -1060], [1060, -1420]], 260);
const BRANCH = spline([[0, -130], [-20, -230], [35, -340], [80, -430]], 40);
// 협곡까지의 거리는 12m 간격으로 미리 재 둔다
const DN = 241, DG = new Float32Array(DN * DN), DM = new Float32Array(DN * DN); for (const [A, P] of [[DG, [...RIVER, ...BRANCH]], [DM, RIVER]]) { for (let j = 0; j < DN; j++) for (let i = 0; i < DN; i++) { const x = i * 12 - HALF, z = j * 12 - HALF; let d = 1e9; for (const p of P) { const q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) d = q; } A[j * DN + i] = Math.sqrt(d); } }
const bil = (A, n, st, x, z) => { const u = clamp((x + HALF) / st, 0, n - 1.001), v = clamp((z + HALF) / st, 0, n - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = j * n + i; return (A[o] * (1 - a) + A[o + 1] * a) * (1 - b) + (A[o + n] * (1 - a) + A[o + n + 1] * a) * b; };
export const river = (x, z) => bil(DG, DN, 12, x, z);
export const ground = (x, z) => Math.abs(x) >= HALF || Math.abs(z) >= HALF ? DEEP : bil(H, N, STEP, x, z);
export const VOLC = [790, 330], LAG = [-640, 380], SNOW = [-300, 880], FLOW = [330, 690];
const dist = (x, z, p) => Math.hypot(x - p[0], z - p[1]);
// 자리마다 어떤 땅인지: 협곡, 화산, 눈산, 꽃 들판, 호수
export function biome(x, z) { const dr = river(x, z); return { dr, can: 1 - ss(165, 222, bil(DM, DN, 12, x, z) + (fbm(x * .009 + 40, z * .009) - .5) * 120), vol: 1 - ss(290, 440, dist(x, z, VOLC)), snow: 1 - ss(250, 380, dist(x, z, SNOW)), flow: 1 - ss(210, 330, dist(x, z, FLOW)), lag: 1 - ss(230, 330, dist(x, z, LAG)) }; }
function land(x, z) {
  const r = Math.hypot(x, z), b = biome(x, z), n1 = fbm(x * .0035 + 30, z * .0035 + 80), cr = r + (n1 - .5) * 520 - b.snow * 190 - b.vol * 90, coast = 1 - ss(960, 1150, cr);
  const reef = fbm(x * .013 + 60, z * .013 + 20), bed = lerp(-17, DEEP + 6, ss(1090, 1330, r + (n1 - .5) * 160)) + (reef - .5) * 26 + ss(.62, .72, noise(x * .02 + 3, z * .02)) * 11;
  if (coast <= 0) return Math.min(-13, bed);
  const n2 = fbm(x * .012 + 9, z * .012 + 4);
  let h = 6 + n1 * 20 + n2 * 11 + ss(.5, .75, n1) * 26 * n2;
  if (b.vol) { const d = dist(x, z, VOLC), a = Math.atan2(z - VOLC[1], x - VOLC[0]), rg = fbm(Math.cos(a) * 4 + 9, Math.sin(a) * 4 + d * .012), D = Math.max(d, 54); h = lerp(h, h * .5 + 262 * Math.pow(Math.max(0, 1 - D / 440), 1.45) + (rg - .5) * 52 * ss(50, 150, d) - 46 * (1 - ss(30, 54, d)), b.vol); }
  if (b.snow) { const d = dist(x, z, SNOW), q = Math.pow(Math.max(0, 1 - d / 370), .95), rd = 1 - Math.abs(fbm(x * .011 + 5, z * .011) - .5) * 4.2; h += b.snow * q * (70 + 165 * Math.max(0, rd) + n2 * 40); }
  if (b.lag) { const d = dist(x, z, LAG), a = Math.atan2(z - LAG[1], x - LAG[0]), m = ss(-.15, .35, -Math.cos(a) + (n2 - .5) * .5); h += m * 62 * ss(174, 183, d + (n2 - .5) * 14) * (1 - ss(230, 330, d)); h = lerp(h, -13 - 30 * (1 - ss(70, 160, d + (n2 - .5) * 30)) + (fbm(x * .03, z * .03) - .5) * 13, 1 - ss(162, 176, d + (n2 - .5) * 14)); }
  if (b.can) { const w = 27 + noise(x * .011 + 3, z * .011) * 21, d = b.dr + (fbm(x * .035, z * .035) - .5) * 26, top = 88 + fbm(x * .008 + 2, z * .008) * 44, p = .46 * ss(w, w + 8, d) + .16 * ss(w + 17, w + 22, d) + .38 * ss(w + 33, w + 43, d); h = lerp(h, Math.max(h, top), b.can); h = lerp(-22 + (n2 - .5) * 7, h, p); }
  return lerp(Math.min(-13, bed), h, coast);
}
export const rows = 32; // 불러오는 동안 줄 단위로 나눠 계산한다
export function bakeRows(k) { for (let j = Math.floor(N * k / rows); j < Math.floor(N * (k + 1) / rows); j++) for (let i = 0; i < N; i++) H[j * N + i] = land(i * STEP - HALF, j * STEP - HALF); }

const CELL = 40, CW = CELL * STEP, CN = SZ / CW, chunks = [], LODI = [1, 2, 4, 8].map(st => { const q = CELL / st, a = [], id = (i, j) => j * st * (CELL + 1) + i * st, S = (CELL + 1) ** 2; for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) { const p = id(i, j), r = id(i + 1, j), s = id(i, j + 1), t = id(i + 1, j + 1); (i + j) % 2 ? a.push(p, s, r, r, s, t) : a.push(p, s, t, p, t, r); }
  for (let i = 0; i < q; i++) { const e = (k, u, v, f) => { const x = S + k * (CELL + 1) + i * st, y = x + st; f ? a.push(u, v, x, v, y, x) : a.push(u, x, v, v, x, y); }; e(0, id(i, 0), id(i + 1, 0), 1); e(1, id(i, q), id(i + 1, q), 0); e(2, id(0, i), id(0, i + 1), 0); e(3, id(q, i), id(q, i + 1), 1); } return new THREE.BufferAttribute(new Uint16Array(a), 1); });
const land3 = new THREE.Group(), C1 = ['#5f7d2a', '#48631f', '#a07a48', '#3a302e', '#7f9a3c', '#eef3f8'].map(col), R1 = ['#7d7566', '#ad6c45', '#3a3032', '#6f767e'].map(col);
export { land3 as terrain };
export function bakeChunks(cj) {
  const c = new THREE.Color(), rk = new THREE.Color(), M1 = CELL + 1, VN = M1 * M1 + M1 * 4, at = (i, j) => H[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)];
  for (let ci = 0; ci < CN; ci++) {
    let hi = -99; for (let j = 0; j <= CELL; j += 2) for (let i = 0; i <= CELL; i += 2) hi = Math.max(hi, at(ci * CELL + i, cj * CELL + j)); const deep = hi < -8;
    const pos = new Float32Array(VN * 3), nor = new Int8Array(VN * 4), cc = new Uint16Array(VN * 4), rc = new Uint16Array(VN * 4), mx = new Uint8Array(VN * 4);
    for (let j = 0; j < M1; j++) for (let i = 0; i < M1; i++) {
      const I = ci * CELL + i, J = cj * CELL + j, o = j * M1 + i, x = I * STEP - HALF, z = J * STEP - HALF, y = at(I, J), dx = (at(I + 1, J) - at(I - 1, J)) / 6, dz = (at(I, J + 1) - at(I, J - 1)) / 6, l = Math.hypot(dx, 1, dz), ny = 1 / l, b = biome(x, z);
      pos.set([x, y, z], o * 3); nor.set([-dx / l * 127, ny * 127, -dz / l * 127, 0], o * 4);
      const f = ss(.42, .6, fbm(x * .006 + 11, z * .006)); c.copy(C1[0]).lerp(C1[1], f).lerp(C1[4], b.flow); c.lerp(C1[2], b.can); c.lerp(C1[3], ss(.1, .6, b.vol)); const sn = b.snow * ss(88, 120, y + (fbm(x * .03, z * .03) - .5) * 40); c.lerp(C1[5], sn); c.multiplyScalar(.82 + noise(x * .03, z * .03) * .4);
      rk.copy(R1[0]).lerp(R1[1], b.can).lerp(R1[2], b.vol).lerp(R1[3], b.snow);
      cc.set([Math.min(1, c.r) * 65535, Math.min(1, c.g) * 65535, Math.min(1, c.b) * 65535, 65535], o * 4); rc.set([rk.r * 65535, rk.g * 65535, rk.b * 65535, 65535], o * 4);
      let lv = 0; if (b.vol > .3) { const d = dist(x, z, VOLC), a = Math.atan2(z - VOLC[1], x - VOLC[0]); lv = d < 34 ? 1 : ss(.8, .97, Math.sin(a * 5 + (fbm(d * .016, 3) - .5) * 7)) * ss(40, 60, d) * (1 - ss(180, 330, d)); }
      const sand = (1 - ss(1.5, 5.5, y)) * (1 - b.can * .5) * (1 - b.vol);
      mx.set([sand * 255, clamp((1 - ny) * 2.7 + b.vol * .35 * (1 - ss(380, 440, dist(x, z, VOLC))) + (b.can > .4 ? ss(.12, .3, 1 - ny) * .3 : 0) - sn * .32, 0, 1) * 255, b.can * 255, lv * 255], o * 4);
    }
    for (let k = 0; k < 4; k++) for (let i = 0; i < M1; i++) { const s = k === 0 ? i : k === 1 ? CELL * M1 + i : k === 2 ? i * M1 : i * M1 + CELL, d = M1 * M1 + k * M1 + i; pos.set([pos[s * 3], pos[s * 3 + 1] - 9, pos[s * 3 + 2]], d * 3); for (const A of [nor, cc, rc, mx]) for (let q = 0; q < 4; q++) A[d * 4 + q] = A[s * 4 + q]; }
    const at4 = (A, n = 4) => new THREE.BufferAttribute(A, n, n === 4), B = [at4(pos, 3), at4(nor), at4(cc), at4(rc), at4(mx)], gs = LODI.map(ix => { const g = new THREE.BufferGeometry(); ['position', 'normal', 'color', 'aRock', 'aMix'].forEach((n, i) => g.setAttribute(n, B[i])); g.setIndex(ix); return g; });
    gs[0].computeBoundingSphere(); for (const g of gs) g.boundingSphere = gs[0].boundingSphere;
    const m = new THREE.Mesh(gs[3], M.ground); m.receiveShadow = true; m.renderOrder = 3; m.matrixAutoUpdate = false; m.visible = !deep; m.userData = { deep, gs, x: ci * CW - HALF + CW / 2, z: cj * CW - HALF + CW / 2, y: hi }; land3.add(m); chunks.push(m);
  }
}
export { CN };

// ---------- 구름 나라의 뜬 섬
export const ISLES = [[-60, 292, 60, 48], [70, 318, -40, 30], [-175, 306, -45, 27], [55, 344, 160, 24], [-640, 276, 40, 34], [420, 300, 520, 32]].map(([x, y, z, r]) => ({ x, y, z, r }));
export const isles = new THREE.Group();
function isleGeo(r, sd) { const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x), e = .82 + fbm(Math.cos(a) * 1.6 + sd, Math.sin(a) * 1.6 + 7) * .42, n = fbm(x * 2.6 + sd, z * 2.6 + y * 3); let k = Math.hypot(x, z); const u = k > .001 ? 1 / k : 0; if (y >= 0) { k = Math.pow(k, .6); y = y * .1 + (n - .5) * .05 * (1 - k); } else { const t = -y; k = Math.pow(1 - t, .62) * (.94 + (n - .5) * .4); y = -Math.pow(t, 1.25) * (1.0 + n * .45); } p.setXYZ(i, x * u * k * e * r, y * r, z * u * k * e * r); } g.computeVertexNormals(); return tint(g, '#8a7d6c'); }

// ---------- 공룡 떼가 사는 자리. 평평한 곳을 찾아 나무를 비워 둔다
export const HOMES = [];
export function home(x, z, r, o = {}) { // 바라는 자리 가까이에서 가장 고른 땅
  let b = 1e9, X = x, Z = z; for (let i = 0; i < 90; i++) { const a = i * 2.39996, q = Math.sqrt(i) * (o.far || 9), cx = x + Math.cos(a) * q, cz = z + Math.sin(a) * q; let lo = 1e9, hi = -1e9, st = 0; for (let k = 0; k < 12; k++) for (const f of [.35, 1]) { const A = k / 12 * 6.283, y = ground(cx + Math.cos(A) * r * f, cz + Math.sin(A) * r * f); lo = Math.min(lo, y); hi = Math.max(hi, y); } st = hi - lo + (lo < 3 ? (3 - lo) * 4 : 0) + q * .05; for (const h of HOMES) { const d = Math.hypot(h[0] - cx, h[1] - cz); if (d < h[2] + r + 10) st += (h[2] + r + 10 - d) * .8; } if (st < b) { b = st; X = cx; Z = cz; } }
  HOMES.push([X, Z, r]); return [X, Z];
}
const roomy = (x, z) => { let k = 1; for (const h of HOMES) { const dx = x - h[0], dz = z - h[1], R = h[2] + 20; if (dx < R && dx > -R && dz < R && dz > -R) k = Math.min(k, ss(h[2] + 6, h[2] + 20, Math.hypot(dx, dz)) + .02); } return k; };

// ---------- 나무와 풀: 가까운 것은 자세히, 멀수록 단순하게 한꺼번에 그린다
const BC = 120, BN = SZ / BC, bucket = {}, pools = [];
const rs = (() => { let s = 424243; return (a = 0, b = 1) => { s = (s * 48271) % 2147483647; return a + (b - a) * s / 2147483647; }; })();
const m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), v3 = new THREE.Vector3(), s3 = new THREE.Vector3();
const item = (x, y, z, k, R = rs) => { const a = new Float32Array(19); m4.compose(v3.set(x, y, z), qt.setFromAxisAngle(UP, R(0, 6.28)), s3.set(k, k * R(.88, 1.15), k)).toArray(a); const j = R(.76, 1.16), h = R(-.09, .09); a[16] = j * (1 + h); a[17] = j; a[18] = j * (1 - h); return a; };
const plant = (key, x, y, z, k, tone) => { const i = Math.floor((x + HALF) / BC), j = Math.floor((z + HALF) / BC), B = bucket[key] ||= new Map(), q = j * BN + i; let L = B.get(q); if (!L) B.set(q, L = []); const it = item(x, y, z, k); if (tone) { it[16] *= tone.r; it[17] *= tone.g; it[18] *= tone.b; } L.push(it); };
const slope = (x, z) => Math.hypot(ground(x + 3, z) - ground(x - 3, z), ground(x, z + 3) - ground(x, z - 3)) / 6;
const wood = (x, z) => ss(.4, .56, fbm(x * .006 + 11, z * .006)), open = (b, x, z) => ss(42, 85, b.dr) * (1 - ss(.1, .5, b.can)) * (1 - ss(.05, .3, b.vol)) * (1 - b.flow * .93) * (1 - ss(.35, .75, b.snow)) * (Math.hypot(x, z - 250) < 70 ? .1 : 1) * roomy(x, z);
// 숲 위에서는 나무 꼭대기만큼 높이 떠서 난다
export const canopyAt = (x, z) => { const y = ground(x, z); return y < 4 ? 0 : 17 * ss(.12, .6, wood(x, z) * open(biome(x, z), x, z)); };
export function bakePlants(feed = []) {
  for (const [x, z, k] of feed) plant('tall', x, ground(x, z) - .1, z, k);
  const put = (key, n, f) => { for (let i = 0; i < n; i++) { const r = Math.sqrt(rs()) * 1240, a = rs(0, 6.2832), x = Math.cos(a) * r, z = Math.sin(a) * r, y = ground(x, z); if (y < 2.2) continue; const k = f(x, z, y, biome(x, z), slope(x, z)); if (k) plant(key, x, y - .15 * k, z, k); } };
  put('tree', 26000, (x, z, y, b, s) => y > 4 && s < .55 && rs() < (.07 + wood(x, z) * .62) * open(b, x, z) && rs(1.0, 2.1));
  put('tall', 15000, (x, z, y, b, s) => y > 6 && s < .5 && rs() < wood(x, z) * open(b, x, z) && rs(1.0, 1.9));
  put('palm', 26000, (x, z, y, b, s) => y < 11 && s < .5 && rs() < (1 - b.can * .75) * (1 - b.vol) * ss(26, 60, b.dr) * roomy(x, z) * (.12 + ss(7, 3, y) * .4) && rs(1.0, 1.9));
  put('palm', 14000, (x, z, y, b, s) => y >= 9 && y < 95 && s < .5 && rs() < (.22 + wood(x, z) * .75) * open(b, x, z) && rs(1.5, 2.7));
  put('cycad', 9000, (x, z, y, b, s) => y > 3 && s < .5 && rs() < (.2 + wood(x, z) * .4 + ss(9, 4, y) * .25) * open(b, x, z) && rs(1.2, 2.5));
  put('bush', 9000, (x, z, y, b, s) => y > 4 && s < .6 && rs() < (.3 + wood(x, z) * .4) * open(b, x, z) && rs(.9, 2.2));
  put('rockG', 5000, (x, z, y, b, s) => rs() < (.16 + ss(.3, .8, s) * .5 + b.lag * .4) * (1 - b.can) * (1 - b.vol) && Math.pow(rs(), 2) * 4 + .6);
  put('rockO', 9000, (x, z, y, b, s) => b.can > .5 && s < .8 && rs() < .45 && Math.pow(rs(), 2) * 4 + .5);
  put('rockD', 8000, (x, z, y, b, s) => b.vol > .15 && s < 1 && Math.pow(rs(), 2) * 5 + .6);
  put('cactus', 9000, (x, z, y, b, s) => b.can > .7 && y > 50 && s < .4 && rs(1, 2.1)); put('dead', 5000, (x, z, y, b, s) => (b.vol > .1 || b.can > .8 && rs() < .1) && s < .8 && y < 190 && rs(1, 2.2));
  put('pillar', 700, (x, z, y, b, s) => b.can > .75 && y > 70 && s < .3 && b.dr > 80 && rs(1.0, 2.3));
  const TONE = { coralA: ['#ff4f7b', '#ff8a3c', '#ffd23f', '#c86bff'], coralB: ['#ffb03a', '#59d98e', '#ff7fa8', '#7f8cff'], coralC: ['#a45cff', '#ff6f91', '#35c9d6', '#ffc23d'], fan: ['#ff5fa0', '#a65cff', '#ff9a3c'], kelp: ['#8fd04a', '#4fc07a', '#c9c94a'], shell: ['#ffffff'] }; for (const k in TONE) TONE[k] = TONE[k].map(col);
  const wet = (key, n, a, b, clump) => { for (let i = 0; i < n; i++) { let x, z; const u = rs(); if (u < .17) { const A = rs(0, 6.283), r = Math.sqrt(rs()) * 172; x = LAG[0] + Math.cos(A) * r; z = LAG[1] + Math.sin(A) * r; } else if (u < .24) { const p = RIVER[Math.floor(rs(0, RIVER.length))]; x = p.x + rs(-40, 40); z = p.z + rs(-40, 40); } else { const A = rs(0, 6.283), r = rs(920, 1400); x = Math.cos(A) * r; z = Math.sin(A) * r; } const y = ground(x, z); if (y > -7 || y < -58) continue; const c = noise(x * .045 + clump, z * .045 + clump); if (c < .42 && rs() < .88) continue; plant(key, x, y - .1, z, rs(a, b), TONE[key][Math.floor(noise(x * .03 + clump * 3, z * .03) * 1.6 * TONE[key].length + rs()) % TONE[key].length]); } };
  wet('coralA', 13000, 1.3, 3.4, 1); wet('coralB', 8000, 1.1, 3, 5); wet('coralC', 8000, 1.2, 2.8, 9); wet('fan', 8000, 1.3, 2.7, 13); wet('kelp', 8000, 1.2, 2.6, 17); wet('shell', 2500, .9, 1.8, 21); 
  for (let i = 0; i < 1500; i++) { const A = rs(0, 6.283), r = rs(900, 1400), x = Math.cos(A) * r, z = Math.sin(A) * r, y = ground(x, z); if (y < -10) plant('rockG', x, y - 1, z, rs(1, 7)); } for (let i = 0; i < 90; i++) { const A = rs(0, 6.283), r = Math.sqrt(rs()) * 165, x = LAG[0] + Math.cos(A) * r, z = LAG[1] + Math.sin(A) * r, y = ground(x, z); if (y < -10) plant('rockG', x, y - 1, z, rs(1, 5)); }
  for (const o of ISLES) for (let i = 0; i < o.r * .8; i++) { const a = rs(0, 6.28), r = Math.sqrt(rs()) * o.r * .72; if (o === ISLES[0] && r < 17) continue; plant(i % 5 === 0 ? 'bush' : i % 7 === 3 ? 'rockG' : i % 3 ? 'tree' : 'palm', o.x + Math.cos(a) * r, o.y + o.r * .03, o.z + Math.sin(a) * r, rs(.6, 1.05)); }
}
// 아주 멀리서 보는 나무: 둥근 덩어리 하나
const puffTree = (y, r, sy, c) => { const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), Y = p.getY(i), z = p.getZ(i), f = .8 + noise(x * 2.2 + 5, z * 2.2 + Y * 2 + 5) * .42; p.setXYZ(i, x * f * r, y + Y * f * sy, z * f * r); n.setXYZ(i, x, Y * .8 + .35, z); } const q = tint(g, c, (x, yy) => .45 + .6 * ss(y - sy, y + sy, yy)); const t = tint(new THREE.CylinderGeometry(.35, .5, y, 5, 1), '#4a3826'); t.translate(0, y / 2, 0); return mergeGeometries([q, t.toNonIndexed()]); };
export function makePools() {
  const pool = (key, parts, a, b, cap, cast) => { const ms = parts.map(([g, m]) => { const q = new THREE.InstancedMesh(g, m, cap); q.count = 0; q.frustumCulled = false; q.castShadow = cast; q.receiveShadow = true; q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); q.renderOrder = 1 + a / 1000; land3.add(q); return q; }); pools.push({ key, ms, a, b, cap }); };
  const low = k => prop(k).map(([g, m]) => [g.userData.low || g, m]);
  for (const [k, n1, n2] of [['tree', 85, 260], ['tall', 90, 280], ['palm', 80, 420], ['cycad', 60, 300], ['bush', 60, 240], ['rockG', 60, 420], ['rockO', 60, 360], ['rockD', 60, 420], ['cactus', 90, 300], ['dead', 100, 380], ['coralA', 45, 230], ['coralB', 45, 230], ['coralC', 45, 230], ['kelp', 60, 230]]) { pool(k, prop(k), 0, n1, 700, true); pool(k, low(k), n1, n2, 3600, true); }
  for (const k of ['fan', 'shell']) pool(k, prop(k), 0, 170, 1200, false);
  pool('pillar', prop('pillar'), 0, 1500, 500, true);
  pool('tree', [[puffTree(6.6, 3.3, 2.7, '#64883a'), M.plant]], 260, 1500, 9000, false); pool('tall', [[puffTree(11.2, 3.0, 3.0, '#5a7d34'), M.plant]], 280, 1500, 7000, false);
  for (const [k, cap] of [['grass', 15000], ['flowers', 2600], ['fern', 1600]]) { const ms = prop(k).map(([g, m]) => { const q = new THREE.InstancedMesh(k === 'fern' ? g.userData.low : g, m, cap); q.count = 0; q.frustumCulled = false; q.receiveShadow = true; q.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); q.renderOrder = 4; land3.add(q); return q; }); lawn[k] = { ms, cap }; }
}
const lawn = {}, patch = new Map(), GC = 24;
function patchAt(i, j) { // 풀밭 한 칸은 가까이 갔을 때 만든다
  const id = i * 4096 + j; let p = patch.get(id); if (p) return p; p = { grass: [], flowers: [], fern: [] }; patch.set(id, p); if (patch.size > 900) patch.delete(patch.keys().next().value);
  const R = (a = 0, b = 1) => a + Math.random() * (b - a);
  for (let n = 0; n < 300; n++) { const x = i * GC + R(0, GC), z = j * GC + R(0, GC), y = ground(x, z); if (y < 3) continue; const b = biome(x, z), s = slope(x, z); if (s > .7 || b.vol > .15 || b.snow > .3 && y > 80) continue; if (b.can > .3 && Math.random() < b.can * .93) continue; if (noise(x * .13 + 9, z * .13) < .22) continue;
    const a = item(x, y - .06, z, R(.9, 1.7), R); if (b.can > .3) { a[16] *= 1.1; a[17] *= .78; a[18] *= .5; } p.grass.push(a); if (n < (b.flow > .3 ? 110 : 5)) p.flowers.push(item(x + .4, y - .05, z, R(.9, 1.5), R)); if (n > 285 && b.flow < .3) p.fern.push(item(x, y, z + .5, R(1, 1.9), R)); }
  return p;
}
function fill(ms, n, a) { for (const m of ms) { m.instanceMatrix.array.set(a.subarray(0, 16), n * 16); m.instanceColor.array[n * 3] = a[16]; m.instanceColor.array[n * 3 + 1] = a[17]; m.instanceColor.array[n * 3 + 2] = a[18]; } }
const commit = (ms, n) => { for (const m of ms) { m.count = n; m.visible = n > 0; for (const [A, k] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) { A.clearUpdateRanges(); A.addUpdateRange(0, n * k); A.needsUpdate = true; } } };
// 보는 사람(eyes: {x,y,z,fx,fz}) 둘레만 채운다
const WETS = new Set(['coralA', 'coralB', 'coralC', 'fan', 'kelp', 'shell']);
// 한꺼번에 하면 멈칫하므로 종류별로 나눠 프레임마다 조금씩 한다. full 이면 한 번에 다 한다
let turn = 0, keysP = null, lawnSig = '';
export function refill(eyes, full) {
  const sub = eyes.some(e => e.y < 14); keysP ||= [...new Set(pools.map(p => p.key))].map(k => pools.filter(p => p.key === k)); const N = keysP.length + 1, todo = []; if (full) { todo.push(...pools); } else for (let i = 0; i < 2; i++) { const k = turn++ % N; if (k < keysP.length) todo.push(...keysP[k]); }
  for (const p of todo) {
    if (WETS.has(p.key) && !sub) { if (p.ms[0].count) commit(p.ms, 0); p.n = 0; p.sig = 0; continue; }
    let n = 0, sig = 0; const B = bucket[p.key]; if (B) for (const [q, L] of B) {
      const cx = (q % BN + .5) * BC - HALF, cz = (Math.floor(q / BN) + .5) * BC - HALF; let ok = 0; for (const e of eyes) { const d = Math.hypot(cx - e.x, cz - e.z); if (d < p.b + 85 && (d < 200 || (cx - e.x) * e.fx + (cz - e.z) * e.fz > d * .45 - 110)) ok = 1; } if (!ok) continue;
      for (const a of L) { let d = 1e9; for (const e of eyes) { const dx = a[12] - e.x, dy = a[13] - e.y, dz = a[14] - e.z, k = Math.sqrt(dx * dx + dy * dy + dz * dz); if (k < d && (k < 70 || dx * e.fx + dz * e.fz > k * .4 - 60)) d = k; } if (d >= p.a && d < p.b && n < p.cap) { fill(p.ms, n++, a); sig = (Math.imul(sig, 31) + a[12] * 97 + a[14] * 13) | 0; } }
    }
    if (n !== p.n || sig !== p.sig) { p.n = n; p.sig = sig; commit(p.ms, n); }
  }
  if (!full && turn % 3) return;
  const L = new Set(), want = []; for (const e of eyes) if (e.y - ground(e.x, e.z) < 88) for (let i = Math.floor((e.x - 88) / GC); i <= (e.x + 88) / GC; i++) for (let j = Math.floor((e.z - 88) / GC); j <= (e.z + 88) / GC; j++) { const dx = (i + .5) * GC - e.x, dz = (j + .5) * GC - e.z, d = Math.hypot(dx, dz); if (d < 100 && (d < 40 || dx * e.fx + dz * e.fz > d * .4 - 22)) want.push([d, i, j]); }
  want.sort((a, b) => a[0] - b[0]); let made = 0, S = ''; for (const [, i, j] of want) { const id = i * 4096 + j; if (!patch.has(id) && !full && made++ >= 1) continue; L.add(patchAt(i, j)); S += id + ','; }
  if (S === lawnSig) return; lawnSig = S;
  for (const k in lawn) { let n = 0; const q = lawn[k]; for (const p of L) for (const a of p[k]) if (n < q.cap) fill(q.ms, n++, a); commit(q.ms, n); }
}
export function lod(eyes, full) { const sub = eyes.some(e => e.y < 14); let up = 0; for (const m of chunks) { const u = m.userData; let d = 1e9; for (const e of eyes) d = Math.min(d, Math.hypot(u.x - e.x, u.z - e.z, Math.max(0, e.y - u.y))); const k = d < 190 ? 0 : d < 420 ? 1 : d < 900 ? 2 : 3; if (m.geometry !== u.gs[k] && (full || (u.seen ||= {})[k] || up++ < 1)) { m.geometry = u.gs[k]; (u.seen ||= {})[k] = 1; } m.castShadow = k < 2; if (u.deep) m.visible = sub && d < 420; } }

// ---------- 구름: 부드러운 덩어리를 뒤에서 앞으로 겹쳐 그린다
export const clouds = []; let CP, cm, order, keyz;
export function makeClouds() {
  const add = (x, y, z, r, h) => clouds.push({ x, y, z, r, h });
  for (let i = 0; i < 150; i++) { const a = i * 2.39996, r = Math.sqrt((i + .5) / 150) * 1500; add(Math.cos(a) * r + rs(-50, 50), rs(176, 226), Math.sin(a) * r + rs(-50, 50), rs(34, 78), rs(.36, .55)); }
  for (const o of ISLES) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + rs(-.2, .2), q = o.r * rs(1.25, 2.2); add(o.x + Math.cos(a) * q, o.y - o.r * rs(.5, .9), o.z + Math.sin(a) * q, rs(26, 46), rs(.35, .5)); }
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28 * 2.4, q = 60 + i * 8; add(-60 + Math.cos(a) * q, rs(222, 252), 60 + Math.sin(a) * q, rs(40, 66), rs(.3, .42)); }
  const P = []; for (const c of clouds) { const n = Math.round(9 + c.r * .15); for (let i = 0; i < n; i++) { const a = rs(0, 6.28), q = Math.sqrt(rs()) * .82, t = 1 - q * q, y = rs(0, 1) * t * c.h; P.push([c.x + Math.cos(a) * q * c.r, c.y + y * c.r, c.z + Math.sin(a) * q * c.r, c.r * rs(.55, .95) * (.55 + t * .5), y / c.h, rs(0, 6.28)]); } }
  CP = P; order = new Uint16Array(P.length).map((_, i) => i); keyz = new Float32Array(P.length);
  const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv; g.instanceCount = P.length;
  g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(P.length * 4), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(P.length * 2), 2));
  cm = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...U, map: { value: TEX.smoke } },
    vertexShader: `attribute vec4 iA; attribute vec2 iB; varying vec2 u, q; varying vec3 vViewPosition; varying float vFogDepth, hh, fade; varying vec3 sd; void main(){ vec4 m = viewMatrix * vec4(iA.xyz, 1.); float D = -m.z; fade = smoothstep(iA.w * .25, iA.w * 1.1, length(m.xyz)); float c = cos(iB.y), s = sin(iB.y); q = position.xy * 2.; u = uv; m.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(1.5, 1.25); hh = iB.x; vViewPosition = -m.xyz; vFogDepth = D; sd = mat3(viewMatrix) * normalize(vec3(.58, .74, -.34)); sd.xy = mat2(c, -s, s, c) * sd.xy; gl_Position = projectionMatrix * m; }`,
    fragmentShader: `varying vec2 u, q; varying vec3 vViewPosition, sd; varying float vFogDepth, hh, fade; uniform sampler2D map, uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH;
      void main(){ vec4 t = texture2D(map, u); float a = t.a * fade; if (a < .01) discard; float r = min(1., dot(q, q)); vec3 n = normalize(vec3(q + (t.r - .5) * .8, sqrt(1.02 - r) * .8)); float l = clamp(dot(n, sd) * .5 + .5, 0., 1.); l = mix(l, hh, .42); vec3 V = normalize(-vViewPosition); float bk = pow(max(0., dot(V, uSunV)), 6.);
        vec3 c = mix(mix(uSkyH, uSkyT, .5) * .62 + .1, uSunC * .5 + uSkyH * .24, smoothstep(.12, .82, l)); c += uSunC * bk * (1. - t.a * .6) * .5;
        gl_FragColor = vec4(c, a * .92); float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00034); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); }` }));
  cm.frustumCulled = false; cm.renderOrder = 8; return cm;
}
export const under = v => { WATER.uniforms.uSub.value = v ? 1 : 0; cm.visible = !v; for (const e of dry) e.visible = !v; };
const dry = [];
export function sortClouds(p) { const n = CP.length; for (let i = 0; i < n; i++) { const c = CP[i]; keyz[i] = (c[0] - p.x) ** 2 + (c[1] - p.y) ** 2 + (c[2] - p.z) ** 2; } order.sort((a, b) => keyz[b] - keyz[a]); const A = cm.geometry.attributes.iA, B = cm.geometry.attributes.iB; for (let i = 0; i < n; i++) { const c = CP[order[i]], a = A.array, k = i * 4; a[k] = c[0]; a[k + 1] = c[1]; a[k + 2] = c[2]; a[k + 3] = c[3]; B.array[i * 2] = c[4]; B.array[i * 2 + 1] = c[5]; } A.needsUpdate = B.needsUpdate = true; }
export function inCloud(p) { let d = 0; for (const c of clouds) { const dx = (p.x - c.x) / c.r, dz = (p.z - c.z) / c.r; if (Math.abs(dx) > 1.2 || Math.abs(dz) > 1.2) continue; const dy = (p.y - c.y - c.h * c.r * .3) / (c.r * c.h * 1.05); d += Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy + dz * dz)); } return Math.min(1, d * 1.7); }

export function makeNest() { const nest = new THREE.Group();
  const nm = new THREE.Mesh(geo('nest', () => mergeGeometries(Array.from({ length: 230 }, (_, i) => { const a = i * 2.39996, r = 3.5 + (hash(i, 1) - .5) * 1.7, L = 1.6 + hash(i, 2) * 1.8, c = new THREE.CylinderGeometry(.035, .06, L, 6, 2); c.rotateZ(Math.PI / 2 + (hash(i, 3) - .5) * .7); c.rotateY(-a + Math.PI / 2 + (hash(i, 4) - .5) * .8); c.translate(Math.cos(a) * r, .1 + hash(i, 5) * 1.25 * (1 - Math.abs(r - 3.6) / 1.3), Math.sin(a) * r); return tint(c, ['#8a6540', '#6b4a2c', '#a57d4e'][i % 3]); }))), M.bark); nm.castShadow = nm.receiveShadow = true; nest.add(nm);
  ['#f0e4cc', '#e9d9ba', '#f4ead6'].forEach((c, i) => { const m = new THREE.Mesh(eggG(), eggMat(c)), a = i / 3 * 6.28; m.scale.setScalar(1.7); m.position.set(Math.cos(a) * 1.8, 1.2, Math.sin(a) * 1.8); nest.add(m); });
  return nest;
}
// ---------- 물, 폭포, 무지개, 둥지, 알
export function makeExtras() {
  const g = new THREE.Group(), A = new Uint8Array(N * N); for (let i = 0; i < A.length; i++) A[i] = clamp((H[i] + 14) / 18, 0, 1) * 255;
  const t = new THREE.DataTexture(A, N, N, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; WATER.uniforms.uDepth.value = t;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 8, 8).rotateX(-Math.PI / 2), WATER); sea.renderOrder = 5; g.add(sea);
  const lava = new THREE.Mesh(new THREE.CircleGeometry(46, 40).rotateX(-Math.PI / 2), LAVA); lava.position.set(VOLC[0], ground(...VOLC) + 5, VOLC[1]); g.add(lava);
  const fall = (x, y0, y1, z, w, r) => { const f = new THREE.Mesh(geo('fall', () => new THREE.PlaneGeometry(1, 1, 6, 16)), FALL); f.scale.set(w, y1 - y0, 1); f.position.set(x, (y0 + y1) / 2, z); f.rotation.y = r; f.renderOrder = 6; g.add(f); };
  for (const [a, w] of [[2.5, 13], [2.95, 24], [3.35, 17], [3.75, 11]]) { let r = 158, x, z; for (; r < 215; r += 1) { x = LAG[0] + Math.cos(a) * r; z = LAG[1] + Math.sin(a) * r; if (ground(x, z) > 30) break; } let top = 0; for (let q = r; q < r + 25; q += 3) top = Math.max(top, ground(LAG[0] + Math.cos(a) * q, LAG[1] + Math.sin(a) * q)); fall(x - Math.cos(a) * 4, -2, top - 1, z - Math.sin(a) * 4, w, Math.atan2(-Math.cos(a), -Math.sin(a))); MISTS.push([x - Math.cos(a) * 10, z - Math.sin(a) * 10]); }
  ISLES.forEach((o, i) => { const m = new THREE.Mesh(isleGeo(o.r, i * 3.7), ISLE); m.position.set(o.x, o.y, o.z); m.castShadow = m.receiveShadow = true; m.renderOrder = 2; g.add(m); if (i % 2 === 0) { const a = 1 + i, q = o.r * .93; for (const d of [0, 1.57]) fall(o.x + Math.cos(a) * q, o.y - o.r * 2.3, o.y + o.r * .03, o.z + Math.sin(a) * q, o.r * .13, d + a); } });
  // 협곡 위에 걸린 바위 다리
  const arch = geo('arch', () => { const C = ['#c98350', '#a9572f', '#d49b63', '#8f4a2b'].map(col); return surface([...chain(Array.from({ length: 11 }, (_, i) => { const a = i / 10 * Math.PI; return [Math.cos(a) * 62, Math.pow(Math.sin(a), .75) * 34, Math.sin(i * 1.7) * 3, 8.5 + 6 * Math.abs(Math.cos(a)) + hash(i, 3) * 2.5]; }), 0, 5)], 1.7, (x, y, z) => { const n = fbm(x * .05, z * .05 + y * .02); return C[((Math.floor(y * .3 + n * 3) % 4) + 4) % 4].clone().multiplyScalar(.75 + n * .5); }); });
  for (const i of [96, 126, 146, 172]) { const p = RIVER[i], q = RIVER[i + 1], m = new THREE.Mesh(arch, M.strata); m.position.set(p.x, 46 + (i % 5) * 3, p.z); m.rotation.y = Math.atan2(-(q.x - p.x), -(q.z - p.z)); m.scale.set(1.12, 1, 1.15); m.castShadow = m.receiveShadow = true; m.renderOrder = 2; g.add(m); }
  // 무지개: 폭포 위 하나, 구름 나라에는 통과할 수 있는 둥근 것
  const bow = (x, y, z, k, r, full) => { const m = new THREE.Mesh(full ? geo('ring', () => new THREE.RingGeometry(62, 78, 128, 1)) : geo('bow', () => new THREE.RingGeometry(62, 78, 96, 1, 0, Math.PI)), full ? RING : BOW); m.position.set(x, y, z); m.scale.setScalar(k); m.rotation.y = r; m.renderOrder = 9; g.add(m); };
  bow(LAG[0] - 70, -6, LAG[1], 1.35, 1.57); bow(FLOW[0], -10, FLOW[1] + 190, 2.2, 0); bow(-60, 330, 190, .5, .15, 1); bow(-120, 318, -110, .42, .6, 1); bow(300, 262, 380, .55, .8, 1);
  const o = ISLES[0], nest = makeNest(); nest.position.set(o.x, o.y + o.r * .06, o.z); nest.scale.setScalar(2.1); g.add(nest);
  g.traverse(m => { if (m.material === BOW || m.material === RING) dry.push(m); }); return g;
}
export const MISTS = [];
export const eggG = () => geo('egg', () => { const g = new THREE.SphereGeometry(.56, 28, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - y * .24), y * 1.28, p.getZ(i) * (1 - y * .24)); } g.computeVertexNormals(); return tint(g, '#ffffff'); });
// 구경 비행: 아무도 조종하지 않으면 이 길을 따라 돈다
export const TOUR = [[0, 60, 210], [0, 42, 30], [-15, 36, -160], [40, 34, -320], [100, 34, -440], [200, 34, -520], [330, 36, -590], [500, 44, -560], [620, 90, -480], [590, 170, -250], [540, 190, 40], [600, 215, 330], [560, 170, 540], [420, 60, 640], [300, 45, 760], [190, 80, 700], [230, 180, 560], [220, 262, 340], [130, 325, 210], [30, 340, 60], [-60, 335, -60], [-190, 330, 70], [-120, 325, 190], [-300, 235, 260], [-430, 120, 300], [-540, 30, 350], [-610, -8, 370], [-680, -20, 400], [-700, -18, 330], [-620, -14, 300], [-560, 4, 400], [-560, 45, 480], [-430, 46, 520], [-330, 40, 420], [-240, 34, 330], [-280, 30, 210], [-170, 30, 170], [-70, 30, 190], [50, 32, 260], [150, 34, 230], [210, 34, 150], [140, 40, 90], [50, 60, 120]];
const EGG = {};
export const eggMat = c => { if (EGG[c]) return EGG[c]; const m = EGG[c] = mat('EGG', { envMapIntensity: 1.3, emissive: c, emissiveIntensity: .04 }); m.color.set(c); return m; };
function bendSprite(m) { m.onBeforeCompile = s => { s.uniforms.uBend = U.uBend; s.uniforms.uCamZ = U.uCamZ; s.vertexShader = 'uniform vec2 uBend;uniform float uCamZ;\n' + s.vertexShader.replace('vec4 mvPosition = modelViewMatrix[ 3 ];', 'vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;'); }; return m; }
const MIST = bendSprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, opacity: .34, depthWrite: false })), CLOUDS = bendSprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, opacity: .85, depthWrite: false, color: new THREE.Color(1.7, 1.7, 1.75) }));
const SKYF = `vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }`;
const WATER = shader({ transparent: true, uniforms: { uDepth: { value: null }, uSub: { value: 0 } }, fragmentShader: `uniform sampler2D uDepth;` + SKYF + `
  uniform float uSub;
  void main(){ vec2 p = vP.xz; if (uSub > .5) { vec3 V = normalize(vP - cameraPosition); float t = uTime * .03; vec2 q = p * .03; float a = texture2D(uN, q + vec2(t, t * .7)).g * texture2D(uN, q * 1.13 - vec2(t * .8, t)).g, b = texture2D(uN, q * .35 + t * .4).r; float up = smoothstep(.12, .8, V.y), sp = pow(max(0., dot(normalize(V + vec3((b - .5) * .5, 0., (a - .3) * .4)), normalize(vec3(.35, .8, -.4)))), 26.); vec3 c = mix(vec3(.03, .42, .52), vec3(.42, 1.02, 1.0), up * (.55 + b * .7)) + vec3(.75, .95, .85) * pow(1. - a, 6.) * .5 * (.25 + up) + vec3(1.6, 1.6, 1.3) * sp; gl_FragColor = vec4(c, 1.); float ff = 1. - exp(-pow(vFogDepth * .0075, 1.5)); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); return; }
    float D = vFogDepth, wx = smoothstep(${HALF}., ${HALF - 80}., max(abs(p.x), abs(p.y))); float dep = texture2D(uDepth, (p + ${HALF}.) / ${SZ}.).r * wx; dep = max(0., 14. / 18. - dep) * 18.;
    vec2 q = p * .035, e = vec2(.004, 0.); float t = uTime * .02;
    #define W(o) (texture2D(uN, (q + o) + vec2(t, t * 1.7)).r * .5 + texture2D(uN, (q + o).yx * 2.7 + vec2(-t * 2.1, t * 1.3)).r * .25 + texture2D(uN, (q + o) * 7. + vec2(t * 3., -t * 4.)).r * .08 + texture2D(uN, (q + o) * .23 - t * .3).r * .5)
    float w0 = W(vec2(0.)); float ns = 5.5 / (1. + D * .004); vec3 n = normalize(vec3((w0 - W(e.xy)) * ns, 1., (w0 - W(e.yx)) * ns));
    vec3 v = normalize(cameraPosition - vP), r = reflect(-v, n); r.y = abs(r.y); float F = .03 + .97 * pow(1. - max(0., dot(n, v)), 5.); F = min(F, .72);
    float bank = 1. - smoothstep(.5, 9., dep);
    float ca = texture2D(uN, p * .075 + n.xz * .6 + t).g * texture2D(uN, p * .083 - n.xz * .5 - t * 1.4).g; ca = pow(1. - ca, 7.) * 1.7 / (1. + D * .01);
    vec3 deep = mix(vec3(.008, .10, .17), vec3(.05, .36, .34), bank) * (.6 + dot(uSunC, vec3(.3)) * .55); vec3 c = deep + vec3(.5, .75, .6) * ca * .2 * (.3 + bank);
    c = mix(c, skyc(r) * .95, F); vec3 sd = normalize(vec3(.42, .36, -.83)); c += uSunC * (pow(max(0., dot(r, sd)), 500.) * 2.6 + pow(max(0., dot(r, sd)), 40.) * .06);
    float sh = sin(dep * 2.6 - uTime * 1.1 + w0 * 9.); float fo = smoothstep(.62, .78, texture2D(uN, p * .12 + vec2(t * 2., 0.)).r + (1. - smoothstep(0., 2.6, dep)) * .55 + sh * .1 - .1) * (1. - smoothstep(1., 3.6, dep)); c = mix(c, vec3(.92, .97, .96) * (.5 + uSunC.g * .4), fo * .8);
    gl_FragColor = vec4(c, mix(1., .66, bank) + fo * .3); //FOG
  }` });
const LAVA = shader({ fragmentShader: `
  void main(){ vec2 p = vP.xz * vec2(.03, .03) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }` });
const FALL = shader({ transparent: true, depthWrite: false, fragmentShader: `
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(clamp(1. - vUv.y, 0., 1.), 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }` });
const BOW = shader({ transparent: true, depthWrite: false, fog: false, fragmentShader: `
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }` });
const RING = BOW.clone(); RING.uniforms = BOW.uniforms; RING.fragmentShader = BOW.fragmentShader.replace(/ \* smoothstep\(-4\., 14\., vP\.y\)/, '');
const ISLE = mat('ROCK', { moss: 1, mossC: '#54752b' });
export { MIST };
