import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { U, TEX } from './gfx.js';
import { makeMount, makeDino, prepare, NAMES } from './beast.js';
import * as W from './world.js';
import { unlock, sfx, say, setMusic, tick, wind } from './audio.js';
import { channel, rtcAnswerer } from './net.js';

const { lerp, clamp, ss, LOOK, ground } = W;
const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search);
const COLORS = ['#ff8a3d', '#2fb6c9'], mode = 'drive', kind = 'fly', V3 = (x, y, z) => new THREE.Vector3(x, y, z);
let phase = 'title', startAt = 0, ready = false;
const riders = [0, 1].map(i => ({ i, on: i === 0, p: V3(0, 60, 210), vel: V3(0, 0, 0), yaw: 0, pitch: 0, steer: 0, climb: 0, input: 0, lift: 0, roar: 0, boost: 0, speed: 0, idle: 0, wp: 0, eggs: 0, cloud: 0, rig: new THREE.Group(), mount: null, cam: new THREE.PerspectiveCamera(68, 16 / 9, .15, 5000) }));

// ---------- 화면
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
let ratio = Math.min(devicePixelRatio || 1, Q.has('lo') ? 1 : Math.min(1.5, Math.sqrt(2.3e6 / (innerWidth * innerHeight))));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NoToneMapping; $('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#fff', 500, 2700);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, .5), sun = new THREE.DirectionalLight(0xffffff, 3), SUN = new THREE.Vector3(.42, .36, -.83).normalize(), LIGHT = new THREE.Vector3(.58, .74, -.34).normalize();
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { near: 1, far: 1100 }); sun.shadow.bias = -.0005; sun.shadow.radius = 3;
scene.add(hemi, sun, sun.target);
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, star: { value: 0 }, cov: { value: .5 }, white: { value: 0 }, sd: { value: SUN }, uN: U.uN, uTime: U.uTime },
  vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime,white;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(mix(c,vec3(.93,.96,1.),white),1.);}` });
const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24), skyMat); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
const setSky = (L, st) => { const u = skyMat.uniforms; u.top.value.copy(L.top); u.hor.value.copy(L.hor); u.sunC.value.copy(L.sun); u.cov.value = L.cov; u.star.value = st; };
// 구역마다 하늘 빛을 구워 두고 반사와 그늘 빛으로 쓴다
const pm = new THREE.PMREMGenerator(renderer), envS = new THREE.Scene(), envM = new THREE.Mesh(sky.geometry, skyMat); envS.add(envM);
{ const g = new THREE.Mesh(new THREE.CircleGeometry(790, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial()); g.position.y = -12; envS.add(g); envS.userData.g = g; }
const ENV = LOOK.map(L => { setSky(L, 0); envS.userData.g.material.color.copy(L.gnd).multiplyScalar(.55); return pm.fromScene(envS, .02, 1, 1000).texture; });

// 화산 연기
const smoke = Array.from({ length: 22 }, () => { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.smoke, transparent: true, depthWrite: false, rotation: Math.random() * 6 })); p.renderOrder = 7; scene.add(p); return p; });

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
function burst(x, y, z, n, colors, pw = 5, up = 5, size = 1, V = null, o = {}) { for (let i = 0; i < n; i++) { const f = fxs[fxi]; TC.set(colors[i % colors.length]).multiplyScalar(o.glow || 1); Object.assign(f, { T: (.5 + Math.random() * .6) * (o.life || 1), x: x + (Math.random() - .5), y, z, vx: (Math.random() - .5) * pw * 2, vy: Math.random() * up + (o.dust ? .3 : 1), vz: (Math.random() - .5) * pw * 2, k: size * (.13 + Math.random() * .2) * (o.dust ? 7 : 1), g: o.dust ? 1 : 11, dust: o.dust, r: TC.r, gg: TC.g, b: TC.b, a: o.a || 1 }); if (V) { f.vx += V.x; f.vy += V.y; f.vz += V.z; } f.t = f.T; fxi = (fxi + 1) % FXN; } }
function fxStep(dt) { fxs.forEach((f, i) => { if (f.t > 0) { f.t -= dt; f.vy -= f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; const u = Math.max(0, f.t / f.T), k = f.k * (f.dust ? 1.7 - u : Math.min(1, u * 2.5)); fxA.setXYZW(i, f.x, f.y, f.z, k); fxC.setXYZW(i, f.r, f.gg, f.b, f.dust ? 1 + u * .55 * f.a : f.a * Math.min(1, u * 3)); } else fxA.setW(i, 0); }); fxA.needsUpdate = fxC.needsUpdate = true; }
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
  else if (m.k === 's') { const v = +m.v, n = +m.n; if (Number.isFinite(v) && (n > p.at || n < p.at - 200)) { p.at = n; const r = riders[p.slot]; r.input = clamp(v, -1, 1); r.lift = clamp(+m.u || 0, -1, 1); if (m.r) riders[p.slot].want = 1; } }
  else if (m.k === 'go' && phase === 'lobby') start();
}
const now = () => performance.now();
const live = () => [...phones.values()].filter(p => now() - p.seen < 6000);
const tell = m => { for (const p of live()) p.rtc.send(m); net && net.send(m); };
setInterval(() => { if (!net) return; const l = live(); for (const p of phones.values()) if (now() - p.seen > 6000) riders[p.slot].input = riders[p.slot].lift = 0; if (phase === 'lobby') lobby(); if (l.length) net.send({ k: 'st', phase, mode, kind }); }, 2500);


// ---------- 메뉴
const show = id => { for (const e of document.querySelectorAll('.screen')) e.classList.toggle('on', e.id === id); document.body.dataset.phase = phase; document.activeElement && document.activeElement.blur(); };
function full() { const e = document.documentElement; if (!document.fullscreenElement && e.requestFullscreen && !Q.has('nofs')) e.requestFullscreen().catch(() => {}); }
$('bDrive').onclick = () => { unlock(); full(); connect(); phase = 'lobby'; show('lobby'); lobby(); };
$('bGo').onclick = () => { unlock(); start(); };
$('bBack').onclick = () => title();
function lobby() { const l = live(); [0, 1].forEach(i => { const p = l.find(q => q.slot === i); $('seat' + i).classList.toggle('in', !!p); $('seat' + i).querySelector('b').textContent = p ? '준비됐어요' : i ? '두 번째 핸드폰' : '첫 번째 핸드폰'; }); $('bGo').textContent = l.length ? '출발!' : '키보드로 해 보기'; if (phase === 'ride' && l.some(p => p.slot === 1) && !riders[1].on) join(riders[1]); }
function place(r, x, y, z, yaw) { r.p.set(x, y, z); Object.assign(r, { yaw, pitch: 0, steer: 0, climb: 0, input: 0, lift: 0, roar: 0, boost: 0, speed: 24, idle: 0, wp: 0, eggs: 0 }); }
function join(r) { const o = riders[1 - r.i]; place(r, o.p.x + Math.cos(o.yaw) * 16, o.p.y + 4, o.p.z - Math.sin(o.yaw) * 16, o.yaw); r.on = true; $('hud').classList.toggle('two', riders[0].on && riders[1].on); refresh = 0; }
function title() { phase = 'title'; setMusic(false); riders[1].on = false; riders[0].on = true; place(riders[0], 20, 62, 330, 0); riders[0].idle = 99; refresh = 0; show('title'); tell({ k: 'st', phase, mode, kind }); }
function start() {
  const l = live(); riders[0].on = !l.length || l.some(p => p.slot === 0); riders[1].on = l.some(p => p.slot === 1);
  const two = riders[0].on && riders[1].on; riders.forEach(r => place(r, two ? (r.i ? 11 : -11) : 0, 48, 300, 0)); for (const e of eggs) e.off = 0; for (const d of dinos) d.said = 0; for (const k in been) delete been[k];
  phase = 'count'; startAt = now(); lastN = 9; show('hud'); $('hud').classList.toggle('two', two); total = 0; tray(); $('name').className = ''; refresh = 0; setMusic(true, 0); tell({ k: 'st', phase: 'ride', mode, kind });
}

// ---------- 알 세기
let total = 0;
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
function gotEgg(e, r) { total++; r.eggs++; tray(e.c); const n = (total - 1) % 10; say(n === 9 ? '열! 열 개 모았어요!' : ONES[n], 1); n === 9 ? sfx.fanfare() : sfx.egg(); burst(e.x, e.y, e.z, 22, ['#ffe680', '#ffffff', e.c], 9, 9, 4, r.vel, { glow: 2.4 }); const p = live().find(p => p.slot === r.i); if (p) p.rtc.send({ k: 'egg', n: r.eggs }); }
const FACT = { 트리케라톱스: ['뿔이 세 개', '뿔이 하나, 둘, 셋!'], 브라키오사우루스: ['목이 길어요', '목이 아주아주 길어요.'], 파라사우롤로푸스: ['머리에 긴 볏', '머리에 긴 볏이 있어요.'], 스테고사우루스: ['등에 뼈판', '등에 뾰족뾰족 뼈판이 있어요.'], 프테라노돈: ['하늘을 날아요', '하늘을 훨훨 날아요.'], 안킬로사우루스: ['꼬리 방망이', '꼬리에 단단한 방망이가 있어요.'], 플레시오사우루스: ['물에서 헤엄쳐요', '물에서 첨벙첨벙 헤엄쳐요.'], 티라노사우루스: ['이빨이 커요', '이빨이 커다래요. 우리도 크아앙!'] };
function label(n) { $('nameT').textContent = n; $('name').className = 'on'; nameT = 5; say(`${n}! ${FACT[n][1]}`, 2); }

const keys = {}; addEventListener('keydown', e => { if (/^(Arrow|Space)/.test(e.code) && phase !== 'title' && phase !== 'lobby') e.preventDefault(); if (e.repeat) return; keys[e.code] = 1; if (phase === 'ride') { if (e.code === 'Space') riders[0].want = 1; if (e.code === 'KeyF') riders[1].want = 1; } if (e.code === 'Escape' && phase !== 'title') title(); });
addEventListener('keyup', e => keys[e.code] = 0);

// ---------- 공룡들
const dinos = [], add = (name, x, z, o = {}) => { const g = makeDino(name), k = o.k ?? 1.8; g.scale.setScalar(k); g.visible = false; scene.add(g); dinos.push({ name, g, k, hx: x, hz: z, r: o.r ?? 16, sp: o.sp ?? 2.4, a: Math.random() * 6.28, dir: Math.random() < .5 ? 1 : -1, y: o.y, w: o.w ?? 1, amp: o.amp ?? 0, wow: 0, said: 0, seed: Math.random() * 9 }); };
function herds() {
  const F = '프테라노돈', L = W.LAG, P = W.VOLC;
  for (const [x, z, k] of [[-38, 120, 1.9], [-62, 150, 1.8], [-30, 165, 1.1]]) add('트리케라톱스', x, z, { k });
  for (const [x, z, k] of [[110, 60, 2.3], [150, 130, 2], [-150, 330, 2.3], [-190, 290, 1.5], [L[0] + 150, L[1] - 190, 2.3]]) add('브라키오사우루스', x, z, { k, r: 24 });
  for (let i = 0; i < 6; i++) add('파라사우롤로푸스', 70 + i % 3 * 16, 250 + (i >> 1) * 20, { k: i % 3 ? 1.9 : 1.3, r: 34, sp: 7, w: 1.7 });
  for (let i = 0; i < 4; i++) add('파라사우롤로푸스', W.FLOW[0] - 60 + i * 24, W.FLOW[1] + 30, { k: 1.8, r: 30, sp: 5, w: 1.4 });
  for (const [x, z, k] of [[60, -90, 2], [90, -60, 1.3], [W.FLOW[0] + 70, W.FLOW[1] - 50, 2], [-330, 200, 2]]) add('스테고사우루스', x, z, { k });
  for (const [x, z] of [[-110, 20], [W.FLOW[0] - 90, W.FLOW[1] - 70], [420, 420]]) add('안킬로사우루스', x, z, { k: 2.2 });
  for (const [x, z, k] of [[P[0] - 330, P[1] - 60, 2.1], [P[0] - 290, P[1] + 170, 2], [-420, 100, 2]]) add('티라노사우루스', x, z, { k, r: 26, sp: 4 });
  for (const [x, z, k, r] of [[L[0] + 30, L[1], 2, 60], [L[0], L[1] + 40, 1.4, 45], [-1080, 80, 2.4, 60], [120, 1190, 2.4, 60]]) add('플레시오사우루스', x, z, { k, r, sp: 6, y: -1 });
  for (let i = 0; i < 5; i++) add(F, W.RIVER[105 + i * 4].x, W.RIVER[105 + i * 4].z, { y: 48 + i * 5, r: 26, sp: 11, k: 2.4, amp: 5 });
  for (let i = 0; i < 6; i++) add(F, -60 + i * 9, 60 + i * 6, { y: 336 + i * 5, r: 120 + i * 12, sp: 15, k: 2.6, amp: 9 });
  for (let i = 0; i < 4; i++) add(F, 0, 60, { y: 62 + i * 7, r: 150 + i * 15, sp: 13, k: 2.3, amp: 6 });
  for (let i = 0; i < 3; i++) add(F, L[0], L[1], { y: 70 + i * 7, r: 110 + i * 15, sp: 13, k: 2.3, amp: 6 });
}
function herdStep(d, dt, T) {
  let ds = 1e9, near = null; for (const r of riders) if (r.on) { const q = Math.hypot(d.g.position.x - r.p.x, d.g.position.y - r.p.y, d.g.position.z - r.p.z); if (q < ds) { ds = q; near = r; } }
  const air = d.name === '프테라노돈'; d.a += d.dir * d.sp / d.r * dt; const x = d.hx + Math.cos(d.a) * d.r, z = d.hz + Math.sin(d.a) * d.r, gy = ground(x, z);
  d.g.visible = ds < 420 && (d.y !== undefined || gy > 1); d.g.position.set(x, d.y !== undefined ? d.y + Math.sin(T * .5 + d.seed) * d.amp : gy - .1, z); if (!d.g.visible) return;
  d.g.rotation.y = -d.a + (d.dir > 0 ? Math.PI : 0); if (air) d.g.rotation.z = d.dir * .22; else if (d.y === undefined) { const c = Math.sin(d.g.rotation.y), e = Math.cos(d.g.rotation.y); d.g.rotation.x = clamp((ground(x - c * 4, z - e * 4) - ground(x + c * 4, z + e * 4)) / 8, -.5, .5); d.g.rotation.order = 'YXZ'; }
  if (d.g.userData.lod) d.g.userData.lod(ds > 75);
  if (d.wow > 0) d.wow -= dt; if (ds < 240 || air) d.g.userData.anim(T + d.seed, d.y === undefined ? d.w * .8 : 0, d.wow > 0 ? Math.sin(Math.min(1, d.wow) * Math.PI) : 0);
  if (phase === 'ride' && ds < 85 && !d.said && nameT <= -7) { const f = fwd(near), k = (d.g.position.x - near.p.x) * f.x + (d.g.position.y - near.p.y) * f.y + (d.g.position.z - near.p.z) * f.z; if (k > ds * .72) { for (const e of dinos) if (e.name === d.name) e.said = 1; label(d.name); } }
}

// ---------- 날기
let lastN = 9, nameT = -9, refresh = 0, eggs = [], frames = 0; const been = {}, FV = V3(0, 0, 0);
const fwd = r => FV.set(-Math.sin(r.yaw) * Math.cos(r.pitch), Math.sin(r.pitch), -Math.cos(r.yaw) * Math.cos(r.pitch));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), floorAt = (x, z) => Math.max(0, ground(x, z));
function tour(r) { // 아무도 조종하지 않으면 섬을 한 바퀴 구경시켜 준다
  const P = W.TOUR; if (r.idle < 90 && !r.auto) { let b = 1e9; P.forEach((q, i) => { const d = Math.hypot(q[0] - r.p.x, (q[1] - r.p.y) * 2, q[2] - r.p.z); if (d < b) { b = d; r.wp = i; } }); r.wp = (r.wp + 1) % P.length; } r.auto = 1;
  let q = P[r.wp]; if (Math.hypot(q[0] - r.p.x, q[2] - r.p.z) < 48) { r.wp = (r.wp + 1) % P.length; q = P[r.wp]; }
  const dx = q[0] - r.p.x, dz = q[2] - r.p.z, d = Math.hypot(dx, dz); return [clamp(-wrap(Math.atan2(-dx, -dz) - r.yaw) * 1.7, -1, 1), clamp((q[1] - r.p.y) / Math.max(40, d) * 2.4, -1, 1)];
}
function fly(r, dt) {
  const K = r.i ? ['KeyD', 'KeyA', 'KeyW', 'KeyS'] : ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'], k = n => keys[K[n]] ? 1 : 0;
  let st = clamp(r.input + k(0) - k(1), -1, 1), up = clamp(r.lift + k(2) - k(3), -1, 1);
  if (Math.abs(st) + Math.abs(up) > .06 && phase !== 'title') { r.idle = 0; r.auto = 0; } else r.idle += dt; if (phase === 'title' || r.idle > 15) [st, up] = tour(r);
  if (phase === 'count') st = up = 0;
  const p = r.p, sx = -Math.sin(r.yaw), sz = -Math.cos(r.yaw); let help = 0, slow = 1, rise = 0;
  // 벽이 다가오면 낮은 쪽으로 살짝 돌려 준다
  const see = (a, d) => { const c = Math.cos(a), s = Math.sin(a), x = sx * c - sz * s, z = sz * c + sx * s; return ground(p.x + x * d, p.z + z * d); };
  const a1 = see(0, 26), a2 = see(0, 52), wall = Math.max(a1 - p.y + 5, (a2 - p.y + 5) * .6);
  if (wall > 0) { const L = Math.max(see(-.6, 30), see(-.95, 24)), R = Math.max(see(.6, 30), see(.95, 24)), j = clamp(wall / 14, 0, 1); if (Math.min(L, R) < p.y - 3) help = (L < R ? -1 : 1) * j * 1.5; else { rise = j; help = (L < R ? -1 : 1) * j * .7; } slow = 1 - j * .5; }
  const far = Math.hypot(p.x, p.z); if (far > 1300) { const b = wrap(Math.atan2(p.x, p.z) - r.yaw); help += clamp(-b * 1.4, -1, 1) * ss(1300, 1370, far) * 1.6; }
  r.steer = lerp(r.steer, st, 1 - Math.exp(-dt * 6)); r.climb = lerp(r.climb, up, 1 - Math.exp(-dt * 4)); r.turn = lerp(r.turn || 0, r.steer * .8 + help, 1 - Math.exp(-dt * 5)); r.yaw -= r.turn * dt;
  let tp = r.climb * (r.climb > 0 ? .62 : .55); if (rise) tp = Math.max(tp, rise * .8); r.wood = lerp(r.wood || 0, W.canopyAt(p.x + sx * 24, p.z + sz * 24), 1 - Math.exp(-dt * 2.2)); const flo = Math.max(floorAt(p.x, p.z), floorAt(p.x + sx * 22, p.z + sz * 22) - 6) + 8 + r.wood; if (p.y < flo && r.wood > 1) tp = Math.max(tp, clamp((flo - p.y) / 14, 0, .5)); if (p.y < flo + 14 && tp < 0) tp *= clamp((p.y - flo) / 14, 0, 1); if (p.y > W.CEIL - 30 && tp > 0) tp *= clamp((W.CEIL - p.y) / 30, 0, 1);
  r.pitch = lerp(r.pitch, tp, 1 - Math.exp(-dt * 2.6)); r.boost = Math.max(0, r.boost - dt);
  const v = phase === 'count' ? 10 : (27 - Math.sin(r.pitch) * 9 + (r.boost > 0 ? 17 : 0)) * slow * (phase === 'title' ? .8 : 1); r.speed = lerp(r.speed, v, 1 - Math.exp(-dt * 1.8));
  r.vel.copy(fwd(r)).multiplyScalar(r.speed); p.addScaledVector(r.vel, dt);
  // 땅과 벽: 부딪히지 않고 미끄러진다
  for (let i = 0; i < 4; i++) { const g = floorAt(p.x, p.z) + 6; if (p.y >= g) break; const gx = (ground(p.x + 4, p.z) - ground(p.x - 4, p.z)) / 8, gz = (ground(p.x, p.z + 4) - ground(p.x, p.z - 4)) / 8, l = Math.hypot(gx, gz); if (l > 1.1 && g - p.y > 1.5) { p.x -= gx / l * .8; p.z -= gz / l * .8; } else { p.y = lerp(p.y, g, 1 - Math.exp(-dt * 9)); if (g - p.y > 5) p.y = g - 5; break; } }
  for (const o of W.ISLES) { const dx = p.x - o.x, dy = (p.y - o.y + o.r * .42) * 1.5, dz = p.z - o.z, d = Math.hypot(dx, dy, dz), R = o.r * 1.08; if (d < R) { p.addScaledVector(V3(dx, dy, dz), (R - d) / d * Math.min(1, dt * 8)); } }
  p.y = clamp(p.y, 5, W.CEIL);
  if (r.want) { r.want = 0; r.idle = 0; if (r.roar < .25 && phase === 'ride') { r.roar = 1; r.boost = 1.5; sfx.roar(); for (const d of dinos) if (d.g.visible && d.g.position.distanceTo(p) < 170) d.wow = 1.4; } } r.roar = Math.max(0, r.roar - dt * 1.3);
  const c = W.inCloud(p); if (c > .12 && r.cloud <= .12 && phase === 'ride') sfx.puff(); r.cloud = c;
  if (c > .1 && Math.random() < dt * 26) { const f = fwd(r); burst(p.x + f.x * 30 + (Math.random() - .5) * 26, p.y + f.y * 30 + (Math.random() - .3) * 16, p.z + f.z * 30 + (Math.random() - .5) * 26, 1, ['#ffffff'], 1, 1, 6, null, { dust: 1, a: .8, life: 1.5 }); }
  if (p.y < 13 && ground(p.x, p.z) < 0 && Math.random() < dt * 40) burst(p.x + (Math.random() - .5) * 5, .4, p.z, 3, ['#e8f6f7', '#ffffff'], 3, 6, 1.6, r.vel.clone().multiplyScalar(.5)); // 물 위를 스치면 물보라
  if (phase === 'ride') for (const e of eggs) { if (e.off > 0) continue; const dx = e.x - p.x, dy = e.y - p.y - 2.6, dz = e.z - p.z; const q = dx * dx + dy * dy + dz * dz; if (q < 90) { gotEgg(e, r); e.off = 75; e.x = e.hx; e.y = e.hy; e.z = e.hz; } else if (q < 1300) { const k = Math.min(1, dt * 2.6); e.x -= dx * k; e.y -= dy * k; e.z -= dz * k; } }
  // 처음 가 보는 곳은 말로 알려 준다
  if (phase === 'ride') { const b = W.biome(p.x, p.z), z = p.y > 262 ? 'top' : c > .3 ? 'cloud' : b.dr < 45 && p.y < 88 ? 'can' : b.vol > .5 ? 'vol' : b.snow > .5 ? 'snow' : b.lag > .6 ? 'lag' : ''; r.zone = z; if (z && !been[z] && r.idle < 90) { been[z] = 1; say({ top: '우와, 구름 위로 올라왔어요!', cloud: '몽실몽실 구름 속이에요!', can: '협곡 사이로 날아가요!', vol: '뜨거운 화산이에요!', snow: '하얀 눈산이에요!', lag: '폭포가 쏴아 떨어져요!' }[z], 2); } }
}
function update(dt, T) {
  U.uTime.value = T % 3600; nameT -= dt; if (nameT <= 0 && $('name').className) $('name').className = '';
  if (phase === 'count') { const n = 3 - Math.floor((now() - startAt) / 900); if (n !== lastN) { lastN = n; $('count').textContent = n > 0 ? n : n === 0 ? '출발!' : ''; $('count').classList.remove('pop'); void $('count').offsetWidth; $('count').classList.add('pop'); if (n >= 0) n ? sfx.cue() : (sfx.roar(), riders.forEach(r => r.roar = 1)); } if (n < 0) { phase = 'ride'; $('count').textContent = ''; } }
  for (const r of riders) if (r.on) fly(r, dt);
  const a = riders.find(r => r.on); if (phase === 'ride') { const m = { can: 2, vol: 3, top: 1, cloud: 1 }[a.zone] ?? 0; if (m !== lookM) { lookM = m; setMusic(true, m); } wind(.03 + a.speed * .0022 + a.cloud * .05); }
  for (const e of eggs) { if (e.off > 0) e.off -= dt; let d = 1e9; for (const r of riders) if (r.on) d = Math.min(d, Math.hypot(e.x - r.p.x, e.y - r.p.y, e.z - r.p.z)); e.g.visible = e.off <= 0 && d < 430; e.g.children[1].visible = d < 150; if (e.g.visible) { e.g.position.y = e.y + Math.sin(T * 2.4 + e.x) * .7; e.g.rotation.y = T * 1.5 + e.x; } }
  for (const d of dinos) herdStep(d, dt, T);
  smoke.forEach((p, i) => { const u = (i / smoke.length + T * .012) % 1, g = 1 - ss(0, .22, u); p.position.set(W.VOLC[0] + u * u * 230 + Math.sin(i * 2.4) * 16 * u, crater + 12 + u * 260, W.VOLC[1] + Math.cos(i * 1.7) * 14); p.scale.setScalar(52 + u * 190); p.material.color.setRGB(.3 + g * 1.5, .27 + g * .4, .28 + g * .08); p.material.opacity = Math.min(1, u * 9) * (1 - u) * .8; });
  if (a && Math.random() < dt * 20) for (const [x, z] of W.MISTS) if (Math.hypot(x - a.p.x, z - a.p.z) < 320) burst(x + (Math.random() - .5) * 16, 1, z + (Math.random() - .5) * 10, 1, ['#f2fafa'], 5, 5, 7, null, { dust: 1, a: .7, life: 2 });
  if (a && Math.hypot(W.VOLC[0] - a.p.x, W.VOLC[1] - a.p.z) < 480 && Math.random() < dt * 16) burst(W.VOLC[0], crater + 6, W.VOLC[1], 3, ['#ffb04a', '#ff7a1f'], 13, 40, 7, null, { glow: 5, life: 2.6 });
  fxStep(dt); tick();
  const eyes = riders.filter(r => r.on).map(r => ({ x: r.p.x, y: r.p.y, z: r.p.z, fx: -Math.sin(r.yaw), fz: -Math.cos(r.yaw) })); if (refresh-- <= 0) { refresh = 6; W.refill(eyes); W.lod(eyes); }
}
let lookM = 0, crater = 150;

// ---------- 그리기
const MIX = {}, WHITE = new THREE.Color(.93, .96, 1), HIGH = new THREE.Color('#12469c');
function lookAt(r) { // 자리마다 하늘빛이 조금씩 달라진다
  const b = W.biome(r.p.x, r.p.z), lo = 1 - ss(190, 270, r.p.y), w = [0, b.can * .55 * lo, b.lag * .6 * lo, b.vol * .6 * lo, b.flow * .5 * lo]; w[0] = Math.max(0, 1 - w[1] - w[2] - w[3] - w[4]);
  for (const k in LOOK[0]) if (typeof LOOK[0][k] === 'number') MIX[k] = LOOK.reduce((a, l, i) => a + l[k] * w[i], 0); else { const c = MIX[k] ||= new THREE.Color(); c.setRGB(0, 0, 0); LOOK.forEach((l, i) => { c.r += l[k].r * w[i]; c.g += l[k].g * w[i]; c.b += l[k].b * w[i]; }); }
  const h = ss(200, 380, r.p.y); MIX.top.lerp(HIGH, h * .5); MIX.cov = lerp(.3, .12, h); return MIX;
}
let drawT = 0;
function draw(dt, T) { drawT = T; const two = riders.filter(r => r.on).length > 1; grade.uniforms.two.value = two ? 1 : 0; bloom.strength = .26; comp.render(dt); }
const E = new THREE.Euler(0, 0, 0, 'YXZ'), TG = V3(0, 0, 0);
function drawViews(target) {
  const T = drawT, on = riders.filter(r => r.on), W2 = target.width, H2 = target.height, two = on.length > 1;
  for (const r of riders) { r.rig.visible = r.on; if (!r.on) continue; const bob = Math.sin(T * 3.2) * .22; r.rig.position.copy(r.p); r.rig.position.y += bob; r.rig.quaternion.setFromEuler(E.set(r.pitch, r.yaw, -r.steer * .5 - (r.turn || 0) * .1)); r.mount.userData.anim(T, r.steer, r.roar, 0); r.rig.updateMatrixWorld(true); }
  on.forEach((r, n) => {
    const L = lookAt(r), cam = r.cam, c = r.cloud * r.cloud * (3 - 2 * r.cloud); setSky(L, 0); skyMat.uniforms.white.value = c * .93; U.uSkyT.value.copy(L.top); U.uSkyH.value.copy(L.hor); U.uSunC.value.copy(L.sun);
    hemi.color.copy(L.hor); hemi.groundColor.copy(L.gnd); hemi.intensity = 1.15; sun.color.copy(L.sun); sun.intensity = L.si; scene.environment = ENV[0]; scene.environmentIntensity = L.env;
    scene.fog.color.copy(L.hor).lerp(L.top, .12).lerp(WHITE, c); scene.fog.near = lerp(500, 2, c); scene.fog.far = lerp(2700, 75, Math.pow(c, .35));
    cam.aspect = (two ? W2 / 2 : W2) / H2; cam.fov = cam.aspect < 1.1 ? 80 : 68 + (r.boost > 0 ? 5 : 0); cam.updateProjectionMatrix();
    cam.position.set(0, 4.15, .45).applyQuaternion(r.rig.quaternion).add(r.rig.position); cam.quaternion.setFromEuler(E.set(r.pitch * .92 - .15 + r.roar * .03, r.yaw - r.steer * .05, -r.steer * .3)); cam.updateMatrixWorld();
    sky.position.copy(cam.position); U.uSunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
    // 높이 날수록 그림자 범위를 넓힌다
    const g = floorAt(r.p.x, r.p.z), h = Math.round(clamp(48 + (r.p.y - g) * 1.05, 55, 240) / 16) * 16, q = h * 2 / 2048 * 8, sc = sun.shadow.camera; TG.set(r.p.x - Math.sin(r.yaw) * h * .72, 0, r.p.z - Math.cos(r.yaw) * h * .72); TG.y = lerp(floorAt(TG.x, TG.z), r.p.y, .25); TG.set(Math.round(TG.x / q) * q, Math.round(TG.y / q) * q, Math.round(TG.z / q) * q);
    sc.left = sc.bottom = -h; sc.right = sc.top = h; sc.updateProjectionMatrix(); sun.shadow.normalBias = h * .0016; sun.target.position.copy(TG); sun.position.copy(TG).addScaledVector(LIGHT, 520); sun.target.updateMatrixWorld();
    if (two || frames % 3 === 0) W.sortClouds(cam.position);
    renderer.shadowMap.needsUpdate = true; target.scissorTest = two; target.viewport.set(two ? n * W2 / 2 : 0, 0, two ? W2 / 2 : W2, H2); target.scissor.copy(target.viewport);
    renderer.setRenderTarget(target); renderer.autoClear = true; renderer.render(scene, cam);
  });
  target.scissorTest = false; target.viewport.set(0, 0, W2, H2);
}
let last = 0, slowN = 0;
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (Q.has('hold')) return; const dt = Math.min(.05, raw || .016);
  update(dt, t / 1000); if (!Q.has('skip') || frames % 90 === 0) draw(dt, t / 1000); frames++;
  // 느린 기기에서는 해상도를 낮춘다
  if (!document.hidden && raw < .5) { slowN = slowN * .97 + (raw > .024 ? 1 : 0) * .03; if (slowN > .6 && ratio > .55) { ratio *= .85; resize(); slowN = 0; } }
}
const wake = async () => { try { await navigator.wakeLock.request('screen'); } catch {} }; document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake()); wake();
if (Q.has('debug') || Q.has('hold')) window.G = { get ready() { return ready; }, riders, phones, dinos, get eggs() { return eggs; }, get total() { return total; }, get phase() { return phase; }, set phase(v) { phase = v; }, get frames() { return frames; }, get ratio() { return ratio; }, code, start, title, live, connect, W, step(n, dt = .033, dr = true) { for (let i = 0; i < n; i++) { G.T = (G.T || 10) + dt; update(dt, G.T); } if (dr) { refresh = 0; update(0, G.T); draw(dt, G.T); } }, show, info: () => renderer.info.render };
document.fonts && document.fonts.load('40px Jua', '가').catch(() => {});
(async () => { // 섬과 공룡을 하나씩 빚는 동안 진행 막대를 보여 준다
  const root = new THREE.Group(); scene.add(root);
  const jobs = [...Array.from({ length: W.rows }, (_, i) => () => W.bakeRows(i)), ...Array.from({ length: W.CN }, (_, i) => () => W.bakeChunks(i)), ...NAMES.map(n => () => prepare(n)), ...W.warm, () => W.bakePlants(), () => W.makePools(), () => scene.add(W.terrain, W.makeClouds()), () => scene.add(W.makeExtras()), () => { eggs = W.makeEggs(root); crater = ground(...W.VOLC); }, () => herds(), ...riders.map(r => () => { r.mount = makeMount('fly', COLORS[r.i]); r.rig.add(r.mount); scene.add(r.rig); })];
  for (let i = 0; i < jobs.length; i++) { jobs[i](); $('load').firstElementChild.style.transform = `scaleX(${(i + 1) / jobs.length})`; if (i % 3 === 0) await new Promise(r => setTimeout(r)); }
  title(); $('load').remove(); ready = true; requestAnimationFrame(loop);
})();
