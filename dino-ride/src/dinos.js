import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// 화면 전체를 휘게 해서 커브와 오르막을 만드는 셰이더 조각
export const U = { bend: { value: new THREE.Vector2(0, -0.0002) }, camZ: { value: 0 }, time: { value: 0 } };
export function bendy(mat) {
  mat.onBeforeCompile = s => {
    s.uniforms.uBend = U.bend; s.uniforms.uCamZ = U.camZ;
    s.vertexShader = 'uniform vec2 uBend;uniform float uCamZ;\n' + s.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 bwp = modelMatrix * mvPosition;
      float bd = max(0.0, uCamZ - bwp.z);
      bwp.xy += uBend * bd * bd;
      mvPosition = viewMatrix * bwp;
      gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => 'bendy';
  return mat;
}
export const MAT = bendy(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }));
const EYE_W = bendy(new THREE.MeshBasicMaterial({ color: 0xfff6e0 }));
const EYE_B = bendy(new THREE.MeshBasicMaterial({ color: 0x17110d }));
const C = h => new THREE.Color(h);

export function paint(geo, color, jitter = 0) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k);
  const n = g.attributes.position.count, a = new Float32Array(n * 3), c = C(color);
  for (let i = 0; i < n; i += 3) {
    const j = 1 + (Math.random() - .5) * jitter;
    for (let k = 0; k < 3; k++) { a[(i + k) * 3] = c.r * j; a[(i + k) * 3 + 1] = c.g * j; a[(i + k) * 3 + 2] = c.b * j; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  g.computeVertexNormals();
  return g;
}

// 등뼈 점 [y, z, 가로반지름, 세로반지름] 을 따라 몸통을 만든다. 앞은 -z.
export function loft(pts, col, { x = 0, seg = 10, sub = 3, stripe = 0 } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(0, p[0], p[1])));
  const rad = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[2], p[3] ?? p[2], 0)));
  const e = pts[pts.length - 1], fl = e[1] - pts[0][1] > Math.abs(e[0] - pts[0][0]) ? -1 : 1;
  const n = (pts.length - 1) * sub, rings = [], top = C(col[0]), bel = C(col[1]), str = C(col[2] ?? col[0]);
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = curve.getPoint(u), r = rad.getPoint(u), t = curve.getTangent(u);
    const up = [-t.z * fl, t.y * fl];
    const ring = [];
    for (let k = 0; k < seg; k++) {
      const a = k / seg * Math.PI * 2, s = Math.sin(a);
      ring.push([x + Math.cos(a) * Math.max(.01, r.x), p.y + up[0] * s * Math.max(.01, r.y), p.z + up[1] * s * Math.max(.01, r.y)]);
    }
    rings.push(ring);
  }
  const pos = [], cc = [];
  const tri = (a, b, c, s, i) => {
    pos.push(...a, ...b, ...c);
    let q = s > .1 ? (stripe && i % stripe === 0 ? str : top) : s > -.45 ? top.clone().lerp(bel, .35) : bel;
    const j = .93 + Math.random() * .14;
    for (let v = 0; v < 3; v++) cc.push(q.r * j, q.g * j, q.b * j);
  };
  for (let i = 0; i < n; i++) for (let k = 0; k < seg; k++) {
    const k2 = (k + 1) % seg, s = Math.sin((k + .5) / seg * Math.PI * 2);
    tri(rings[i][k], rings[i][k2], rings[i + 1][k], s, i);
    tri(rings[i][k2], rings[i + 1][k2], rings[i + 1][k], s, i);
  }
  for (const [ri, f] of [[0, 1], [n, 0]]) {
    const r = rings[ri], c = [0, 1, 2].map(d => r.reduce((a, b) => a + b[d], 0) / seg);
    for (let k = 0; k < seg; k++) { const s = Math.sin((k + .5) / seg * Math.PI * 2); f ? tri(c, r[(k + 1) % seg], r[k], s, 1) : tri(c, r[k], r[(k + 1) % seg], s, 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
  g.computeVertexNormals();
  return g;
}
const place = (g, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
const cone = (r, h, col, ...pl) => place(paint(new THREE.ConeGeometry(r, h, 7), col, .1), ...pl);
const ball = (r, col, ...pl) => place(paint(new THREE.IcosahedronGeometry(r, 1), col, .1), ...pl);
function tris(list, col, jitter = .12) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(list.flat(2), 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(list.length * 9), 3));
  return paint(g, col, jitter);
}
const merge = a => mergeGeometries(a.map(g => (g.index ? g.toNonIndexed() : g)));

// 등판 돌기(스테고 골판 등)
const plate = (y, z, w, h, col, x = 0, lean = 0) => {
  const t = .06, a = [x - t, y, z + w], b = [x - t, y, z - w], c = [x + lean, y + h, z], d = [x - t + lean * .5, y + h * .55, z + w * 1.05], e = [x - t + lean * .5, y + h * .55, z - w * 1.05];
  return tris([[a, b, e], [a, e, d], [d, e, c]], col);
};

const SPEC = {
  트리케라톱스: {
    col: ['#c9743a', '#f3d9a4', '#9c4f28'],
    body: [[1.9, 1.9, .5, .5], [2.05, 1.1, 1.05, 1.0], [2.1, 0, 1.25, 1.15], [1.95, -1.1, 1.05, 1.0], [1.9, -1.7, .7, .7]],
    neck: [[1.95, -1.5, .7, .7], [2.0, -2.2, .75, .75], [1.75, -2.9, .55, .55], [1.45, -3.5, .28, .34], [1.3, -3.75, .1, .18]],
    tail: [[1.95, 1.6, .55, .55], [1.7, 2.5, .33, .33], [1.35, 3.6, .08, .08]],
    legs: [[.75, 1.0, 1.7, .42], [.75, -1.0, 1.6, .38]], eye: [.56, 2.1, -2.75, .13],
    extra: s => [
      place(paint(new THREE.CylinderGeometry(1.35, .75, .16, 11), '#d98a4a', .15), 0, 2.75, -1.95, 1.05, 0, 0, 1, 1, .95),
      place(paint(new THREE.TorusGeometry(1.33, .13, 5, 13), '#8fc6b0', .15), 0, 2.79, -1.88, 1.05 - Math.PI / 2, 0, 0, 1, .95, 1),
      cone(.14, 1.4, '#fff3d6', .38, 2.75, -3.1, -1.05, 0, 0), cone(.14, 1.4, '#fff3d6', -.38, 2.75, -3.1, -1.05, 0, 0),
      cone(.12, .5, '#fff3d6', 0, 1.95, -3.45, -.6, 0, 0)],
  },
  브라키오사우루스: {
    col: ['#6f9fb5', '#dbe8d6', '#5583a0'],
    body: [[3.6, 2.6, .7, .7], [3.9, 1.5, 1.6, 1.55], [4.3, 0, 1.85, 1.8], [4.7, -1.5, 1.45, 1.5], [5.0, -2.2, 1.0, 1.0]],
    neck: [[4.9, -1.9, 1.05, 1.05], [6.4, -3.1, .7, .7], [8.6, -4.1, .5, .5], [10.4, -4.7, .42, .42], [10.95, -5.2, .52, .48], [10.75, -5.9, .42, .33], [10.6, -6.3, .2, .2]],
    tail: [[3.7, 2.3, .8, .8], [3.2, 4.4, .45, .45], [2.4, 7.2, .08, .08]],
    legs: [[1.05, 1.5, 3.4, .55], [1.05, -1.4, 4.0, .55]], eye: [.45, 11.1, -5.35, .14],
    extra: () => [ball(.3, '#5583a0', 0, 11.35, -5.1, 0, 0, 0, .8, 1, 1.3)],
  },
  스테고사우루스: {
    col: ['#7f9a4a', '#e8dca6', '#65813a'],
    body: [[2.2, 1.8, .5, .5], [2.6, .9, 1.0, 1.05], [2.6, -.2, 1.1, 1.15], [2.0, -1.4, .75, .8], [1.7, -1.9, .4, .4]],
    neck: [[1.8, -1.6, .5, .5], [1.6, -2.5, .33, .33], [1.55, -3.0, .3, .3], [1.4, -3.5, .16, .16]],
    tail: [[2.3, 1.5, .55, .55], [2.1, 2.8, .32, .32], [2.2, 4.4, .08, .08]],
    legs: [[.7, 1.0, 2.1, .4], [.65, -1.1, 1.5, .32]], eye: [.27, 1.72, -3.0, .1],
    extra: () => [[-2.0, 2.35, .5], [-1.3, 2.75, .75], [-.5, 3.45, 1.0], [.4, 3.55, 1.15], [1.2, 3.25, 1.0]].flatMap(([z, y, h], i) => [plate(y - .1, z, h * .42, h, i % 2 ? '#e8793b' : '#f09a48', .18, .12), plate(y - .1, z + .3, h * .38, h * .9, '#e06a35', -.18, -.12)]),
    tailExtra: () => [cone(.07, .7, '#fff3d6', .25, 2.45, 4.0, 0, 0, -.9), cone(.07, .7, '#fff3d6', -.25, 2.45, 4.0, 0, 0, .9), plate(2.5, 2.2, .3, .7, '#e8793b'), plate(2.35, 3.0, .22, .5, '#f09a48')],
  },
  파라사우롤로푸스: {
    col: ['#c05c7e', '#f7dcc0', '#94405f'], stripe: 4,
    body: [[2.3, 1.4, .45, .45], [2.45, .7, .85, .95], [2.55, -.3, .9, 1.05], [2.7, -1.2, .6, .7]],
    neck: [[2.65, -.9, .6, .65], [3.3, -1.8, .36, .4], [3.9, -2.2, .34, .36], [3.95, -2.8, .3, .32], [3.75, -3.4, .24, .18], [3.68, -3.7, .22, .1]],
    tail: [[2.35, 1.1, .5, .55], [2.2, 2.6, .3, .36], [2.1, 4.4, .06, .08]],
    legs: [[.55, .7, 2.2, .42], [.5, -.9, 1.9, .2]], eye: [.3, 4.05, -2.6, .11],
    extra: () => [loft([[4.1, -2.9, .12, .12], [4.55, -2.2, .15, .16], [4.8, -1.4, .12, .13], [4.75, -.9, .05, .05]], ['#ffb84d', '#ffb84d'], { seg: 7 })],
  },
  안킬로사우루스: {
    col: ['#8a7a5c', '#e3d2a2', '#6d5f46'],
    body: [[1.3, 1.9, .6, .4], [1.45, .9, 1.35, .8], [1.5, -.2, 1.45, .85], [1.4, -1.3, 1.0, .65]],
    neck: [[1.35, -1.0, .65, .5], [1.25, -1.9, .6, .45], [1.1, -2.5, .45, .33], [1.0, -2.8, .25, .2]],
    tail: [[1.3, 1.6, .5, .4], [1.2, 2.8, .25, .25], [1.25, 3.9, .16, .16]],
    legs: [[1.0, 1.0, 1.0, .33], [.95, -.9, 1.0, .33]], eye: [.5, 1.4, -2.2, .1],
    extra: () => { const a = []; for (let z = -1; z <= 1.4; z += .6) for (let x = -1; x <= 1; x += .5) a.push(cone(.16, .4, '#d9b56a', x * .95, 2.28 - x * x * .45, z, 0, 0, -x * .6)); for (let z = -1; z <= 1.6; z += .6) a.push(cone(.17, .7, '#f0d391', 1.45, 1.4, z, 0, 0, -1.6), cone(.17, .7, '#f0d391', -1.45, 1.4, z, 0, 0, 1.6)); return a; },
    tailExtra: () => [ball(.5, '#6d5f46', 0, 1.27, 4.1, 0, 0, 0, 1.2, .7, 1)],
  },
  티라노사우루스: {
    col: ['#4f8f5b', '#efe2b0', '#34683f'], stripe: 3,
    body: [[3.4, 1.7, .6, .7], [3.6, .7, 1.05, 1.25], [3.8, -.5, 1.1, 1.35], [4.3, -1.6, .75, .95]],
    neck: [[4.15, -1.2, .8, .95], [5.0, -2.1, .62, .7], [5.6, -2.7, .72, .78], [5.65, -3.4, .66, .62], [5.45, -4.2, .5, .42], [5.35, -4.7, .32, .28]],
    tail: [[3.5, 1.3, .7, .8], [3.5, 3.0, .45, .5], [3.6, 5.6, .08, .1]],
    legs: [[.8, .4, 3.3, .6]], eye: [.62, 6.0, -3.15, .17],
    extra: () => { const a = [cone(.12, .45, '#fff', .3, 5.05, -4.4, Math.PI, 0, 0), cone(.12, .45, '#fff', -.3, 5.05, -4.4, Math.PI, 0, 0)]; for (let i = 0; i < 4; i++) a.push(cone(.08, .3, '#fff', .46, 5.08, -3.2 - i * .3, Math.PI, 0, 0), cone(.08, .3, '#fff', -.46, 5.08, -3.2 - i * .3, Math.PI, 0, 0)); return a; },
    jaw: [[5.0, -2.7, .5, .3], [4.85, -3.6, .5, .24], [4.8, -4.4, .32, .16]],
    bodyExtra: () => [loft([[3.8, -1.5, .16, .16], [3.3, -1.9, .13, .13], [3.35, -2.3, .06, .06]], ['#4f8f5b', '#4f8f5b'], { x: .75, seg: 6 }), loft([[3.8, -1.5, .16, .16], [3.3, -1.9, .13, .13], [3.35, -2.3, .06, .06]], ['#4f8f5b', '#4f8f5b'], { x: -.75, seg: 6 })],
  },
  플레시오사우루스: {
    col: ['#3f7fa6', '#e6f1e4', '#2f6488'],
    body: [[.2, 2.0, .5, .3], [.35, .8, 1.3, .8], [.4, -.4, 1.35, .85], [.4, -1.5, .7, .55]],
    neck: [[.4, -1.2, .7, .55], [1.3, -2.3, .4, .4], [2.9, -2.8, .3, .3], [3.9, -3.2, .3, .3], [3.95, -3.8, .32, .28], [3.8, -4.4, .14, .12]],
    tail: [[.2, 1.8, .45, .3], [.1, 3.4, .06, .06]], legs: [], eye: [.29, 4.05, -3.7, .1],
  },
};

const cache = {};
function parts(name) {
  if (cache[name]) return cache[name];
  const s = SPEC[name], o = { sub: 3, seg: 10, stripe: s.stripe || 0 }, p = {};
  p.body = merge([loft(s.body, s.col, o), ...(s.bodyExtra ? s.bodyExtra() : name === '스테고사우루스' || name === '안킬로사우루스' ? s.extra() : [])]);
  p.neck = merge([loft(s.neck, s.col, o), ...(s.extra && !['스테고사우루스', '안킬로사우루스'].includes(name) ? s.extra() : [])]);
  p.tail = merge([loft(s.tail, s.col, o), ...(s.tailExtra ? s.tailExtra() : [])]);
  if (s.jaw) p.jaw = loft(s.jaw, s.col, o);
  p.legs = s.legs.map(([, z, h, r]) => merge([
    loft([[h + r * .4, z, r * .9, r * 1.25], [h * .55, z - r * .15, r * .72, r * .85], [h * .25, z + r * .15, r * .5, r * .55], [0.05, z, r * .62, r * .62]], [s.col[0], s.col[0]], { seg: 8, sub: 2 }),
    ball(r * .6, s.col[2], 0, r * .22, z - r * .35, 0, 0, 0, 1.05, .5, 1.3)]));
  return cache[name] = p;
}
export const DINOS = Object.keys(SPEC).concat('프테라노돈');

export function makeDino(name) {
  if (name === '프테라노돈') return makePtero();
  const s = SPEC[name], p = parts(name), g = new THREE.Group();
  const mesh = geo => { const m = new THREE.Mesh(geo, MAT); m.castShadow = true; return m; };
  const pivot = (geo, y, z, x = 0) => { const h = new THREE.Group(); h.position.set(x, y, z); const m = mesh(geo); m.position.set(0, -y, -z); h.add(m); g.add(h); return h; };
  const body = mesh(p.body); g.add(body);
  const neck = pivot(p.neck, s.neck[0][0], s.neck[0][1]), tail = pivot(p.tail, s.tail[0][0], s.tail[0][1]);
  let jaw;
  if (p.jaw) { jaw = new THREE.Group(); const m = mesh(p.jaw); jaw.position.set(0, 5.15 - s.neck[0][0], -2.8 - s.neck[0][1]); m.position.set(0, -5.15, 2.8); jaw.add(m); neck.add(jaw); }
  const legs = [];
  s.legs.forEach(([x, z, h], i) => [1, -1].forEach(d => { const l = pivot(p.legs[i], h, z, x * d); legs.push([l, (i + (d > 0 ? 0 : 1)) * Math.PI]); }));
  const [ex, ey, ez, er] = s.eye;
  for (const d of [1, -1]) {
    const w = new THREE.Mesh(new THREE.SphereGeometry(er, 10, 8), EYE_W), b = new THREE.Mesh(new THREE.SphereGeometry(er * .68, 10, 8), EYE_B);
    w.position.set(ex * d, ey - s.neck[0][0], ez - s.neck[0][1]); b.position.copy(w.position).add(new THREE.Vector3(er * .5 * d, .01, -er * .35)); neck.add(w, b);
  }
  g.userData.anim = (t, gait = 1, roar = 0) => {
    const w = t * 5 * gait;
    legs.forEach(([l, ph]) => l.rotation.x = gait ? Math.sin(w + ph) * .42 : 0);
    g.children[0].position.y = gait ? Math.abs(Math.sin(w)) * .06 : 0;
    neck.rotation.x = Math.sin(t * 1.6) * .05 + roar * .22; neck.rotation.y = Math.sin(t * .9) * .12;
    tail.rotation.y = Math.sin(t * 2.1) * .22; tail.rotation.x = Math.sin(t * 1.3) * .05;
    if (jaw) jaw.rotation.x = -(.06 + roar * .5);
  };
  g.userData.anim(0);
  return g;
}

function wing(side, col = '#e08a52', col2 = '#c56a3c') {
  // 안쪽, 바깥쪽 두 마디로 접히는 날개
  const f = side, inner = new THREE.Group(), outer = new THREE.Group();
  const mi = new THREE.Mesh(merge([
    tris([[[0, 0, -.5], [2.2 * f, .1, -.9], [0, 0, 1.0]], [[2.2 * f, .1, -.9], [2.2 * f, 0, .7], [0, 0, 1.0]]], col, .14),
    place(paint(new THREE.CylinderGeometry(.11, .15, 2.3, 6), col2, .1), 1.1 * f, .06, -.7, 0, -.18 * f, Math.PI / 2)]), MAT);
  const mo = new THREE.Mesh(merge([
    tris([[[0, 0, -.9], [1.5 * f, 0, -.75], [0, 0, .7]], [[1.5 * f, 0, -.75], [3.4 * f, 0, .5], [0, 0, .7]]], col, .14),
    place(paint(new THREE.CylinderGeometry(.05, .1, 1.6, 6), col2, .1), .75 * f, .03, -.83, 0, 0, Math.PI / 2)]), MAT);
  mi.castShadow = mo.castShadow = true;
  outer.position.set(2.2 * f, .05, 0); outer.add(mo); inner.add(mi, outer);
  return { g: inner, flap(t) { const a = Math.sin(t); inner.rotation.z = f * (a * .42 + .08); outer.rotation.z = f * (Math.sin(t - .9) * .5 - .1); } };
}
function makePtero() {
  const g = new THREE.Group(), col = ['#d97b46', '#fbe6c2', '#b55b30'];
  const m = new THREE.Mesh(merge([
    loft([[0, 1.3, .1, .1], [0, .6, .32, .3], [.05, -.4, .42, .4], [.2, -1.1, .24, .24], [.45, -1.6, .26, .28], [.4, -2.2, .16, .16], [.25, -3.4, .03, .03]], col),
    loft([[.55, -1.5, .1, .16], [.95, -.9, .06, .16], [1.25, -.2, .02, .04]], ['#4bb3b3', '#4bb3b3'], { seg: 6 })]), MAT);
  m.castShadow = true; g.add(m);
  for (const d of [1, -1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), EYE_B); b.position.set(.25 * d, .55, -1.75); g.add(b); }
  const l = wing(-1), r = wing(1); l.g.position.x = -.3; r.g.position.x = .3; g.add(l.g, r.g);
  g.userData.anim = t => { l.flap(t * 5); r.flap(t * 5); m.position.y = -Math.sin(t * 5) * .12; };
  return g;
}

// 내가 타는 공룡. 카메라는 (0, 3.45, 0) 근처, 앞은 -z
export function makeMount(kind, sleeve) {
  const g = new THREE.Group(), fly = kind === 'fly';
  const col = fly ? ['#d97b46', '#fbe6c2', '#b55b30'] : ['#5b9e63', '#f1e3b2', '#3f7a48'];
  const mesh = geo => { const m = new THREE.Mesh(geo, MAT); m.castShadow = true; return m; };
  const neck = new THREE.Group(); neck.position.set(0, 1.6, 0); neck.scale.set(.86, .8, 1);
  if (fly) {
    neck.add(mesh(merge([
      loft([[-.1, .9, .95, .7], [.05, -.3, .8, .65], [.3, -1.5, .42, .4], [.62, -2.4, .36, .36], [.62, -3.0, .3, .28], [.4, -3.9, .14, .13], [.22, -5.0, .03, .03]], col, { stripe: 3 }),
      loft([[.95, -2.7, .09, .16], [1.35, -2.2, .06, .16], [1.55, -1.7, .02, .04]], ['#4bb3b3', '#4bb3b3'], { seg: 6 })])));
  } else {
    neck.add(mesh(merge([
      loft([[-.1, .9, 1.0, .8], [.05, -.4, .8, .7], [.4, -1.4, .52, .5], [.85, -2.2, .42, .42], [1.05, -2.8, .5, .42], [.92, -3.5, .42, .32], [.8, -4.0, .26, .2]], col, { stripe: 3 }),
      ...[0, 1, 2, 3, 4, 5].map(i => cone(.13 - i * .008, .4, '#ffb347', 0, [.86, 1.02, 1.18, 1.32, 1.45, 1.5][i], [-.95, -1.3, -1.65, -2.0, -2.35, -2.75][i], .35, 0, 0))])));
  }
  const ey = fly ? .82 : 1.32, ez = fly ? -2.75 : -2.85, ex = fly ? .3 : .42, er = fly ? .12 : .15;
  for (const d of [1, -1]) {
    const lid = mesh(ball(er * 1.25, col[2], 0, 0, 0)), w = new THREE.Mesh(new THREE.SphereGeometry(er, 10, 8), EYE_W), b = new THREE.Mesh(new THREE.SphereGeometry(er * .65, 8, 8), EYE_B);
    lid.position.set(ex * d * .93, ey + .02, ez + .05); w.position.set(ex * d, ey, ez - .04); b.position.set((ex + er * .55) * d, ey, ez - .13); neck.add(lid, w, b);
  }
  g.add(neck);
  // 안장과 손잡이, 두 손
  const bar = new THREE.Group(); bar.position.set(0, 2.62, -1.05);
  bar.add(mesh(merge([
    place(paint(new THREE.CylinderGeometry(.055, .055, 1.5, 8), '#7a4a26', .15), 0, 0, 0, 0, 0, Math.PI / 2),
    place(paint(new THREE.CylinderGeometry(.07, .1, .5, 8), '#5f3819', .15), 0, -.24, .02),
    place(paint(new THREE.TorusGeometry(.16, .035, 6, 12), '#e9c46a', .1), 0, .02, 0),
    ...[1, -1].flatMap(d => [
      ball(.135, '#ffe2c4', .52 * d, .03, -.01, 0, 0, 0, 1.05, .95, 1),
      ball(.05, '#ffe2c4', .42 * d, .1, .06),
      place(paint(new THREE.CylinderGeometry(.12, .17, .75, 9), sleeve, .08), .62 * d, -.13, .4, 1.25, 0, -.22 * d),
      place(paint(new THREE.CylinderGeometry(.135, .135, .1, 9), '#ffffff', .03), .545 * d, -.01, .1, 1.25, 0, -.22 * d)]),
  ])));
  g.add(bar);
  g.add(mesh(merge([place(paint(new THREE.SphereGeometry(1, 12, 8), '#8a4b2a', .12), 0, 1.55, .25, 0, 0, 0, .98, .8, 1.15)])));
  let wl, wr;
  if (fly) { wl = wing(-1); wr = wing(1); for (const [w, d] of [[wl, -1], [wr, 1]]) { w.g.position.set(.75 * d, 1.65, -.9); w.g.scale.set(1.25, 1, 1.25); g.add(w.g); } }
  g.userData.anim = (t, steer, roar, gait) => {
    neck.rotation.y = -steer * .22; neck.rotation.z = -steer * .1;
    neck.rotation.x = fly ? Math.sin(t * 2.4) * .03 + roar * .15 : Math.sin(gait * 2) * .035 + roar * .2;
    bar.rotation.z = -steer * .55; bar.rotation.y = -steer * .25;
    if (fly) { const w = t * (3.2 + roar * 5); wl.flap(w); wr.flap(w); }
  };
  return g;
}
export { cone, ball, place, merge, tris };
