import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { U, makeMount, makeDino, bendy, MAT, paint } from './dinos.js';
import { LEN, SPEED, ZONES, buildCourse, look, weights, trackAt, eggX, lerp, clamp, ss, puff, CLOUD } from './world.js';
import { unlock, sfx, say, setMusic, tick } from './audio.js';
import { channel, rtcAnswerer } from './net.js';

const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search);
const COLORS = ['#ff8a3d', '#2fb6c9'];
let phase = 'title', mode = 'drive', kind = 'run', course = null, s = 0, speed = 0, startAt = 0, shake = 0, autoStart = 0;
const riders = [0, 1].map(i => ({ i, on: i === 0, x: 0, v: 0, steer: 0, input: 0, roar: 0, eggs: 0, hop: 0, slow: 0, phone: null, mount: null, cam: new THREE.PerspectiveCamera(68, 16 / 9, .1, 900) }));

// ---------- 화면
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio || 1, Q.has('lo') ? 1 : 1.75); renderer.setPixelRatio(ratio);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NoToneMapping; $('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#fff', 60, 260);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.4), sun = new THREE.DirectionalLight(0xffffff, 2.4);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 45, bottom: -45, near: 1, far: 190 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06;
scene.add(hemi, sun, sun.target);
const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, star: { value: 0 }, sd: { value: new THREE.Vector3(.35, .32, -.88).normalize() } },
  vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.75));float k=max(0.,dot(d,sd));
   c+=sunC*(pow(k,14.)*.22+pow(k,180.)*.4);c=mix(c,vec3(1.,.97,.86),smoothstep(.9982,.9988,k));
   vec2 g=vec2(atan(d.x,-d.z)*60.,d.y*70.);vec2 i=floor(g);float r=h(i);float st=step(.965,r)*smoothstep(.32,.05,length(fract(g)-.5))*smoothstep(.15,.45,d.y);c+=st*star;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   }` }));
sky.renderOrder = -10; scene.add(sky);
const far = new THREE.Group(); scene.add(far);
const clouds = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(cloudGeo(), CLOUD.clone()); m.material.onBeforeCompile = () => {}; m.material.customProgramCacheKey = () => 'cloud'; m.scale.setScalar(7 + Math.random() * 10); m.userData = { a: Math.random() * 6.28, r: 330 + Math.random() * 180, y: 95 + Math.random() * 130, v: .002 + Math.random() * .004 }; clouds.push(m); far.add(m); }
function cloudGeo() { return cloudGeo.g || (cloudGeo.g = puff()); }
// 멀리 보이는 화산
const volc = new THREE.Group(); {
  const fm = c => new THREE.MeshBasicMaterial({ color: c, fog: false });
  const g = new THREE.CylinderGeometry(26, 175, 150, 11, 5).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i)) < 70) { const k = 1 + Math.sin(p.getX(i) * 9.1 + p.getY(i) * 3.3) * .05; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  const m = new THREE.Mesh(paint(g, '#5b3440', .16), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false })); volc.add(m);
  const l = new THREE.Mesh(new THREE.CylinderGeometry(24, 24, 3, 11), fm('#ffcf5a')); l.position.y = 75; volc.add(l);
  for (const [a, h, w] of [[.25, 110, 9], [-.35, 80, 7], [.75, 60, 6]]) { const k = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 1), fm('#ff7a2a')); const r = 26 + (h / 150) * 149 / 2; k.position.set(Math.sin(a) * r * 1.02, 75 - h / 2, Math.cos(a) * r * 1.02); k.rotation.set(-Math.atan(149 / 150), 0, 0); const q = new THREE.Group(); q.rotation.y = 0; q.add(k); k.rotation.order = 'YXZ'; k.rotation.y = a; volc.add(q); }
  for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(cloudGeo(), new THREE.MeshLambertMaterial({ color: '#8a5a62', flatShading: true, fog: false, emissive: '#40232a' })); c.position.set(i * 9 - 8, 95 + i * 20, 0); c.scale.setScalar(14 + i * 5); volc.add(c); }
}
far.add(volc);

// 조각 효과(잎, 물, 별)
const FXN = 420, fx = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.16, 0), bendy(new THREE.MeshBasicMaterial({ color: '#fff' })), FXN), fxs = []; let fxi = 0;
for (let i = 0; i < FXN; i++) { fxs.push({ t: 0 }); fx.setColorAt(i, new THREE.Color('#fff')); }
fx.frustumCulled = false; scene.add(fx);
const D = new THREE.Object3D(), TC = new THREE.Color();
function burst(x, y, z, n, colors, pw = 5, up = 5, size = 1, fwd = 0) { for (let i = 0; i < n; i++) { const f = fxs[fxi]; Object.assign(f, { t: .5 + Math.random() * .6, x: x + (Math.random() - .5), y, z, vx: (Math.random() - .5) * pw * 2, vy: Math.random() * up + 1, vz: (Math.random() - .5) * pw - fwd, k: size * (.6 + Math.random() * .9), c: colors[i % colors.length] }); fx.setColorAt(fxi, TC.set(f.c)); fxi = (fxi + 1) % FXN; } fx.instanceColor.needsUpdate = true; }
function fxStep(dt) { fxs.forEach((f, i) => { if (f.t > 0) { f.t -= dt; f.vy -= 11 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; D.position.set(f.x, f.y, f.z); D.rotation.set(f.t * 9, f.t * 7, 0); D.scale.setScalar(Math.max(.001, f.k * Math.min(1, f.t * 3))); } else D.scale.setScalar(0); D.updateMatrix(); fx.setMatrixAt(i, D.matrix); }); fx.instanceMatrix.needsUpdate = true; }

function resize() { renderer.setSize(innerWidth, innerHeight); }
addEventListener('resize', resize); resize();

// ---------- 핸드폰 연결
let code = Q.get('code') || sessionStorage.dinoCode; if (!/^[A-Z2-9]{5}$/.test(code || '')) code = Array.from(crypto.getRandomValues(new Uint8Array(5)), v => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[v % 31]).join('');
sessionStorage.dinoCode = code;
const phones = new Map();
let net = null;
function connect() {
  if (net) return;
  net = channel(code, onMsg, ok => { $('net').textContent = ok ? '' : '인터넷 연결을 확인하고 있어요'; if (ok) net.send({ k: 'tv' }); });
}
const joinURL = new URL('handle.html', location.href); joinURL.search = ''; joinURL.hash = code;
{ const q = qrcode(0, 'M'); q.addData(joinURL.href); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; $('qr').innerHTML = `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path fill="#1d2a22" d="${d}"/></svg>`; }
function onMsg(m, viaRtc) {
  if (!m || typeof m.id !== 'string' || m.id.length > 16) return;
  let p = phones.get(m.id);
  if (m.k === 'hello') {
    if (!p) {
      const used = [...phones.values()].filter(q => now() - q.seen < 6000).map(q => q.slot), slot = [0, 1].find(i => !used.includes(i));
      if (slot === undefined) { net.send({ k: 'full', to: m.id }); return; }
      for (const [k, q] of phones) if (q.slot === slot) { q.rtc.close(); phones.delete(k); }
      p = { id: m.id, slot, seen: now(), at: -1 }; p.rtc = rtcAnswerer(m.id, x => net.send(x), x => onMsg({ ...x, id: p.id }, true)); phones.set(m.id, p); sfx.join();
    }
    p.seen = now(); net.send({ k: 'welcome', to: m.id, slot: p.slot, phase, mode, kind }); lobby(); return;
  }
  if (!p) { if (m.k === 's' && now() - (onMsg.t || 0) > 800) { onMsg.t = now(); net.send({ k: 'who', to: m.id }); } return; }
  p.seen = now();
  if (m.k === 'offer' || (m.k === 'ice' && m.to === 'tv')) p.rtc.signal(m);
  else if (m.k === 's') { const v = +m.v, n = +m.n; if (Number.isFinite(v) && (n > p.at || n < p.at - 200)) { p.at = n; riders[p.slot].input = clamp(v, -1, 1); if (m.r) riders[p.slot].want = 1; } }
  else if (m.k === 'go' && (phase === 'lobby' || phase === 'end')) { if (m.kind === 'run' || m.kind === 'fly') kind = m.kind; pickKind(kind); start(); }
}
const now = () => performance.now();
const live = () => [...phones.values()].filter(p => now() - p.seen < 6000);
const tell = m => { for (const p of live()) p.rtc.send(m); net && net.send(m); };
setInterval(() => { if (!net) return; const l = live(); for (const p of phones.values()) if (now() - p.seen > 6000) riders[p.slot].input = 0; if (phase === 'lobby') lobby(); if (l.length) net.send({ k: 'st', phase, mode, kind }); }, 2500);

// ---------- 메뉴
const show = id => { for (const e of document.querySelectorAll('.screen')) e.classList.toggle('on', e.id === id); document.body.dataset.phase = phase; document.activeElement && document.activeElement.blur(); };
function pickKind(k) { kind = k; for (const b of document.querySelectorAll('[data-kind]')) b.setAttribute('aria-pressed', b.dataset.kind === k); }
document.querySelectorAll('[data-kind]').forEach(b => b.onclick = () => { unlock(); pickKind(b.dataset.kind); });
function full() { const e = document.documentElement; if (!document.fullscreenElement && e.requestFullscreen && !Q.has('nofs')) e.requestFullscreen().catch(() => {}); }
$('bDrive').onclick = () => { unlock(); full(); connect(); mode = 'drive'; phase = 'lobby'; show('lobby'); lobby(); };
$('bChair').onclick = () => { unlock(); full(); mode = 'chair'; start(); };
$('bGo').onclick = () => { unlock(); start(); };
$('bBack').onclick = () => title();
$('bAgain').onclick = () => start();
$('bHome').onclick = () => title();
function lobby() { const l = live(); [0, 1].forEach(i => { const p = l.find(q => q.slot === i); $('seat' + i).classList.toggle('in', !!p); $('seat' + i).querySelector('b').textContent = p ? '준비됐어요' : i ? '두 번째 핸드폰' : '첫 번째 핸드폰'; }); $('bGo').textContent = l.length ? '출발!' : '키보드로 해 보기'; }
function title() { phase = 'title'; setMusic(false); fresh('run'); s = 24; show('title'); tell({ k: 'st', phase, mode, kind }); }
function fresh(k) {
  if (course) { scene.remove(course.root); course.dispose(); }
  course = buildCourse(k, mode); scene.add(course.root);
  riders.forEach(r => { if (r.mount) scene.remove(r.mount); r.mount = makeMount(k, COLORS[r.i]); scene.add(r.mount); Object.assign(r, { x: 0, v: 0, steer: 0, eggs: 0, roar: 0, hop: 0, slow: 0 }); });
}
function start() {
  const l = live(); riders[0].on = mode === 'chair' || !l.length || l.some(p => p.slot === 0); riders[1].on = mode === 'drive' && l.some(p => p.slot === 1);
  fresh(kind); s = 0; speed = 0; shake = 0; phase = 'count'; startAt = now(); lastN = 9; cueKey = ''; show('hud');
  $('hud').classList.toggle('two', riders[0].on && riders[1].on); total = 0; tray(); $('ask').className = ''; askI = 0; answered = {}; roarAsk = 0;
  $('cue').className = ''; $('name').className = ''; setMusic(true, 0); tell({ k: 'st', phase: 'ride', mode, kind });
}
function finish() { phase = 'end'; sfx.fanfare(); $('endN').textContent = total; $('ask').className = ''; show('end'); say(total ? `도착! 알을 모두 ${total}개 모았어요. 정말 잘했어요!` : '도착! 정말 잘했어요!', 3); setTimeout(() => phase === 'end' && setMusic(false), 6000); tell({ k: 'st', phase, mode, kind }); }
// ---------- 배우는 놀이
let total = 0, askI = 0, answered = {}, roarAsk = 0;
const ONES = ['하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
const eggSVG = (c, k = 1) => `<svg viewBox="0 0 40 50" style="--k:${k}"><path fill="${c}" stroke="#1d2a22" stroke-width="2.5" d="M20 3c9 0 16 14 16 26a16 17 0 0 1-32 0C4 17 11 3 20 3z"/></svg>`;
$('tray').innerHTML = '<i></i>'.repeat(10);
function tray(c) {
  const n = total === 0 ? 0 : (total - 1) % 10 + 1, cells = $('tray').children;
  if (n <= 1) for (const e of cells) e.innerHTML = '';
  if (c) cells[n - 1].innerHTML = eggSVG(c);
  $('num').textContent = n || ''; $('num').classList.remove('bump'); void $('num').offsetWidth; $('num').classList.add('bump');
  const b = Math.floor(total / 10); $('baskets').innerHTML = '<svg viewBox="0 0 50 40"><path d="M9 18a16 15 0 0 1 32 0" fill="none" stroke="#fff6df" stroke-width="4"/><path d="M3 17h44l-6 21H9z" fill="#d08a45" stroke="#fff6df" stroke-width="3"/><text x="25" y="33" text-anchor="middle" font-size="15" fill="#fff6df">10</text></svg>'.repeat(b);
}
function gotEgg(e, r) {
  total++; tray(e.c); const n = (total - 1) % 10;
  if (e.ask !== undefined) { const key = e.ask + '/' + r.i; if (!answered[key]) { answered[key] = 1; say(e.say, 3); $('ask').className = ''; if (e.ok) { sfx.join(); burst(e.x, 3.5 + rideY(), -e.s - 2, 40, ['#ffe066', '#fff', e.c], 7, 7, 1.7, speed); r.roar = Math.max(r.roar, .6); } } }
  else say(n === 9 ? '열! 열 개 모았어요!' : ONES[n], 1);
  if (n === 9) sfx.fanfare();
}
function asking() {
  const a = course.asks[askI]; if (!a) return;
  if (s > a.s - 46 && a.on !== 1) { a.on = 1; const p = a.t === 'count' ? eggSVG(a.c).repeat(a.n) : a.t === 'color' ? eggSVG(a.c) : eggSVG(a.c, a.t === 'big' ? 1.25 : .55); $('askP').innerHTML = p; $('askT').textContent = a.text; $('ask').className = 'on'; say(a.say, 3); }
  if (s > a.s + 4) { $('ask').className = ''; askI++; }
}
const keys = {}; addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = 1; if (e.code === 'Space' && phase === 'ride') { riders[0].want = 1; e.preventDefault(); } if (e.code === 'KeyS' && phase === 'ride') riders[1].want = 1; if (e.code === 'Escape' && phase !== 'title') title(); });
addEventListener('keyup', e => keys[e.code] = 0);

// ---------- 진행
let lastN = 9, cueKey = '', nameT = 0, stepA = 0, lookM = 0;
const CUES = { L: ['왼쪽으로 기울여요', '왼쪽으로!'], R: ['오른쪽으로 기울여요', '오른쪽으로!'], U: ['뒤로 젖혀요', '올라간다!'], D: ['앞으로 숙여요', '내려간다!'], S: ['흔들흔들', '흔들흔들!'] };
function update(dt, T) {
  U.time.value = T;
  if (phase === 'count') { const n = 3 - Math.floor((now() - startAt) / 900); if (n !== lastN) { lastN = n; $('count').textContent = n > 0 ? n : n === 0 ? '출발!' : ''; $('count').classList.remove('pop'); void $('count').offsetWidth; $('count').classList.add('pop'); if (n >= 0) n ? sfx.cue() : (sfx.roar(), riders.forEach(r => r.roar = 1)); } if (n < 0) { phase = 'ride'; $('count').textContent = ''; } }
  const riding = phase === 'ride' || (phase === 'count' && lastN <= 0), tr = trackAt(course.track, s + 8);
  const slow = riders.some(r => r.on && r.slow > 0);
  const tgt = riding ? SPEED * (slow ? .72 : 1) * (1 + tr.y * -.14) * (kind === 'fly' ? 1.06 : 1) : phase === 'title' ? 5 : 0;
  speed = lerp(speed, tgt, 1 - Math.exp(-dt * 1.4)); if (s > LEN - 26 && phase !== 'title') speed = Math.min(speed, Math.max(0, (LEN - 3 - s) * .7));
  s += speed * dt; if (phase === 'title' && s > 200) s = 24;
  if (phase === 'ride' && s > LEN - 4.5) finish();
  // 커브와 언덕
  const B = U.bend.value, kx = 1 - Math.exp(-dt * 1.8), bx = tr.x * .0011 + Math.sin(s * .006) * .00012, by = tr.y * .00065 - .00016;
  B.x = lerp(B.x, bx, kx); B.y = lerp(B.y, by, kx); shake = Math.max(shake * Math.exp(-dt * 4), tr.sh * .3 * (phase === 'ride' ? 1 : 0));
  if (phase === 'ride') asking();
  // 의자 신호
  if (mode === 'chair' && phase === 'ride') { const c = tr.cur, key = c ? c.t + c.s : ''; if (key !== cueKey) { cueKey = key; if (c) { $('cueT').textContent = CUES[c.t][0]; $('cue').className = 'on ' + c.t; sfx.cue(); say(CUES[c.t][1], 2); } else $('cue').className = ''; } }
  // 발소리
  const w = weights(s); stepA += dt * speed * .62; if (kind !== 'fly' && stepA > Math.PI) { stepA -= Math.PI; if (phase === 'ride') w[2] > .5 ? sfx.splash(.3) : sfx.step(.8); if (speed > 6) riders.forEach(r => r.on && (w[2] > .5 ? burst(r.x + (Math.random() - .5) * 2, .1, -s - 1.5, 8, ['#e9fffb', '#8fe3ea'], 3, 4, .8, speed) : burst(r.x + (Math.random() - .5) * 2, .1, -s + 1, 3, ['#e8cf9d', '#d8b983'], 2, 2, 1, speed * .8))); }
  if (phase === 'ride') { let m = w.indexOf(Math.max(...w)); if (m !== lookM) { lookM = m; setMusic(true, m); } }

  for (const r of riders) {
    if (!r.on) continue;
    let inp = r.input; if (r.i === 0) inp += (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); else inp += (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0); inp = clamp(inp, -1, 1);
    if (phase !== 'ride') { r.steer = lerp(r.steer, inp, 1 - Math.exp(-dt * 9)); r.x = lerp(r.x, 0, 1 - Math.exp(-dt)); }
    else if (mode === 'chair') { const tx = clamp(eggX(s + 2), -7, 7), v = (tx - r.x) * 2.5; r.steer = lerp(r.steer, clamp(v / 9 + tr.x * .7, -1, 1), 1 - Math.exp(-dt * 4)); r.x += v * dt; }
    else { r.steer = lerp(r.steer, inp, 1 - Math.exp(-dt * 11)); r.v = lerp(r.v, r.steer * 11.5, 1 - Math.exp(-dt * 7)); r.x = clamp(r.x + r.v * dt, -8.2, 8.2); if (Math.abs(r.x) > 8.1) r.v = 0; }
    if (r.want) { r.want = 0; if (r.roar < .25 && phase === 'ride') { r.roar = 1; if (r.hop <= 0) r.hop = 1; sfx.roar(); for (const d of course.dinos) if (Math.abs(d.s - s - 25) < 45) d.wow = 1.4; } }
    r.roar = Math.max(0, r.roar - dt * 1.3); r.hop = Math.max(0, r.hop - dt * 1.7); r.slow = Math.max(0, r.slow - dt);
    // 알
    if (phase === 'ride') for (const e of course.eggs) { if (e.got[r.i] || e.s > s + 4.2 || e.s < s - 1) continue; if (Math.abs(e.x - r.x) < 2.7) { e.got[r.i] = 1; r.eggs++; sfx.egg(); gotEgg(e, r); burst(e.x, eggY(e.s, r), -e.s, 10, ['#ffe680', '#ffffff', '#ffb0c8'], 4, 4, .9, speed); const p = live().find(p => p.slot === r.i); if (p) p.rtc.send({ k: 'egg', n: r.eggs }); } }
  }
  // 길 위의 것들
  if (phase === 'ride') for (const t of course.things) {
    const d = t.s - s;
    if (t.t === 'boulder' && !t.go && d < 48) { t.go = 1; t.v = 0; }
    if (t.t === 'boulder' && t.go && t.m) { t.v -= 24 * dt; t.m.position.y += t.v * dt; t.m.position.x -= t.d * (t.m.position.y > 1.3 ? 1.5 : 7) * dt; t.m.rotation.z += t.d * 3 * dt; if (t.m.position.y < 1.2) { t.m.position.y = 1.2; if (t.v < -8) { shake = 1; sfx.thud(); burst(t.m.position.x, .4, t.m.position.z, 16, ['#e6c49a', '#c98a5a'], 6, 5, 1.8); t.v = -t.v * .3; } else t.v = 0; } }
    if (t.t === 'burst' && !t.done && d < 34) { t.done = 1; shake = 1; sfx.thud(); const q = (t.s * 7 | 0) % 2 ? 17.5 : -17.5; burst(q, 0, -t.s, 34, ['#ffd257', '#ff7a1f', '#ff4a1a'], 5, 15, 3.4); }
    if (t.done || d > 2.4 || d < -3) continue;
    if (t.t === 'puddle' || (t.t === 'splash' && t.x === 0)) { t.done = 1; if (kind !== 'fly') { shake = .8; sfx.splash(); for (const r of riders) if (r.on) for (const q of [-1, 1]) burst(r.x + q * 1.6, .2, -s - 3.4, 16, ['#bfeaf5', '#ffffff', '#7fd0e6'], 4, 7, 1.3, speed); } continue; }
    if (t.x === 0 && t.t === 'cloud') { t.done = 1; shake = .5; sfx.puff(); continue; }
    for (const r of riders) if (r.on && !t['h' + r.i] && Math.abs(r.x - t.x) < 1.9) {
      t['h' + r.i] = 1; if (mode === 'drive') r.slow = .8;
      const p = live().find(p => p.slot === r.i); if (p) p.rtc.send({ k: 'bump' });
      if (t.t === 'bush') { sfx.rustle(); shake = .5; burst(t.x, 1, -t.s - 1, 26, ['#66bd55', '#4fa94c', '#ff6b6b'], 5, 6, 1.5, speed); } else if (t.t === 'splash') { sfx.splash(.8); burst(t.x, .3, -t.s - 1, 24, ['#bfeaf5', '#fff'], 5, 8, 1.4, speed); } else if (t.t === 'rockhit') { sfx.egg(); burst(t.x, 1, -t.s - 1, 24, ['#ff8a4a', '#ffd08a'], 5, 6, 1.4, speed); } else { sfx.puff(); burst(t.x, 5, -t.s - 1, 16, ['#fff'], 4, 3, 2, speed); }
      if (t.m && t.t !== 'cloud') t.m.visible = false;
    }
  }
  // 공룡
  for (const d of course.dinos) {
    const z = -d.g.position.z, ds = z - s, vis = ds > -14 && ds < 270; d.g.visible = vis; if (!vis) continue;
    if (d.act === 'rex') { rex(d, ds, dt, T); continue; }
    let roar = 0; if (d.wow > 0) { d.wow -= dt; roar = Math.sin(Math.min(1, d.wow) * Math.PI); }
    if (d.walk && phase !== 'title' && ds < 130) { const a = d.g.rotation.y; d.g.position.x = d.x > 0 ? Math.max(11.5 * Math.max(.7, d.g.scale.x), d.g.position.x - Math.sin(a) * d.walk * dt) : Math.min(-11.5 * Math.max(.7, d.g.scale.x), d.g.position.x - Math.sin(a) * d.walk * dt); if (d.name === '프테라노돈') d.g.position.x = d.x; d.g.position.z -= Math.cos(a) * d.walk * dt; }
    d.g.position.y = d.act === 'party' ? Math.abs(Math.sin(T * 4 + d.x)) * (phase === 'end' ? .9 : .15) : (d.y ?? heightAt(d)) + roar * .5 + (d.name === '프테라노돈' ? Math.sin(T + d.s) * .8 : 0);
    d.g.userData.anim(T + d.s, d.gait, roar);
    if (d.label && !d.said && ds < 52 && phase === 'ride') { d.said = 1; label(d.name); }
  }
  if (nameT > 0 && (nameT -= dt) <= 0) $('name').className = '';
  course.eggs.forEach(e => { if (Math.abs(e.s - s) < 140) { e.g.position.y = eggY(e.s, riders[0]) + Math.sin(T * 3 + e.s) * .15; e.g.rotation.y = T * 1.5 + e.s; } });
  for (const q of course.secs) q.visible = q.userData.s1 > s - 12 && q.userData.s0 < s + 290;
  if (phase === 'end' && Math.random() < dt * 5) burst((Math.random() - .5) * 16, 5 + Math.random() * 4, -LEN - 12, 18, ['#ff6b6b', '#ffe066', '#4dabf7', '#69db7c', '#fff'], 6, 6, 1.6);
  if (w[3] > .4 && Math.random() < dt * 14) burst((Math.random() - .5) * 40, .5, -s - 10 - Math.random() * 40, 1, ['#ffb04a', '#ff7a1f'], 1, 9, .7);
  fxStep(dt); tick();
}
const heightAt = d => { const a = Math.abs(d.g.position.x); return a > 12 ? Math.min(3, hh(d)) : 0; };
import { height } from './world.js';
const hh = d => height(d.g.position.x, -d.g.position.z);
const rideY = () => kind === 'fly' ? 3.9 : 0;
const eggY = (es, r) => (kind === 'fly' ? 5.6 : 1.7);
const FACT = { 트리케라톱스: ['뿔이 세 개', '뿔이 하나, 둘, 셋!'], 브라키오사우루스: ['목이 길어요', '목이 아주아주 길어요.'], 파라사우롤로푸스: ['머리에 긴 볏', '머리에 긴 볏이 있어요.'], 스테고사우루스: ['등에 뼈판', '등에 뾰족뾰족 뼈판이 있어요.'], 프테라노돈: ['하늘을 날아요', '하늘을 훨훨 날아요.'], 안킬로사우루스: ['꼬리 방망이', '꼬리에 단단한 방망이가 있어요.'], 플레시오사우루스: ['물에서 헤엄쳐요', '물에서 첨벙첨벙 헤엄쳐요.'], 티라노사우루스: ['이빨이 커요', '이빨이 커다래요. 우리도 크아앙!'] };
function label(n) { $('nameT').textContent = n; $('factT').textContent = FACT[n][0]; $('name').className = 'on'; nameT = 5; say(`${n}! ${FACT[n][1]}`, 2); }
function rex(d, ds, dt, T) { // 옆에서 쿵쿵 나타나 함께 달리다가 떠난다
  if (phase === 'title') { d.g.visible = false; return; }
  d.t ??= 0; if (ds < 75 && !d.go) { d.go = 1; label(d.name); } if (!d.go) { d.g.rotation.y = 1.1; d.g.position.y = heightAt(d); d.g.userData.anim(T, 0); return; }
  d.t += dt; const t = d.t, p = d.g.position;
  const lead = lerp(ds, t < 11 ? 24 : 90, 1 - Math.exp(-dt * .9)); p.z = -(s + lead); p.x = lerp(p.x, t < 11 ? 13 : 34, 1 - Math.exp(-dt * .7)); p.y = heightAt(d) * .5;
  const roar = (t > 2 && t < 3.6) || (t > 7 && t < 8.4) ? 1 : 0; d.r = lerp(d.r || 0, roar, 1 - Math.exp(-dt * 7)); if (roar && !d.was) { sfx.roar(1); shake = 1.1; } d.was = roar;
  d.g.rotation.y = lerp(d.g.rotation.y, t < 11 ? (roar ? 2.1 : .25) : -.5, 1 - Math.exp(-dt * 3)); d.g.userData.anim(T, 1.7, d.r);
  const st = Math.floor(T * 5 * 1.7 / Math.PI); if (st !== d.st && t < 11) { d.st = st; sfx.thud(); shake = Math.max(shake, .35); burst(p.x, .2, p.z, 5, ['#b0928a'], 3, 3, 1.6); }
}

// ---------- 그리기
let gait = 0;
function draw(dt, T) {
  const L = look(s); hemi.color.copy(L.sky); hemi.groundColor.copy(L.gnd); hemi.intensity = L.hi; sun.color.copy(L.sun); sun.intensity = L.si; scene.fog.color.copy(L.hor); scene.fog.far = L.fog; scene.fog.near = L.fog * .28;
  sky.material.uniforms.top.value.copy(L.top); sky.material.uniforms.hor.value.copy(L.hor); sky.material.uniforms.sunC.value.copy(L.sun); const w = weights(s); sky.material.uniforms.star.value = w[4] * .9;
  sun.target.position.set(0, 0, -s - 34); sun.position.set(26, 62, -s - 34 + 30); sun.target.updateMatrixWorld();
  far.position.z = -s; for (const c of clouds) { const u = c.userData; u.a += u.v * dt; c.position.set(Math.cos(u.a) * u.r, u.y, Math.sin(u.a) * u.r); }
  volc.visible = w[3] > .01 || s > 1380 && s < 1700; volc.position.set(-60 - B0(), 12, -470);
  U.camZ.value = -s; gait += dt * speed * .62;
  const on = riders.filter(r => r.on), W = innerWidth, H = innerHeight;
  for (const r of riders) r.mount.visible = false;
  for (const e of course.eggs) e.near = Math.abs(e.s - s - 60) < 75;
  on.forEach((r, n) => {
    const fly = kind === 'fly', bob = fly ? Math.sin(T * 3.2) * .16 : Math.abs(Math.sin(gait)) * .16 * Math.min(1, speed / 8), hop = Math.sin(Math.min(1, r.hop) * Math.PI) * 1.7, gy = 0;
    const y = rideY() + bob + hop + gy, m = r.mount; m.visible = true; m.position.set(r.x, y, -s); m.rotation.set(0, -r.steer * .1, -r.steer * (fly ? .2 : .06)); m.userData.anim(T, r.steer, r.roar, gait);
    const cam = r.cam, two = on.length > 1; cam.aspect = (two ? W / 2 : W) / H; cam.fov = cam.aspect < 1.1 ? 80 : 66; cam.updateProjectionMatrix();
    const j = shake * .13; cam.position.set(r.x + Math.sin(T * 47) * j, y + 3.78 + Math.sin(T * 53 + 1) * j - bob * .5, -s + .35);
    cam.rotation.order = 'YXZ'; cam.rotation.set(-.15 + U.bend.value.y * 120 + r.roar * .04, -r.steer * .07 - U.bend.value.x * 70, -r.steer * (fly ? .13 : .05) - U.bend.value.x * 105 + Math.sin(T * 31) * j * .22);
    sky.position.copy(cam.position);
    for (const e of course.eggs) e.g.visible = e.near && !e.got[r.i];
    if (n === 0 || two) renderer.shadowMap.needsUpdate = n === 0;
    if (two) { renderer.setScissorTest(true); renderer.setViewport(n * W / 2, 0, W / 2, H); renderer.setScissor(n * W / 2, 0, W / 2, H); } else { renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H); }
    renderer.render(scene, cam); m.visible = false;
  });
}
const B0 = () => U.bend.value.x * 60000;
let last = 0, slowN = 0, frames = 0;
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (Q.has('hold')) return; const dt = Math.min(.05, raw || .016);
  update(dt, t / 1000); draw(dt, t / 1000); frames++;
  // 느린 기기에서는 해상도를 낮춘다
  if (!document.hidden && raw < .5) { slowN = slowN * .97 + (raw > .024 ? 1 : 0) * .03; if (slowN > .6 && ratio > .7) { ratio *= .82; renderer.setPixelRatio(ratio); slowN = 0; } }
}
let lock; const wake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch {} }; document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake()); wake();
if (Q.has('debug') || Q.has('hold')) window.G = { riders, phones, get s() { return s; }, set s(v) { s = v; }, get phase() { return phase; }, set phase(v) { phase = v; }, get course() { return course; }, get frames() { return frames; }, code, start, title, live, connect, set mode(m) { mode = m; }, set kind(k) { kind = k; }, step(n, dt = .033, dr = true) { for (let i = 0; i < n; i++) { G.T = (G.T || 10) + dt; update(dt, G.T); } if (dr) draw(dt, G.T); }, show, info: () => renderer.info.render };
document.fonts && document.fonts.load('40px Jua', '가').catch(() => {});
title(); requestAnimationFrame(loop);
