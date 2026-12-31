import * as THREE from 'three';
export const U = { uBend: { value: new THREE.Vector2(0, 0) }, uCamZ: { value: 0 }, uTime: { value: 0 }, uN: { value: null }, uSunV: { value: new THREE.Vector3(0, 0, -1) }, uSunC: { value: new THREE.Color() }, uSkyT: { value: new THREE.Color() }, uSkyH: { value: new THREE.Color() } };
import { lerp, clamp, ss, hash, noise, fbm, col, tint } from './math.js';
export { lerp, clamp, ss, hash, noise, fbm, col, tint };

// ---------- 이어 붙는 잡음 그림 한 장(R 구름결, G 비늘·자갈, B 잔결, A 칸별 값)을 모든 재질이 함께 쓴다
{
  const S = 512, d = new Uint8Array(S * S * 4), g = [], N = 28;
  const lat = (n, sd) => { const a = Array.from({ length: n * n }, (_, i) => hash(i * 1.37 + sd, sd * 3.1)); return (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y), q = (i, j) => a[((j % n + n) % n) * n + (i % n + n) % n]; return lerp(lerp(q(X, Y), q(X + 1, Y), u), lerp(q(X, Y + 1), q(X + 1, Y + 1), u), v); }; };
  const L = [4, 8, 16, 32, 64, 128, 256].map((n, i) => [n, lat(n, i + 1)]);
  for (let i = 0; i < N * N; i++) g.push([hash(i, 1), hash(i, 2), hash(i, 3)]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S; let f = 0, a = .5; for (let k = 0; k < 6; k++) { f += L[k][1](u * L[k][0], v * L[k][0]) * a; a *= .52; }
    let d1 = 9, d2 = 9, id = 0; const cx = u * N, cy = v * N, X = Math.floor(cx), Y = Math.floor(cy);
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const c = g[((Y + j + N) % N) * N + (X + i + N) % N], q = Math.hypot(X + i + .15 + c[0] * .7 - cx, Y + j + .15 + c[1] * .7 - cy); if (q < d1) { d2 = d1; d1 = q; id = c[2]; } else if (q < d2) d2 = q; }
    const o = (y * S + x) * 4; d[o] = clamp(f * 1.02, 0, 1) * 255; d[o + 1] = Math.pow(clamp((d2 - d1) * 1.5, 0, 1), .6) * 255; d[o + 2] = (L[5][1](u * 128, v * 128) * .5 + L[6][1](u * 256, v * 256) * .5) * 255; d[o + 3] = id * 255;
  }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.uN.value = t;
}
const BEND = `
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`;
export const FOG = `
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00042);
    if (fogNear < 0.) ff = 1. - exp(-pow(vFogDepth * .0075, 1.5));
    float sg = fogNear < 0. ? 0. : pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`;
const TYPES = {
  SKIN: `vec4 a = tri(vP * uSc), b = tri(vP * uSc * 2.9), c = tri(vP * uSc * .42); gW = c.r; gS = vSk.x; gT = smoothstep(.72, 1., c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z) * .022 / uSc; { float gs = length(vec2(dFdx(vSk.x), dFdy(vSk.x))) / max(1e-6, length(vec2(length(dFdx(vP)), length(dFdy(vP))))); gF = vSk.z * (1. - smoothstep(1.3, 2.4, gs)); }
    float mw = fwidth(vMk.w) * .6 + .035, mk = vMk.w < -5. ? 0. : smoothstep(-mw, mw, vMk.w + (c.r - .5) * .42 + (a.r - .5) * .2); diffuseColor.rgb = mix(diffuseColor.rgb, vMk.rgb, mk * .95);
    float far = smoothstep(26., 70., vViewPosition.z), sz = smoothstep(.38, .62, c.r + (.5 - vSk.z) * .22), cr = smoothstep(.0, .5, mix(b.g, a.g, sz)), tb = smoothstep(.78, .93, c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z), fo = folds(gS), sc = scute(gS) * vSk.y;
    diffuseColor.rgb *= mix(mix(.74, 1.06, cr) * (.88 + a.a * .22), 1., far * .6) * (.8 + c.r * .42) * (1. - fo * .36) * (1. - sc * .4); diffuseColor.rgb = mix(diffuseColor.rgb, vMk.w < -5. ? vMk.rgb * 1.25 : diffuseColor.rgb * 1.22 + .012, tb * (vMk.w < -5. ? .75 * smoothstep(.79, .82, c.a) : .5));
    diffuseColor.rgb *= vec3(1.05, 1., .93) + (b.r - .5) * vec3(.16, .1, .02);
    diffuseColor.rgb *= mix(.66, 1., smoothstep(.04, .4, abs(dot(normalize(vNormal), normalize(vViewPosition))))) * 1.2; diffuseColor.rgb = max(vec3(0.), mix(vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))), diffuseColor.rgb, 1.14));
    rgh = mix(.9, .62, cr * (1. - fo)) + (b.b - .5) * .16;`,
  HORN: `vec4 a = tri(vP * vec3(1.2, .35, 1.2)), b = tri(vP * 2.7); diffuseColor.rgb *= .62 + a.r * .75; H = a.r * .6 + b.b * .2; bumpK = .03; rgh = .5;`,
  ROCK: `vec4 a = tri(vP * .055), b = tri(vP * .23), c = tri(vP * .9); float r = a.r * .5 + b.r * .35 + c.r * .15;
    diffuseColor.rgb *= .42 + r * 1.1 + (b.g - .5) * .12; H = a.r * 2.4 + b.r * .9 + b.g * .35 + c.r * .2; bumpK = .5; rgh = .92;
    diffuseColor.rgb = mix(diffuseColor.rgb, uMoss * (.5 + c.r), smoothstep(.55, .85, vNo.y + (b.r - .5) * .7) * uMossK);`,
  BARK: `vec4 a = tri(vP * vec3(.55, .1, .55)), b = tri(vP * vec3(1.6, .4, 1.6)); diffuseColor.rgb *= .38 + a.r * .85 + b.g * .25; H = a.r * 1.1 + b.g * .4; bumpK = .13; rgh = .95;`,
  CLOTH: `vec4 a = tri(vP * 5.), b = tri(vP * 1.1); diffuseColor.rgb *= .74 + a.b * .3 + b.r * .22; H = a.b * .16 + b.r * .8; bumpK = .045; rgh = .82;`,
  EGG: `vec4 a = tri(vP * .55 + vSd), b = tri(vP * 1.7); float sp = smoothstep(.6, .68, a.r + (b.r - .5) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .96, .86), sp * .8); diffuseColor.rgb *= .92 + b.b * .14; H = b.b * .12 - sp * .1; bumpK = .03; rgh = .28 + sp * .2;`,
  CARD: `rgh = .78;`, FISH: `vec4 a = tri(vP * 1.7); diffuseColor.rgb *= .85 + a.g * .3; totalEmissiveRadiance += diffuseColor.rgb * .16; rgh = .35; H = 0.;`,
  GROUND: `vec4 a = tri(vP * .045), b = tri(vP * .21), c = tri(vP * .8); float big = texture2D(uN, vP.xz * .0046).r;
    float path = smoothstep(.3, .62, vMix.x + (b.r - .5) * .5); float rk = smoothstep(.3, .62, clamp(vMix.y + (b.r - .5) * .7, 0., 1.));
    vec3 gr = diffuseColor.rgb * (.42 + a.r * .5 + b.r * .42 + big * .35) * (.82 + c.b * .36);
    float yy = vP.y * .23 + (a.r - .5) * 2.2 + (b.r - .5) * .4; float st = fract(yy); float bi = floor(yy);
    vec3 rc = vRock * (.5 + a.r * .5 + b.r * .42 + c.r * .16);
    vec3 sc = mix(vRock * vec3(1.18, 1.06, .88), vRock * vec3(.74, .56, .48), fract(sin(bi * 7.3) * 91.7)); rc = mix(rc, sc * (.55 + b.r * .7) * (.7 + .3 * smoothstep(.0, .16, st)), vMix.z);
    vec3 pc = vec3(.56, .42, .25) * (.66 + b.r * .4 + c.r * .26);
    diffuseColor.rgb = mix(mix(gr, rc, rk), pc, path);
    if (vP.y < 0.) { float dw = smoothstep(0., -5., vP.y); vec3 sb = mix(vec3(.7, .56, .34), vec3(.24, .46, .34), smoothstep(.5, .72, a.r + (big - .5) * .8) * .7) * (.72 + b.r * .3 + c.r * .18); diffuseColor.rgb = mix(diffuseColor.rgb, mix(sb, rc * vec3(.75, .95, .95), rk * .75), dw); vec2 cq = vP.xz * .05; float ct = uTime * .025; float ca = texture2D(uN, cq + ct).g * texture2D(uN, cq * 1.17 - ct * 1.2).g; totalEmissiveRadiance += vec3(.55, .8, .66) * pow(1. - ca, 7.) * dw * .55 * max(0., vNo.y); }
    H = mix(b.r * .5 + c.r * .2, a.r * 2.2 + b.r * 1.1 + c.r * .3 + smoothstep(.0, .2, st) * .5 * vMix.z, rk); bumpK = .38; rgh = mix(.95, .88, rk);
    diffuseColor.rgb *= mix(.66, 1., smoothstep(.36, .56, texture2D(uN, vP.xz * .00105 + uTime * .0005).r));
    if (vMix.w > .02) { float lv = smoothstep(.25, .7, vMix.w + (b.r - .5) * .5); float k = texture2D(uN, vP.xz * .03 + vec2(uTime * .012, vP.y * .02 + uTime * .02)).r; float cr = 1. - smoothstep(.03, .4, texture2D(uN, vP.xz * .06 + k * .1).g); vec3 lc = mix(vec3(.5, .035, .004), vec3(3.4, 1.0, .14), clamp(smoothstep(.4, .66, k) + cr * .7, 0., 1.)); diffuseColor.rgb *= 1. - lv * .9; totalEmissiveRadiance += lc * lv; }`,
};
const HGT = {SKIN: `vec4 a = tri(p * uSc), b = tri(p * uSc * 2.9); float sz = smoothstep(.38, .62, gW + (.5 - vSk.z) * .22), sm = 1. - vSk.y * .7; return (mix(b.g * .34, a.g, sz) * .8 + b.g * .16) * .015 * sm / uSc - folds(gS) * .02 / uSc - scute(gS) * vSk.y * .024 / uSc;`, HORN: `return tri(p * vec3(1.2, .35, 1.2)).r * .03;`, ROCK: `return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;`, BARK: `return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;`, CLOTH: `return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;`, EGG: `return tri(p * 1.7).b * .006;`, CARD: `return 0.;`, FISH: `return 0.;`, GROUND: `vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 2.1 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;`};
// 재질 하나를 만든다. 색은 꼭짓점 색, 결은 위 잡음 그림에서 온다.
export function mat(type, o = {}) {
  const { scale = 1, sway = 0, moss = 0, mossC = '#5c7a35', bend = true, skyFog = true, ...rest } = o;
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: .8, ...rest });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { uSc: { value: scale }, uMoss: { value: col(mossC) }, uMossK: { value: moss } });
    const G = type === 'GROUND';
    s.vertexShader = `varying vec3 vP, vNo; varying float vSd; ${type === 'SKIN' ? 'attribute vec3 aSk; varying vec3 vSk; attribute vec4 aMk; varying vec4 vMk;' : ''} uniform vec2 uBend; uniform float uCamZ, uTime;
      ${G ? 'attribute vec4 aMix; attribute vec3 aRock; varying vec4 vMix; varying vec3 vRock;' : ''}
      ` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.; ${type === 'SKIN' ? 'vSk = aSk; vMk = aMk; if (aMk.r + aMk.g + aMk.b <= 0.) vMk.w = -2.;' : ''}
        ${G ? 'vMix = aMix; vRock = aRock;' : ''}
        ${type === 'FISH' ? `{ float ph = instanceMatrix[3].x * .7 + instanceMatrix[3].z * .5; transformed.x += sin(uTime * 7. + ph * .02 + float(gl_InstanceID) * 1.7 - position.z * 2.2) * .13 * (position.z + 1.1); }` : ''}
        ${type === 'EGG' ? 'vSd = modelMatrix[3].z * .137;' : ''}
        ${sway ? `{ float ph = 0.; 
          #ifdef USE_INSTANCING
            ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          #endif
          float k = ${sway.toFixed(3)} * max(0., position.y); transformed.x += (sin(uTime * 1.6 + ph) + .5 * sin(uTime * 3.7 + ph * 2.3 + position.x)) * k; transformed.z += cos(uTime * 1.3 + ph) * k * .6;
          ${sway >= .04 ? `#ifdef USE_INSTANCING
            transformed *= 1. - smoothstep(62., 88., distance(instanceMatrix[3].xyz, cameraPosition));
          #endif` : ''}
          }` : ''}`)
      .replace('#include <project_vertex>', bend ? `vec4 mvPosition = vec4(transformed, 1.0); ${BEND} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;` : '#include <project_vertex>');
    s.fragmentShader = `#define BFAR ${type === 'ROCK' || type === 'GROUND' ? '170.' : '60.'}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${G ? 'varying vec4 vMix; varying vec3 vRock;' : ''}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      ${type === 'SKIN' ? `varying vec3 vSk; varying vec4 vMk; float gS, gW, gF, gT; // 몸을 따라 가로로 접히는 주름과 배의 띠
      float gv(float p, float w) { return 1. - smoothstep(0., w, abs(fract(p) - .5)); }
      float folds(float s) { float br = smoothstep(.3, .62, fract(gW * 4.1 + s * .23)), p = s * 3.3 * uSc + gW * .75; return clamp((gv(p, .1) * (.35 + .65 * br) + gv(p * 2.7 + gW * .5, .16) * .5 * (1. - br * .6) + gv(p * 6.3 + gW * .8, .26) * .22) * gF, 0., 1.); }
      float scute(float s) { return 1. - smoothstep(0., .2, abs(fract(s * 4.2 * uSc + gW * .5) - .5)); }` : ''}
      float hgt(vec3 p) { ${HGT[type]} }
      ` + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>\n float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${TYPES[type]} }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rgh, .04, 1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        ${type === 'CARD' || type === 'FISH' ? '' : `{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); ${type === 'SKIN' ? 'float dsx = dFdx(vSk.x), dsy = dFdy(vSk.x), dtx = dFdx(gT), dty = dFdy(gT);' : ''} float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); ${type === 'SKIN' ? 'float s0 = gS; gS = s0 + dsx; hx = (hgt(vP + px) - h0 + dtx) * bf; gS = s0 + dsy; hy = (hgt(vP + py) - h0 + dty) * bf; gS = s0;' : 'hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf;'} }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`)
      .replace('#include <fog_fragment>', FOG);
    if (sway) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;\n#include <color_fragment>').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;');
    if (type === 'CARD') s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <opaque_fragment>', `{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => ['v14', type, sway, bend].join();
  return m;
}
export function shader(o) { // 물, 용암, 폭포, 무지개 같은 특수 재질
  const m = new THREE.ShaderMaterial({ fog: true, side: THREE.DoubleSide, ...o, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...U, ...(o.uniforms || {}) },
    vertexShader: `varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${BEND} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,
    fragmentShader: `varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${o.fragmentShader.replace('//FOG', FOG.replace('#ifdef USE_FOG', '').replace('#endif', ''))}` });
  return m;
}

// ---------- 그림판에 그린 잎, 풀, 꽃
function canvasTex(w, h, draw, avg) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); draw(x, w, h);
  const im = x.getImageData(0, 0, w, h), d = im.data, f = col(avg).convertLinearToSRGB(); for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 12) { d[i] = f.r * 255; d[i + 1] = f.g * 255; d[i + 2] = f.b * 255; d[i + 3] = 0; }
  const flip = new Uint8Array(d.length); for (let y = 0; y < h; y++) flip.set(d.subarray(y * w * 4, (y + 1) * w * 4), (h - 1 - y) * w * 4);
  const t = new THREE.DataTexture(flip, w, h); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`, rr = (a, b) => a + Math.random() * (b - a);
function leaf(x, px, py, len, wid, ang, h, s, l) { x.save(); x.translate(px, py); x.rotate(ang); const g = x.createLinearGradient(0, -wid, 0, wid); g.addColorStop(0, hsl(h, s, l * 1.18)); g.addColorStop(.49, hsl(h, s, l)); g.addColorStop(.51, hsl(h, s, l * .72)); g.addColorStop(1, hsl(h, s, l * .86)); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len * .35, -wid * 1.3, len, 0); x.quadraticCurveTo(len * .35, wid * 1.3, 0, 0); x.fill(); x.strokeStyle = hsl(h, s * .7, l * 1.35); x.lineWidth = Math.max(.6, wid * .08); x.beginPath(); x.moveTo(0, 0); x.lineTo(len * .92, 0); x.stroke(); x.restore(); }
export const TEX = {
  leaves: canvasTex(512, 512, (x, w) => { for (let i = 0; i < 230; i++) { const a = rr(0, 6.28), r = Math.sqrt(Math.random()) * w * .4, z = i / 230; leaf(x, w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r, rr(34, 62), rr(9, 15), a + rr(-1, 1), rr(84, 112), rr(45, 62), 15 + z * 20 + rr(-3, 4)); } }, '#3c5f22'),
  frond: canvasTex(256, 1024, (x, w, h) => { x.strokeStyle = '#8d8a45'; x.lineWidth = 7; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, 20); x.stroke(); for (let y = h - 90, i = 0; y > 12; y -= 10.5, i++) { const u = 1 - y / h, L = w * .52 * Math.sin(Math.PI * Math.min(1, u * .86 + .12)); for (const d of [-1, 1]) leaf(x, w / 2, y, L, 7.5, d > 0 ? -.72 + rr(-.07, .07) : Math.PI + .72 + rr(-.07, .07), rr(82, 104), rr(44, 58), rr(23, 34)); } }, '#4a6b26'),
  blade: canvasTex(256, 768, (x, w, h) => { // 넓고 가장자리가 물결치는 야자 잎
    const E = (d, u) => w * .47 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, .72) * .93 + .06)), .8) * (.84 + .16 * Math.abs(Math.sin(u * 17 + d))); const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, hsl(76, 58, 45)); g.addColorStop(.47, hsl(88, 52, 35)); g.addColorStop(.53, hsl(92, 52, 27)); g.addColorStop(1, hsl(80, 56, 38)); x.fillStyle = g; x.beginPath(); x.moveTo(w / 2, h); for (let i = 0; i <= 90; i++) x.lineTo(w / 2 + E(1, i / 90), h - i / 90 * (h - 8)); for (let i = 90; i >= 0; i--) x.lineTo(w / 2 - E(2, i / 90), h - i / 90 * (h - 8)); x.fill();
    x.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 26; i++) for (const d of [-1, 1]) { const y = h - i * 29; x.strokeStyle = i % 2 ? hsl(96, 50, 22) : hsl(72, 60, 50); x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, y); x.quadraticCurveTo(w / 2 + d * w * .25, y - 26, w / 2 + d * w * .5, y - 82); x.stroke(); } x.strokeStyle = hsl(68, 62, 60); x.lineWidth = 9; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, 24); x.stroke(); x.globalCompositeOperation = 'source-over'; }, '#5d8128'),
  fern: canvasTex(256, 512, (x, w, h) => { x.strokeStyle = '#7c9440'; x.lineWidth = 4; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, 8); x.stroke(); for (let y = h - 34; y > 8; y -= 13) { const u = 1 - y / h, L = w * .47 * Math.pow(1 - u, .7) * Math.min(1, u * 7); for (const d of [-1, 1]) for (let k = 0; k < 7; k++) { const q = k / 7, a = d > 0 ? -.35 : Math.PI + .35; leaf(x, w / 2 + Math.cos(a) * L * q, y + Math.sin(a) * L * q, L * .26 * (1 - q * .5) + 4, 3.6, a + (k % 2 ? .8 : -.8), rr(86, 108), rr(48, 62), rr(26, 37)); } } }, '#55792c'),
  grass: canvasTex(512, 256, (x, w, h) => { for (let i = 0; i < 120; i++) { const z = i / 120, px = rr(w * .06, w * .94), H = rr(.45, .97) * h * (.75 + .25 * Math.sin(px / w * 3.14)), b = rr(-34, 34), g = x.createLinearGradient(0, h, 0, h - H), hu = rr(80, 98); g.addColorStop(0, hsl(hu, 56, 25 + z * 6)); g.addColorStop(1, hsl(hu - 8, 58, 34 + z * 15)); x.fillStyle = g; x.beginPath(); x.moveTo(px - 4, h); x.quadraticCurveTo(px - 2 + b * .2, h - H * .6, px + b, h - H); x.quadraticCurveTo(px + 4 + b * .25, h - H * .55, px + 4.5, h); x.fill(); } }, '#4c6a24'),
  flowers: canvasTex(512, 512, (x, w, h) => { const C = [['#fff', '#f7d23e'], ['#ff86ab', '#ffe39a'], ['#c79bff', '#ffe27a'], ['#ffd54a', '#e8902a']]; for (let i = 0; i < 26; i++) { const px = rr(w * .1, w * .9), H = rr(.4, .92) * h, b = rr(-24, 24), X = px + b, Y = h - H; x.strokeStyle = hsl(95, 45, rr(22, 34)); x.lineWidth = 3.5; x.beginPath(); x.moveTo(px, h); x.quadraticCurveTo(px, h - H * .5, X, Y); x.stroke(); leaf(x, px, h - H * .35, 40, 7, -.7, 95, 50, 28); const [p, c] = C[i % 4], r = rr(15, 24), n = 7; for (let k = 0; k < n; k++) { x.save(); x.translate(X, Y); x.rotate(k / n * 6.28); x.scale(1, .5); const g = x.createRadialGradient(r * .7, 0, 1, r * .7, 0, r * .75); g.addColorStop(0, '#fff'); g.addColorStop(.35, p); g.addColorStop(1, p); x.fillStyle = g; x.beginPath(); x.arc(r * .7, 0, r * .62, 0, 7); x.fill(); x.restore(); } x.fillStyle = c; x.beginPath(); x.arc(X, Y, r * .34, 0, 7); x.fill(); } }, '#5b7a34'),
  kelp: canvasTex(128, 512, (x, w, h) => { for (const [px, a, wd, l] of [[64, 10, 15, 58], [36, 7, 9, 48], [94, 8, 9, 70]]) { const g = x.createLinearGradient(px - wd, 0, px + wd, 0); g.addColorStop(0, hsl(0, 0, l)); g.addColorStop(.5, hsl(0, 0, l + 26)); g.addColorStop(1, hsl(0, 0, l - 6)); x.fillStyle = g; x.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; x.lineTo(px + Math.sin(u * 13 + px) * a - wd * Math.sin(Math.min(1, u * 1.02) * 2.9 + .22), h - u * h * (px === 64 ? .98 : .8)); } for (let i = 40; i >= 0; i--) { const u = i / 40; x.lineTo(px + Math.sin(u * 13 + px) * a + wd * Math.sin(Math.min(1, u * 1.02) * 2.9 + .22), h - u * h * (px === 64 ? .98 : .8)); } x.fill(); } }, '#b0b0b0'),
  fan: canvasTex(512, 512, (x, w, h) => { x.lineCap = 'round'; const go = (X, Y, a, L, n) => { if (n < 0 || L < 5) return; const u = X + Math.cos(a) * L, v = Y + Math.sin(a) * L; x.strokeStyle = hsl(0, 0, 92 - n * 5); x.lineWidth = 2 + n * 2.1; x.beginPath(); x.moveTo(X, Y); x.lineTo(u, v); x.stroke(); go(u, v, a - rr(.14, .5), L * rr(.8, .95), n - 1); go(u, v, a + rr(.14, .5), L * rr(.8, .95), n - 1); }; go(w / 2, h, -1.57, 84, 8); go(w / 2, h, -1.95, 70, 7); go(w / 2, h, -1.2, 70, 7); }, '#d0d0d0'),
  soft: canvasTex(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffffffb0'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, '#ffffff'),
  smoke: canvasTex(256, 256, (x, w) => { for (let i = 0; i < 90; i++) { const a = rr(0, 6.28), r = Math.sqrt(Math.random()) * 74, R = rr(18, 44) * (1 - r / 130), X = 128 + Math.cos(a) * r, Y = 128 + Math.sin(a) * r, l = 62 + (128 - Y) * .26 + rr(-7, 7), g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `hsl(0 0% ${l}% / .42)`); g.addColorStop(1, `hsl(0 0% ${l}% / 0)`); x.fillStyle = g; x.fillRect(0, 0, w, w); } }, '#c0c0c0'),
};
// 얇은 판 여러 장으로 만든 잎. {p, r(회전), w, h, n(법선), c(밝기), seg, droop}
export function cards(list) {
  const pos = [], nor = [], uv = [], cc = [], idx = [], q = new THREE.Vector3(), e = new THREE.Euler(), qn = new THREE.Quaternion();
  for (const k of list) {
    const seg = k.seg || 1, b = pos.length / 3, c = k.c ?? 1; qn.setFromEuler(e.set(...k.r, 'YXZ'));
    for (let j = 0; j <= seg; j++) for (const i of [-1, 0, 1]) { const v = j / seg; q.set(i * k.w / 2, k.mid ? (v - .5) * k.h : v * k.h * (1 - (k.droop || 0) * v * .35), (k.droop ? -v * v * k.h * k.droop : 0) - Math.abs(i) * (k.fold || 0) * k.w).applyQuaternion(qn); pos.push(q.x + k.p[0], q.y + k.p[1], q.z + k.p[2]); const n = k.n ? q.set(...k.n) : q.set(0, .5, 1).applyQuaternion(qn); n.normalize(); if (k.up) n.lerp(new THREE.Vector3(0, 1, 0), k.up).normalize(); nor.push(n.x, n.y, n.z); uv.push((i + 1) / 2, v); const s = c * (k.shade ? lerp(k.shade, 1, v) : 1); cc.push(s, s, s); }
    for (let j = 0; j < seg; j++) for (const i of [0, 1]) { const a = b + j * 3 + i; idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); g.setIndex(idx); return g;
}
