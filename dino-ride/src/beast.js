import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mat, noise, fbm, clamp, ss, lerp, col, tint, hash } from './gfx.js';

// ---------- 부드럽게 이어지는 몸: 공과 원뿔을 녹여 붙인 뒤 표면을 뽑는다
// 조각 {a,b,ra,rb,w(가로 비율),k(녹임),bone}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function field(prims) {
  const P = prims.map(p => { const [ax, ay, az] = p.a, [bx, by, bz] = p.b, dx = (bx - ax) / p.w, dy = by - ay, dz = bz - az; return { ...p, ax, ay, az, dx, dy, dz, l: dx * dx + dy * dy + dz * dz || 1e-9, m: Math.min(1, p.w) }; });
  const one = (p, x, y, z) => { const X = (x - p.ax) / p.w, Y = y - p.ay, Z = z - p.az, t = clamp((X * p.dx + Y * p.dy + Z * p.dz) / p.l, 0, 1), a = X - p.dx * t, b = Y - p.dy * t, c = Z - p.dz * t; return (Math.sqrt(a * a + b * b + c * c) - (p.ra + (p.rb - p.ra) * t)) * p.m; };
  const f = (x, y, z) => { let d = 1e9; for (const p of P) { const e = one(p, x, y, z); if (p.cut) { const k = p.k, h = clamp(.5 - .5 * (d + e) / k, 0, 1); d = d * (1 - h) + -e * h + k * h * (1 - h); } else { const k = p.k, h = clamp(.5 + .5 * (d - e) / k, 0, 1); d = d === 1e9 ? e : d * (1 - h) + e * h - k * h * (1 - h); } } return d; };
  return { f, P, one };
}
export function surface(prims, res, paint, bones) {
  const { f, P, one } = field(prims), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of prims) if (!p.cut) for (const [q, r] of [[p.a, p.ra], [p.b, p.rb]]) for (let i = 0; i < 3; i++) { const e = r * (i ? 1 : Math.max(1, p.w)) + res * 3; lo[i] = Math.min(lo[i], q[i] - e); hi[i] = Math.max(hi[i], q[i] + e); }
  const B = 4, n = lo.map((l, i) => Math.ceil((hi[i] - l) / res / B) * B + 1), [nx, ny, nz] = n, g = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => (k * ny + j) * nx + i;
  const half = B / 2 * res, R = half * 1.75 + res * 1.8;
  for (let k = 0; k < nz - 1; k += B) for (let j = 0; j < ny - 1; j += B) for (let i = 0; i < nx - 1; i += B) {
    const d = f(lo[0] + i * res + half, lo[1] + j * res + half, lo[2] + k * res + half); if (Math.abs(d) > R * 1.35) { if (d < 0) for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) g[id(i + a, j + b, k + c)] = -1; continue; }
    for (let c = 0; c <= B; c++) for (let b = 0; b <= B; b++) for (let a = 0; a <= B; a++) g[id(i + a, j + b, k + c)] = f(lo[0] + (i + a) * res, lo[1] + (j + b) * res, lo[2] + (k + c) * res);
  }
  const vi = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [], C = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let c = 0; c < 8; c++) { v[c] = g[id(i + C[c][0], j + C[c][1], k + C[c][2])]; if (v[c] < 0) m |= 1 << c; } if (m === 0 || m === 255) continue;
    let x = 0, y = 0, z = 0, q = 0; for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += lerp(C[a][0], C[b][0], t); y += lerp(C[a][1], C[b][1], t); z += lerp(C[a][2], C[b][2], t); q++; }
    vi[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / q) * res, lo[1] + (j + y / q) * res, lo[2] + (k + z / q) * res);
  }
  const quad = (a, b, c, d, s) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; s ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[id(i, j, k)] < 0; if (s !== g[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], s);
    if (s !== g[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], s); if (s !== g[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], s);
  }
  const N = pos.length / 3, nor = new Float32Array(N * 3), cc = new Float32Array(N * 3), e = res * .7, si = [], sw = [], names = bones && bones.map(b => b[0]);
  for (let i = 0; i < N; i++) {
    let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], a, b, c, l;
    for (let r = 0; r < 2; r++) { a = f(x + e, y, z) - f(x - e, y, z); b = f(x, y + e, z) - f(x, y - e, z); c = f(x, y, z + e) - f(x, y, z - e); l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l; if (r === 0) { const d = clamp(f(x, y, z), -res, res) * .8; x -= a * d; y -= b * d; z -= c * d; } }
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; nor[i * 3] = a; nor[i * 3 + 1] = b; nor[i * 3 + 2] = c;
    const A = res * 7, ao = clamp(f(x + a * A, y + b * A, z + c * A) / A, 0, 1), k = paint(x, y, z, a, b, c), s = .34 + .66 * ao; cc[i * 3] = k.r * s; cc[i * 3 + 1] = k.g * s; cc[i * 3 + 2] = k.b * s;
    if (bones) { const w = {}; let mn = 1e9; const D = P.map(p => p.cut ? 1e9 : one(p, x, y, z)); for (const d of D) mn = Math.min(mn, d); P.forEach((p, q) => { const u = Math.exp(-(D[q] - mn) / (p.k * .62)); if (u > .02) w[p.bone] = (w[p.bone] || 0) + u; }); const L = Object.entries(w).sort((p, q) => q[1] - p[1]).slice(0, 4), t = L.reduce((p, q) => p + q[1], 0); for (let q = 0; q < 4; q++) { si.push(L[q] ? names.indexOf(L[q][0]) : 0); sw.push(L[q] ? L[q][1] / t : 0); } }
  }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); G.setAttribute('color', new THREE.BufferAttribute(cc, 3)); G.setIndex(idx);
  if (bones) { G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); G.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); }
  return G;
}
// 점 줄 [x,y,z,r,가로비율] → 조각들
export const chain = (pts, bone, k = .2) => pts.slice(1).map((q, i) => { const p = pts[i]; return { a: p.slice(0, 3), b: q.slice(0, 3), ra: p[3], rb: q[3], w: ((p[4] ?? 1) + (q[4] ?? 1)) / 2, k, bone: Array.isArray(bone) ? bone[Math.min(i, bone.length - 1)] : bone }; });
export const blob = (x, y, z, r, bone, k = .12, w = 1) => ({ a: [x, y, z], b: [x, y, z + .001], ra: r, rb: r, w, k, bone });
const both = f => [1, -1].flatMap(f);

export const SKIN = mat('SKIN', { scale: .72 }), SKINF = mat('SKIN', { scale: 1.15 }), HORN = mat('HORN'), EYE = mat('CARD', { roughness: .08, envMapIntensity: 1.6 });
EYE.customProgramCacheKey = () => 'eye'; { const o = EYE.onBeforeCompile; EYE.onBeforeCompile = s => { o(s); s.fragmentShader = s.fragmentShader.replace('rgh = .78;', 'rgh = .06;').replace(/\{ float bk[^}]*\}/, ''); }; }
export const cone = (r, h, c, x, y, z, rx = 0, ry = 0, rz = 0, bend = 0) => { const g = new THREE.CylinderGeometry(r * .03, r, h, 14, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getY(i) / h + .5; p.setZ(i, p.getZ(i) + bend * u * u * h); p.setY(i, p.getY(i) + h / 2); } g.computeVertexNormals(); tint(g, c, (a, b) => .55 + .6 * b / h); return g.applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1))); };
function plate(w, h, c1, c2, x, y, z, lean) { // 등판
  const s = new THREE.Shape(); s.moveTo(-w * .45, 0); s.bezierCurveTo(-w * 1.15, h * .35, -w * .45, h * .8, 0, h); s.bezierCurveTo(w * .5, h * .75, w * 1.1, h * .35, w * .45, 0); const g = new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelThickness: .05, bevelSize: .06, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -.025); g.computeVertexNormals(); const a = col(c1), b = col(c2); tint(g, '#fff'); const p = g.attributes.position, q = g.attributes.color; for (let i = 0; i < p.count; i++) { const k = a.clone().lerp(b, ss(.1, .9, p.getY(i) / h)); q.setXYZ(i, k.r, k.g, k.b); }
  g.rotateY(Math.PI / 2); g.rotateZ(lean); g.translate(x, y, z); return g.index ? g.toNonIndexed() : g;
}
export function eye(r, iris = '#e39a2c') { const g = new THREE.SphereGeometry(r, 36, 26), p = g.attributes.position, c = []; const I = col(iris), D = col('#0a0604'), W = col('#d9c9a4'); for (let i = 0; i < p.count; i++) { const a = Math.acos(clamp(p.getX(i) / r, -1, 1)), q = a < .5 ? D : a < .56 ? D.clone().lerp(I, .5) : a < .98 ? I.clone().multiplyScalar(lerp(1.5, .55, (a - .56) / .42)) : a < 1.08 ? D.clone().lerp(I, .3) : W; c.push(q.r, q.g, q.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }

const PAT = {
  stripe: (z, y, f) => ss(.52, .7, Math.sin(z * f + fbm(y * 1.1, z * .9) * 5) * .5 + .5),
  spot: (z, y, f) => ss(.56, .64, noise(z * f, y * f + 9)),
};
const painter = o => (x, y, z, nx, ny) => { const m = fbm(z * .8 + 5, y * .8 + x * .6), up = Math.max(ss(-.55, .3, ny + (m - .5) * .7 + (y - o.mid) * o.up), .72 * (1 - ss(o.mid * .5, o.mid * .85, y))), c = o.bel.clone().lerp(o.top, up); if (o.pat) c.lerp(o.mark, PAT[o.pat](z, y, o.f) * up * .75 * ss(-.2, .5, ny + (y - o.mid) * o.up + .3)); if (o.head && z < o.head[0]) c.lerp(o.headC, ss(o.head[0], o.head[1], z) * .7 * up); return c.multiplyScalar(.82 + m * .38); };
const PA = (top, bel, mark, mid, up, pat, f, head, headC) => painter({ top: col(top), bel: col(bel), mark: col(mark), mid, up, pat, f, head, headC: headC && col(headC) });

// 다리: 뒷다리는 무릎이 앞, 앞다리는 팔꿈치가 뒤
function leg(n, x, z, h, r, hind, toe = 3) {
  const s = hind ? -1 : 1, kn = [x * 1.04, h * .5, z + s * r * .55], an = [x, h * .2, z - s * r * .28], out = [], bones = [], ex = [];
  for (const d of [1, -1]) { const m = q => [q[0] * d, ...q.slice(1)], b = n + (d > 0 ? 'R' : 'L');
    out.push(...chain([m([x * .86, h, z, r * 1.3]), m([...kn, r * .84])], b, r * .5), ...chain([m([...kn, r * .78]), m([...an, r * .56])], b + '2', r * .3), ...chain([m([...an, r * .55]), m([x, r * .42, z - r * .2, r * .62])], b + '3', r * .25));
    for (let i = 0; i < toe; i++) { const a = (i - (toe - 1) / 2) * .55, tx = x * d + Math.sin(a) * r * .62, tz = z - r * .25 - Math.cos(a) * r * .55; out.push(blob(tx, r * .2, tz, r * .27, b + '3', r * .14)); ex.push([b + '3', cone(r * .17, r * .36, '#cdbb98', tx + Math.sin(a) * r * .12, r * .16, tz - r * .16, -1.75, a * -.9, 0)]); }
    bones.push([b, 'body', [x * d, h, z]], [b + '2', b, m(kn)], [b + '3', b + '2', m(an)]); }
  return { out, bones, ex };
}
const SP = {
  트리케라톱스: () => { const r1 = leg('h', .72, 1.05, 1.85, .43, 1, 3), r2 = leg('f', .78, -1.05, 1.6, .37, 0, 4); return { res: .062, paint: PA('#8a5230', '#d8b684', '#54301d', 1.7, .5, 'spot', 1.5, [-2, -3.2], '#a8683a'), legs: ['h', 'f'],
    prims: [...chain([[0, 2.0, 1.95, .55], [0, 2.2, 1.1, 1.0, 1.02], [0, 2.18, 0, 1.12, 1.08], [0, 2.02, -1.05, .98, 1.0], [0, 1.95, -1.7, .7]], 'body', .35), ...chain([[0, 2.0, 1.5, .68], [0, 1.85, 2.5, .4], [0, 1.45, 3.5, .2], [0, 1.2, 4.2, .07]], ['tail', 'tail2', 'tail3'], .25), ...chain([[0, 1.95, -1.4, .74], [0, 2.02, -2.15, .66, .95]], 'neck', .3),
      ...chain([[0, 2.05, -2.2, .62, .95], [0, 1.88, -2.95, .5, .82], [0, 1.6, -3.5, .3, .68], [0, 1.42, -3.86, .13, .6]], 'head', .16), ...chain([[0, 1.55, -2.5, .42, .9], [0, 1.32, -3.4, .19, .8]], 'jaw', .07), ...both(d => [blob(.42 * d, 2.32, -2.85, .24, 'head', .14), blob(.5 * d, 1.75, -2.5, .26, 'head', .16)]),
      ...Array.from({ length: 13 }, (_, i) => { const a = -.55 + i / 12 * (Math.PI + 1.1); return { a: [0, 2.35, -2.05], b: [Math.cos(a) * 1.28, 2.42 + Math.sin(a) * 1.12, -1.55 + Math.sin(a) * .22], ra: .2, rb: .13, w: 1, k: .2, bone: 'head' }; }), ...r1.out, ...r2.out],
    bones: [['neck', 'body', [0, 1.98, -1.4]], ['head', 'neck', [0, 2.05, -2.1]], ['jaw', 'head', [0, 1.7, -2.4]], ['tail', 'body', [0, 2, 1.6]], ['tail2', 'tail', [0, 1.85, 2.5]], ['tail3', 'tail2', [0, 1.45, 3.5]], ...r1.bones, ...r2.bones],
    ex: [...r1.ex, ...r2.ex, ...both(d => [['head', cone(.15, 1.5, '#e9dcc0', .36 * d, 2.42, -2.95, -1.3, -.12 * d, 0, .16)]]), ['head', cone(.13, .55, '#e9dcc0', 0, 1.98, -3.4, -.55)], ...Array.from({ length: 11 }, (_, i) => { const a = -.4 + i / 10 * (Math.PI + .8); return ['head', cone(.1, .24, '#d9c39a', Math.cos(a) * 1.36, 2.42 + Math.sin(a) * 1.2, -1.53 + Math.sin(a) * .2, .1, 0, a - Math.PI / 2)]; })], eye: ['head', .55, 2.26, -2.98, .125] }; },
  브라키오사우루스: () => { const r1 = leg('h', 1.0, 1.6, 3.5, .56, 1, 3), r2 = leg('f', 1.05, -1.5, 4.2, .52, 0, 4); return { res: .105, paint: PA('#5b7078', '#c4bda4', '#3d4f58', 3.6, .3, 'stripe', 1.1, [-4.4, -5.6], '#8a7a68'), legs: ['h', 'f'],
    prims: [...chain([[0, 3.7, 2.6, .85], [0, 4.0, 1.5, 1.5, .98], [0, 4.4, 0, 1.75, 1.0], [0, 4.85, -1.5, 1.45, .98], [0, 5.3, -2.3, 1.05]], 'body', .6), ...chain([[0, 5.2, -2.1, 1.1], [0, 6.7, -3.1, .74], [0, 8.7, -4.0, .52], [0, 10.5, -4.6, .4]], ['neck', 'neck2', 'neck3'], .4), ...chain([[0, 10.55, -4.6, .42], [0, 10.95, -5.05, .46, .92], [0, 10.8, -5.7, .34, 1.0], [0, 10.62, -6.2, .24, 1.15]], 'head', .16), ...chain([[0, 10.6, -5.1, .28, 1.1], [0, 10.4, -6.05, .15, 1.4]], 'jaw', .06), ...both(d => [blob(.28 * d, 11.12, -5.2, .2, 'head', .12)]), blob(0, 11.25, -5.2, .24, 'head', .16), ...chain([[0, 3.8, 2.2, .95], [0, 3.4, 4.2, .55], [0, 2.7, 6.2, .28], [0, 2.2, 8.2, .07]], ['tail', 'tail2', 'tail3'], .4), ...r1.out, ...r2.out],
    bones: [['neck', 'body', [0, 5.2, -2.1]], ['neck2', 'neck', [0, 6.7, -3.1]], ['neck3', 'neck2', [0, 8.7, -4]], ['head', 'neck3', [0, 10.5, -4.6]], ['jaw', 'head', [0, 10.7, -5]], ['tail', 'body', [0, 3.8, 2.4]], ['tail2', 'tail', [0, 3.4, 4.2]], ['tail3', 'tail2', [0, 2.7, 6.2]], ...r1.bones, ...r2.bones], ex: [...r1.ex, ...r2.ex], eye: ['head', .4, 11.08, -5.34, .12] }; },
  스테고사우루스: () => { const r1 = leg('h', .66, .95, 2.15, .4, 1, 3), r2 = leg('f', .62, -1.15, 1.45, .3, 0, 4); return { res: .064, paint: PA('#66713a', '#c9b98a', '#3c4522', 2.0, .4, 'stripe', 2.2), legs: ['h', 'f'],
    prims: [...chain([[0, 2.25, 1.9, .5], [0, 2.7, .9, 1.02, .9], [0, 2.55, -.2, 1.08, .92], [0, 1.95, -1.4, .76, .92], [0, 1.65, -1.95, .42]], 'body', .35), ...chain([[0, 1.8, -1.6, .5], [0, 1.6, -2.5, .33]], 'neck', .25), ...chain([[0, 1.62, -2.5, .33], [0, 1.6, -3.0, .28, .95], [0, 1.48, -3.55, .15, 1]], 'head', .12), ...chain([[0, 1.46, -2.7, .2], [0, 1.36, -3.45, .09, 1.2]], 'jaw', .04), ...both(d => [blob(.2 * d, 1.75, -2.98, .13, 'head', .08)]), ...chain([[0, 2.35, 1.5, .62], [0, 2.15, 2.7, .36], [0, 2.1, 3.8, .2], [0, 2.3, 4.7, .07]], ['tail', 'tail2', 'tail3'], .25), ...r1.out, ...r2.out],
    bones: [['neck', 'body', [0, 1.8, -1.6]], ['head', 'neck', [0, 1.62, -2.5]], ['jaw', 'head', [0, 1.5, -2.7]], ['tail', 'body', [0, 2.35, 1.6]], ['tail2', 'tail', [0, 2.15, 2.7]], ['tail3', 'tail2', [0, 2.1, 3.8]], ...r1.bones, ...r2.bones],
    ex: [...r1.ex, ...r2.ex, ...[[-2.2, 1.92, .42, 'neck'], [-1.65, 2.35, .6], [-1.05, 2.85, .85], [-.4, 3.4, 1.12], [.3, 3.62, 1.3], [1.0, 3.55, 1.15], [1.65, 3.1, .85], [2.3, 2.6, .6, 'tail'], [2.9, 2.36, .42, 'tail2']].map(([z, y, h, b = 'body'], i) => [b, plate(h * .46, h, '#7a4326', '#e08a45', i % 2 ? .13 : -.13, y - .12, z, i % 2 ? -.13 : .13)]), ...both(d => [['tail3', cone(.08, .85, '#e9dcc0', .1 * d, 2.18, 4.1, .5, 0, -1.1 * d)], ['tail3', cone(.07, .7, '#e9dcc0', .06 * d, 2.24, 4.45, .5, 0, -1.0 * d)]])], eye: ['head', .27, 1.75, -3.05, .08] }; },
  파라사우롤로푸스: () => { const r1 = leg('h', .52, .7, 2.3, .4, 1, 3), r2 = leg('f', .48, -.95, 1.95, .2, 0, 3); return { res: .062, paint: PA('#9a4a4e', '#dcc3a0', '#5d2630', 2.3, .45, 'stripe', 2.6, [-2, -3], '#c2703f'), legs: ['h', 'f'],
    prims: [...chain([[0, 2.35, 1.5, .5], [0, 2.55, .7, .95, .86], [0, 2.6, -.3, 1.0, .86], [0, 2.75, -1.2, .7, .86]], 'body', .35), ...chain([[0, 2.75, -1.0, .66], [0, 3.35, -1.8, .4], [0, 3.95, -2.2, .34]], ['neck', 'neck2'], .25), ...chain([[0, 3.98, -2.25, .34], [0, 4.0, -2.8, .32, .85], [0, 3.8, -3.35, .2, 1], [0, 3.72, -3.75, .11, 2.0]], 'head', .13), ...chain([[0, 3.72, -2.7, .2], [0, 3.6, -3.65, .08, 2.0]], 'jaw', .04), ...both(d => [blob(.24 * d, 4.14, -2.72, .15, 'head', .09)]), ...chain([[0, 4.12, -2.85, .18, .8], [0, 4.62, -2.2, .17, .75], [0, 4.86, -1.5, .15, .75], [0, 4.85, -1.0, .09, .8]], 'head', .1), ...chain([[0, 2.4, 1.2, .62, .85], [0, 2.3, 2.5, .38, .8], [0, 2.25, 3.7, .22, .7], [0, 2.3, 4.9, .06]], ['tail', 'tail2', 'tail3'], .25), ...r1.out, ...r2.out],
    bones: [['neck', 'body', [0, 2.75, -1.1]], ['neck2', 'neck', [0, 3.35, -1.8]], ['head', 'neck2', [0, 3.95, -2.2]], ['jaw', 'head', [0, 3.75, -2.6]], ['tail', 'body', [0, 2.4, 1.3]], ['tail2', 'tail', [0, 2.3, 2.5]], ['tail3', 'tail2', [0, 2.25, 3.7]], ...r1.bones, ...r2.bones], ex: [...r1.ex], eye: ['head', .31, 4.12, -2.82, .09] }; },
  안킬로사우루스: () => { const r1 = leg('h', 1.0, 1.0, 1.1, .33, 1, 3), r2 = leg('f', .95, -.95, 1.05, .3, 0, 4), ex = []; for (let z = -1.2; z <= 1.7; z += .42) for (let i = -3; i <= 3; i++) { const x = i * .37 + (Math.round((z + 1.2) / .42) % 2 ? .18 : 0), t = 1 - Math.abs(z - .2) / 2.6; if (Math.abs(x) < 1.25 * t) ex.push(['body', cone(.15, .22 + .08 * hash(i, z), '#b79a68', x, 1.52 + Math.sqrt(Math.max(0, 1 - (x / 1.62) ** 2)) * .84 * (.72 + t * .3) - .06, z, .3, 0, -x * .75)]); }
    for (let z = -1.2; z <= 1.8; z += .5) for (const d of [1, -1]) ex.push(['body', cone(.16, .62, '#dccba4', 1.28 * d * (1 - Math.abs(z - .2) * .16), 1.45, z, 0, 0, -1.45 * d)]);
    return { res: .062, paint: PA('#6b5a40', '#bfa87c', '#45382a', 1.4, .6, 'spot', 2.2), legs: ['h', 'f'],
    prims: [...chain([[0, 1.4, 1.9, .5, 1.3], [0, 1.58, .9, .85, 1.5], [0, 1.6, -.2, .88, 1.6], [0, 1.5, -1.3, .68, 1.45]], 'body', .3), ...chain([[0, 1.45, -1.2, .56, 1.2], [0, 1.35, -1.9, .46, 1.2]], 'neck', .2), ...chain([[0, 1.36, -1.95, .46, 1.25], [0, 1.25, -2.5, .36, 1.3], [0, 1.1, -2.9, .2, 1.4]], 'head', .12), ...chain([[0, 1.05, -2.1, .24, 1.4], [0, .95, -2.8, .1, 2]], 'jaw', .04), ...both(d => [blob(.44 * d, 1.52, -2.35, .16, 'head', .1)]), ...chain([[0, 1.45, 1.6, .5, 1.2], [0, 1.35, 2.7, .3], [0, 1.35, 3.8, .2]], ['tail', 'tail2'], .2), ...both(d => [blob(.27 * d, 1.36, 4.1, .36, 'tail2', .15)]), blob(0, 1.38, 4.35, .3, 'tail2', .15), ...r1.out, ...r2.out],
    bones: [['neck', 'body', [0, 1.45, -1.3]], ['head', 'neck', [0, 1.35, -1.95]], ['jaw', 'head', [0, 1.1, -2.1]], ['tail', 'body', [0, 1.45, 1.7]], ['tail2', 'tail', [0, 1.35, 2.7]], ...r1.bones, ...r2.bones], ex: [...r1.ex, ...r2.ex, ...ex, ...both(d => [['head', cone(.13, .4, '#dccba4', .5 * d, 1.55, -1.95, .5, 0, -1.0 * d)]])], eye: ['head', .52, 1.5, -2.46, .08] }; },
  티라노사우루스: () => { const r1 = leg('h', .72, .45, 3.35, .62, 1, 3), teeth = []; for (let i = 0; i < 9; i++) for (const d of [1, -1]) { const u = i / 8, z = -3.15 - u * 1.62, x = (.46 - u * u * .24) * d; teeth.push(['head', cone(.055, .24 + (i % 2) * .06, '#f3ead2', x, 5.32 - u * .06, z, Math.PI, 0, .08 * d)]); if (i < 8) teeth.push(['jaw', cone(.045, .18, '#f3ead2', x * .84, 5.06 - u * .08, z + .1, 0, 0, 0)]); } return { res: .085, paint: PA('#5a5f3c', '#c8b88e', '#2f3320', 3.6, .32, 'stripe', 1.7, [-2.6, -4.2], '#6d5a3c'), legs: ['h'],
    prims: [...chain([[0, 3.6, 1.8, .72, .85], [0, 3.8, .8, 1.15, .84], [0, 3.95, -.5, 1.25, .84], [0, 4.4, -1.6, .92, .86]], 'body', .45), ...chain([[0, 4.3, -1.3, .9, .85], [0, 5.05, -2.0, .68, .85], [0, 5.55, -2.5, .62, .9]], ['neck', 'neck2'], .35), ...chain([[0, 5.65, -2.5, .64, .92], [0, 5.72, -3.1, .56, .95], [0, 5.62, -3.9, .4, .88], [0, 5.52, -4.65, .28, .92]], 'head', .16), ...chain([[0, 5.2, -2.6, .38, 1.1], [0, 4.95, -3.5, .26, 1.45], [0, 4.92, -4.5, .16, 1.6]], 'jaw', .06), ...both(d => [blob(.42 * d, 6.05, -3.2, .22, 'head', .13), blob(.5 * d, 5.5, -2.75, .34, 'head', .2), blob(.2 * d, 5.8, -4.5, .12, 'head', .08), ...chain([[.7 * d, 3.9, -1.55, .24], [.86 * d, 3.4, -1.75, .14]], 'body', .14), ...chain([[.86 * d, 3.4, -1.75, .13], [.74 * d, 3.32, -2.2, .09]], 'body', .06), ...chain([[.72 * d, 3.34, -2.2, .06], [.66 * d, 3.18, -2.38, .035]], 'body', .03)]), ...chain([[0, 3.65, 1.4, .92, .82], [0, 3.6, 3.0, .56, .82], [0, 3.6, 4.6, .32, .82], [0, 3.8, 6.4, .08]], ['tail', 'tail2', 'tail3'], .4), ...r1.out],
    bones: [['neck', 'body', [0, 4.35, -1.4]], ['neck2', 'neck', [0, 5.05, -2]], ['head', 'neck2', [0, 5.6, -2.5]], ['jaw', 'head', [0, 5.35, -2.75]], ['tail', 'body', [0, 3.65, 1.6]], ['tail2', 'tail', [0, 3.6, 3]], ['tail3', 'tail2', [0, 3.6, 4.6]], ...r1.bones], ex: [...r1.ex, ...teeth], eye: ['head', .53, 5.98, -3.36, .125], roar: .55 }; },
  플레시오사우루스: () => ({ res: .07, paint: PA('#33505e', '#c3ccc0', '#1e343f', .4, .9, 'spot', 1.6), legs: [], prims: [...chain([[0, .2, 2.0, .45, 1.2], [0, .35, .8, .85, 1.45], [0, .4, -.4, .88, 1.45], [0, .42, -1.5, .58, 1.2]], 'body', .35), ...chain([[0, .45, -1.3, .56], [0, 1.4, -2.3, .4], [0, 2.8, -2.75, .3], [0, 3.85, -3.1, .27]], ['neck', 'neck2', 'neck3'], .25), ...chain([[0, 3.9, -3.1, .29], [0, 3.95, -3.6, .27, 1], [0, 3.82, -4.35, .12, 1.2]], 'head', .12), ...chain([[0, 3.76, -3.5, .17, 1.2], [0, 3.68, -4.3, .07, 1.6]], 'jaw', .04), ...both(d => [blob(.2 * d, 4.1, -3.58, .12, 'head', .07), ...chain([[1.0 * d, .2, -.9, .3], [2.4 * d, -.1, -.2, .12]], 'fl' + (d > 0 ? 'R' : 'L'), .2), ...chain([[1.0 * d, .2, 1.2, .26], [2.1 * d, -.1, 1.9, .1]], 'fl' + (d > 0 ? 'R' : 'L'), .2)]), ...chain([[0, .2, 1.8, .4], [0, .1, 3.4, .06]], 'tail', .2)],
    bones: [['neck', 'body', [0, .45, -1.3]], ['neck2', 'neck', [0, 1.4, -2.3]], ['neck3', 'neck2', [0, 2.8, -2.75]], ['head', 'neck3', [0, 3.9, -3.1]], ['jaw', 'head', [0, 3.8, -3.4]], ['tail', 'body', [0, .2, 1.8]], ['flR', 'body', [.9, .2, 0]], ['flL', 'body', [-.9, .2, 0]]], ex: [], eye: ['head', .27, 4.08, -3.66, .075] }),
};
const MOUTH = { 트리케라톱스: [1.5, -4.05, 1.63, -2.75, .6], 브라키오사우루스: [10.5, -6.7, 10.64, -5.35, .5], 스테고사우루스: [1.415, -3.85, 1.51, -2.95, .35], 파라사우롤로푸스: [3.65, -4.2, 3.76, -2.95, .45], 안킬로사우루스: [1.02, -3.3, 1.14, -2.35, .7], 티라노사우루스: [5.17, -5.2, 5.33, -2.95, .75], 플레시오사우루스: [3.745, -4.7, 3.82, -3.5, .35] };
const cache = {};
function species(name) {
  if (cache[name]) return cache[name]; const s = SP[name](); { const [a, c, d, e, h] = MOUTH[name], r = s.res * 1.05; s.prims.push({ a: [0, a, c], b: [0, d, e], ra: r * 1.15, rb: r * .8, w: h / r, k: .02, cut: true, bone: 'head' }); } s.bones = [['body', null, [0, 0, 0]], ...s.bones]; s.geo = surface(s.prims, s.res, s.paint, s.bones); s.low = surface(s.prims, s.res * 2.3, s.paint, s.bones); s.rigid = {};
  for (const [b, g] of s.ex) (s.rigid[b] ||= []).push(g.index ? g.toNonIndexed() : g); for (const b in s.rigid) s.rigid[b] = mergeGeometries(s.rigid[b]); s.eyeG = eye(s.eye[4]); return cache[name] = s;
}
export const NAMES = [...Object.keys(SP), '프테라노돈'];
export const prepare = n => n === '프테라노돈' ? ptero() : species(n);
export function makeDino(name) {
  if (name === '프테라노돈') return makePtero(); const s = species(name), g = new THREE.Group(), B = {}, list = [];
  for (const [n, p, q] of s.bones) { const b = new THREE.Bone(), o = p ? s.bones.find(e => e[0] === p)[2] : [0, 0, 0]; b.position.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); B[n] = b; list.push(b); if (p) B[p].add(b); }
  const m = new THREE.SkinnedMesh(s.geo, name === '파라사우롤로푸스' || name === '스테고사우루스' ? SKIN : SKIN); m.add(B.body); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(list)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); g.userData.lod = f => { const q = f ? s.low : s.geo; if (m.geometry !== q) m.geometry = q; m.castShadow = !f; };
  const at = n => s.bones.find(e => e[0] === n)[2];
  for (const b in s.rigid) { const q = at(b), r = new THREE.Mesh(s.rigid[b], HORN); r.position.set(-q[0], -q[1], -q[2]); r.castShadow = true; B[b].add(r); }
  { const [b, x, y, z] = s.eye, q = at(b); for (const d of [1, -1]) { const e = new THREE.Mesh(s.eyeG, EYE); e.position.set(x * d - q[0], y - q[1], z - q[2]); e.rotation.y = d > 0 ? .28 : Math.PI - .28; B[b].add(e); } }
  const L = s.legs.flatMap((n, i) => ['R', 'L'].map((d, j) => [B[n + d], B[n + d + '2'], B[n + d + '3'], (s.legs.length > 1 ? i * .5 : 0) * Math.PI + j * Math.PI, n === 'h']));
  g.userData.anim = (t, gait = 1, roar = 0) => {
    const w = t * 4.6 * gait, k = gait ? Math.min(1, .55 + gait * .25) : 0;
    for (const [a, b, c, ph, hind] of L) { const u = Math.sin(w + ph) * .46 * k, f = Math.max(0, Math.cos(w + ph)) * .75 * k * (hind ? -1 : 1); a.rotation.x = u + (hind ? -f * .3 : -f * .35); b.rotation.x = f; c.rotation.x = -(a.rotation.x + f) * .7; }
    B.body.position.y = k * Math.abs(Math.sin(w)) * .09; B.body.rotation.z = Math.sin(w) * .025 * k; B.body.rotation.x = Math.sin(w * 2) * .012 * k;
    const n = ['neck', 'neck2', 'neck3'].filter(q => B[q]); n.forEach((q, i) => { B[q].rotation.x = Math.sin(t * 1.3 - i * .6) * .045 + roar * (s.roar ? .1 : .14); B[q].rotation.y = Math.sin(t * .7 - i * .5) * .1; });
    B.head.rotation.x = Math.sin(t * 1.3 + 1) * .05 + roar * .12 - (k ? Math.sin(w * 2) * .02 : 0); B.head.rotation.y = Math.sin(t * .9) * .1; B.jaw.rotation.x = -(.03 + Math.max(0, Math.sin(t * 1.1)) * .04 + roar * (s.roar || .35));
    ['tail', 'tail2', 'tail3'].forEach((q, i) => { if (B[q]) { B[q].rotation.y = Math.sin(t * 1.9 - i * .8) * (.12 + i * .05); B[q].rotation.x = Math.sin(t * 1.1 - i) * .04; } }); if (B.flR) { B.flR.rotation.z = Math.sin(t * 2) * .2; B.flL.rotation.z = -Math.sin(t * 2) * .2; }
  };
  g.userData.anim(0); return g;
}
// ---------- 날개
function membrane(f, W, le, te, seg, c1, c2) { const pos = [], cc = [], idx = [], a = col(c1), b = col(c2), n = 10; for (let i = 0; i <= seg; i++) { const u = i / seg, L = le(u), T = te(u); for (let j = 0; j <= n; j++) { const v = j / n; pos.push(u * W * f, L[1] * (1 - v) + T[1] * v - Math.sin(v * Math.PI) * .1 * (1 - u * .5), lerp(L[0], T[0], v)); const k = a.clone().lerp(b, ss(.5, 1, v) * .8 + u * .15).multiplyScalar(.8 + .3 * noise(u * 9, v * 5) - (Math.abs(Math.sin(u * W * 2.6 + v * 1.5)) < .13 ? .18 : 0)); cc.push(k.r, k.g, k.b); } } for (let i = 0; i < seg; i++) for (let j = 0; j < n; j++) { const q = i * (n + 1) + j; idx.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const WM = mat('SKIN', { scale: .9, side: THREE.DoubleSide }); let WG;
export function wing(f) {
  WG ||= {}; const K = WG[f] ||= (() => { const pt = () => col('#a8623a'); return { mi: membrane(f, 2.2, u => [-.5 - .4 * Math.sin(u * 1.57), .06], u => [1.05 - .3 * u - .22 * Math.sin(u * Math.PI), 0], 14, '#b06a40', '#e2b078'), mo: membrane(f, 3.6, u => [-.9 + u * u * 1.35, .04], u => [.75 - .38 * Math.sin(u * 3) + u * u * -.24, 0], 18, '#b06a40', '#8c4a2c'),
    bi: surface(chain([[0, .04, -.45, .2], [1.1 * f, .1, -.82, .13], [2.2 * f, .06, -.9, .12]], 0, .1), .035, pt), bo: surface([...chain([[0, 0, -.9, .12], [1.3 * f, .03, -.74, .07], [3.55 * f, .03, .42, .015]], 0, .05), ...[0, 1, 2].flatMap(i => chain([[.05 * f, 0, -.92, .045], [(.05 + i * .12) * f, -.06, -1.16 + i * .04, .02]], 0, .03))], .03, pt) }; })();
  const inner = new THREE.Group(), outer = new THREE.Group(), M = (g, m) => { const q = new THREE.Mesh(g, m); q.castShadow = true; q.frustumCulled = false; return q; }; outer.position.set(2.2 * f, .05, 0); outer.add(M(K.mo, WM), M(K.bo, SKINF)); inner.add(M(K.mi, WM), M(K.bi, SKINF), outer);
  return { g: inner, flap(t, amp = 1) { const a = Math.sin(t); inner.rotation.z = f * (a * .4 * amp + .08); outer.rotation.z = f * (Math.sin(t - .9) * .46 * amp - .12); } };
}
let PG; function ptero() { return PG ||= { body: surface([...chain([[0, 0, 1.2, .12], [0, 0, .6, .3], [0, .05, -.35, .42], [0, .2, -1.05, .24], [0, .42, -1.6, .25]], 0, .2), ...chain([[0, .42, -1.65, .24, .85], [0, .38, -2.2, .13, .8], [0, .25, -3.4, .03]], 0, .1), ...chain([[0, .5, -1.6, .13, .5], [0, .95, -1.0, .1, .5], [0, 1.2, -.3, .03, .6]], 0, .1), ...both(d => [blob(.16 * d, .52, -1.74, .1, 0, .06), ...chain([[.15 * d, -.05, .8, .13], [.2 * d, -.12, 1.6, .05]], 0, .08)])], .045, (x, y, z, a, b) => { const m = fbm(z * 2, y * 2); return z < -2 ? col('#d9a04c').multiplyScalar(.8 + m * .4) : y > .62 ? col('#2f8f8a').lerp(col('#e0733a'), ss(.8, 1.2, y)) : col('#e6cfa4').lerp(col('#a8623a'), ss(-.4, .3, b + (m - .5))); }), eye: eye(.07) }; }
function makePtero() { const s = ptero(), g = new THREE.Group(), m = new THREE.Mesh(s.body, SKINF); m.castShadow = true; g.add(m); for (const d of [1, -1]) { const e = new THREE.Mesh(s.eye, EYE); e.position.set(.23 * d, .53, -1.78); if (d < 0) e.rotation.y = Math.PI; m.add(e); } const l = wing(-1), r = wing(1); l.g.position.x = -.25; r.g.position.x = .25; g.add(l.g, r.g); g.userData.anim = t => { const a = .4 + .6 * ss(-.2, .6, Math.sin(t * .5)); l.flap(t * 4.4, a); r.flap(t * 4.4, a); m.position.y = -Math.sin(t * 4.4) * .12 * a; }; return g; }

// ---------- 내가 타는 공룡과 두 손
const MG = {}; const CLOTH = mat('CLOTH'), LEATHER = mat('CLOTH', { roughness: .6 }), WOOD = mat('BARK', { });
function mountGeo(fly) {
  const key = fly ? 'f' : 'r'; if (MG[key]) return MG[key]; const y0 = 0;
  const run = [...chain([[0, -.35, 1.3, .95, 1.05], [0, -.2, .3, .92, 1.0], [0, .1, -.55, .72, .92], [0, .42, -1.3, .5, .92], [0, .78, -2.0, .4, .95]], 0, .3), ...chain([[0, .86, -2.1, .4, 1.0], [0, .98, -2.6, .42, 1.08], [0, .86, -3.2, .32, 1.1], [0, .74, -3.85, .2, 1.25]], 0, .14), ...both(d => [blob(.36 * d, 1.27, -2.72, .19, 0, .1), ...chain([[.3 * d, 1.32, -2.55, .1], [.34 * d, 1.24, -3.05, .05]], 0, .07), blob(.4 * d, .82, -2.45, .24, 0, .16), blob(.13 * d, .93, -3.8, .09, 0, .06), ...chain([[.75 * d, -.35, .2, .55], [.62 * d, -.3, -.5, .35]], 0, .3)])];
  const fl = [...chain([[0, -.35, 1.2, .8, 1.05], [0, -.22, .2, .82, 1.05], [0, .06, -.7, .6, .95], [0, .34, -1.5, .36], [0, .58, -2.2, .3]], 0, .25), ...chain([[0, .62, -2.3, .33, .95], [0, .6, -2.85, .26, .95], [0, .42, -3.6, .14, .9], [0, .2, -4.9, .025]], 0, .1), ...chain([[0, .82, -2.5, .16, .5], [0, 1.18, -2.1, .13, .45], [0, 1.4, -1.6, .04, .6]], 0, .1), ...both(d => [blob(.25 * d, .78, -2.6, .13, 0, .07), blob(.55 * d, -.1, -.6, .34, 0, .25)])];
  const P = fly ? (x, y, z, a, b) => { const m = fbm(z * 2 + 3, x * 2); return z < -3 ? col('#d9a04c').multiplyScalar(.75 + m * .5) : y > .95 && z < -1.4 ? col('#2f8f8a').lerp(col('#e0733a'), ss(1.1, 1.4, y)) : col('#e0c795').lerp(col('#9c5834'), ss(-.5, .2, b + (m - .5))).lerp(col('#5d2f1c'), PAT.stripe(z, x, 4) * .5 * ss(.2, .8, b)); }
    : (x, y, z, a, b) => { const m = fbm(z * 1.8 + 3, x * 1.8); return col('#d2bb82').lerp(col('#4f7a3f'), ss(-.6, .1, b + (m - .5) * .8)).lerp(col('#22401f'), PAT.stripe(z, x, 4.4) * .68 * ss(.1, .7, b)).lerp(col('#b8752f'), ss(-2.9, -3.7, z) * .35).multiplyScalar(.8 + m * .42); };
  const o = MG[key] = { body: surface(fly ? fl : run, .036, P), eye: eye(fly ? .085 : .12) };
  const top = fly ? [] : [[.86, -.85], [.93, -1.12], [1.03, -1.4], [1.14, -1.67], [1.25, -1.94], [1.36, -2.2], [1.42, -2.46]].map(([y, z], i) => cone(.12 - i * .009, .36 - i * .02, '#c8742e', 0, y - .1, z, .55, 0, 0, .25));
  if (top.length) o.spikes = mergeGeometries(top.map(g => g.toNonIndexed()));
  return o;
}
let HG; function handGeo() { // 막대를 감싸 쥔 가죽 장갑
  return HG ||= (() => { const p = [...chain([[0, .035, .1, .062, 1.25], [0, .075, .02, .06, 1.35]], 0, .05)]; for (let i = 0; i < 4; i++) { const x = -.068 + i * .045, r = .031 - (i === 3 || i === 0 ? .003 : 0); p.push(...chain([[x, .088, -.005, r], [x, .062, -.075, r], [x, -.004, -.092, r * .95], [x, -.052, -.055, r * .85]], 0, .012)); } p.push(...chain([[-.075, .03, .075, .034], [-.1, .005, -.005, .031], [-.075, -.045, -.05, .026]], 0, .02), ...chain([[0, .015, .14, .066, 1.1], [0, -.02, .23, .07, 1.05]], 0, .05));
    const sl = [...chain([[0, -.02, .2, .088, 1.05], [0, -.06, .32, .1], [0, -.17, .6, .115], [0, -.36, .98, .14]], 0, .05), { a: [0, -.015, .185, 0], b: [0, -.022, .215, 0], ra: .1, rb: .1, w: 1.05, k: .02, bone: 0 }, ...[.36, .47, .6, .74].map((z, i) => ({ a: [-.05, -.02 - (z - .2) * .5, z], b: [.07, -.05 - (z - .2) * .42, z + .04], ra: .1, rb: .095, w: 1.1, k: .05, bone: 0 }))];
    return { hand: surface(p, .0085, (x, y, z) => { const m = fbm(x * 20, z * 20 + y * 9); return col('#b07f4a').multiplyScalar(.6 + m * .75); }), sleeve: surface(sl, .017, (x, y, z) => { const s = z < .235 ? .55 : 1; return new THREE.Color(s, s, s); }) }; })();
}
const cyl = (r1, r2, h, c, x, y, z, rx = 0, ry = 0, rz = 0) => tint(new THREE.CylinderGeometry(r1, r2, h, 18, 4), c).applyMatrix4(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1))).toNonIndexed();
export function makeMount(kind, sleeveC) {
  const fly = kind === 'fly', s = mountGeo(fly), h = handGeo(), g = new THREE.Group(), M = (a, b) => { const m = new THREE.Mesh(a, b); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };
  const neck = new THREE.Group(); neck.position.set(0, 1.6, 0); neck.scale.set(.92, .88, 1); neck.add(M(s.body, SKINF)); if (s.spikes) neck.add(M(s.spikes, HORN));
  for (const d of [1, -1]) { const e = M(s.eye, EYE); e.position.set((fly ? .34 : .49) * d, fly ? .8 : 1.26, fly ? -2.66 : -2.8); e.rotation.y = d > 0 ? .5 : Math.PI - .5; neck.add(e); } g.add(neck);
  const bar = new THREE.Group(); bar.position.set(0, 2.72, -1.02); const gold = mat('HORN', { metalness: .85, roughness: .3 });
  bar.add(M(mergeGeometries([cyl(.042, .046, 1.42, '#7a4a28', 0, 0, 0, 0, 0, Math.PI / 2), cyl(.05, .08, .62, '#5c3519', 0, -.3, .03, .1)]), WOOD), M(mergeGeometries([cyl(.056, .056, .07, '#d8a645', .7, 0, 0, 0, 0, Math.PI / 2), cyl(.056, .056, .07, '#d8a645', -.7, 0, 0, 0, 0, Math.PI / 2), cyl(.062, .062, .1, '#d8a645', 0, 0, 0, 0, 0, Math.PI / 2), tint(new THREE.TorusGeometry(.13, .02, 10, 26), '#d8a645').applyMatrix4(new THREE.Matrix4().makeTranslation(0, .16, 0)).toNonIndexed()]), gold));
  const SL = mat('CLOTH'); SL.color.set(sleeveC); for (const d of [1, -1]) { const q = new THREE.Group(); q.add(M(h.hand, LEATHER), M(h.sleeve, SL)); q.scale.set(d * 1.35, 1.35, 1.35); q.position.set(.47 * d, .005, .01); q.rotation.set(.12, -.2 * d, 0); bar.add(q); }
  g.add(bar);
  const sad = tint(new THREE.SphereGeometry(1, 40, 24), '#6e3b1f', (x, y) => .6 + .5 * y).toNonIndexed(); sad.scale(.93, .62, 1.05); sad.translate(0, 1.55, .42); g.add(M(sad, LEATHER));
  let wl, wr; if (fly) { wl = wing(-1); wr = wing(1); for (const [w, d] of [[wl, -1], [wr, 1]]) { w.g.position.set(.62 * d, 1.3, -1.15); w.g.scale.set(1.25, .9, 1.05); g.add(w.g); } }
  g.userData.anim = (t, steer, roar, gait) => {
    neck.rotation.y = -steer * .2; neck.rotation.z = -steer * .1; neck.rotation.x = fly ? Math.sin(t * 2.4) * .03 + roar * .12 : Math.sin(gait * 2) * .03 + roar * .16;
    bar.rotation.z = -steer * .5; bar.rotation.y = -steer * .22; if (fly) { const w = t * (3.2 + roar * 5); wl.flap(w); wr.flap(w); }
  };
  return g;
}
