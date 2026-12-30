// 화면 없이도 도는 셈과 색칠 (일꾼이 함께 쓴다)
import * as THREE from 'three';
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const hash = (x, y = 0) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y); return lerp(lerp(hash(X, Y), hash(X + 1, Y), u), lerp(hash(X, Y + 1), hash(X + 1, Y + 1), u), v); };
export const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 7, y * 2.1) * .28 + noise(x * 4.3, y * 4.3 + 3) * .17;
export const col = h => new THREE.Color(h);

export function tint(g, c, f) { // 색 하나로 칠하기. f(x,y,z,n) 로 밝기를 바꿀 수 있다
  const n = g.attributes.position.count, a = new Float32Array(n * 3), k = col(c), p = g.attributes.position, m = g.attributes.normal; for (let i = 0; i < n; i++) { const s = f ? f(p.getX(i), p.getY(i), p.getZ(i), m.getY(i)) : 1; a[i * 3] = k.r * s; a[i * 3 + 1] = k.g * s; a[i * 3 + 2] = k.b * s; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const q of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(q)) g.deleteAttribute(q); return g;
}
