import VOICE from './voice.json';
// 음악과 효과음은 여기서 합성하고, 공룡 울음은 snd 폴더의 녹음을 쓴다
let ac, out, wet, music, windG, noiseBuf, koVoice, nextBeat = 0, beat = 0, playing = false, mood = 0;
export function unlock() {
  if (ac) { ac.resume(); return; }
  ac = new (window.AudioContext || window.webkitAudioContext)();
  out = ac.createDynamicsCompressor(); wet = ac.createBiquadFilter(); wet.type = 'lowpass'; wet.frequency.value = 20000; wet.Q.value = .4; out.connect(wet).connect(ac.destination); voices(); fetchVoices();
  music = ac.createGain(); music.gain.value = .5; music.connect(out);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const w = noise(true), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .5;
  windG = ac.createGain(); windG.gain.value = 0; w.connect(f).connect(windG).connect(out); w.start();
  const pick = () => koVoice = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith('ko')).sort((a, b) => /yuna|유나|google/i.test(b.name) - /yuna|유나|google/i.test(a.name))[0];
  if (window.speechSynthesis) { pick(); speechSynthesis.onvoiceschanged = pick; }
}
const noise = loop => { const n = ac.createBufferSource(); n.buffer = noiseBuf; n.loop = !!loop; return n; };
function env(g, t, a, peak, d) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
function tone(type, f0, f1, t, a, peak, d, dest = out) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, peak, d); o.connect(g).connect(dest); o.start(t); o.stop(t + a + d + .05); }
function hiss(t, type, f0, f1, peak, a, d, q = 1, dest = out) { const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, peak, d); n.connect(f).connect(g).connect(dest); n.start(t, Math.random()); n.stop(t + a + d + .05); }
let combo = 0, lastEgg = 0;
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
export const sfx = {
  egg() { if (!ac) return; const t = ac.currentTime; combo = t - lastEgg < 1.4 ? Math.min(combo + 1, 10) : 0; lastEgg = t; const f = 523 * 2 ** (PENTA[combo] / 12); tone('triangle', f, f, t, .005, .3, .28); tone('sine', f * 2, f * 2, t + .05, .005, .16, .3); },
  step(v = 1) { if (!ac) return; const t = ac.currentTime; tone('sine', 95, 42, t, .004, .34 * v, .13); hiss(t, 'lowpass', 500, 150, .09 * v, .003, .07); },
  splash(v = 1) { if (!ac) return; const t = ac.currentTime; hiss(t, 'bandpass', 2400, 500, .4 * v, .01, .4, .7); },
  rustle() { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < 4; i++) hiss(t + i * .05, 'highpass', 2500, 3800, .16, .005, .07); },
  puff() { if (!ac) return; hiss(ac.currentTime, 'lowpass', 1400, 200, .3, .03, .4); },
  thud(v = 1) { if (!ac || v < .03) return; const t = ac.currentTime; tone('sine', 80, 26, t, .005, .8 * v, .4); hiss(t, 'lowpass', 400, 80, .5 * v, .005, .35); },
  roar(big = 0) { if (!ac) return; if (!big && VO.me) { cry('me', 1); return; } const t = ac.currentTime, f = big ? 1 : 2.1, L = big ? 1.5 : .7, lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(500 * f, t); lp.frequency.linearRampToValueAtTime(1500 * f, t + L * .35); lp.frequency.linearRampToValueAtTime(300 * f, t + L); lp.Q.value = 3; env(g, t, .08, big ? .55 : .4, L); lp.connect(g).connect(out);
    for (const k of [1, 1.01, 1.5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(75 * f * k, t); o.frequency.linearRampToValueAtTime(135 * f * k, t + L * .3); o.frequency.exponentialRampToValueAtTime(48 * f * k, t + L); const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 27; lg.gain.value = 14 * f; l.connect(lg).connect(o.frequency); o.connect(lp); o.start(t); l.start(t); o.stop(t + L + .2); l.stop(t + L + .2); }
    const n = noise(true), ng = ac.createGain(); ng.gain.value = .5; n.connect(ng).connect(lp); n.start(t); n.stop(t + L + .2); },
  cue() { if (!ac) return; const t = ac.currentTime; tone('triangle', 660, 660, t, .005, .25, .12); tone('triangle', 880, 880, t + .12, .005, .25, .2); },
  join() { if (!ac) return; const t = ac.currentTime; [0, 4, 7, 12].forEach((n, i) => { const f = 440 * 2 ** (n / 12); tone('triangle', f, f, t + i * .08, .005, .25, .25); }); },
  fanfare() { if (!ac) return; const t = ac.currentTime; [[0, 0], [.18, 0], [.36, 0], [.54, 7], [.9, 4], [1.15, 7], [1.4, 12]].forEach(([d, n]) => { for (const k of [0, 4, 7]) { const f = 392 * 2 ** ((n + k) / 12); tone('triangle', f, f, t + d, .01, .14, d > 1.3 ? 1.6 : .3); } }); },
};
let pri = 0;
// p: 1 수 세기, 2 공룡 소개, 3 질문과 대답. 높은 쪽이 낮은 쪽을 끊는다.
let line = null; const VC = {}, FILE = VOICE;
const ver = () => document.querySelector('script[src*="tv.js"]').src.split('?')[1] || '';
const clip = t => VC[t] ||= fetch(`voice/${FILE[t]}.mp3?${ver()}`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ac.decodeAudioData(b)).then(b => VC[t] = b).catch(() => { delete VC[t]; });
async function fetchVoices() { const T = Object.keys(FILE); for (let i = 0; i < T.length; i += 6) await Promise.all(T.slice(i, i + 6).map(clip)); }
function hush1() { if (line) { for (const s of line.L) { s.onended = null; try { s.stop(); } catch {} } line = null; } if (window.speechSynthesis) speechSynthesis.cancel(); }
// text 는 문장 하나, 또는 이어 읽을 조각들
let waitN = 0;
export function say(text, p = 1, late = 0) {
  if (!ac) return true; const T = Array.isArray(text) ? text : [text];
  // 녹음이 아직 안 왔으면 잠깐 기다렸다가 같은 목소리로 읽는다
  if (!late) { waitN++; if (T.every(t => FILE[t]) && !T.every(t => VC[t] instanceof AudioBuffer)) { const n = waitN; Promise.race([Promise.all(T.map(clip)), new Promise(r => setTimeout(r, 2500))]).then(() => { if (n === waitN) say(T, p, 1); }); return true; } }
  const busy = line || (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending));
  if (busy) { if (p < pri) return false; hush1(); } const done = () => { if (pri === p) pri = 0; music.gain.setTargetAtTime(.5, ac.currentTime, .3); }; pri = p;
  if (T.every(t => VC[t] instanceof AudioBuffer)) {
    let t = ac.currentTime + .03; const me = line = { L: [] }; T.forEach((q, i) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = VC[q]; g.gain.value = 1.15; s.connect(g).connect(ac.destination); s.start(t); t += s.buffer.duration + .1; me.L.push(s); if (i === T.length - 1) s.onended = () => { if (line === me) { line = null; done(); } }; });
    music.gain.setTargetAtTime(.2, ac.currentTime, .08); return true;
  }
  if (!window.speechSynthesis) { pri = 0; return true; } const u = new SpeechSynthesisUtterance(T.join(' ')); if (koVoice) u.voice = koVoice; u.lang = 'ko-KR'; u.rate = p === 1 ? 1.15 : .92; u.pitch = 1.15;
  music.gain.setTargetAtTime(.22, ac.currentTime, .08); u.onend = done; speechSynthesis.speak(u); say.last = u; return true;
}
export function setMusic(on, m = 0) { playing = on; mood = m; if (ac && on && nextBeat < ac.currentTime) nextBeat = ac.currentTime + .1; if (windG) windG.gain.setTargetAtTime(on ? .05 : 0, ac.currentTime, .6); }
// 8마디 모험 행진곡
const CH = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12], [0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]];
const MEL = [12, -1, 16, 19, -1, 16, 12, -1, 14, -1, 11, 14, 19, -1, -1, -1, 16, -1, 12, 16, 21, -1, 19, -1, 17, 16, 14, 12, 14, -1, -1, -1, 12, -1, 16, 19, 24, -1, 19, 16, 17, -1, 21, -1, 19, 17, 16, 14, 11, -1, 14, -1, 19, -1, 17, 14, 12, -1, 7, -1, 12, -1, -1, -1];
export function tick() {
  if (!ac || !playing) return;
  const st = 60 / 126 / 2, root = [0, 2, 0, -3, 0][mood], minor = mood === 3;
  while (nextBeat < ac.currentTime + .15) {
    const b = beat % 64, c = CH[b >> 3], t = nextBeat, f = n => 261.6 * 2 ** ((n + root - (minor && [4, 9, 11, 16, 21, 23].includes(((n % 24) + 24) % 24) ? 1 : 0)) / 12);
    if (b % 4 === 0) { tone('sine', 120, 45, t, .004, .4, .16, music); const n = c[0] - 24; tone('triangle', f(n), f(n), t, .01, .32, .3, music); }
    if (b % 4 === 2) hiss(t, 'highpass', 5000, 7000, .07, .003, .06, 1, music);
    if (b % 2) { const n = c[(b >> 1) % 3]; tone('sine', f(n), f(n), t, .004, .1, .16, music); }
    const m = MEL[b]; if (m >= 0 && Math.floor(beat / 64) % 3 !== 2) { tone('triangle', f(m), f(m), t, .008, .15, .32, music); tone('sine', f(m) * 3, f(m) * 3, t, .003, .03, .09, music); }
    beat++; nextBeat += st;
  }
}
export const wind = v => { if (windG) windG.gain.setTargetAtTime(v, ac.currentTime, .3); };

// ---------- 공룡 울음: 진짜 동물 녹음을 늦추고 겹쳐 만든 소리
const VO = {}, SETS = { king: 3, rex: 3, trike: 3, long: 3, horn: 3, raptor: 3, chirp: 3, ptero: 3, sea: 3, mosa: 2, me: 2 }; let lastCry = 0, hush = 0;
async function voices() { const v = (document.querySelector('script[src*="tv.js"]').src.split('?')[1] || ''); for (const k in SETS) for (let i = 1; i <= SETS[k]; i++) fetch(`snd/${k}${i}.mp3${v ? '?' + v : ''}`).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ac.decodeAudioData(b)).then(b => (VO[k] ||= []).push(b)).catch(() => {}); }
export function cry(k, v = 1, rate = 1) {
  if (!ac || v < .03) return false; const t = ac.currentTime; if (!VO[k]) { if (k === 'rex') sfx.roar(1); return false; } if ((t < hush || t - lastCry < .6) && v < .9) return true; lastCry = t;
  const s = ac.createBufferSource(), g = ac.createGain(), L = VO[k]; s.buffer = L[Math.floor(Math.random() * L.length)]; s.playbackRate.value = rate * (.94 + Math.random() * .12); g.gain.value = v; s.connect(g).connect(out); s.start(); music.gain.setTargetAtTime(.3, t, .05); music.gain.setTargetAtTime(.5, t + s.buffer.duration, .4); return true;
}
// 티라노가 울면 음악과 다른 공룡이 숨을 죽인다
export const talking = () => !!line || (!!window.speechSynthesis && speechSynthesis.speaking);
export function king(v = 1, rate = 1) {
  if (!ac || !VO.king) return false; const t = ac.currentTime, s = ac.createBufferSource(), g = ac.createGain(), L = VO.king; king.n = ((king.n ?? -1) + 1) % L.length; s.buffer = L[king.n]; s.playbackRate.value = rate; g.gain.value = v; s.connect(g).connect(out); s.start(); const d = s.buffer.duration / rate; hush = t + d * .75;
  music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(.05, t, .12); music.gain.setTargetAtTime(.5, t + d * .8, .9); return true;
}
let soft = 0; export function muffle(v) { if (!ac || v === soft) return; soft = v; wet.frequency.setTargetAtTime(v ? 1100 : 20000, ac.currentTime, .15); }
