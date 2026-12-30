// 공룡 위에 떠 있는 이름표와, 처음 만났을 때 나오는 크기 견주기 카드
import * as THREE from 'three';
import { INFO, packs } from './life.js';
import { shadowOf } from './beast.js';
import { ground } from './world.js';
const ICON = {
  leaf: '<path d="M20 4C10 4 4 9 4 15c0 2 .8 3.7 2 5 1-5 4-8 8-10-3 3-5.5 6-6.5 11C14 22 20 16 20 4z"/>',
  meat: '<path d="M14.5 3.5a6 6 0 0 0-6.2 7.6c.3 1.2 0 2-.8 2.8L5.6 15.8a2.2 2.2 0 1 0-1.5 3 2.2 2.2 0 1 0 3.9 1.1l1.7-1.8c.8-.8 1.7-1.1 2.9-.8a6 6 0 1 0 1.9-13.8z"/>',
  fish: '<path d="M2 12c3-5 8-6.5 12-4.5 1.5.8 2.8 1.9 3.8 3L22 7v10l-4.2-3.5c-1 1.1-2.3 2.2-3.8 3C10 18.5 5 17 2 12zm5-1.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>',
};
const box = document.getElementById('tags'), pool = [0, 1].map(() => Array.from({ length: 4 }, () => { const e = document.createElement('div'); e.className = 'tag'; e.innerHTML = '<i></i><b></b>'; box.appendChild(e); return { e, P: null, a: 0 }; }));
const v = new THREE.Vector3();
export function tags(riders, on, dt) {
  const act = riders.filter(r => r.on), two = act.length > 1;
  riders.forEach((r, i) => {
    const list = []; if (on && r.on) for (const P of packs) {
      if (P.near > 320) continue; const c = r.cam, sub = c.position.y < 0; let b = null, bd = 1e9;
      for (const d of P.m) { if (!d.g.visible || d.kid) continue; const q = d.top.distanceTo(c.position); if (q < bd && (d.top.y > -1) !== sub) { v.copy(d.top).project(c); if (v.z < 1 && Math.abs(v.x) < .93 && v.y < .9 && v.y > -.9) { b = d; bd = q; } } }
      if (!b || bd > 75 + b.len * 3.2) continue; let hid = 0; for (let k = 1; k < 7; k++) { const u = k / 7, y = c.position.y + (b.top.y - c.position.y) * u; if (ground(c.position.x + (b.top.x - c.position.x) * u, c.position.z + (b.top.z - c.position.z) * u) > y) hid = 1; } if (!hid) list.push([bd, P, b]);
    }
    list.sort((a, b) => a[0] - b[0]); const seen = new Set(), pick = list.filter(q => !seen.has(q[1].name) && seen.add(q[1].name)).slice(0, 4), L = pool[i];
    for (const t of L) t.hit = null; for (const q of pick) { const t = L.find(t => t.P === q[1]); if (t) t.hit = q; } for (const q of pick) if (!L.some(t => t.hit === q)) { const t = L.find(t => !t.hit && t.a < .05); if (t) { t.hit = q; t.P = q[1]; t.D = q[2]; const I = INFO[q[1].name]; t.e.dataset.at = I.at; t.e.firstChild.innerHTML = `<svg viewBox="0 0 24 24">${ICON[I.food]}</svg>`; t.e.lastChild.textContent = q[1].name; } }
    const n = act.indexOf(r), w = two ? innerWidth / 2 : innerWidth, x0 = two ? n * w : 0, u = Math.min(innerWidth / 100, innerHeight * .0178);
    for (const t of L) {
      t.a += ((t.hit ? 1 : 0) - t.a) * Math.min(1, dt * (t.hit ? 6 : 9)); if (t.a < .03) { if (t.shown) { t.e.style.opacity = 0; t.shown = 0; } continue; } if (t.hit) t.D = t.hit[2]; v.copy(t.D.top).project(r.cam); if (v.z > 1) { t.a = 0; continue; }
      const q = t.D.top.distanceTo(r.cam.position), k = Math.max(.55, Math.min(1.15, 34 / q + .38)), W2 = (t.P.name.length * 2.7 + 6) * u * k / 2; const x = x0 + Math.max(W2, Math.min(w - W2, (v.x * .5 + .5) * w)), y = Math.max(7 * u * k, (.5 - v.y * .5) * innerHeight); t.shown = 1; t.e.style.opacity = t.a.toFixed(2); t.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) scale(${(k * (.7 + t.a * .3)).toFixed(3)})`;
    }
  });
}
// 아이(키 1m)와 나란히 세운 옆모습
const CV = {}, COL = { land: '#4f8f45', sea: '#1e88a8', sky: '#5a78c8' };
export function portrait(name) {
  if (CV[name]) return CV[name]; const I = INFO[name], c = CV[name] = document.createElement('canvas'), W = c.width = 640, S = shadowOf(name), tall = S && I.m * (S.y1 - Math.min(0, S.y0)) / (S.z1 - S.z0) > I.m * .5, H = c.height = tall ? 400 : 250, x = c.getContext('2d'), base = H - 16;
  const len = S ? S.z1 - S.z0 : 1, hm = S ? (S.y1 - Math.min(0, S.y0)) / len * I.m : I.m * .34, k = Math.min((W - 70) / (I.m + 1.2), (H - 34) / Math.max(1.05, hm)), kid = 1 * k, X = (W - (I.m + 1.2) * k) / 2 + 1.2 * k; x.fillStyle = COL[I.at];
  if (S) { const m = I.m / len * k, y0 = Math.min(0, S.y0); x.beginPath(); for (let i = 0; i < S.T.length; i += 6) { const p = [0, 2, 4].map(q => [X + (S.T[i + q] - S.z0) * m, base - (S.T[i + q + 1] - y0) * m]); if ((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1]) < 0) p.reverse(); x.moveTo(...p[0]); x.lineTo(...p[1]); x.lineTo(...p[2]); x.closePath(); } x.fill('nonzero'); x.lineWidth = 1.6; x.lineJoin = 'round'; x.strokeStyle = COL[I.at]; x.stroke(); }
  else { const w = I.m * k, cx = X + w / 2, cy = base - w * .17; x.beginPath(); x.moveTo(cx, cy - w * .035); for (const d of [1, -1]) { x.moveTo(cx, cy - w * .03); x.quadraticCurveTo(cx + d * w * .13, cy - w * .12, cx + d * w * .2, cy - w * .1); x.quadraticCurveTo(cx + d * w * .36, cy - w * .12, cx + d * w * .5, cy + w * .02); x.quadraticCurveTo(cx + d * w * .3, cy - w * .02, cx + d * w * .2, cy + w * .06); x.quadraticCurveTo(cx + d * w * .1, cy + w * .02, cx, cy + w * .1); x.closePath(); } x.fill(); x.beginPath(); x.ellipse(cx, cy + w * .01, w * .035, w * .09, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(cx - w * .022, cy - w * .07); x.lineTo(cx, cy - w * .17); x.lineTo(cx + w * .022, cy - w * .07); x.fill(); }
  { const h = kid, q = X - .75 * k, L = (w, ...p) => { x.lineWidth = h * w; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(q + a * h, base - b * h) : x.moveTo(q + a * h, base - b * h)); x.stroke(); }; x.fillStyle = x.strokeStyle = '#ff8a3d'; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.arc(q, base - h * .8, h * .185, 0, 7); x.fill(); L(.14, [-.055, .55], [.055, .55], [.085, .34], [-.085, .34], [-.055, .55]); L(.105, [-.075, .32], [-.085, .055]); L(.105, [.075, .32], [.085, .055]); L(.08, [-.09, .56], [-.21, .4]); L(.08, [.09, .56], [.25, .69]); }
  return c;
}
