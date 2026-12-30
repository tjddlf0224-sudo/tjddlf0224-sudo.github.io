import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { U, TEX, mat, tint, fbm } from './gfx.js';
import { makeMount, makeDino, prepare, NAMES } from './beast.js';
import { LEN, SPEED, ZONES, buildCourse, look, weights, trackAt, eggX, lerp, clamp, ss, height, warm } from './world.js';
import { unlock, sfx, say, setMusic, tick } from './audio.js';
import { channel, rtcAnswerer } from './net.js';

const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search);
const COLORS = ['#ff8a3d', '#2fb6c9'];
let phase = 'title', mode = 'drive', kind = 'run', course = null, s = 0, speed = 0, startAt = 0, shake = 0, autoStart = 0;
const riders = [0, 1].map(i => ({ i, on: i === 0, x: 0, v: 0, steer: 0, input: 0, roar: 0, eggs: 0, hop: 0, slow: 0, phone: null, mount: null, cam: new THREE.PerspectiveCamera(68, 16 / 9, .1, 900) }));

// ---------- 화면
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio || 1, Q.has('lo') ? 1 : Math.min(1.5, Math.sqrt(2.3e6 / (innerWidth * innerHeight))));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NoToneMapping; $('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#fff', 40, 320);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, .5), sun = new THREE.DirectionalLight(0xffffff, 3), SUN = new THREE.Vector3(.42, .36, -.83).normalize(), LIGHT = new THREE.Vector3(.58, .74, -.34).normalize();
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 46, bottom: -40, near: 1, far: 210 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.radius = 3;
scene.add(hemi, sun, sun.target);
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, star: { value: 0 }, cov: { value: .5 }, sd: { value: SUN }, uN: U.uN, uTime: U.uTime },
  vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(c,1.);}` });
const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24), skyMat); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
const setSky = (L, st) => { const u = skyMat.uniforms; u.top.value.copy(L.top); u.hor.value.copy(L.hor); u.sunC.value.copy(L.sun); u.cov.value = L.cov; u.star.value = st; };
// 구역마다 하늘 빛을 구워 두고 반사와 그늘 빛으로 쓴다
const pm = new THREE.PMREMGenerator(renderer), envS = new THREE.Scene(), envM = new THREE.Mesh(sky.geometry, skyMat); envS.add(envM);
{ const g = new THREE.Mesh(new THREE.CircleGeometry(790, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial()); g.position.y = -12; envS.add(g); envS.userData.g = g; }
const ENV = [100, 800, 1300, 1900, 2500].map((q, i) => { const L = look(q); setSky(L, 0); envS.userData.g.material.color.copy(L.gnd).multiplyScalar(.55); return pm.fromScene(envS, .02, 1, 1000).texture; });
const far = new THREE.Group(); scene.add(far);
// 멀리 보이는 화산
const volc = new THREE.Group(), smoke = []; {
  const nr = 60, na = 90, pos = [], cc = [], idx = [], A = new THREE.Color('#54393a'), B = new THREE.Color('#2a1c20'), F = new THREE.Color(5, 1.25, .14);
  for (let j = 0; j <= nr; j++) for (let i = 0; i <= na; i++) { const a = i / na * 6.28318, u = j / nr, r = 24 + u * u * 120 + u * 90, rg = fbm(Math.cos(a) * 3 + 9 + u, Math.sin(a) * 3 + 9), rv = Math.pow(Math.abs(Math.sin(a * 9 + rg * 6)), .7), y = 150 * Math.pow(1 - u, 1.25) + (rg - .5) * 34 * u * (1.2 - u) * 2 - rv * 9 * u * (1.4 - u) - (j === 0 ? 9 : 0); pos.push(Math.cos(a) * r, y - 12, Math.sin(a) * r); const k = A.clone().lerp(B, rg * .8 + rv * .3), lv = ss(.8, .97, Math.sin(a * 5 + fbm(u * 7, 3) * 3.4 + 1.2)) * (1 - ss(.3, .85, u + rg * .25)); if (lv > .02 || j < 2) k.lerp(F, j < 2 ? 1 : lv); cc.push(k.r, k.g, k.b); }
  for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) { const q = j * (na + 1) + i; idx.push(q, q + 1, q + na + 1, q + 1, q + na + 2, q + na + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.ShaderMaterial({ vertexColors: true, side: THREE.DoubleSide, uniforms: { h: U.uSkyH }, vertexShader: 'varying vec3 c;varying float y;void main(){c=color;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 c;varying float y;uniform vec3 h;void main(){float g=max(0.,c.r-1.);gl_FragColor=vec4(mix(h,c,min(1.,.12+.8*smoothstep(-6.,75.,y)+g*.2)),1.);}' });
  { const c = g.attributes.color, n = g.attributes.normal; for (let i = 0; i < c.count; i++) if (c.getX(i) < .5) { const l = .3 + Math.max(0, n.getX(i) * .55 + n.getY(i) * .5 + n.getZ(i) * .35) * 1.15; c.setXYZ(i, c.getX(i) * l * 1.5 + .1, c.getY(i) * l * 1.2 + .035, c.getZ(i) * l * 1.2 + .025); } }
  volc.add(new THREE.Mesh(g, m)); for (let i = 0; i < 26; i++) { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, depthWrite: false, fog: false, rotation: Math.random() * 6 })); smoke.push(p); volc.add(p); }
}
far.add(volc);

// ---------- 후처리: 밝은 곳 번짐, 영화 색감
class Views extends Pass { constructor() { super(); this.needsSwap = false; } render(r, w, read) { drawViews(read); } }
const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: Q.has('lo') ? 0 : 4 }), comp = new EffectComposer(renderer, rt), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .3, .7, 1.0);
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uTime: U.uTime, ex: { value: 1.75 }, two: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}` });
grade.material.toneMapped = false; comp.addPass(new Views()); comp.addPass(bloom); comp.addPass(grade);

// 조각 효과(잎, 물, 별)
const FXN = 700, fxG = new THREE.InstancedBufferGeometry(), fxs = []; let fxi = 0; { const q = new THREE.PlaneGeometry(1, 1); fxG.index = q.index; fxG.attributes.position = q.attributes.position; fxG.attributes.uv = q.attributes.uv; }
const fxA = new THREE.InstancedBufferAttribute(new Float32Array(FXN * 4), 4), fxC = new THREE.InstancedBufferAttribute(new Float32Array(FXN * 4), 4); fxG.setAttribute('iA', fxA); fxG.setAttribute('iC', fxC); fxG.instanceCount = FXN;
const fx = new THREE.Mesh(fxG, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: TEX.soft }, s: { value: TEX.smoke }, uBend: U.uBend, uCamZ: U.uCamZ }, vertexShader: 'attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}' }));
for (let i = 0; i < FXN; i++) fxs.push({ t: 0 }); fx.frustumCulled = false; fx.renderOrder = 5; scene.add(fx);
const TC = new THREE.Color();
// dust 가 1이면 먼지·물보라처럼 퍼지는 연기, glow 는 밝기
function burst(x, y, z, n, colors, pw = 5, up = 5, size = 1, fwd = 0, o = {}) { for (let i = 0; i < n; i++) { const f = fxs[fxi]; TC.set(colors[i % colors.length]).multiplyScalar(o.glow || 1); Object.assign(f, { T: (.5 + Math.random() * .6) * (o.life || 1), x: x + (Math.random() - .5), y, z, vx: (Math.random() - .5) * pw * 2, vy: Math.random() * up + (o.dust ? .3 : 1), vz: (Math.random() - .5) * pw - fwd, k: size * (.13 + Math.random() * .2) * (o.dust ? 7 : 1), g: o.dust ? 1 : 11, dust: o.dust, r: TC.r, gg: TC.g, b: TC.b, a: o.a || 1 }); f.t = f.T; fxi = (fxi + 1) % FXN; } }
function fxStep(dt) { fxs.forEach((f, i) => { if (f.t > 0) { f.t -= dt; f.vy -= f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; const u = Math.max(0, f.t / f.T), k = f.k * (f.dust ? 1.7 - u : Math.min(1, u * 2.5)); fxA.setXYZW(i, f.x, f.y, f.z, k); fxC.setXYZW(i, f.r, f.gg, f.b, f.dust ? 1 + u * .55 * f.a : f.a * Math.min(1, u * 3)); } else fxA.setW(i, 0); }); fxA.needsUpdate = fxC.needsUpdate = true; }
const splash = (x, z, n, v = 0) => { burst(x, .15, z, n, ['#e8f6f7', '#bfe3e8', '#ffffff'], 4, 8, .75, v); burst(x, .2, z, Math.ceil(n / 5), ['#dcecee'], 2.4, 3, 1.1, v, { dust: 1, a: .8 }); };

function resize() { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight); comp.setPixelRatio(ratio); comp.setSize(innerWidth, innerHeight); }
addEventListener('resize', () => { ratio = Math.min(ratio, Math.sqrt(2.3e6 / (innerWidth * innerHeight))); resize(); }); resize();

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
  U.uTime.value = T;
  if (phase === 'count') { const n = 3 - Math.floor((now() - startAt) / 900); if (n !== lastN) { lastN = n; $('count').textContent = n > 0 ? n : n === 0 ? '출발!' : ''; $('count').classList.remove('pop'); void $('count').offsetWidth; $('count').classList.add('pop'); if (n >= 0) n ? sfx.cue() : (sfx.roar(), riders.forEach(r => r.roar = 1)); } if (n < 0) { phase = 'ride'; $('count').textContent = ''; } }
  const riding = phase === 'ride' || (phase === 'count' && lastN <= 0), tr = trackAt(course.track, s + 8);
  const slow = riders.some(r => r.on && r.slow > 0);
  const tgt = riding ? SPEED * (slow ? .72 : 1) * (1 + tr.y * -.14) * (kind === 'fly' ? 1.06 : 1) : phase === 'title' ? 5 : 0;
  speed = lerp(speed, tgt, 1 - Math.exp(-dt * 1.4)); if (s > LEN - 26 && phase !== 'title') speed = Math.min(speed, Math.max(0, (LEN - 3 - s) * .7));
  s += speed * dt; if (phase === 'title' && s > 200) s = 24;
  if (phase === 'ride' && s > LEN - 4.5) finish();
  // 커브와 언덕
  const B = U.uBend.value, kx = 1 - Math.exp(-dt * 1.8), bx = tr.x * .0011 + Math.sin(s * .006) * .00012, by = tr.y * .00065 - .00016;
  B.x = lerp(B.x, bx, kx); B.y = lerp(B.y, by, kx); shake = Math.max(shake * Math.exp(-dt * 4), tr.sh * .3 * (phase === 'ride' ? 1 : 0));
  if (phase === 'ride') asking();
  // 의자 신호
  if (mode === 'chair' && phase === 'ride') { const c = tr.cur, key = c ? c.t + c.s : ''; if (key !== cueKey) { cueKey = key; if (c) { $('cueT').textContent = CUES[c.t][0]; $('cue').className = 'on ' + c.t; sfx.cue(); say(CUES[c.t][1], 2); } else $('cue').className = ''; } }
  // 발소리
  const w = weights(s); stepA += dt * speed * .62; if (kind !== 'fly' && stepA > Math.PI) { stepA -= Math.PI; if (phase === 'ride') w[2] > .5 ? sfx.splash(.3) : sfx.step(.8); if (speed > 6) riders.forEach(r => { if (!r.on) return; const q = r.x + (Math.random() < .5 ? -.8 : .8); w[2] > .5 ? splash(q, -s - 1.8, 12, speed) : burst(q, .15, -s - 1.2, 3, [look(s).path.clone().multiplyScalar(1.5)], 1.6, .8, .9, speed * .75, { dust: 1, a: .55 }); }); }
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
    if (phase === 'ride') for (const e of course.eggs) { if (e.got[r.i] || e.s > s + 4.2 || e.s < s - 1) continue; if (Math.abs(e.x - r.x) < 2.7) { e.got[r.i] = 1; r.eggs++; sfx.egg(); gotEgg(e, r); burst(e.x, eggY(e.s, r), -e.s, 10, ['#ffe680', '#ffffff', e.c], 4, 4, .7, speed, { glow: 2.4 }); const p = live().find(p => p.slot === r.i); if (p) p.rtc.send({ k: 'egg', n: r.eggs }); } }
  }
  // 길 위의 것들
  if (phase === 'ride') for (const t of course.things) {
    const d = t.s - s;
    if (t.t === 'boulder' && !t.go && d < 48) { t.go = 1; t.v = 0; }
    if (t.t === 'boulder' && t.go && t.m) { t.v -= 24 * dt; t.m.position.y += t.v * dt; t.m.position.x -= t.d * (t.m.position.y > 1.3 ? 1.5 : 7) * dt; t.m.rotation.z += t.d * 3 * dt; if (t.m.position.y < 1.2) { t.m.position.y = 1.2; if (t.v < -8) { shake = 1; sfx.thud(); burst(t.m.position.x, .5, t.m.position.z, 12, ['#c99a6c', '#b0794e'], 4, 2, 2.2, 0, { dust: 1 }); t.v = -t.v * .3; } else t.v = 0; } }
    if (t.t === 'burst' && !t.done && d < 34) { t.done = 1; shake = 1; sfx.thud(); const q = (t.s * 7 | 0) % 2 ? 17.5 : -17.5; burst(q, 0, -t.s, 60, ['#ffc04a', '#ff6a1a', '#ff3a10'], 4, 15, 2.6, 0, { glow: 5, life: 1.5 }); }
    if (t.done || d > 2.4 || d < -3) continue;
    if (t.t === 'puddle' || (t.t === 'splash' && t.x === 0)) { t.done = 1; if (kind !== 'fly') { shake = .8; sfx.splash(); for (const r of riders) if (r.on) for (const q of [-1, 1]) splash(r.x + q * 1.6, -s - 3.4, 34, speed); } continue; }
    if (t.x === 0 && t.t === 'cloud') { t.done = 1; shake = .5; sfx.puff(); continue; }
    for (const r of riders) if (r.on && !t['h' + r.i] && Math.abs(r.x - t.x) < 1.9) {
      t['h' + r.i] = 1; if (mode === 'drive') r.slow = .8;
      const p = live().find(p => p.slot === r.i); if (p) p.rtc.send({ k: 'bump' });
      if (t.t === 'bush') { sfx.rustle(); shake = .5; burst(t.x, 1, -t.s - 1, 26, ['#4f7a2c', '#6d9438', '#38591f'], 5, 6, 1.1, speed); } else if (t.t === 'splash') { sfx.splash(.8); splash(t.x, -t.s - 1, 50, speed); } else if (t.t === 'rockhit') { sfx.egg(); burst(t.x, 1, -t.s - 1, 30, ['#ff8a4a', '#ffd08a'], 5, 6, 1, speed, { glow: 3 }); } else { sfx.puff(); burst(t.x, 5, -t.s - 1, 10, ['#fff'], 3, 2, 2, speed, { dust: 1 }); }
      if (t.m && t.t !== 'cloud') t.m.visible = false;
    }
  }
  // 공룡
  for (const d of course.dinos) {
    const z = -d.g.position.z, ds = z - s, vis = ds > -14 && ds < 230; d.g.visible = vis; if (!vis) continue;
    if (d.act === 'rex') { rex(d, ds, dt, T); continue; }
    let roar = 0; if (d.wow > 0) { d.wow -= dt; roar = Math.sin(Math.min(1, d.wow) * Math.PI); }
    if (d.walk && phase !== 'title' && ds < 130) { const a = d.g.rotation.y; d.g.position.x = d.x > 0 ? Math.max(11.5 * Math.max(.7, d.g.scale.x), d.g.position.x - Math.sin(a) * d.walk * dt) : Math.min(-11.5 * Math.max(.7, d.g.scale.x), d.g.position.x - Math.sin(a) * d.walk * dt); if (d.name === '프테라노돈') d.g.position.x = d.x; d.g.position.z -= Math.cos(a) * d.walk * dt; }
    d.g.position.y = d.act === 'party' ? Math.abs(Math.sin(T * 4 + d.x)) * (phase === 'end' ? .9 : .15) : (d.y ?? heightAt(d)) + roar * .5 + (d.name === '프테라노돈' ? Math.sin(T + d.s) * .8 : 0);
    d.g.userData.anim(T + d.s, d.gait, roar);
    if (d.label && !d.said && ds < 52 && phase === 'ride') { d.said = 1; label(d.name); }
  }
  if (nameT > 0 && (nameT -= dt) <= 0) $('name').className = '';
  course.eggs.forEach(e => { if (Math.abs(e.s - s) < 140) { e.g.position.y = eggY(e.s, riders[0]) + Math.sin(T * 3 + e.s) * .15; e.g.rotation.y = T * 1.5 + e.s; } });
  for (const q of course.secs) { q.visible = q.userData.s1 > s - 12 && q.userData.s0 < s + 330; if (!q.visible) continue; const d = q.userData.s0 - s; for (const c of q.children) { const u = c.userData; if (!u.inst) continue; if (u.near) c.visible = d < u.near; c.castShadow = u.cast && d < 78; const g = d > 62 && u.hi.userData.low || u.hi; if (c.geometry !== g) c.geometry = g; } }
  if (phase === 'end' && Math.random() < dt * 5) burst((Math.random() - .5) * 16, 5 + Math.random() * 4, -LEN - 12, 18, ['#ff6b6b', '#ffe066', '#4dabf7', '#69db7c', '#fff'], 6, 6, 1.6);
  if (w[3] > .4 && Math.random() < dt * 14) burst((Math.random() - .5) * 40, .5, -s - 10 - Math.random() * 40, 1, ['#ffb04a', '#ff7a1f'], 1, 9, .5, 0, { glow: 5, life: 2 });
  fxStep(dt); tick();
}
const heightAt = d => { const a = Math.abs(d.g.position.x); return a > 12 ? Math.min(3, hh(d)) : 0; };
const hh = d => height(d.g.position.x, -d.g.position.z);
const rideY = () => kind === 'fly' ? 3.9 : 0;
const eggY = (es, r) => (kind === 'fly' ? 5.6 : 1.7);
const FACT = { 트리케라톱스: ['뿔이 세 개', '뿔이 하나, 둘, 셋!'], 브라키오사우루스: ['목이 길어요', '목이 아주아주 길어요.'], 파라사우롤로푸스: ['머리에 긴 볏', '머리에 긴 볏이 있어요.'], 스테고사우루스: ['등에 뼈판', '등에 뾰족뾰족 뼈판이 있어요.'], 프테라노돈: ['하늘을 날아요', '하늘을 훨훨 날아요.'], 안킬로사우루스: ['꼬리 방망이', '꼬리에 단단한 방망이가 있어요.'], 플레시오사우루스: ['물에서 헤엄쳐요', '물에서 첨벙첨벙 헤엄쳐요.'], 티라노사우루스: ['이빨이 커요', '이빨이 커다래요. 우리도 크아앙!'] };
function label(n) { $('nameT').textContent = n; $('factT').textContent = FACT[n][0]; $('name').className = 'on'; nameT = 5; say(`${n}! ${FACT[n][1]}`, 2); }
function rex(d, ds, dt, T) { // 옆에서 쿵쿵 나타나 함께 달리다가 떠난다
  if (phase === 'title') { d.g.visible = false; return; }
  d.t ??= 0; if (ds < 75 && !d.go) { d.go = 1; label(d.name); } if (!d.go) { d.g.rotation.y = 1.1; d.g.position.y = heightAt(d); d.g.userData.anim(T, 0); return; }
  d.t += dt; const t = d.t, p = d.g.position;
  const lead = d.ld = lerp(d.ld ?? ds, t < 11 ? 25 : 95, 1 - Math.exp(-dt * (t < 11 ? 1.1 : .35))); p.z = -(s + lead); p.x = lerp(p.x, t < 11 ? 11.8 : 34, 1 - Math.exp(-dt * .7)); p.y = heightAt(d) * .5;
  const roar = (t > 2 && t < 3.6) || (t > 7 && t < 8.4) ? 1 : 0; d.r = lerp(d.r || 0, roar, 1 - Math.exp(-dt * 7)); if (roar && !d.was) { sfx.roar(1); shake = 1.1; } d.was = roar;
  d.g.rotation.y = lerp(d.g.rotation.y, t < 11 ? (roar ? 2.1 : .25) : -.5, 1 - Math.exp(-dt * 3)); d.g.userData.anim(T, 1.7, d.r);
  const st = Math.floor(T * 5 * 1.7 / Math.PI); if (st !== d.st && t < 11) { d.st = st; sfx.thud(); shake = Math.max(shake, .35); burst(p.x, .4, p.z, 4, ['#7a625c'], 2.5, 1, 2.2, 0, { dust: 1 }); }
}

// ---------- 그리기
let gait = 0;
let envI = -1;
function draw(dt, T) {
  const L = look(s), w = weights(s); setSky(L, w[4]); U.uSkyT.value.copy(L.top); U.uSkyH.value.copy(L.hor); U.uSunC.value.copy(L.sun);
  hemi.color.copy(L.hor); hemi.groundColor.copy(L.gnd); hemi.intensity = .8; sun.color.copy(L.sun); sun.intensity = L.si; scene.fog.color.copy(L.hor).lerp(L.top, .12); scene.fog.far = L.fog; scene.fog.near = L.fog * .1;
  const e = w.indexOf(Math.max(...w)); if (e !== envI) { envI = e; scene.environment = ENV[e]; } scene.environmentIntensity = L.env;
  sun.target.position.set(0, 0, -s - 32); sun.position.copy(sun.target.position).addScaledVector(LIGHT, 95); sun.target.updateMatrixWorld();
  far.position.z = -s; volc.visible = w[3] > .01 || s > 1590 && s < 1700; volc.position.set(-60 - B0(), 6, -480);
  if (volc.visible) smoke.forEach((p, i) => { const u = (i / smoke.length + T * .012) % 1, g = 1 - ss(0, .28, u); p.position.set(u * u * 150 + Math.sin(i * 2.4) * 12 * u, 140 + u * 210, Math.cos(i * 1.7) * 10); p.scale.setScalar(46 + u * 150); p.material.color.setRGB(.2 + g * 1.5, .15 + g * .42, .15 + g * .1); p.material.opacity = Math.min(1, u * 9) * (1 - u) * .95; });
  U.uCamZ.value = -s; gait += dt * speed * .62; for (const q of course.eggs) q.near = Math.abs(q.s - s - 60) < 75;
  drawT = T; const two = riders.filter(r => r.on).length > 1; grade.uniforms.two.value = two ? 1 : 0; bloom.strength = .26 + w[3] * .22; comp.render(dt);
}
let drawT = 0;
function drawViews(target) {
  const T = drawT, on = riders.filter(r => r.on), W = target.width, H = target.height, two = on.length > 1; for (const r of riders) r.mount.visible = false;
  on.forEach((r, n) => {
    const fly = kind === 'fly', bob = fly ? Math.sin(T * 3.2) * .16 : Math.abs(Math.sin(gait)) * .15 * Math.min(1, speed / 8), hop = Math.sin(Math.min(1, r.hop) * Math.PI) * 1.7;
    const y = rideY() + bob + hop, m = r.mount; m.visible = true; m.position.set(r.x, y, -s); m.rotation.set(0, -r.steer * .1, -r.steer * (fly ? .2 : .06)); m.userData.anim(T, r.steer, r.roar, gait);
    const cam = r.cam, j = shake * .13; cam.aspect = (two ? W / 2 : W) / H; cam.fov = cam.aspect < 1.1 ? 80 : 64; cam.near = .12; cam.far = 1000; cam.updateProjectionMatrix();
    cam.position.set(r.x + Math.sin(T * 47) * j, y + 3.86 + Math.sin(T * 53 + 1) * j - bob * .5, -s + .42); cam.rotation.order = 'YXZ'; cam.rotation.set(-.15 + U.uBend.value.y * 120 + r.roar * .04, -r.steer * .07 - U.uBend.value.x * 70, -r.steer * (fly ? .13 : .05) - U.uBend.value.x * 105 + Math.sin(T * 31) * j * .22); cam.updateMatrixWorld();
    sky.position.copy(cam.position); U.uSunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
    for (const e of course.eggs) e.g.visible = e.near && !e.got[r.i];
    renderer.shadowMap.needsUpdate = n === 0;
    target.scissorTest = two; target.viewport.set(two ? n * W / 2 : 0, 0, two ? W / 2 : W, H); target.scissor.copy(target.viewport);
    renderer.setRenderTarget(target); renderer.autoClear = true; renderer.render(scene, cam); m.visible = false;
  });
  target.scissorTest = false; target.viewport.set(0, 0, W, H);
}
const B0 = () => U.uBend.value.x * 60000;
let last = 0, slowN = 0, frames = 0;
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (Q.has('hold')) return; const dt = Math.min(.05, raw || .016);
  update(dt, t / 1000); draw(dt, t / 1000); frames++;
  // 느린 기기에서는 해상도를 낮춘다
  if (!document.hidden && raw < .5) { slowN = slowN * .97 + (raw > .024 ? 1 : 0) * .03; if (slowN > .6 && ratio > .55) { ratio *= .82; resize(); slowN = 0; } }
}
let lock; const wake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch {} }; document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake()); wake();
if (Q.has('debug') || Q.has('hold')) window.G = { get ready() { return ready; }, riders, phones, get s() { return s; }, set s(v) { s = v; }, get phase() { return phase; }, set phase(v) { phase = v; }, get course() { return course; }, get frames() { return frames; }, get ratio() { return ratio; }, code, start, title, live, connect, set mode(m) { mode = m; }, set kind(k) { kind = k; }, step(n, dt = .033, dr = true) { for (let i = 0; i < n; i++) { G.T = (G.T || 10) + dt; update(dt, G.T); } if (dr) draw(dt, G.T); }, show, info: () => renderer.info.render };
document.fonts && document.fonts.load('40px Jua', '가').catch(() => {});
(async () => { // 공룡과 나무를 하나씩 빚는 동안 진행 막대를 보여 준다
  const jobs = [...NAMES.map(n => () => prepare(n)), ...warm, () => makeMount('run', '#fff'), () => makeMount('fly', '#fff')];
  for (let i = 0; i < jobs.length; i++) { jobs[i](); $('load').firstElementChild.style.transform = `scaleX(${(i + 1) / jobs.length})`; await new Promise(r => setTimeout(r)); }
  title(); $('load').remove(); ready = true; requestAnimationFrame(loop);
})();
let ready = false;
