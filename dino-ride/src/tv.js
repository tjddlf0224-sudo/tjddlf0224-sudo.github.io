import * as THREE from 'three';
import qrcode from 'qrcode-generator';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { U, TEX } from './gfx.js';
import { makeMount, growAll, grown, NAMES } from './beast.js';
import { FEED, INFO, packs, dinos, hooks, claim, settle, live as herd, shout, scatter } from './life.js';
import * as H from './hangul.js';
import { ZONE, SPLASH, CHASE, SAFE } from './lines.js';
import { tags, portrait } from './tags.js';
import * as W from './world.js';
import { unlock, sfx, say, setMusic, tick, wind, cry, muffle, king, talking } from './audio.js';
import { channel, rtcAnswerer } from './net.js';

const { lerp, clamp, ss, LOOK, ground } = W;
const $ = id => document.getElementById(id), Q = new URLSearchParams(location.search);
const COLORS = ['#ff8a3d', '#2fb6c9'], mode = 'drive', kind = 'fly', V3 = (x, y, z) => new THREE.Vector3(x, y, z);
let phase = 'title', startAt = 0, ready = false;
const riders = [0, 1].map(i => ({ i, on: i === 0, p: V3(0, 60, 210), vel: V3(0, 0, 0), yaw: 0, pitch: 0, steer: 0, climb: 0, input: 0, lift: 0, roar: 0, boost: 0, speed: 0, idle: 0, wp: 0, sub: 0, cloud: 0, rig: new THREE.Group(), mount: null, cam: new THREE.PerspectiveCamera(68, 16 / 9, .15, 5000) }));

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
function burst(x, y, z, n, colors, pw = 5, up = 5, size = 1, V = null, o = {}) { for (let i = 0; i < n; i++) { const f = fxs[fxi]; TC.set(colors[i % colors.length]).multiplyScalar(o.glow || 1); Object.assign(f, { T: (.5 + Math.random() * .6) * (o.life || 1), x: x + (Math.random() - .5), y, z, vx: (Math.random() - .5) * pw * 2, vy: Math.random() * up + (o.dust ? .3 : 1), vz: (Math.random() - .5) * pw * 2, k: size * (.13 + Math.random() * .2) * (o.dust ? 7 : 1), g: o.rise ? -3 : o.dust ? 1 : o.soft ? 1.8 : 11, dust: o.dust, r: TC.r, gg: TC.g, b: TC.b, a: o.a || 1 }); if (V) { f.vx += V.x; f.vy += V.y; f.vz += V.z; } f.t = f.T; fxi = (fxi + 1) % FXN; } }
function fxStep(dt) { fxs.forEach((f, i) => { if (f.t > 0) { f.t -= dt; f.vy -= f.g * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; const u = Math.max(0, f.t / f.T), k = f.k * (f.dust ? 1.7 - u : Math.min(1, u * 2.5)); fxA.setXYZW(i, f.x, f.y, f.z, k); fxC.setXYZW(i, f.r, f.gg, f.b, f.dust ? 1 + u * .55 * f.a : f.a * Math.min(1, u * 3)); } else fxA.setW(i, 0); }); fxA.needsUpdate = fxC.needsUpdate = true; }
function resize() { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight); comp.setPixelRatio(ratio); comp.setSize(innerWidth, innerHeight); bloom.setSize(innerWidth * ratio * .5, innerHeight * ratio * .5); }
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
  else if (m.k === 's') { const v = +m.v, n = +m.n; if (Number.isFinite(v) && (n > p.at || n < p.at - 200)) { p.at = n; const r = riders[p.slot]; r.input = clamp(v, -1, 1); r.lift = clamp(+m.u || 0, -1, 1); if (m.r) riders[p.slot].want = 1; const h = m.h ? 1 : 0; if (h !== p.h) { if (p.h !== undefined || h) halt(r, h, p); p.h = h; } } }
  else if (m.k === 'go' && phase === 'lobby') start();
}
const now = () => performance.now();
const live = () => [...phones.values()].filter(p => now() - p.seen < 6000);
const tell = m => { for (const p of live()) p.rtc.send(m); net && net.send(m); };
setInterval(() => { if (!net) return; const l = live(); for (const p of phones.values()) if (now() - p.seen > 6000) riders[p.slot].input = riders[p.slot].lift = 0; if (phase === 'lobby') lobby(); if (l.length) net.send({ k: 'st', phase, mode, kind }); }, 2500);


// ---------- 메뉴
const show = id => { for (const e of document.querySelectorAll('.screen')) e.classList.toggle('on', e.id === id); document.body.dataset.phase = phase; document.activeElement && document.activeElement.blur(); };
function full() { const e = document.documentElement; if (!document.fullscreenElement && e.requestFullscreen && !Q.has('nofs')) e.requestFullscreen().catch(() => {}); }
const enter = st => { H.study.on = st; $('lobby').classList.toggle('study', st); levels(); unlock(); full(); connect(); phase = 'lobby'; show('lobby'); lobby(); };
const levels = () => document.querySelectorAll('.lv button').forEach(b => b.classList.toggle('pick', H.study.level[+b.dataset.s] === +b.dataset.v));
$('bDrive').onclick = () => enter(false); $('bStudy').onclick = () => enter(true);
for (const b of document.querySelectorAll('.lv button')) b.onclick = () => { H.study.level[+b.dataset.s] = +b.dataset.v; levels(); };
$('bGo').onclick = () => { unlock(); start(); };
$('bBack').onclick = () => title();
function lobby() { const l = live(); [0, 1].forEach(i => { const p = l.find(q => q.slot === i); $('seat' + i).classList.toggle('in', !!p); $('seat' + i).querySelector('b').textContent = p ? '준비됐어요' : i ? '두 번째 핸드폰' : '첫 번째 핸드폰'; }); $('bGo').textContent = l.length ? '출발!' : '키보드로 해 보기'; if (phase === 'ride' && l.some(p => p.slot === 1) && !riders[1].on) join(riders[1]); }
function place(r, x, y, z, yaw) { r.p.set(x, y, z); Object.assign(r, { yaw, pitch: 0, steer: 0, climb: 0, input: 0, lift: 0, roar: 0, boost: 0, speed: 24, idle: 0, wp: 0, sub: 0 }); halt(r, 0); }
function join(r) { const o = riders[1 - r.i]; place(r, o.p.x + Math.cos(o.yaw) * 16, o.p.y + 4, o.p.z - Math.sin(o.yaw) * 16, o.yaw); r.on = true; $('hud').classList.toggle('two', riders[0].on && riders[1].on); refresh = 0; }
function title() { H.end(); phase = 'title'; setMusic(false); riders[1].on = false; riders[0].on = true; place(riders[0], 20, 62, 330, 0); riders[0].idle = 99; refresh = 0; show('title'); tell({ k: 'st', phase, mode, kind }); }
function start() {
  const l = live(); riders[0].on = !l.length || l.some(p => p.slot === 0); riders[1].on = l.some(p => p.slot === 1);
  const two = riders[0].on && riders[1].on; riders.forEach(r => place(r, two ? (r.i ? 11 : -11) : 0, 48, 300, 0)); for (const P of packs) P.said = -999; for (const k in met) delete met[k]; H.begin(); for (const k in been) delete been[k];
  phase = 'count'; startAt = now(); lastN = 9; show('hud'); $('hud').classList.toggle('two', two); $('name').className = ''; refresh = 0; setMusic(true, 0); tell({ k: 'st', phase: 'ride', mode, kind });
}

// ---------- 만난 공룡 소개
const met = {}; let nameT = -9;
function meet(P) { // 이름과 특징을 말하고, 아이와 나란히 선 크기 카드를 잠깐 보여 준다
  const I = INFO[P.name], n = met[P.name] = (met[P.name] || 0) + 1; for (const q of packs) if (q.name === P.name) q.said = clock; nameT = 6.5;
  if (P.name === KING) { bow = { P, t: 4.6 }; }
  $('nameT').textContent = P.name; $('nameT').style.fontSize = P.name.length > 8 ? 'calc(var(--u)*2.6)' : ''; $('name').dataset.at = I.at; $('pic').replaceChildren(portrait(P.name)); $('name').className = 'on'; say(`${P.name}! ${I.say[(n - 1) % I.say.length]}`, 2);
}
let clock = 0, bow = null, kingT = -99; const KING = '티라노사우루스';
// 왕의 울음: 소리가 멀리까지 가고, 땅이 울리고, 둘레 공룡들이 놀란다
function quake(v) { for (const r of riders) if (r.on) r.quake = Math.max(r.quake || 0, v); for (const p of live()) p.rtc.send({ k: 'buzz' }); }
function kingRoar(P, force) {
  const v = 1 - W.ss(60, 380, P.near), d = P.m.find(d => !d.kid); if (phase !== 'ride' || v < .04 || !d) return; if (!force && (clock - kingT < 16 || bow || talking())) { d.roar = 1.4; cry('rex', .3 * v, .9); return; }
  if (!king(v * (H.study.on ? .45 : 1) * (riders.every(r => !r.on || r.sub) ? .5 : 1))) return; kingT = clock; setTimeout(() => { d.roar = 3.6; scatter(P, 210); for (const r of riders) if (r.on) r.quake = Math.max(r.quake || 0, 1 - W.ss(30, 230, r.p.distanceTo(d.g.position))); if (P.near < 170) { for (const q of live()) q.rtc.send({ k: 'buzz' }); const g = d.g.position; burst(g.x, g.y + 1, g.z, 34, ['#e8d9b4', '#cdbb92'], 16, 5, 6, null, { dust: 1, a: .5, life: 1.6 }); } }, 1050);
}
function greet(dt) {
  if (phase !== 'ride') { bow = null; return; } if (bow && (bow.t -= dt) < 0 && (!talking() || bow.t < -5)) { const P = bow.P; bow = null; kingRoar(P, 1); } const st = H.study.on; for (const P of packs) { if (P.near > 150) continue;
    P.cry -= dt; if (P.cry < 0) { P.cry = 8 + Math.random() * 12; const d = P.m.find(d => d.g.visible && !d.kid); if (d && nameT < 2) { if (P.name === KING) kingRoar(P); else { d.roar = Math.max(d.roar, 1.1); hooks.cry(P, d); } } }
    if (st || nameT > -2.5 || clock - P.said < 75) continue; const r = P.who, f = fwd(r); let ok = 0; for (const d of P.m) { if (!d.g.visible || d.ds > 72 + d.len * 1.8) continue; const p = d.g.position, k = (p.x - r.p.x) * f.x + (p.y - r.p.y) * f.y + (p.z - r.p.z) * f.z; if (k > d.ds * .62 && (p.y > -2.5) !== (r.sub > 0)) ok = 1; } if (ok) { meet(P); break; }
  }
}
const near = P => 1 - W.ss(20, 190, P.near);
hooks.king = P => kingRoar(P);
hooks.dare = (P, on) => phase === 'ride' && !H.study.on && (on || (!bow && nameT < 3.5 && met[P.name] > 0));
hooks.chase = (P, r, n) => { if (n) say(CHASE[P.tag = 1 - (P.tag ?? 1)], 3); else if (clock - kingT > 6) kingRoar(P, 1); };
hooks.safe = (P, r, D) => { if (phase === 'ride' && !H.study.on && r.on) say(SAFE[P.tag ?? 0], 2); };
hooks.cry = (P, d, big) => { if (P.name === KING && big && !d.kid) return kingRoar(P, 1); if (phase === 'ride') cry(INFO[P.name].cry, near(P) * (big ? 1 : .55) * (H.study.on ? .4 : 1), INFO[P.name].pit * (d.kid ? 1.5 : 1)); };
hooks.leaf = (x, y, z, n) => burst(x, y, z, n, ['#7da33c', '#5f8a2e', '#a5bd4e'], 2.5, .5, 2.2, null, { life: 3.4, soft: 1 });
hooks.splash = (x, z, v) => { burst(x, .4, z, 14, ['#e8f6f7', '#ffffff'], 4, 9, 3); if (phase === 'ride') { let d = 1e9; for (const r of riders) if (r.on) d = Math.min(d, Math.hypot(x - r.p.x, z - r.p.z)); if (d < 130) sfx.splash(.35 * (1 - d / 130)); } };
hooks.thud = (P, d, k = 1) => { if (P.near > 190) return; if (phase === 'ride') sfx.thud(near(P) * .7 * k); if (k > 1) for (const r of riders) if (r.prey === P) r.quake = Math.max(r.quake || 0, .3 * (1 - W.ss(25, 110, P.near))); burst(d.g.position.x, d.g.position.y + 4, d.g.position.z, 8, ['#e8d9b4'], 3, 3, 3, null, { dust: 1, a: .5 }); };

const keys = {}; addEventListener('keydown', e => { if (/^(Arrow|Space)/.test(e.code) && phase !== 'title' && phase !== 'lobby') e.preventDefault(); if (e.repeat) return; keys[e.code] = 1; if (phase === 'ride') { if (e.code === 'Space') riders[0].want = 1; if (e.code === 'KeyF') riders[1].want = 1; if (e.code === 'Enter') halt(riders[0], !riders[0].stop); if (e.code === 'KeyE') halt(riders[1], !riders[1].stop); } if (e.code === 'Escape' && phase !== 'title') title(); });
addEventListener('keyup', e => keys[e.code] = 0);

// ---------- 날기
let lastN = 9, refresh = 0, frames = 0; const been = {}, FV = V3(0, 0, 0);
const fwd = r => FV.set(-Math.sin(r.yaw) * Math.cos(r.pitch), Math.sin(r.pitch), -Math.cos(r.yaw) * Math.cos(r.pitch));
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), floorAt = (x, z) => { const g = ground(x, z); return g > -4 ? Math.max(0, g) : g < -12 ? g : (g + 4) * 1.5; };
function tour(r) { // 아무도 조종하지 않으면 섬을 한 바퀴 구경시켜 준다
  const P = W.TOUR; if (r.idle < 90 && !r.auto) { let b = 1e9; P.forEach((q, i) => { const d = Math.hypot(q[0] - r.p.x, (q[1] - r.p.y) * 2, q[2] - r.p.z); if (d < b) { b = d; r.wp = i; } }); r.wp = (r.wp + 1) % P.length; } r.auto = 1;
  let q = P[r.wp]; if (Math.hypot(q[0] - r.p.x, q[2] - r.p.z) < 48) { r.wp = (r.wp + 1) % P.length; q = P[r.wp]; }
  const dx = q[0] - r.p.x, dz = q[2] - r.p.z, d = Math.hypot(dx, dz); return [clamp(-wrap(Math.atan2(-dx, -dz) - r.yaw) * 1.7, -1, 1), clamp((q[1] - r.p.y) / Math.max(40, d) * 2.4, -1, 1)];
}
// 멈춤: 제자리에 떠서 둘러본다. 앞에 공룡이 있으면 누구인지 들려준다
function halt(r, on, from) {
  on = on ? 1 : 0; if (phase !== 'ride' && on) return; if (r.stop === on) return; r.stop = on; r.idle = 0; if (!from) for (const p of live()) if (p.slot === r.i) { p.h = on; p.rtc.send({ k: 'hold', v: on }); }
  if (on) { sfx.puff(); r.ask = .7; }
}
function gaze(r) {
  if (H.study.on || bow || nameT > 3) return; const f = fwd(r).clone(); let best = null, low = 1e9;
  for (const P of packs) { if (P.near > 190) continue; for (const d of P.m) { if (!d.g.visible) continue; const q = d.g.position, D = q.distanceTo(r.p), k = ((q.x - r.p.x) * f.x + (q.z - r.p.z) * f.z) / Math.max(1, Math.hypot(q.x - r.p.x, q.z - r.p.z) * Math.hypot(f.x, f.z)); if (D < 90 + d.len * 1.5 && k > .8 && (q.y > -2.5) !== (r.sub > 0) && D * (1.6 - k) < low) { low = D * (1.6 - k); best = P; } } } if (best) meet(best);
}
function fly(r, dt) {
  const K = r.i ? ['KeyD', 'KeyA', 'KeyW', 'KeyS'] : ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'], k = n => keys[K[n]] ? 1 : 0;
  let st = clamp(r.input + k(0) - k(1), -1, 1), up = clamp(r.lift + k(2) - k(3), -1, 1);
  if (Math.abs(st) + Math.abs(up) > .06 && phase !== 'title') { r.idle = 0; r.auto = 0; } else r.idle += dt; if (phase === 'title' || (r.idle > 15 && !r.stop)) [st, up] = tour(r); if (r.stop && r.idle > 180) halt(r, 0); if (r.ask > 0 && (r.ask -= dt) <= 0 && r.stop) gaze(r);
  if (phase === 'count') st = up = 0;
  const p = r.p, sx = -Math.sin(r.yaw), sz = -Math.cos(r.yaw); let help = 0, slow = 1, rise = 0;
  // 벽이 다가오면 낮은 쪽으로 살짝 돌려 준다
  const see = (a, d) => { const c = Math.cos(a), s = Math.sin(a), x = sx * c - sz * s, z = sz * c + sx * s; return ground(p.x + x * d, p.z + z * d); };
  const a1 = see(0, 26), a2 = see(0, 52), wall = Math.max(a1 - p.y + 5, (a2 - p.y + 5) * .6);
  if (wall > 0) { const L = Math.max(see(-.6, 30), see(-.95, 24)), R = Math.max(see(.6, 30), see(.95, 24)), j = clamp(wall / 14, 0, 1); if (Math.min(L, R) < p.y - 3) help = (L < R ? -1 : 1) * j * 1.5; else { rise = j; help = (L < R ? -1 : 1) * j * .7; } slow = 1 - j * .5; }
  if (r.stop) help = rise = 0;
  const far = Math.hypot(p.x, p.z); if (far > 1300) { const b = wrap(Math.atan2(p.x, p.z) - r.yaw); help += clamp(-b * 1.4, -1, 1) * ss(1300, 1370, far) * 1.6; }
  const calm = r.auto || phase === 'title' ? 1 : 0; r.steer = lerp(r.steer, st, 1 - Math.exp(-dt * (calm ? 6 : 4))); r.climb = lerp(r.climb, up, 1 - Math.exp(-dt * 4)); r.turn = lerp(r.turn || 0, r.steer * (calm ? .8 : .52) + help, 1 - Math.exp(-dt * 5)); r.yaw -= r.turn * dt;
  let tp = r.climb * (calm ? (r.climb > 0 ? .62 : .55) : r.climb > 0 ? .42 : .38); if (rise) tp = Math.max(tp, rise * .8); r.wood = lerp(r.wood || 0, W.canopyAt(p.x + sx * 24, p.z + sz * 24), 1 - Math.exp(-dt * 2.2)); const flo = Math.max(floorAt(p.x, p.z), floorAt(p.x + sx * 22, p.z + sz * 22) - 6) + 8 + r.wood; if (p.y < flo && r.wood > 1) tp = Math.max(tp, clamp((flo - p.y) / 14, 0, .5)); if (p.y < flo + 14 && tp < 0) tp *= clamp((p.y - flo) / 14, 0, 1); if (p.y > W.CEIL - 30 && tp > 0) tp *= clamp((W.CEIL - p.y) / 30, 0, 1);
  if (r.stop) { const y = p.y + r.climb * 11 * dt; if ((r.climb > 0 && y < W.CEIL - 2) || (r.climb < 0 && y > flo)) p.y = y; tp = clamp(r.climb * .3, -.3, .3) - .04; }
  r.pitch = lerp(r.pitch, tp, 1 - Math.exp(-dt * 2.6)); r.boost = Math.max(0, r.boost - dt);
  const v = phase === 'count' ? 10 : (27 - Math.sin(r.pitch) * 9 + (r.boost > 0 ? 17 : 0)) * slow * (r.sub ? .74 : 1) * (H.study.on ? .72 : 1) * (phase === 'title' ? .8 : 1); r.speed = lerp(r.speed, r.stop ? 0 : v, 1 - Math.exp(-dt * (r.stop ? 3 : 1.8)));
  r.vel.copy(fwd(r)).multiplyScalar(r.speed); p.addScaledVector(r.vel, dt);
  // 땅과 벽: 부딪히지 않고 미끄러진다
  for (let i = 0; i < 4; i++) { const g = floorAt(p.x, p.z) + 6; if (p.y >= g) break; const gx = (ground(p.x + 4, p.z) - ground(p.x - 4, p.z)) / 8, gz = (ground(p.x, p.z + 4) - ground(p.x, p.z - 4)) / 8, l = Math.hypot(gx, gz); if (l > 1.1 && g - p.y > 1.5) { p.x -= gx / l * .8; p.z -= gz / l * .8; } else { p.y = lerp(p.y, g, 1 - Math.exp(-dt * 9)); if (g - p.y > 5) p.y = g - 5; break; } }
  for (const o of W.ISLES) { const dx = p.x - o.x, dy = (p.y - o.y + o.r * .42) * 1.5, dz = p.z - o.z, d = Math.hypot(dx, dy, dz), R = o.r * 1.08; if (d < R) { p.addScaledVector(V3(dx, dy, dz), (R - d) / d * Math.min(1, dt * 8)); } }
  // 물낯에 어중간하게 걸치지 않도록 위나 아래로 밀어 준다
  { const e = p.y + 4.15; if (Math.abs(e) < 2.2 && floorAt(p.x, p.z) < -9) p.y += (Math.abs(r.pitch) > .06 ? Math.sign(r.pitch) : r.sub ? -1 : 1) * dt * 7; }
  p.y = clamp(p.y, W.DEEP, W.CEIL); { const s = p.y < -4.15 ? 1 : 0; if (s !== r.sub) { r.sub = s; if (phase !== 'title') sfx.splash(.8); burst(p.x + sx * 8, .5, p.z + sz * 8, 60, ['#e8f6f7', '#ffffff', '#bfeef2'], 9, 14, 5, r.vel.clone().multiplyScalar(.6)); if (s && phase === 'ride' && r.idle < 90 && !(clock - (been.sub ?? -999) < 90)) { if (!H.study.on) say(SPLASH[been.sub === undefined ? 0 : 1], 2); been.sub = clock; nameT = Math.min(nameT, -3); } } }
  if (r.sub && Math.random() < dt * 14) burst(p.x + sx * 6 + (Math.random() - .5) * 9, p.y - 1 + Math.random() * 4, p.z + sz * 6 + (Math.random() - .5) * 9, 1, ['#d8fbff'], .7, 2, 2.2, null, { rise: 1, a: .75, life: 2.6 });
  if (r.want) { r.want = 0; r.idle = 0; if (r.roar < .25 && phase === 'ride') { r.roar = 1; r.boost = 1.5; sfx.roar(); const P = shout(p, r); if (P) setTimeout(() => { const d = P.m.find(d => d.g.visible); if (d) hooks.cry(P, d, 1); }, 750); } } r.roar = Math.max(0, r.roar - dt * 1.3); r.quake = Math.max(0, (r.quake || 0) - dt * .4);
  const c = W.inCloud(p); if (c > .12 && r.cloud <= .12 && phase === 'ride') sfx.puff(); r.cloud = c;
  if (c > .1 && Math.random() < dt * 26) { const f = fwd(r); burst(p.x + f.x * 30 + (Math.random() - .5) * 26, p.y + f.y * 30 + (Math.random() - .3) * 16, p.z + f.z * 30 + (Math.random() - .5) * 26, 1, ['#ffffff'], 1, 1, 6, null, { dust: 1, a: .8, life: 1.5 }); }
  if (p.y < 13 && p.y > -1 && ground(p.x, p.z) < 0 && Math.random() < dt * 40) burst(p.x + (Math.random() - .5) * 5, .4, p.z, 3, ['#e8f6f7', '#ffffff'], 3, 6, 1.6, r.vel.clone().multiplyScalar(.5)); // 물 위를 스치면 물보라
  // 처음 가 보는 곳은 말로 알려 준다
  if (phase === 'ride') { const b = W.biome(p.x, p.z), z = r.sub ? 'sub' : p.y > 262 ? 'top' : c > .3 ? 'cloud' : b.dr < 45 && p.y < 88 ? 'can' : b.vol > .5 ? 'vol' : b.snow > .5 ? 'snow' : b.lag > .6 ? 'lag' : ''; r.zone = z; if (z && z !== 'sub' && !been[z] && r.idle < 90) { been[z] = 1; if (!H.study.on) say(ZONE[z], 2); } }
}
function update(dt, T) {
  U.uTime.value = T % 3600; nameT -= dt; clock += dt; if (nameT <= 0 && $('name').className) $('name').className = '';
  if (phase === 'count') { const n = 3 - Math.floor((now() - startAt) / 900); if (n !== lastN) { lastN = n; $('count').textContent = n > 0 ? n : n === 0 ? '출발!' : ''; $('count').classList.remove('pop'); void $('count').offsetWidth; $('count').classList.add('pop'); if (n >= 0) n ? sfx.cue() : (sfx.roar(), riders.forEach(r => r.roar = 1)); } if (n < 0) { phase = 'ride'; $('count').textContent = ''; } }
  for (const r of riders) if (r.on) fly(r, dt);
  const a = riders.find(r => r.on); if (phase === 'ride') { const m = { can: 2, vol: 3, top: 1, cloud: 1, sub: 4 }[a.zone] ?? 0; if (m !== lookM) { lookM = m; setMusic(true, m); } wind(a.sub ? .02 : .03 + a.speed * .0022 + a.cloud * .05); } muffle(riders.every(r => !r.on || r.sub));
  herd(dt, T, riders); greet(dt); if (phase === 'ride') H.step(dt, T, riders);
  smoke.forEach((p, i) => { const u = (i / smoke.length + T * .012) % 1, g = 1 - ss(0, .22, u); p.position.set(W.VOLC[0] + u * u * 230 + Math.sin(i * 2.4) * 16 * u, crater + 12 + u * 260, W.VOLC[1] + Math.cos(i * 1.7) * 14); p.scale.setScalar(52 + u * 190); p.material.color.setRGB(.3 + g * 1.5, .27 + g * .4, .28 + g * .08); p.material.opacity = Math.min(1, u * 9) * (1 - u) * .8; });
  if (a && Math.random() < dt * 20) for (const [x, z] of W.MISTS) if (Math.hypot(x - a.p.x, z - a.p.z) < 320) burst(x + (Math.random() - .5) * 16, 1, z + (Math.random() - .5) * 10, 1, ['#f2fafa'], 5, 5, 7, null, { dust: 1, a: .7, life: 2 });
  if (a && Math.hypot(W.VOLC[0] - a.p.x, W.VOLC[1] - a.p.z) < 480 && Math.random() < dt * 16) burst(W.VOLC[0], crater + 6, W.VOLC[1], 3, ['#ffb04a', '#ff7a1f'], 13, 40, 7, null, { glow: 5, life: 2.6 });
  fxStep(dt); tick();
  const eyes = riders.filter(r => r.on).map(r => ({ x: r.p.x, y: r.p.y, z: r.p.z, fx: -Math.sin(r.yaw), fz: -Math.cos(r.yaw) })); for (const r of riders) if (r.on && r.rear > 0) eyes.push({ x: r.p.x, y: r.p.y, z: r.p.z, fx: Math.sin(r.yaw), fz: Math.cos(r.yaw) }); { const full = refresh <= 0; refresh = 1; W.refill(eyes, full); W.lod(eyes, full); }
}
let lookM = 0, crater = 150;

// ---------- 그리기
const MIX = {}, WHITE = new THREE.Color(.93, .96, 1), HIGH = new THREE.Color('#12469c');
function lookAt(r) { // 자리마다 하늘빛이 조금씩 달라진다
  const b = W.biome(r.p.x, r.p.z), lo = 1 - ss(190, 270, r.p.y), w = [0, b.can * .55 * lo, b.lag * .6 * lo, b.vol * .6 * lo, b.flow * .5 * lo]; w[0] = Math.max(0, 1 - w[1] - w[2] - w[3] - w[4]);
  for (const k in LOOK[0]) if (typeof LOOK[0][k] === 'number') MIX[k] = LOOK.reduce((a, l, i) => a + l[k] * w[i], 0); else { const c = MIX[k] ||= new THREE.Color(); c.setRGB(0, 0, 0); LOOK.forEach((l, i) => { c.r += l[k].r * w[i]; c.g += l[k].g * w[i]; c.b += l[k].b * w[i]; }); }
  const h = ss(200, 380, r.p.y); MIX.top.lerp(HIGH, h * .5); MIX.cov = lerp(.3, .12, h); return MIX;
}
// 물속 빛깔과 빛줄기
const SEA = { ...LOOK[2], top: new THREE.Color(.16, .82, .92), hor: new THREE.Color(.033, .431, .544), sun: new THREE.Color(1, 1.05, .9), si: 2.6, gnd: new THREE.Color(.34, .5, .42), env: .9, cov: 0, fogC: new THREE.Color(.035, .46, .58) };
const rays = new THREE.Group(); { const g = new THREE.PlaneGeometry(1, 1).translate(0, -.5, 0), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { uTime: U.uTime }, vertexShader: 'varying vec2 u;varying float s,d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);s=modelMatrix[3].x*.13+modelMatrix[3].z*.17;w.x-=position.y*-16.;vec4 m=viewMatrix*w;d=-m.z;gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;varying float s,d;uniform float uTime;void main(){float a=pow(max(0.,1.-abs(u.x*2.-1.)),1.7)*pow(clamp(u.y,0.,1.),1.3)*(.55+.45*sin(uTime*.7+s*9.))*smoothstep(3.,22.,d)*exp(-d*.011);if(!(a>0.))discard;gl_FragColor=vec4(vec3(.6,1.,.9)*a*.2,1.);}' }); for (let i = 0; i < 26; i++) { const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = 6; rays.add(q); } rays.visible = false; scene.add(rays); }
function shafts(cam) { const S = 34, X = Math.round(cam.position.x / S), Z = Math.round(cam.position.z / S); let k = 0; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const q = rays.children[k++], a = X + i, b = Z + j, h = Math.sin(a * 127.1 + b * 311.7) * 43758.5, u = h - Math.floor(h); q.position.set(a * S + u * 26, -.2, b * S + (u * 7 % 1) * 26); q.scale.set(5 + u * 9, 48, 1); q.rotation.y = Math.atan2(cam.position.x - q.position.x, cam.position.z - q.position.z); } rays.updateMatrixWorld(true); }
let drawT = 0;
function draw(dt, T) { drawT = T; const two = riders.filter(r => r.on).length > 1; grade.uniforms.two.value = two ? 1 : 0; bloom.strength = .26; comp.render(dt); tags(riders, phase === 'ride' && !H.study.on, dt); }
const E = new THREE.Euler(0, 0, 0, 'YXZ'), TG = V3(0, 0, 0);
// 쫓길 때만 뜨는 뒷거울
const back = new THREE.PerspectiveCamera(46, 1.6, .5, 1500);
function mirror(r, n, two, target, W2, H2) {
  const P = r.prey, d = P && P.m[0], f = fwd(r), q = d && d.g.position, hind = P && P.hunt && P.hunt.t > 1.6 && (q.x - r.p.x) * f.x + (q.z - r.p.z) * f.z < 8 && !r.sub && r.cloud < .3; r.rear = hind ? 1 : 0; const el = $('rear' + r.i); el.className = hind ? 'rear on' : 'rear'; if (!hind) return;
  const b = el.getBoundingClientRect(), k = W2 / innerWidth, e = b.width * .035, x = (b.left + e) * k, w = (b.width - 2 * e) * k, h = (b.height - 2 * e) * k, y = H2 - (b.bottom - e) * k; target.scissorTest = true; target.viewport.set(x, y, w, h); target.scissor.copy(target.viewport);
  r.rig.visible = false; const T = V3(q.x, q.y + d.len * .3, q.z); const D = T.distanceTo(r.p), v = V3(r.p.x - T.x, 0, r.p.z - T.z).normalize(); back.position.copy(T).addScaledVector(v, Math.min(D, 19 + Math.max(0, D - 24) * .1)); back.position.y = Math.max(ground(back.position.x, back.position.z) + 5, T.y + 1.5); back.aspect = w / h; back.fov = 34; back.lookAt(T); back.updateProjectionMatrix(); back.updateMatrixWorld(); sky.position.copy(back.position); renderer.shadowMap.needsUpdate = false; renderer.setRenderTarget(target); renderer.render(scene, back); r.rig.visible = true;
}
function drawViews(target) {
  const T = drawT, on = riders.filter(r => r.on), W2 = target.width, H2 = target.height, two = on.length > 1;
  for (const r of riders) { r.rig.visible = r.on; if (!r.on) continue; const bob = Math.sin(T * 3.2) * .22; r.rig.position.copy(r.p); r.rig.position.y += bob; r.rig.quaternion.setFromEuler(E.set(r.pitch, r.yaw, -r.steer * .5 - (r.turn || 0) * .1)); r.mount.userData.anim(T, r.steer, r.roar, 0); r.rig.updateMatrixWorld(true); }
  on.forEach((r, n) => {
    const cam = r.cam, sub = r.p.y < -4.15, L = sub ? SEA : lookAt(r), c = r.cloud * r.cloud * (3 - 2 * r.cloud); setSky(L, 0); skyMat.uniforms.white.value = c * .93; U.uSkyT.value.copy(L.top); U.uSkyH.value.copy(L.hor); U.uSunC.value.copy(L.sun);
    W.under(sub); H.view(r); rays.visible = sub; if (sub) skyMat.uniforms.white.value = 0;
    hemi.color.copy(L.hor); hemi.groundColor.copy(L.gnd); hemi.intensity = sub ? 2.5 : 1.15; sun.color.copy(L.sun); sun.intensity = L.si; scene.environment = ENV[0]; scene.environmentIntensity = L.env;
    scene.fog.color.copy(L.hor).lerp(L.top, .12).lerp(WHITE, c); scene.fog.near = lerp(500, 2, c); scene.fog.far = lerp(2700, 75, Math.pow(c, .35)); if (sub) { scene.fog.color.copy(SEA.fogC); scene.fog.near = -1; scene.fog.far = 1; }
    cam.aspect = (two ? W2 / 2 : W2) / H2; cam.fov = cam.aspect < 1.1 ? 80 : 68 + (r.boost > 0 ? 5 : 0); cam.updateProjectionMatrix();
    cam.position.set(0, 4.15, .45).applyQuaternion(r.rig.quaternion).add(r.rig.position); cam.quaternion.setFromEuler(E.set(r.pitch * .92 - .15 + r.roar * .03 + (r.quake || 0) * .009 * Math.sin(T * 47 + r.i), r.yaw - r.steer * .05, -r.steer * .3 + (r.quake || 0) * .007 * Math.sin(T * 39))); cam.updateMatrixWorld();
    if (sub) shafts(cam); sky.position.copy(cam.position); U.uSunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
    // 높이 날수록 그림자 범위를 넓힌다
    const g = floorAt(r.p.x, r.p.z), h = Math.round(clamp(48 + (r.p.y - g) * 1.05, 55, 240) / 16) * 16, q = h * 2 / 2048 * 8, sc = sun.shadow.camera; TG.set(r.p.x - Math.sin(r.yaw) * h * .72, 0, r.p.z - Math.cos(r.yaw) * h * .72); TG.y = lerp(floorAt(TG.x, TG.z), r.p.y, .25); TG.set(Math.round(TG.x / q) * q, Math.round(TG.y / q) * q, Math.round(TG.z / q) * q);
    sc.left = sc.bottom = -h; sc.right = sc.top = h; sc.updateProjectionMatrix(); sun.shadow.normalBias = h * .0016; sun.target.position.copy(TG); sun.position.copy(TG).addScaledVector(LIGHT, 520); sun.target.updateMatrixWorld();
    if (two || frames % 6 === 0) W.sortClouds(cam.position);
    renderer.shadowMap.needsUpdate = true; target.scissorTest = two; target.viewport.set(two ? n * W2 / 2 : 0, 0, two ? W2 / 2 : W2, H2); target.scissor.copy(target.viewport);
    renderer.setRenderTarget(target); renderer.autoClear = true; renderer.render(scene, cam); mirror(r, n, two, target, W2, H2);
  });
  target.scissorTest = false; target.viewport.set(0, 0, W2, H2);
}
let last = 0, flow = 1 / 60;
// 화면이 60번을 못 채우면 해상도를 조금씩 낮춰 고르게 맞춘다. 낮춰도 나아지지 않으면(TV가 느린 경우) 되돌린다
const TU = { n: 0, sum: 0, prev: 0, from: ratio, miss: 0, done: 0 }, LOW = () => Math.max(.5, Math.sqrt(.82e6 / (innerWidth * innerHeight)));
try { const q = +localStorage.dinoRatio; if (q > .4 && q < ratio) { ratio = q; resize(); } } catch {}
function tune(raw) {
  if (raw > .12) { TU.n = TU.sum = 0; return; } TU.n++; TU.sum += raw; if (TU.n < 100) return; const avg = TU.sum / TU.n; TU.n = TU.sum = 0; if (TU.done) { if (avg > TU.ok * 1.25 && ++TU.bad > 2) { TU.done = 0; TU.prev = 0; TU.miss = 0; } else if (avg <= TU.ok * 1.25) TU.bad = 0; return; }
  const end = () => { TU.done = 1; TU.ok = Math.max(avg, .0167); TU.bad = 0; try { localStorage.dinoRatio = ratio; } catch {} };
  if (avg < .0176) { TU.good = (TU.good || 0) + 1; if (TU.good > 3) end(); return; } TU.good = 0; if (!TU.prev) TU.from = ratio;
  if (TU.prev && avg > TU.prev * .97) { if (++TU.miss >= 2) { ratio = TU.from; resize(); end(); return; } } else TU.miss = 0;
  TU.prev = avg; if (ratio <= LOW()) { end(); return; } ratio = Math.max(LOW(), ratio * .88); resize();
}
function loop(t) {
  requestAnimationFrame(loop); const raw = (t - last) / 1000; last = t; if (Q.has('hold')) return; const dt = flow = raw > .2 ? Math.min(.05, raw) : clamp(lerp(flow, clamp(raw, .004, .05), .18), .004, .05);
  update(dt, t / 1000); if (!Q.has('skip') || frames % 90 === 0) draw(dt, t / 1000); frames++;
  if (!document.hidden && ready) tune(raw);
}
// 처음 보는 것마다 멈칫하지 않도록, 시작 전에 모든 공룡과 여러 곳을 한 번씩 그려 둔다
function warmUp() {
  const J = [], r = riders[0], small = f => { const W0 = ratio; ratio = .3; resize(); try { f(); } finally { ratio = W0; resize(); } }, at = (x, y, z, w = 0, p = 0) => { r.p.set(x, y, z); r.yaw = w; r.pitch = p; r.sub = y < -4.15 ? 1 : 0; r.cloud = 0; const e = [{ x, y, z, fx: -Math.sin(w), fz: -Math.cos(w) }]; W.refill(e, true); W.lod(e, true); draw(.016, 10); };
  for (const f of [0, 1]) for (let i = 0; i < NAMES.length; i += 5) J.push(() => small(() => { const L = NAMES.slice(i, i + 5).map(n => dinos.find(d => d.name === n)).filter(Boolean); r.p.set(0, 60, 300); L.forEach((d, k) => { d.g.position.set(k * 9 - 18, 50, 270); d.g.visible = true; if (d.g.userData.lod) d.g.userData.lod(!!f); }); draw(.016, 10); L.forEach(d => { d.g.visible = false; if (d.g.userData.lod) d.g.userData.lod(false); }); }));
  for (const [x, y, z, w] of [[0, 48, 300, 0], [60, 30, 230, 2], [-600, -14, 460, .4], [0, -14, 1190, 1.4], [0, 300, 300, 0], [W.VOLC[0], 160, W.VOLC[1] + 300, 0], [-300, 60, -300, 1], [600, 70, 500, 4]]) J.push(() => small(() => at(x, y, z, w)));
  J.push(() => small(() => { burst(0, 50, 280, 9, ['#fff'], 1, 1, 1, null, { dust: 1 }); H.warm(r); at(0, 48, 300); H.warm(null); r.sub = 0; })); for (let i = 0; i < NAMES.length; i += 4) J.push(() => NAMES.slice(i, i + 4).forEach(n => INFO[n] && portrait(n))); return J;
}
const wake = async () => { try { await navigator.wakeLock.request('screen'); } catch {} }; document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake()); wake();
if (Q.has('debug') || Q.has('hold')) window.G = { get ready() { return ready; }, riders, phones, dinos, packs, met, H, enter, kingRoar, get kingT() { return kingT; }, get bow() { return bow; }, get phase() { return phase; }, set phase(v) { phase = v; }, get frames() { return frames; }, get ratio() { return ratio; }, code, start, title, live, connect, W, step(n, dt = .033, dr = true) { for (let i = 0; i < n; i++) { G.T = (G.T || 10) + dt; update(dt, G.T); } if (dr) { refresh = 0; update(0, G.T); draw(dt, G.T); } }, stepReal(dt) { G.T = (G.T || 10) + dt; update(dt, G.T); }, drawReal(dt) { draw(dt, G.T); frames++; }, show, tagTick: d => tags(riders, true, d), info: () => renderer.info.render };
document.fonts && document.fonts.load('40px Jua', '가').catch(() => {});
(async () => { // 섬과 공룡을 하나씩 빚는 동안 진행 막대를 보여 준다
  growAll();
  const jobs = [...Array.from({ length: W.rows }, (_, i) => () => W.bakeRows(i)), ...Array.from({ length: W.CN }, (_, i) => () => W.bakeChunks(i)), ...W.warm, () => claim(), () => W.bakePlants(FEED), () => W.makePools(), () => scene.add(W.terrain, W.makeClouds()), () => scene.add(W.makeExtras()), () => { crater = ground(...W.VOLC); }, ...NAMES.map(n => () => grown(n)), () => settle(scene), () => H.setup(scene, burst, quake, i => { const p = live().find(p => p.slot === i); if (p) p.rtc.send({ k: 'buzz' }); }), ...riders.map(r => () => { r.mount = makeMount('fly', COLORS[r.i]); r.rig.add(r.mount); scene.add(r.rig); }), ...warmUp()];
  for (let i = 0; i < jobs.length; i++) { const t0 = performance.now(); await jobs[i](); if (Q.has("prof")) (window.PROF ||= []).push([String(jobs[i]).slice(6, 30), Math.round(performance.now() - t0)]); $('load').firstElementChild.style.transform = `scaleX(${(i + 1) / jobs.length})`; if (i % 3 === 0) await new Promise(r => setTimeout(r)); }
  title(); $('load').remove(); ready = true; requestAnimationFrame(loop);
})();
