import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mat, noise, fbm, clamp, ss, lerp, col, tint, hash } from './gfx.js';
import { surface, skin as hideOf, chain, blob, both, cone, eye, PAT, KINDS, FISH, grow, unpack } from './forms.js';
export { surface, chain };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const SKIN = mat('SKIN', { scale: .72 }), SKINF = mat('SKIN', { scale: 1.15 }), SKINM = mat('SKIN', { scale: 1.75 }), HORN = mat('HORN'), EYE = mat('CARD', { roughness: .08, envMapIntensity: 1.6 });
EYE.customProgramCacheKey = () => 'eye'; { const o = EYE.onBeforeCompile; EYE.onBeforeCompile = s => { o(s); s.fragmentShader = s.fragmentShader.replace('rgh = .78;', 'rgh = .06;').replace(/\{ float bk[^}]*\}/, ''); }; }

// ---------- 공룡 몸은 일꾼 여럿이 나누어 빚는다
const cache = {}, wait = {}; let crew = [];
export const NAMES = [...KINDS, ...FISH];
export const bodyOf = n => cache[n].geo;
export function growAll() {
  const q = [...KINDS, ...FISH].sort((a, b) => /사우루스|톱스/.test(b) - /사우루스|톱스/.test(a)), left = new Set(q), done = {};
  for (const n of q) wait[n] = new Promise(r => done[n] = r);
  const put = (n, o) => { if (!left.has(n)) return; left.delete(n); cache[n] = o; done[n](); }, solo = () => { for (const w of crew) w.terminate(); crew = []; (async () => { for (const n of [...left]) { put(n, grow(n)); await new Promise(r => setTimeout(r)); } })(); };
  try {
    const v = (document.querySelector('script[src*="tv.js"]').src.split('?')[1] || ''); let i = 0;
    for (let k = 0; k < clamp((navigator.hardwareConcurrency || 4) - 1, 1, 5); k++) { const w = new Worker('grow.js' + (v ? '?' + v : '')); crew.push(w); const next = () => { if (i < q.length) w.postMessage(q[i++]); else w.terminate(); }; w.onmessage = e => { put(e.data[0], unpack(e.data[1])); next(); }; w.onerror = e => { e.preventDefault(); solo(); }; next(); }
  } catch { solo(); }
}
export const grown = n => wait[n];
const HIP = {};
export function makeDino(name) {
  const s = cache[name]; if (!s.low) return makePtero(name, s);
  const g = new THREE.Group(), B = {}, list = [], M = s.meta, at = n => M.bones.find(e => e[0] === n)[2];
  for (const [n, p, q] of M.bones) { const b = new THREE.Bone(), o = p ? at(p) : [0, 0, 0]; b.position.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); B[n] = b; list.push(b); if (p) B[p].add(b); }
  const skin = new THREE.SkinnedMesh(s.geo, SKIN); skin.add(B.body); skin.updateMatrixWorld(true); const sk = new THREE.Skeleton(list), ms = [skin];
  if (s.horn) ms.push(new THREE.SkinnedMesh(s.horn, HORN)); ms.push(new THREE.SkinnedMesh(s.eyes, EYE)); for (const m of ms) { m.bind(sk, skin.matrixWorld); m.frustumCulled = false; g.add(m); } const eyes = ms[ms.length - 1];
  skin.castShadow = skin.receiveShadow = true; if (s.horn) ms[1].castShadow = true;
  g.userData.lod = f => { const q = f ? s.low : s.geo; if (skin.geometry !== q) skin.geometry = q; eyes.visible = !f; skin.castShadow = !f; };
  const L = M.legs.flatMap((n, i) => ['R', 'L'].map((d, j) => [B[n + d], B[n + d + '2'], B[n + d + '3'], (M.legs.length > 1 ? i * .5 : 0) * Math.PI + j * Math.PI, n === 'h']));
  const N = ['neck', 'neck2', 'neck3', 'neck4'].filter(q => B[q]), TT = ['tail', 'tail2', 'tail3', 'tail4'].filter(q => B[q]), eat = M.eat || 0, NL = N.length || 1; g.userData.hip = M.hip || 1; g.userData.meta = M;
  // o: ph 걸음, k 걸음 크기, eat 먹기, roar 울기, swing 꼬리 치기, dip 고개 숙이기
  g.userData.anim = (t, o) => {
    const w = o.ph, k = o.k || 0, roar = o.roar || 0, sw = o.swing || 0;
    if (M.swim) {
      const f = M.fish ? 1 : M.big ? .75 : .3, a = w * (M.turtle ? .6 : 1); B.body.rotation.y = M.turtle ? 0 : Math.sin(a) * .06 * f; TT.forEach((q, i) => { B[q].rotation.y = Math.sin(a - .8 - i * .75) * (.16 + i * .1) * f; });
      for (const [q, sg, p] of [['fl', 1, 0], ['hl', .8, 1.4]]) for (const [d, e] of [['R', 1], ['L', -1]]) if (B[q + d]) { const c = M.fish || M.big ? .16 : M.turtle ? .6 : .42; B[q + d].rotation.z = e * (Math.sin(a - p) * c * sg + .05); B[q + d].rotation.x = Math.cos(a - p) * c * .5 * sg; }
      N.forEach((q, i) => { B[q].rotation.y = Math.sin(t * .8 - i * .6) * .09; B[q].rotation.x = Math.sin(t * .6 - i * .5) * .05 + roar * .08; }); B.head.rotation.y = Math.sin(t * .8 - 2) * .1; B.jaw.rotation.x = -(.03 + roar * (M.roar || .4)); B.body.position.y = Math.sin(a) * (M.turtle ? .12 : .04); return;
    }
    for (const [a, b, c, ph, hind] of L) { const u = Math.sin(w + ph) * .46 * k, f = Math.max(0, Math.cos(w + ph)) * .75 * k * (hind ? -1 : 1); a.rotation.x = u + (hind ? -f * .3 : -f * .35); b.rotation.x = f; c.rotation.x = -(a.rotation.x + f) * .7; }
    B.body.position.y = k * Math.abs(Math.sin(w)) * .09; B.body.rotation.z = Math.sin(w) * .025 * k; B.body.rotation.x = Math.sin(w * 2) * .012 * k - (o.dip || 0);
    { const a = o.rear || 0; B.body.position.z = 0; if (a) { const [, hy, hz] = at('hR'); B.body.rotation.x += a; B.body.position.y += hy - (hy * Math.cos(a) - hz * Math.sin(a)); B.body.position.z = hz - (hy * Math.sin(a) + hz * Math.cos(a)); for (const [q, b, , , hind] of L) if (hind) q.rotation.x -= a; else { q.rotation.x -= a * .7; b.rotation.x += a * 1.1; } } }
    const e = o.eat || 0; N.forEach((q, i) => { B[q].rotation.x = Math.sin(t * 1.3 - i * .6) * .045 + roar * (M.roar ? .1 : .14) - e * eat * (1.6 / NL) - (o.dip || 0) * .1; B[q].rotation.y = Math.sin(t * .7 - i * .5) * .1 * (1 - e * .4) + (o.look || 0) / NL; });
    B.head.rotation.x = Math.sin(t * 1.3 + 1) * .05 + roar * .12 - (k ? Math.sin(w * 2) * .02 : 0) + e * eat * .3; B.head.rotation.y = Math.sin(t * .9) * .1; B.jaw.rotation.x = -(.03 + Math.max(0, Math.sin(t * 1.1)) * .04 + e * Math.max(0, Math.sin(t * 5)) * .12 + roar * (M.roar || .35));
    TT.forEach((q, i) => { B[q].rotation.y = Math.sin(t * 1.9 - i * .8) * (.12 + i * .05) * (M.whip ? .6 : 1) + sw * Math.sin(t * 7 - i * .7) * (.32 + i * .1); B[q].rotation.x = Math.sin(t * 1.1 - i) * .04 + (o.dip || 0) * .8 / TT.length; });
  };
  g.userData.anim(0, { ph: 0 }); return g;
}
// 이름표에 넣을 옆모습
export function shadowOf(name) { const s = cache[name], T = []; if (s.low) for (const g of [s.low, s.horn].filter(Boolean)) { const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count; for (let i = 0; i < n; i++) { const q = ix ? ix.getX(i) : i; T.push(p.getZ(q), p.getY(q)); } } else return null; let z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < T.length; i += 2) { z0 = Math.min(z0, T[i]); z1 = Math.max(z1, T[i]); y0 = Math.min(y0, T[i + 1]); y1 = Math.max(y1, T[i + 1]); } return { T, z0, z1, y0, y1 }; }
export const lengthOf = n => { const g = cache[n].geo; g.computeBoundingBox(); const b = g.boundingBox; return cache[n].low ? b.max.z - b.min.z : 11.6; };
// ---------- 날개
function membrane(f, W, le, te, seg, c1, c2) { const pos = [], cc = [], idx = [], a = col(c1), b = col(c2), n = 10; for (let i = 0; i <= seg; i++) { const u = i / seg, L = le(u), T = te(u); for (let j = 0; j <= n; j++) { const v = j / n; pos.push(u * W * f, L[1] * (1 - v) + T[1] * v - Math.sin(v * Math.PI) * .1 * (1 - u * .5), lerp(L[0], T[0], v)); const k = a.clone().lerp(b, ss(.5, 1, v) * .8 + u * .15).multiplyScalar(.8 + .3 * noise(u * 9, v * 5) - (Math.abs(Math.sin(u * W * 2.6 + v * 1.5)) < .13 ? .18 : 0)); cc.push(k.r, k.g, k.b); } } for (let i = 0; i < seg; i++) for (let j = 0; j < n; j++) { const q = i * (n + 1) + j; idx.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const WM0 = mat('SKIN', { scale: .9, side: THREE.DoubleSide }); let WG;
export function wing(f, WM = WM0) {
  WG ||= {}; const K = WG[f] ||= (() => { const pt = () => col('#a8623a'); return { mi: membrane(f, 2.2, u => [-.5 - .4 * Math.sin(u * 1.57), .06], u => [1.05 - .3 * u - .22 * Math.sin(u * Math.PI), 0], 14, '#b06a40', '#e2b078'), mo: membrane(f, 3.6, u => [-.9 + u * u * 1.35, .04], u => [.75 - .38 * Math.sin(u * 3) + u * u * -.24, 0], 18, '#b06a40', '#8c4a2c'),
    bi: surface(chain([[0, .04, -.45, .2], [1.1 * f, .1, -.82, .13], [2.2 * f, .06, -.9, .12]], 0, .1), .035, pt), bo: surface([...chain([[0, 0, -.9, .12], [1.3 * f, .03, -.74, .07], [3.55 * f, .03, .42, .015]], 0, .05), ...[0, 1, 2].flatMap(i => chain([[.05 * f, 0, -.92, .045], [(.05 + i * .12) * f, -.06, -1.16 + i * .04, .02]], 0, .03))], .03, pt) }; })();
  const inner = new THREE.Group(), outer = new THREE.Group(), M = (g, m) => { const q = new THREE.Mesh(g, m); q.castShadow = true; q.frustumCulled = false; return q; }; outer.position.set(2.2 * f, .05, 0); outer.add(M(K.mo, WM), M(K.bo, SKINF)); inner.add(M(K.mi, WM), M(K.bi, SKINF), outer);
  return { g: inner, flap(t, amp = 1) { const a = Math.sin(t); inner.rotation.z = f * (a * .4 * amp + .08); outer.rotation.z = f * (Math.sin(t - .9) * .46 * amp - .12); } };
}

const WM2 = mat('SKIN', { scale: .9, side: THREE.DoubleSide, color: '#8fa2c4' });
function makePtero(name, s) { const Q = name === '케찰코아틀루스', g = new THREE.Group(), m = new THREE.Mesh(s.geo, SKINF); m.castShadow = true; g.add(m); s.eye ||= eye(Q ? .06 : .07, '#ee8a1e', 1); for (const d of [1, -1]) { const e = new THREE.Mesh(s.eye, EYE); e.position.set(...(Q ? [.19 * d, .75, -2.99] : [.23 * d, .53, -1.78])); if (d < 0) e.rotation.y = Math.PI; m.add(e); } const l = wing(-1, Q ? WM2 : WM0), r = wing(1, Q ? WM2 : WM0); l.g.position.x = -.25; r.g.position.x = .25; g.add(l.g, r.g); const sp = Q ? 2.2 : 4.4; g.userData.anim = t => { const a = .4 + .6 * ss(-.2, .6, Math.sin(t * .5)); l.flap(t * sp, a); r.flap(t * sp, a); m.position.y = -Math.sin(t * sp) * .12 * a; }; g.userData.hip = 1; return g; }

// ---------- 내가 타는 공룡과 두 손
const MG = {}; const CLOTH = mat('CLOTH'), LEATHER = mat('CLOTH', { roughness: .6 }), WOOD = mat('BARK', { });
function mountGeo(fly) {
  const key = fly ? 'f' : 'r'; if (MG[key]) return MG[key]; const y0 = 0;
  const run = [...chain([[0, -.35, 1.3, .95, 1.05], [0, -.2, .3, .92, 1.0], [0, .1, -.55, .72, .92], [0, .42, -1.3, .5, .92], [0, .78, -2.0, .4, .95]], 0, .3), ...chain([[0, .86, -2.1, .4, 1.0], [0, .98, -2.6, .42, 1.08], [0, .86, -3.2, .32, 1.1], [0, .74, -3.85, .2, 1.25]], 0, .14), ...both(d => [blob(.36 * d, 1.27, -2.72, .19, 0, .1), ...chain([[.3 * d, 1.32, -2.55, .1], [.34 * d, 1.24, -3.05, .05]], 0, .07), blob(.4 * d, .82, -2.45, .24, 0, .16), blob(.13 * d, .93, -3.8, .09, 0, .06), ...chain([[.75 * d, -.35, .2, .55], [.62 * d, -.3, -.5, .35]], 0, .3)])];
  const fl = [...chain([[0, -.35, 1.2, .8, 1.05], [0, -.22, .2, .82, 1.05], [0, .06, -.7, .6, .95], [0, .34, -1.5, .36], [0, .58, -2.2, .3]], 0, .25), ...chain([[0, .62, -2.3, .33, .95], [0, .6, -2.85, .26, .95], [0, .42, -3.6, .14, .9], [0, .2, -4.9, .025]], 0, .1), ...chain([[0, .82, -2.5, .16, .5], [0, 1.18, -2.1, .13, .45], [0, 1.4, -1.6, .04, .6]], 0, .1), ...both(d => [blob(.25 * d, .78, -2.6, .13, 0, .07), blob(.55 * d, -.1, -.6, .34, 0, .25)])];
  const P = fly ? (x, y, z, a, b) => { const m = fbm(z * 2 + 3, x * 2); return z < -3 ? col('#d9a04c').multiplyScalar(.75 + m * .5) : y > .95 && z < -1.4 ? col('#b85a26').lerp(col('#3a221a'), ss(1.12, 1.3, y)) : col('#ecd08a').lerp(col('#a9612f'), ss(-.5, .2, b + (m - .5))).lerp(col('#6b2c12'), PAT.stripe(z, x, 4) * .55 * ss(.2, .8, b)); }
    : (x, y, z, a, b) => { const m = fbm(z * 1.8 + 3, x * 1.8); return col('#d2bb82').lerp(col('#4f7a3f'), ss(-.6, .1, b + (m - .5) * .8)).lerp(col('#22401f'), PAT.stripe(z, x, 4.4) * .68 * ss(.1, .7, b)).lerp(col('#b8752f'), ss(-2.9, -3.7, z) * .35).multiplyScalar(.8 + m * .42); };
  const o = MG[key] = { body: hideOf(fly ? fl : run, .036, P), eye: eye(fly ? .085 : .12, '#ee8a1e', 1) };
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
  const neck = new THREE.Group(); neck.position.set(0, 1.6, 0); neck.scale.set(.92, .88, 1); neck.add(M(s.body, SKINM)); if (s.spikes) neck.add(M(s.spikes, HORN));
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
