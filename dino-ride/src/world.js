import * as THREE from 'three';
import { bendy, MAT, U, paint, cone, ball, place, merge, makeDino } from './dinos.js';

export const LEN = 2640, SPEED = 14;
// 구역: 숲, 협곡, 물가, 화산, 노을 들판
export const ZONES = [0, 540, 1090, 1650, 2220];
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export { lerp, clamp, ss };
const col = h => new THREE.Color(h);
const LOOK = [
  { top: '#2f8fe0', hor: '#cfeefb', sun: '#fff1cf', si: 2.5, sky: '#bfe3ff', gnd: '#7d9a55', hi: 1.5, a: '#63b04a', b: '#3f8f3f', path: '#d9b777', fog: 260 },
  { top: '#3a7fd0', hor: '#ffe2bd', sun: '#ffe1a8', si: 2.8, sky: '#cfe0ff', gnd: '#c07a45', hi: 1.35, a: '#d98a4e', b: '#b45f35', path: '#ecc68c', fog: 260 },
  { top: '#1f86c9', hor: '#c9f5ee', sun: '#fff4d8', si: 2.5, sky: '#c9f1ff', gnd: '#5f9a7a', hi: 1.5, a: '#58b46a', b: '#6f8f8a', path: '#e6d6a0', fog: 270 },
  { top: '#3a1b34', hor: '#f0713c', sun: '#ff9a55', si: 2.0, sky: '#d98a9a', gnd: '#6a2f2a', hi: 1.35, a: '#5a4348', b: '#3f3036', path: '#8d6f66', fog: 230 },
  { top: '#3b3f92', hor: '#ffb58a', sun: '#ffc58f', si: 2.1, sky: '#c9b8ff', gnd: '#6b6a7a', hi: 1.35, a: '#6fae5c', b: '#4f8a6a', path: '#e3bd86', fog: 270 },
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
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y); return lerp(lerp(hash(X, Y), hash(X + 1, Y), u), lerp(hash(X, Y + 1), hash(X + 1, Y + 1), u), v); };
export function height(x, s) {
  const a = Math.abs(x), w = weights(s), sd = x > 0 ? 7 : 0, n = noise(a * .06 + sd, s * .045), n2 = noise(a * .2 + sd, s * .16), off = ss(9.5, 14, a);
  let h = 0;
  if (w[0]) h += w[0] * (ss(18, 60, a) * 9 * n + ss(45, 95, a) * 26 * (.5 + n) + n2 * .9 * off);
  if (w[1]) { const edge = 14 + noise(s * .03, sd) * 9, t = Math.floor(n * 3 + ss(0, 26, a - edge) * 4) / 4; h += w[1] * (ss(edge, edge + 3.5, a) * 15 + ss(edge + 9, edge + 13, a) * 14 * (.4 + n) + t * 6 * ss(edge, edge + 3, a) + n2 * 1.2 * off); }
  if (w[2]) h += w[2] * (-.75 + ss(24, 34, a) * 3.2 + ss(40, 50, a) * (15 + 14 * n) + n2 * .6 * ss(24, 30, a));
  if (w[3]) { const lava = ss(13, 15, a) * (1 - ss(21, 24, a)); h += w[3] * (ss(24, 42, a) * 12 * (.3 + n) + ss(50, 90, a) * 26 * n + n2 * 2.4 * ss(23, 27, a) + n2 * .5 * off - lava * 1.9); }
  if (w[4]) h += w[4] * (ss(16, 80, a) * 12 * (.25 + n) + n2 * .5 * off);
  return h;
}
const matSolid = MAT;
const glow = (c, o = 1) => bendy(new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, side: THREE.DoubleSide, depthWrite: o === 1 }));

function terrain(s0, s1) {
  const xs = [-120, -95, -75, -60, -50, -43, -37, -32, -28, -24.5, -22, -19.5, -17, -14.5, -12, -10, -7, -3.5, 0, 3.5, 7, 10, 12, 14.5, 17, 19.5, 22, 24.5, 28, 32, 37, 43, 50, 60, 75, 95, 120];
  const nz = Math.round((s1 - s0) / 4), pos = [], cc = [], c = new THREE.Color();
  const P = (i, j) => { const s = s0 + (s1 - s0) * j / nz, x = xs[i] + (Math.abs(xs[i]) > 10 && Math.abs(xs[i]) < 110 ? (hash(i, Math.round(s)) - .5) * 2.2 : 0); return [x, height(x, s), -s]; };
  const g0 = []; for (let j = 0; j <= nz; j++) g0.push(xs.map((_, i) => P(i, j)));
  for (let j = 0; j < nz; j++) {
    const s = s0 + (s1 - s0) * (j + .5) / nz, w = weights(s), L = look(s);
    for (let i = 0; i < xs.length - 1; i++) {
      const A = g0[j][i], B = g0[j][i + 1], D = g0[j + 1][i], E = g0[j + 1][i + 1];
      for (const t of [[A, B, D], [B, E, D]]) {
        pos.push(...t[0], ...t[1], ...t[2]);
        const mx = Math.abs((t[0][0] + t[1][0] + t[2][0]) / 3), my = (t[0][1] + t[1][1] + t[2][1]) / 3;
        const dy = Math.max(t[0][1], t[1][1], t[2][1]) - Math.min(t[0][1], t[1][1], t[2][1]);
        c.copy(L.a).lerp(L.b, clamp(dy / 7 + noise(mx * .1, s * .1) * .5, 0, 1));
        if (w[1] > .3) c.lerp(col(['#e59a5c', '#c9713f', '#efb477', '#b8603a'][Math.floor(Math.abs(my) / 3.2) % 4]), w[1] * .75 * ss(2, 5, my));
        if (w[2] > .3 && dy > 5) c.lerp(col('#7c8f94'), w[2] * .8);
        c.lerp(L.path, 1 - ss(8.5, 11, mx + (hash(i, j) - .5) * 1.5));
        const jt = .92 + hash(i * 3.3 + t[0][0], j * 1.7) * .16;
        for (let k = 0; k < 3; k++) cc.push(c.r * jt, c.g * jt, c.b * jt);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, matSolid); m.receiveShadow = true; m.userData.own = true; return m;
}

// ---- 소품 모양
const leaf = (len, w, droop, c) => { const g = new THREE.PlaneGeometry(w, len, 2, 4).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + len / 2, u = y / len; p.setXYZ(i, p.getX(i) * Math.sin(Math.PI * (u * .9 + .08)), droop * (.45 * u - u * u) * len - Math.abs(p.getX(i)) * .35, -y); } return paint(g, c, .2); };
function palm() { const a = [place(paint(new THREE.CylinderGeometry(.22, .42, 7, 7, 4), '#9a6b3f', .25), 0, 3.5, 0)]; for (let i = 0; i < 9; i++) a.push(place(leaf(4.2, 1.3, 1.1, i % 2 ? '#4fae4b' : '#3b9647'), 0, 7, 0, 0, i / 9 * Math.PI * 2, 0)); a.push(ball(.3, '#8a5a30', .3, 6.75, .2), ball(.3, '#8a5a30', -.25, 6.75, -.2)); return merge(a); }
function tree() { return merge([place(paint(new THREE.CylinderGeometry(.35, .7, 5, 7), '#7a5233', .2), 0, 2.5, 0), place(paint(new THREE.IcosahedronGeometry(2.6, 1), '#3f9a47', .25), 0, 6.6, 0, 0, 0, 0, 1.15, .85, 1.1), place(paint(new THREE.IcosahedronGeometry(1.9, 1), '#57b152', .25), 1.4, 7.8, .5, 0, 1, 0, 1, .85, 1), place(paint(new THREE.IcosahedronGeometry(1.7, 1), '#4aa54c', .25), -1.5, 7.4, -.4)]); }
function fern() { const a = []; for (let i = 0; i < 8; i++) a.push(place(leaf(2, .75, 1.5, i % 2 ? '#6cc04f' : '#4ba548'), 0, .1, 0, .5, i / 8 * Math.PI * 2, 0)); return merge(a); }
function flower(c) { const a = [place(paint(new THREE.CylinderGeometry(.04, .05, .8, 5), '#4ba548'), 0, .4, 0), ball(.13, '#ffe27a', 0, .85, 0)]; for (let i = 0; i < 6; i++) { const t = i / 6 * Math.PI * 2; a.push(ball(.16, c, Math.cos(t) * .23, .83, Math.sin(t) * .23, 0, 0, 0, 1, .45, 1)); } return merge(a); }
function rock(c) { const g = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const f = .8 + hash(Math.round(p.getX(i) * 9), Math.round(p.getY(i) * 9 + p.getZ(i) * 5)) * .4; p.setXYZ(i, p.getX(i) * f, p.getY(i) * f * .8, p.getZ(i) * f); } return paint(g, c, .15); }
function pillar() { const a = []; let y = 0; for (let i = 0; i < 7; i++) { const h = 2 + hash(i, 3) * 1.6, r = 2.6 - i * .12 + hash(i, 9) * .7; a.push(place(paint(new THREE.CylinderGeometry(r * .93, r, h, 9), ['#e59a5c', '#c9713f', '#efb477', '#b8603a'][i % 4], .12), hash(i, 1) * .4, y + h / 2, 0, 0, i, 0)); y += h; } a.push(place(paint(new THREE.CylinderGeometry(3, 2.4, 1.2, 9), '#8fae55', .15), 0, y + .4, 0)); return merge(a); }
function cactus() { return merge([place(paint(new THREE.CapsuleGeometry(.35, 2.6, 3, 8), '#5f9a54', .15), 0, 1.6, 0), place(paint(new THREE.CapsuleGeometry(.2, .9, 3, 7), '#5f9a54', .15), .75, 2.1, 0), place(paint(new THREE.CapsuleGeometry(.18, .5, 3, 7), '#5f9a54', .15), .5, 1.6, 0, 0, 0, 1.5), ball(.18, '#ff7fa5', 0, 3.3, 0)]); }
function deadtree() { return merge([place(paint(new THREE.CylinderGeometry(.15, .5, 5, 6), '#2f2427', .2), 0, 2.5, 0, 0, 0, .06), place(paint(new THREE.CylinderGeometry(.05, .16, 2.4, 5), '#2f2427', .2), .9, 4.0, 0, 0, 0, -.9), place(paint(new THREE.CylinderGeometry(.05, .14, 2, 5), '#2f2427', .2), -.7, 3.3, .3, .3, 0, .95)]); }
function reed() { const a = []; for (let i = 0; i < 6; i++) a.push(place(paint(new THREE.ConeGeometry(.07, 2 + hash(i, 1), 4), '#5fae58', .2), hash(i, 2) - .5, 1, hash(i, 3) - .5, 0, 0, (hash(i, 4) - .5) * .4)); a.push(place(paint(new THREE.CapsuleGeometry(.09, .4, 2, 6), '#8a5a30'), .1, 2.1, 0)); return merge(a); }
function lily() { const a = []; for (let i = 0; i < 3; i++) a.push(place(paint(new THREE.CylinderGeometry(.8, .7, .06, 10, 1, false, .3, 5.6), '#4fae5a', .15), hash(i, 5) * 3 - 1.5, .05, hash(i, 6) * 3 - 1.5, 0, i * 2, 0)); a.push(ball(.25, '#ff9ec4', .1, .2, .1)); return merge(a); }
function crystal() { const a = []; for (let i = 0; i < 5; i++) a.push(place(paint(new THREE.CylinderGeometry(0, .35, 1.6 + hash(i, 8) * 1.6, 5), ['#ff8a4a', '#ffb04a', '#ff6a5a'][i % 3], .2), hash(i, 1) * 1.6 - .8, .8, hash(i, 2) * 1.6 - .8, (hash(i, 3) - .5) * .7, 0, (hash(i, 4) - .5) * .7)); return merge(a); }
const G = {}; const geo = (k, f) => G[k] || (G[k] = f());

// 이름이 나오는 공룡 둘레에는 큰 나무를 심지 않는다
const CLEAR = [[130, 15], [300, -24], [440, 13], [446, -14], [335, 27], [1380, 27], [660, -12], [960, 13]];
const blocked = o => CLEAR.some(([s, x]) => Math.sign(o.x) === Math.sign(x) && Math.abs(o.x) < Math.abs(x) + 8 && o.s > s - 62 && o.s < s + 14);
function scatter(group, s0, s1, key, make, n, place1) {
  const list = []; for (let i = 0; i < n; i++) { const o = place1(); if (o && o.s >= s0 && o.s < s1 && !((key === 'tree' || key === 'palm') && blocked(o))) list.push(o); }
  if (!list.length) return;
  const m = new THREE.InstancedMesh(geo(key, make), MAT, list.length), d = new THREE.Object3D(), c = new THREE.Color();
  list.forEach((o, i) => { d.position.set(o.x, o.y ?? height(o.x, o.s) - .1, -o.s); d.rotation.set(0, Math.random() * 6.3, 0); d.scale.setScalar(o.k ?? 1); d.updateMatrix(); m.setMatrixAt(i, d.matrix); const j = .88 + Math.random() * .24; m.setColorAt(i, c.setRGB(j, j, j)); });
  m.frustumCulled = false; m.castShadow = key !== 'flower1' && key !== 'flower2'; m.receiveShadow = false; m.userData.inst = true; group.add(m);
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
  const SEC = 120;
  for (let s0 = -40; s0 < LEN + 320; s0 += SEC) {
    const g = new THREE.Group(), s1 = s0 + SEC, mid = (s0 + s1) / 2, w = weights(mid), rs = () => R(s0, s1);
    g.userData = { s0, s1 }; g.add(terrain(s0, s1));
    const near = (a, b) => side() * R(a, b), W = i => Math.round(w[i] * 100) / 100;
    const free = s => Math.abs(s - LEN) > 24;
    if (w[0]) {
      scatter(g, s0, s1, 'tree', tree, 46 * W(0), () => ({ x: near(17, 75), s: rs(), k: R(.8, 1.7) }));
      scatter(g, s0, s1, 'palm', palm, 26 * W(0), () => ({ x: near(13, 40), s: rs(), k: R(.8, 1.35) }));
      scatter(g, s0, s1, 'fern', fern, 60 * W(0), () => ({ x: near(10.5, 30), s: rs(), k: R(.7, 1.5) }));
      scatter(g, s0, s1, 'flower1', () => flower('#ff8fb0'), 40 * W(0), () => ({ x: near(9.8, 17), s: rs(), k: R(.8, 1.5) }));
    }
    if (w[1]) {
      scatter(g, s0, s1, 'pillar', pillar, 7 * W(1), () => ({ x: near(38, 80), s: rs(), k: R(1.2, 2.4) }));
      scatter(g, s0, s1, 'rockO', () => rock('#cf8450'), 26 * W(1), () => ({ x: near(11, 17), s: rs(), k: R(.4, 1.5) }));
      scatter(g, s0, s1, 'cactus', cactus, 14 * W(1), () => ({ x: near(11, 15), s: rs(), k: R(.8, 1.3) }));
    }
    if (w[2]) {
      scatter(g, s0, s1, 'palm', palm, 30 * W(2), () => ({ x: near(28, 42), s: rs(), k: R(.9, 1.5) }));
      scatter(g, s0, s1, 'reed', reed, 46 * W(2), () => ({ x: near(12, 26), s: rs(), y: -.6, k: R(.9, 1.6) }));
      scatter(g, s0, s1, 'lily', lily, 16 * W(2), () => ({ x: near(11, 22), s: rs(), y: 0, k: R(.8, 1.4) }));
      scatter(g, s0, s1, 'tree', tree, 14 * W(2), () => ({ x: near(62, 90), s: rs(), k: R(1, 1.7) }));
    }
    if (w[3]) {
      scatter(g, s0, s1, 'rockD', () => rock('#4a383e'), 50 * W(3), () => ({ x: near(24, 60), s: rs(), k: R(.8, 3.4) }));
      scatter(g, s0, s1, 'dead', deadtree, 16 * W(3), () => ({ x: near(25, 45), s: rs(), k: R(.9, 1.7) }));
      scatter(g, s0, s1, 'crystal', crystal, 20 * W(3), () => ({ x: near(10.8, 13), s: rs(), k: R(.35, .8) }));
    }
    if (w[4]) {
      scatter(g, s0, s1, 'tree', tree, 20 * W(4), () => { const s = rs(); return free(s) && { x: near(26, 80), s, k: R(.9, 1.7) }; });
      scatter(g, s0, s1, 'flower1', () => flower('#ff8fb0'), 110 * W(4), () => ({ x: near(9.8, 36), s: rs(), k: R(1, 2) }));
      scatter(g, s0, s1, 'flower2', () => flower('#ffffff'), 90 * W(4), () => ({ x: near(9.8, 36), s: rs(), k: R(1, 1.8) }));
      scatter(g, s0, s1, 'fern', fern, 26 * W(4), () => ({ x: near(12, 34), s: rs(), k: R(.7, 1.2) }));
    }
    const plane = (mat, y, from, to) => { const a = Math.max(s0, from), b = Math.min(s1, to); if (b <= a) return; const m = new THREE.Mesh(geo('plane', () => new THREE.PlaneGeometry(240, 1, 6, 24).rotateX(-Math.PI / 2)), mat); m.scale.z = b - a; m.position.set(0, y, -(a + b) / 2); g.add(m); };
    plane(WATER, -.12, ZONES[2] - 60, ZONES[3] - 22); plane(LAVA, -1.0, ZONES[3] - 22, ZONES[4]);
    if (w[2] > .9) for (let i = 0; i < 2; i++) { // 폭포
      const d = i ? 1 : -1, s = R(s0 + 15, s1 - 15), h = height(d * 56, s);
      const f = new THREE.Mesh(geo('fall', () => new THREE.PlaneGeometry(1, 1, 1, 8)), FALL); f.scale.set(9, h + 2, 1); f.position.set(d * 43, h / 2, -s); f.rotation.y = -d * 1.15; g.add(f);
      things.push({ s, x: d * 39, t: 'mist' });
    }
    root.add(g); secs.push(g);
  }
  // 알: 알 줄은 eggX 를 따라간다
  const eg = geo('egg', () => { const g = new THREE.SphereGeometry(.55, 14, 10).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - y * .22), y * 1.25, p.getZ(i) * (1 - y * .22)); } const q = paint(g, '#ffffff'), c = q.attributes.color, pp = q.attributes.position; for (let i = 0; i < c.count; i += 3) { const y = (pp.getY(i) + pp.getY(i + 1) + pp.getY(i + 2)) / 3; if (Math.abs(y - .05) < .14 || Math.abs(y - .47) < .06) for (let k = 0; k < 3; k++) c.setXYZ(i + k, .35, .35, .4); } return q; });
  const halo = geo('halo', () => new THREE.RingGeometry(.75, .95, 24));
  const EC = Object.values(HUES).map(h => h.c), asks = [];
  const egg = (q, x, c, k = 1, o = {}) => {
    const g = new THREE.Group(), m = new THREE.Mesh(eg, eggMat(c)), h = new THREE.Mesh(halo, HALO); g.add(m, h); g.scale.setScalar(k);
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
  const na = [place(paint(new THREE.TorusGeometry(3.6, .9, 6, 18), '#a5733f', .35), 0, .5, 0, Math.PI / 2)]; for (let i = 0; i < 30; i++) na.push(place(paint(new THREE.CylinderGeometry(.08, .08, 2.6, 4), '#c99556', .3), Math.cos(i * .7) * 3.6, .7 + hash(i, 1) * .6, Math.sin(i * .7) * 3.6, R(0, 3), R(0, 3), R(0, 3)));
  const nm = new THREE.Mesh(merge(na), MAT); nm.castShadow = true; nest.add(nm);
  EC.concat(EC.slice(0, 3)).forEach((c, i) => { const m = new THREE.Mesh(eg, eggMat(c)); const a = i / 7 * 6.28; m.scale.setScalar(1.7); m.position.set(i === 7 ? 0 : Math.cos(a) * 1.9, i === 7 ? 2.2 : 1.2, i === 7 ? 0 : Math.sin(a) * 1.9); nest.add(m); });
  root.add(nest);
  ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'].forEach((c, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(60 - i * 2.2, 1.12, 6, 48, Math.PI), glow(c, .55)); m.position.set(0, -4, -LEN - 95); m.userData.own = true; root.add(m); });
  // 길 위의 것들: 물웅덩이, 덤불, 하늘길에선 구름
  for (const e of track.filter(e => e.t === 'S')) {
    const z = ZONES.findIndex((q, i) => e.s < (ZONES[i + 1] ?? 1e9));
    for (let k = 0; k < 4; k++) things.push({ s: e.s + 6 + k * 7, x: 0, t: fly ? 'cloud' : ['puddle', 'boulder', 'splash', 'burst', 'puddle'][z] });
  }
  for (let s = 95; s < LEN - 100; s += R(38, 60)) { const w = weights(s), x = clamp(eggX(s) + side() * R(4, 7), -8, 8); if (!fly) things.push({ s, x, t: w[2] > .5 ? 'splash' : w[3] > .5 ? 'rockhit' : 'bush' }); else things.push({ s, x, t: 'cloud' }); }
  for (const t of things) {
    let m;
    if (t.t === 'puddle') { m = new THREE.Mesh(geo('puddle', () => new THREE.CircleGeometry(4.5, 18).rotateX(-Math.PI / 2)), PUD); m.scale.set(1.7, 1, .5); m.position.set(0, .06, -t.s); }
    if (t.t === 'bush') { m = new THREE.Mesh(geo('bush', () => merge([place(paint(new THREE.IcosahedronGeometry(1, 1), '#4fa94c', .25), 0, .5, 0, 0, 0, 0, 1.2, .8, 1), place(paint(new THREE.IcosahedronGeometry(.75, 1), '#66bd55', .25), .8, .5, .3), ...[0, 1, 2, 3, 4].map(i => ball(.14, '#ff6b6b', Math.cos(i * 1.3) * .95, .7 + (i % 3) * .22, Math.sin(i * 1.3) * .8))])), MAT); m.position.set(t.x, 0, -t.s); m.castShadow = true; }
    if (t.t === 'rockhit') { m = new THREE.Mesh(geo('crystal', crystal), MAT); m.position.set(t.x, 0, -t.s); m.scale.setScalar(.8); }
    if (t.t === 'cloud') { m = new THREE.Mesh(geo('puff', puff), PUFF); m.position.set(t.x, 5.4, -t.s); m.scale.setScalar(.9); }
    if (t.t === 'boulder') { m = new THREE.Mesh(geo('rockO', () => rock('#cf8450')), MAT); m.castShadow = true; t.d = side(); m.position.set(t.d * 14, 18, -t.s - 5); m.scale.setScalar(1.5); }
    if (m) { t.m = m; root.add(m); }
  }
  return { root, secs, eggs, asks, dinos, things, track, kind, dispose() { root.traverse(o => { if (o.userData.own) o.geometry.dispose(); if (o.userData.inst) o.dispose(); }); } };
}
export function puff() { return merge([[0, 0, 0, 1.6], [1.5, -.2, .2, 1.15], [-1.6, -.15, 0, 1.2], [.6, .7, -.2, 1.1], [-.7, .55, .3, 1]].map(([x, y, z, r]) => place(paint(new THREE.IcosahedronGeometry(r, 1), '#ffffff', .05), x, y, z, 0, 0, 0, 1, .75, 1))); }
export const HUES = { 노란: { c: '#ffd22e' }, 빨간: { c: '#ff4f4f' }, 파란: { c: '#3f8cff' }, 초록: { c: '#3fcf6b' }, 보라: { c: '#a66bff' } };
const EGG = {}, eggMat = c => EGG[c] || (EGG[c] = bendy(new THREE.MeshLambertMaterial({ vertexColors: true, color: c, emissive: c, emissiveIntensity: .38 })));
const HALO = glow('#fff3b0', .55), PUD = glow('#5fb4d9', .8);
const PUFF = bendy(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#8a94a8', transparent: true, opacity: .86, flatShading: true }));
export const CLOUD = bendy(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#777f8f', flatShading: true, fog: false }));

function flowing(c1, c2, c3, opacity, vertical) {
  const m = new THREE.MeshBasicMaterial({ transparent: opacity < 1, opacity, side: THREE.DoubleSide });
  bendy(m); const prev = m.onBeforeCompile;
  m.onBeforeCompile = s => {
    prev(s); s.uniforms.uT = U.time; for (const [k, v] of [['c1', c1], ['c2', c2], ['c3', c3]]) s.uniforms[k] = { value: col(v) };
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('mvPosition = viewMatrix * bwp;', 'vW = (modelMatrix * vec4(transformed,1.0)).xyz; mvPosition = viewMatrix * bwp;');
    s.fragmentShader = `varying vec3 vW;uniform float uT;uniform vec3 c1,c2,c3;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      ` + s.fragmentShader.replace('#include <color_fragment>', `
      vec2 q = ${vertical ? 'vec2(vW.z*1.4+vW.x*1.4, vW.y*.16+uT*1.3)' : 'vec2(vW.x*.22, mod(vW.z,1000.)*.16)'};
      float a = ns(q*${vertical ? '1.' : '1.6'}+vec2(uT*.25,uT*.18)), b = ns(q*3.1-vec2(uT*.3,-uT*.22));
      float v = a*.6+b*.4;
      diffuseColor.rgb = mix(c1,c2,smoothstep(.25,.62,v)); diffuseColor.rgb = mix(diffuseColor.rgb,c3,smoothstep(.64,.7,v));`);
  };
  m.customProgramCacheKey = () => 'flow' + c1 + vertical;
  return m;
}
const WATER = flowing('#1f8fb0', '#48c1cf', '#e9fffb', .86), LAVA = flowing('#c92a12', '#ff7a1f', '#ffe08a', 1), FALL = flowing('#7fd0e6', '#d8f6fb', '#ffffff', .92, true);
