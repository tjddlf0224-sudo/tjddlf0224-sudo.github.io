import { channel, rtcCaller } from './net.js';
const $ = id => document.getElementById(id);
const code = decodeURIComponent(location.hash.slice(1)).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
const id = sessionStorage.dinoId || (sessionStorage.dinoId = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => b.toString(16).padStart(2, '0')).join(''));
let net, rtc, slot = -1, phase = 'lobby', mode = 'drive', on = false, kind = 'run';
// ---------- 기울기: 화면 평면 안에서 중력 방향이 돌아간 각도 = 핸들 각도
// 중력 부호가 기기마다 달라도 각도 '차이'는 같으므로 가운데 맞추기만 하면 된다.
let gz = 0, tilt = 0, tilt0 = null, lift = 0, hold = 0, gx = 0, gy = 0, seen = 0, base = null, ang = 0, touchAng = null, steer = 0, roar = 0, n = 0, stop = 0;
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function onMotion(e) {
  const a = e.accelerationIncludingGravity; if (!a || a.x == null || a.y == null) return;
  const k = seen ? .35 : 1; gx += (a.x - gx) * k; gy += (a.y - gy) * k; gz += ((a.z || 0) - gz) * k; seen = performance.now();
  // 앞머리를 들면 올라가고 숙이면 내려간다. 세운 정도(0=세움, 1.57=눕힘)의 변화로 잰다
  tilt = Math.atan2(IOS ? -gz : gz, Math.hypot(gx, gy)); if (tilt0 === null) tilt0 = tilt;
  if (Math.hypot(gx, gy) < 2.2) return; // 바닥에 눕혀 놓으면 마지막 값 유지
  const t = Math.atan2(gy, gx); if (base === null) base = snap(t);
  ang = wrap(t - base);
}
// 가로로 들었을 때의 똑바른 자세(좌우 두 방향) 중 가까운 쪽을 가운데로
const snap = t => Math.abs(wrap(t)) < Math.PI / 2 ? 0 : Math.PI;
const center = () => { if (seen) tilt0 = tilt; if (seen && Math.hypot(gx, gy) > 2.2) { const t = Math.atan2(gy, gx), s = snap(t); base = Math.abs(wrap(t - s)) < .6 ? t : s; ang = 0; } touchAng = null; };
async function begin() {
  $('start').disabled = true;
  try { if (window.DeviceMotionEvent && DeviceMotionEvent.requestPermission) { const r = await DeviceMotionEvent.requestPermission(); if (r !== 'granted') $('msg').textContent = '기울기를 못 쓰면 핸들을 손가락으로 돌려 주세요'; } } catch {}
  addEventListener('devicemotion', onMotion);
  try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); } catch {}
  wake(); on = true; document.body.dataset.v = 'pad'; layout(); connect();
  setTimeout(() => { $('msg').textContent = seen ? '' : '기울기를 못 쓰면 핸들을 손가락으로 돌려 주세요'; }, 1500);
}
const wake = async () => { try { await navigator.wakeLock.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && on) { wake(); hello(); } });
function connect() {
  if (code.length !== 5) { status('TV 화면의 QR을 다시 비춰 주세요'); return; }
  rtc = rtcCaller(id, m => net.send(m), () => {}, onMsg);
  net = channel(code, m => { if (m.to === id || m.to === undefined && !m.id) onMsg(m); }, ok => { if (ok) hello(); else if (!rtc.open) status('다시 연결하고 있어요'); });
}
let helloAt = 0; const hello = () => { helloAt = performance.now(); net && net.send({ k: 'hello', id }); };
function status(t) { $('st').textContent = t; }
let lastTv = 0;
function onMsg(m) {
  lastTv = performance.now();
  if (m.k === 'tv' || m.k === 'who') hello();
  else if (m.k === 'welcome') { const first = slot !== m.slot; slot = m.slot; document.body.dataset.slot = slot; setPhase(m); if (first || !rtc.open) rtc.start(); if (first && phase !== 'ride') center(); }
  else if (m.k === 'full') status('두 명까지 함께 탈 수 있어요');
  else if (m.k === 'answer' || m.k === 'ice') rtc.signal(m);
  else if (m.k === 'st') setPhase(m);
  else if (m.k === 'bump') buzz(120);
  else if (m.k === 'buzz') buzz(25);
  else if (m.k === 'hold') setStop(m.v ? 1 : 0);
}
const buzz = t => { try { navigator.vibrate && navigator.vibrate(t); } catch {} };
function setPhase(m) {
  if (slot < 0) return; const p = m.phase === 'count' ? 'ride' : m.phase; mode = m.mode; if (p === 'ride' && phase !== 'ride') { center(); setStop(0); } phase = p; document.body.dataset.phase = p;
  status(p === 'ride' ? '' : p === 'title' ? 'TV에서 핸드폰 핸들을 골라 주세요' : '');
}
// 보내기: 직통이면 초당 60번, 아니면 12번(값이 바뀔 때)
let sentH = 0, sentU = 9, sentV = 9, sentT = 0;
function frame() {
  requestAnimationFrame(frame); if (!on) return; const t = performance.now(), a = touchAng ?? ang;
  const dead = .1, lim = 1.05; let v = Math.sign(a) * Math.pow(Math.max(0, Math.min(1, (Math.abs(a) - dead) / (lim - dead))), 1.35); steer = v;
  const e = (tilt0 ?? 0) - tilt; let u = hold || (seen ? Math.sign(e) * Math.pow(Math.max(0, Math.min(1, (Math.abs(e) - .17) / .62)), 1.3) : 0); lift = u; if (tilt0 !== null && !hold && Math.abs(e) < .3) tilt0 -= e * .0012;
  // 바퀴 그림은 화면에서 수평을 유지해 실제 핸들처럼 보인다
  $('wheel').style.transform = `rotate(${(touchAng ?? 0) * 57.3}deg)`; $('needle').style.transform = `translate(${v * 38}px,${-u * 38}px)`;
  if (slot < 0) { if (net && net.ready && t - helloAt > 1500) hello(); return; }
  if (t - lastTv > 9000 && t - helloAt > 3000) { status('TV를 찾고 있어요'); hello(); }
  const m = { k: 's', id, v: +v.toFixed(3), u: +u.toFixed(3), n: ++n, r: roar ? 1 : 0, h: stop };
  if (rtc.open) { if (t - sentT > 15) { rtc.send(m); sentT = t; roar = 0; } if (t - (frame.ka || 0) > 2500) { frame.ka = t; net.send(m); } }
  else if ((t - sentT > 80 && (Math.abs(v - sentV) > .015 || Math.abs(u - sentU) > .03 || roar || stop !== sentH)) || t - sentT > 1000) { net.send(m); sentT = t; sentV = v; sentU = u; sentH = stop; roar = 0; }
}
requestAnimationFrame(frame);
// 화면 회전이 잠겨 있어도 가로로 보이게
function layout() { const p = innerHeight > innerWidth; let r = 0; if (p) { const right = IOS ? gx > 0 : gx < 0; r = right ? -90 : 90; } const e = $('pad'); e.style.width = (p ? innerHeight : innerWidth) + 'px'; e.style.height = (p ? innerWidth : innerHeight) + 'px'; e.style.transform = `translate(-50%,-50%) rotate(${r}deg)`; }
addEventListener('resize', layout); setInterval(() => { if (on && phase !== 'ride') layout(); }, 700);
// 버튼과 손가락 조작
$('start').onclick = begin;
$('roar').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); roar = 1; buzz(40); $('roar').classList.add('hit'); setTimeout(() => $('roar').classList.remove('hit'), 180); });
const setStop = v => { stop = v; $('stop').classList.toggle('on', !!v); $('stopT').textContent = v ? '출발' : '멈춤'; };
$('stop').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); setStop(stop ? 0 : 1); buzz(40); });
$('center').onclick = center;
for (const [b, s] of [['up', 1], ['down', -1]]) { const e = $(b); e.addEventListener('pointerdown', q => { q.preventDefault(); e.setPointerCapture(q.pointerId); hold = s; e.classList.add('hit'); }); for (const k of ['pointerup', 'pointercancel']) e.addEventListener(k, () => { hold = 0; e.classList.remove('hit'); }); }
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { center(); const m = { k: 'go', id, kind: b.dataset.go }; net.send(m); });
let grab = null; const at = e => { const r = $('wheel').parentNode.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
$('ring').addEventListener('pointerdown', e => { grab = { a: at(e), b: touchAng ?? 0 }; $('ring').setPointerCapture(e.pointerId); });
$('ring').addEventListener('pointermove', e => { if (!grab) return; const d = wrap(at(e) - grab.a); if (Math.abs(d) > .08 || touchAng !== null) touchAng = Math.max(-1.2, Math.min(1.2, grab.b + d)); });
for (const k of ['pointerup', 'pointercancel']) $('ring').addEventListener(k, () => { grab = null; touchAng = seen ? null : 0; });
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
if (code.length !== 5) { $('start').hidden = true; $('hint').textContent = 'TV 화면의 QR을 비춰 주세요'; }
window.H = { get lift() { return lift; }, get steer() { return steer; }, get rtc() { return rtc && rtc.open; }, get slot() { return slot; } };
