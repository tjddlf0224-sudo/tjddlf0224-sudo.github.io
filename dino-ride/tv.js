(()=>{var ax=Object.defineProperty;var im=(n,t)=>{for(var e in t)ax(n,e,{get:t[e],enumerable:!0})};var qm=0,_f=1,Ym=2;var or=1,Zm=2,oo=3,Ps=0,En=1,ke=2,rs=0,ao=1,ar=2,yf=3,Mf=4,Jm=5;var lr=100,$m=101,Km=102,jm=103,Qm=104,t0=200,e0=201,n0=202,i0=203,bf=204,Sf=205,s0=206,r0=207,o0=208,a0=209,l0=210,c0=211,h0=212,u0=213,f0=214,ac=0,lc=1,cc=2,Hr=3,hc=4,uc=5,fc=6,dc=7,wf=0,d0=1,p0=2,ui=0,Tf=1,Ef=2,Af=3,Rf=4,Cf=5,If=6,Pf=7,af="attached",m0="detached",Lf=300,os=301,Ls=302,Wa=303,Xa=304,Gr=1e3,Fi=1001,pc=1002,Ye=1003,Vc=1004;var Df=1005;var an=1006,g0=1007;var Gi=1008;var $n=1009,Nf=1010,Uf=1011,lo=1012,Wc=1013,Ti=1014,Fn=1015,dn=1016,Xc=1017,qc=1018,cr=1020,Ff=35902,Of=35899,Bf=1021,kf=1022,fi=1023,Bi=1026,Vi=1027,co=1028,Yc=1029,Ds=1030,Zc=1031;var Jc=1033,qa=33776,Ya=33777,Za=33778,Ja=33779,$c=35840,Kc=35841,jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37488,sh=37489,$a=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,vh=37820,_h=37821,yh=36492,Mh=36494,bh=36495,Sh=36283,wh=36284,Ka=36285,Th=36286;var pa=2300,mc=2301,rc=2302,lf=2303,cf=2400,hf=2401,uf=2402;var x0=3200;var Eh=0,v0=1,as="",Tn="srgb",ma="srgb-linear",ga="linear",Ie="srgb";var oc=7680;var _0=519,y0=512,M0=513,b0=514,zf=515,S0=516,w0=517,Hf=518,Gf=519,Vf=35044;var Wf="300 es",ci=2e3,Vr=2001;function lx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cx.Float16Array=Float16Array);function hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T0(){let n=xa("canvas");return n.style.display="block",n}var sm={},Wr=null;function va(...n){let t="THREE."+n.shift();Wr?Wr("log",t,...n):console.log(t,...n)}function E0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=E0(n);let t="THREE."+n.shift();if(Wr)Wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=E0(n);let t="THREE."+n.shift();if(Wr)Wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Oi(...n){let t=n.join(" ");t in sm||(sm[t]=!0,Yt(...n))}function A0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var R0={[ac]:ac,[cc]:fc,[hc]:hc,[Hr]:uc,[lc]:lc,[fc]:cc,[dc]:dc,[uc]:Hr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Iu=Math.PI/180,gc=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function ux(n,t){return(n%t+t)%t}function Pu(n,t,e){return(1-e)*n+e*t}function Ah(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function I0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $f=class $f{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$f.prototype.isVector2=!0;var ot=$f,je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kf=class Kf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lu.copy(this).projectOnVector(t),this.sub(Lu)}reflect(t){return this.sub(Lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kf.prototype.isVector3=!0;var U=Kf,Lu=new U,rm=new je,jf=class jf{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],w=s[4],M=s[7],A=s[2],b=s[5],x=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*m+a*w+l*b,r[6]=o*g+a*M+l*x,r[1]=c*v+h*_+u*A,r[4]=c*m+h*w+u*b,r[7]=c*g+h*M+u*x,r[2]=f*v+d*_+p*A,r[5]=f*m+d*w+p*b,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Du.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Du.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jf.prototype.isMatrix3=!0;var ne=jf,Du=new ne,om=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),am=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fx(){let n={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ma]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:om,fromXYZ:am,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:om,fromXYZ:am,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var Me=fx();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var br,xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{br===void 0&&(br=xa("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dx=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nu(s[o].image)):r.push(Nu(s[o]))}else r=Nu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var px=0,Uu=new U,Xn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=an,o=Gi,a=fi,l=$n,c=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=ls(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uu).x}get height(){return this.source.getSize(Uu).y}get depth(){return this.source.getSize(Uu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Lf;Xn.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(g+1)/2,b=(h+f)/4,x=(u+v)/4,y=(p+m)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=y/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var we=Qf,vc=class extends ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_a=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends Xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gc=class Gc{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mx,t,gx)}lookAt(t,e,i){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ys.crossVectors(i,Qn),ys.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ys.crossVectors(i,Qn)),ys.normalize(),Al.crossVectors(Qn,ys),s[0]=ys.x,s[4]=Al.x,s[8]=Qn.x,s[1]=ys.y,s[5]=Al.y,s[9]=Qn.y,s[2]=ys.z,s[6]=Al.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],w=i[7],M=i[11],A=i[15],b=s[0],x=s[4],y=s[8],T=s[12],S=s[1],C=s[5],L=s[9],P=s[13],D=s[2],k=s[6],H=s[10],F=s[14],Y=s[3],V=s[7],et=s[11],ht=s[15];return r[0]=o*b+a*S+l*D+c*Y,r[4]=o*x+a*C+l*k+c*V,r[8]=o*y+a*L+l*H+c*et,r[12]=o*T+a*P+l*F+c*ht,r[1]=h*b+u*S+f*D+d*Y,r[5]=h*x+u*C+f*k+d*V,r[9]=h*y+u*L+f*H+d*et,r[13]=h*T+u*P+f*F+d*ht,r[2]=p*b+v*S+m*D+g*Y,r[6]=p*x+v*C+m*k+g*V,r[10]=p*y+v*L+m*H+g*et,r[14]=p*T+v*P+m*F+g*ht,r[3]=_*b+w*S+M*D+A*Y,r[7]=_*x+w*C+M*k+A*V,r[11]=_*y+w*L+M*H+A*et,r[15]=_*T+w*P+M*F+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,w=a*d-c*u,M=a*f-l*u,A=o*d-c*h,b=o*f-l*h,x=o*u-a*h;return e*(v*_-m*w+g*M)-i*(p*_-m*A+g*b)+s*(p*w-v*A+g*x)-r*(p*M-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*a-i*o,w=e*l-s*o,M=e*c-r*o,A=i*l-s*a,b=i*c-r*a,x=s*c-r*l,y=h*v-u*p,T=h*m-f*p,S=h*g-d*p,C=u*m-f*v,L=u*g-d*v,P=f*g-d*m,D=_*P-w*L+M*C+A*S-b*T+x*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(a*P-l*L+c*C)*k,t[1]=(s*L-i*P-r*C)*k,t[2]=(v*x-m*b+g*A)*k,t[3]=(f*b-u*x-d*A)*k,t[4]=(l*S-o*P-c*T)*k,t[5]=(e*P-s*S+r*T)*k,t[6]=(m*M-p*x-g*w)*k,t[7]=(h*x-f*M+d*w)*k,t[8]=(o*L-a*S+c*y)*k,t[9]=(i*S-e*L-r*y)*k,t[10]=(p*b-v*M+g*_)*k,t[11]=(u*M-h*b-d*_)*k,t[12]=(a*T-o*C-l*y)*k,t[13]=(e*C-i*T+s*y)*k,t[14]=(v*w-p*A-m*_)*k,t[15]=(h*A-u*w+f*_)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,g=a*u,_=l*c,w=l*h,M=l*u,A=i.x,b=i.y,x=i.z;return s[0]=(1-(v+g))*A,s[1]=(d+M)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+w)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ci)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Gc.prototype.isMatrix4=!0;var te=Gc,Sr=new U,xi=new te,mx=new U(0,0,0),gx=new U(1,1,1),ys=new U,Al=new U,Qn=new U,lm=new te,cm=new je,Ze=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cm.setFromEuler(this),this.setFromQuaternion(cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,hm=new U,wr=new je,Ki=new te,Rl=new U,ta=new U,vx=new U,_x=new je,um=new U(1,0,0),fm=new U(0,1,0),dm=new U(0,0,1),pm={type:"added"},yx={type:"removed"},Tr={type:"childadded",child:null},Fu={type:"childremoved",child:null},Ou=!0,Bu=!0,Un=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Ze,i=new je,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ou,this.matrixWorldAutoUpdate=Bu,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(um,t)}rotateY(t){return this.rotateOnAxis(fm,t)}rotateZ(t){return this.rotateOnAxis(dm,t)}translateOnAxis(t,e){return hm.copy(t).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(um,t)}translateY(t){return this.translateOnAxis(fm,t)}translateZ(t){return this.translateOnAxis(dm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rl.copy(t):Rl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ta,Rl,this.up):Ki.lookAt(Rl,ta,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ki),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pm),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yx),Fu.child=t,this.dispatchEvent(Fu),Fu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pm),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,_x,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ou=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bu=t}};Un.DEFAULT_UP=new U(0,1,0);var Oe=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ku(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=i,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Me.workingColorSpace){if(t=ux(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ku(o,r,t+1/3),this.g=ku(o,r,t),this.b=ku(o,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=P0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Me.workingToColorSpace(Dn.copy(this),t),Math.round(pe(Dn.r*255,0,255))*65536+Math.round(pe(Dn.g*255,0,255))*256+Math.round(pe(Dn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Dn.copy(this),e);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=Tn){Me.workingToColorSpace(Dn.copy(this),t);let e=Dn.r,i=Dn.g,s=Dn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ys),vi.s===0&&(vi.h=Ys.h),Ys.s===0&&(Ys.h=vi.h);let i=Pu(vi.h,Ys.h,e),s=Pu(vi.s,Ys.s,e),r=Pu(vi.l,Ys.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Rt;Rt.NAMES=P0;var Ma=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new U,ji=new U,zu=new U,Qi=new U,Er=new U,Ar=new U,mm=new U,Hu=new U,Gu=new U,Vu=new U,Wu=new we,Xu=new we,qu=new we,Zr=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),ji.subVectors(i,e),zu.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(ji),l=_i.dot(zu),c=ji.dot(ji),h=ji.dot(zu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wu.setScalar(0),Xu.setScalar(0),qu.setScalar(0),Wu.fromBufferAttribute(t,e),Xu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wu,r.x),o.addScaledVector(Xu,r.y),o.addScaledVector(qu,r.z),o}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),ji.subVectors(t,e),_i.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Ar.subVectors(r,i),Hu.subVectors(t,i);let l=Er.dot(Hu),c=Ar.dot(Hu);if(l<=0&&c<=0)return e.copy(i);Gu.subVectors(t,s);let h=Er.dot(Gu),u=Ar.dot(Gu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Er,o);Vu.subVectors(t,r);let d=Er.dot(Vu),p=Ar.dot(Vu);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ar,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return mm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(mm,a);let g=1/(m+v+f);return o=v*g,a=f*g,e.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cl.copy(i.boundingBox)),Cl.applyMatrix4(t.matrixWorld),this.union(Cl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ea),Il.subVectors(this.max,ea),Rr.subVectors(t.a,ea),Cr.subVectors(t.b,ea),Ir.subVectors(t.c,ea),!Yu(bx,Rr,Cr,Ir,Il)))return!1;Ms.subVectors(Cr,Rr),bs.subVectors(Ir,Cr),Zs.subVectors(Rr,Ir);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Zs.z,Zs.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Zs.z,0,-Zs.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Zs.y,Zs.x,0];return Yu(e,Rr,Cr,Ir,Il)?(Pl.crossVectors(Ms,bs),e=[Pl.x,Pl.y,Pl.z],Yu(e,Rr,Cr,Ir,Il)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new U,new U,new U,new U,new U,new U,new U,new U],yi=new U,Cl=new bi,Rr=new U,Cr=new U,Ir=new U,Ms=new U,bs=new U,Zs=new U,ea=new U,Il=new U,Pl=new U,Js=new U,bx=[1,0,0,0,1,0,0,0,1];function Yu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Js.fromArray(n,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new U,Ll=new ot,Sx=0,De=class extends ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vf,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ll.fromBufferAttribute(this,e),Ll.applyMatrix3(t),this.setXY(e,Ll.x,Ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):C0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):I0(t,this.array)}};var ws=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jr=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},wx=new bi,na=new U,Zu=new U,zi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);let e=na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Zu)),this.expandByPoint(na.copy(t.center).sub(Zu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tx=0,li=new te,Ju=new Un,Pr=new U,ti=new bi,ia=new bi,Ni=new U,Dl=new U,Nl=new U,Te=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lx(t)?Jr:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Ju.lookAt(t),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Dl.addVectors(this.boundingBox.min,ti.min),Nl.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Dl),this.boundingBox.expandByPoint(Nl)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(Dl.addVectors(ti.min,ia.min),Nl.addVectors(ti.max,ia.max),ti.expandByPoint(Dl),ti.expandByPoint(Nl)):(ti.expandByPoint(ia.min),ti.expandByPoint(ia.max))}ti.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ni.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ni));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ni.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(t,c),Ni.add(Pr)),s=Math.max(s,i.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new U,l[T]=new U;let h=new U,u=new U,f=new U,d=new ot,p=new ot,v=new ot,m=new U,g=new U;function _(T,S,C){c[T]=c[S]=c[C]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(L),a[T].add(m),a[S].add(m),a[C].add(m),l[T].add(g),l[S].add(g),l[C].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,S=w.length;T<S;++T){let C=w[T],L=C.start,P=C.count;for(let D=L,k=Math.min(t.count,L+P);D<k;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new U,A=new U,b=new U,x=new U;function y(T){b.fromBufferAttribute(s,T),x.copy(b);let S=a[T];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,S);let L=A.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,L)}for(let T=0,S=i.count;T<S;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new De(f,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ba=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vf,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new U,$r=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):C0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):I0(t,this.data.array)}},$u=new U,Ex=new U,Ax=new ne,Mi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$u.subVectors(i,e).cross(Ex.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ax.getNormalMatrix(t),s=this.coplanarPoint($u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rx=0,is=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ao,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bf,this.blendDst=Sf,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends is{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,sa=new U,Dr=new U,Nr=new U,Ur=new ot,ra=new ot,L0=new te,Ul=new U,oa=new U,Fl=new U,xm=new ot,Ku=new ot,vm=new ot,Qs=class extends Un{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ba(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new $r(i,3,0,!1)),Lr.setAttribute("uv",new $r(i,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),L0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ol(Ul.set(-.5,-.5,0),Nr,o,Dr,s,r),Ol(oa.set(.5,-.5,0),Nr,o,Dr,s,r),Ol(Fl.set(.5,.5,0),Nr,o,Dr,s,r),xm.set(0,0),Ku.set(1,0),vm.set(1,1);let a=t.ray.intersectTriangle(Ul,oa,Fl,!1,sa);if(a===null&&(Ol(oa.set(-.5,.5,0),Nr,o,Dr,s,r),Ku.set(0,1),a=t.ray.intersectTriangle(Ul,Fl,oa,!1,sa),a===null))return;let l=t.ray.origin.distanceTo(sa);l<t.near||l>t.far||e.push({distance:l,point:sa.clone(),uv:Zr.getInterpolation(sa,Ul,oa,Fl,xm,Ku,vm,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ol(n,t,e,i,s,r){Ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*Ur.x-s*Ur.y,ra.y=s*Ur.x+r*Ur.y):ra.copy(Ur),n.copy(t),n.x+=ra.x,n.y+=ra.y,n.applyMatrix4(L0)}var es=new U,ju=new U,Bl=new U,kl=new U,Sa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ju.copy(t).add(e).multiplyScalar(.5),Bl.copy(e).sub(t).normalize(),kl.copy(this.origin).sub(ju);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bl),a=kl.dot(this.direction),l=-kl.dot(Bl),c=kl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ju).addScaledVector(Bl,f),d}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),x,y,T,S,C,L,P,D,k,H,F,Y;if(M>=A&&M>=b?(T=l,L=u,k=p,Y=g,l>=0?(x=c,y=h,S=f,C=d,P=v,D=m,H=_,F=w):(x=h,y=c,S=d,C=f,P=m,D=v,H=w,F=_)):A>=b?(T=c,L=f,k=v,Y=_,c>=0?(x=h,y=l,S=d,C=u,P=m,D=p,H=w,F=g):(x=l,y=h,S=u,C=d,P=p,D=m,H=g,F=w)):(T=h,L=d,k=m,Y=w,h>=0?(x=l,y=c,S=u,C=f,P=p,D=v,H=g,F=_):(x=c,y=l,S=f,C=u,P=v,D=p,H=_,F=g)),T===0)return null;let V=x/T,et=y/T,ht=1/T,mt=S-V*L,K=C-et*L,z=P-V*k,$=D-et*k,rt=H-V*Y,Pt=F-et*Y,ut=rt*$-Pt*z,Dt=mt*Pt-K*rt,ge=z*K-$*mt;if(s){if(ut<0||Dt<0||ge<0)return null}else if((ut<0||Dt<0||ge<0)&&(ut>0||Dt>0||ge>0))return null;let pt=ut+Dt+ge;if(pt===0)return null;let Ht=ht*(ut*L+Dt*k+ge*Y);return(pt>0?Ht<0:Ht>0)?null:this.at(Ht/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_m=new te,$s=new Sa,zl=new zi,ym=new U,Hl=new U,Gl=new U,Vl=new U,Mm=new U,bm=new U,Sm=new U,Wl=new ot,Xl=new ot,ql=new ot,Qu=new we,Yl=new we,wm=new U,Zl=new U,he=class extends Un{constructor(t=new Te,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Yl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Qu.fromBufferAttribute(o[c],e),a?Yl.addScaledVector(Qu,u):Yl.addScaledVector(Qu.sub(i),u))}i.add(Yl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(zl.containsPoint($s.origin)===!1&&($s.intersectSphere(zl,ym)===null||$s.origin.distanceToSquared(ym)>(t.far-t.near)**2))&&(_m.copy(r).invert(),$s.copy(t.ray).applyMatrix4(_m),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,A=w;M<A;M+=3){let b=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);s=Jl(this,g,t,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Jl(this,o,t,i,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,A=w;M<A;M+=3){let b=M,x=M+1,y=M+2;s=Jl(this,g,t,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,M=m+2;s=Jl(this,o,t,i,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cx(n,t,e,i,s,r,o,a){let l;if(t.side===En?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ps,a),l===null)return null;Zl.copy(a),Zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zl);return c<e.near||c>e.far?null:{distance:c,point:Zl.clone(),object:n}}function Jl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Hl),n.getVertexAttribute("position",l,Gl),n.getVertexAttribute("position",c,Vl);let h=Cx(n,t,e,i,Hl,Gl,Vl,wm);if(h){let u=new U;Zr.getBarycoord(wm,Hl,Gl,Vl,u),s&&(n.getVertexAttribute("uv",a,Wl),n.getVertexAttribute("uv",l,Xl),n.getVertexAttribute("uv",c,ql),h.uv=new ot().addScaledVector(Wl,u.x).addScaledVector(Xl,u.y).addScaledVector(ql,u.z)),r&&(n.getVertexAttribute("uv1",a,Wl),n.getVertexAttribute("uv1",l,Xl),n.getVertexAttribute("uv1",c,ql),h.uv1=new ot().addScaledVector(Wl,u.x).addScaledVector(Xl,u.y).addScaledVector(ql,u.z)),o&&(n.getVertexAttribute("normal",a,Mm),n.getVertexAttribute("normal",l,bm),n.getVertexAttribute("normal",c,Sm),h.normal=new U().addScaledVector(Mm,u.x).addScaledVector(bm,u.y).addScaledVector(Sm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Zr.getNormal(Hl,Gl,Vl,f.normal),h.face=f,h.barycoord=u}return h}var aa=new we,Tm=new we,Em=new we,Am=new we,la=new we,$l=new U,tf=new zi,Rm=new te,ef=new Sa,tr=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,$l),this.boundingBox.expandByPoint($l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,$l),this.boundingSphere.expandByPoint($l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(s),t.ray.intersectsSphere(tf)!==!1&&(Rm.copy(s).invert(),ef.copy(t.ray).applyMatrix4(Rm),!(this.boundingBox!==null&&ef.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ef)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(la.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,la),i.x=la.x,i.y=la.y,i.z=la.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Tm.fromBufferAttribute(s.attributes.skinIndex,t),Em.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(aa.copy(e),e.set(0,0,0,0)):(aa.set(e.x,e.y,e.z,1),e.set(0,0,0)),aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Em.getComponent(r);if(o!==0){let a=Tm.getComponent(r);Am.copy(aa).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(Am,o)}}return e.isVector4&&(e.w=aa.w),e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Un{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends Xn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ye,h=Ye,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cm=new te,Ix=new te,wa=class n{constructor(t=[],e=[]){this.uuid=ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new te;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ix;Cm.multiplyMatrices(a,e[r]),Cm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new wi(e,t,t,fi,Fn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Yt("Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Jn=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new te,Im=new te,Kl=[],Pm=new bi,Px=new te,ca=new he,ha=new zi,Ts=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),Pm.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Pm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fr),ha.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),t.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Im.multiplyMatrices(i,Fr),ca.matrixWorld=Im,ca.raycast(t,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,e.push(l)}Kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(s*this.count),s,this.count,co,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new zi,Lx=new ot(.5,.5),jl=new U,Es=class{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-p,A-_).normalize(),s[1].setComponents(c+o,d+h,g+p,A+_).normalize(),s[2].setComponents(c+a,d+u,g+v,A+w).normalize(),s[3].setComponents(c-a,d-u,g-v,A-w).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-M).normalize(),e===ci)s[5].setComponents(c+l,d+f,g+m,A+M).normalize();else if(e===Vr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=Lx.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jl.x=s.normal.x>0?t.max.x:t.min.x,jl.y=s.normal.y>0?t.max.y:t.min.y,jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lm=new te,yc=class n{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Es),i[s].setFromProjectionMatrix(Lm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ta=class extends Xn{constructor(t=[],e=os,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Xn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ss=class extends Xn{constructor(t,e,i=Ti,s,r,o,a=Ye,l=Ye,c,h=Bi,u=1){if(h!==Bi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Aa=class extends ss{constructor(t,e=Ti,i=os,s,r,o=Ye,a=Ye,l,c=Bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(v,m,g,_,w,M,A,b,x,y,T){let S=M/x,C=A/y,L=M/2,P=A/2,D=b/2,k=x+1,H=y+1,F=0,Y=0,V=new U;for(let et=0;et<H;et++){let ht=et*C-P;for(let mt=0;mt<k;mt++){let K=mt*S-L;V[v]=K*_,V[m]=ht*w,V[g]=D,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=b>0?1:-1,h.push(V.x,V.y,V.z),u.push(mt/x),u.push(1-et/y),F+=1}}for(let et=0;et<y;et++)for(let ht=0;ht<x;ht++){let mt=f+ht+k*et,K=f+ht+k*(et+1),z=f+(ht+1)+k*(et+1),$=f+(ht+1)+k*et;l.push(mt,K,$),l.push(K,z,$),Y+=6}a.addGroup(d,Y,T),d+=Y,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class n extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=i/2,g=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function _(){let M=new U,A=new U,b=0,x=(e-t)/i;for(let y=0;y<=r;y++){let T=[],S=y/r,C=S*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,D=P*l+a,k=Math.sin(D),H=Math.cos(D);A.x=C*k,A.y=-S*i+m,A.z=C*H,u.push(A.x,A.y,A.z),M.set(k,x,H).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-S),T.push(p++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let S=v[T][y],C=v[T+1][y],L=v[T+1][y+1],P=v[T][y+1];(t>0||T!==0)&&(h.push(S,C,P),b+=3),(e>0||T!==r-1)&&(h.push(C,L,P),b+=3)}c.addGroup(g,b,0),g+=b}function w(M){let A=p,b=new ot,x=new U,y=0,T=M===!0?t:e,S=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let D=L/s*l+a,k=Math.cos(D),H=Math.sin(D);x.x=T*H,x.y=m*S,x.z=T*k,u.push(x.x,x.y,x.z),f.push(0,S,0),b.x=k*.5+.5,b.y=H*.5*S+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let P=A+L,D=C+L;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mc=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new U,M=new U,A=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],w),d(e[b+1],M),d(e[b+2],A),l(w,M,A,_)}function l(_,w,M,A){let b=A+1,x=[];for(let y=0;y<=b;y++){x[y]=[];let T=_.clone().lerp(M,y/b),S=w.clone().lerp(M,y/b),C=b-y;for(let L=0;L<=C;L++)L===0&&y===b?x[y][L]=T:x[y][L]=T.clone().lerp(S,L/C)}for(let y=0;y<b;y++)for(let T=0;T<2*(b-y)-1;T++){let S=Math.floor(T/2);T%2===0?(f(x[y][S+1]),f(x[y+1][S]),f(x[y][S])):(f(x[y][S+1]),f(x[y+1][S+1]),f(x[y+1][S]))}}function c(_){let w=new U;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let _=new U;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;o.push(M,1-A)}p(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],M=o[_+2],A=o[_+4],b=Math.max(w,M,A),x=Math.min(w,M,A);b>.9&&x<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let _=new U,w=new U,M=new U,A=new U,b=new ot,x=new ot,y=new ot;for(let T=0,S=0;T<r.length;T+=9,S+=6){_.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(o[S+0],o[S+1]),x.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),A.copy(_).add(w).add(M).divideScalar(3);let C=m(A);v(b,S+0,_,C),v(x,S+2,w,C),v(y,S+4,M,C)}}function v(_,w,M,A){A<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends ni{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bc=class extends Qr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Dm=new U,Nm=new U,nf=new Xf,sf=new Xf,rf=new Xf,to=class extends ni{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nm.subVectors(s[0],s[1]).add(s[0]),c=Nm);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),nf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),sf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),rf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),sf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),rf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(nf.calc(l),sf.calc(l),rf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Um(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Dx(n,t){let e=1-n;return e*e*t}function Nx(n,t){return 2*(1-n)*n*t}function Ux(n,t){return n*n*t}function fa(n,t,e,i){return Dx(n,t)+Nx(n,e)+Ux(n,i)}function Fx(n,t){let e=1-n;return e*e*e*t}function Ox(n,t){let e=1-n;return 3*e*e*n*t}function Bx(n,t){return 3*(1-n)*n*n*t}function kx(n,t){return n*n*n*t}function da(n,t,e,i,s){return Fx(n,t)+Ox(n,e)+Bx(n,i)+kx(n,s)}var Ca=class extends ni{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends ni{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(da(t,s.x,r.x,o.x,a.x),da(t,s.y,r.y,o.y,a.y),da(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends ni{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends ni{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends ni{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends ni{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fa(t,s.x,r.x,o.x),fa(t,s.y,r.y,o.y),fa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Um(a,l.x,c.x,h.x,u.x),Um(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},ff=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:to,CubicBezierCurve:Ca,CubicBezierCurve3:Sc,EllipseCurve:Qr,LineCurve:Ia,LineCurve3:wc,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Tc,SplineCurve:La}),Ec=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ff[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ff[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Da=class extends Ec{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ia(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Pa(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ca(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new La(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Qr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},eo=class extends Da{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Da().fromJSON(s))}return this}};function zx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=D0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Xx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Na(r,o,e,a,l,c,0),o}function D0(n,t,e,i,s){let r;if(s===nv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Fm(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Fm(o/i|0,n[o],n[o+1],r);return r&&no(r,r.next)&&(Fa(r),r=r.next),r}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(no(e,e.next)||qe(e.prev,e,e.next)===0)){if(Fa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Na(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$x(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Gx(n,i,s,r):Hx(n)){t.push(l.i,n.i,c.i),Fa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Vx(er(n),t),Na(n,t,e,i,s,r,2)):o===2&&Wx(n,t,e,i,s,r):Na(er(n),t,e,i,s,r,1);break}}}function Hx(n){let t=n.prev,e=n,i=n.next;if(qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ua(s,a,r,l,o,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=df(d,p,t,e,i),_=df(v,m,t,e,i),w=n.prevZ,M=n.nextZ;for(;w&&w.z>=g&&M&&M.z<=_;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&ua(a,h,l,u,c,f,w.x,w.y)&&qe(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ua(a,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&ua(a,h,l,u,c,f,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ua(a,h,l,u,c,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!no(i,s)&&U0(i,e,e.next,s)&&Ua(i,s)&&Ua(s,i)&&(t.push(i.i,e.i,s.i),Fa(e),Fa(e.next),e=n=s),e=e.next}while(e!==n);return er(e)}function Wx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qx(o,a)){let l=F0(o,a);o=er(o,o.next),l=er(l,l.next),Na(o,t,e,i,s,r,0),Na(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Xx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=D0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(jx(c))}s.sort(qx);for(let r=0;r<s.length;r++)e=Yx(s[r],e);return e}function qx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Yx(n,t){let e=Zx(n,t);if(!e)return t;let i=F0(e,n);return er(i,i.next),er(e,e.next)}function Zx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(no(n,e))return e;do{if(no(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&N0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ua(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Jx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Jx(n,t){return qe(n.prev,n,t.prev)<0&&qe(t.next,n,n.next)<0}function $x(n,t,e,i){let s=n;do s.z===0&&(s.z=df(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kx(s)}function Kx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function df(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function N0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ua(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&N0(n,t,e,i,s,r,o,a)}function Qx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tv(n,t)&&(Ua(n,t)&&Ua(t,n)&&ev(n,t)&&(qe(n.prev,n,t.prev)||qe(n,t.prev,t))||no(n,t)&&qe(n.prev,n,n.next)>0&&qe(t.prev,t,t.next)>0)}function qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function no(n,t){return n.x===t.x&&n.y===t.y}function U0(n,t,e,i){let s=tc(qe(n,t,e)),r=tc(qe(n,t,i)),o=tc(qe(e,i,n)),a=tc(qe(e,i,t));return!!(s!==r&&o!==a||s===0&&Ql(n,e,t)||r===0&&Ql(n,i,t)||o===0&&Ql(e,n,i)||a===0&&Ql(e,t,i))}function Ql(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function tc(n){return n>0?1:n<0?-1:0}function tv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&U0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ua(n,t){return qe(n.prev,n,n.next)<0?qe(n,t,n.next)>=0&&qe(n,n.prev,t)>=0:qe(n,t,n.prev)<0||qe(n,n.next,t)<0}function ev(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function F0(n,t){let e=pf(n.i,n.x,n.y),i=pf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fm(n,t,e,i){let s=pf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var mf=class{static triangulate(t,e,i=2){return zx(t,e,i)}},js=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Om(t),Bm(i,t);let o=t.length;e.forEach(Om);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bm(i,e[l]);let a=mf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Om(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Oa=class n extends Te{constructor(t=new eo([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:iv,w,M=!1,A,b,x,y;if(g){w=g.getSpacedPoints(h),M=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,nt),b=new U,x=new U,y=new U}f||(m=0,d=0,p=0,v=0);let T=a.extractPoints(c),S=T.shape,C=T.holes;!js.isClockWise(S)&&(S=S.reverse());for(let nt=0,gt=C.length;nt<gt;nt++){let ft=C[nt];js.isClockWise(ft)&&(C[nt]=ft.reverse())}function P(nt){let ft=10000000000000001e-36,vt=nt[0];for(let dt=1;dt<=nt.length;dt++){let $t=dt%nt.length,Ft=nt[$t],se=Ft.x-vt.x,ue=Ft.y-vt.y,Wt=se*se+ue*ue,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(vt.x),Math.abs(vt.y)),Ve=ft*O*O;if(Wt<=Ve){nt.splice($t,1),dt--;continue}vt=Ft}}P(S),C.forEach(P);let D=C.length,k=S;for(let nt=0;nt<D;nt++){let gt=C[nt];S=S.concat(gt)}function H(nt,gt,ft){return gt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(gt,ft)}let F=S.length;function Y(nt,gt,ft){let vt,dt,$t,Ft=nt.x-gt.x,se=nt.y-gt.y,ue=ft.x-nt.x,Wt=ft.y-nt.y,O=Ft*Ft+se*se,Ve=Ft*Wt-se*ue;if(Math.abs(Ve)>Number.EPSILON){let fe=Math.sqrt(O),Ne=Math.sqrt(ue*ue+Wt*Wt),_t=gt.x-se/fe,$e=gt.y+Ft/fe,Zt=ft.x-Wt/Ne,ee=ft.y+ue/Ne,I=((Zt-_t)*Wt-(ee-$e)*ue)/(Ft*Wt-se*ue);vt=_t+Ft*I-nt.x,dt=$e+se*I-nt.y;let E=vt*vt+dt*dt;if(E<=2)return new ot(vt,dt);$t=Math.sqrt(E/2)}else{let fe=!1;Ft>Number.EPSILON?ue>Number.EPSILON&&(fe=!0):Ft<-Number.EPSILON?ue<-Number.EPSILON&&(fe=!0):Math.sign(se)===Math.sign(Wt)&&(fe=!0),fe?(vt=-se,dt=Ft,$t=Math.sqrt(O)):(vt=Ft,dt=se,$t=Math.sqrt(O/2))}return new ot(vt/$t,dt/$t)}let V=[];for(let nt=0,gt=k.length,ft=gt-1,vt=nt+1;nt<gt;nt++,ft++,vt++)ft===gt&&(ft=0),vt===gt&&(vt=0),V[nt]=Y(k[nt],k[ft],k[vt]);let et=[],ht,mt=V.concat();for(let nt=0,gt=D;nt<gt;nt++){let ft=C[nt];ht=[];for(let vt=0,dt=ft.length,$t=dt-1,Ft=vt+1;vt<dt;vt++,$t++,Ft++)$t===dt&&($t=0),Ft===dt&&(Ft=0),ht[vt]=Y(ft[vt],ft[$t],ft[Ft]);et.push(ht),mt=mt.concat(ht)}let K;if(m===0)K=js.triangulateShape(k,C);else{let nt=[],gt=[];for(let ft=0;ft<m;ft++){let vt=ft/m,dt=d*Math.cos(vt*Math.PI/2),$t=p*Math.sin(vt*Math.PI/2)+v;for(let Ft=0,se=k.length;Ft<se;Ft++){let ue=H(k[Ft],V[Ft],$t);Dt(ue.x,ue.y,-dt),vt===0&&nt.push(ue)}for(let Ft=0,se=D;Ft<se;Ft++){let ue=C[Ft];ht=et[Ft];let Wt=[];for(let O=0,Ve=ue.length;O<Ve;O++){let fe=H(ue[O],ht[O],$t);Dt(fe.x,fe.y,-dt),vt===0&&Wt.push(fe)}vt===0&&gt.push(Wt)}}K=js.triangulateShape(nt,gt)}let z=K.length,$=p+v;for(let nt=0;nt<F;nt++){let gt=f?H(S[nt],mt[nt],$):S[nt];M?(x.copy(A.normals[0]).multiplyScalar(gt.x),b.copy(A.binormals[0]).multiplyScalar(gt.y),y.copy(w[0]).add(x).add(b),Dt(y.x,y.y,y.z)):Dt(gt.x,gt.y,0)}for(let nt=1;nt<=h;nt++)for(let gt=0;gt<F;gt++){let ft=f?H(S[gt],mt[gt],$):S[gt];M?(x.copy(A.normals[nt]).multiplyScalar(ft.x),b.copy(A.binormals[nt]).multiplyScalar(ft.y),y.copy(w[nt]).add(x).add(b),Dt(y.x,y.y,y.z)):Dt(ft.x,ft.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let gt=nt/m,ft=d*Math.cos(gt*Math.PI/2),vt=p*Math.sin(gt*Math.PI/2)+v;for(let dt=0,$t=k.length;dt<$t;dt++){let Ft=H(k[dt],V[dt],vt);Dt(Ft.x,Ft.y,u+ft)}for(let dt=0,$t=C.length;dt<$t;dt++){let Ft=C[dt];ht=et[dt];for(let se=0,ue=Ft.length;se<ue;se++){let Wt=H(Ft[se],ht[se],vt);M?Dt(Wt.x,Wt.y+w[h-1].y,w[h-1].x+ft):Dt(Wt.x,Wt.y,u+ft)}}}rt(),Pt();function rt(){let nt=s.length/3;if(f){let gt=0,ft=F*gt;for(let vt=0;vt<z;vt++){let dt=K[vt];ge(dt[2]+ft,dt[1]+ft,dt[0]+ft)}gt=h+m*2,ft=F*gt;for(let vt=0;vt<z;vt++){let dt=K[vt];ge(dt[0]+ft,dt[1]+ft,dt[2]+ft)}}else{for(let gt=0;gt<z;gt++){let ft=K[gt];ge(ft[2],ft[1],ft[0])}for(let gt=0;gt<z;gt++){let ft=K[gt];ge(ft[0]+F*h,ft[1]+F*h,ft[2]+F*h)}}i.addGroup(nt,s.length/3-nt,0)}function Pt(){let nt=s.length/3,gt=0;ut(k,gt),gt+=k.length;for(let ft=0,vt=C.length;ft<vt;ft++){let dt=C[ft];ut(dt,gt),gt+=dt.length}i.addGroup(nt,s.length/3-nt,1)}function ut(nt,gt){let ft=nt.length;for(;--ft>=0;){let vt=ft,dt=ft-1;dt<0&&(dt=nt.length-1);for(let $t=0,Ft=h+m*2;$t<Ft;$t++){let se=F*$t,ue=F*($t+1),Wt=gt+vt+se,O=gt+dt+se,Ve=gt+dt+ue,fe=gt+vt+ue;pt(Wt,O,Ve,fe)}}}function Dt(nt,gt,ft){l.push(nt),l.push(gt),l.push(ft)}function ge(nt,gt,ft){Ht(nt),Ht(gt),Ht(ft);let vt=s.length/3,dt=_.generateTopUV(i,s,vt-3,vt-2,vt-1);Kt(dt[0]),Kt(dt[1]),Kt(dt[2])}function pt(nt,gt,ft,vt){Ht(nt),Ht(gt),Ht(vt),Ht(gt),Ht(ft),Ht(vt);let dt=s.length/3,$t=_.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);Kt($t[0]),Kt($t[1]),Kt($t[3]),Kt($t[1]),Kt($t[2]),Kt($t[3])}function Ht(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Kt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ff[s.type]().fromJSON(s)),new n(i,t.options)}},iv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(f,1-p),new ot(v,1-g)]:[new ot(a,1-l),new ot(h,1-u),new ot(d,1-p),new ot(m,1-g)]}};function sv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var io=class n extends Mc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var hi=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let w=0;w<c;w++){let M=w*u-r;p.push(M,-_,0),v.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,M=_+c*(g+1),A=_+1+c*(g+1),b=_+1+c*g;d.push(w,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class n extends Te{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new ot;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let _=g+m,w=_,M=_+i+1,A=_+i+2,b=_+1;a.push(w,M,b),a.push(M,A,b)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fn=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,M=o+w*a,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let T=y/e,S=s+T*r;u.x=-b*Math.cos(S),u.y=A,u.z=b*Math.sin(S),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let w=h[g][_+1],M=h[g][_],A=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&d.push(w,M,b),(g!==i-1||l<Math.PI)&&d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(km(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(km(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function On(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function km(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Ei={clone:hr,merge:On},ov=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ov,this.fragmentShader=av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=rv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ir=class extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rc=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ic=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hf:r=t,a=2*e-i;break;case uf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hf:o=t,l=2*i-e;break;case uf:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+_*o[c+A]+w*o[l+A]+M*o[u+A];return r}},Pc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Lc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dc=class extends Rs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,_=u[g],w=u[g+1],M=t*f+p*2,A=h[M],b=h[M+1],x=cv(i,e,_,A,s);r[p]=O0(x,v,w,b,m)}return r}};function O0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function lv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function cv(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=O0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=lv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ec(t.settings)&&(i.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case lf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return lf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ec(this.settings)&&(zm(this.settings.inTangents,t),zm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ec(this.settings)&&(Hm(this.settings.inTangents,t),Hm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=mc;var Cs=class extends ii{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=pa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Nc.prototype.ValueTypeName="color";var Uc=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Uc.prototype.ValueTypeName="number";var Fc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ba=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ii{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=pa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="vector";var Bc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new Bc,kc=class{constructor(t){this.manager=t!==void 0?t:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},za=class extends ka{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},of=new te,Gm=new U,Vm=new U,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gm),Vm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(of,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(of)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nc=new U,ic=new je,Ui=new U,Ha=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new U,Wm=new ot,Xm=new ot,Nn=class extends Ha{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Iu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Wm,Xm),e.subVectors(Xm,Wm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Iu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sr=class extends Ha{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gf=class extends zc{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rr=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,kr=1,ro=class extends Un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Br,kr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(Br,kr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(Br,kr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(Br,kr,t,e);a.layers=this.layers,this.add(a);let l=new Nn(Br,kr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(Br,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Hc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hv.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hv(){this._document.hidden===!1&&this.reset()}var Yf="\\[\\]\\.:\\/",uv=new RegExp("["+Yf+"]","g"),Zf="[^"+Yf+"]",fv="[^"+Yf.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",Zf),pv=/(WCOD+)?/.source.replace("WCOD",fv),mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),xv=new RegExp("^"+dv+pv+mv+gv+"$"),vv=["material","materials","bones","map"],sc=["__proto__","constructor","prototype"],xf=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(t){let e=xv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sc.includes(i)||sc.includes(e.objectIndex)||sc.includes(s)||sc.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=xf;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mw=new Float32Array(1);var td=class td{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};td.prototype.isMatrix2=!0;var vf=td;function Jf(n,t,e,i){let s=_v(i);switch(e){case Bf:return n*t;case co:return n*t/s.components*s.byteLength;case Yc:return n*t/s.components*s.byteLength;case Ds:return n*t*2/s.components*s.byteLength;case Zc:return n*t*2/s.components*s.byteLength;case kf:return n*t*3/s.components*s.byteLength;case fi:return n*t*4/s.components*s.byteLength;case Jc:return n*t*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(n,16)*Math.max(t,8)/4;case $c:case jc:return Math.max(n,8)*Math.max(t,8)/2;case th:case eh:case ih:case sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nh:case $a:case rh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _h:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case yh:case Mh:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sh:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ka:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(n){switch(n){case $n:case Nf:return{byteLength:1,components:1};case lo:case Uf:case dn:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ti:case Wc:case Fn:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function og(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tv(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Av=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$v=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,w_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ty=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ly=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ny=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:Ev,alphahash_pars_fragment:Av,alphamap_fragment:Rv,alphamap_pars_fragment:Cv,alphatest_fragment:Iv,alphatest_pars_fragment:Pv,aomap_fragment:Lv,aomap_pars_fragment:Dv,batching_pars_vertex:Nv,batching_vertex:Uv,begin_vertex:Fv,beginnormal_vertex:Ov,bsdfs:Bv,iridescence_fragment:kv,bumpmap_pars_fragment:zv,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:Gv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Wv,color_fragment:Xv,color_pars_fragment:qv,color_pars_vertex:Yv,color_vertex:Zv,common:Jv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Kv,displacementmap_vertex:jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:t_,colorspace_fragment:e_,colorspace_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:s_,envmap_pars_fragment:r_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:x_,envmap_vertex:a_,fog_vertex:l_,fog_pars_vertex:c_,fog_fragment:h_,fog_pars_fragment:u_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:d_,lights_lambert_fragment:p_,lights_lambert_pars_fragment:m_,lights_pars_begin:g_,lights_toon_fragment:v_,lights_toon_pars_fragment:__,lights_phong_fragment:y_,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:S_,lights_fragment_begin:w_,lights_fragment_maps:T_,lights_fragment_end:E_,lightprobes_pars_fragment:A_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:I_,logdepthbuf_vertex:P_,map_fragment:L_,map_pars_fragment:D_,map_particle_fragment:N_,map_particle_pars_fragment:U_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:O_,morphinstance_vertex:B_,morphcolor_vertex:k_,morphnormal_vertex:z_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:V_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:j_,opaque_fragment:Q_,packing:ty,premultiplied_alpha_fragment:ey,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:fy,skinning_vertex:dy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:vy,transmission_fragment:_y,transmission_pars_fragment:yy,uv_pars_fragment:My,uv_pars_vertex:by,uv_vertex:Sy,worldpos_vertex:wy,background_vert:Ty,background_frag:Ey,backgroundCube_vert:Ay,backgroundCube_frag:Ry,cube_vert:Cy,cube_frag:Iy,depth_vert:Py,depth_frag:Ly,distance_vert:Dy,distance_frag:Ny,equirect_vert:Uy,equirect_frag:Fy,linedashed_vert:Oy,linedashed_frag:By,meshbasic_vert:ky,meshbasic_frag:zy,meshlambert_vert:Hy,meshlambert_frag:Gy,meshmatcap_vert:Vy,meshmatcap_frag:Wy,meshnormal_vert:Xy,meshnormal_frag:qy,meshphong_vert:Yy,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:$y,meshtoon_vert:Ky,meshtoon_frag:jy,points_vert:Qy,points_frag:tM,shadow_vert:eM,shadow_frag:nM,sprite_vert:iM,sprite_frag:sM},tl=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jr(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:rs});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=an),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ph=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ro(1,10,null),this._boxMesh=new he(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===os||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=z0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lh(n,t,e){return new tl(n,{minFilter:Gi,generateMipmaps:t,type:dn,colorSpace:ma,depthBuffer:e})}function fo(n,t,e){return new Be({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:En,blending:rs,depthTest:!1,depthWrite:!1})}function k0(n){return fo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function z0(n){return fo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rM=256,H0=256,oM=512,id=class{constructor(t){this._cubeMapGenerator=new Ph(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ah(6/r),16),rM),a=Math.min(2*o,H0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Lh(o,!1,!1),i.texture.minFilter=an);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=aM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===os||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ah(s),H0),oM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function aM(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xi={basic:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:On([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:On([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:On([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:On([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:On([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:On([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:On([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:On([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:On([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:On([At.common,At.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:On([At.lights,At.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Xi.physical={uniforms:On([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ch={r:0,b:0,g:0},lM=new te,ag=new ne;ag.set(-1,0,0,0,1,0,0,0,1);function cM(n,t,e,i,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===os||x===Ls||x===Wa||x===Xa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new id(n)),x.renderTarget=p.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(A){let b=!1,x=v(A);x===null?w(o,a):x&&x.isColor&&(w(x,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new he(new jr(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:hr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lM.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ag),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new he(new hi(2,2),new Be({name:"BackgroundMaterial",uniforms:hr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,b){A.getRGB(Ch,qf(n)),e.buffers.color.setClear(Ch.r,Ch.g,Ch.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:_,dispose:M}}function hM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,L,P,D,k){let H=!1,F=u(C,D,P,L);r!==F&&(r=F,c(r.object)),H=d(C,D,P,k),H&&p(C,D,P,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(C,L,P,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,L,P,D){let k=D.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let F=C.isInstancedMesh===!0?C.id:0,Y=H[F];Y===void 0&&(Y={},H[F]=Y);let V=Y[P.id];V===void 0&&(V={},Y[P.id]=V);let et=V[k];return et===void 0&&(et=f(l()),V[k]=et),et}function f(C){let L=[],P=[],D=[];for(let k=0;k<e;k++)L[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,L,P,D){let k=r.attributes,H=L.attributes,F=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let ht=k[V],mt=H[V];if(mt===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(C,L,P,D){let k={},H=L.attributes,F=0,Y=P.getAttributes();for(let V in Y)if(Y[V].location>=0){let ht=H[V];ht===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor));let mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),k[V]=mt,F++}r.attributes=k,r.attributesNum=F,r.index=D}function v(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),k[C]!==L&&(n.vertexAttribDivisor(C,L),k[C]=L)}function _(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==C[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function w(C,L,P,D,k,H,F){F===!0?n.vertexAttribIPointer(C,L,P,k,H):n.vertexAttribPointer(C,L,P,D,k,H)}function M(C,L,P,D){v();let k=D.attributes,H=P.getAttributes(),F=L.defaultAttributeValues;for(let Y in H){let V=H[Y];if(V.location>=0){let et=k[Y];if(et===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(et=C.instanceColor)),et!==void 0){let ht=et.normalized,mt=et.itemSize,K=t.get(et);if(K===void 0)continue;let z=K.buffer,$=K.type,rt=K.bytesPerElement,Pt=$===n.INT||$===n.UNSIGNED_INT||et.gpuType===Wc;if(et.isInterleavedBufferAttribute){let ut=et.data,Dt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ge=et.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt,ut.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt);n.bindBuffer(n.ARRAY_BUFFER,z);for(let pt=0;pt<V.locationSize;pt++)w(V.location+pt,mt/V.locationSize,$,ht,Dt*rt,(ge+mt/V.locationSize*pt)*rt,Pt)}else{if(et.isInstancedBufferAttribute){for(let ut=0;ut<V.locationSize;ut++)g(V.location+ut,et.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<V.locationSize;ut++)m(V.location+ut);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ut=0;ut<V.locationSize;ut++)w(V.location+ut,mt/V.locationSize,$,ht,mt*rt,mt/V.locationSize*ut*rt,Pt)}}else if(F!==void 0){let ht=F[Y];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(V.location,ht);break;case 3:n.vertexAttrib3fv(V.location,ht);break;case 4:n.vertexAttrib4fv(V.location,ht);break;default:n.vertexAttrib1fv(V.location,ht)}}}}_()}function A(){T();for(let C in i){let L=i[C];for(let P in L){let D=L[P];for(let k in D){let H=D[k];for(let F in H)h(H[F].object),delete H[F];delete D[k]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let P in L){let D=L[P];for(let k in D){let H=D[k];for(let F in H)h(H[F].object),delete H[F];delete D[k]}}delete i[C.id]}function x(C){for(let L in i){let P=i[L];for(let D in P){let k=P[D];if(k[C.id]===void 0)continue;let H=k[C.id];for(let F in H)h(H[F].object),delete H[F];delete k[C.id]}}}function y(C){for(let L in i){let P=i[L],D=C.isInstancedMesh===!0?C.id:0,k=P[D];if(k!==void 0){for(let H in k){let F=k[H];for(let Y in F)h(F[Y].object),delete F[Y];delete k[H]}delete P[D],Object.keys(P).length===0&&delete i[L]}}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function uM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==fi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==$n&&x!==Fn&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:b}}function dM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Mi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,M=g.clippingState||null;l.value=M,M=h(p,f,w,d);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=d;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var G0=256,pM=3,mM=20,lg=256,cg=16,gM=3,xM=new U,vM=new Rt,uo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ph(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=xM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(vM));let m=new ro(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(G0,Ah(t))}_fromTexture(t,e){t.mapping===os||t.mapping===Ls?this._setSize(t.image.length===0?G0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Lh(t,!1,!1),i=Math.log2(t)-pM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_M(),this._integrationMaterial=yM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(lg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=MM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function _M(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yM(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MM(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Wa||d===Xa)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new tl(p.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Wa||d===Xa,v=d===os||d===Ls;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new uo(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new uo(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Wa?f.mapping=os:d===Xa&&(f.mapping=Ls),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function SM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function wM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?Jr:ws,M=new w(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,T=0;y<_;y+=3){let S=x[y+0],C=x[y+1],L=x[y+2];A[T++]=S,A[T++]=C,A[T++]=C,A[T++]=L,A[T++]=L,A[T++]=S}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){let T=x+0,S=x+1,C=x+2;A[y++]=T,A[y++]=S,A[y++]=S,A[y++]=C,A[y++]=C,A[y++]=T}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function TM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function EM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function AM(n,t,e){let i=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*u),x=new _a(b,M,A,u);x.type=Fn,x.needsUpdate=!0;let y=w*4;for(let S=0;S<u;S++){let C=m[S],L=g[S],P=_[S],D=M*A*4*S;for(let k=0;k<C.count;k++){let H=k*y;d===!0&&(s.fromBufferAttribute(C,k),b[D+H+0]=s.x,b[D+H+1]=s.y,b[D+H+2]=s.z,b[D+H+3]=0),p===!0&&(s.fromBufferAttribute(L,k),b[D+H+4]=s.x,b[D+H+5]=s.y,b[D+H+6]=s.z,b[D+H+7]=0),v===!0&&(s.fromBufferAttribute(P,k),b[D+H+8]=s.x,b[D+H+9]=s.y,b[D+H+10]=s.z,b[D+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ot(M,A)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function RM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var CM={[Tf]:"LINEAR_TONE_MAPPING",[Ef]:"REINHARD_TONE_MAPPING",[Af]:"CINEON_TONE_MAPPING",[Rf]:"ACES_FILMIC_TONE_MAPPING",[If]:"AGX_TONE_MAPPING",[Pf]:"NEUTRAL_TONE_MAPPING",[Cf]:"CUSTOM_TONE_MAPPING"};function IM(n,t,e,i,s,r){let o=new Qe(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,u),d=new sr(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],M=!1,A=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<w.length;y++){let T=w[y];T.setSize&&T.setSize(b,x)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let x=o.width,y=o.height;w.length>0&&a===null&&(a=new Qe(x,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(x,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ss(x,y),r===!0&&(c.format=Vi,c.type=cr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(x,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===ui&&w.length===0)return!1;if(_=x,x!==null){let y=x.width,T=x.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let T=o,S=a;for(let C=0;C<w.length;C++){let L=w[C];L.enabled!==!1&&(L.render(b,S,T,y),L.needsSwap!==!1&&(T=S,S=S===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Me.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let C=CM[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(_),b.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hg=new Xn,ug=new ss(1,1),fg=new Aa(1),dg=new _a,pg=new _c,mg=new Ta,V0=[],W0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function po(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nh(n,t){let e=W0[t];e===void 0&&(e=new Int32Array(t),W0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function PM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2fv(this.addr,t),mn(e,t)}}function DM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;n.uniform3fv(this.addr,t),mn(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4fv(this.addr,t),mn(e,t)}}function UM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;Y0.set(i),n.uniformMatrix2fv(this.addr,!1,Y0),mn(e,i)}}function FM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;q0.set(i),n.uniformMatrix3fv(this.addr,!1,q0),mn(e,i)}}function OM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),mn(e,i)}}function BM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2iv(this.addr,t),mn(e,t)}}function zM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3iv(this.addr,t),mn(e,t)}}function HM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4iv(this.addr,t),mn(e,t)}}function GM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function VM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;n.uniform2uiv(this.addr,t),mn(e,t)}}function WM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;n.uniform3uiv(this.addr,t),mn(e,t)}}function XM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;n.uniform4uiv(this.addr,t),mn(e,t)}}function Uh(n){return n.version===0&&(n.compareFunction=Gf,n.needsUpdate=!0),n}function qM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Uh(ug):r=hg,e.setTexture2D(t||r,s)}function YM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pg,s)}function ZM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Uh(fg):r=mg,e.setTextureCube(t||r,s)}function JM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dg,s)}function $M(n){switch(n){case 5126:return PM;case 35664:return LM;case 35665:return DM;case 35666:return NM;case 35674:return UM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return kM;case 35668:case 35672:return zM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return VM;case 36295:return WM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}function KM(n,t){n.uniform1fv(this.addr,t)}function jM(n,t){let e=po(t,this.size,2);n.uniform2fv(this.addr,e)}function QM(n,t){let e=po(t,this.size,3);n.uniform3fv(this.addr,e)}function t2(n,t){let e=po(t,this.size,4);n.uniform4fv(this.addr,e)}function e2(n,t){let e=po(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function n2(n,t){let e=po(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function i2(n,t){let e=po(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function s2(n,t){n.uniform1iv(this.addr,t)}function r2(n,t){n.uniform2iv(this.addr,t)}function o2(n,t){n.uniform3iv(this.addr,t)}function a2(n,t){n.uniform4iv(this.addr,t)}function l2(n,t){n.uniform1uiv(this.addr,t)}function c2(n,t){n.uniform2uiv(this.addr,t)}function h2(n,t){n.uniform3uiv(this.addr,t)}function u2(n,t){n.uniform4uiv(this.addr,t)}function f2(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Uh(ug):o=hg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function d2(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pg,r[o])}function p2(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Uh(fg):o=mg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function m2(n,t,e){let i=this.cache,s=t.length,r=Nh(e,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dg,r[o])}function g2(n){switch(n){case 5126:return KM;case 35664:return jM;case 35665:return QM;case 35666:return t2;case 35674:return e2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return l2;case 36294:return c2;case 36295:return h2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return p2;case 36289:case 36303:case 36311:case 36292:return m2}}var sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$M(e.type)}},rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g2(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Z0(n,t){n.seq.push(t),n.map[t.id]=t}function x2(n,t,e){let i=n.name,s=i.length;for(ed.lastIndex=0;;){let r=ed.exec(i),o=ed.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Z0(e,c===void 0?new sd(a,n,t):new rd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new od(a),Z0(e,u)),e=u}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);x2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function J0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v2=37297,_2=0;function y2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $0=new ne;function M2(n){Me._getMatrix($0,Me.workingColorSpace,n);let t=`mat3( ${$0.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function K0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y2(n.getShaderSource(t),a)}else return r}function b2(n,t){let e=M2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S2={[Tf]:"Linear",[Ef]:"Reinhard",[Af]:"Cineon",[Rf]:"ACESFilmic",[If]:"AgX",[Pf]:"Neutral",[Cf]:"Custom"};function w2(n,t){let e=S2[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ih=new U;function T2(){Me.getLuminanceCoefficients(Ih);let n=Ih.x.toFixed(4),t=Ih.y.toFixed(4),e=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function A2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function R2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qa(n){return n!==""}function j0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Q0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(C2,I2)}function I2(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ad(e)}var P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(n){return n.replace(P2,L2)}function L2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D2={[or]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function N2(n){return D2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U2={[Ls]:"ENVMAP_MODE_REFRACTION"};function F2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O2={[wf]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function B2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":O2[n.combine]||"ENVMAP_BLENDING_NONE"}function k2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F2(e),u=B2(e),f=E2(e),d=A2(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(v=[eg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[eg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?ae.tonemapping_pars_fragment:"",e.toneMapping!==ui?w2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,b2("linearToOutputTexel",e.outputColorSpace),T2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=ad(o),o=j0(o,e),o=Q0(o,e),a=ad(a),a=j0(a,e),a=Q0(a,e),o=tg(o),a=tg(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,w=g+m+a,M=J0(s,s.VERTEX_SHADER,_),A=J0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(S){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",D=C.trim(),k=L.trim(),H=P.trim(),F=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,A);else{let V=K0(s,M,"vertex"),et=K0(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+V+`
`+et)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(k===""||H==="")&&(Y=!1);Y&&(S.diagnostics={runnable:F,programLog:D,vertexShader:{log:k,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new ho(s,p),y=R2(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,v2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var z2=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cd(t),e.set(t,i)),i}},cd=class{constructor(t){this.id=z2++,this.code=t,this.usedTimes=0}};function H2(n){return n===Ds||n===$a||n===Ka}function G2(n,t,e,i,s,r){let o=new ya,a=new ld,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,T,S,C,L){let P=S.fog,D=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||k,H),Y=f[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let et=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ht=et!==void 0?et.length:0,mt=0;D.morphAttributes.position!==void 0&&(mt=1),D.morphAttributes.normal!==void 0&&(mt=2),D.morphAttributes.color!==void 0&&(mt=3);let K,z,$,rt;if(Y){let It=Xi[Y];K=It.vertexShader,z=It.fragmentShader}else{K=x.vertexShader,z=x.fragmentShader;let It=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,It,oe),$=It.id,rt=oe.id}let Pt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,pt=!!x.map,Ht=!!x.matcap,Kt=!!F,nt=Kt&&F.isPMREMTexture===!0,gt=!!x.aoMap,ft=!!x.lightMap,vt=!!x.bumpMap&&x.wireframe===!1,dt=!!x.normalMap,$t=!!x.displacementMap,Ft=!!x.emissiveMap,se=!!x.metalnessMap,ue=!!x.roughnessMap,Wt=x.anisotropy>0,O=x.clearcoat>0,Ve=x.diffuseRoughness>0,fe=x.dispersion>0,Ne=x.retroreflectivity>0,_t=x.iridescence>0,$e=x.sheen>0,Zt=x.transmission>0,ee=Wt&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,at=Ve&&!!x.diffuseRoughnessMap,it=_t&&!!x.iridescenceMap,yt=_t&&!!x.iridescenceThicknessMap,bt=$e&&!!x.sheenColorMap,Q=$e&&!!x.sheenRoughnessMap,tt=!!x.specularMap,Mt=!!x.specularColorMap,Ut=!!x.specularIntensityMap,N=Zt&&!!x.transmissionMap,j=Zt&&!!x.thicknessMap,lt=!!x.gradientMap,xt=!!x.alphaMap,Et=x.alphaTest>0,Ct=!!x.alphaHash,jt=!!x.extensions,ct=ui;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let re=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Gt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:K,fragmentShader:z,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Ht,envMap:Kt,envMapMode:Kt&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?re.length-1:null,envMapSize:nt?re[0].width:null,aoMap:gt,lightMap:ft,bumpMap:vt,normalMap:dt,displacementMap:$t,emissiveMap:Ft,normalMapObjectSpace:dt&&x.normalMapType===v0,normalMapTangentSpace:dt&&x.normalMapType===Eh,packedNormalMap:dt&&x.normalMapType===Eh&&H2(x.normalMap.format),metalnessMap:se,roughnessMap:ue,anisotropy:Wt,anisotropyMap:ee,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ve,diffuseRoughnessMap:at,dispersion:fe,retroreflection:Ne,iridescence:_t,iridescenceMap:it,iridescenceThicknessMap:yt,sheen:$e,sheenColorMap:bt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:Mt,specularIntensityMap:Ut,transmission:Zt,transmissionMap:N,thicknessMap:j,gradientMap:lt,opaque:x.transparent===!1&&x.blending===ao&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:Ct,combine:x.combine,mapUv:pt&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:ft&&d(x.lightMap.channel),bumpMapUv:vt&&d(x.bumpMap.channel),normalMapUv:dt&&d(x.normalMap.channel),displacementMapUv:$t&&d(x.displacementMap.channel),emissiveMapUv:Ft&&d(x.emissiveMap.channel),metalnessMapUv:se&&d(x.metalnessMap.channel),roughnessMapUv:ue&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:Mt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ut&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:xt&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(dt||Wt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(pt||xt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)y.push(T),y.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let y=f[x.type],T;if(y){let S=Xi[y];T=Ei.clone(S.uniforms)}else T=x.uniforms;return T}function w(x,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new k2(n,y,x,s),c.push(T),h.set(y,T)),T}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function V2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ng(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ig(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=a(f,d,p,v,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,v,m,g){let _=a(f,d,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||W2),i.length>1&&i.sort(d||ng),s.length>1&&s.sort(d||ng)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function X2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ig,n.set(i,[o])):s>=r.length?(o=new ig,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function q2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Rt};break;case"SpotLight":e={position:new U,direction:new U,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Y2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z2=0;function J2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $2(n){let t=new q2,e=Y2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new te,o=new te;function a(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,w=0,M=0,A=0,b=0,x=0,y=0,T=0;c.sort(J2);for(let C=0,L=c.length;C<L;C++){let P=c[C],D=P.color,k=P.intensity,H=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ds?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,et=e.get(P);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=et,i.sunShadowMap[p]=F;let ht=V.getViewportCount();for(let mt=0;mt<ht;mt++)i.sunShadowMatrix[v+mt]=V.getMatrix(mt),i.sunShadowCascade[v+mt]=V._cascadeData[mt];v+=ht,p++}i.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,et=e.get(P);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=Y,m++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(D).multiplyScalar(k),Y.distance=H,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[_]=Y;let V=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,V.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=V.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=F,x++}_++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(D).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=Y,w++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let V=P.shadow,et=e.get(P);et.shadowIntensity=V.intensity,et.shadowBias=V.bias,et.shadowNormalBias=V.normalBias,et.shadowRadius=V.radius,et.shadowMapSize=V.mapSize,et.shadowCameraNear=V.camera.near,et.shadowCameraFar=V.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=Y,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let S=i.hash;(S.sunLength!==d||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==_||S.rectAreaLength!==w||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==A||S.numPointShadows!==b||S.numSpotShadows!==x||S.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,S.sunLength=d,S.directionalLength=m,S.pointLength=g,S.spotLength=_,S.rectAreaLength=w,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=A,S.numPointShadows=b,S.numSpotShadows=x,S.numSpotMaps=y,i.version=Z2++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function sg(n){let t=new $2(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sg(n),t.set(s,[a])):r>=o.length?(a=new sg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],eb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rg=new te,ja=new U,nd=new U;function nb(n,t,e){let i=new Es,s=new ot,r=new ot,o=new we,a=new Rc,l=new Cc,c={},h=e.maxTextureSize,u={[Ps]:En,[En]:Ps,[ke]:ke},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:j2,fragmentShader:Q2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(b,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Zm&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let T=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(rs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let H=b[D],F=H.shadow;if(F===void 0){Yt("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===oo){if(H.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Qe(s.x,s.y,{format:Ds,type:dn,minFilter:an,magFilter:an,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new ss(s.x,s.y,Fn),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=Bi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye}else H.isPointLight?(F.map=new tl(s.x),F.map.depthTexture=new Aa(s.x,Ti)):(F.map=new Qe(s.x,s.y),F.map.depthTexture=new ss(s.x,s.y,Ti)),F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=Bi,this.type===or?(F.map.depthTexture.compareFunction=V?Hf:zf,F.map.depthTexture.minFilter=an,F.map.depthTexture.magFilter=an):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let et=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();H.isPointLight!==!0&&F.updateMatrices(H,y);let ht=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let mt=0;mt<et;mt++){let K=F.getCamera(mt);if(H.isPointLight){let z=F.camera,$=F.matrix,rt=H.distance||z.far;rt!==z.far&&(z.far=rt,z.updateProjectionMatrix()),ja.setFromMatrixPosition(H.matrixWorld),z.position.copy(ja),nd.copy(z.position),nd.add(tb[mt]),z.up.copy(eb[mt]),z.lookAt(nd),z.updateMatrixWorld(),$.makeTranslation(-ja.x,-ja.y,-ja.z),rg.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(rg,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,mt),n.clear();else{mt===0&&(n.setRenderTarget(F.map),n.clear());let z=F.getViewport(mt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o)}i=F.getFrustum(mt),M(x,y,K,H,ht,this.type)}F.isPointLightShadow!==!0&&this.type===oo&&_(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,C)};function _(b,x){let y=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qe(s.x,s.y,{format:Ds,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,y,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,y,d,v,null)}function w(b,x,y,T){let S=null,C=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=S.uuid,P=x.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let k=D[P];k===void 0&&(k=S.clone(),D[P]=k,x.addEventListener("dispose",A)),S=k}if(S.visible=x.visible,S.wireframe=x.wireframe,T===oo?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:u[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=y}return S}function M(b,x,y,T,S,C){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===oo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let D=t.update(b),k=b.material;if(Array.isArray(k)){let H=D.groups;for(let F=0,Y=H.length;F<Y;F++){let V=H[F],et=k[V.materialIndex];if(et&&et.visible){let ht=w(b,et,T,C);b.onBeforeShadow(n,b,x,y,D,ht,V),n.renderBufferDirect(y,null,D,ht,b,V),b.onAfterShadow(n,b,x,y,D,ht,V)}}}else if(k.visible){let H=w(b,k,T,C);b.onBeforeShadow(n,b,x,y,D,H,null),n.renderBufferDirect(y,null,D,H,b,null),b.onAfterShadow(n,b,x,y,D,H,null)}}let P=b.children;for(let D=0,k=P.length;D<k;D++)M(P[D],x,y,T,S,C)}function A(b){b.target.removeEventListener("dispose",A);for(let y in c){let T=c[y],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function ib(n,t){function e(){let N=!1,j=new we,lt=null,xt=new we(0,0,0,0);return{setMask:function(Et){lt!==Et&&!N&&(n.colorMask(Et,Et,Et,Et),lt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Ct,jt,ct,re){re===!0&&(Et*=ct,Ct*=ct,jt*=ct),j.set(Et,Ct,jt,ct),xt.equals(j)===!1&&(n.clearColor(Et,Ct,jt,ct),xt.copy(j))},reset:function(){N=!1,lt=null,xt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,lt=null,xt=null,Et=null;return{setReversed:function(Ct){if(j!==Ct){let jt=t.get("EXT_clip_control");Ct?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;let ct=Et;Et=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(Ct){Ct?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(Ct){lt!==Ct&&!N&&(n.depthMask(Ct),lt=Ct)},setFunc:function(Ct){if(j&&(Ct=R0[Ct]),xt!==Ct){switch(Ct){case ac:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case hc:n.depthFunc(n.EQUAL);break;case uc:n.depthFunc(n.GEQUAL);break;case fc:n.depthFunc(n.GREATER);break;case dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,j&&(Ct=1-Ct),n.clearDepth(Ct))},reset:function(){N=!1,lt=null,xt=null,Et=null,j=!1}}}function s(){let N=!1,j=null,lt=null,xt=null,Et=null,Ct=null,jt=null,ct=null,re=null;return{setTest:function(Gt){N||(Gt?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Gt){j!==Gt&&!N&&(n.stencilMask(Gt),j=Gt)},setFunc:function(Gt,It,oe){(lt!==Gt||xt!==It||Et!==oe)&&(n.stencilFunc(Gt,It,oe),lt=Gt,xt=It,Et=oe)},setOp:function(Gt,It,oe){(Ct!==Gt||jt!==It||ct!==oe)&&(n.stencilOp(Gt,It,oe),Ct=Gt,jt=It,ct=oe)},setLocked:function(Gt){N=Gt},setClear:function(Gt){re!==Gt&&(n.clearStencil(Gt),re=Gt)},reset:function(){N=!1,j=null,lt=null,xt=null,Et=null,Ct=null,jt=null,ct=null,re=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,A=null,b=null,x=null,y=new Rt(0,0,0),T=0,S=!1,C=null,L=null,P=null,D=null,k=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let et=null,ht={},mt=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),z=new we().fromArray(mt),$=new we().fromArray(K);function rt(N,j,lt,xt){let Et=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(N,Ct),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<lt;jt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(j+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return Ct}let Pt={};Pt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Hr),dt(!1),$t(_f),ut(n.CULL_FACE),ft(rs);function ut(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ge(N,j){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===j&&f[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),f[n.DRAW_FRAMEBUFFER]=j,f[n.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(n.bindFramebuffer(N,j),f[N]=j,!0)}function pt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function Ht(N,j){let lt=p,xt=!1;if(N){lt=d.get(j),lt===void 0&&(lt=[],d.set(j,lt));let Et=N.textures;if(lt.length!==Et.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,jt=Et.length;Ct<jt;Ct++)lt[Ct]=n.COLOR_ATTACHMENT0+Ct;lt.length=Et.length,xt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(lt)}function Kt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let nt={[lr]:n.FUNC_ADD,[$m]:n.FUNC_SUBTRACT,[Km]:n.FUNC_REVERSE_SUBTRACT};nt[jm]=n.MIN,nt[Qm]=n.MAX;let gt={[t0]:n.ZERO,[e0]:n.ONE,[n0]:n.SRC_COLOR,[bf]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[o0]:n.DST_COLOR,[s0]:n.DST_ALPHA,[i0]:n.ONE_MINUS_SRC_COLOR,[Sf]:n.ONE_MINUS_SRC_ALPHA,[a0]:n.ONE_MINUS_DST_COLOR,[r0]:n.ONE_MINUS_DST_ALPHA,[c0]:n.CONSTANT_COLOR,[h0]:n.ONE_MINUS_CONSTANT_COLOR,[u0]:n.CONSTANT_ALPHA,[f0]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(N,j,lt,xt,Et,Ct,jt,ct,re,Gt){if(N===rs){m===!0&&(Dt(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),N!==Jm){if(N!==g||Gt!==S){if((_!==lr||A!==lr)&&(n.blendEquation(n.FUNC_ADD),_=lr,A=lr),Gt)switch(N){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.ONE,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yf:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}w=null,M=null,b=null,x=null,y.set(0,0,0),T=0,g=N,S=Gt}return}Et=Et||j,Ct=Ct||lt,jt=jt||xt,(j!==_||Et!==A)&&(n.blendEquationSeparate(nt[j],nt[Et]),_=j,A=Et),(lt!==w||xt!==M||Ct!==b||jt!==x)&&(n.blendFuncSeparate(gt[lt],gt[xt],gt[Ct],gt[jt]),w=lt,M=xt,b=Ct,x=jt),(ct.equals(y)===!1||re!==T)&&(n.blendColor(ct.r,ct.g,ct.b,re),y.copy(ct),T=re),g=N,S=!1}function vt(N,j){N.side===ke?Dt(n.CULL_FACE):ut(n.CULL_FACE);let lt=N.side===En;j&&(lt=!lt),dt(lt),N.blending===ao&&N.transparent===!1?ft(rs):ft(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function $t(N){N!==qm?(ut(n.CULL_FACE),N!==L&&(N===_f?n.cullFace(n.BACK):N===Ym?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),L=N}function Ft(N){N!==P&&(F&&n.lineWidth(N),P=N)}function se(N,j,lt){N?(ut(n.POLYGON_OFFSET_FILL),(D!==j||k!==lt)&&(D=j,k=lt,o.getReversed()&&(j=-j,lt=-lt),n.polygonOffset(j,lt))):Dt(n.POLYGON_OFFSET_FILL)}function ue(N){N?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function Wt(N){N===void 0&&(N=n.TEXTURE0+H-1),et!==N&&(n.activeTexture(N),et=N)}function O(N,j,lt){lt===void 0&&(et===null?lt=n.TEXTURE0+H-1:lt=et);let xt=ht[lt];xt===void 0&&(xt={type:void 0,texture:void 0},ht[lt]=xt),(xt.type!==N||xt.texture!==j)&&(et!==lt&&(n.activeTexture(lt),et=lt),n.bindTexture(N,j||Pt[N]),xt.type=N,xt.texture=j)}function Ve(){let N=ht[et];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function _t(){try{n.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function $e(){try{n.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function I(){try{n.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function yt(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function bt(N){z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function Q(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function tt(N,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let xt=lt.get(N);xt===void 0&&(xt=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,xt,xt),lt.set(N,xt))}function Mt(N,j,lt){let Et=c.get(j).get(N);l[Et]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,lt),l[Et]=lt)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ht={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,A=null,b=null,x=null,y=new Rt(0,0,0),T=0,S=!1,C=null,L=null,P=null,D=null,k=null,z.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Dt,bindFramebuffer:ge,getBoundFramebuffer:pt,drawBuffers:Ht,useProgram:Kt,setBlending:ft,setMaterial:vt,setFlipSided:dt,setCullFace:$t,setLineWidth:Ft,setPolygonOffset:se,setScissorTest:ue,activeTexture:Wt,bindTexture:O,unbindTexture:Ve,compressedTexImage2D:fe,compressedTexImage3D:Ne,texImage2D:W,texImage3D:at,pixelStorei:yt,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:E,texSubImage2D:_t,texSubImage3D:$e,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ee,scissor:bt,viewport:Q,reset:Ut}}function sb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):xa("canvas")}function _(I,E,W){let at=1,it=ee(I);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let yt=Math.floor(at*it.width),bt=Math.floor(at*it.height);f===void 0&&(f=g(yt,bt));let Q=E?g(yt,bt):f;return Q.width=yt,Q.height=bt,Q.getContext("2d").drawImage(I,0,0,yt,bt),Yt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+yt+"x"+bt+")."),Q}else return"data"in I&&Yt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function w(I){return I.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,E,W,at,it,yt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let bt;at&&(bt=t.get("EXT_texture_norm16"),bt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&bt&&(Q=bt.R16_EXT),W===n.SHORT&&bt&&(Q=bt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),E===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&bt&&(Q=bt.RG16_EXT),W===n.SHORT&&bt&&(Q=bt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&bt&&(Q=bt.RGB16_EXT),W===n.SHORT&&bt&&(Q=bt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let tt=yt?ga:Me.getTransfer(it);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=tt===Ie?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&bt&&(Q=bt.RGBA16_EXT),W===n.SHORT&&bt&&(Q=bt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(I,E){let W;return I?E===null||E===Ti||E===cr?W=n.DEPTH24_STENCIL8:E===Fn?W=n.DEPTH32F_STENCIL8:E===lo&&(W=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===cr?W=n.DEPTH_COMPONENT24:E===Fn?W=n.DEPTH_COMPONENT32F:E===lo&&(W=n.DEPTH_COMPONENT16),W}function y(I,E){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ye&&I.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=new WeakRef(I);i.get(I).__ref=E,p.add(E),v.register(I,E,E)}function S(I){let E=i.get(I).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function C(I){P(I.target)}function L(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),S(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",L),S(I),Y(I)}function k(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):P(E))}p.clear(),u.clear()}function H(I){let E=i.get(I);if(E.__webglInit===void 0)return;let W=I.source,at=d.get(W);if(at){let it=at[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&F(I),Object.keys(at).length===0&&d.delete(W)}i.remove(I)}function F(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let W=I.source,at=d.get(W);delete at[E.__cacheKey],o.memory.textures--}function Y(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&P(W),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let yt=0;yt<E.__webglFramebuffer[it].length;yt++)n.deleteFramebuffer(E.__webglFramebuffer[it][yt]);else n.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)n.deleteFramebuffer(E.__webglFramebuffer[it]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=I.textures;for(let it=0,yt=at.length;it<yt;it++){let bt=i.get(at[it]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),o.memory.textures--),i.remove(at[it])}i.remove(I)}let V=0;function et(){V=0}function ht(){return V}function mt(I){V=I}function K(){let I=V;return I>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function z(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function $(I,E){let W=i.get(I);if(I.isVideoTexture&&$e(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let at=I.image;if(at===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function rt(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ft(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Pt(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ft(W,I,E);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ut(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){vt(W,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Dt={[Gr]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},ge={[Ye]:n.NEAREST,[Vc]:n.NEAREST_MIPMAP_NEAREST,[Df]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[g0]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},pt={[y0]:n.NEVER,[Gf]:n.ALWAYS,[M0]:n.LESS,[zf]:n.LEQUAL,[b0]:n.EQUAL,[Hf]:n.GEQUAL,[S0]:n.GREATER,[w0]:n.NOTEQUAL};function Ht(I,E){let W=E.magFilter,at=E.minFilter;if(E.type===Fn&&E.format!==Bi&&E.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((W!==Ye||at!==Ye&&at!==Vc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ye,at=at!==Ye&&at!==an&&E.mipmaps.length>0?Vc:Ye),n.texParameteri(I,n.TEXTURE_WRAP_S,Dt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Dt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Dt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ge[W]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ge[at]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ye||E.minFilter!==Df&&E.minFilter!==Gi||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),T(E));let at=E.source,it=d.get(at);it===void 0&&(it={},d.set(at,it));let yt=z(E);if(yt!==I.__cacheKey){it[yt]===void 0&&(it[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[yt].usedTimes++;let bt=it[I.__cacheKey];bt!==void 0&&(it[I.__cacheKey].usedTimes--,bt.usedTimes===0&&F(E)),I.__cacheKey=yt,I.__webglTexture=it[yt].texture}return W}function nt(I,E,W){return Math.floor(Math.floor(I/W)/E)}function gt(I,E,W,at){let yt=I.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,at,E.data);else{yt.sort((Ut,N)=>Ut.start-N.start);let bt=0;for(let Ut=1;Ut<yt.length;Ut++){let N=yt[bt],j=yt[Ut],lt=N.start+N.count,xt=nt(j.start,E.width,4),Et=nt(N.start,E.width,4);j.start<=lt+1&&xt===Et&&nt(j.start+j.count-1,E.width,4)===xt?N.count=Math.max(N.count,j.start+j.count-N.start):(++bt,yt[bt]=j)}yt.length=bt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ut=0,N=yt.length;Ut<N;Ut++){let j=yt[Ut],lt=Math.floor(j.start/4),xt=Math.ceil(j.count/4),Et=lt%E.width,Ct=Math.floor(lt/E.width),jt=xt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(n.TEXTURE_2D,0,Et,Ct,jt,ct,W,at,E.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function ft(I,E,W){let at=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=n.TEXTURE_3D);let it=Kt(I,E),yt=E.source;e.bindTexture(at,I.__webglTexture,n.TEXTURE0+W);let bt=i.get(yt);if(yt.version!==bt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=Me.getPrimaries(Me.workingColorSpace),re=E.colorSpace===as?null:Me.getPrimaries(E.colorSpace),Gt=E.colorSpace===as||ct===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=_(E.image,!1,s.maxTextureSize);tt=Zt(E,tt);let Mt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),N=b(E.internalFormat,Mt,Ut,E.normalized,E.colorSpace,E.isVideoTexture);Ht(at,E);let j,lt=E.mipmaps,xt=E.isVideoTexture!==!0,Et=bt.__version===void 0||it===!0,Ct=yt.dataReady,jt=y(E,tt);if(E.isDepthTexture)N=x(E.format===Vi,E.type),Et&&(xt?e.texStorage2D(n.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,N,tt.width,tt.height,0,Mt,Ut,null));else if(E.isDataTexture)if(lt.length>0){xt&&Et&&e.texStorage2D(n.TEXTURE_2D,jt,N,lt[0].width,lt[0].height);for(let ct=0,re=lt.length;ct<re;ct++)j=lt[ct],xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(n.TEXTURE_2D,ct,N,j.width,j.height,0,Mt,Ut,j.data);E.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(n.TEXTURE_2D,jt,N,tt.width,tt.height),Ct&&gt(E,tt,Mt,Ut)):e.texImage2D(n.TEXTURE_2D,0,N,tt.width,tt.height,0,Mt,Ut,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,N,lt[0].width,lt[0].height,tt.depth);for(let ct=0,re=lt.length;ct<re;ct++)if(j=lt[ct],E.format!==fi)if(Mt!==null)if(xt){if(Ct)if(E.layerUpdates.size>0){let Gt=Jf(j.width,j.height,E.format,E.type);for(let It of E.layerUpdates){let oe=j.data.subarray(It*Gt/j.data.BYTES_PER_ELEMENT,(It+1)*Gt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,It,j.width,j.height,1,Mt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,Mt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,N,j.width,j.height,tt.depth,0,j.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,Mt,Ut,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,N,j.width,j.height,tt.depth,0,Mt,Ut,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(n.TEXTURE_2D,jt,N,lt[0].width,lt[0].height);for(let ct=0,re=lt.length;ct<re;ct++)j=lt[ct],E.format!==fi?Mt!==null?xt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,N,j.width,j.height,0,j.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(n.TEXTURE_2D,ct,N,j.width,j.height,0,Mt,Ut,j.data)}else if(E.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,N,tt.width,tt.height,tt.depth),Ct)if(E.layerUpdates.size>0){let ct=Jf(tt.width,tt.height,E.format,E.type);for(let re of E.layerUpdates){let Gt=tt.data.subarray(re*ct/tt.data.BYTES_PER_ELEMENT,(re+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,tt.width,tt.height,1,Mt,Ut,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ut,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,Mt,Ut,tt.data);else if(E.isData3DTexture)xt?(Et&&e.texStorage3D(n.TEXTURE_3D,jt,N,tt.width,tt.height,tt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Mt,Ut,tt.data)):e.texImage3D(n.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,Mt,Ut,tt.data);else if(E.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(n.TEXTURE_2D,jt,N,tt.width,tt.height);else{let ct=tt.width,re=tt.height;for(let Gt=0;Gt<jt;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,N,ct,re,0,Mt,Ut,null),ct>>=1,re>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ct=n.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ct){ct.appendChild(tt),u.add(E),ct.onpaint=oe=>{let rn=oe.changedElements;for(let mi of u)rn.includes(mi.image)&&(mi.needsUpdate=!0)},ct.requestPaint();return}let re;try{re=ct.getElementImageDefaultSize(tt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;ct.requestPaint();return}let Gt=Math.ceil(re.width),It=Math.ceil(re.height);if(Gt===0||It===0)return;(Et||I.__width!==Gt||I.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,It,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Gt,I.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Gt,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(xt&&Et){let ct=ee(lt[0]);e.texStorage2D(n.TEXTURE_2D,jt,N,ct.width,ct.height)}for(let ct=0,re=lt.length;ct<re;ct++)j=lt[ct],xt?Ct&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Mt,Ut,j):e.texImage2D(n.TEXTURE_2D,ct,N,Mt,Ut,j);E.generateMipmaps=!1}else if(xt){if(Et){let ct=ee(tt);e.texStorage2D(n.TEXTURE_2D,jt,N,ct.width,ct.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Ut,tt)}else e.texImage2D(n.TEXTURE_2D,0,N,Mt,Ut,tt);w(E)&&E.mipmapsAutoUpdate===!0&&M(at),bt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function vt(I,E,W){if(E.image.length!==6)return;let at=Kt(I,E),it=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let yt=i.get(it);if(it.version!==yt.__version||at===!0){e.activeTexture(n.TEXTURE0+W);let bt=Me.getPrimaries(Me.workingColorSpace),Q=E.colorSpace===as?null:Me.getPrimaries(E.colorSpace),tt=E.colorSpace===as||bt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Mt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ut=E.image[0]&&E.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Mt&&!Ut?N[It]=_(E.image[It],!0,s.maxCubemapSize):N[It]=Ut?E.image[It].image:E.image[It],N[It]=Zt(E,N[It]);let j=N[0],lt=r.convert(E.format,E.colorSpace),xt=r.convert(E.type),Et=b(E.internalFormat,lt,xt,E.normalized,E.colorSpace),Ct=E.isVideoTexture!==!0,jt=yt.__version===void 0||at===!0,ct=it.dataReady,re=y(E,j);Ht(n.TEXTURE_CUBE_MAP,E);let Gt;if(E.isDepthTexture){if(Et=x(E.format===Vi,E.type),jt)if(Ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,j.width,j.height,0,lt,xt,null)}else if(Mt){Ct&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Et,j.width,j.height);for(let It=0;It<6;It++){Gt=N[It].mipmaps;for(let oe=0;oe<Gt.length;oe++){let rn=Gt[oe];E.format!==fi?lt!==null?Ct?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,0,0,rn.width,rn.height,lt,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,Et,rn.width,rn.height,0,rn.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,0,0,rn.width,rn.height,lt,xt,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,Et,rn.width,rn.height,0,lt,xt,rn.data)}}}else{if(Gt=E.mipmaps,Ct&&jt){Gt.length>0&&re++;let It=ee(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,Et,It.width,It.height)}for(let It=0;It<6;It++)if(Ut){Ct?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,lt,xt,N[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,N[It].width,N[It].height,0,lt,xt,N[It].data);for(let oe=0;oe<Gt.length;oe++){let mi=Gt[oe].image[It].image;Ct?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,0,0,mi.width,mi.height,lt,xt,mi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,Et,mi.width,mi.height,0,lt,xt,mi.data)}}else{Ct?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,lt,xt,N[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,lt,xt,N[It]);for(let oe=0;oe<Gt.length;oe++){let rn=Gt[oe];Ct?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,0,0,lt,xt,rn.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,Et,lt,xt,rn.image[It])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),yt.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function dt(I,E,W,at,it,yt){let bt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=b(W.internalFormat,bt,Q,W.normalized,W.colorSpace),Mt=i.get(E),Ut=i.get(W);if(Ut.__renderTarget=E,!Mt.__hasExternalTextures){let N=Math.max(1,E.width>>yt),j=Math.max(1,E.height>>yt);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,yt,tt,N,j,E.depth,0,bt,Q,null):e.texImage2D(it,yt,tt,N,j,0,bt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,it,Ut.__webglTexture,0,Ne(E)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,it,Ut.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let at=E.depthTexture,it=at&&at.isDepthTexture?at.type:null,yt=x(E.stencilBuffer,it),bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(E),yt,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(E),yt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,yt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,I)}else{let at=E.textures;for(let it=0;it<at.length;it++){let yt=at[it],bt=r.convert(yt.format,yt.colorSpace),Q=r.convert(yt.type),tt=b(yt.internalFormat,bt,Q,yt.normalized,yt.colorSpace);_t(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(E),tt,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(E),tt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,tt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(I,E,W){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(E.depthTexture);it.__renderTarget=E;let yt=at?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),at?ut(E.depthTexture,0):$(E.depthTexture,0);let bt=it.__webglTexture,Q=Ne(E),tt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Mt=E.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bi)_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,tt,bt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,tt,bt,0);else if(E.depthTexture.format===Vi)_t(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,tt,bt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Mt,tt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(I){let E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let at=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=at}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Ft(E.__webglFramebuffer[at],I,at);else I.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],I,0):Ft(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=n.createRenderbuffer(),$t(E.__webglDepthbuffer[at],I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,yt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),$t(E.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(I,E,W){let at=i.get(I);E!==void 0&&dt(at.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&se(I)}function Wt(I){let E=I.texture,W=i.get(I),at=i.get(E);I.addEventListener("dispose",L),T(I);let it=I.textures,yt=I.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=E.version,o.memory.textures++),yt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(bt)for(let Q=0,tt=it.length;Q<tt;Q++){let Mt=i.get(it[Q]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Mt=r.convert(tt.format,tt.colorSpace),Ut=r.convert(tt.type),N=b(tt.internalFormat,Mt,Ut,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),j=Ne(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)dt(W.__webglFramebuffer[Q][tt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else dt(W.__webglFramebuffer[Q],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(E)?M(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let Q=0,tt=it.length;Q<tt;Q++){let Mt=it[Q],Ut=i.get(Mt),N=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Ut.__webglTexture),Ht(N,Mt),dt(W.__webglFramebuffer,I,Mt,n.COLOR_ATTACHMENT0+Q,N,0),w(Mt)&&M(N)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),Ht(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)dt(W.__webglFramebuffer[tt],I,E,n.COLOR_ATTACHMENT0,Q,tt);else dt(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,Q,0);w(E)?M(Q):E.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&se(I)}function O(I){let E=I.textures;for(let W=0,at=E.length;W<at;W++){let it=E[W];if(w(it)&&it.mipmapsAutoUpdate===!0){let yt=A(I),bt=i.get(it).__webglTexture;e.bindTexture(yt,bt),M(yt),e.unbindTexture()}}}let Ve=[];function fe(I){if(I.samples>0){if(_t(I)===!1){let E=I.textures,W=I.width,at=I.height,it=n.COLOR_BUFFER_BIT,yt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(I),Q=E.length>1;if(Q)for(let Mt=0;Mt<E.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<E.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Ut=i.get(E[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,W,at,0,0,W,at,it,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ve.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Mt=0;Mt<E.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let Ut=i.get(E[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ne(I){return Math.min(s.maxSamples,I.samples)}function _t(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Zt(I,E){let W=I.colorSpace,at=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ma&&W!==as&&(Me.getTransfer(W)===Ie?(at!==fi||it!==$n)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",W)),E}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=et,this.getTextureUnits=ht,this.setTextureUnits=mt,this.setTexture2D=$,this.setTexture2DArray=rt,this.setTexture3D=Pt,this.setTextureCube=ut,this.rebindTextures=ue,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t,this.dispose=k}function rb(n,t){function e(i,s=as){let r,o=Me.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nf)return n.BYTE;if(i===Uf)return n.SHORT;if(i===lo)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===dn)return n.HALF_FLOAT;if(i===Bf)return n.ALPHA;if(i===kf)return n.RGB;if(i===fi)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===co)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Zc)return n.RG_INTEGER;if(i===Jc)return n.RGBA_INTEGER;if(i===qa||i===Ya||i===Za||i===Ja)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Kc||i===jc||i===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===$a||i===rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===th||i===eh)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ih)return r.COMPRESSED_R11_EAC;if(i===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ch)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_h)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yh||i===Mh||i===bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sh||i===wh||i===Ka||i===Th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Be({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new hd,g={},_=e.getContextAttributes(),w=null,M=null,A=[],b=[],x=new ot,y=null,T=null,S=new Nn;S.viewport=new we;let C=new Nn;C.viewport=new we;let L=[S,C],P=new Hc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=A[z];return $===void 0&&($=new qr,A[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=A[z];return $===void 0&&($=new qr,A[z]=$),$.getGripSpace()},this.getHand=function(z){let $=A[z];return $===void 0&&($=new qr,A[z]=$),$.getHandSpace()};function H(z){let $=b.indexOf(z.inputSource);if($===-1)return;let rt=A[$];rt!==void 0&&(rt.update(z.inputSource,z.frame,c||o),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let z=0;z<A.length;z++){let $=b[z];$!==null&&(b[z]=null,A[z].disconnect($))}D=null,k=null,m.reset();for(let z in g)delete g[z];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),T!==null){let z=T.camera;z.fov=T.fov,z.zoom=T.zoom,z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Pt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?Vi:Bi,Pt=_.stencil?cr:Ti);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Qe(f.textureWidth,f.textureHeight,{format:fi,type:$n,depthTexture:new ss(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Qe(d.framebufferWidth,d.framebufferHeight,{format:fi,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(z){for(let $=0;$<z.removed.length;$++){let rt=z.removed[$],Pt=b.indexOf(rt);Pt>=0&&(b[Pt]=null,A[Pt].disconnect(rt))}for(let $=0;$<z.added.length;$++){let rt=z.added[$],Pt=b.indexOf(rt);if(Pt===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=b.length){b.push(rt),Pt=Dt;break}else if(b[Dt]===null){b[Dt]=rt,Pt=Dt;break}if(Pt===-1)break}let ut=A[Pt];ut&&ut.connect(rt)}}function V(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,rt=z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),P.near=C.near=S.near=$,P.far=C.far=S.far=rt,(D!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,k=P.far),P.layers.mask=z.layers.mask|6,S.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Pt=z.parent,ut=P.cameras;V(P,Pt);for(let Dt=0;Dt<ut.length;Dt++)V(ut[Dt],Pt);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&z.isPerspectiveCamera&&(T={camera:z,fov:z.fov,zoom:z.zoom}),et(z,P,Pt)};function et(z,$,rt){rt===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=gc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(z){return g[z]};let ht=null;function mt(z,$){if(h=$.getViewerPose(c||o),p=$,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;rt.length!==P.cameras.length&&(P.cameras.length=0,Pt=!0);for(let pt=0;pt<rt.length;pt++){let Ht=rt[pt],Kt=null;if(d!==null)Kt=d.getViewport(Ht);else{let gt=u.getViewSubImage(f,Ht);Kt=gt.viewport,pt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let nt=L[pt];nt===void 0&&(nt=new Nn,nt.layers.enable(pt),nt.viewport=new we,L[pt]=nt),nt.matrix.fromArray(Ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),pt===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pt===!0&&P.cameras.push(nt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let pt=u.getDepthInformation(rt[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(ut&&ut.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let pt=0;pt<rt.length;pt++){let Ht=rt[pt].camera;if(Ht){let Kt=g[Ht];Kt||(Kt=new Ra,g[Ht]=Kt);let nt=u.getCameraImage(Ht);Kt.sourceTexture=nt}}}}for(let rt=0;rt<A.length;rt++){let Pt=b[rt],ut=A[rt];Pt!==null&&ut!==void 0&&ut.update(Pt,$,c||o)}ht&&ht(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let K=new og;K.setAnimationLoop(mt),this.setAnimationLoop=function(z){ht=z},this.dispose=function(){}}},lb=new te,gg=new ne;gg.set(-1,0,0,0,1,0,0,0,1);function cb(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,qf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hb(n,t,e,i){let s={},r={};function o(_,w){let M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,w){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let w=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=M.length;b<x;b++){let y=M[b];if(Array.isArray(y))for(let T=0,S=y.length;T<S;T++)h(y[T],b,T,A);else h(y,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,A){if(f(_,w,M,A)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let T=0;T<x.length;T++){let S=x[T],C=v(S,!0);u(S,_.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function f(_,w,M,A){let b=_.value,x=w+"_"+M;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let y=A[x],T=!1;for(let S=0;S<b.length;S++)d(b[S],y,S)===!0&&(T=!0);return T}return d(b,A,x)}function d(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let A=w[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let w=_.uniforms,M=0,A=16;for(let x=0,y=w.length;x<y;x++){let T=Array.isArray(w[x])?w[x]:[w[x]];for(let S=0,C=T.length;S<C;S++){let L=T[S],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(w[x])||Array.isArray(L.value),k=M;for(let F=0,Y=P.length;F<Y;F++){let V=P[F],et=v(V,D),ht=M%A,mt=ht%et.boundary,K=ht+mt;M+=mt,K!==0&&A-K<et.storage&&(M+=A-K),F===0&&(k=M),M+=et.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let b=M%A;return b>0&&(M+=A-b),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function fb(){return Wi===null&&(Wi=new wi(ub,16,16,Ds,dn),Wi.name="DFG_LUT",Wi.minFilter=an,Wi.magFilter=an,Wi.wrapS=Fi,Wi.wrapT=Fi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Dh=class{constructor(t={}){let{canvas:e=T0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=$n}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Jc,Zc,Yc]),g=new Set([$n,Ti,lo,cr,Xc,qc]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,L=null,P=null,D=null,k=null;this._outputColorSpace=Tn;let H=0,F=0,Y=null,V=-1,et=null,ht=new we,mt=new we,K=null,z=new Rt(0),$=0,rt=e.width,Pt=e.height,ut=1,Dt=null,ge=null,pt=new we(0,0,rt,Pt),Ht=new we(0,0,rt,Pt),Kt=!1,nt=new Es,gt=new yc,ft=!1,vt=!1,dt=new te,$t=new U,Ft=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function Wt(){return Y===null?ut:1}let O=i;function Ve(R,B){return e.getContext(R,B)}let fe,Ne,_t,$e,Zt,ee,I,E,W,at,it,yt,bt,Q,tt,Mt,Ut,N,j,lt,xt,Et,Ct;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",It,!1),O===null){let B="webgl2";if(O=Ve(B,R),O===null)throw Ve(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Jt("WebGLRenderer: "+R.message),R}function jt(){fe=new SM(O),fe.init(),xt=new rb(O,fe),Ne=new fM(O,fe,t,xt),_t=new ib(O,fe),Ne.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),P=O.createFramebuffer(),D=O.createFramebuffer(),k=O.createFramebuffer(),$e=new EM(O),Zt=new V2,ee=new sb(O,fe,_t,Zt,Ne,xt,$e),I=new bM(S),E=new Tv(O),Et=new hM(O,E),W=new wM(O,E,$e,Et),at=new RM(O,W,E,Et,$e),N=new AM(O,Ne,ee),tt=new dM(Zt),it=new G2(S,I,fe,Ne,Et,tt),yt=new cb(S,Zt),bt=new X2,Q=new K2(fe),Ut=new cM(S,I,_t,at,p,l),Mt=new nb(S,at,Ne),Ct=new hb(O,$e,Ne,_t),j=new uM(O,fe,$e),lt=new TM(O,fe,$e),$e.programs=it.programs,S.capabilities=Ne,S.extensions=fe,S.properties=Zt,S.renderLists=bt,S.shadowMap=Mt,S.state=_t,S.info=$e}v!==$n&&(T=new IM(v,e.width,e.height,a,s,r));let ct=new ud(S,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(R){R===void 0||R===ut||(ut=R,this.setSize(rt,Pt,!1))},this.getSize=function(R){return R.set(rt,Pt)},this.setSize=function(R,B,Z=!0){if(ct.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=R,Pt=B,e.width=Math.floor(R*ut),e.height=Math.floor(B*ut),Z===!0&&(e.style.width=R+"px",e.style.height=B+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(rt*ut,Pt*ut).floor()},this.setDrawingBufferSize=function(R,B,Z){rt=R,Pt=B,ut=Z,e.width=Math.floor(R*Z),e.height=Math.floor(B*Z),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(v===$n){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ht)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,B,Z,X){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,B,Z,X),_t.viewport(ht.copy(pt).multiplyScalar(Wt()).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,B,Z,X){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,B,Z,X),_t.scissor(mt.copy(Ht).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){_t.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Z=!0){let X=0;if(R){let q=!1;if(Y!==null){let St=Y.texture.format;q=m.has(St)}if(q){let St=Y.texture.type,Ot=g.has(St),wt=Ut.getClearColor(),Lt=Ut.getClearAlpha(),Xt=wt.r,Qt=wt.g,ye=wt.b;Ot?(_[0]=Xt,_[1]=Qt,_[2]=ye,_[3]=Lt,O.clearBufferuiv(O.COLOR,0,_)):(w[0]=Xt,w[1]=Qt,w[2]=ye,w[3]=Lt,O.clearBufferiv(O.COLOR,0,w))}else X|=O.COLOR_BUFFER_BIT}B&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),T!==null&&T.dispose(),Ut.dispose(),bt.dispose(),Q.dispose(),ee.dispose(),Zt.dispose(),I.dispose(),at.dispose(),W.dispose(),Et.dispose(),Ct.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yp),ct.removeEventListener("sessionend",Zp),Ws.stop()};function re(R){R.preventDefault(),va("WebGLRenderer: Context Lost."),C=!0}function Gt(){va("WebGLRenderer: Context Restored."),C=!1;let R=$e.autoReset,B=Mt.enabled,Z=Mt.autoUpdate,X=Mt.needsUpdate,q=Mt.type;jt(),$e.autoReset=R,Mt.enabled=B,Mt.autoUpdate=Z,Mt.needsUpdate=X,Mt.type=q}function It(R){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let B=R.target;B.removeEventListener("dispose",oe),rn(B)}function rn(R){mi(R),Zt.remove(R)}function mi(R){let B=Zt.get(R).programs;B!==void 0&&(B.forEach(function(Z){it.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&it.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,X,q,St){B===null&&(B=se);let Ot=q.isMesh&&q.matrixWorld.determinantAffine()<0,wt=sx(R,B,Z,X,q);_t.setMaterial(X,Ot);let Lt=Z.index,Xt=1;if(X.wireframe===!0){if(Lt=W.getWireframeAttribute(Z),Lt===void 0)return;Xt=2}let Qt=Z.drawRange,ye=Z.attributes.position,zt=Qt.start*Xt,de=(Qt.start+Qt.count)*Xt;St!==null&&(zt=Math.max(zt,St.start*Xt),de=Math.min(de,(St.start+St.count)*Xt)),Lt!==null?(zt=Math.max(zt,0),de=Math.min(de,Lt.count)):ye!=null&&(zt=Math.max(zt,0),de=Math.min(de,ye.count));let Ke=de-zt;if(Ke<0||Ke===1/0)return;Et.setup(q,X,wt,Z,Lt);let Fe,Ue=j;if(Lt!==null&&(Fe=E.get(Lt),Ue=lt,Ue.setIndex(Fe)),q.isMesh)X.wireframe===!0?(_t.setLineWidth(X.wireframeLinewidth*Wt()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(q.isLine){let In=X.linewidth;In===void 0&&(In=1),_t.setLineWidth(In*Wt()),q.isLineSegments?Ue.setMode(O.LINES):q.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else q.isPoints?Ue.setMode(O.POINTS):q.isSprite&&Ue.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let In=q._multiDrawStarts,Bt=q._multiDrawCounts,Vn=q._multiDrawCount,Ae=Lt?E.get(Lt).bytesPerElement:1,Xs=Zt.get(X).currentProgram.getUniforms();for(let Pn=0;Pn<Vn;Pn++)Xs.setValue(O,"_gl_DrawID",Pn),Ue.render(In[Pn]/Ae,Bt[Pn])}else if(q.isInstancedMesh)Ue.renderInstances(zt,Ke,q.count);else if(Z.isInstancedBufferGeometry){let In=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Bt=Math.min(Z.instanceCount,In);Ue.renderInstances(zt,Ke,Bt)}else Ue.render(zt,Ke)};function qp(R,B,Z,X){L!==null&&R.isNodeMaterial&&L.setObject(X,R),ft===!0&&tt.setState(R,Z,!1),R.transparent===!0&&R.side===ke&&R.forceSinglePass===!1?(R.side=En,R.needsUpdate=!0,Qo(R,B,X),R.side=Ps,R.needsUpdate=!0,Qo(R,B,X),R.side=ke):Qo(R,B,X)}this.compile=function(R,B,Z=null){Z===null&&(Z=R),L!==null&&L.renderStart(R,B,Z),b=Q.get(Z),b.init(B),y.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),R!==Z&&R.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),vt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,vt),ft===!0&&tt.setGlobalState(this.clippingPlanes,B),L!==null&&Mt.render(b.state.shadowsArray,Z,B);let X=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){let wt=St[Ot];qp(wt,Z,B,q),X.add(wt)}else qp(St,Z,B,q),X.add(St)}),b=y.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(R,B,Z=null){let X=this.compile(R,B,Z);return new Promise(q=>{function St(){if(X.forEach(function(Ot){let Lt=Zt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(Ot)}),X.size===0){q(R);return}setTimeout(St,10)}fe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ru=null;function nx(R){Ru&&Ru(R)}function Yp(){Ws.stop()}function Zp(){Ws.start()}let Ws=new og;Ws.setAnimationLoop(nx),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(R){Ru=R,ct.setAnimationLoop(R),R===null?Ws.stop():Ws.start()},ct.addEventListener("sessionstart",Yp),ct.addEventListener("sessionend",Zp),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,B);let Z=ct.enabled===!0&&ct.isPresenting===!0,X=T!==null&&(Y===null||Z)&&T.begin(S,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,B,Y),b=Q.get(R,y.length),b.init(B),b.state.textureUnits=ee.getTextureUnits(),y.push(b),dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):nt.setFromProjectionMatrix(dt,ci,B.reversedDepth),vt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,vt),A=bt.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ot=S.xr.getDepthSensingMesh();Ot!==null&&Cu(Ot,B,-1/0,S.sortObjects)}Cu(R,B,0,S.sortObjects),A.finish(),L!==null&&L.updateLights(b.state.lightsArray),S.sortObjects===!0&&A.sort(Dt,ge),ue=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ue&&Ut.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ft===!0&&tt.beginShadows();let q=b.state.shadowsArray;if(Mt.render(q,R,B),ft===!0&&tt.endShadows(),(X&&T.hasRenderPass())===!1){let Ot=A.opaque,wt=A.transmissive;if(b.setupLights(),B.isArrayCamera){let Lt=B.cameras;if(wt.length>0)for(let Xt=0,Qt=Lt.length;Xt<Qt;Xt++){let ye=Lt[Xt];$p(Ot,wt,R,ye)}ue&&Ut.render(R);for(let Xt=0,Qt=Lt.length;Xt<Qt;Xt++){let ye=Lt[Xt];Jp(A,R,ye,ye.viewport)}}else wt.length>0&&$p(Ot,wt,R,B),ue&&Ut.render(R),Jp(A,R,B)}Y!==null&&F===0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y)),X&&T.end(S),R.isScene===!0&&R.onAfterRender(S,R,B),Et.resetDefaultState(),V=-1,et=null,y.pop(),y.length>0?(b=y[y.length-1],ee.setTextureUnits(b.state.textureUnits),ft===!0&&tt.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function Cu(R,B,Z,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ot=B.isArrayCamera?gt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){X&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(dt);let wt=at.update(R),Lt=R.material;Lt.visible&&A.push(R,wt,Lt,Z,Ft.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Ot=B.isArrayCamera?gt:nt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){let wt=at.update(R),Lt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ft.copy(wt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(dt)),Array.isArray(Lt)){let Xt=wt.groups;for(let Qt=0,ye=Xt.length;Qt<ye;Qt++){let zt=Xt[Qt],de=Lt[zt.materialIndex];de&&de.visible&&A.push(R,wt,de,Z,Ft.z,zt,B)}}else Lt.visible&&A.push(R,wt,Lt,Z,Ft.z,null,B)}}}let St=R.children;for(let Ot=0,wt=St.length;Ot<wt;Ot++)Cu(St[Ot],B,Z,X)}function Jp(R,B,Z,X){let{opaque:q,transmissive:St,transparent:Ot}=R;b.setupLightsView(Z),ft===!0&&tt.setGlobalState(S.clippingPlanes,Z),X&&_t.viewport(ht.copy(X)),q.length>0&&Tl(q,B,Z),St.length>0&&Tl(St,B,Z),Ot.length>0&&Tl(Ot,B,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function $p(R,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let zt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Qe(1,1,{generateMipmaps:!0,type:zt?dn:$n,minFilter:Gi,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let St=b.state.transmissionRenderTarget[X.id],Ot=X.viewport||ht;St.setSize(Ot.z*S.transmissionResolutionScale,Ot.w*S.transmissionResolutionScale);let wt=S.getRenderTarget(),Lt=S.getActiveCubeFace(),Xt=S.getActiveMipmapLevel();S.setRenderTarget(St),S.getClearColor(z),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),ue&&Ut.render(Z);let Qt=S.toneMapping;S.toneMapping=ui;let ye=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),ft===!0&&tt.setGlobalState(S.clippingPlanes,X),Tl(R,Z,X),ee.updateMultisampleRenderTarget(St),ee.updateRenderTargetMipmap(St),fe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ke=B.length;de<Ke;de++){let Fe=B[de],{object:Ue,geometry:In,material:Bt,group:Vn}=Fe;if(Bt.side===ke&&Ue.layers.test(X.layers)){let Ae=Bt.side;Bt.side=En,Bt.needsUpdate=!0,Kp(Ue,Z,X,In,Bt,Vn),Bt.side=Ae,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(ee.updateMultisampleRenderTarget(St),ee.updateRenderTargetMipmap(St))}S.setRenderTarget(wt,Lt,Xt),S.setClearColor(z,$),ye!==void 0&&(X.viewport=ye),S.toneMapping=Qt}function Tl(R,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,St=R.length;q<St;q++){let Ot=R[q],{object:wt,geometry:Lt,group:Xt}=Ot,Qt=Ot.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),wt.layers.test(Z.layers)&&Kp(wt,B,Z,Lt,Qt,Xt)}}function Kp(R,B,Z,X,q,St){L!==null&&q.isNodeMaterial&&L.setObject(R,q),R.onBeforeRender(S,B,Z,X,q,St),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(S,B,Z,X,R,St),q.transparent===!0&&q.side===ke&&q.forceSinglePass===!1?(q.side=En,q.needsUpdate=!0,S.renderBufferDirect(Z,B,X,q,R,St),q.side=Ps,q.needsUpdate=!0,S.renderBufferDirect(Z,B,X,q,R,St),q.side=ke):S.renderBufferDirect(Z,B,X,q,R,St),R.onAfterRender(S,B,Z,X,q,St)}function jp(R){let B=0;for(let Z of R)Z.texture!==null&&B++;return B}function Qo(R,B,Z){B.isScene!==!0&&(B=se);let X=Zt.get(R),q=b.state.lights,St=b.state.shadowsArray,Ot=q.state.version,wt=it.getParameters(R,q.state,St,B,Z,b.state.lightProbeGridArray),Lt=it.getProgramCacheKey(wt),Xt=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=I.get(R.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",oe),Xt=new Map,X.programs=Xt,X.programVariants=new Map);let ye=Xt.get(Lt);if(ye!==void 0){if(X.currentProgram===ye&&X.lightsStateVersion===Ot)return tm(R,wt),ye}else wt.uniforms=it.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,Z,wt),R.onBeforeCompile(wt,S),ye=it.acquireProgram(wt,Lt),Xt.set(Lt,ye),X.uniforms=wt.uniforms;let zt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=tt.uniform),tm(R,wt),X.needsLights=ox(R),X.lightsStateVersion=Ot,X.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=jp(b.state.lightProbeGridArray),X.currentProgram=ye,X.uniformsList=null,ye}function ix(R,B,Z,X,q){let St=Zt.get(R),Ot=St.currentProgram.id+","+X+","+q,wt=St.programVariants.get(Ot);return wt===void 0?(wt=Qo(R,B,Z),St.programVariants.set(Ot,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=q),wt}function Qp(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=ho.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function tm(R,B){let Z=Zt.get(R);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function sx(R,B,Z,X,q){B.isScene!==!0&&(B=se),ee.resetTextureUnits();let St=B.fog,Ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,wt=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Me.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xt=I.get(X.envMap||Ot,Lt),Qt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ye=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!Z.morphAttributes.position,de=!!Z.morphAttributes.normal,Ke=!!Z.morphAttributes.color,Fe=ui;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Fe=S.toneMapping);let Ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,In=Ue!==void 0?Ue.length:0,Bt=Zt.get(X),Vn=b.state.lights;if(ft===!0&&(vt===!0||R!==et)){let ze=R===et&&X.id===V;tt.setState(X,R,ze)}let Ae=!1,Xs=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Vn.state.version||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==Xt||X.fog===!0&&Bt.fog!==St||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==ye||Bt.morphTargets!==zt||Bt.morphNormals!==de||Bt.morphColors!==Ke||Bt.morphTargetsCount!==In||Bt.numLightProbeGrids!==jp(b.state.lightProbeGridArray)?Ae=!0:(Bt.outputColorSpace!==wt||Bt.toneMapping!==Fe)&&(Xs=!0):(Ae=!0,Bt.__version=X.version);let Pn=Bt.currentProgram;(Ae===!0||Xs===!0)&&(Pn=Xs===!0?ix(X,B,q,wt,Fe):Qo(X,B,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,Pn,Bt));let El=!1,_s=!1,qs=!1,Se=Pn.getUniforms(),bn=Bt.uniforms;if(_t.useProgram(Pn.program)&&(El=!0,_s=!0,qs=!0),X.id!==V&&(V=X.id,_s=!0),El||et!==R){_t.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(O,"projectionMatrix",R.projectionMatrix),Se.setValue(O,"viewMatrix",R.matrixWorldInverse);let un=Se.map.cameraPosition;un!==void 0&&un.setValue(O,$t.setFromMatrixPosition(R.matrixWorld)),Ne.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),et!==R&&(et=R,_s=!0,qs=!0)}if(Bt.needsLights&&(Vn.state.sunShadowMap.length>0&&Se.setValue(O,"sunShadowMap",Vn.state.sunShadowMap,ee),Vn.state.directionalShadowMap.length>0&&Se.setValue(O,"directionalShadowMap",Vn.state.directionalShadowMap,ee),Vn.state.spotShadowMap.length>0&&Se.setValue(O,"spotShadowMap",Vn.state.spotShadowMap,ee),Vn.state.pointShadowMap.length>0&&Se.setValue(O,"pointShadowMap",Vn.state.pointShadowMap,ee)),q.isSkinnedMesh){Se.setOptional(O,q,"bindMatrix"),Se.setOptional(O,q,"bindMatrixInverse");let ze=q.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Se.setValue(O,"boneTexture",ze.boneTexture,ee))}q.isBatchedMesh&&(Se.setOptional(O,q,"batchingTexture"),Se.setValue(O,"batchingTexture",q._matricesTexture,ee),Se.setOptional(O,q,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",q._indirectTexture,ee),Se.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",q._colorsTexture,ee));let gi=Z.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&N.update(q,Z,Pn),(_s||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,Se.setValue(O,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=fb()),_s){if(Se.setValue(O,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&rx(bn,qs),St&&X.fog===!0&&yt.refreshFogUniforms(bn,St),yt.refreshMaterialUniforms(bn,X,ut,Pt,b.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let ze=M,un=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(ze.textures[un]=Di.texture,ze.min[un]=Di.boundingBox.min,ze.max[un]=Di.boundingBox.max,ze.resolution[un]=Di.resolution,ze.intensity[un]=Di.intensity,un++);for(let Di in ze)ze[Di].length=un;bn.probesSH.value=ze.textures,bn.probesMin.value=ze.min,bn.probesMax.value=ze.max,bn.probesResolution.value=ze.resolution,bn.probesIntensity.value=ze.intensity}ho.upload(O,Qp(Bt),bn,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ho.upload(O,Qp(Bt),bn,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(O,"center",q.center),Se.setValue(O,"modelViewMatrix",q.modelViewMatrix),Se.setValue(O,"normalMatrix",q.normalMatrix),Se.setValue(O,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let ze=X.uniformsGroups;for(let un=0,Di=ze.length;un<Di;un++){let nm=ze[un];Ct.update(nm,Pn),Ct.bind(nm,Pn)}}return Pn}function rx(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ox(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,B,Z){let X=Zt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Zt.get(R.texture).__webglTexture=B,Zt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Z=Zt.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Z=0){Y=R,H=B,F=Z;let X=null,q=!1,St=!1;if(R){let wt=Zt.get(R);if(wt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,wt.__webglFramebuffer),ht.copy(R.viewport),mt.copy(R.scissor),K=R.scissorTest,_t.viewport(ht),_t.scissor(mt),_t.setScissorTest(K),V=-1;return}else if(wt.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(wt.__hasExternalTextures)ee.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qt=R.depthTexture;if(wt.__boundDepthTexture!==Qt){if(Qt!==null&&Zt.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);let Xt=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[B])?X=Xt[B][Z]:X=Xt[B],q=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?X=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[Z]:X=Xt,ht.copy(R.viewport),mt.copy(R.scissor),K=R.scissorTest}else ht.copy(pt).multiplyScalar(ut).round(),mt.copy(Ht).multiplyScalar(ut).round(),K=Kt;if(Z!==0&&(X=P),_t.bindFramebuffer(O.FRAMEBUFFER,X)&&_t.drawBuffers(R,X),_t.viewport(ht),_t.scissor(mt),_t.setScissorTest(K),q){let wt=Zt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,wt.__webglTexture,Z)}else if(St){let wt=B;for(let Lt=0;Lt<R.textures.length;Lt++){let Xt=Zt.get(R.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,Xt.__webglTexture,Z,wt)}}else if(R!==null&&Z!==0){let wt=Zt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,Z)}V=-1};function em(R){let B=Zt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Ne.textureFormatReadable(R.format),B.__typeReadable=Ne.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Z,X,q,St,Ot,wt=0){if(!(R&&R.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Xt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);try{let Qt=R.textures[wt],ye=Qt.format,zt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let de=em(Qt);if(de.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-q&&O.readPixels(B,Z,X,q,xt.convert(ye),xt.convert(zt),St)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,B,Z,X,q,St,Ot,wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-q){let Xt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let Qt=R.textures[wt],ye=Qt.format,zt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt);let de=em(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),O.readPixels(B,Z,X,q,xt.convert(ye),xt.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let Fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await A0(O,Fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ke),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ke),O.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(R.image.width*X),St=Math.floor(R.image.height*X),Ot=B!==null?B.x:0,wt=B!==null?B.y:0;ee.setTexture2D(R,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ot,wt,q,St),_t.unbindTexture()},this.copyTextureToTexture=function(R,B,Z=null,X=null,q=0,St=0){let Ot,wt,Lt,Xt,Qt,ye,zt,de,Ke,Fe=R.isCompressedTexture?R.mipmaps[St]:R.image;if(Z!==null)Ot=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,Qt=Z.min.y,ye=Z.isBox3?Z.min.z:0;else{let Se=Math.pow(2,-q);Ot=Math.floor(R.width*Se),wt=Math.floor(R.height*Se),R.isDataArrayTexture?Lt=Fe.depth:R.isData3DTexture?Lt=Math.floor(Fe.depth*Se):Lt=1,Xt=0,Qt=0,ye=0}X!==null?(zt=X.x,de=X.y,Ke=X.z):(zt=0,de=0,Ke=0);let Ue=xt.convert(B.format),In=xt.convert(B.type),Bt;B.isData3DTexture?(ee.setTexture3D(B,0),Bt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Bt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Bt=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Vn=_t.getParameter(O.UNPACK_ROW_LENGTH),Ae=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Xs=_t.getParameter(O.UNPACK_SKIP_PIXELS),Pn=_t.getParameter(O.UNPACK_SKIP_ROWS),El=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Fe.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Fe.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ye);let _s=R.isDataArrayTexture||R.isData3DTexture,qs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Se=Zt.get(R),bn=Zt.get(B),gi=Zt.get(Se.__renderTarget),ze=Zt.get(bn.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let un=0;un<Lt;un++)_s&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,q,ye+un),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(B).__webglTexture,St,Ke+un)),O.blitFramebuffer(Xt,Qt,Xt+Ot,Qt+wt,zt,de,zt+Ot,de+wt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Zt.has(R)){let Se=Zt.get(R),bn=Zt.get(B);_t.bindFramebuffer(O.READ_FRAMEBUFFER,D),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let gi=0;gi<Lt;gi++)_s?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,q,ye+gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,q),qs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,bn.__webglTexture,St,Ke+gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bn.__webglTexture,St),q!==0?O.blitFramebuffer(Xt,Qt,Xt+Ot,Qt+wt,zt,de,zt+Ot,de+wt,O.COLOR_BUFFER_BIT,O.NEAREST):qs?O.copyTexSubImage3D(Bt,St,zt,de,Ke+gi,Xt,Qt,Ot,wt):O.copyTexSubImage2D(Bt,St,zt,de,Xt,Qt,Ot,wt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else qs?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Bt,St,zt,de,Ke,Ot,wt,Lt,Ue,In,Fe.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Bt,St,zt,de,Ke,Fe.width,Fe.height,Lt,Ue,Fe.data):O.texSubImage3D(Bt,St,zt,de,Ke,Ot,wt,Lt,Ue,In,Fe):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,St,zt,de,Ot,wt,Ue,In,Fe.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,St,zt,de,Fe.width,Fe.height,Ue,Fe.data):O.texSubImage2D(O.TEXTURE_2D,St,zt,de,Ot,wt,Ue,In,Fe);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Vn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Xs),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Pn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,El),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Bt),_t.unbindTexture()},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){H=0,F=0,Y=null,_t.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var mo=function(n,t){let s=n,r=el[t],o=null,a=0,l=null,c=[],h={},u=function(x,y){a=s*4+17,o=(function(T){let S=new Array(T);for(let C=0;C<T;C+=1){S[C]=new Array(T);for(let L=0;L<T;L+=1)S[C][L]=null}return S})(a),f(0,0),f(a-7,0),f(0,a-7),v(),p(),g(x,y),s>=7&&m(x),l==null&&(l=M(s,r,c)),_(l,y)},f=function(x,y){for(let T=-1;T<=7;T+=1)if(!(x+T<=-1||a<=x+T))for(let S=-1;S<=7;S+=1)y+S<=-1||a<=y+S||(0<=T&&T<=6&&(S==0||S==6)||0<=S&&S<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=S&&S<=4?o[x+T][y+S]=!0:o[x+T][y+S]=!1)},d=function(){let x=0,y=0;for(let T=0;T<8;T+=1){u(!0,T);let S=Us.getLostPoint(h);(T==0||x>S)&&(x=S,y=T)}return y},p=function(){for(let x=8;x<a-8;x+=1)o[x][6]==null&&(o[x][6]=x%2==0);for(let x=8;x<a-8;x+=1)o[6][x]==null&&(o[6][x]=x%2==0)},v=function(){let x=Us.getPatternPosition(s);for(let y=0;y<x.length;y+=1)for(let T=0;T<x.length;T+=1){let S=x[y],C=x[T];if(o[S][C]==null)for(let L=-2;L<=2;L+=1)for(let P=-2;P<=2;P+=1)L==-2||L==2||P==-2||P==2||L==0&&P==0?o[S+L][C+P]=!0:o[S+L][C+P]=!1}},m=function(x){let y=Us.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let S=!x&&(y>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=S}for(let T=0;T<18;T+=1){let S=!x&&(y>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=S}},g=function(x,y){let T=r<<3|y,S=Us.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let L=!x&&(S>>C&1)==1;C<6?o[C][8]=L:C<8?o[C+1][8]=L:o[a-15+C][8]=L}for(let C=0;C<15;C+=1){let L=!x&&(S>>C&1)==1;C<8?o[8][a-C-1]=L:C<9?o[8][15-C-1+1]=L:o[8][15-C-1]=L}o[a-8][8]=!x},_=function(x,y){let T=-1,S=a-1,C=7,L=0,P=Us.getMaskFunction(y);for(let D=a-1;D>0;D-=2)for(D==6&&(D-=1);;){for(let k=0;k<2;k+=1)if(o[S][D-k]==null){let H=!1;L<x.length&&(H=(x[L]>>>C&1)==1),P(S,D-k)&&(H=!H),o[S][D-k]=H,C-=1,C==-1&&(L+=1,C=7)}if(S+=T,S<0||a<=S){S-=T,T=-T;break}}},w=function(x,y){let T=0,S=0,C=0,L=new Array(y.length),P=new Array(y.length);for(let F=0;F<y.length;F+=1){let Y=y[F].dataCount,V=y[F].totalCount-Y;S=Math.max(S,Y),C=Math.max(C,V),L[F]=new Array(Y);for(let K=0;K<L[F].length;K+=1)L[F][K]=255&x.getBuffer()[K+T];T+=Y;let et=Us.getErrorCorrectPolynomial(V),mt=nl(L[F],et.getLength()-1).mod(et);P[F]=new Array(et.getLength()-1);for(let K=0;K<P[F].length;K+=1){let z=K+mt.getLength()-P[F].length;P[F][K]=z>=0?mt.getAt(z):0}}let D=0;for(let F=0;F<y.length;F+=1)D+=y[F].totalCount;let k=new Array(D),H=0;for(let F=0;F<S;F+=1)for(let Y=0;Y<y.length;Y+=1)F<L[Y].length&&(k[H]=L[Y][F],H+=1);for(let F=0;F<C;F+=1)for(let Y=0;Y<y.length;Y+=1)F<P[Y].length&&(k[H]=P[Y][F],H+=1);return k},M=function(x,y,T){let S=xg.getRSBlocks(x,y),C=vg();for(let P=0;P<T.length;P+=1){let D=T[P];C.put(D.getMode(),4),C.put(D.getLength(),Us.getLengthInBits(D.getMode(),x)),D.write(C)}let L=0;for(let P=0;P<S.length;P+=1)L+=S[P].dataCount;if(C.getLengthInBits()>L*8)throw"code length overflow. ("+C.getLengthInBits()+">"+L*8+")";for(C.getLengthInBits()+4<=L*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=L*8||(C.put(236,8),C.getLengthInBits()>=L*8));)C.put(17,8);return w(C,S)};h.addData=function(x,y){y=y||"Byte";let T=null;switch(y){case"Numeric":T=db(x);break;case"Alphanumeric":T=pb(x);break;case"Byte":T=mb(x);break;case"Kanji":T=gb(x);break;default:throw"mode:"+y}c.push(T),l=null},h.isDark=function(x,y){if(x<0||a<=x||y<0||a<=y)throw x+","+y;return o[x][y]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let x=1;for(;x<40;x++){let y=xg.getRSBlocks(x,r),T=vg();for(let C=0;C<c.length;C++){let L=c[C];T.put(L.getMode(),4),T.put(L.getLength(),Us.getLengthInBits(L.getMode(),x)),L.write(T)}let S=0;for(let C=0;C<y.length;C++)S+=y[C].dataCount;if(T.getLengthInBits()<=S*8)break}s=x}u(!1,d())},h.createTableTag=function(x,y){x=x||2,y=typeof y>"u"?x*4:y;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+y+"px;",T+='">',T+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){T+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+x+"px;",T+=" height: "+x+"px;",T+=" background-color: ",T+=h.isDark(S,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},h.createSvgTag=function(x,y,T,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],x=C.cellSize,y=C.margin,T=C.alt,S=C.title),x=x||2,y=typeof y>"u"?x*4:y,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let L=h.getModuleCount()*x+y*2,P,D,k,H,F="",Y;for(Y="l"+x+",0 0,"+x+" -"+x+",0 0,-"+x+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',F+=' viewBox="0 0 '+L+" "+L+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=S.text||T.text?' role="img" aria-labelledby="'+A([S.id,T.id].join(" ").trim())+'"':"",F+=">",F+=S.text?'<title id="'+A(S.id)+'">'+A(S.text)+"</title>":"",F+=T.text?'<description id="'+A(T.id)+'">'+A(T.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',k=0;k<h.getModuleCount();k+=1)for(H=k*x+y,P=0;P<h.getModuleCount();P+=1)h.isDark(k,P)&&(D=P*x+y,F+="M"+D+","+H+Y);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(x,y){x=x||2,y=typeof y>"u"?x*4:y;let T=h.getModuleCount()*x+y*2,S=y,C=T-y;return yb(T,T,function(L,P){if(S<=L&&L<C&&S<=P&&P<C){let D=Math.floor((L-S)/x),k=Math.floor((P-S)/x);return h.isDark(k,D)?0:1}else return 1})},h.createImgTag=function(x,y,T){x=x||2,y=typeof y>"u"?x*4:y;let S=h.getModuleCount()*x+y*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(x,y),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',T&&(C+=' alt="',C+=A(T),C+='"'),C+="/>",C};let A=function(x){let y="";for(let T=0;T<x.length;T+=1){let S=x.charAt(T);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},b=function(x){x=typeof x>"u"?2:x;let T=h.getModuleCount()*1+x*2,S=x,C=T-x,L,P,D,k,H,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(L=0;L<T;L+=2){for(D=Math.floor((L-S)/1),k=Math.floor((L+1-S)/1),P=0;P<T;P+=1)H="\u2588",S<=P&&P<C&&S<=L&&L<C&&h.isDark(D,Math.floor((P-S)/1))&&(H=" "),S<=P&&P<C&&S<=L+1&&L+1<C&&h.isDark(k,Math.floor((P-S)/1))?H+=" ":H+="\u2588",V+=x<1&&L+1>=C?Y[H]:F[H];V+=`
`}return T%2&&x>0?V.substring(0,V.length-T-1)+Array(T+1).join("\u2580"):V.substring(0,V.length-1)};return h.createASCII=function(x,y){if(x=x||1,x<2)return b(y);x-=1,y=typeof y>"u"?x*2:y;let T=h.getModuleCount()*x+y*2,S=y,C=T-y,L,P,D,k,H=Array(x+1).join("\u2588\u2588"),F=Array(x+1).join("  "),Y="",V="";for(L=0;L<T;L+=1){for(D=Math.floor((L-S)/x),V="",P=0;P<T;P+=1)k=1,S<=P&&P<C&&S<=L&&L<C&&h.isDark(D,Math.floor((P-S)/x))&&(k=0),V+=k?H:F;for(D=0;D<x;D+=1)Y+=V+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(x,y){y=y||2;let T=h.getModuleCount();for(let S=0;S<T;S++)for(let C=0;C<T;C++)x.fillStyle=h.isDark(S,C)?"black":"white",x.fillRect(C*y,S*y,y,y)},h};mo.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};mo.createStringToBytes=function(n,t){let e=(function(){let s=vb(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Bn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},el={L:1,M:0,Q:3,H:2},Ns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Us=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Ns.PATTERN000:return function(a,l){return(a+l)%2==0};case Ns.PATTERN001:return function(a,l){return a%2==0};case Ns.PATTERN010:return function(a,l){return l%3==0};case Ns.PATTERN011:return function(a,l){return(a+l)%3==0};case Ns.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ns.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ns.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ns.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=nl([1],0);for(let l=0;l<o;l+=1)a=a.multiply(nl([1,Fs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Bn.MODE_NUMBER:return 10;case Bn.MODE_ALPHA_NUM:return 9;case Bn.MODE_8BIT_BYTE:return 8;case Bn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Bn.MODE_NUMBER:return 12;case Bn.MODE_ALPHA_NUM:return 11;case Bn.MODE_8BIT_BYTE:return 16;case Bn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Bn.MODE_NUMBER:return 14;case Bn.MODE_ALPHA_NUM:return 13;case Bn.MODE_8BIT_BYTE:return 16;case Bn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,p=o.isDark(u,f);for(let v=-1;v<=1;v+=1)if(!(u+v<0||a<=u+v))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||v==0&&m==0||p==o.isDark(u+v,f+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Fs=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),nl=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Fs.gexp(Fs.glog(i.getAt(o))+Fs.glog(s.getAt(a)));return nl(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Fs.glog(i.getAt(0))-Fs.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Fs.gexp(Fs.glog(s.getAt(a))+r);return nl(o,0).mod(s)},i},xg=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},i=function(s,r){switch(r){case el.L:return n[(s-1)*4+0];case el.M:return n[(s-1)*4+1];case el.Q:return n[(s-1)*4+2];case el.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),vg=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},db=function(n){let t=Bn.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(o){return e.length},i.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},pb=function(n){let t=Bn.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},mb=function(n){let t=Bn.MODE_8BIT_BYTE,e=n,i=mo.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},gb=function(n){let t=Bn.MODE_KANJI,e=n,i=mo.stringToBytes;(function(o,a){let l=i(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},_g=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},xb=function(){let n=0,t=0,e=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)i+="="}},s.toString=function(){return i},s},vb=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|o(l.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},_b=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(p,v){if(p>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(p<<u|f)),v-=8-u,p>>>=8-u,f=0,u=0;f=p<<u|f,u=u+v},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let _=0;_<h;_+=1)d.add(String.fromCharCode(_));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let p=_g(),v=o(p);v.write(h,f);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let _=String.fromCharCode(s[m]);m+=1,d.contains(g+_)?g=g+_:(v.write(d.indexOf(g),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(g+_)),g=_)}return v.write(d.indexOf(g),f),v.write(u,f),v.flush(),p.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},yb=function(n,t,e){let i=_b(n,t);for(let a=0;a<t;a+=1)for(let l=0;l<n;l+=1)i.setPixel(l,a,e(l,a));let s=_g();i.write(s);let r=xb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},yg=mo,vE=mo.stringToBytes;var go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mb=new sr(-1,1,1,-1,0,1),fd=class extends Te{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},bb=new fd,xo=class{constructor(t){this._mesh=new he(bb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Mb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vo=class extends Ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ei.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var il=class extends Ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Fh=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Oh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ot);this._width=i.width,this._height=i.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vo(go),this.copyPass.material.blending=rs,this.timer=new Va}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}il!==void 0&&(o instanceof il?i=!0:o instanceof Fh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var _o=class n extends Ai{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Qe(r,o,{type:dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Qe(r,o,{type:dn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Mg;this.highPassUniforms=Ei.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ei.clone(go.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader,premultipliedAlpha:!0,blending:ar,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};_o.BlurDirectionX=new ot(1,0);_o.BlurDirectionY=new ot(0,1);var le=(n,t,e)=>n+(t-n)*e,Re=(n,t,e)=>Math.max(t,Math.min(e,n)),st=(n,t,e)=>(e=Re((e-n)/(t-n),0,1),e*e*(3-2*e)),tn=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},We=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=st(0,1,n-e),r=st(0,1,t-i);return le(le(tn(e,i),tn(e+1,i),s),le(tn(e,i+1),tn(e+1,i+1),s),r)},xe=(n,t)=>We(n,t)*.55+We(n*2.1+7,t*2.1)*.28+We(n*4.3,t*4.3+3)*.17,Tt=n=>new Rt(n);function Pe(n,t,e){let i=n.attributes.position.count,s=new Float32Array(i*3),r=Tt(t),o=n.attributes.position,a=n.attributes.normal;for(let l=0;l<i;l++){let c=e?e(o.getX(l),o.getY(l),o.getZ(l),a.getY(l)):1;s[l*3]=r.r*c,s[l*3+1]=r.g*c,s[l*3+2]=r.b*c}n.setAttribute("color",new De(s,3));for(let l of Object.keys(n.attributes))["position","normal","color"].includes(l)||n.deleteAttribute(l);return n}var xn={uBend:{value:new ot(0,0)},uCamZ:{value:0},uTime:{value:0},uN:{value:null},uSunV:{value:new U(0,0,-1)},uSunC:{value:new Rt},uSkyT:{value:new Rt},uSkyH:{value:new Rt}};{let t=new Uint8Array(1048576),e=[],i=28,s=(a,l)=>{let c=Array.from({length:a*a},(h,u)=>tn(u*1.37+l,l*3.1));return(h,u)=>{let f=Math.floor(h),d=Math.floor(u),p=st(0,1,h-f),v=st(0,1,u-d),m=(g,_)=>c[(_%a+a)%a*a+(g%a+a)%a];return le(le(m(f,d),m(f+1,d),p),le(m(f,d+1),m(f+1,d+1),p),v)}},r=[4,8,16,32,64,128,256].map((a,l)=>[a,s(a,l+1)]);for(let a=0;a<i*i;a++)e.push([tn(a,1),tn(a,2),tn(a,3)]);for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=l/512,h=a/512,u=0,f=.5;for(let A=0;A<6;A++)u+=r[A][1](c*r[A][0],h*r[A][0])*f,f*=.52;let d=9,p=9,v=0,m=c*i,g=h*i,_=Math.floor(m),w=Math.floor(g);for(let A=-1;A<=1;A++)for(let b=-1;b<=1;b++){let x=e[(w+A+i)%i*i+(_+b+i)%i],y=Math.hypot(_+b+.15+x[0]*.7-m,w+A+.15+x[1]*.7-g);y<d?(p=d,d=y,v=x[2]):y<p&&(p=y)}let M=(a*512+l)*4;t[M]=Re(u*1.02,0,1)*255,t[M+1]=Math.pow(Re((p-d)*1.5,0,1),.6)*255,t[M+2]=(r[5][1](c*128,h*128)*.5+r[6][1](c*256,h*256)*.5)*255,t[M+3]=v*255}let o=new wi(t,512,512);o.wrapS=o.wrapT=Gr,o.magFilter=an,o.minFilter=Gi,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,xn.uN.value=o}var bg=`
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`,Sg=`
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00042);
    if (fogNear < 0.) ff = 1. - exp(-pow(vFogDepth * .0075, 1.5));
    float sg = fogNear < 0. ? 0. : pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`,Sb={SKIN:`vec4 a = tri(vP * uSc), b = tri(vP * uSc * 2.9), c = tri(vP * uSc * .42); gW = c.r; gS = vSk.x; gT = smoothstep(.72, 1., c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z) * .022 / uSc; { float gs = length(vec2(dFdx(vSk.x), dFdy(vSk.x))) / max(1e-6, length(vec2(length(dFdx(vP)), length(dFdy(vP))))); gF = vSk.z * (1. - smoothstep(1.3, 2.4, gs)); }
    float mw = fwidth(vMk.w) * .6 + .035, mk = vMk.w < -5. ? 0. : smoothstep(-mw, mw, vMk.w + (c.r - .5) * .42 + (a.r - .5) * .2); diffuseColor.rgb = mix(diffuseColor.rgb, vMk.rgb, mk * .95);
    float far = smoothstep(26., 70., vViewPosition.z), sz = smoothstep(.38, .62, c.r + (.5 - vSk.z) * .22), cr = smoothstep(.0, .5, mix(b.g, a.g, sz)), tb = smoothstep(.78, .93, c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z), fo = folds(gS), sc = scute(gS) * vSk.y;
    diffuseColor.rgb *= mix(mix(.74, 1.06, cr) * (.88 + a.a * .22), 1., far * .6) * (.8 + c.r * .42) * (1. - fo * .36) * (1. - sc * .4); diffuseColor.rgb = mix(diffuseColor.rgb, vMk.w < -5. ? vMk.rgb * 1.25 : diffuseColor.rgb * 1.22 + .012, tb * (vMk.w < -5. ? .75 * smoothstep(.79, .82, c.a) : .5));
    diffuseColor.rgb *= vec3(1.05, 1., .93) + (b.r - .5) * vec3(.16, .1, .02);
    diffuseColor.rgb *= mix(.66, 1., smoothstep(.04, .4, abs(dot(normalize(vNormal), normalize(vViewPosition))))) * 1.2; diffuseColor.rgb = max(vec3(0.), mix(vec3(dot(diffuseColor.rgb, vec3(.3, .59, .11))), diffuseColor.rgb, 1.14));
    rgh = mix(.9, .62, cr * (1. - fo)) + (b.b - .5) * .16;`,HORN:"vec4 a = tri(vP * vec3(1.2, .35, 1.2)), b = tri(vP * 2.7); diffuseColor.rgb *= .62 + a.r * .75; H = a.r * .6 + b.b * .2; bumpK = .03; rgh = .5;",ROCK:`vec4 a = tri(vP * .055), b = tri(vP * .23), c = tri(vP * .9); float r = a.r * .5 + b.r * .35 + c.r * .15;
    diffuseColor.rgb *= .42 + r * 1.1 + (b.g - .5) * .12; H = a.r * 2.4 + b.r * .9 + b.g * .35 + c.r * .2; bumpK = .5; rgh = .92;
    diffuseColor.rgb = mix(diffuseColor.rgb, uMoss * (.5 + c.r), smoothstep(.55, .85, vNo.y + (b.r - .5) * .7) * uMossK);`,BARK:"vec4 a = tri(vP * vec3(.55, .1, .55)), b = tri(vP * vec3(1.6, .4, 1.6)); diffuseColor.rgb *= .38 + a.r * .85 + b.g * .25; H = a.r * 1.1 + b.g * .4; bumpK = .13; rgh = .95;",CLOTH:"vec4 a = tri(vP * 5.), b = tri(vP * 1.1); diffuseColor.rgb *= .74 + a.b * .3 + b.r * .22; H = a.b * .16 + b.r * .8; bumpK = .045; rgh = .82;",EGG:"vec4 a = tri(vP * .55 + vSd), b = tri(vP * 1.7); float sp = smoothstep(.6, .68, a.r + (b.r - .5) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .96, .86), sp * .8); diffuseColor.rgb *= .92 + b.b * .14; H = b.b * .12 - sp * .1; bumpK = .03; rgh = .28 + sp * .2;",CARD:"rgh = .78;",FISH:"vec4 a = tri(vP * 1.7); diffuseColor.rgb *= .85 + a.g * .3; totalEmissiveRadiance += diffuseColor.rgb * .16; rgh = .35; H = 0.;",GROUND:`vec4 a = tri(vP * .045), b = tri(vP * .21), c = tri(vP * .8); float big = texture2D(uN, vP.xz * .0046).r;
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
    if (vMix.w > .02) { float lv = smoothstep(.25, .7, vMix.w + (b.r - .5) * .5); float k = texture2D(uN, vP.xz * .03 + vec2(uTime * .012, vP.y * .02 + uTime * .02)).r; float cr = 1. - smoothstep(.03, .4, texture2D(uN, vP.xz * .06 + k * .1).g); vec3 lc = mix(vec3(.5, .035, .004), vec3(3.4, 1.0, .14), clamp(smoothstep(.4, .66, k) + cr * .7, 0., 1.)); diffuseColor.rgb *= 1. - lv * .9; totalEmissiveRadiance += lc * lv; }`},wb={SKIN:"vec4 a = tri(p * uSc), b = tri(p * uSc * 2.9); float sz = smoothstep(.38, .62, gW + (.5 - vSk.z) * .22), sm = 1. - vSk.y * .7; return (mix(b.g * .34, a.g, sz) * .8 + b.g * .16) * .015 * sm / uSc - folds(gS) * .02 / uSc - scute(gS) * vSk.y * .024 / uSc;",HORN:"return tri(p * vec3(1.2, .35, 1.2)).r * .03;",ROCK:"return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;",BARK:"return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;",CLOTH:"return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;",EGG:"return tri(p * 1.7).b * .006;",CARD:"return 0.;",FISH:"return 0.;",GROUND:"vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 2.1 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;"};function ve(n,t={}){let{scale:e=1,sway:i=0,moss:s=0,mossC:r="#5c7a35",bend:o=!0,skyFog:a=!0,...l}=t,c=new ir({vertexColors:!0,metalness:0,roughness:.8,...l});return c.onBeforeCompile=h=>{Object.assign(h.uniforms,xn,{uSc:{value:e},uMoss:{value:Tt(r)},uMossK:{value:s}});let u=n==="GROUND";h.vertexShader=`varying vec3 vP, vNo; varying float vSd; ${n==="SKIN"?"attribute vec3 aSk; varying vec3 vSk; attribute vec4 aMk; varying vec4 vMk;":""} uniform vec2 uBend; uniform float uCamZ, uTime;
      ${u?"attribute vec4 aMix; attribute vec3 aRock; varying vec4 vMix; varying vec3 vRock;":""}
      `+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.; ${n==="SKIN"?"vSk = aSk; vMk = aMk; if (aMk.r + aMk.g + aMk.b <= 0.) vMk.w = -2.;":""}
        ${u?"vMix = aMix; vRock = aRock;":""}
        ${n==="FISH"?"{ float ph = instanceMatrix[3].x * .7 + instanceMatrix[3].z * .5; transformed.x += sin(uTime * 7. + ph * .02 + float(gl_InstanceID) * 1.7 - position.z * 2.2) * .13 * (position.z + 1.1); }":""}
        ${n==="EGG"?"vSd = modelMatrix[3].z * .137;":""}
        ${i?`{ float ph = 0.; 
          #ifdef USE_INSTANCING
            ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          #endif
          float k = ${i.toFixed(3)} * max(0., position.y); transformed.x += (sin(uTime * 1.6 + ph) + .5 * sin(uTime * 3.7 + ph * 2.3 + position.x)) * k; transformed.z += cos(uTime * 1.3 + ph) * k * .6;
          ${i>=.04?`#ifdef USE_INSTANCING
            transformed *= 1. - smoothstep(62., 88., distance(instanceMatrix[3].xyz, cameraPosition));
          #endif`:""}
          }`:""}`).replace("#include <project_vertex>",o?`vec4 mvPosition = vec4(transformed, 1.0); ${bg} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),h.fragmentShader=`#define BFAR ${n==="ROCK"||n==="GROUND"?"170.":"60."}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${u?"varying vec4 vMix; varying vec3 vRock;":""}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      ${n==="SKIN"?`varying vec3 vSk; varying vec4 vMk; float gS, gW, gF, gT; // \uBAB8\uC744 \uB530\uB77C \uAC00\uB85C\uB85C \uC811\uD788\uB294 \uC8FC\uB984\uACFC \uBC30\uC758 \uB760
      float gv(float p, float w) { return 1. - smoothstep(0., w, abs(fract(p) - .5)); }
      float folds(float s) { float br = smoothstep(.3, .62, fract(gW * 4.1 + s * .23)), p = s * 3.3 * uSc + gW * .75; return clamp((gv(p, .1) * (.35 + .65 * br) + gv(p * 2.7 + gW * .5, .16) * .5 * (1. - br * .6) + gv(p * 6.3 + gW * .8, .26) * .22) * gF, 0., 1.); }
      float scute(float s) { return 1. - smoothstep(0., .2, abs(fract(s * 4.2 * uSc + gW * .5) - .5)); }`:""}
      float hgt(vec3 p) { ${wb[n]} }
      `+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${Sb[n]} }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(rgh, .04, 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${n==="CARD"||n==="FISH"?"":`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); ${n==="SKIN"?"float dsx = dFdx(vSk.x), dsy = dFdy(vSk.x), dtx = dFdx(gT), dty = dFdy(gT);":""} float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); ${n==="SKIN"?"float s0 = gS; gS = s0 + dsx; hx = (hgt(vP + px) - h0 + dtx) * bf; gS = s0 + dsy; hy = (hgt(vP + py) - h0 + dty) * bf; gS = s0;":"hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf;"} }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`).replace("#include <fog_fragment>",Sg),i&&(h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;
#include <color_fragment>`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;`)),n==="CARD"&&(h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <opaque_fragment>",`{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }
#include <opaque_fragment>`))},c.customProgramCacheKey=()=>["v14",n,i,o].join(),c}function sl(n){return new Be({fog:!0,side:ke,...n,uniforms:{...Ei.clone(At.fog),...xn,...n.uniforms||{}},vertexShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${bg} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${n.fragmentShader.replace("//FOG",Sg.replace("#ifdef USE_FOG","").replace("#endif",""))}`})}function qi(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,n,t);let o=r.getImageData(0,0,n,t),a=o.data,l=Tt(i).convertLinearToSRGB();for(let u=0;u<a.length;u+=4)a[u+3]<12&&(a[u]=l.r*255,a[u+1]=l.g*255,a[u+2]=l.b*255,a[u+3]=0);let c=new Uint8Array(a.length);for(let u=0;u<t;u++)c.set(a.subarray(u*n*4,(u+1)*n*4),(t-1-u)*n*4);let h=new wi(c,n,t);return h.colorSpace=Tn,h.magFilter=an,h.minFilter=Gi,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var gn=(n,t,e)=>`hsl(${n} ${t}% ${e}%)`,Ce=(n,t)=>n+Math.random()*(t-n);function Bh(n,t,e,i,s,r,o,a,l){n.save(),n.translate(t,e),n.rotate(r);let c=n.createLinearGradient(0,-s,0,s);c.addColorStop(0,gn(o,a,l*1.18)),c.addColorStop(.49,gn(o,a,l)),c.addColorStop(.51,gn(o,a,l*.72)),c.addColorStop(1,gn(o,a,l*.86)),n.fillStyle=c,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(i*.35,-s*1.3,i,0),n.quadraticCurveTo(i*.35,s*1.3,0,0),n.fill(),n.strokeStyle=gn(o,a*.7,l*1.35),n.lineWidth=Math.max(.6,s*.08),n.beginPath(),n.moveTo(0,0),n.lineTo(i*.92,0),n.stroke(),n.restore()}var kn={leaves:qi(512,512,(n,t)=>{for(let e=0;e<230;e++){let i=Ce(0,6.28),s=Math.sqrt(Math.random())*t*.4,r=e/230;Bh(n,t/2+Math.cos(i)*s,t/2+Math.sin(i)*s,Ce(34,62),Ce(9,15),i+Ce(-1,1),Ce(84,112),Ce(45,62),15+r*20+Ce(-3,4))}},"#3c5f22"),frond:qi(256,1024,(n,t,e)=>{n.strokeStyle="#8d8a45",n.lineWidth=7,n.beginPath(),n.moveTo(t/2,e),n.lineTo(t/2,20),n.stroke();for(let i=e-90,s=0;i>12;i-=10.5,s++){let r=1-i/e,o=t*.52*Math.sin(Math.PI*Math.min(1,r*.86+.12));for(let a of[-1,1])Bh(n,t/2,i,o,7.5,a>0?-.72+Ce(-.07,.07):Math.PI+.72+Ce(-.07,.07),Ce(82,104),Ce(44,58),Ce(23,34))}},"#4a6b26"),blade:qi(256,768,(n,t,e)=>{let i=(r,o)=>t*.47*Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(o,.72)*.93+.06)),.8)*(.84+.16*Math.abs(Math.sin(o*17+r))),s=n.createLinearGradient(0,0,t,0);s.addColorStop(0,gn(76,58,45)),s.addColorStop(.47,gn(88,52,35)),s.addColorStop(.53,gn(92,52,27)),s.addColorStop(1,gn(80,56,38)),n.fillStyle=s,n.beginPath(),n.moveTo(t/2,e);for(let r=0;r<=90;r++)n.lineTo(t/2+i(1,r/90),e-r/90*(e-8));for(let r=90;r>=0;r--)n.lineTo(t/2-i(2,r/90),e-r/90*(e-8));n.fill(),n.globalCompositeOperation="source-atop";for(let r=0;r<26;r++)for(let o of[-1,1]){let a=e-r*29;n.strokeStyle=r%2?gn(96,50,22):gn(72,60,50),n.lineWidth=3,n.beginPath(),n.moveTo(t/2,a),n.quadraticCurveTo(t/2+o*t*.25,a-26,t/2+o*t*.5,a-82),n.stroke()}n.strokeStyle=gn(68,62,60),n.lineWidth=9,n.beginPath(),n.moveTo(t/2,e),n.lineTo(t/2,24),n.stroke(),n.globalCompositeOperation="source-over"},"#5d8128"),fern:qi(256,512,(n,t,e)=>{n.strokeStyle="#7c9440",n.lineWidth=4,n.beginPath(),n.moveTo(t/2,e),n.lineTo(t/2,8),n.stroke();for(let i=e-34;i>8;i-=13){let s=1-i/e,r=t*.47*Math.pow(1-s,.7)*Math.min(1,s*7);for(let o of[-1,1])for(let a=0;a<7;a++){let l=a/7,c=o>0?-.35:Math.PI+.35;Bh(n,t/2+Math.cos(c)*r*l,i+Math.sin(c)*r*l,r*.26*(1-l*.5)+4,3.6,c+(a%2?.8:-.8),Ce(86,108),Ce(48,62),Ce(26,37))}}},"#55792c"),grass:qi(512,256,(n,t,e)=>{for(let i=0;i<120;i++){let s=i/120,r=Ce(t*.06,t*.94),o=Ce(.45,.97)*e*(.75+.25*Math.sin(r/t*3.14)),a=Ce(-34,34),l=n.createLinearGradient(0,e,0,e-o),c=Ce(80,98);l.addColorStop(0,gn(c,56,25+s*6)),l.addColorStop(1,gn(c-8,58,34+s*15)),n.fillStyle=l,n.beginPath(),n.moveTo(r-4,e),n.quadraticCurveTo(r-2+a*.2,e-o*.6,r+a,e-o),n.quadraticCurveTo(r+4+a*.25,e-o*.55,r+4.5,e),n.fill()}},"#4c6a24"),flowers:qi(512,512,(n,t,e)=>{let i=[["#fff","#f7d23e"],["#ff86ab","#ffe39a"],["#c79bff","#ffe27a"],["#ffd54a","#e8902a"]];for(let s=0;s<26;s++){let r=Ce(t*.1,t*.9),o=Ce(.4,.92)*e,a=Ce(-24,24),l=r+a,c=e-o;n.strokeStyle=gn(95,45,Ce(22,34)),n.lineWidth=3.5,n.beginPath(),n.moveTo(r,e),n.quadraticCurveTo(r,e-o*.5,l,c),n.stroke(),Bh(n,r,e-o*.35,40,7,-.7,95,50,28);let[h,u]=i[s%4],f=Ce(15,24),d=7;for(let p=0;p<d;p++){n.save(),n.translate(l,c),n.rotate(p/d*6.28),n.scale(1,.5);let v=n.createRadialGradient(f*.7,0,1,f*.7,0,f*.75);v.addColorStop(0,"#fff"),v.addColorStop(.35,h),v.addColorStop(1,h),n.fillStyle=v,n.beginPath(),n.arc(f*.7,0,f*.62,0,7),n.fill(),n.restore()}n.fillStyle=u,n.beginPath(),n.arc(l,c,f*.34,0,7),n.fill()}},"#5b7a34"),kelp:qi(128,512,(n,t,e)=>{for(let[i,s,r,o]of[[64,10,15,58],[36,7,9,48],[94,8,9,70]]){let a=n.createLinearGradient(i-r,0,i+r,0);a.addColorStop(0,gn(0,0,o)),a.addColorStop(.5,gn(0,0,o+26)),a.addColorStop(1,gn(0,0,o-6)),n.fillStyle=a,n.beginPath();for(let l=0;l<=40;l++){let c=l/40;n.lineTo(i+Math.sin(c*13+i)*s-r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(i===64?.98:.8))}for(let l=40;l>=0;l--){let c=l/40;n.lineTo(i+Math.sin(c*13+i)*s+r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(i===64?.98:.8))}n.fill()}},"#b0b0b0"),fan:qi(512,512,(n,t,e)=>{n.lineCap="round";let i=(s,r,o,a,l)=>{if(l<0||a<5)return;let c=s+Math.cos(o)*a,h=r+Math.sin(o)*a;n.strokeStyle=gn(0,0,92-l*5),n.lineWidth=2+l*2.1,n.beginPath(),n.moveTo(s,r),n.lineTo(c,h),n.stroke(),i(c,h,o-Ce(.14,.5),a*Ce(.8,.95),l-1),i(c,h,o+Ce(.14,.5),a*Ce(.8,.95),l-1)};i(t/2,e,-1.57,84,8),i(t/2,e,-1.95,70,7),i(t/2,e,-1.2,70,7)},"#d0d0d0"),soft:qi(128,128,(n,t)=>{let e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffb0"),e.addColorStop(1,"#fff0"),n.fillStyle=e,n.fillRect(0,0,t,t)},"#ffffff"),smoke:qi(256,256,(n,t)=>{for(let e=0;e<90;e++){let i=Ce(0,6.28),s=Math.sqrt(Math.random())*74,r=Ce(18,44)*(1-s/130),o=128+Math.cos(i)*s,a=128+Math.sin(i)*s,l=62+(128-a)*.26+Ce(-7,7),c=n.createRadialGradient(o,a,0,o,a,r);c.addColorStop(0,`hsl(0 0% ${l}% / .42)`),c.addColorStop(1,`hsl(0 0% ${l}% / 0)`),n.fillStyle=c,n.fillRect(0,0,t,t)}},"#c0c0c0")};function Yi(n){let t=[],e=[],i=[],s=[],r=[],o=new U,a=new Ze,l=new je;for(let h of n){let u=h.seg||1,f=t.length/3,d=h.c??1;l.setFromEuler(a.set(...h.r,"YXZ"));for(let p=0;p<=u;p++)for(let v of[-1,0,1]){let m=p/u;o.set(v*h.w/2,h.mid?(m-.5)*h.h:m*h.h*(1-(h.droop||0)*m*.35),(h.droop?-m*m*h.h*h.droop:0)-Math.abs(v)*(h.fold||0)*h.w).applyQuaternion(l),t.push(o.x+h.p[0],o.y+h.p[1],o.z+h.p[2]);let g=h.n?o.set(...h.n):o.set(0,.5,1).applyQuaternion(l);g.normalize(),h.up&&g.lerp(new U(0,1,0),h.up).normalize(),e.push(g.x,g.y,g.z),i.push((v+1)/2,m);let _=d*(h.shade?le(h.shade,1,m):1);s.push(_,_,_)}for(let p=0;p<u;p++)for(let v of[0,1]){let m=f+p*3+v;r.push(m,m+1,m+3,m+1,m+4,m+3)}}let c=new Te;return c.setAttribute("position",new qt(t,3)),c.setAttribute("normal",new qt(e,3)),c.setAttribute("uv",new qt(i,2)),c.setAttribute("color",new qt(s,3)),c.setIndex(r),c}function ln(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=wg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=wg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function wg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Fn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Tb=new Float64Array(1),WE=new Int32Array(Tb.buffer);var Mo=(n,t,e)=>new U(n,t,e),pd=class{constructor(){this.a=null,this.b=null,this.ra=.5,this.rb=.5,this.w=.5,this.k=.5,this.bone=null,this.cut=!1,this.g=0,this.sk=!1,this.s0=.5,this.s1=.5,this.limb=!1,this.tor=!1,this.fold=.5,this.vy=.5,this.vz=.5,this.F=.5,this.ax=.5,this.ay=.5,this.az=.5,this.dx=.5,this.dy=.5,this.dz=.5,this.l=.5,this.m=.5}};function _d(n){let t=n.map(o=>{let[a,l,c]=o.a,[h,u,f]=o.b,d=(h-a)/o.w,p=f-c,v=u-l,m=o.flat||1;v/=m;let g=new pd;return g.a=o.a,g.b=o.b,g.ra=+o.ra,g.rb=+o.rb,g.w=+o.w,g.k=+o.k,g.bone=o.bone,g.cut=!!o.cut,g.g=o.g|0,g.sk=o.s0!==void 0,g.s0=+(o.s0||0),g.s1=+(o.s1||0),g.limb=!!o.limb,g.tor=!!o.tor,g.fold=+(o.fold??(o.w<.35?0:.15)),g.vy=+(o.vy||0),g.vz=+(o.vz||0),g.F=+m,g.ax=+a,g.ay=+l,g.az=+c,g.dx=+d,g.dy=+v,g.dz=+p,g.l=d*d+v*v+p*p||1e-9,g.m=Math.min(1,o.w,m),g}),e=(o,a,l,c)=>{let h=(a-o.ax)/o.w,u=(l-o.ay)/o.F,f=c-o.az,d=Re((h*o.dx+u*o.dy+f*o.dz)/o.l,0,1),p=h-o.dx*d,v=u-o.dy*d,m=f-o.dz*d;return(Math.sqrt(p*p+v*v+m*m)-(o.ra+(o.rb-o.ra)*d))*o.m},i=o=>(a,l,c)=>{let h=1e9;for(let u=0;u<o.length;u++){let f=o[u],d=e(f,a,l,c);if(f.g)for(;u+1<o.length&&o[u+1].g===f.g;){let v=e(o[++u],a,l,c);v<d&&(d=v)}let p=f.k;if(f.cut){let v=Re(.5-.5*(h+d)/p,0,1);h=h*(1-v)+-d*v+p*v*(1-v)}else{let v=Re(.5+.5*(h-d)/p,0,1);h=h===1e9?d:h*(1-v)+d*v-p*v*(1-v)}}return h},s=t.reduce((o,a)=>Math.max(o,a.k),0),r=(o,a,l,c)=>{let h=t.map(p=>e(p,o,a,l)),u=1e9;t.forEach((p,v)=>{p.cut||(u=Math.min(u,h[v]))});let f=t.filter((p,v)=>p.cut?h[v]<c+p.k:h[v]<u+s*1.5+c*2),d=i(f);return d.Q=f,d};return{f:i(t),P:t,one:e,near:r}}function cn(n,t,e,i){let{f:s,P:r,one:o,near:a}=_d(n),l=n.some(K=>K.s0!==void 0),c=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(let K of n)if(!K.cut)for(let[z,$]of[[K.a,K.ra],[K.b,K.rb]])for(let rt=0;rt<3;rt++){let Pt=$*(rt?1:Math.max(1,K.w))+t*3;c[rt]=Math.min(c[rt],z[rt]-Pt),h[rt]=Math.max(h[rt],z[rt]+Pt)}let u=4,f=c.map((K,z)=>Math.ceil((h[z]-K)/t/u)*u+1),[d,p,v]=f,m=new Float32Array(d*p*v).fill(1),g=(K,z,$)=>($*p+z)*d+K,_=u/2*t,w=_*1.75+t*1.8;for(let K=0;K<v-1;K+=u)for(let z=0;z<p-1;z+=u)for(let $=0;$<d-1;$+=u){let rt=c[0]+$*t+_,Pt=c[1]+z*t+_,ut=c[2]+K*t+_,Dt=s(rt,Pt,ut);if(Math.abs(Dt)>w*1.35){if(Dt<0)for(let pt=0;pt<=u;pt++)for(let Ht=0;Ht<=u;Ht++)for(let Kt=0;Kt<=u;Kt++)m[g($+Kt,z+Ht,K+pt)]=-1;continue}let ge=r.length>12?a(rt,Pt,ut,_*1.75):s;for(let pt=0;pt<=u;pt++)for(let Ht=0;Ht<=u;Ht++)for(let Kt=0;Kt<=u;Kt++)m[g($+Kt,z+Ht,K+pt)]=ge(c[0]+($+Kt)*t,c[1]+(z+Ht)*t,c[2]+(K+pt)*t)}let M=new Int32Array(d*p*v).fill(-1),A=[],b=[],x=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=new Float32Array(8);for(let K=0;K<v-1;K++)for(let z=0;z<p-1;z++)for(let $=0;$<d-1;$++){let rt=0;for(let pt=0;pt<8;pt++)T[pt]=m[g($+x[pt][0],z+x[pt][1],K+x[pt][2])],T[pt]<0&&(rt|=1<<pt);if(rt===0||rt===255)continue;let Pt=0,ut=0,Dt=0,ge=0;for(let[pt,Ht]of y)if(T[pt]<0!=T[Ht]<0){let Kt=T[pt]/(T[pt]-T[Ht]);Pt+=le(x[pt][0],x[Ht][0],Kt),ut+=le(x[pt][1],x[Ht][1],Kt),Dt+=le(x[pt][2],x[Ht][2],Kt),ge++}M[g($,z,K)]=A.length/3,A.push(c[0]+($+Pt/ge)*t,c[1]+(z+ut/ge)*t,c[2]+(K+Dt/ge)*t)}let S=(K,z,$,rt,Pt)=>{K<0||z<0||$<0||rt<0||(Pt?b.push(K,z,$,K,$,rt):b.push(K,$,z,K,rt,$))};for(let K=1;K<v-1;K++)for(let z=1;z<p-1;z++)for(let $=1;$<d-1;$++){let rt=m[g($,z,K)]<0;rt!==m[g($+1,z,K)]<0&&S(M[g($,z-1,K-1)],M[g($,z,K-1)],M[g($,z,K)],M[g($,z-1,K)],rt),rt!==m[g($,z+1,K)]<0&&S(M[g($-1,z,K-1)],M[g($-1,z,K)],M[g($,z,K)],M[g($,z,K-1)],rt),rt!==m[g($,z,K+1)]<0&&S(M[g($-1,z-1,K)],M[g($,z-1,K)],M[g($,z,K)],M[g($-1,z,K)],rt)}let C=A.length/3,L=new Float32Array(C*3),P=new Float32Array(C*3),D=t*.7,k=[],H=[],F=i&&i.map(K=>K[0]),Y=l&&new Float32Array(C*3),V=l&&new Float32Array(C*4),et=new Map,ht=t*6;for(let K=0;K<C;K++){let z=A[K*3],$=A[K*3+1],rt=A[K*3+2],Pt,ut,Dt,ge,pt=s;if(r.length>12){let vt=Math.floor(z/ht),dt=Math.floor($/ht),$t=Math.floor(rt/ht),Ft=(vt*1009+dt)*1009+$t;pt=et.get(Ft),pt||et.set(Ft,pt=a((vt+.5)*ht,(dt+.5)*ht,($t+.5)*ht,ht*.87+t*8))}for(let vt=0;vt<2;vt++)if(Pt=pt(z+D,$,rt)-pt(z-D,$,rt),ut=pt(z,$+D,rt)-pt(z,$-D,rt),Dt=pt(z,$,rt+D)-pt(z,$,rt-D),ge=Math.hypot(Pt,ut,Dt)||1,Pt/=ge,ut/=ge,Dt/=ge,vt===0){let dt=Re(pt(z,$,rt),-t,t)*.8;z-=Pt*dt,$-=ut*dt,rt-=Dt*dt}A[K*3]=z,A[K*3+1]=$,A[K*3+2]=rt,L[K*3]=Pt,L[K*3+1]=ut,L[K*3+2]=Dt;let Ht=t*7,Kt=Re(pt(z+Pt*Ht,$+ut*Ht,rt+Dt*Ht)/Ht,0,1),nt=l?Pb(pt.Q||r,o,z,$,rt,Pt,ut,Dt):0,gt=e(z,$,rt,Pt,ut,Dt,nt),ft=.34+.66*Kt;if(P[K*3]=gt.r*ft,P[K*3+1]=gt.g*ft,P[K*3+2]=gt.b*ft,l){Y[K*3]=nt.s,Y[K*3+1]=nt.belly,Y[K*3+2]=nt.fold;let vt=gt.mk;V[K*4+3]=vt?gt.f:-2,vt&&(V[K*4]=vt.r*ft,V[K*4+1]=vt.g*ft,V[K*4+2]=vt.b*ft)}if(i){let vt={},dt=1e9,$t=pt.Q||r,Ft=$t.map(Wt=>Wt.cut?1e9:o(Wt,z,$,rt));for(let Wt of Ft)dt=Math.min(dt,Wt);$t.forEach((Wt,O)=>{let Ve=Math.exp(-(Ft[O]-dt)/(Wt.k*.62));Ve>.02&&(vt[Wt.bone]=Wt.g?Math.max(vt[Wt.bone]||0,Ve):(vt[Wt.bone]||0)+Ve)});let se=Object.entries(vt).sort((Wt,O)=>O[1]-Wt[1]).slice(0,4),ue=se.reduce((Wt,O)=>Wt+O[1],0);for(let Wt=0;Wt<4;Wt++)k.push(se[Wt]?F.indexOf(se[Wt][0]):0),H.push(se[Wt]?se[Wt][1]/ue:0)}}let mt=new Te;return mt.setAttribute("position",new qt(A,3)),mt.setAttribute("normal",new De(L,3)),mt.setAttribute("color",new De(P,3)),mt.setIndex(b),l&&(mt.setAttribute("aSk",new De(Y,3)),mt.setAttribute("aMk",new De(V,4))),i&&(mt.setAttribute("skinIndex",new ws(k,4)),mt.setAttribute("skinWeight",new qt(H,4))),mt}var Eb=0,J=(n,t,e=.2)=>{let i=++Eb;return n.slice(1).map((s,r)=>{let o=n[r];return{c:i,a:o.slice(0,3),b:s.slice(0,3),ra:o[3],rb:s[3],w:((o[4]??1)+(s[4]??1))/2,k:e,bone:Array.isArray(t)?t[Math.min(r,t.length-1)]:t}})},Ab=0,Rb=n=>Re(.1+.7*Math.exp(-(((n-.42)/.13)**2))+.55*st(.62,.9,n),0,.9),Cb=/^(h|f)[RL]/,Ib=/^(body|neck|tail)/;function Pb(n,t,e,i,s,r,o,a){let l=1e9,c=0,h=0,u=0,f=0,d=0,p=0,v=n.map(m=>{let g=m.cut?1e9:t(m,e,i,s);return g<l&&(l=g),g});for(let m=0;m<n.length;m++){let g=n[m],_=Math.exp(-(v[m]-l)/.07);if(_<.03)continue;let w=-s,M=o;if(g.sk){let A=Re(((e-g.ax)/g.w*g.dx+(i-g.ay)/g.F*g.dy+(s-g.az)*g.dz)/g.l,0,1);w=g.s0+(g.s1-g.s0)*A,M=g.limb?.12+.4*r*Math.sign(e):-(o*g.vy+a*g.vz)}c+=w*_,u+=M*_,f+=g.fold*_,g.limb&&(d+=_),g.tor&&(p+=_),h+=_}return u/=h,{s:c/h,v:u,fold:f/h,leg:d/h,belly:st(-.42,-.72,u)*p/h}}function yd(n){let t=[],e=(i,s,r,o,a)=>.5*(2*s+(r-i)*a+(2*i-5*s+4*r-o)*a*a+(3*s-i-3*r+o)*a*a*a);for(let i=0;i<n.length;){let s=n[i];if(!s.c){t.push(s),i++;continue}let r=[];for(;i<n.length&&n[i].c===s.c;)r.push(n[i++]);let o=[[...r[0].a,r[0].ra,r[0].w],...r.map(g=>[...g.b,g.rb,g.w])],a=++Ab,l=r.length>1?3:1,c=String(s.bone),h=Cb.test(c)||c==="body"&&Math.abs(o[0][0])>.2&&Math.abs(o[o.length-1][0])>.2,u=/^tail/.test(c),f=Ib.test(c)&&!h||s.bone===0,d=h?o[0][1]:-o[0][2],p=o[0],v=/^neck/.test(c)?.6:u?.28:f?.2:.12,m=h||u||r[r.length-1].b[2]>r[0].a[2]?-1:1;r.forEach((g,_)=>{let w=o[Math.max(0,_-1)],M=o[_],A=o[_+1],b=o[Math.min(o.length-1,_+2)];for(let x=1;x<=l;x++){let y=M.map((F,Y)=>{let V=e(w[Y],M[Y],A[Y],b[Y],x/l);return Y>2?Re(V,Math.min(M[Y],A[Y])*.96,Math.max(M[Y],A[Y])*1.04):V}),T=y[0]-p[0],S=y[1]-p[1],C=y[2]-p[2],L=Math.hypot(T,S,C)||1e-6,P=d+m*L,D=g.k*.1,k=Math.hypot(S,C)||1,H=u||m<0&&!h?-1:1;t.push({...g,a:p.slice(0,3),b:y.slice(0,3),ra:p[3]+D,rb:y[3]+D,w:(p[4]+y[4])/2,g:a,s0:d,s1:P,limb:h,tor:f,fold:h?Rb((_+x/l)/r.length):v,vy:H*C/k||(S||C?0:-1),vz:-H*S/k}),d=P,p=y}})}return t}var Je=(n,t,e,i,s,r=.12,o=1)=>({a:[n,t,e],b:[n,t,e+.001],ra:i,rb:i,w:o,k:r,bone:s}),en=n=>[1,-1].flatMap(n),vn=(n,t,e,i,s,r,o=0,a=0,l=0,c=0)=>{let h=new ei(n*.03,n,t,14,8),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=u.getY(f)/t+.5;u.setZ(f,u.getZ(f)+c*d*d*t),u.setY(f,u.getY(f)+t/2)}return h.computeVertexNormals(),Pe(h,e,(f,d)=>.55+.6*d/t),h.applyMatrix4(new te().compose(Mo(i,s,r),new je().setFromEuler(new Ze(o,a,l)),Mo(1,1,1)))};function Lb(n,t,e,i,s,r,o,a){let l=[],c=[],h=[],d=Tt(e),p=Tt(i),v=Tt("#f7dd5e"),m=_=>n*(_<.36?le(.62,1.08,st(0,.36,_)):1.08*Math.pow(Math.max(0,1-(_-.36)/.64),.72));for(let _ of[1,-1]){let w=l.length/3;for(let M=0;M<=16;M++)for(let A=0;A<=16;A++){let b=M/16,x=A/16*2-1,y=Math.atan2(x*m(b),b*t+t*.22),T=Math.pow(Math.abs(Math.sin(y*17+x*.6)),.5),S=Math.max(Math.abs(x),b),C=(.1*Math.sqrt(Math.max(0,1-S*S))+.014*T*(1-S))*(.6+t*.5);l.push(_*C,b*t,x*m(b));let L=d.clone().lerp(p,st(.16,.92,Math.hypot(x*.62,b)+(1-T)*-.16+.05)).lerp(v,st(.7,1,S)*.5).multiplyScalar(.74+.34*T);c.push(L.r,L.g,L.b)}for(let M=0;M<16;M++)for(let A=0;A<16;A++){let b=w+M*17+A,x=b+16+1;_>0?h.push(b,x,b+1,b+1,x,x+1):h.push(b,b+1,x,b+1,x+1,x)}}let g=new Te;return g.setAttribute("position",new qt(l,3)),g.setAttribute("color",new qt(c,3)),g.setIndex(h),g.computeVertexNormals(),g.rotateZ(a),g.translate(s,r,o),g.toNonIndexed()}var Db=(n,t,e,i,s)=>{let r=new fn(n,10,8);return r.scale(1,.95,.62),Pe(r,"#6a574b",(o,a)=>.75+.5*a/n),r.applyMatrix4(new te().compose(Mo(t,e,i),new je().setFromEuler(new Ze(0,s,0)),Mo(1,1,1)))};function Vh(n,t="#e39a2c",e=0,i=null,s=1){let r=new fn(n,40,30),o=r.attributes.position,a=[],l=Tt(t),c=Tt("#0a0604"),h=i||Tt("#3a2a1c"),u=Tt("#f3ecd9"),f=e===1?[[.7,c],[1.2,u],[9,h]]:e===2?[[.32,c],[.72,l],[1.12,u],[9,h]]:[[.53,c],[1,l],[9,h]];for(let d=0;d<o.count;d++){let p=Math.acos(Re(o.getX(d)/n,-1,1)),v=f[0][1].clone();for(let m=1;m<f.length;m++)v.lerp(f[m][1],st(f[m-1][0]-.04,f[m-1][0]+.04,p));if(e){let m=o.getY(d)/n,g=st(.4,.47,m+(e>1?.34*s*o.getZ(d)/n:0));v.lerp(c,st(.3,.4,m+(e>1?.34*s*o.getZ(d)/n:0))*.8).lerp(h,g)}a.push(v.r,v.g,v.b)}return r.setAttribute("color",new qt(a,3)),r}var Md={stripe:(n,t,e)=>st(.52,.7,Math.sin(n*e+xe(t*1.1,n*.9)*5)*.5+.5),spot:(n,t,e)=>st(.56,.64,We(n*e,t*e+9))},md=n=>Math.abs((n%1+1)%1-.5)*2,Nb=(n,t,e,i)=>(We(n*e+(xe(t*1.6+3,n*1.6)-.5)*1.5+20,t*e*1.15+(xe(n*1.6+8,t*1.6)-.5)*1.5+40)-i)*2,Ub={blotch:(n,t,e,i,s,r)=>Nb(n,t,r,le(.68,.47,st(.35,.95,i))+st(-.1,-.45,s)*.6),stripe:(n,t,e,i,s,r)=>(le(-.35,.56,st(.36,.9,i))-md(e*r+(xe(e*.9,i*3+2)-.5)*.7))*.9,zig:(n,t,e,i,s,r,o)=>{let a=-n*r*1.25+i*.7+(xe(n*1.1,i*2.2)-.5)*.5,l=Math.floor(a),c=(i-.6-.12*tn(l,3)-md(a)*.27)*2.6-o*.5,h=n*.82+t*.57,u=t*.82-n*.57,f=(We(h*2.7+31+xe(u,h)*.8,u*1.15+17)-.62-st(.55,.3,i)*.3)*2;return Math.max(c,f)},saddle:(n,t,e,i,s,r,o)=>-o*.55+(i-.56-.1*Math.sin(e*r*3)-(xe(e*1.5,4)-.5)*.35)*2.4,wave:(n,t,e,i,s,r)=>-(s+.16+.13*Math.sin(e*r*4+xe(e,2)*5))*1.5,dots:()=>-9},Fb=n=>(t,e,i,s,r,o,a)=>{let l=xe(i*.8+5,e*.8+t*.6),c=xe(i*2.7+1,e*2.7-t*2),h=a.v+(l-.5)*.5,u=n.pat==="wave",f=u?1:st(-.5,.12,h),d=Re(Math.asin(Re(a.v,-1,1))/Math.PI+.5,0,1),p=.8+l*.24+c*.16,v=n.bel.clone();u?v.copy(n.top):v.lerp(n.warm,st(-.62,-.3,h)).lerp(n.top,f),v.lerp(n.deep,st(.72,1,a.v)*.4*(1-a.leg)),n.head&&i<n.head[0]&&v.lerp(n.headC,st(n.head[0],n.head[1],i)*.7*f);let m=a.leg*st(n.mid*.8,n.mid*.15,e);if(m>.01&&v.lerp(n.foot,m*.75),v.multiplyScalar(p),n.pat){let g=Ub[n.pat](i,e-Math.abs(t)*.9,a.s,d,a.v,n.f,a.leg);v.mk=n.mark.clone().multiplyScalar(p),v.f=g<-5?g:Re(g-m*1.2,-1,1)}return v},Tg=(n,t)=>(e,i,s,r,o,a,l)=>t(n(e,i,s,r,o,a,l),e,i,s,l,o)||0,gd=(n,t,e)=>(n.lerp(t,e),n.mk&&n.mk.lerp(t,e),n),Sn=(n,t,e,i,s,r,o,a,l)=>{let c=Tt(n),h=Tt(t);return Fb({top:c,bel:h,mark:Tt(e),warm:c.clone().lerp(h,.62).multiply(new Rt(1.04,.94,.74)),deep:c.clone().multiplyScalar(.62),foot:c.clone().lerp(Tt("#c4bcae"),.72),mid:i,pat:r,f:o,head:a,headC:l&&Tt(l)})};function wn(n,t,e,i,s,r,o=3,a=0){let l=r?-1:1,c=[],h=[],u=[],f=a?[t*1.02,i*.52,e+l*s*.22]:[t*1.05,i*.53,e+l*s*.8],d=a?[t,i*.22,e-l*s*.06]:[t,i*.21,e-l*s*.55];for(let p of[1,-1]){let v=g=>[g[0]*p,...g.slice(1)],m=n+(p>0?"R":"L");a?c.push(...J([v([t*.84,i,e,s*1.42]),v([...f,s*.96]),v([...d,s*.76]),v([t,s*.66,e-s*.06,s*.78])],[m,m+"2",m+"3"],s*.5)):c.push(...J([v([t*.84,i,e,s*1.45]),v([t*1.02,i*.76,e+l*s*.42,s*1.2]),v([...f,s*.78]),v([t*1.02,i*.38,e+l*s*.1,s*.64]),v([...d,s*.4]),v([t,s*.42,e-s*.02,s*.4])],[m,m,m+"2",m+"2",m+"3"],s*.5));for(let g=0;g<o;g++){let _=(g-(o-1)/2)*(a?.62:.5),w=Math.sin(_),M=Math.cos(_);if(a){let A=t*p+w*s*.72,b=e-s*.06-M*s*.66;c.push(Je(A,s*.26,b,s*.34,m+"3",s*.16)),u.push([m+"3",Db(s*.25,A+w*s*.24,s*.22,b-M*s*.24,-_)])}else{let A=s*(g*2===o-1?1.75:1.4),b=(x,y,T)=>[t*p+w*A*x,y,e-s*.02-M*A*x,T];c.push(...J([b(.05,s*.38,s*.3),b(.5,s*.3,Math.max(.05,s*.22)),b(.9,s*.17,Math.max(.045,s*.19))],m+"3",s*.14)),u.push([m+"3",vn(s*.13,s*.5,"#3a3028",...b(.98,s*.2,0).slice(0,3),-1.85,-_,0,.12)])}}h.push([m,"body",[t*p,i,e]],[m+"2",m,v(f)],[m+"3",m+"2",v(d)])}return{out:c,bones:h,ex:u}}var rl=(n,t,e,i,s,r,o,a,l)=>{let c=new fn(1,10,8);return c.scale(n*1.5,t/2,n*.3),c.translate(0,t*.46,0),Pe(c,e,(h,u)=>.55+.6*u/t),c.applyMatrix4(new te().compose(Mo(i,s,r),new je().setFromEuler(new Ze(o,a,l)),Mo(1,1,1)))},yo=(n,t,e,i,s,r,o,a,l="head",c=0)=>Array.from({length:n*2},(h,u)=>{let f=u%2?1:-1,d=(u>>1)/(n-1);return[l,vn(a*.2,a*(.75+.35*((u>>1)%2)),"#f3ead2",le(t,e,d)*f,le(i,s,d),le(r,o,d),c?0:Math.PI,0,.06*f)]}),kh=(n,t=.12)=>({out:n.flatMap(([e,i,s,r,o,a,l])=>en(c=>J([[i*c,s,r,a,.9],[(i+o*.5)*c,s-.1,r+l*.45,a*.82],[(i+o)*c,s-.16,r+l,a*.3]],e+(c>0?"R":"L"),t).map(h=>({...h,flat:.3})))),bones:n.flatMap(([e,i,s,r])=>en(o=>[[e+(o>0?"R":"L"),"body",[i*o,s,r]]]))}),zh=(n,t,e,i,s,r)=>en(o=>[...J([[n*o,t,e,s*1.5],[(n+i*.16)*o,t-i*.42,e+i*.12,s]],"body",s),...J([[(n+i*.16)*o,t-i*.42,e+i*.12,s*.95],[(n+i*.1)*o,t-i*.62,e-i*.42,s*.6]],"body",s*.5),...[-.5,.5].map(a=>J([[(n+i*.1)*o,t-i*.62,e-i*.42,s*.42],[(n+i*.1+a*s*1.4)*o,t-i*.82,e-i*.6,s*.16]],"body",s*.2)[0])]),Eg=(n,t)=>{let e=wn("h",.52,.7,2.3,.4,1,3),i=wn("f",.48,-.95,1.95,.23,0,3,1);return{res:.062,paint:t,hip:2.3,eat:.62,legs:["h","f"],prims:[...J([[0,2.35,1.5,.5],[0,2.55,.7,.95,.86],[0,2.6,-.3,1,.86],[0,2.75,-1.2,.7,.86]],"body",.35),...J([[0,2.75,-1,.66],[0,3.35,-1.8,.4],[0,3.95,-2.2,.34]],["neck","neck2"],.25),...J([[0,3.98,-2.25,.34],[0,4,-2.8,.35,.85],[0,3.86,-3.35,.27,1],[0,3.78,-3.72,.16,1.9]],"head",.13),...J([[0,3.72,-2.7,.24],[0,3.62,-3.65,.1,2.2]],"jaw",.04),...en(s=>[Je(.24*s,4.14,-2.72,.15,"head",.09)]),...n?[...J([[0,4.12,-2.85,.18,.8],[0,4.62,-2.2,.17,.75],[0,4.86,-1.5,.15,.75],[0,4.85,-1,.09,.8]],"head",.1)]:J([[0,4.2,-2.95,.13],[0,4.3,-2.75,.1]],"head",.1),...J([[0,2.4,1.2,.62,.85],[0,2.3,2.5,.38,.8],[0,2.25,3.7,.22,.7],[0,2.3,4.9,.06]],["tail","tail2","tail3"],.25),...e.out,...i.out],bones:[["neck","body",[0,2.75,-1.1]],["neck2","neck",[0,3.35,-1.8]],["head","neck2",[0,3.95,-2.2]],["jaw","head",[0,3.75,-2.6]],["tail","body",[0,2.4,1.3]],["tail2","tail",[0,2.3,2.5]],["tail3","tail2",[0,2.25,3.7]],...e.bones,...i.bones],ex:[...e.ex,...i.ex],eye:["head",.31,4.12,-2.82,.09]}},Ag={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:()=>{let n=wn("h",.72,1.05,1.85,.43,1,3,1),t=wn("f",.78,-1.05,1.6,.37,0,4,1);return{hip:1.85,eat:.12,res:.062,paint:Tg(Sn("#a17c48","#ddd5c6","#432d20",1.7,.5,"blotch",1.75,[-2,-3.2],"#a87434"),(e,i,s,r)=>{if(r<-1.2&&s>2.5){let o=Math.hypot(i,s-2.42),a=st(.55,.8,o)*st(-2.35,-2.1,r);a>0&&(e.lerp(Tt("#5d4029"),a),e.mk&&(e.mk.lerp(Tt("#b98240"),a),e.f=le(e.f,(We(i*4.5+9,s*4.5)-.66)*2,a)))}return gd(e,Tt("#40302a"),st(-3.62,-3.74,r))}),legs:["h","f"],prims:[...J([[0,2,1.95,.55],[0,2.2,1.1,1,1.02],[0,2.18,0,1.12,1.08],[0,2.02,-1.05,.98,1],[0,1.95,-1.7,.7]],"body",.35),...J([[0,2,1.5,.68],[0,1.85,2.5,.4],[0,1.45,3.5,.2],[0,1.2,4.2,.07]],["tail","tail2","tail3"],.25),...J([[0,1.95,-1.4,.74],[0,2.02,-2.15,.66,.95]],"neck",.3),...J([[0,2.05,-2.2,.62,.95],[0,1.88,-2.95,.5,.82],[0,1.6,-3.5,.3,.68],[0,1.42,-3.86,.13,.6]],"head",.16),...J([[0,1.55,-2.5,.42,.9],[0,1.32,-3.4,.19,.8]],"jaw",.07),...en(e=>[Je(.42*e,2.32,-2.85,.24,"head",.14),Je(.5*e,1.75,-2.5,.26,"head",.16)]),...Array.from({length:13},(e,i)=>{let s=-.55+i/12*(Math.PI+1.1);return{a:[0,2.35,-2.05],b:[Math.cos(s)*1.28,2.42+Math.sin(s)*1.12,-1.55+Math.sin(s)*.22],ra:.2,rb:.13,w:1,k:.2,bone:"head"}}),...n.out,...t.out],bones:[["neck","body",[0,1.98,-1.4]],["head","neck",[0,2.05,-2.1]],["jaw","head",[0,1.7,-2.4]],["tail","body",[0,2,1.6]],["tail2","tail",[0,1.85,2.5]],["tail3","tail2",[0,1.45,3.5]],...n.bones,...t.bones],ex:[...n.ex,...t.ex,...en(e=>[["head",vn(.15,1.5,"#5a4438",.36*e,2.42,-2.95,-1.3,-.12*e,0,.16)]]),["head",vn(.13,.6,"#5a4438",0,1.98,-3.4,-.55)],...Array.from({length:11},(e,i)=>{let s=-.4+i/10*(Math.PI+.8);return["head",vn(.1,.24,"#ece2cc",Math.cos(s)*1.36,2.42+Math.sin(s)*1.2,-1.53+Math.sin(s)*.2,.1,0,s-Math.PI/2)]})],eye:["head",.55,2.26,-2.98,.125]}},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",1,1.6,3.5,.56,1,3,1),t=wn("f",1.05,-1.5,4.2,.52,0,4,1);return{hip:3.5,eat:-.12,res:.105,paint:Sn("#8b8272","#e6d59c","#ecd992",3.6,.3,"wave",.5),legs:["h","f"],prims:[...J([[0,3.7,2.6,.85],[0,4,1.5,1.5,.98],[0,4.4,0,1.75,1],[0,4.85,-1.5,1.45,.98],[0,5.3,-2.3,1.05]],"body",.6),...J([[0,5.2,-2.1,1.1],[0,6.7,-3.1,.74],[0,8.7,-4,.52],[0,10.5,-4.6,.4]],["neck","neck2","neck3"],.4),...J([[0,10.55,-4.6,.42],[0,10.95,-5.05,.46,.92],[0,10.8,-5.7,.34,1],[0,10.62,-6.2,.24,1.15]],"head",.16),...J([[0,10.6,-5.1,.28,1.1],[0,10.4,-6.05,.15,1.4]],"jaw",.06),...en(e=>[Je(.28*e,11.12,-5.2,.2,"head",.12)]),Je(0,11.25,-5.2,.24,"head",.16),...J([[0,3.8,2.2,.95],[0,3.4,4.2,.55],[0,2.7,6.2,.28],[0,2.2,8.2,.07]],["tail","tail2","tail3"],.4),...n.out,...t.out],bones:[["neck","body",[0,5.2,-2.1]],["neck2","neck",[0,6.7,-3.1]],["neck3","neck2",[0,8.7,-4]],["head","neck3",[0,10.5,-4.6]],["jaw","head",[0,10.7,-5]],["tail","body",[0,3.8,2.4]],["tail2","tail",[0,3.4,4.2]],["tail3","tail2",[0,2.7,6.2]],...n.bones,...t.bones],ex:[...n.ex,...t.ex],eye:["head",.4,11.08,-5.34,.12]}},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",.66,.95,2.15,.4,1,3,1),t=wn("f",.62,-1.15,1.45,.3,0,4,1);return{hip:2.15,eat:.2,res:.064,paint:Sn("#665b4c","#dcb03a","#8fb2c0",2,.4,"dots",1),legs:["h","f"],prims:[...J([[0,2.25,1.9,.5],[0,2.7,.9,1.02,.9],[0,2.55,-.2,1.08,.92],[0,1.95,-1.4,.76,.92],[0,1.65,-1.95,.42]],"body",.35),...J([[0,1.8,-1.6,.5],[0,1.6,-2.5,.33]],"neck",.25),...J([[0,1.62,-2.5,.33],[0,1.6,-3,.28,.95],[0,1.48,-3.55,.15,1]],"head",.12),...J([[0,1.46,-2.7,.2],[0,1.36,-3.45,.09,1.2]],"jaw",.04),...en(e=>[Je(.2*e,1.75,-2.98,.13,"head",.08)]),...J([[0,2.35,1.5,.62],[0,2.15,2.7,.36],[0,2.1,3.8,.2],[0,2.3,4.7,.07]],["tail","tail2","tail3"],.25),...n.out,...t.out],bones:[["neck","body",[0,1.8,-1.6]],["head","neck",[0,1.62,-2.5]],["jaw","head",[0,1.5,-2.7]],["tail","body",[0,2.35,1.6]],["tail2","tail",[0,2.15,2.7]],["tail3","tail2",[0,2.1,3.8]],...n.bones,...t.bones],ex:[...n.ex,...t.ex,...en(e=>[["tail3",vn(.08,.85,"#e9dcc0",.1*e,2.18,4.1,.5,0,-1.1*e)],["tail3",vn(.07,.7,"#e9dcc0",.06*e,2.24,4.45,.5,0,-1*e)]])],onTop:[...Array.from({length:17},(e,i)=>{let s=i/16,r=-2.45+s*5.9,o=.34+1.12*Math.pow(Math.sin(Math.PI*Re(s*.98+.04,0,1)),1.35),a=r<-1.75?"neck":r<1.6?"body":r<2.75?"tail":"tail2",l=i%2?.15:-.15;return[a,l*(.5+o*.5),r,-.1-o*.05,Lb(o*.54,o*1.12,"#4a3f1e","#e3b322",0,0,0,-l*.9)]})],eye:["head",.27,1.75,-3.05,.08]}},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:()=>Eg(1,Sn("#c2922f","#ecd9a0","#46331f",2.3,.45,"saddle",.8,[-2.6,-3.2],"#d39a2c")),\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:()=>Eg(0,Tg(Sn("#805833","#dcc698","#5f3a1c",2.3,.45,"saddle",.8),(n,t,e,i,s)=>(n.f=i<-1.1?(.42-md(i*2.9+e*1.1))*st(0,.3,s.v)*st(-1,-1.4,i)-.12:-1,gd(n,Tt("#2f211a"),st(-3.42,-3.52,i))))),\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",1,1,1.1,.33,1,3,1),t=wn("f",.95,-.95,1.05,.3,0,4,1),e=[];for(let i=-1.2;i<=1.7;i+=.42)for(let s=-3;s<=3;s++){let r=s*.37+(Math.round((i+1.2)/.42)%2?.18:0),o=1-Math.abs(i-.2)/2.6;Math.abs(r)<1.25*o&&e.push(["body",vn(.15,.22+.08*tn(s,i),"#b79a68",r,1.52+Math.sqrt(Math.max(0,1-(r/1.62)**2))*.84*(.72+o*.3)-.06,i,.3,0,-r*.75)])}for(let i=-1.2;i<=1.8;i+=.5)for(let s of[1,-1])e.push(["body",vn(.16,.62,"#dccba4",1.28*s*(1-Math.abs(i-.2)*.16),1.45,i,0,0,-1.45*s)]);return{hip:1.1,eat:.12,club:1,res:.062,paint:Sn("#96703a","#d9c08a","#54391f",1.4,.6,"blotch",1.8),legs:["h","f"],prims:[...J([[0,1.4,1.9,.5,1.3],[0,1.58,.9,.85,1.5],[0,1.6,-.2,.88,1.6],[0,1.5,-1.3,.68,1.45]],"body",.3),...J([[0,1.45,-1.2,.56,1.2],[0,1.35,-1.9,.46,1.2]],"neck",.2),...J([[0,1.36,-1.95,.46,1.25],[0,1.25,-2.5,.36,1.3],[0,1.1,-2.9,.2,1.4]],"head",.12),...J([[0,1.05,-2.1,.24,1.4],[0,.95,-2.8,.1,2]],"jaw",.04),...en(i=>[Je(.44*i,1.52,-2.35,.16,"head",.1)]),...J([[0,1.45,1.6,.5,1.2],[0,1.35,2.7,.3],[0,1.35,3.8,.2]],["tail","tail2"],.2),...en(i=>[Je(.27*i,1.36,4.1,.36,"tail2",.15)]),Je(0,1.38,4.35,.3,"tail2",.15),...n.out,...t.out],bones:[["neck","body",[0,1.45,-1.3]],["head","neck",[0,1.35,-1.95]],["jaw","head",[0,1.1,-2.1]],["tail","body",[0,1.45,1.7]],["tail2","tail",[0,1.35,2.7]],...n.bones,...t.bones],ex:[...n.ex,...t.ex,...e,...en(i=>[["head",vn(.13,.4,"#dccba4",.5*i,1.55,-1.95,.5,0,-1*i)]])],eye:["head",.52,1.5,-2.46,.08]}},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",.72,.45,3.35,.62,1,3),t=[];for(let e=0;e<9;e++)for(let i of[1,-1]){let s=e/8,r=-3.15-s*1.62,o=(.46-s*s*.24)*i;t.push(["head",vn(.055,.19+e%2*.05,"#f3ead2",o,5.37+s*.03,r,Math.PI,0,.08*i)]),e<8&&t.push(["jaw",vn(.045,.18,"#f3ead2",o*.84,5.06-s*.08,r+.1,0,0,0)])}return{hip:3.35,eat:.3,res:.085,paint:Sn("#5d653c","#e2d9c9","#1c2723",3.6,.32,"zig",.85,[-2.9,-4],"#505d33"),legs:["h"],prims:[...J([[0,3.6,1.8,.72,.85],[0,3.8,.8,1.15,.84],[0,3.95,-.5,1.25,.84],[0,4.4,-1.6,.92,.86]],"body",.45),...J([[0,4.3,-1.3,.9,.85],[0,5.05,-2,.68,.85],[0,5.55,-2.5,.62,.9]],["neck","neck2"],.35),...J([[0,5.65,-2.5,.64,.92],[0,5.72,-3.1,.56,.95],[0,5.62,-3.9,.4,.88],[0,5.52,-4.65,.28,.92]],"head",.16),...J([[0,5.2,-2.6,.38,1.1],[0,4.95,-3.5,.26,1.45],[0,4.92,-4.5,.16,1.6]],"jaw",.06),...en(e=>[Je(.42*e,6.05,-3.2,.22,"head",.13),Je(.5*e,5.5,-2.75,.34,"head",.2),Je(.2*e,5.8,-4.5,.12,"head",.08),...J([[.7*e,3.9,-1.55,.24],[.86*e,3.4,-1.75,.14]],"body",.14),...J([[.86*e,3.4,-1.75,.13],[.74*e,3.32,-2.2,.09]],"body",.06),...J([[.72*e,3.34,-2.2,.06],[.66*e,3.18,-2.38,.035]],"body",.03)]),...J([[0,3.65,1.4,.92,.82],[0,3.6,3,.56,.82],[0,3.6,4.6,.32,.82],[0,3.8,6.4,.08]],["tail","tail2","tail3"],.4),...n.out],bones:[["neck","body",[0,4.35,-1.4]],["neck2","neck",[0,5.05,-2]],["head","neck2",[0,5.6,-2.5]],["jaw","head",[0,5.35,-2.75]],["tail","body",[0,3.65,1.6]],["tail2","tail",[0,3.6,3]],["tail3","tail2",[0,3.6,4.6]],...n.bones],onTop:Array.from({length:30},(e,i)=>{let s=-2.5+i*.29,r=.3*Math.sin(Math.PI*Re((i+2)/33,0,1))+.07;return[s<-2.1?"neck2":s<-1.4?"neck":s<1.6?"body":s<3?"tail":s<4.6?"tail2":"tail3",0,s,-.05,vn(r*.62,r,"#b8401f",0,0,0,.55,0,0,.2)]}),ex:[...n.ex,...t],eye:["head",.53,5.98,-3.36,.125],roar:.55}},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>({swim:1,res:.07,paint:Sn("#33505e","#c3ccc0","#1e343f",.4,.9,"blotch",1.6),legs:[],prims:[...J([[0,.2,2,.45,1.2],[0,.35,.8,.85,1.45],[0,.4,-.4,.88,1.45],[0,.42,-1.5,.58,1.2]],"body",.35),...J([[0,.45,-1.3,.56],[0,1.4,-2.3,.4],[0,2.8,-2.75,.3],[0,3.85,-3.1,.27]],["neck","neck2","neck3"],.25),...J([[0,3.9,-3.1,.29],[0,3.95,-3.6,.27,1],[0,3.82,-4.35,.12,1.2]],"head",.12),...J([[0,3.76,-3.5,.17,1.2],[0,3.68,-4.3,.07,1.6]],"jaw",.04),...en(n=>[Je(.2*n,4.1,-3.58,.12,"head",.07),...J([[1*n,.2,-.9,.3],[2.4*n,-.1,-.2,.12]],"fl"+(n>0?"R":"L"),.2),...J([[1*n,.2,1.2,.26],[2.1*n,-.1,1.9,.1]],"fl"+(n>0?"R":"L"),.2)]),...J([[0,.2,1.8,.4],[0,.1,3.4,.06]],"tail",.2)],bones:[["neck","body",[0,.45,-1.3]],["neck2","neck",[0,1.4,-2.3]],["neck3","neck2",[0,2.8,-2.75]],["head","neck3",[0,3.9,-3.1]],["jaw","head",[0,3.8,-3.4]],["tail","body",[0,.2,1.8]],["flR","body",[.9,.2,0]],["flL","body",[-.9,.2,0]]],ex:[],eye:["head",.27,4.08,-3.66,.075]}),\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:()=>{let n=wn("h",.36,.25,1.75,.21,1,3),t=["#8a5a34","#5a3a26","#c98a4a"],e=[];for(let i of[1,-1])for(let s=0;s<9;s++){let r=s/8;e.push(["body",rl(.1,.5+.42*Math.sin(r*2.6+.3),t[s%3],(.5-r*.02)*i,1.72-.3*Math.abs(r-.5),-.62-r*.5+.1,1.9+r*.25,.5*i,-.3*i)])}for(let i=0;i<12;i++){let s=i%2?1:-1,r=(i>>1)/5;e.push(["tail3",rl(.12,.95-r*.2,t[i%3],.03*s,2.02+r*.02,3.1+r*.62,1.45,.8*s*(1-r*.8),0)])}for(let i=0;i<7;i++)e.push(["head",rl(.06,.34-i*.02,t[(i+1)%3],i%2?.05:-.05,3.02-i*.1,-1.72+i*.11,.95+i*.1,0,0)]);for(let i of[1,-1])e.push(["h"+(i>0?"R":"L")+"3",vn(.045,.24,"#2b2420",.28*i,.14,.1,-.9,0,0,-.5)]);return{hip:1.75,eat:.45,res:.046,paint:Sn("#c8691f","#f0d488","#3a2418",1.9,.6,"stripe",2.7,[-1.5,-2.6],"#cf7a24"),legs:["h"],prims:[...J([[0,1.85,.85,.3,.85],[0,1.95,.2,.5,.84],[0,2.02,-.5,.5,.84],[0,2.2,-.95,.34,.86]],"body",.22),...J([[0,2.2,-.85,.33],[0,2.55,-1.25,.23],[0,2.86,-1.5,.21]],["neck","neck2"],.15),...J([[0,2.9,-1.55,.24,.85],[0,2.88,-1.95,.18,.8],[0,2.78,-2.5,.1,.8]],"head",.08),...J([[0,2.74,-1.65,.13],[0,2.66,-2.42,.055,1.2]],"jaw",.03),...zh(.42,1.95,-.72,.85,.085),...J([[0,1.9,.65,.36,.85],[0,1.95,1.6,.17],[0,2,2.7,.1],[0,2.02,3.8,.04]],["tail","tail2","tail3"],.15),...n.out],bones:[["neck","body",[0,2.2,-.9]],["neck2","neck",[0,2.55,-1.25]],["head","neck2",[0,2.88,-1.52]],["jaw","head",[0,2.8,-1.65]],["tail","body",[0,1.9,.7]],["tail2","tail",[0,1.95,1.6]],["tail3","tail2",[0,2,2.7]],...n.bones],ex:[...n.ex,...e,...yo(6,.13,.07,2.75,2.7,-1.95,-2.45,.09)],eye:["head",.175,3,-1.92,.06],roar:.5}},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:()=>{let n=wn("h",.27,.2,1.5,.14,1,3);return{hip:1.5,eat:.7,res:.042,paint:Sn("#d0a52e","#f3e6a8","#4a3a1c",1.6,.7,"stripe",3.2),legs:["h"],prims:[...J([[0,1.55,.7,.22,.85],[0,1.62,.1,.38,.84],[0,1.72,-.45,.34,.84]],"body",.16),...J([[0,1.75,-.4,.27],[0,2.1,-.75,.15],[0,2.45,-.92,.14]],["neck","neck2"],.1),...J([[0,2.48,-.95,.18,.85],[0,2.44,-1.3,.125,.8],[0,2.37,-1.7,.07]],"head",.06),...J([[0,2.36,-1.02,.09],[0,2.28,-1.62,.052]],"jaw",.02),...zh(.27,1.65,-.45,.5,.055),...J([[0,1.55,.5,.26,.85],[0,1.6,1.4,.13],[0,1.7,2.4,.075],[0,1.85,3.5,.03]],["tail","tail2","tail3"],.1),...n.out],bones:[["neck","body",[0,1.75,-.45]],["neck2","neck",[0,2.1,-.75]],["head","neck2",[0,2.46,-.93]],["jaw","head",[0,2.4,-1.02]],["tail","body",[0,1.55,.55]],["tail2","tail",[0,1.6,1.4]],["tail3","tail2",[0,1.7,2.4]],...n.bones],ex:[...n.ex],eye:["head",.13,2.55,-1.22,.06]}},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:()=>{let n=wn("h",.4,.3,2.5,.235,1,3),t=[];for(let e of[1,-1])for(let i=0;i<7;i++)t.push(["body",rl(.1,.55+.3*Math.sin(i/6*3.1),i%2?"#7d6a52":"#c9b48c",.46*e,2.3,-.7-i*.07,1.95+i*.08,.5*e,-.3*e)]);for(let e=0;e<10;e++)t.push(["tail2",rl(.12,.8,e%2?"#7d6a52":"#c9b48c",.05*(e%2?1:-1),2.56,1.7+e*.12,1.5,.55*(e%2?1:-1),0)]);return{hip:2.5,eat:.72,res:.056,paint:Sn("#8d7f92","#f0e2c0","#43324a",2.5,.6,"blotch",2.4,[-1.9,-2.7],"#a08a8c"),legs:["h"],prims:[...J([[0,2.55,1,.34,.85],[0,2.65,.3,.62,.84],[0,2.75,-.45,.6,.84],[0,2.95,-.95,.38,.85]],"body",.25),...J([[0,2.95,-.85,.37],[0,3.6,-1.35,.2],[0,4.35,-1.55,.16],[0,4.75,-1.68,.16]],["neck","neck2","neck3"],.16),...J([[0,4.82,-1.72,.2,.85],[0,4.8,-2.1,.16,.8],[0,4.68,-2.7,.075,1.1]],"head",.08),...J([[0,4.66,-1.8,.1],[0,4.58,-2.62,.045,1.2]],"jaw",.025),...zh(.48,2.65,-.75,1.05,.09),...J([[0,2.6,.8,.42,.85],[0,2.55,1.8,.22],[0,2.5,2.9,.12],[0,2.5,4,.04]],["tail","tail2","tail3"],.18),...n.out],bones:[["neck","body",[0,2.95,-.9]],["neck2","neck",[0,3.6,-1.35]],["neck3","neck2",[0,4.35,-1.55]],["head","neck3",[0,4.78,-1.7]],["jaw","head",[0,4.7,-1.8]],["tail","body",[0,2.6,.85]],["tail2","tail",[0,2.55,1.8]],["tail3","tail2",[0,2.5,2.9]],...n.bones],ex:[...n.ex,...t],eye:["head",.165,4.92,-2.02,.075]}},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",.48,.35,1.95,.34,1,3),t=[],e=[];for(let i=0;i<11;i++){let s=-1.9+i/10*3.8;t.push(["head",vn(.075,.2,"#e2cfa6",Math.sin(s)*.36,2.98,-1.6+Math.cos(s)*.36,1.2*Math.cos(s),0,-1.2*Math.sin(s))])}for(let i=0;i<6;i++)e.push(["head",i%2?.1:-.1,-2.18-(i>>1)*.1,-.03,vn(.05,.14,"#e2cfa6",0,0,0,-.4)]);return{hip:1.95,eat:.5,res:.054,paint:(i=>(s,r,o,a,l,c,h)=>{let u=i(s,r,o,a,l,c,h);return o<-1.2&&r>3?u.lerp(Tt("#d2553a"),st(3.02,3.2,r)*.85):u})(Sn("#9a6d55","#ead9b8","#4a2c26",1.95,.6,"blotch",2.3)),legs:["h"],prims:[...J([[0,1.95,1,.38,.9],[0,2.05,.3,.68,.88],[0,2.12,-.45,.62,.88],[0,2.35,-.95,.4]],"body",.28),...J([[0,2.3,-.8,.4],[0,2.65,-1.2,.3],[0,2.85,-1.45,.3]],["neck","neck2"],.18),...J([[0,2.95,-1.5,.34,.95],[0,2.86,-1.95,.28,.9],[0,2.72,-2.4,.15,.95]],"head",.1),{a:[0,3.04,-1.52],b:[0,3,-1.86],ra:.37,rb:.33,w:1,k:.16,bone:"head"},...J([[0,2.68,-1.6,.18,1.1],[0,2.58,-2.32,.08,1.3]],"jaw",.04),...zh(.5,2.05,-.72,.7,.085),...J([[0,1.95,.8,.46,.9],[0,1.95,1.8,.26],[0,1.98,2.8,.14],[0,2.02,3.7,.05]],["tail","tail2","tail3"],.2),...n.out],bones:[["neck","body",[0,2.3,-.85]],["neck2","neck",[0,2.65,-1.2]],["head","neck2",[0,2.88,-1.45]],["jaw","head",[0,2.75,-1.6]],["tail","body",[0,1.95,.85]],["tail2","tail",[0,1.95,1.8]],["tail3","tail2",[0,1.98,2.8]],...n.bones],onTop:e,ex:[...n.ex,...t],eye:["head",.27,2.93,-2,.075]}},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=wn("h",.62,.9,2,.46,1,3),t=Array.from({length:15},(i,s)=>{let r=s/14,o=1.9-r*3.5,a=2.35*Math.pow(Math.sin(Math.PI*(.08+r*.88)),.62);return{a:[0,2.9,o],b:[0,3+a,o+.12],ra:.5,rb:.34,w:.24,k:.22,bone:"body"}}),e=Sn("#5a7072","#dccfac","#2c4144",2.4,.5,"stripe",1.5,[-3.4,-5.2],"#5d7f78");return{hip:2,eat:.34,res:.086,paint:(i,s,r,o,a,l,c)=>{let h=e(i,s,r,o,a,l,c),u=st(3.35,3.9,s)*st(-2.1,-1.7,r)*(Math.abs(i)<.34?1:0);return u&&(h.f=-1),u?h.lerp(Tt("#c8452e").lerp(Tt("#f0a03c"),st(.45,.65,Math.sin(r*5.4)*.5+.5)*.9),u):h},legs:["h"],prims:[...J([[0,2.3,2.2,.6,.9],[0,2.45,1,.95,.88],[0,2.5,-.4,1,.88],[0,2.75,-1.6,.72,.88]],"body",.4),...t,...J([[0,2.75,-1.4,.68],[0,3.3,-2.35,.42],[0,3.85,-3,.38]],["neck","neck2"],.28),...J([[0,3.92,-3.05,.42,.85],[0,3.86,-3.7,.32,.75],[0,3.66,-4.5,.19,.85],[0,3.55,-5.3,.19,.95]],"head",.12),...J([[0,3.62,-3.15,.24],[0,3.42,-4.3,.12,1.05],[0,3.32,-5.2,.12,1.15]],"jaw",.05),Je(0,4.2,-3.75,.14,"head",.12),...en(i=>[...J([[.62*i,2.5,-1.5,.26],[.84*i,1.85,-1.35,.17]],"body",.15),...J([[.84*i,1.85,-1.35,.17],[.72*i,1.35,-2,.12]],"body",.08),...[-.5,0,.5].flatMap(s=>J([[.72*i,1.35,-2,.075],[(.7+s*.22)*i,1.08,-2.35,.035]],"body",.04))]),...J([[0,2.35,1.9,.75,.85],[0,2.2,3.4,.46,.8],[0,2.15,5.2,.26,.7],[0,2.2,7.2,.07]],["tail","tail2","tail3"],.35),...Array.from({length:8},(i,s)=>{let r=s/7,o=3.4+r*3.6,a=.95*Math.sin(Math.PI*(.12+r*.82));return{a:[0,2.25,o],b:[0,2.3+a,o+.15],ra:.28,rb:.2,w:.3,k:.2,bone:o<5.2?"tail2":"tail3"}}),...n.out],bones:[["neck","body",[0,2.75,-1.5]],["neck2","neck",[0,3.3,-2.35]],["head","neck2",[0,3.88,-3]],["jaw","head",[0,3.7,-3.2]],["tail","body",[0,2.35,2]],["tail2","tail",[0,2.2,3.4]],["tail3","tail2",[0,2.15,5.2]],...n.bones],ex:[...n.ex,...yo(11,.2,.16,3.62,3.4,-3.8,-5.35,.2),...yo(9,.15,.13,3.5,3.4,-3.95,-5.2,.14,"jaw",1)],eye:["head",.29,4.08,-3.62,.085],roar:.45}},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:()=>{let n=wn("h",.8,1.5,2.75,.46,1,3,1),t=wn("f",.75,-1.35,2.35,.4,0,4,1),e=[];for(let i=0;i<22;i++){let s=1.6+i*.27;e.push([s<3.4?"tail":s<6?"tail2":"tail3",0,s,-.04,vn(.07,.3,"#a08a5e",0,0,0,.3)])}return{hip:2.75,eat:.3,whip:1,res:.098,paint:Sn("#7f7a6c","#e8d79c","#ecd58a",2.9,.4,"wave",.5),legs:["h","f"],prims:[...J([[0,3,2.2,.75],[0,3.2,1.2,1.15,.98],[0,3.15,-.1,1.22,1],[0,3.05,-1.4,.95,.98]],"body",.5),...J([[0,3.15,-1.3,.86],[0,3.6,-3,.5],[0,4.2,-5,.34],[0,4.75,-6.7,.26],[0,4.95,-7.4,.24]],["neck","neck2","neck3","neck4"],.35),...J([[0,4.98,-7.45,.27,.95],[0,4.88,-7.95,.25,.95],[0,4.7,-8.45,.17,1.2]],"head",.12),...J([[0,4.72,-7.7,.15],[0,4.58,-8.4,.08,1.7]],"jaw",.05),...J([[0,3.05,1.9,.82],[0,2.95,3.4,.5],[0,2.4,6,.22],[0,2.1,8.6,.11],[0,2.3,11.4,.1]],["tail","tail2","tail3","tail4"],.35),...n.out,...t.out],bones:[["neck","body",[0,3.15,-1.4]],["neck2","neck",[0,3.6,-3]],["neck3","neck2",[0,4.2,-5]],["neck4","neck3",[0,4.75,-6.7]],["head","neck4",[0,4.96,-7.4]],["jaw","head",[0,4.8,-7.7]],["tail","body",[0,3.05,2]],["tail2","tail",[0,2.95,3.4]],["tail3","tail2",[0,2.4,6]],["tail4","tail3",[0,2.1,8.6]],...n.bones,...t.bones],onTop:e,ex:[...n.ex,...t.ex],eye:["head",.235,5.02,-7.9,.08]}},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=kh([["fl",.75,.1,-.9,2.1,.36,.9],["hl",.7,.1,1.7,1.7,.32,.9]]);return{swim:1,res:.078,paint:Sn("#4a7f86","#e6e2c4","#1d5058",.25,.9,"blotch",1.7),legs:[],prims:[...J([[0,.1,2.5,.5,1.1],[0,.22,1.2,.95,1.25],[0,.25,-.2,.98,1.3],[0,.25,-1.4,.62,1.1]],"body",.4),...J([[0,.28,-1.2,.56],[0,.5,-3,.36],[0,.8,-5,.27],[0,1.1,-6.9,.22],[0,1.25,-8,.2]],["neck","neck2","neck3","neck4"],.25),...J([[0,1.27,-8.05,.24],[0,1.24,-8.45,.22,1],[0,1.12,-9.05,.1,1.2]],"head",.1),...J([[0,1.08,-8.3,.13,1.2],[0,1,-8.98,.06,1.6]],"jaw",.04),...n.out,...J([[0,.1,2.3,.42],[0,.05,3.6,.2],[0,.1,4.6,.05]],"tail",.2)],bones:[["neck","body",[0,.28,-1.3]],["neck2","neck",[0,.5,-3]],["neck3","neck2",[0,.8,-5]],["neck4","neck3",[0,1.1,-6.9]],["head","neck4",[0,1.26,-8]],["jaw","head",[0,1.14,-8.25]],["tail","body",[0,.1,2.4]],...n.bones],ex:[...yo(6,.13,.07,1.09,1.05,-8.5,-9,.13)],eye:["head",.21,1.36,-8.5,.065]}},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=kh([["fl",.8,-.25,-1.9,2,.5,.9],["hl",.55,-.2,1.7,1.5,.4,.8]]);return{swim:1,big:1,res:.094,paint:Sn("#1f5c78","#eef0e2","#123a50",.05,1,"stripe",1.5),legs:[],prims:[...J([[0,0,2.2,.55,.9],[0,.05,.9,.95,1],[0,.05,-.8,1.1,1.05],[0,.05,-2.4,.9,1]],"body",.45),...J([[0,.05,-2.2,.85],[0,.08,-3.4,.72,1]],"neck",.3),...J([[0,.14,-3.4,.72,.95],[0,.16,-4.3,.58,.92],[0,.06,-5.4,.32,.95],[0,0,-6.2,.16,1]],"head",.16),...J([[0,-.3,-3.6,.42,1.1],[0,-.42,-5,.22,1.3],[0,-.36,-6.05,.11,1.4]],"jaw",.06),...n.out,...J([[0,0,1.9,.62,.85],[0,-.02,3.6,.42,.75],[0,.05,5.4,.26,.65],[0,-.35,7.4,.07]],["tail","tail2","tail3"],.3),...J([[0,.1,5.6,.24,.4],[0,1,6.7,.1,.4]],"tail3",.25),...Array.from({length:5},(t,e)=>({a:[0,-.05-e*.07,5.5+e*.35],b:[0,-.5-e*.06,5.9+e*.35],ra:.22,rb:.1,w:.35,k:.15,bone:"tail3"}))],bones:[["neck","body",[0,.05,-2.3]],["head","neck",[0,.1,-3.4]],["jaw","head",[0,-.1,-3.7]],["tail","body",[0,0,2]],["tail2","tail",[0,0,3.6]],["tail3","tail2",[0,.05,5.4]],...n.bones],ex:[...yo(10,.42,.16,-.1,-.08,-4.4,-6.1,.26),...yo(9,.36,.14,-.22,-.26,-4.5,-5.95,.2,"jaw",1)],eye:["head",.54,.34,-4.25,.12],roar:.5}},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let n=kh([["fl",.5,-.25,-1.2,1.35,.34,.8],["hl",.32,-.2,1.1,.7,.2,.5]]);return{swim:1,fish:1,res:.054,paint:Sn("#5279a4","#f2f1e6","#24487c",.05,1.1,"stripe",1.2),legs:[],prims:[...J([[0,0,2,.28,.85],[0,.05,.9,.6,.9],[0,.08,-.4,.78,.92],[0,.05,-1.5,.6,.95]],"body",.35),...J([[0,.05,-1.4,.58,.95],[0,.04,-2,.42,.92],[0,0,-2.6,.15,.9],[0,-.02,-3.7,.06]],"head",.16),...J([[0,-.2,-2,.22],[0,-.14,-2.7,.085],[0,-.12,-3.6,.035]],"jaw",.03),...Array.from({length:4},(t,e)=>({a:[0,.6,-.45+e*.16],b:[0,1.38-e*.12,.15+e*.16],ra:.2,rb:.07,w:.4,k:.14,bone:"body"})),...n.out,...J([[0,0,1.8,.3,.8],[0,0,2.9,.15,.7]],"tail",.18),...J([[0,0,2.8,.17,.45],[0,.75,3.55,.14,.4],[0,1.2,3.9,.05,.5]],"tail2",.14),...J([[0,0,2.8,.17,.45],[0,-.7,3.5,.14,.4],[0,-1.1,3.85,.05,.5]],"tail2",.14)],bones:[["head","body",[0,.05,-1.5]],["jaw","head",[0,-.1,-2]],["tail","body",[0,0,1.6]],["tail2","tail",[0,0,2.8]],...n.bones],ex:[],eye:["head",.36,.16,-2.05,.15]}},\uC544\uB974\uCF08\uB860:()=>{let n=kh([["fl",1,0,-1,2.1,.34,.9],["hl",.8,0,1.4,.95,.3,.7]]),t=Sn("#4f8a5a","#f0e2b0","#2f5a3c",.1,1,"blotch",1.8);return{swim:1,turtle:1,res:.07,paint:(e,i,s,r,o,a,l)=>{let c=t(e,i,s,r,o,a,l);if(i>.12&&Math.abs(s)<2.3&&Math.abs(e)<1.5){let h=Math.abs(e)*1.5,u=s*1.25+Math.floor(h)%2*.5,f=Math.min(Math.abs(h-Math.round(h)),Math.abs(u-Math.round(u)));c.copy(Tt("#a8662f")).lerp(Tt("#e2a552"),st(.05,.32,f)).multiplyScalar(.85+.3*xe(e*3,s*3))}return c},legs:[],prims:[{a:[0,.2,-.95],b:[0,.2,1.05],ra:1.15,rb:.92,w:1.32,flat:.62,k:.25,bone:"body"},...J([[0,.15,-1.6,.46],[0,.22,-2.4,.4]],"neck",.2),...J([[0,.25,-2.45,.44],[0,.2,-2.95,.32,.9],[0,.06,-3.35,.15,.8]],"head",.12),...J([[0,-.02,-2.6,.24],[0,-.1,-3.2,.1]],"jaw",.05),...n.out,...J([[0,.05,1.8,.2],[0,0,2.7,.05]],"tail",.12)],bones:[["neck","body",[0,.15,-1.7]],["head","neck",[0,.22,-2.45]],["jaw","head",[0,.1,-2.6]],["tail","body",[0,.05,1.8]],...n.bones],ex:[],eye:["head",.37,.36,-2.78,.095]}}},dd={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:[1.5,-4.05,1.63,-2.75,.6],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[10.5,-6.7,10.64,-5.35,.5],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:[1.415,-3.85,1.51,-2.95,.35],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:[3.65,-4.2,3.76,-2.95,.45],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[1.02,-3.3,1.14,-2.35,.7],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[5.17,-5.2,5.33,-2.95,.75],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[3.745,-4.7,3.82,-3.5,.35],\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:[3.65,-4.2,3.76,-2.95,.45],\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:[2.7,-2.75,2.79,-1.85,.3],\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:[2.315,-1.85,2.4,-1.2,.18],\uAC08\uB9AC\uBBF8\uBB34\uC2A4:[4.61,-2.9,4.71,-2,.26],\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[2.64,-2.65,2.74,-1.85,.4],\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[3.43,-5.6,3.68,-3.6,.4],\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:[4.62,-8.75,4.78,-7.95,.4],\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:[1.05,-9.3,1.13,-8.5,.3],\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:[-.17,-6.5,-.14,-4.1,.7],\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[-.085,-3.9,-.1,-2.3,.2],\uC544\uB974\uCF08\uB860:[-.01,-3.6,.06,-2.75,.35]},Ob=Object.keys(Ag),xd={\uD504\uD14C\uB77C\uB178\uB3C8:()=>Gh([...J([[0,0,1.2,.12],[0,0,.6,.3],[0,.05,-.35,.42],[0,.2,-1.05,.24],[0,.42,-1.6,.25]],0,.2),...J([[0,.42,-1.65,.24,.85],[0,.38,-2.2,.13,.8],[0,.25,-3.4,.03]],0,.1),...J([[0,.5,-1.6,.13,.5],[0,.95,-1,.1,.5],[0,1.2,-.3,.03,.6]],0,.1),...en(n=>[Je(.16*n,.52,-1.74,.1,0,.06),...J([[.15*n,-.05,.8,.13],[.2*n,-.12,1.6,.05]],0,.08)])],.045,(n,t,e,i,s)=>{let r=xe(e*2,t*2);return e<-2?Tt("#d9a04c").multiplyScalar(.8+r*.4):t>.62?Tt("#d2601c").lerp(Tt("#3a221a"),st(.85,1.05,t)):Tt("#f0c860").lerp(Tt("#cf6a20"),st(-.4,.3,s+(r-.5)))}),\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:()=>Gh([...J([[0,0,1,.1],[0,0,.5,.27],[0,.04,-.35,.36],[0,.16,-.95,.22]],0,.18),...J([[0,.18,-.9,.22],[0,.42,-1.9,.13],[0,.62,-2.8,.13]],0,.12),...J([[0,.66,-2.8,.2,.8],[0,.62,-3.4,.14,.75],[0,.42,-5.1,.025]],0,.1),...J([[0,.78,-2.95,.1,.45],[0,1.12,-2.55,.06,.45]],0,.08),...en(n=>[Je(.13*n,.74,-2.95,.08,0,.05),...J([[.14*n,-.05,.7,.12],[.2*n,-.12,1.9,.045]],0,.08)])],.042,(n,t,e,i,s)=>{let r=xe(e*2,t*2);return e<-3.15?Tt("#e6b45a").lerp(Tt("#c8542e"),st(-3.6,-4.8,e)*.7).multiplyScalar(.8+r*.4):t>.86?Tt("#d8432f"):Tt("#f4efe0").lerp(Tt("#4c5c78"),st(-.35,.3,s+(r-.5))).lerp(Tt("#f6f0de"),e<-1&&e>-2.6?.5:0)})},Hh=(n,t,e,i,s,r,o)=>{let a=Math.hypot(t-s,e-r);return Math.abs(n)>i&&a<o?a<o*.55?"#101418":"#ffffff":0},An=(n,t,e,i,s=.16)=>({a:n,b:t,ra:e,rb:i,w:s,k:.06,bone:0}),vd={\uC5F4\uB300\uC5B4:()=>cn([{a:[0,0,-.35],b:[0,0,.3],ra:.62,rb:.5,w:.34,k:.1,bone:0},An([0,.5,0],[0,1.05,.62],.2,.06),An([0,-.5,0],[0,-1,.62],.2,.06),An([0,0,.75],[0,.3,1.15],.14,.12),An([0,0,.75],[0,-.3,1.15],.14,.12),{a:[0,-.05,-.85],b:[0,-.06,-1.05],ra:.16,rb:.08,w:.6,k:.15,bone:0}],.05,(n,t,e)=>{let i=Hh(n,t,e,.06,.14,-.68,.13);return i?Tt(i):Math.sin(e*7.2+.4)>.25&&e<.6?Tt("#22252e"):Tt("#ffd21f").lerp(Tt("#fff6d8"),st(-.3,.5,-e))}),\uD770\uB3D9\uAC00\uB9AC:()=>cn([{a:[0,0,-.5],b:[0,0,.45],ra:.42,rb:.3,w:.55,k:.1,bone:0},{a:[0,0,-.6],b:[0,-.02,-.85],ra:.3,rb:.2,w:.7,k:.1,bone:0},An([0,.32,-.2],[0,.42,.4],.16,.12),An([0,-.3,.15],[0,-.42,.4],.12,.08),An([0,0,.8],[0,0,1.15],.16,.26),...en(n=>[An([.2*n,-.05,-.2],[.5*n,-.1,.05],.12,.14,.8)])],.045,(n,t,e)=>{let i=Hh(n,t,e,.06,.1,-.74,.11);if(i)return Tt(i);let s=[-.45,.12,.68].map(o=>Math.abs(e-o+t*t*.25)),r=Math.min(...s);return r<.1?Tt("#ffffff"):r<.15||e>1.22?Tt("#1c1c22"):Tt("#ff6a1f")}),\uD30C\uB791\uB3D4:()=>cn([{a:[0,0,-.4],b:[0,0,.5],ra:.5,rb:.3,w:.36,k:.1,bone:0},{a:[0,-.02,-.7],b:[0,-.05,-.95],ra:.24,rb:.1,w:.6,k:.12,bone:0},An([0,.42,-.3],[0,.42,.6],.14,.1),An([0,-.4,-.05],[0,-.38,.6],.12,.09),An([0,.02,.95],[0,.42,1.35],.12,.06),An([0,-.02,.95],[0,-.42,1.35],.12,.06),An([0,0,.6],[0,0,1.05],.16,.14,.3)],.045,(n,t,e)=>{let i=Hh(n,t,e,.06,.12,-.68,.11);if(i)return Tt(i);if(e>.85)return Tt("#ffd52a");let s=Math.hypot((e-.12)*.8,t-.14);return s>.26&&s<.42&&e>-.4?Tt("#10163a"):Tt("#1f7bff").lerp(Tt("#58b6ff"),st(.1,-.5,t))}),\uBD84\uD64D\uCE58:()=>cn([{a:[0,0,-.55],b:[0,0,.5],ra:.3,rb:.2,w:.5,k:.1,bone:0},An([0,.22,-.1],[0,.5,.35],.14,.05),An([0,-.2,.1],[0,-.42,.4],.11,.05),An([0,0,.7],[0,.5,1.45],.13,.03),An([0,0,.7],[0,-.5,1.45],.13,.03)],.042,(n,t,e)=>{let i=Hh(n,t,e,.05,.07,-.62,.09);return i?Tt(i):Tt("#ff5fb0").lerp(Tt("#a44cff"),st(-.2,.5,e)).lerp(Tt("#ffd36a"),st(.9,1.4,e))}),\uC554\uBAA8\uB098\uC774\uD2B8:()=>{let n=[];for(let i=0;i<30;i++){let s=i/29,r=s*12.2+.3,o=.1+s*s*.72,a=.05+s*s*.3;n.push([0,Math.sin(r)*o,Math.cos(r)*o,a,.95])}let t=n[n.length-1],e=Array.from({length:8},(i,s)=>{let r=s/8*6.283;return J([[Math.cos(r)*.13,t[1]+.05+Math.sin(r)*.13,t[2]-.1,.07],[Math.cos(r)*.24,t[1]+.3+Math.sin(r)*.2,t[2]-.75,.02]],0,.06)[0]});return cn([...J(n,0,.02),...e],.045,(i,s,r)=>{let o=Math.hypot(s,r),a=Math.atan2(s,r);return o>1.13?Tt("#ffb3a0"):(Math.sin(a*11)>.1?Tt("#e2873c"):Tt("#fff0cf")).multiplyScalar(.9)})}},bo=Object.keys(vd),bd=[...Ob,...Object.keys(xd)],Bb=new Set(["\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4"]),kb=(n,t,e=0)=>{let i=_d(yd(n)).f,s=9;for(;s>0&&i(e,s,t)>0;)s-=.02;return s},Gh=(n,t,e)=>cn(yd(n),t,e);function Rg(n){if(xd[n]||vd[n])return{geo:(xd[n]||vd[n])()};let t=Ag[n]();{let[g,_,w,M,A]=dd[n],b=t.res*1.05;t.prims.push({a:[0,g,_],b:[0,w,M],ra:b*1.15,rb:b*.8,w:A/b,k:.02,cut:!0,bone:"head"})}if(t.raw=t.prims,t.prims=yd(t.prims),t.swim)for(let g of t.prims)g.fold=(g.fold??.15)*.35;{let g=Tt("#b5452c"),_=dd[n][4]*.5*0+t.res*1.9,[,w,M,A,b]=t.eye,[x,y,T,S]=dd[n],C=_d(t.prims).f,L=le(y,S,.3),P=t.paint,D=t.duck?.5:.62,k=Math.sqrt(1-D*D),H=t.res;for(;H<1.5&&C(D*H,x+(T-x)*.3+t.res*1.6+k*H,L)<0;)H+=t.res*.25;let F=D*H,Y=x+(T-x)*.3+t.res*1.6+k*H,V=Math.max(t.res*.9,H*.2);t.paint=(et,ht,mt,...K)=>{let z=P(et,ht,mt,...K);if(mt>y&&mt<S&&Math.abs(K[1])>.35){let ut=le(x,T,(mt-y)/(S-y)),Dt=1-st(_,_*1.6,Math.abs(ht-ut));Dt>0&&(ht-ut)*K[1]<0&&gd(z,g,Dt*.9)}let $=Math.abs(et),rt=Math.hypot($-w,ht-M,mt-A),Pt=Math.hypot($-F,(ht-Y)*1.3,(mt-L)*.7);return z.multiplyScalar(le(.34,1,st(b*.95,b*2.3,rt))*le(.22,1,st(V*.5,V*1.3,Pt)))}}t.lid=t.paint(t.eye[1],t.eye[2]+t.eye[4]*2.4,t.eye[3],1,0,0,{s:0,v:.3,leg:0}).clone(),t.onTop&&t.ex.push(...t.onTop.map(([g,_,w,M,A])=>(A.translate(_,kb(t.raw,w,_)+M,w),[g,A]))),t.bones=[["body",null,[0,0,0]],...t.bones];let e={geo:cn(t.prims,t.res,t.paint,t.bones),low:cn(t.prims.map(g=>g.cut?g:{...g,ra:Math.max(g.ra,t.res*1.35),rb:Math.max(g.rb,t.res*1.35)}),t.res*2.3,t.paint,t.bones)},i=g=>t.bones.findIndex(_=>_[0]===g),s=(g,_)=>{let w=g.index?g.toNonIndexed():g,M=w.attributes.position.count,A=new Float32Array(M*4),b=new Uint16Array(M*4);for(let x=0;x<M;x++)A[x*4]=1,b[x*4]=i(_);for(let x of Object.keys(w.attributes))["position","normal","color"].includes(x)||w.deleteAttribute(x);return w.setAttribute("skinIndex",new De(b,4)),w.setAttribute("skinWeight",new De(A,4)),w};t.ex.length&&(e.horn=ln(t.ex.map(([g,_])=>s(_,g))));let[r,o,a,l,c]=t.eye;e.eyes=ln([1,-1].map(g=>{let _=Vh(c*1.12,"#ee8a1e",Bb.has(n)?2:1,t.lid,g);return _.rotateY(g>0?.28:Math.PI-.28),_.translate(o*g,a,l),s(_,r)}));let{prims:h,raw:u,onTop:f,paint:d,ex:p,eye:v,...m}=t;return e.meta=m,e}var Cg=n=>{let t={};for(let e in n)if(n[e].a){let i=t[e]=new Te;for(let s in n[e].a)i.setAttribute(s,new De(...n[e].a[s]));n[e].i&&i.setIndex(new De(n[e].i,1))}else t[e]=n[e];return t};var Ig=(n,t,e)=>new U(n,t,e),zb=ve("SKIN",{scale:.72}),Td=ve("SKIN",{scale:1.15}),Hb=ve("SKIN",{scale:1.75}),Ug=ve("HORN"),So=ve("CARD",{roughness:.08,envMapIntensity:1.6});So.customProgramCacheKey=()=>"eye";{let n=So.onBeforeCompile;So.onBeforeCompile=t=>{n(t),t.fragmentShader=t.fragmentShader.replace("rgh = .78;","rgh = .06;").replace(/\{ float bk[^}]*\}/,"")}}var wo={},Fg={},Sd=[],To=[...bd,...bo],Og=n=>wo[n].geo;function Bg(){let n=[...bd,...bo].sort((r,o)=>/사우루스|톱스/.test(o)-/사우루스|톱스/.test(r)),t=new Set(n),e={};for(let r of n)Fg[r]=new Promise(o=>e[r]=o);let i=(r,o)=>{t.has(r)&&(t.delete(r),wo[r]=o,e[r]())},s=()=>{for(let r of Sd)r.terminate();Sd=[],(async()=>{for(let r of[...t])i(r,Rg(r)),await new Promise(o=>setTimeout(o))})()};try{let r=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",o=0;for(let a=0;a<Re((navigator.hardwareConcurrency||4)-1,1,5);a++){let l=new Worker("grow.js"+(r?"?"+r:""));Sd.push(l);let c=()=>{o<n.length?l.postMessage(n[o++]):l.terminate()};l.onmessage=h=>{i(h.data[0],Cg(h.data[1])),c()},l.onerror=h=>{h.preventDefault(),s()},c()}}catch{s()}}var kg=n=>Fg[n];function Xh(n){let t=wo[n];if(!t.low)return Gb(n,t);let e=new Oe,i={},s=[],r=t.meta,o=m=>r.bones.find(g=>g[0]===m)[2];for(let[m,g,_]of r.bones){let w=new Kr,M=g?o(g):[0,0,0];w.position.set(_[0]-M[0],_[1]-M[1],_[2]-M[2]),i[m]=w,s.push(w),g&&i[g].add(w)}let a=new tr(t.geo,zb);a.add(i.body),a.updateMatrixWorld(!0);let l=new wa(s),c=[a];t.horn&&c.push(new tr(t.horn,Ug)),c.push(new tr(t.eyes,So));for(let m of c)m.bind(l,a.matrixWorld),m.frustumCulled=!1,e.add(m);let h=c[c.length-1];a.castShadow=a.receiveShadow=!0,t.horn&&(c[1].castShadow=!0),e.userData.lod=m=>{let g=m?t.low:t.geo;a.geometry!==g&&(a.geometry=g),h.visible=!m,a.castShadow=!m};let u=r.legs.flatMap((m,g)=>["R","L"].map((_,w)=>[i[m+_],i[m+_+"2"],i[m+_+"3"],(r.legs.length>1?g*.5:0)*Math.PI+w*Math.PI,m==="h"])),f=["neck","neck2","neck3","neck4"].filter(m=>i[m]),d=["tail","tail2","tail3","tail4"].filter(m=>i[m]),p=r.eat||0,v=f.length||1;return e.userData.hip=r.hip||1,e.userData.meta=r,e.userData.anim=(m,g)=>{let _=g.ph,w=g.k||0,M=g.roar||0,A=g.swing||0;if(r.swim){let x=r.fish?1:r.big?.75:.3,y=_*(r.turtle?.6:1);i.body.rotation.y=r.turtle?0:Math.sin(y)*.06*x,d.forEach((T,S)=>{i[T].rotation.y=Math.sin(y-.8-S*.75)*(.16+S*.1)*x});for(let[T,S,C]of[["fl",1,0],["hl",.8,1.4]])for(let[L,P]of[["R",1],["L",-1]])if(i[T+L]){let D=r.fish||r.big?.16:r.turtle?.6:.42;i[T+L].rotation.z=P*(Math.sin(y-C)*D*S+.05),i[T+L].rotation.x=Math.cos(y-C)*D*.5*S}f.forEach((T,S)=>{i[T].rotation.y=Math.sin(m*.8-S*.6)*.09,i[T].rotation.x=Math.sin(m*.6-S*.5)*.05+M*.08}),i.head.rotation.y=Math.sin(m*.8-2)*.1,i.jaw.rotation.x=-(.03+M*(r.roar||.4)),i.body.position.y=Math.sin(y)*(r.turtle?.12:.04);return}for(let[x,y,T,S,C]of u){let L=Math.sin(_+S)*.46*w,P=Math.max(0,Math.cos(_+S))*.75*w*(C?-1:1);x.rotation.x=L+(C?-P*.3:-P*.35),y.rotation.x=P,T.rotation.x=-(x.rotation.x+P)*.7}i.body.position.y=w*Math.abs(Math.sin(_))*.09,i.body.rotation.z=Math.sin(_)*.025*w,i.body.rotation.x=Math.sin(_*2)*.012*w-(g.dip||0);let b=g.eat||0;f.forEach((x,y)=>{i[x].rotation.x=Math.sin(m*1.3-y*.6)*.045+M*(r.roar?.1:.14)-b*p*(1.6/v)-(g.dip||0)*.1,i[x].rotation.y=Math.sin(m*.7-y*.5)*.1*(1-b*.4)+(g.look||0)/v}),i.head.rotation.x=Math.sin(m*1.3+1)*.05+M*.12-(w?Math.sin(_*2)*.02:0)+b*p*.3,i.head.rotation.y=Math.sin(m*.9)*.1,i.jaw.rotation.x=-(.03+Math.max(0,Math.sin(m*1.1))*.04+b*Math.max(0,Math.sin(m*5))*.12+M*(r.roar||.35)),d.forEach((x,y)=>{i[x].rotation.y=Math.sin(m*1.9-y*.8)*(.12+y*.05)*(r.whip?.6:1)+A*Math.sin(m*7-y*.7)*(.32+y*.1),i[x].rotation.x=Math.sin(m*1.1-y)*.04+(g.dip||0)*.8/d.length})},e.userData.anim(0,{ph:0}),e}function zg(n){let t=wo[n],e=[];if(t.low)for(let a of[t.low,t.horn].filter(Boolean)){let l=a.attributes.position,c=a.index,h=c?c.count:l.count;for(let u=0;u<h;u++){let f=c?c.getX(u):u;e.push(l.getZ(f),l.getY(f))}}else return null;let i=1e9,s=-1e9,r=1e9,o=-1e9;for(let a=0;a<e.length;a+=2)i=Math.min(i,e[a]),s=Math.max(s,e[a]),r=Math.min(r,e[a+1]),o=Math.max(o,e[a+1]);return{T:e,z0:i,z1:s,y0:r,y1:o}}var al=n=>{let t=wo[n].geo;t.computeBoundingBox();let e=t.boundingBox;return wo[n].low?e.max.z-e.min.z:11.6};function Pg(n,t,e,i,s,r,o){let a=[],l=[],c=[],h=Tt(r),u=Tt(o),f=10;for(let p=0;p<=s;p++){let v=p/s,m=e(v),g=i(v);for(let _=0;_<=f;_++){let w=_/f;a.push(v*t*n,m[1]*(1-w)+g[1]*w-Math.sin(w*Math.PI)*.1*(1-v*.5),le(m[0],g[0],w));let M=h.clone().lerp(u,st(.5,1,w)*.8+v*.15).multiplyScalar(.8+.3*We(v*9,w*5)-(Math.abs(Math.sin(v*t*2.6+w*1.5))<.13?.18:0));l.push(M.r,M.g,M.b)}}for(let p=0;p<s;p++)for(let v=0;v<f;v++){let m=p*(f+1)+v;c.push(m,m+1,m+f+1,m+1,m+f+2,m+f+1)}let d=new Te;return d.setAttribute("position",new qt(a,3)),d.setAttribute("color",new qt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var Ed=ve("SKIN",{scale:.9,side:ke}),Lg;function Wh(n,t=Ed){Lg||={};let e=Lg[n]||=(()=>{let o=()=>Tt("#a8623a");return{mi:Pg(n,2.2,a=>[-.5-.4*Math.sin(a*1.57),.06],a=>[1.05-.3*a-.22*Math.sin(a*Math.PI),0],14,"#b06a40","#e2b078"),mo:Pg(n,3.6,a=>[-.9+a*a*1.35,.04],a=>[.75-.38*Math.sin(a*3)+a*a*-.24,0],18,"#b06a40","#8c4a2c"),bi:cn(J([[0,.04,-.45,.2],[1.1*n,.1,-.82,.13],[2.2*n,.06,-.9,.12]],0,.1),.035,o),bo:cn([...J([[0,0,-.9,.12],[1.3*n,.03,-.74,.07],[3.55*n,.03,.42,.015]],0,.05),...[0,1,2].flatMap(a=>J([[.05*n,0,-.92,.045],[(.05+a*.12)*n,-.06,-1.16+a*.04,.02]],0,.03))],.03,o)}})(),i=new Oe,s=new Oe,r=(o,a)=>{let l=new he(o,a);return l.castShadow=!0,l.frustumCulled=!1,l};return s.position.set(2.2*n,.05,0),s.add(r(e.mo,t),r(e.bo,Td)),i.add(r(e.mi,t),r(e.bi,Td),s),{g:i,flap(o,a=1){let l=Math.sin(o);i.rotation.z=n*(l*.4*a+.08),s.rotation.z=n*(Math.sin(o-.9)*.46*a-.12)}}}var Dg=ve("SKIN",{scale:.9,side:ke,color:"#8fa2c4"});function Gb(n,t){let e=n==="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",i=new Oe,s=new he(t.geo,Td);s.castShadow=!0,i.add(s),t.eye||=Vh(e?.06:.07,"#ee8a1e",1);for(let l of[1,-1]){let c=new he(t.eye,So);c.position.set(...e?[.19*l,.75,-2.99]:[.23*l,.53,-1.78]),l<0&&(c.rotation.y=Math.PI),s.add(c)}let r=Wh(-1,e?Dg:Ed),o=Wh(1,e?Dg:Ed);r.g.position.x=-.25,o.g.position.x=.25,i.add(r.g,o.g);let a=e?2.2:4.4;return i.userData.anim=l=>{let c=.4+.6*st(-.2,.6,Math.sin(l*.5));r.flap(l*a,c),o.flap(l*a,c),s.position.y=-Math.sin(l*a)*.12*c},i.userData.hip=1,i}var wd={},QE=ve("CLOTH"),Ng=ve("CLOTH",{roughness:.6}),Vb=ve("BARK",{});function Wb(n){let t=n?"f":"r";if(wd[t])return wd[t];let e=0,i=[...J([[0,-.35,1.3,.95,1.05],[0,-.2,.3,.92,1],[0,.1,-.55,.72,.92],[0,.42,-1.3,.5,.92],[0,.78,-2,.4,.95]],0,.3),...J([[0,.86,-2.1,.4,1],[0,.98,-2.6,.42,1.08],[0,.86,-3.2,.32,1.1],[0,.74,-3.85,.2,1.25]],0,.14),...en(l=>[Je(.36*l,1.27,-2.72,.19,0,.1),...J([[.3*l,1.32,-2.55,.1],[.34*l,1.24,-3.05,.05]],0,.07),Je(.4*l,.82,-2.45,.24,0,.16),Je(.13*l,.93,-3.8,.09,0,.06),...J([[.75*l,-.35,.2,.55],[.62*l,-.3,-.5,.35]],0,.3)])],s=[...J([[0,-.35,1.2,.8,1.05],[0,-.22,.2,.82,1.05],[0,.06,-.7,.6,.95],[0,.34,-1.5,.36],[0,.58,-2.2,.3]],0,.25),...J([[0,.62,-2.3,.33,.95],[0,.6,-2.85,.26,.95],[0,.42,-3.6,.14,.9],[0,.2,-4.9,.025]],0,.1),...J([[0,.82,-2.5,.16,.5],[0,1.18,-2.1,.13,.45],[0,1.4,-1.6,.04,.6]],0,.1),...en(l=>[Je(.25*l,.78,-2.6,.13,0,.07),Je(.55*l,-.1,-.6,.34,0,.25)])],r=n?(l,c,h,u,f)=>{let d=xe(h*2+3,l*2);return h<-3?Tt("#d9a04c").multiplyScalar(.75+d*.5):c>.95&&h<-1.4?Tt("#b85a26").lerp(Tt("#3a221a"),st(1.12,1.3,c)):Tt("#ecd08a").lerp(Tt("#a9612f"),st(-.5,.2,f+(d-.5))).lerp(Tt("#6b2c12"),Md.stripe(h,l,4)*.55*st(.2,.8,f))}:(l,c,h,u,f)=>{let d=xe(h*1.8+3,l*1.8);return Tt("#d2bb82").lerp(Tt("#4f7a3f"),st(-.6,.1,f+(d-.5)*.8)).lerp(Tt("#22401f"),Md.stripe(h,l,4.4)*.68*st(.1,.7,f)).lerp(Tt("#b8752f"),st(-2.9,-3.7,h)*.35).multiplyScalar(.8+d*.42)},o=wd[t]={body:Gh(n?s:i,.036,r),eye:Vh(n?.085:.12,"#ee8a1e",1)},a=n?[]:[[.86,-.85],[.93,-1.12],[1.03,-1.4],[1.14,-1.67],[1.25,-1.94],[1.36,-2.2],[1.42,-2.46]].map(([l,c],h)=>vn(.12-h*.009,.36-h*.02,"#c8742e",0,l-.1,c,.55,0,0,.25));return a.length&&(o.spikes=ln(a.map(l=>l.toNonIndexed()))),o}var Xb;function qb(){return Xb||=(()=>{let n=[...J([[0,.035,.1,.062,1.25],[0,.075,.02,.06,1.35]],0,.05)];for(let e=0;e<4;e++){let i=-.068+e*.045,s=.031-(e===3||e===0?.003:0);n.push(...J([[i,.088,-.005,s],[i,.062,-.075,s],[i,-.004,-.092,s*.95],[i,-.052,-.055,s*.85]],0,.012))}n.push(...J([[-.075,.03,.075,.034],[-.1,.005,-.005,.031],[-.075,-.045,-.05,.026]],0,.02),...J([[0,.015,.14,.066,1.1],[0,-.02,.23,.07,1.05]],0,.05));let t=[...J([[0,-.02,.2,.088,1.05],[0,-.06,.32,.1],[0,-.17,.6,.115],[0,-.36,.98,.14]],0,.05),{a:[0,-.015,.185,0],b:[0,-.022,.215,0],ra:.1,rb:.1,w:1.05,k:.02,bone:0},...[.36,.47,.6,.74].map((e,i)=>({a:[-.05,-.02-(e-.2)*.5,e],b:[.07,-.05-(e-.2)*.42,e+.04],ra:.1,rb:.095,w:1.1,k:.05,bone:0}))];return{hand:cn(n,.0085,(e,i,s)=>{let r=xe(e*20,s*20+i*9);return Tt("#b07f4a").multiplyScalar(.6+r*.75)}),sleeve:cn(t,.017,(e,i,s)=>{let r=s<.235?.55:1;return new Rt(r,r,r)})}})()}var ol=(n,t,e,i,s,r,o,a=0,l=0,c=0)=>Pe(new ei(n,t,e,18,4),i).applyMatrix4(new te().compose(Ig(s,r,o),new je().setFromEuler(new Ze(a,l,c)),Ig(1,1,1))).toNonIndexed();function Hg(n,t){let e=n==="fly",i=Wb(e),s=qb(),r=new Oe,o=(p,v)=>{let m=new he(p,v);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m},a=new Oe;a.position.set(0,1.6,0),a.scale.set(.92,.88,1),a.add(o(i.body,Hb)),i.spikes&&a.add(o(i.spikes,Ug));for(let p of[1,-1]){let v=o(i.eye,So);v.position.set((e?.34:.49)*p,e?.8:1.26,e?-2.66:-2.8),v.rotation.y=p>0?.5:Math.PI-.5,a.add(v)}r.add(a);let l=new Oe;l.position.set(0,2.72,-1.02);let c=ve("HORN",{metalness:.85,roughness:.3});l.add(o(ln([ol(.042,.046,1.42,"#7a4a28",0,0,0,0,0,Math.PI/2),ol(.05,.08,.62,"#5c3519",0,-.3,.03,.1)]),Vb),o(ln([ol(.056,.056,.07,"#d8a645",.7,0,0,0,0,Math.PI/2),ol(.056,.056,.07,"#d8a645",-.7,0,0,0,0,Math.PI/2),ol(.062,.062,.1,"#d8a645",0,0,0,0,0,Math.PI/2),Pe(new nr(.13,.02,10,26),"#d8a645").applyMatrix4(new te().makeTranslation(0,.16,0)).toNonIndexed()]),c));let h=ve("CLOTH");h.color.set(t);for(let p of[1,-1]){let v=new Oe;v.add(o(s.hand,Ng),o(s.sleeve,h)),v.scale.set(p*1.35,1.35,1.35),v.position.set(.47*p,.005,.01),v.rotation.set(.12,-.2*p,0),l.add(v)}r.add(l);let u=Pe(new fn(1,40,24),"#6e3b1f",(p,v)=>.6+.5*v).toNonIndexed();u.scale(.93,.62,1.05),u.translate(0,1.55,.42),r.add(o(u,Ng));let f,d;if(e){f=Wh(-1),d=Wh(1);for(let[p,v]of[[f,-1],[d,1]])p.g.position.set(.62*v,1.3,-1.15),p.g.scale.set(1.25,.9,1.05),r.add(p.g)}return r.userData.anim=(p,v,m,g)=>{if(a.rotation.y=-v*.2,a.rotation.z=-v*.1,a.rotation.x=e?Math.sin(p*2.4)*.03+m*.12:Math.sin(g*2)*.03+m*.16,l.rotation.z=-v*.5,l.rotation.y=-v*.22,e){let _=p*(3.2+m*5);f.flap(_),d.flap(_)}},r}var Oo={};im(Oo,{CEIL:()=>ks,CN:()=>nu,DEEP:()=>Uo,FLOW:()=>Lo,HALF:()=>hn,HOMES:()=>jh,ISLES:()=>Bs,LAG:()=>_n,LOOK:()=>Yb,MIST:()=>lS,MISTS:()=>ou,N:()=>qn,RIVER:()=>Ri,SNOW:()=>Fo,STEP:()=>Os,SZ:()=>No,TOUR:()=>$d,VOLC:()=>Xe,bakeChunks:()=>Hd,bakePlants:()=>Vd,bakeRows:()=>zd,biome:()=>fs,canopyAt:()=>dr,clamp:()=>Re,clouds:()=>Qh,eggG:()=>n1,eggMat:()=>i1,ground:()=>nn,home:()=>Gd,inCloud:()=>Zd,isles:()=>Qb,lerp:()=>le,lod:()=>su,makeClouds:()=>Xd,makeExtras:()=>Jd,makeNest:()=>ru,makePools:()=>Wd,refill:()=>iu,river:()=>$g,rows:()=>hl,sortClouds:()=>Yd,ss:()=>st,terrain:()=>Do,under:()=>qd,warm:()=>Bd});var Yb=[{top:"#1f5fb8",hor:"#9cc6e6",sun:"#ffedc9",si:3.6,gnd:"#4d5b2c",env:.75,cov:.4,g:"#5f7d2a",rock:"#7d7566",path:"#a98a5c",fog:330},{top:"#2b62ad",hor:"#eac79a",sun:"#ffe0b4",si:4,gnd:"#8a5a34",env:.7,cov:.33,g:"#a07a48",rock:"#ad6c45",path:"#c2996c",fog:340},{top:"#1c69ae",hor:"#b5e0e2",sun:"#fff0cf",si:3.6,gnd:"#4a6b50",env:.8,cov:.4,g:"#567a30",rock:"#6b7270",path:"#a8966a",fog:330},{top:"#33202c",hor:"#bd6038",sun:"#ffb488",si:3.8,gnd:"#4a2a22",env:.95,cov:.56,g:"#3c3230",rock:"#3a3032",path:"#6f5c52",fog:300},{top:"#2c3a78",hor:"#efb490",sun:"#ffd2a4",si:3.5,gnd:"#54502f",env:.75,cov:.42,g:"#5f8232",rock:"#7c6c60",path:"#b39672",fog:340}].map(n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,typeof e=="string"?Tt(e):e]))),be={ground:ve("GROUND"),rockO:ve("ROCK",{moss:.25,mossC:"#8f7a42"}),rockG:ve("ROCK",{moss:1}),rockD:ve("ROCK"),strata:ve("ROCK",{moss:.8,mossC:"#6f7a38"}),bark:ve("BARK"),plant:ve("CLOTH",{roughness:.7}),fruit:ve("CLOTH",{roughness:.6,sway:.012}),egg:ve("EGG"),leaves:ve("CARD",{map:kn.leaves,alphaTest:.42,side:ke,sway:.012}),frond:ve("CARD",{map:kn.frond,alphaTest:.4,side:ke,sway:.012}),blade:ve("CARD",{map:kn.blade,alphaTest:.4,side:ke,sway:.012}),fern:ve("CARD",{map:kn.fern,alphaTest:.4,side:ke,sway:.04}),grass:ve("CARD",{map:kn.grass,alphaTest:.4,side:ke,sway:.09}),flowers:ve("CARD",{map:kn.flowers,alphaTest:.4,side:ke,sway:.06}),crystal:new ir,coral:ve("HORN",{roughness:.55,emissive:"#ffffff",emissiveIntensity:0}),kelp:ve("CARD",{map:kn.kelp,alphaTest:.35,side:ke,sway:.035}),fan:ve("CARD",{map:kn.fan,alphaTest:.35,side:ke,sway:.03})};be.crystal=ve("HORN",{emissive:"#ff5a1a",emissiveIntensity:.9,roughness:.2});var Vt=(()=>{let n=7;return(e=0,i=1)=>(n=n*16807%2147483647,e+(i-e)*n/2147483647)})(),me=0,ur=(n,t)=>Pe(cn(J(n,0,.15),Math.max(.05,n[0][3]*.28)*(me?2:1),()=>new Rt(1,1,1)),t),Ad=n=>{let t=[],e=me?1.5:1;for(let[i,s,r,o,a]of n)for(let l=0,c=Math.ceil(a*(me?.36:1));l<c;l++){let h=Vt(-.55,1),u=Vt(0,6.283),f=Math.sqrt(1-h*h),d=[f*Math.cos(u),h,f*Math.sin(u)],p=o*Vt(.72,1.02),v=s+d[1]*p*.8;t.push({p:[i+d[0]*p,v,r+d[2]*p],r:[Vt(0,6.28),Vt(-.9,.9),Vt(0,6.28)],w:o*e*Vt(.95,1.35),h:o*e*Vt(.95,1.35),mid:1,n:[d[0],d[1]*.9+.35,d[2]],c:.5+.62*st(-.6,.9,d[1])*Vt(.85,1.1)})}return Yi(t)},Rd=(n,t,e,i)=>ur([[0,-.4,0,t*1.7],[e*.1,n*.12,0,t*1.05],[e*.4,n*.5,.1,t*.8],[e,n,0,t*.5]],i),Dd={tree:()=>[[ln([Rd(6.2,.42,.5,"#6b5138"),ur([[.25,3.6,0,.2],[1.8,5.8,.5,.1]],"#6b5138"),ur([[.2,4,0,.18],[-1.6,6.2,-.4,.09]],"#6b5138")]),be.bark],[Ad([[.4,7.8,0,2.3,46],[2.1,6.7,.6,1.7,30],[-1.7,7,-.5,1.8,32],[.3,6.6,1.9,1.5,24],[.2,6.5,-1.9,1.5,24]]),be.leaves]],tall:()=>[[ln([Rd(11,.5,-.6,"#5d4a36"),ur([[-.4,7.5,0,.2],[1.6,9.8,.4,.1]],"#5d4a36")]),be.bark],[Ad([[-.5,13,0,2.6,52],[1.6,11.2,.4,1.9,34],[-2.4,11.4,-.4,1.9,34],[-.4,10.4,1.8,1.6,24]]),be.leaves]],palm:()=>{let n=[],t=[],e=[],i=(s,r,o,a,l)=>{t.push(Pe(cn(J([[s,-.4,0,.44*a],[s+(r-s)*.12,o*.14,l*.1,.29*a],[s+(r-s)*.5,o*.55,l*.5,.24*a],[r,o,l,.2*a]],0,.15),me?.2:.085,()=>new Rt(1,1,1)),"#8a7466",(c,h)=>.72+.42*Math.pow(Math.abs(Math.sin(h*5.2)),.5)));for(let c=0,h=me?8:13;c<h;c++){let u=c/h;n.push({p:[r,o,l],r:[c*2.399+r,-le(.5,1.75,u),Vt(-.2,.2)],w:Vt(1.15,1.4)*a*(me?1.25:1),h:Vt(2.7,3.4)*a,seg:me?2:6,droop:le(.3,.5,u),fold:.13,up:.5,shade:.6,c:le(1.12,.72,u)})}for(let c=0;c<(me?1:9);c++){let h=new fn(me?.36*a:.17*a,me?6:9,me?5:7),u=c*2.4,f=me?0:.24*Math.sqrt(c/9)*a;h.translate(r+Math.cos(u)*f,o+.2*a-f*.4,l+Math.sin(u)*f),e.push(Pe(h,c%2?"#d9761e":"#e8982c"))}};return i(0,1.3,7.8,1,.1),i(.3,-1.5,5.6,.8,.5),[[ln(t),be.bark],[Yi(n),be.blade],[ln(e),be.fruit]]},cycad:()=>{let n=[],t=new ei(.42,.52,2.3,me?12:48,me?5:40,!0),e=t.attributes.position,i=(r,o,a)=>{let l=Math.atan2(a,r)/6.2832*9,c=o*2.1;return Math.pow(Math.abs(Math.sin((l+c)*3.1416)*Math.sin((l-c)*3.1416)),.55)};if(!me)for(let r=0;r<e.count;r++){let o=.92+.24*i(e.getX(r),e.getY(r),e.getZ(r));e.setX(r,e.getX(r)*o),e.setZ(r,e.getZ(r)*o)}t.computeVertexNormals(),Pe(t,"#a98a3c",(r,o,a)=>me?.75:.3+.8*i(r,o,a)),t.translate(0,1,0);let s=new fn(.5,me?7:20,me?5:14);s.scale(1,.75,1),Pe(s,"#d99a34",(r,o,a)=>.6+.55*We(r*9+4,a*9+o*9)),s.translate(0,2.2,0);for(let r=0,o=me?10:20;r<o;r++){let a=r/o;n.push({p:[0,2.25,0],r:[r*2.399,-le(.25,1.5,a),Vt(-.2,.2)],w:me?1.4:1.1,h:Vt(2.7,3.4),seg:me?3:6,droop:le(.35,.55,a),fold:.1,up:.5,shade:.55,c:le(1.1,.7,a)})}return[[ln([t,s]),be.plant],[Yi(n),be.frond]]},fern:()=>{let n=[];for(let t=0;t<(me?7:13);t++)n.push({p:[0,.02,0],r:[t*2.399,le(-.25,-1,t/(me?7:13)),0],w:me?.9:.62,h:Vt(1.3,1.9),seg:me?2:4,droop:.55,fold:.1,up:.6,shade:.4,c:Vt(.8,1.15)});return[[Yi(n),be.fern]]},grass:()=>{let n=[];for(let t=0;t<6;t++)n.push({p:[Vt(-.8,.8),-.06,Vt(-.8,.8)],r:[t*1.05+Vt(-.4,.4),Vt(-.85,-.25),0],w:Vt(1.1,1.6),h:Vt(.6,1.05),n:[0,1,0],shade:.78,c:1});return[[Yi(n),be.grass]]},flowers:()=>{let n=[];for(let t=0;t<3;t++)n.push({p:[Vt(-.4,.4),-.05,Vt(-.4,.4)],r:[t*1.05+Vt(-.2,.2),Vt(-.12,.12),0],w:1.5,h:Vt(.95,1.25),n:[0,1,0],shade:.6,c:1});return[[Yi(n),be.flowers]]},reed:()=>{let n=[];for(let t=0;t<7;t++)n.push({p:[Vt(-.5,.5),0,Vt(-.5,.5)],r:[Vt(0,6.28),Vt(-.12,.12),0],w:1.1,h:Vt(1.6,2.6),n:[0,1,.2],shade:.5,c:.9});return[[Yi(n),be.grass]]},lily:()=>{let n=[];for(let t=0;t<5;t++){let e=new As(Vt(.4,.85),26,.25,5.75);e.rotateX(-Math.PI/2);let i=e.attributes.position;for(let s=1;s<i.count;s++)i.setY(s,.05);e.computeVertexNormals(),e.rotateY(Vt(0,6)),e.translate(Vt(-1.7,1.7),.02+t*.006,Vt(-1.7,1.7)),n.push(Pe(e.toNonIndexed(),t%2?"#3f6b2c":"#527c34"))}for(let t=0;t<14;t++){let e=new fn(.2,10,8);e.scale(.34,.22,1),e.translate(0,0,.17),e.rotateX(t<8?-.35:-.95),e.rotateY(t*(t<8?.785:1.05)),e.translate(.2,.16,.1),n.push(Pe(e.toNonIndexed(),t<8?"#f3a9c4":"#fbe0ea"))}return[[ln(n),be.plant]]},cactus:()=>[[Pe(cn([...J([[0,-.3,0,.34],[0,3,0,.32],[0,3.3,0,.2]],0,.1),...J([[0,1.3,0,.2],[.85,1.5,0,.22],[.9,2.6,0,.19]],0,.1),...J([[0,1.7,0,.18],[-.7,1.9,.1,.18],[-.75,2.7,.1,.15]],0,.1)],.07,()=>new Rt(1,1,1)),"#5e7d45",(n,t,e)=>.72+.34*Math.abs(Math.sin(Math.atan2(e,n)*7))),be.plant]],dead:()=>[[ln([Rd(5.5,.3,.8,"#2c2422"),ur([[.3,2.6,0,.15],[1.9,4.6,.5,.05]],"#2c2422"),ur([[.35,3.2,0,.13],[-1.1,4.9,-.6,.05]],"#2c2422"),ur([[.7,4.8,0,.1],[1,6.4,-.7,.03]],"#2c2422")]),be.bark]],bush:()=>[[Ad([[0,.75,0,1,40],[.8,.5,.2,.7,22],[-.75,.5,-.1,.72,22]]),be.leaves],[ln(Array.from({length:me?10:22},(n,t)=>{let e=t*2.4,i=new fn(.09,me?5:10,me?4:7);return i.translate(Math.cos(e)*Vt(.6,1.25),Vt(.5,1.35),Math.sin(e)*Vt(.6,1)),Pe(i,"#c7262e")})),be.egg]],coralA:()=>{let n=[],t=(e,i,s,r,o,a,l,c)=>{let h=e+r*a,u=i+a*Vt(.75,1),f=s+o*a;if(n.push(...J([[e,i,s,l],[h,u,f,l*.72]],0,.07)),c)for(let d=0;d<(me?2:3);d++){let p=Vt(0,6.28);t(h,u,f,Math.cos(p)*.75,Math.sin(p)*.75,a*.74,l*.74,c-1)}else n.push({a:[h,u,f],b:[h,u+.05,f],ra:l*.95,rb:l*.95,w:1,k:.05,bone:0})};for(let e=0;e<3;e++){let i=e*2.1;t(Math.cos(i)*.15,-.2,Math.sin(i)*.15,Math.cos(i)*.4,Math.sin(i)*.4,.85,.17,2)}return[[Pe(cn(n,me?.13:.065,()=>new Rt(1,1,1)),"#ffffff",(e,i)=>.55+.5*st(0,2,i)),be.coral]]},coralB:()=>{let n=new fn(1.1,me?18:48,me?12:32),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.055*Math.sin((We(i*2+4,r*2+s*2)*9+i*3)*3.2)+(We(i*1.4+9,r*1.4)-.5)*.3;t.setXYZ(e,i*o,Math.max(-.2,s*o*.72),r*o)}return n.computeVertexNormals(),[[Pe(n,"#ffffff",(e,i)=>.55+.5*i),be.coral]]},coralC:()=>[[Pe(cn(Array.from({length:6},(n,t)=>{let e=t*1.9,i=t?.55:0,s=1+tn(t,9)*1.5;return[...J([[Math.cos(e)*i,-.2,Math.sin(e)*i,.2],[Math.cos(e)*i*1.25,s,Math.sin(e)*i*1.25,.3]],0,.08),{a:[Math.cos(e)*i*1.25,s-.3,Math.sin(e)*i*1.25],b:[Math.cos(e)*i*1.3,s+.5,Math.sin(e)*i*1.3],ra:.17,rb:.22,w:1,k:.05,cut:!0,bone:0}]}).flat(),me?.13:.07,()=>new Rt(1,1,1)),"#ffffff",(n,t)=>.5+.3*t),be.coral]],fan:()=>[[Yi(Array.from({length:3},(n,t)=>({p:[Vt(-.25,.25),-.1,Vt(-.2,.2)],r:[t*1.1+Vt(-.3,.3),Vt(-.15,.15),0],w:Vt(2,2.6),h:Vt(1.9,2.5),shade:.6,c:1}))),be.fan]],kelp:()=>{let n=[];for(let t=0;t<(me?3:6);t++)n.push({p:[Vt(-.7,.7),-.1,Vt(-.7,.7)],r:[Vt(0,6.28),Vt(-.1,.1),0],w:me?1.1:.8,h:Vt(4.5,8),seg:5,droop:.12,shade:.55,c:Vt(.9,1.2)});return[[Yi(n),be.kelp]]},shell:()=>[[ln([0,1,2].map(n=>{let t=n*2.2;new ei(.42,.42,.16,5).dispose();let i=new eo;for(let r=0;r<=40;r++){let o=r/40*6.283,a=.26+.24*Math.pow(Math.abs(Math.cos(o*2.5)),1.4);r?i.lineTo(Math.cos(o)*a*1.4,Math.sin(o)*a*1.4):i.moveTo(a*1.4,0)}let s=new Oa(i,{depth:.05,bevelEnabled:!0,bevelSize:.06,bevelThickness:.07,bevelSegments:3,curveSegments:4});return s.rotateX(-Math.PI/2),s.translate(Math.cos(t)*1.3,.1,Math.sin(t)*1.3),Pe(s,["#ff8a3a","#ff5d7a","#ffd04a"][n])})),be.coral]],crystal:()=>[[ln(Array.from({length:7},()=>{let n=Vt(.9,2.4),t=new ei(0,Vt(.16,.3),n,6,1);t.translate(0,n/2,0);let e=t.toNonIndexed();return e.computeVertexNormals(),e.rotateX(Vt(-.5,.5)),e.rotateZ(Vt(-.5,.5)),e.translate(Vt(-.6,.6),-.1,Vt(-.6,.6)),Pe(e,"#ff9a52")})),be.crystal]]},Cd=(n,t,e,i)=>()=>{let s=new io(1,me?3:9),r=s.attributes.position,o=new U;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);let f=.62+xe(o.x*1.3+n,o.y*1.3+o.z*1.7+n)*.8;o.multiplyScalar(f),o.y=Math.max(o.y*t,-.4),r.setXYZ(u,o.x,o.y,o.z)}let a=s;a.computeVertexNormals();let l=new Map,c=a.attributes.normal,h=u=>[r.getX(u),r.getY(u),r.getZ(u)].map(f=>f.toFixed(3)).join();for(let u=0;u<r.count;u++){let f=h(u),d=l.get(f)||[0,0,0];d[0]+=c.getX(u),d[1]+=c.getY(u),d[2]+=c.getZ(u),l.set(f,d)}for(let u=0;u<r.count;u++)o.set(...l.get(h(u))).normalize(),c.setXYZ(u,o.x,o.y,o.z);return[[Pe(a,e),i]]};Object.assign(Dd,{rockO:Cd(1,.8,"#b8713f",be.rockO),rockD:Cd(4,.9,"#4b3f40",be.rockD),rockG:Cd(8,.7,"#85806f",be.rockG),pillar:()=>{let e=[],i=[],s=[],o=["#c98350","#a9572f","#d49b63","#8f4a2b","#bf6f42"].map(Tt);for(let l=0;l<=46;l++){let c=l/46,h=c*24-1,u=Math.floor(c*17+We(c*6,1)*2),f=(2.5-c*.7+tn(u,4)*.75)*(l===46?.02:1);for(let d=0;d<=30;d++){let p=d/30*6.2832,v=f*(.84+We(Math.cos(p)*1.7+5,Math.sin(p)*1.7+5+h*.05)*.5);e.push(Math.cos(p)*v,h,Math.sin(p)*v);let m=o[(u%5+5)%5];i.push(m.r,m.g,m.b)}}for(let l=0;l<46;l++)for(let c=0;c<30;c++){let h=l*31+c;s.push(h,h+30+1,h+1,h+1,h+30+1,h+30+2)}let a=new Te;return a.setAttribute("position",new qt(e,3)),a.setAttribute("color",new qt(i,3)),a.setIndex(s),a.computeVertexNormals(),[[a,be.strata]]}});var Id={},Zb=["shell","fan","grass","flowers","reed","lily","crystal","pillar"],Ao=n=>{if(Id[n])return Id[n];let t=Dd[n]();return Zb.includes(n)||(me=1,Dd[n]().forEach(([e],i)=>{t[i][0].userData.low=e}),me=0),Id[n]=t},Gg={},Po=(n,t)=>Gg[n]||(Gg[n]=t()),Jb=["tree","tall","palm","cycad","fern","grass","flowers","bush","cactus","dead","rockO","rockG","rockD","pillar","coralA","coralB","coralC","fan","kelp","shell"],Bd=Jb.map(n=>()=>Ao(n)),No=2880,hn=No/2,Os=3,qn=No/Os+1,ks=430,Uo=-60,eu=new Float32Array(qn*qn).fill(Uo),Yg=(n,t)=>new to(n.map(([i,s])=>new U(i,0,s)),!1,"centripetal").getSpacedPoints(t),Ri=Yg([[-1420,-300],[-1080,-470],[-800,-540],[-480,-410],[-200,-560],[80,-430],[330,-600],[640,-540],[880,-740],[1e3,-1060],[1060,-1420]],260),$b=Yg([[0,-130],[-20,-230],[35,-340],[80,-430]],40),us=241,Zg=new Float32Array(us*us),Jg=new Float32Array(us*us);for(let[n,t]of[[Zg,[...Ri,...$b]],[Jg,Ri]])for(let e=0;e<us;e++)for(let i=0;i<us;i++){let s=i*12-hn,r=e*12-hn,o=1e9;for(let a of t){let l=(a.x-s)**2+(a.z-r)**2;l<o&&(o=l)}n[e*us+i]=Math.sqrt(o)}var kd=(n,t,e,i,s)=>{let r=Re((i+hn)/e,0,t-1.001),o=Re((s+hn)/e,0,t-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=l*t+a;return(n[u]*(1-c)+n[u+1]*c)*(1-h)+(n[u+t]*(1-c)+n[u+t+1]*c)*h},$g=(n,t)=>kd(Zg,us,12,n,t),nn=(n,t)=>Math.abs(n)>=hn||Math.abs(t)>=hn?Uo:kd(eu,qn,Os,n,t),Xe=[790,330],_n=[-640,380],Fo=[-300,880],Lo=[330,690],hs=(n,t,e)=>Math.hypot(n-e[0],t-e[1]);function fs(n,t){return{dr:$g(n,t),can:1-st(165,222,kd(Jg,us,12,n,t)+(xe(n*.009+40,t*.009)-.5)*120),vol:1-st(290,440,hs(n,t,Xe)),snow:1-st(250,380,hs(n,t,Fo)),flow:1-st(210,330,hs(n,t,Lo)),lag:1-st(230,330,hs(n,t,_n))}}function Kb(n,t){let e=Math.hypot(n,t),i=fs(n,t),s=xe(n*.0035+30,t*.0035+80),r=e+(s-.5)*520-i.snow*190-i.vol*90,o=1-st(960,1150,r),a=xe(n*.013+60,t*.013+20),l=le(-17,Uo+6,st(1090,1330,e+(s-.5)*160))+(a-.5)*26+st(.62,.72,We(n*.02+3,t*.02))*11;if(o<=0)return Math.min(-13,l);let c=xe(n*.012+9,t*.012+4),h=6+s*20+c*11+st(.5,.75,s)*26*c;if(i.vol){let u=hs(n,t,Xe),f=Math.atan2(t-Xe[1],n-Xe[0]),d=xe(Math.cos(f)*4+9,Math.sin(f)*4+u*.012),p=Math.max(u,54);h=le(h,h*.5+262*Math.pow(Math.max(0,1-p/440),1.45)+(d-.5)*52*st(50,150,u)-46*(1-st(30,54,u)),i.vol)}if(i.snow){let u=hs(n,t,Fo),f=Math.pow(Math.max(0,1-u/370),.95),d=1-Math.abs(xe(n*.011+5,t*.011)-.5)*4.2;h+=i.snow*f*(70+165*Math.max(0,d)+c*40)}if(i.lag){let u=hs(n,t,_n),f=Math.atan2(t-_n[1],n-_n[0]),d=st(-.15,.35,-Math.cos(f)+(c-.5)*.5);h+=d*62*st(174,183,u+(c-.5)*14)*(1-st(230,330,u)),h=le(h,-13-30*(1-st(70,160,u+(c-.5)*30))+(xe(n*.03,t*.03)-.5)*13,1-st(162,176,u+(c-.5)*14))}if(i.can){let u=27+We(n*.011+3,t*.011)*21,f=i.dr+(xe(n*.035,t*.035)-.5)*26,d=88+xe(n*.008+2,t*.008)*44,p=.46*st(u,u+8,f)+.16*st(u+17,u+22,f)+.38*st(u+33,u+43,f);h=le(h,Math.max(h,d),i.can),h=le(-22+(c-.5)*7,h,p)}return le(Math.min(-13,l),h,o)}var hl=32;function zd(n){for(let t=Math.floor(qn*n/hl);t<Math.floor(qn*(n+1)/hl);t++)for(let e=0;e<qn;e++)eu[t*qn+e]=Kb(e*Os-hn,t*Os-hn)}var Kn=40,cl=Kn*Os,nu=No/cl,Kg=[],jb=[1,2,4,8].map(n=>{let t=Kn/n,e=[],i=(r,o)=>o*n*(Kn+1)+r*n,s=(Kn+1)**2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=i(o,r),l=i(o+1,r),c=i(o,r+1),h=i(o+1,r+1);(o+r)%2?e.push(a,c,l,l,c,h):e.push(a,c,h,a,h,l)}for(let r=0;r<t;r++){let o=(a,l,c,h)=>{let u=s+a*(Kn+1)+r*n,f=u+n;h?e.push(l,c,u,c,f,u):e.push(l,u,c,c,u,f)};o(0,i(r,0),i(r+1,0),1),o(1,i(r,t),i(r+1,t),0),o(2,i(0,r),i(0,r+1),0),o(3,i(t,r),i(t,r+1),1)}return new De(new Uint16Array(e),1)}),Do=new Oe,Eo=["#5f7d2a","#48631f","#a07a48","#3a302e","#7f9a3c","#eef3f8"].map(Tt),qh=["#7d7566","#ad6c45","#3a3032","#6f767e"].map(Tt);function Hd(n){let t=new Rt,e=new Rt,i=Kn+1,s=i*i+i*4,r=(o,a)=>eu[Re(a,0,qn-1)*qn+Re(o,0,qn-1)];for(let o=0;o<nu;o++){let a=-99;for(let _=0;_<=Kn;_+=2)for(let w=0;w<=Kn;w+=2)a=Math.max(a,r(o*Kn+w,n*Kn+_));let l=a<-8,c=new Float32Array(s*3),h=new Int8Array(s*4),u=new Uint16Array(s*4),f=new Uint16Array(s*4),d=new Uint8Array(s*4);for(let _=0;_<i;_++)for(let w=0;w<i;w++){let M=o*Kn+w,A=n*Kn+_,b=_*i+w,x=M*Os-hn,y=A*Os-hn,T=r(M,A),S=(r(M+1,A)-r(M-1,A))/6,C=(r(M,A+1)-r(M,A-1))/6,L=Math.hypot(S,1,C),P=1/L,D=fs(x,y);c.set([x,T,y],b*3),h.set([-S/L*127,P*127,-C/L*127,0],b*4);let k=st(.42,.6,xe(x*.006+11,y*.006));t.copy(Eo[0]).lerp(Eo[1],k).lerp(Eo[4],D.flow),t.lerp(Eo[2],D.can),t.lerp(Eo[3],st(.1,.6,D.vol));let H=D.snow*st(88,120,T+(xe(x*.03,y*.03)-.5)*40);t.lerp(Eo[5],H),t.multiplyScalar(.82+We(x*.03,y*.03)*.4),e.copy(qh[0]).lerp(qh[1],D.can).lerp(qh[2],D.vol).lerp(qh[3],D.snow),u.set([Math.min(1,t.r)*65535,Math.min(1,t.g)*65535,Math.min(1,t.b)*65535,65535],b*4),f.set([e.r*65535,e.g*65535,e.b*65535,65535],b*4);let F=0;if(D.vol>.3){let V=hs(x,y,Xe),et=Math.atan2(y-Xe[1],x-Xe[0]);F=V<34?1:st(.8,.97,Math.sin(et*5+(xe(V*.016,3)-.5)*7))*st(40,60,V)*(1-st(180,330,V))}let Y=(1-st(1.5,5.5,T))*(1-D.can*.5)*(1-D.vol);d.set([Y*255,Re((1-P)*2.7+D.vol*.35*(1-st(380,440,hs(x,y,Xe)))+(D.can>.4?st(.12,.3,1-P)*.3:0)-H*.32,0,1)*255,D.can*255,F*255],b*4)}for(let _=0;_<4;_++)for(let w=0;w<i;w++){let M=_===0?w:_===1?Kn*i+w:_===2?w*i:w*i+Kn,A=i*i+_*i+w;c.set([c[M*3],c[M*3+1]-9,c[M*3+2]],A*3);for(let b of[h,u,f,d])for(let x=0;x<4;x++)b[A*4+x]=b[M*4+x]}let p=(_,w=4)=>new De(_,w,w===4),v=[p(c,3),p(h),p(u),p(f),p(d)],m=jb.map(_=>{let w=new Te;return["position","normal","color","aRock","aMix"].forEach((M,A)=>w.setAttribute(M,v[A])),w.setIndex(_),w});m[0].computeBoundingSphere();for(let _ of m)_.boundingSphere=m[0].boundingSphere;let g=new he(m[3],be.ground);g.receiveShadow=!0,g.renderOrder=3,g.matrixAutoUpdate=!1,g.visible=!l,g.userData={deep:l,gs:m,x:o*cl-hn+cl/2,z:n*cl-hn+cl/2,y:a},Do.add(g),Kg.push(g)}}var Bs=[[-60,292,60,48],[70,318,-40,30],[-175,306,-45,27],[55,344,160,24],[-640,276,40,34],[420,300,520,32]].map(([n,t,e,i])=>({x:n,y:t,z:e,r:i})),Qb=new Oe;function tS(n,t){let e=new fn(1,72,48),i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),l=Math.atan2(a,r),c=.82+xe(Math.cos(l)*1.6+t,Math.sin(l)*1.6+7)*.42,h=xe(r*2.6+t,a*2.6+o*3),u=Math.hypot(r,a),f=u>.001?1/u:0;if(o>=0)u=Math.pow(u,.6),o=o*.1+(h-.5)*.05*(1-u);else{let d=-o;u=Math.pow(1-d,.62)*(.94+(h-.5)*.4),o=-Math.pow(d,1.25)*(1+h*.45)}i.setXYZ(s,r*f*u*c*n,o*n,a*f*u*c*n)}return e.computeVertexNormals(),Pe(e,"#8a7d6c")}var jh=[];function Gd(n,t,e,i={}){let s=1e9,r=n,o=t;for(let a=0;a<90;a++){let l=a*2.39996,c=Math.sqrt(a)*(i.far||9),h=n+Math.cos(l)*c,u=t+Math.sin(l)*c,f=1e9,d=-1e9,p=0;for(let v=0;v<12;v++)for(let m of[.35,1]){let g=v/12*6.283,_=nn(h+Math.cos(g)*e*m,u+Math.sin(g)*e*m);f=Math.min(f,_),d=Math.max(d,_)}p=d-f+(f<3?(3-f)*4:0)+c*.05;for(let v of jh){let m=Math.hypot(v[0]-h,v[1]-u);m<v[2]+e+10&&(p+=(v[2]+e+10-m)*.8)}p<s&&(s=p,r=h,o=u)}return jh.push([r,o,e]),[r,o]}var jg=(n,t)=>{let e=1;for(let i of jh){let s=n-i[0],r=t-i[1],o=i[2]+20;s<o&&s>-o&&r<o&&r>-o&&(e=Math.min(e,st(i[2]+6,i[2]+20,Math.hypot(s,r))+.02))}return e},ul=120,Nd=No/ul,Qg={},Zh=[],kt=(()=>{let n=424243;return(t=0,e=1)=>(n=n*48271%2147483647,t+(e-t)*n/2147483647)})(),eS=new te,nS=new je,iS=new U(0,1,0),sS=new U,rS=new U,Jh=(n,t,e,i,s=kt)=>{let r=new Float32Array(19);eS.compose(sS.set(n,t,e),nS.setFromAxisAngle(iS,s(0,6.28)),rS.set(i,i*s(.88,1.15),i)).toArray(r);let o=s(.76,1.16),a=s(-.09,.09);return r[16]=o*(1+a),r[17]=o,r[18]=o*(1-a),r},ll=(n,t,e,i,s,r)=>{let o=Math.floor((t+hn)/ul),a=Math.floor((i+hn)/ul),l=Qg[n]||=new Map,c=a*Nd+o,h=l.get(c);h||l.set(c,h=[]);let u=Jh(t,e,i,s);r&&(u[16]*=r.r,u[17]*=r.g,u[18]*=r.b),h.push(u)},t1=(n,t)=>Math.hypot(nn(n+3,t)-nn(n-3,t),nn(n,t+3)-nn(n,t-3))/6,Ro=(n,t)=>st(.4,.56,xe(n*.006+11,t*.006)),Co=(n,t,e)=>st(42,85,n.dr)*(1-st(.1,.5,n.can))*(1-st(.05,.3,n.vol))*(1-n.flow*.93)*(1-st(.35,.75,n.snow))*(Math.hypot(t,e-250)<70?.1:1)*jg(t,e),dr=(n,t)=>nn(n,t)<4?0:17*st(.12,.6,Ro(n,t)*Co(fs(n,t),n,t));function Vd(){let n=(i,s,r)=>{for(let o=0;o<s;o++){let a=Math.sqrt(kt())*1240,l=kt(0,6.2832),c=Math.cos(l)*a,h=Math.sin(l)*a,u=nn(c,h);if(u<2.2)continue;let f=r(c,h,u,fs(c,h),t1(c,h));f&&ll(i,c,u-.15*f,h,f)}};n("tree",26e3,(i,s,r,o,a)=>r>4&&a<.55&&kt()<(.07+Ro(i,s)*.62)*Co(o,i,s)&&kt(1,2.1)),n("tall",15e3,(i,s,r,o,a)=>r>6&&a<.5&&kt()<Ro(i,s)*Co(o,i,s)&&kt(1,1.9)),n("palm",26e3,(i,s,r,o,a)=>r<11&&a<.5&&kt()<(1-o.can*.75)*(1-o.vol)*st(26,60,o.dr)*jg(i,s)*(.12+st(7,3,r)*.4)&&kt(1,1.9)),n("palm",14e3,(i,s,r,o,a)=>r>=9&&r<95&&a<.5&&kt()<(.22+Ro(i,s)*.75)*Co(o,i,s)&&kt(1.5,2.7)),n("cycad",9e3,(i,s,r,o,a)=>r>3&&a<.5&&kt()<(.2+Ro(i,s)*.4+st(9,4,r)*.25)*Co(o,i,s)&&kt(1.2,2.5)),n("bush",9e3,(i,s,r,o,a)=>r>4&&a<.6&&kt()<(.3+Ro(i,s)*.4)*Co(o,i,s)&&kt(.9,2.2)),n("rockG",5e3,(i,s,r,o,a)=>kt()<(.16+st(.3,.8,a)*.5+o.lag*.4)*(1-o.can)*(1-o.vol)&&Math.pow(kt(),2)*4+.6),n("rockO",9e3,(i,s,r,o,a)=>o.can>.5&&a<.8&&kt()<.45&&Math.pow(kt(),2)*4+.5),n("rockD",8e3,(i,s,r,o,a)=>o.vol>.15&&a<1&&Math.pow(kt(),2)*5+.6),n("cactus",9e3,(i,s,r,o,a)=>o.can>.7&&r>50&&a<.4&&kt(1,2.1)),n("dead",5e3,(i,s,r,o,a)=>(o.vol>.1||o.can>.8&&kt()<.1)&&a<.8&&r<190&&kt(1,2.2)),n("pillar",700,(i,s,r,o,a)=>o.can>.75&&r>70&&a<.3&&o.dr>80&&kt(1,2.3));let t={coralA:["#ff4f7b","#ff8a3c","#ffd23f","#c86bff"],coralB:["#ffb03a","#59d98e","#ff7fa8","#7f8cff"],coralC:["#a45cff","#ff6f91","#35c9d6","#ffc23d"],fan:["#ff5fa0","#a65cff","#ff9a3c"],kelp:["#8fd04a","#4fc07a","#c9c94a"],shell:["#ffffff"]};for(let i in t)t[i]=t[i].map(Tt);let e=(i,s,r,o,a)=>{for(let l=0;l<s;l++){let c,h,u=kt();if(u<.17){let p=kt(0,6.283),v=Math.sqrt(kt())*172;c=_n[0]+Math.cos(p)*v,h=_n[1]+Math.sin(p)*v}else if(u<.24){let p=Ri[Math.floor(kt(0,Ri.length))];c=p.x+kt(-40,40),h=p.z+kt(-40,40)}else{let p=kt(0,6.283),v=kt(920,1400);c=Math.cos(p)*v,h=Math.sin(p)*v}let f=nn(c,h);f>-7||f<-58||We(c*.045+a,h*.045+a)<.42&&kt()<.88||ll(i,c,f-.1,h,kt(r,o),t[i][Math.floor(We(c*.03+a*3,h*.03)*1.6*t[i].length+kt())%t[i].length])}};e("coralA",13e3,1.3,3.4,1),e("coralB",8e3,1.1,3,5),e("coralC",8e3,1.2,2.8,9),e("fan",8e3,1.3,2.7,13),e("kelp",8e3,1.2,2.6,17),e("shell",2500,.9,1.8,21);for(let i=0;i<1500;i++){let s=kt(0,6.283),r=kt(900,1400),o=Math.cos(s)*r,a=Math.sin(s)*r,l=nn(o,a);l<-10&&ll("rockG",o,l-1,a,kt(1,7))}for(let i=0;i<90;i++){let s=kt(0,6.283),r=Math.sqrt(kt())*165,o=_n[0]+Math.cos(s)*r,a=_n[1]+Math.sin(s)*r,l=nn(o,a);l<-10&&ll("rockG",o,l-1,a,kt(1,5))}for(let i of Bs)for(let s=0;s<i.r*.8;s++){let r=kt(0,6.28),o=Math.sqrt(kt())*i.r*.72;i===Bs[0]&&o<17||ll(s%5===0?"bush":s%7===3?"rockG":s%3?"tree":"palm",i.x+Math.cos(r)*o,i.y+i.r*.03,i.z+Math.sin(r)*o,kt(.6,1.05))}}var Vg=(n,t,e,i)=>{let s=new io(1,2),r=s.attributes.position,o=s.attributes.normal;for(let c=0;c<r.count;c++){let h=r.getX(c),u=r.getY(c),f=r.getZ(c),d=.8+We(h*2.2+5,f*2.2+u*2+5)*.42;r.setXYZ(c,h*d*t,n+u*d*e,f*d*t),o.setXYZ(c,h,u*.8+.35,f)}let a=Pe(s,i,(c,h)=>.45+.6*st(n-e,n+e,h)),l=Pe(new ei(.35,.5,n,5,1),"#4a3826");return l.translate(0,n/2,0),ln([a,l.toNonIndexed()])};function Wd(){let n=(e,i,s,r,o,a)=>{let l=i.map(([c,h])=>{let u=new Ts(c,h,o);return u.count=0,u.frustumCulled=!1,u.castShadow=a,u.receiveShadow=!0,u.instanceColor=new Jn(new Float32Array(o*3),3),u.renderOrder=1+s/1e3,Do.add(u),u});Zh.push({key:e,ms:l,a:s,b:r,cap:o})},t=e=>Ao(e).map(([i,s])=>[i.userData.low||i,s]);for(let[e,i,s]of[["tree",85,260],["tall",90,280],["palm",80,420],["cycad",60,300],["bush",60,240],["rockG",60,420],["rockO",60,360],["rockD",60,420],["cactus",90,300],["dead",100,380],["coralA",45,230],["coralB",45,230],["coralC",45,230],["kelp",60,230]])n(e,Ao(e),0,i,700,!0),n(e,t(e),i,s,3600,!0);for(let e of["fan","shell"])n(e,Ao(e),0,170,1200,!1);n("pillar",Ao("pillar"),0,1500,500,!0),n("tree",[[Vg(6.6,3.3,2.7,"#64883a"),be.plant]],260,1500,9e3,!1),n("tall",[[Vg(11.2,3,3,"#5a7d34"),be.plant]],280,1500,7e3,!1);for(let[e,i]of[["grass",15e3],["flowers",2600],["fern",1600]]){let s=Ao(e).map(([r,o])=>{let a=new Ts(e==="fern"?r.userData.low:r,o,i);return a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.instanceColor=new Jn(new Float32Array(i*3),3),a.renderOrder=4,Do.add(a),a});Ud[e]={ms:s,cap:i}}}var Ud={},Io=new Map,Zi=24;function oS(n,t){let e=n*4096+t,i=Io.get(e);if(i)return i;i={grass:[],flowers:[],fern:[]},Io.set(e,i),Io.size>900&&Io.delete(Io.keys().next().value);let s=(r=0,o=1)=>r+Math.random()*(o-r);for(let r=0;r<300;r++){let o=n*Zi+s(0,Zi),a=t*Zi+s(0,Zi),l=nn(o,a);if(l<3)continue;let c=fs(o,a);if(t1(o,a)>.7||c.vol>.15||c.snow>.3&&l>80||c.can>.3&&Math.random()<c.can*.93||We(o*.13+9,a*.13)<.22)continue;let u=Jh(o,l-.06,a,s(.9,1.7),s);c.can>.3&&(u[16]*=1.1,u[17]*=.78,u[18]*=.5),i.grass.push(u),r<(c.flow>.3?110:5)&&i.flowers.push(Jh(o+.4,l-.05,a,s(.9,1.5),s)),r>285&&c.flow<.3&&i.fern.push(Jh(o,l,a+.5,s(1,1.9),s))}return i}function Wg(n,t,e){for(let i of n)i.instanceMatrix.array.set(e.subarray(0,16),t*16),i.instanceColor.array[t*3]=e[16],i.instanceColor.array[t*3+1]=e[17],i.instanceColor.array[t*3+2]=e[18]}var Pd=(n,t)=>{for(let e of n){e.count=t,e.visible=t>0;for(let[i,s]of[[e.instanceMatrix,16],[e.instanceColor,3]])i.clearUpdateRanges(),i.addUpdateRange(0,t*s),i.needsUpdate=!0}},aS=new Set(["coralA","coralB","coralC","fan","kelp","shell"]),Xg=0,Yh=null,qg="";function iu(n,t){let e=n.some(c=>c.y<14);Yh||=[...new Set(Zh.map(c=>c.key))].map(c=>Zh.filter(h=>h.key===c));let i=Yh.length+1,s=[];if(t)s.push(...Zh);else for(let c=0;c<2;c++){let h=Xg++%i;h<Yh.length&&s.push(...Yh[h])}for(let c of s){if(aS.has(c.key)&&!e){c.ms[0].count&&Pd(c.ms,0),c.n=0,c.sig=0;continue}let h=0,u=0,f=Qg[c.key];if(f)for(let[d,p]of f){let v=(d%Nd+.5)*ul-hn,m=(Math.floor(d/Nd)+.5)*ul-hn,g=0;for(let _ of n){let w=Math.hypot(v-_.x,m-_.z);w<c.b+85&&(w<200||(v-_.x)*_.fx+(m-_.z)*_.fz>w*.45-110)&&(g=1)}if(g)for(let _ of p){let w=1e9;for(let M of n){let A=_[12]-M.x,b=_[13]-M.y,x=_[14]-M.z,y=Math.sqrt(A*A+b*b+x*x);y<w&&(y<70||A*M.fx+x*M.fz>y*.4-60)&&(w=y)}w>=c.a&&w<c.b&&h<c.cap&&(Wg(c.ms,h++,_),u=Math.imul(u,31)+_[12]*97+_[14]*13|0)}}(h!==c.n||u!==c.sig)&&(c.n=h,c.sig=u,Pd(c.ms,h))}if(!t&&Xg%3)return;let r=new Set,o=[];for(let c of n)if(c.y-nn(c.x,c.z)<88)for(let h=Math.floor((c.x-88)/Zi);h<=(c.x+88)/Zi;h++)for(let u=Math.floor((c.z-88)/Zi);u<=(c.z+88)/Zi;u++){let f=(h+.5)*Zi-c.x,d=(u+.5)*Zi-c.z,p=Math.hypot(f,d);p<100&&(p<40||f*c.fx+d*c.fz>p*.4-22)&&o.push([p,h,u])}o.sort((c,h)=>c[0]-h[0]);let a=0,l="";for(let[,c,h]of o){let u=c*4096+h;!Io.has(u)&&!t&&a++>=1||(r.add(oS(c,h)),l+=u+",")}if(l!==qg){qg=l;for(let c in Ud){let h=0,u=Ud[c];for(let f of r)for(let d of f[c])h<u.cap&&Wg(u.ms,h++,d);Pd(u.ms,h)}}}function su(n,t){let e=n.some(s=>s.y<14),i=0;for(let s of Kg){let r=s.userData,o=1e9;for(let l of n)o=Math.min(o,Math.hypot(r.x-l.x,r.z-l.z,Math.max(0,l.y-r.y)));let a=o<190?0:o<420?1:o<900?2:3;s.geometry!==r.gs[a]&&(t||(r.seen||={})[a]||i++<1)&&(s.geometry=r.gs[a],(r.seen||={})[a]=1),s.castShadow=a<2,r.deep&&(s.visible=e&&o<420)}}var Qh=[],$h,fr,Fd,Kh;function Xd(){let n=(s,r,o,a,l)=>Qh.push({x:s,y:r,z:o,r:a,h:l});for(let s=0;s<150;s++){let r=s*2.39996,o=Math.sqrt((s+.5)/150)*1500;n(Math.cos(r)*o+kt(-50,50),kt(176,226),Math.sin(r)*o+kt(-50,50),kt(34,78),kt(.36,.55))}for(let s of Bs)for(let r=0;r<9;r++){let o=r/9*6.28+kt(-.2,.2),a=s.r*kt(1.25,2.2);n(s.x+Math.cos(o)*a,s.y-s.r*kt(.5,.9),s.z+Math.sin(o)*a,kt(26,46),kt(.35,.5))}for(let s=0;s<26;s++){let r=s/26*6.28*2.4,o=60+s*8;n(-60+Math.cos(r)*o,kt(222,252),60+Math.sin(r)*o,kt(40,66),kt(.3,.42))}let t=[];for(let s of Qh){let r=Math.round(9+s.r*.15);for(let o=0;o<r;o++){let a=kt(0,6.28),l=Math.sqrt(kt())*.82,c=1-l*l,h=kt(0,1)*c*s.h;t.push([s.x+Math.cos(a)*l*s.r,s.y+h*s.r,s.z+Math.sin(a)*l*s.r,s.r*kt(.55,.95)*(.55+c*.5),h/s.h,kt(0,6.28)])}}$h=t,Fd=new Uint16Array(t.length).map((s,r)=>r),Kh=new Float32Array(t.length);let e=new hi(1,1),i=new rr;return i.index=e.index,i.attributes.position=e.attributes.position,i.attributes.uv=e.attributes.uv,i.instanceCount=t.length,i.setAttribute("iA",new Jn(new Float32Array(t.length*4),4)),i.setAttribute("iB",new Jn(new Float32Array(t.length*2),2)),fr=new he(i,new Be({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...Ei.clone(At.fog),...xn,map:{value:kn.smoke}},vertexShader:"attribute vec4 iA; attribute vec2 iB; varying vec2 u, q; varying vec3 vViewPosition; varying float vFogDepth, hh, fade; varying vec3 sd; void main(){ vec4 m = viewMatrix * vec4(iA.xyz, 1.); float D = -m.z; fade = smoothstep(iA.w * .25, iA.w * 1.1, length(m.xyz)); float c = cos(iB.y), s = sin(iB.y); q = position.xy * 2.; u = uv; m.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(1.5, 1.25); hh = iB.x; vViewPosition = -m.xyz; vFogDepth = D; sd = mat3(viewMatrix) * normalize(vec3(.58, .74, -.34)); sd.xy = mat2(c, -s, s, c) * sd.xy; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 u, q; varying vec3 vViewPosition, sd; varying float vFogDepth, hh, fade; uniform sampler2D map, uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH;
      void main(){ vec4 t = texture2D(map, u); float a = t.a * fade; if (a < .01) discard; float r = min(1., dot(q, q)); vec3 n = normalize(vec3(q + (t.r - .5) * .8, sqrt(1.02 - r) * .8)); float l = clamp(dot(n, sd) * .5 + .5, 0., 1.); l = mix(l, hh, .42); vec3 V = normalize(-vViewPosition); float bk = pow(max(0., dot(V, uSunV)), 6.);
        vec3 c = mix(mix(uSkyH, uSkyT, .5) * .62 + .1, uSunC * .5 + uSkyH * .24, smoothstep(.12, .82, l)); c += uSunC * bk * (1. - t.a * .6) * .5;
        gl_FragColor = vec4(c, a * .92); float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00034); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); }`})),fr.frustumCulled=!1,fr.renderOrder=8,fr}var qd=n=>{Od.uniforms.uSub.value=n?1:0,fr.visible=!n;for(let t of e1)t.visible=!n},e1=[];function Yd(n){let t=$h.length;for(let s=0;s<t;s++){let r=$h[s];Kh[s]=(r[0]-n.x)**2+(r[1]-n.y)**2+(r[2]-n.z)**2}Fd.sort((s,r)=>Kh[r]-Kh[s]);let e=fr.geometry.attributes.iA,i=fr.geometry.attributes.iB;for(let s=0;s<t;s++){let r=$h[Fd[s]],o=e.array,a=s*4;o[a]=r[0],o[a+1]=r[1],o[a+2]=r[2],o[a+3]=r[3],i.array[s*2]=r[4],i.array[s*2+1]=r[5]}e.needsUpdate=i.needsUpdate=!0}function Zd(n){let t=0;for(let e of Qh){let i=(n.x-e.x)/e.r,s=(n.z-e.z)/e.r;if(Math.abs(i)>1.2||Math.abs(s)>1.2)continue;let r=(n.y-e.y-e.h*e.r*.3)/(e.r*e.h*1.05);t+=Math.max(0,1-Math.sqrt(i*i+r*r+s*s))}return Math.min(1,t*1.7)}function ru(){let n=new Oe,t=new he(Po("nest",()=>ln(Array.from({length:230},(e,i)=>{let s=i*2.39996,r=3.5+(tn(i,1)-.5)*1.7,o=1.6+tn(i,2)*1.8,a=new ei(.035,.06,o,6,2);return a.rotateZ(Math.PI/2+(tn(i,3)-.5)*.7),a.rotateY(-s+Math.PI/2+(tn(i,4)-.5)*.8),a.translate(Math.cos(s)*r,.1+tn(i,5)*1.25*(1-Math.abs(r-3.6)/1.3),Math.sin(s)*r),Pe(a,["#8a6540","#6b4a2c","#a57d4e"][i%3])}))),be.bark);return t.castShadow=t.receiveShadow=!0,n.add(t),["#f0e4cc","#e9d9ba","#f4ead6"].forEach((e,i)=>{let s=new he(n1(),i1(e)),r=i/3*6.28;s.scale.setScalar(1.7),s.position.set(Math.cos(r)*1.8,1.2,Math.sin(r)*1.8),n.add(s)}),n}function Jd(){let n=new Oe,t=new Uint8Array(qn*qn);for(let h=0;h<t.length;h++)t[h]=Re((eu[h]+14)/18,0,1)*255;let e=new wi(t,qn,qn,co);e.magFilter=e.minFilter=an,e.unpackAlignment=1,e.needsUpdate=!0,Od.uniforms.uDepth.value=e;let i=new he(new hi(9e3,9e3,8,8).rotateX(-Math.PI/2),Od);i.renderOrder=5,n.add(i);let s=new he(new As(46,40).rotateX(-Math.PI/2),hS);s.position.set(Xe[0],nn(...Xe)+5,Xe[1]),n.add(s);let r=(h,u,f,d,p,v)=>{let m=new he(Po("fall",()=>new hi(1,1,6,16)),uS);m.scale.set(p,f-u,1),m.position.set(h,(u+f)/2,d),m.rotation.y=v,m.renderOrder=6,n.add(m)};for(let[h,u]of[[2.5,13],[2.95,24],[3.35,17],[3.75,11]]){let f=158,d,p;for(;f<215&&(d=_n[0]+Math.cos(h)*f,p=_n[1]+Math.sin(h)*f,!(nn(d,p)>30));f+=1);let v=0;for(let m=f;m<f+25;m+=3)v=Math.max(v,nn(_n[0]+Math.cos(h)*m,_n[1]+Math.sin(h)*m));r(d-Math.cos(h)*4,-2,v-1,p-Math.sin(h)*4,u,Math.atan2(-Math.cos(h),-Math.sin(h))),ou.push([d-Math.cos(h)*10,p-Math.sin(h)*10])}Bs.forEach((h,u)=>{let f=new he(tS(h.r,u*3.7),fS);if(f.position.set(h.x,h.y,h.z),f.castShadow=f.receiveShadow=!0,f.renderOrder=2,n.add(f),u%2===0){let d=1+u,p=h.r*.93;for(let v of[0,1.57])r(h.x+Math.cos(d)*p,h.y-h.r*2.3,h.y+h.r*.03,h.z+Math.sin(d)*p,h.r*.13,v+d)}});let o=Po("arch",()=>{let h=["#c98350","#a9572f","#d49b63","#8f4a2b"].map(Tt);return cn([...J(Array.from({length:11},(u,f)=>{let d=f/10*Math.PI;return[Math.cos(d)*62,Math.pow(Math.sin(d),.75)*34,Math.sin(f*1.7)*3,8.5+6*Math.abs(Math.cos(d))+tn(f,3)*2.5]}),0,5)],1.7,(u,f,d)=>{let p=xe(u*.05,d*.05+f*.02);return h[(Math.floor(f*.3+p*3)%4+4)%4].clone().multiplyScalar(.75+p*.5)})});for(let h of[96,126,146,172]){let u=Ri[h],f=Ri[h+1],d=new he(o,be.strata);d.position.set(u.x,46+h%5*3,u.z),d.rotation.y=Math.atan2(-(f.x-u.x),-(f.z-u.z)),d.scale.set(1.12,1,1.15),d.castShadow=d.receiveShadow=!0,d.renderOrder=2,n.add(d)}let a=(h,u,f,d,p,v)=>{let m=new he(v?Po("ring",()=>new so(62,78,128,1)):Po("bow",()=>new so(62,78,96,1,0,Math.PI)),v?tu:fl);m.position.set(h,u,f),m.scale.setScalar(d),m.rotation.y=p,m.renderOrder=9,n.add(m)};a(_n[0]-70,-6,_n[1],1.35,1.57),a(Lo[0],-10,Lo[1]+190,2.2,0),a(-60,330,190,.5,.15,1),a(-120,318,-110,.42,.6,1),a(300,262,380,.55,.8,1);let l=Bs[0],c=ru();return c.position.set(l.x,l.y+l.r*.06,l.z),c.scale.setScalar(2.1),n.add(c),n.traverse(h=>{(h.material===fl||h.material===tu)&&e1.push(h)}),n}var ou=[],n1=()=>Po("egg",()=>{let n=new fn(.56,28,20),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e);t.setXYZ(e,t.getX(e)*(1-i*.24),i*1.28,t.getZ(e)*(1-i*.24))}return n.computeVertexNormals(),Pe(n,"#ffffff")}),$d=[[0,60,210],[0,42,30],[-15,36,-160],[40,34,-320],[100,34,-440],[200,34,-520],[330,36,-590],[500,44,-560],[620,90,-480],[590,170,-250],[540,190,40],[600,215,330],[560,170,540],[420,60,640],[300,45,760],[190,80,700],[230,180,560],[220,262,340],[130,325,210],[30,340,60],[-60,335,-60],[-190,330,70],[-120,325,190],[-300,235,260],[-430,120,300],[-540,30,350],[-610,-8,370],[-680,-20,400],[-700,-18,330],[-620,-14,300],[-560,4,400],[-560,45,480],[-430,46,520],[-330,40,420],[-240,34,330],[-280,30,210],[-170,30,170],[-70,30,190],[50,32,260],[150,34,230],[210,34,150],[140,40,90],[50,60,120]],Ld={},i1=n=>{if(Ld[n])return Ld[n];let t=Ld[n]=ve("EGG",{envMapIntensity:1.3,emissive:n,emissiveIntensity:.04});return t.color.set(n),t};function s1(n){return n.onBeforeCompile=t=>{t.uniforms.uBend=xn.uBend,t.uniforms.uCamZ=xn.uCamZ,t.vertexShader=`uniform vec2 uBend;uniform float uCamZ;
`+t.vertexShader.replace("vec4 mvPosition = modelViewMatrix[ 3 ];","vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;")},n}var lS=s1(new Si({map:kn.smoke,transparent:!0,opacity:.34,depthWrite:!1})),rA=s1(new Si({map:kn.smoke,transparent:!0,opacity:.85,depthWrite:!1,color:new Rt(1.7,1.7,1.75)})),cS="vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }",Od=sl({transparent:!0,uniforms:{uDepth:{value:null},uSub:{value:0}},fragmentShader:"uniform sampler2D uDepth;"+cS+`
  uniform float uSub;
  void main(){ vec2 p = vP.xz; if (uSub > .5) { vec3 V = normalize(vP - cameraPosition); float t = uTime * .03; vec2 q = p * .03; float a = texture2D(uN, q + vec2(t, t * .7)).g * texture2D(uN, q * 1.13 - vec2(t * .8, t)).g, b = texture2D(uN, q * .35 + t * .4).r; float up = smoothstep(.12, .8, V.y), sp = pow(max(0., dot(normalize(V + vec3((b - .5) * .5, 0., (a - .3) * .4)), normalize(vec3(.35, .8, -.4)))), 26.); vec3 c = mix(vec3(.03, .42, .52), vec3(.42, 1.02, 1.0), up * (.55 + b * .7)) + vec3(.75, .95, .85) * pow(1. - a, 6.) * .5 * (.25 + up) + vec3(1.6, 1.6, 1.3) * sp; gl_FragColor = vec4(c, 1.); float ff = 1. - exp(-pow(vFogDepth * .0075, 1.5)); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); return; }
    float D = vFogDepth, wx = smoothstep(${hn}., ${hn-80}., max(abs(p.x), abs(p.y))); float dep = texture2D(uDepth, (p + ${hn}.) / ${No}.).r * wx; dep = max(0., 14. / 18. - dep) * 18.;
    vec2 q = p * .035, e = vec2(.004, 0.); float t = uTime * .02;
    #define W(o) (texture2D(uN, (q + o) + vec2(t, t * 1.7)).r * .5 + texture2D(uN, (q + o).yx * 2.7 + vec2(-t * 2.1, t * 1.3)).r * .25 + texture2D(uN, (q + o) * 7. + vec2(t * 3., -t * 4.)).r * .08 + texture2D(uN, (q + o) * .23 - t * .3).r * .5)
    float w0 = W(vec2(0.)); float ns = 5.5 / (1. + D * .004); vec3 n = normalize(vec3((w0 - W(e.xy)) * ns, 1., (w0 - W(e.yx)) * ns));
    vec3 v = normalize(cameraPosition - vP), r = reflect(-v, n); r.y = abs(r.y); float F = .03 + .97 * pow(1. - max(0., dot(n, v)), 5.); F = min(F, .72);
    float bank = 1. - smoothstep(.5, 9., dep);
    float ca = texture2D(uN, p * .075 + n.xz * .6 + t).g * texture2D(uN, p * .083 - n.xz * .5 - t * 1.4).g; ca = pow(1. - ca, 7.) * 1.7 / (1. + D * .01);
    vec3 deep = mix(vec3(.008, .10, .17), vec3(.05, .36, .34), bank) * (.6 + dot(uSunC, vec3(.3)) * .55); vec3 c = deep + vec3(.5, .75, .6) * ca * .2 * (.3 + bank);
    c = mix(c, skyc(r) * .95, F); vec3 sd = normalize(vec3(.42, .36, -.83)); c += uSunC * (pow(max(0., dot(r, sd)), 500.) * 2.6 + pow(max(0., dot(r, sd)), 40.) * .06);
    float sh = sin(dep * 2.6 - uTime * 1.1 + w0 * 9.); float fo = smoothstep(.62, .78, texture2D(uN, p * .12 + vec2(t * 2., 0.)).r + (1. - smoothstep(0., 2.6, dep)) * .55 + sh * .1 - .1) * (1. - smoothstep(1., 3.6, dep)); c = mix(c, vec3(.92, .97, .96) * (.5 + uSunC.g * .4), fo * .8);
    gl_FragColor = vec4(c, mix(1., .66, bank) + fo * .3); //FOG
  }`}),hS=sl({fragmentShader:`
  void main(){ vec2 p = vP.xz * vec2(.03, .03) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }`}),uS=sl({transparent:!0,depthWrite:!1,fragmentShader:`
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(clamp(1. - vUv.y, 0., 1.), 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }`}),fl=sl({transparent:!0,depthWrite:!1,fog:!1,fragmentShader:`
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }`}),tu=fl.clone();tu.uniforms=fl.uniforms;tu.fragmentShader=fl.fragmentShader.replace(/ \* smoothstep\(-4\., 14\., vP\.y\)/,"");var fS=ve("ROCK",{moss:1,mossC:"#54752b"});var{ground:si,clamp:dl,lerp:di,ss:o1}=Oo,_e=(n=0,t=1)=>n+Math.random()*(t-n),Hn={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:1,say:["\uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.","\uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694."]},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:22,at:"land",food:"leaf",cry:"long",pit:.82,say:["\uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.","\uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694."]},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:{m:26,at:"land",food:"leaf",cry:"long",pit:1.12,say:["\uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.","\uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694."]},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:.8,say:["\uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.","\uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:{m:9.5,at:"land",food:"leaf",cry:"horn",pit:.88,say:["\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!","\uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694."]},\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:{m:9,at:"land",food:"leaf",cry:"horn",pit:1.25,say:["\uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.","\uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694."]},\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:7.5,at:"land",food:"leaf",cry:"trike",pit:1.22,say:["\uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.","\uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694."]},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:12,at:"land",food:"meat",cry:"rex",pit:.95,say:["\uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!","\uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!","\uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694."]},\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:{m:2,x:1.6,at:"land",food:"meat",cry:"raptor",pit:1,say:["\uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.","\uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694."]},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:{m:1.1,x:2,at:"land",food:"meat",cry:"chirp",pit:1.45,say:["\uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.","\uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!"]},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:{m:6,x:1.1,at:"land",food:"leaf",cry:"chirp",pit:.9,say:["\uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!","\uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:4.5,x:1.25,at:"land",food:"leaf",cry:"trike",pit:1.5,say:["\uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!","\uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694."]},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"land",food:"fish",cry:"rex",pit:1.25,say:["\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.","\uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694."]},\uD504\uD14C\uB77C\uB178\uB3C8:{m:6.5,x:1.5,at:"sky",food:"fish",cry:"ptero",pit:1.2,say:["\uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.","\uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694."]},\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:{m:10.5,x:1.5,at:"sky",food:"meat",cry:"ptero",pit:.8,say:["\uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!","\uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694."]},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:3.5,x:1.5,at:"sea",food:"fish",cry:"sea",pit:1.05,say:["\uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.","\uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694."]},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:{m:11,at:"sea",food:"fish",cry:"sea",pit:.82,say:["\uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.","\uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694."]},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"sea",food:"fish",cry:"mosa",pit:1,say:["\uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!","\uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694."]},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:2.5,x:1.6,at:"sea",food:"fish",cry:"sea",pit:1.55,say:["\uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.","\uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!"]},\uC544\uB974\uCF08\uB860:{m:4.5,x:1.3,at:"sea",food:"fish",cry:"sea",pit:.62,say:["\uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.","\uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694."]}},ri=[],cu=[],lu,dS=0,yn={cry(){},splash(){},thud(){},king(){},dare:()=>!1,chase(){},safe(){}},pS=1.8,mS=n=>Hn[n].m*pS*(Hn[n].x||1)/al(n);function zn(n,t,e,i,s,r,o,a={}){let l={name:n,mode:o,x:e,z:i,r:s,sp:r,a:_e(0,6.28),dir:Math.random()<.5?1:-1,y:a.y,v:1,t:_e(3,9),go:1,fear:0,said:-999,cry:_e(2,9),m:[],near:1e9,...a},c=mS(n),h=al(n)*c;for(let u=0;u<t;u++){let f=u>=t-(a.kids||0),d=c*(f?a.kidK||.42:_e(.92,1.06)),p=Xh(n);p.scale.setScalar(d),p.visible=!1,p.rotation.order="YXZ",lu.add(p);let v=Math.max(3,h*.62),m=Math.floor((u+1)/2),g=u%2?1:-1,_=u?g*m*v*.55+_e(-.15,.15)*v:0,w=m*v*.85+_e(-.15,.15)*v;o==="fly"&&(_=g*m*h*.95,w=m*h*.8),o==="tiny"&&(_=_e(-6,6),w=_e(0,16)),o==="swim"&&(w=m*v*2.1+_e(0,3),_=g*m*v*.9),o==="leap"&&(w=m*v*1.15);let M={P:l,i:u,kid:f,name:n,g:p,k:d,len:h*(f?.42:1),side:dl(_,-s*.75,60),back:w,ph:_e(0,6.28),v:0,eat:0,roar:0,swing:0,seed:_e(0,9),next:_e(4,12),top:new U,up:-1};l.m.push(M),cu.push(M)}return ri.push(l),l}var Kd=n=>{let t=900;for(;t<1250&&!(si(Math.cos(n)*t,Math.sin(n)*t)<-.5);t+=4);return[Math.cos(n)*t,Math.sin(n)*t]},gS=(n,t=-34)=>{let e=1050;for(;e<1270&&!(si(Math.cos(n)*e,Math.sin(n)*e)<t);e+=6);return[Math.cos(n)*e,Math.sin(n)*e]},a1=[];function l1(){let n=_n,t=Lo,e=Xe,i=(s,r,o,a,l,c,h,u={})=>{let f=Gd(o,a,l+(u.pad||6),u);a1.push([s,r,f[0],f[1],l,c,h,u])};i("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",9,60,170,62,23,"run"),i("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",6,-70,130,24,2.6,"graze",{kids:2}),i("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,0,235,13,9,"tiny"),i("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",8,150,260,34,4,"graze",{kids:2}),i("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,130,40,24,2,"tall",{kids:1}),i("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",4,70,-70,18,2.2,"graze",{kids:1}),i("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,-120,30,12,3,"butt"),i("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",3,-160,200,16,2,"graze",{kids:1}),i("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",4,-230,300,40,2.6,"graze",{kids:1}),i("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",9,250,180,15,0,"nest",{pad:16,kids:5,kidK:.28}),i("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,-300,170,34,15,"hunt"),i("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-420,90,30,4.4,"stalk"),i("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",2,e[0]-330,e[1]-40,32,4.4,"stalk",{kids:1,kidK:.5}),i("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,t[0]-40,t[1]+40,30,4,"graze",{kids:1}),i("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,t[0]+90,t[1]-60,52,22,"run"),i("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",4,t[0]-110,t[1]-100,22,2.6,"graze",{kids:1}),i("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",3,560,640,38,2.6,"graze"),i("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",3,-330,560,18,2.2,"graze"),i("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,-120,500,24,2,"tall"),i("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,420,330,30,15,"hunt"),i("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",2,430,470,15,2,"graze"),i("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,90,420,12,3,"butt"),i("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,300,760,12,9,"tiny"),i("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",5,-900,200,24,2.6,"graze",{kids:1}),i("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,-760,-60,50,22,"run"),i("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-820,560,28,4.4,"stalk"),i("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,60,800,30,4,"graze"),i("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",7,-620,760,15,0,"nest",{pad:16,kids:4,kidK:.28})}function c1(n){lu=n;for(let r of a1)zn(...r);let t=_n;for(let r of[1.9,2.9,.5]){let o=r,a=1e9;for(let h=-12;h<=12;h++){let[u,f]=Kd(r+h*.045),d=0;for(let p=0;p<12;p++)d=Math.max(d,si(u+Math.cos(p*.524)*34,f+Math.sin(p*.524)*34));d<a&&(a=d,o=r+h*.045)}let[l,c]=Kd(o);zn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,l,c,34,4,"wade")}zn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,t[0]+60,t[1]-30,60,5,"wade"),zn("\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,t[0],t[1],78,17,"leap",{y:-11}),zn("\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,t[0]-10,t[1]+10,92,7,"swim",{y:-19,kids:1,kidK:.5}),zn("\uC544\uB974\uCF08\uB860",3,t[0]+20,t[1]-20,56,4,"swim",{y:-15,kids:1}),zn("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,t[0],t[1],45,8,"swim",{y:-24}),[[1.62,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[1.35,"\uC544\uB974\uCF08\uB860",3,-14],[1.95,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",3,-20],[2.35,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[2.7,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-14],[.95,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[.45,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",2,-26],[.1,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,-20],[3.25,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[3.7,"\uC544\uB974\uCF08\uB860",3,-14],[4.4,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-15],[5.1,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,0],[5.8,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26]].forEach(([r,o,a,l])=>{let c=o==="\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",[h,u]=gS(r,c?-24:l-10);zn(o,a,h,u,c?60:55,{\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:10,\uC544\uB974\uCF08\uB860:4,\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:7,\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:8,\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:18}[o],c?"leap":"swim",{y:c?-11:l})});let e="\uD504\uD14C\uB77C\uB178\uB3C8",i="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",s=r=>Ri[r];zn(e,5,s(112).x,s(112).z,40,13,"fly",{y:62}),zn(e,7,-60,60,130,16,"fly",{y:342}),zn(e,5,0,60,165,14,"fly",{y:82}),zn(e,5,t[0],t[1],120,14,"fly",{y:62});{let[r,o]=Kd(1.7);zn(e,6,r,o,90,14,"fly",{y:40})}zn(i,3,150,130,210,17,"fly",{y:128}),zn(i,1,Fo[0]+120,Fo[1]-150,170,16,"fly",{y:190}),zn(i,2,330,-520,120,16,"fly",{y:165});for(let r of ri)if(r.mode==="nest")for(let o=0;o<3;o++){let a=ru(),l=o*2.1+.5,c=r.x+Math.cos(l)*7,h=r.z+Math.sin(l)*7;a.position.set(c,si(c,h),h),a.visible=!1,lu.add(a),(r.nests||=[]).push(a)}TS()}var jd={};function xS(n,t){if(jd[n])return jd[n];let e=t.children.find(s=>s.isSkinnedMesh)||t,i=e.geometry;return i.computeBoundingBox(),jd[n]=i.boundingBox.max.y}var Yn={ph:0,k:0,eat:0,roar:0,swing:0,dip:0,look:0};function h1(n,t,e){dS=t;for(let i of ri){i.near=1e9,i.who=null;for(let r of e)if(r.on){let o=Math.hypot(i.x-r.p.x,i.z-r.p.z,(i.y??10)-r.p.y);o<i.near&&(i.near=o,i.who=r)}if(i.mode==="stalk"&&vS(i,n,e),i.nests)for(let r of i.nests)r.visible=i.near<260;i.t-=n,i.fear=Math.max(0,i.fear-n),i.t<=0&&(i.go=i.go?0:1,i.t=i.mode==="run"?i.go?_e(16,30):_e(3,5):i.mode==="hunt"?i.go?_e(6,11):_e(2,4):i.mode==="tiny"?i.go?_e(1.5,4):_e(1,2.5):i.mode==="tall"?i.go?_e(5,8):_e(14,20):i.mode==="stalk"?i.go?_e(12,18):_e(6.5,8):(i.go,_e(7,12)),!i.go&&i.mode==="stalk"&&i.near<330&&yn.king(i));let s=i.go||i.fear>0||/swim|leap|fly|wade/.test(i.mode)?1:0;if(i.v=di(i.v,s*(i.fear>0&&!/swim|leap|fly/.test(i.mode)?1.7:1),1-Math.exp(-n*2)),i.a+=i.dir*i.sp*i.v/i.r*n,i.near>640){for(let r of i.m)r.g.visible=!1;continue}for(let r of i.m)_S(i,r,n,t,e)}ES(n,t,e)}var zs={near:95,high:75,time:15,rate:.86,gap:24};function au(n,t){return si(n,t)>1.2&&dr(n,t)<2&&Math.abs(si(n+5,t)-si(n-5,t))<7&&Math.abs(si(n,t+5)-si(n,t-5))<7}function r1(n,t,e,i,s){let r=Math.atan2(t-n.x,e-n.z),o=null;for(let c of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){let h=r+c+(c?(n.o||0)*.01:0),u=Math.sin(h),f=Math.cos(h);if(au(n.x+u*7,n.z+f*7)&&au(n.x+u*15,n.z+f*15)){o=h;break}}if(o===null)return n.v=di(n.v,0,Math.min(1,s*4)),!1;n.yaw+=dl(Math.atan2(Math.sin(o-n.yaw),Math.cos(o-n.yaw)),-s*2.6,s*2.6),n.v=di(n.v,i*Math.max(.25,Math.cos(o-n.yaw)),1-Math.exp(-s*2.5));let a=n.x+Math.sin(n.yaw)*n.v*s,l=n.z+Math.cos(n.yaw)*n.v*s;return au(a,l)||!au(n.x,n.z)?(n.x=a,n.z=l):n.v*=.8,!0}function vS(n,t,e){let i=n.m[0],s=i.g.position;if(n.rest=(n.rest??0)-t,!n.hunt){if(n.rest>0||n.near>260||!(s.x||s.z))return;for(let p of e)if(!(!p.on||p.sub||p.idle>12||Math.hypot(s.x-p.p.x,s.z-p.p.z)>zs.near||p.p.y-s.y>zs.high||!yn.dare(n))){n.hunt={r:p,x:s.x,z:s.z,yaw:(i.yaw??0)+Math.PI,v:0,t:0,far:0,stuck:0},p.prey=n,yn.chase(n,p,0);break}return}let r=n.hunt,o=r.r;r.t+=t;let a=o.p.x-r.x,l=o.p.z-r.z,c=Math.hypot(a,l);if(n.near=Math.min(n.near,Math.hypot(c,o.p.y-s.y)),!r.back){let p=Math.hypot(o.vel.x,o.vel.z);if(r.t<1.6){r.v=0;let v=Math.atan2(a,l);r.yaw+=Math.atan2(Math.sin(v-r.yaw),Math.cos(v-r.yaw))*Math.min(1,t*4)}else{let v=r1(r,o.p.x,o.p.z,c<zs.gap?0:Math.max(o.stop?7:0,Math.min(25,p*zs.rate))*o1(zs.gap,zs.gap+14,c),t);r.stuck=v?0:r.stuck+t,!r.said&&r.t>3.4&&(r.said=1,yn.chase(n,o,1)),c<42&&i.roar<=0&&Math.random()<t*.8&&(i.roar=.9)}(r.t>zs.time||c>165||r.stuck>1.2||o.sub||!o.on||o.p.y-s.y>zs.high+30||o.idle>14||!yn.dare(n,1))&&(r.back=1,r.t=0,o.prey=null,n.rest=22,yn.safe(n,o,c));return}let h=n.a-n.dir*i.back/n.r,u=n.r+i.side,f=n.x+Math.cos(h)*u,d=n.z+Math.sin(h)*u;r1(r,f,d,9,t),(Math.hypot(f-r.x,d-r.z)<4||r.t>6&&n.near>330||r.t>60&&!i.g.visible)&&(n.hunt=null)}function _S(n,t,e,i,s){let r=t.g,o=r.position,a=n.mode,l=a==="fly",c=a==="swim"||a==="leap",h,u,f,d,p=n.sp*n.v,v=0,m=0,g=0,_=r.userData.hip*t.k;if(a==="butt"){let S=t.i>>1,C=t.i%2?1:-1,L=S*1.7+n.a*0+1,P=n.x+Math.cos(S*3.14)*8,D=n.z+Math.sin(S*3.14+.6)*8,k=(i*.16+S*.5)%1,H=t.len*.52,F=k<.35?di(9,7,k/.35):k<.5?di(7,0,Math.pow((k-.35)/.15,1.5)):k<.56?0:di(0,9,o1(.56,1,k));h=P+Math.cos(L)*C*(H+F),u=D+Math.sin(L)*C*(H+F),d=Math.atan2(Math.cos(L)*C,Math.sin(L)*C),p=k<.35?.8:k<.5?13:k<.56?0:3,t.dip=di(t.dip||0,k>.33&&k<.6?.5:0,1-Math.exp(-e*9)),C>0&&t.c<.5&&k>=.5&&n.near<150&&yn.thud(n,t),t.c=k}else if(a==="nest"&&!t.kid){let S=t.i*1.57+.8;h=n.x+Math.cos(S)*15,u=n.z+Math.sin(S)*15,d=Math.atan2(Math.cos(S),Math.sin(S)),p=0,g=1}else if(a==="nest"){t.a=(t.a??t.seed)+e*(.28+t.seed*.02)*(n.go||n.fear>0?1:.15);let S=4+t.i%3*3.2;h=n.x+Math.cos(t.a)*S,u=n.z+Math.sin(t.a)*S,d=-t.a+Math.PI,p=S*.35}else{let S=n.r+t.side+(a==="tiny"?Math.sin(i*1.3+t.seed*5)*2.4:0),C=n.a-n.dir*(t.back+(a==="tiny"?Math.sin(i*1.7+t.seed*3)*2:0))/n.r;h=n.x+Math.cos(C)*S,u=n.z+Math.sin(C)*S,d=-C+(n.dir>0?Math.PI:0)}let w=!t.i&&n.hunt;w&&(h=w.x,u=w.z,d=w.yaw+Math.PI,p=w.v);let M=si(h,u);if(l)f=n.y+Math.sin(i*.4+n.a)*6+Math.sin(i*.7+t.seed)*1.6,m=n.dir*.2;else if(a==="leap"){let S=i*1.05+t.back*.09+t.seed*.1,C=Math.sin(S),L=n.y-2,P=7+t.seed*.35;f=C>0?di(L,P,C):L+C*3,f=Math.max(f,M+4),v=Math.cos(S)*(C>0?.75:.2);let D=f>0?1:0;t.up>=0&&D!==t.up&&n.near<260&&yn.splash(h,u,1),t.up=D}else if(a==="swim")f=Math.min(-3,Math.max(n.y+Math.sin(i*.3+t.seed)*3.5+t.i%3*2.2,M+4+t.len*.12)),v=Math.cos(i*.3+t.seed)*.08,m=n.dir*.12;else{if(f=M-.1,a==="wade"){let P=-_*.95;M<P?(f=P,t.float=1):t.float=0,t.dip=di(t.dip||0,Math.sin(i*.35+t.seed)>.82&&M<1?.32:0,1-Math.exp(-e*3))}let S=Math.max(2,t.len*.3),C=Math.sin(d),L=Math.cos(d);t.float||(v=dl((si(h-C*S,u-L*S)-si(h+C*S,u+L*S))/(2*S),-.45,.45))}let A=1e9,b=0,x=dl(150+t.len*9,160,520)*(l?1.35:1);for(let S of s)if(S.on){let C=h-S.p.x,L=f-S.p.y,P=u-S.p.z,D=Math.hypot(C,L,P);A=Math.min(A,D),D<x&&(D<t.len+25||w&&!w.back||-C*Math.sin(S.yaw)-P*Math.cos(S.yaw)>D*.42-t.len)&&(!c||f>-4||S.p.y<6)&&(b=1)}if(t.ds=A,r.visible=!!b,o.set(h,f,u),t.roar>0&&(t.roar-=e),t.swing>0&&(t.swing-=e),!b||(t.yaw===void 0&&(t.yaw=d),t.yaw+=Math.atan2(Math.sin(d-t.yaw),Math.cos(d-t.yaw))*Math.min(1,e*5||1),t.pi=di(t.pi??v,v,Math.min(1,e*6)),r.rotation.set(t.pi,t.yaw,m),r.userData.lod&&r.userData.lod(A>45+t.len*1.7),A>300&&!l&&Math.random()<.5))return;if(l){r.userData.anim(i+t.seed),t.top.set(h,f+2.4*t.k,u);return}let y=t.roar>0?Math.sin(Math.min(1,t.roar)*Math.PI*.5):0;if(c){t.ph+=e*(r.userData.meta.turtle?1.6:r.userData.meta.fish?7:2.2)*(1+(n.fear>0?.8:0)),Yn.ph=t.ph,Yn.roar=y,r.userData.anim(i+t.seed,Yn),t.top.set(h,f+t.len*.13,u);return}if(t.v=di(t.v,p,1-Math.exp(-e*4)),t.ph+=e*3.4*t.v/Math.max(.6,_)*(t.kid?.8:w&&t.v>10?.75:1),t.float&&(t.ph+=e*2),n.mode==="stalk"&&!t.kid&&t.v>1){let S=Math.floor(t.ph/Math.PI);S!==t.stp&&(t.stp=S,yn.thud(n,t,w&&!w.back?1.25:.55))}let T=t.v<.6&&a!=="butt";t.eat=di(t.eat,T&&y===0&&Hn[n.name].food!=="meat"&&a!=="wade"?.5+.5*Math.sin(i*.5+t.seed*2):0,1-Math.exp(-e*1.6)),t.next-=e,t.next<0&&(t.next=_e(6,14),/안킬로|디플로|스테고/.test(n.name)&&(t.swing=2.4)),Yn.ph=t.ph,Yn.k=t.float?.35:dl(t.v/2.5,0,1)*(t.v>10?1.55:1),Yn.eat=t.eat,Yn.roar=y,Yn.swing=t.swing>0?Math.sin(Math.min(1,t.swing/2.4)*Math.PI):0,Yn.dip=t.dip||0,Yn.look=a==="hunt"&&!n.go?Math.sin(i*2+t.seed)*.6:0,r.userData.anim(i+t.seed,Yn),Yn.swing=Yn.dip=Yn.look=Yn.eat=0,t.top.set(h,f+(t.H||=xS(n.name,r)*t.k)+1.2,u)}function u1(n,t){for(let e of ri)e!==n&&Math.hypot(e.x-n.x,e.z-n.z)<t&&(e.fear=6)}function f1(n){let t=null;for(let e of ri)if(!(e.near>190)){e.fear=3.5;for(let i of e.m)i.g.visible&&!/run|tiny/.test(e.mode)&&(i.roar=_e(.9,1.6));(!t||e.near<t.near)&&(t=e)}return t}var Bo={},d1=[],yS=new te,MS=new je,bS=new Ze(0,0,0,"YXZ"),SS=new U,wS=new U,p1=260;function TS(){let n=ve("FISH");bo.forEach(i=>{let s=new Ts(Og(i),n,p1);s.count=0,s.frustumCulled=!1,s.visible=!1,lu.add(s),Bo[i]=s});let t=_n,e=(i,s,r)=>{let o=si(i,s);if(o>-9)return;let a=bo[r%5],l=a==="\uC554\uBAA8\uB098\uC774\uD2B8";d1.push({n:a,x:i,z:s,y:Math.max(o+5,Math.min(-4,o*_e(.35,.8))),r:_e(7,20),sp:l?1.6:_e(4,7.5),a:_e(0,6.28),dir:Math.random()<.5?1:-1,f:Array.from({length:l?7:24},()=>[_e(-4.5,4.5),_e(-3,3),_e(0,15),l?_e(1,2):_e(.8,1.6),_e(0,6)])})};for(let i=0;i<24;i++){let s=i*2.39996,r=Math.sqrt((i+.5)/24)*140;e(t[0]+Math.cos(s)*r,t[1]+Math.sin(s)*r,i)}for(let i=0;i<190;i++){let s=i*2.39996,r=_e(1060,1330);e(Math.cos(s)*r,Math.sin(s)*r,i)}for(let i=8;i<250;i+=7)e(Ri[i].x,Ri[i].z,i)}function ES(n,t,e){let i=e.filter(s=>s.on&&s.p.y<6);for(let s in Bo)Bo[s].count=0;if(i.length)for(let s of d1){let r=1e9;for(let a of i)r=Math.min(r,Math.hypot(s.x-a.p.x,s.z-a.p.z));if(s.a+=s.dir*s.sp/s.r*n*(r<16?2.4:1),r>190)continue;let o=Bo[s.n];for(let[a,l,c,h,u]of s.f){if(o.count>=p1)break;let f=s.a-s.dir*c/s.r,d=s.r+a+Math.sin(t*.9+u)*.8,p=s.x+Math.cos(f)*d,v=s.z+Math.sin(f)*d;yS.compose(SS.set(p,Math.min(-.8,s.y+l+Math.sin(t*.7+u)*.7),v),MS.setFromEuler(bS.set(Math.cos(t*.7+u)*.1,-f+(s.dir>0?Math.PI:0),0)),wS.setScalar(h)).toArray(o.instanceMatrix.array,o.count*16),o.count++}}for(let s in Bo){let r=Bo[s];r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0)}}var Tp={};im(Tp,{begin:()=>Mp,end:()=>bp,lines:()=>BS,peek:()=>WS,setup:()=>yp,step:()=>Sp,study:()=>Ge,view:()=>wp,warm:()=>gu});var m1={"\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.":"v001","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694.":"v002","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.":"v003","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694.":"v004","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.":"v005","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694.":"v006","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.":"v007","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694.":"v008","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!":"v009","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694.":"v010","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.":"v011","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694.":"v012","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.":"v013","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694.":"v014","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!":"v015","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!":"v016","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694.":"v017","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.":"v018","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694.":"v019","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.":"v020","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!":"v021","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!":"v022","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694.":"v023","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!":"v024","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694.":"v025","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.":"v026","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694.":"v027","\uD504\uD14C\uB77C\uB178\uB3C8! \uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.":"v028","\uD504\uD14C\uB77C\uB178\uB3C8! \uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694.":"v029","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!":"v030","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694.":"v031","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.":"v032","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694.":"v033","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.":"v034","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694.":"v035","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!":"v036","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694.":"v037","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.":"v038","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!":"v039","\uC544\uB974\uCF08\uB860! \uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.":"v040","\uC544\uB974\uCF08\uB860! \uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694.":"v041","\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!":"v042","\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!":"v043","\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!":"v044","\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!":"v045","\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!":"v046","\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!":"v047","\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!":"v048","\uCCA8\uBC99!":"v049","\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!":"v050","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!":"v051","\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!":"v052","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694.":"v053","\uAE00\uC790\uB97C \uCC3E\uC544\uC694!":"v054","\uC5B4\uB514 \uC788\uC744\uAE4C?":"v055",\uC774\uAC74:"v056","\uCC3E\uC544\uBCFC\uAE4C?":"v057","\uD2F0\uB77C\uB178!":"v058","\uB098\uBB34!":"v059","\uC2A4\uD14C\uACE0!":"v060","\uBC14\uB2E4!":"v061","\uBE0C\uB77C\uD0A4\uC624!":"v062","\uAD6C\uB984!":"v063","\uD2B8\uB9AC\uCF00\uB77C!":"v064","\uB098\uBE44!":"v065","\uC548\uD0AC\uB85C!":"v066","\uD558\uB298!":"v067","\uB78D\uD1A0\uB974!":"v068","\uD3EC\uB3C4!":"v069","\uC2A4\uD53C\uB178!":"v070","\uACE0\uB798!":"v071","\uBAA8\uC0AC!":"v072","\uD1A0\uB07C!":"v073","\uB514\uD50C\uB85C!":"v074","\uC0AC\uACFC!":"v075","\uAC08\uB9AC\uBBF8!":"v076","\uC6B0\uC720!":"v077","\uB9C8\uC774\uC544!":"v078","\uAE30\uCC28!":"v079","\uC0B0!":"v080","\uBB3C!":"v081","\uAF43!":"v082","\uC0C8!":"v083","\uBCC4!":"v084","\uACF0!":"v085","\uCC28!":"v086","\uB2EC!":"v087","\uC18C!":"v088","\uADE4!":"v089","\uD2F0\uB77C\uB178\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v090","\uB098\uBB34\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v091","\uC2A4\uD14C\uACE0\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v092","\uBC14\uB2E4\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v093","\uBE0C\uB77C\uD0A4\uC624\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v094","\uAD6C\uB984\uC740 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v095","\uD2B8\uB9AC\uCF00\uB77C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v096","\uB098\uBE44\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v097","\uC548\uD0AC\uB85C\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v098","\uD558\uB298\uC740 \uD788\uC757\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v099","\uB78D\uD1A0\uB974\uB294 \uB9AC\uC744\uB85C \uC2DC\uC791\uD574\uC694!":"v100","\uD3EC\uB3C4\uB294 \uD53C\uC756\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v101","\uC2A4\uD53C\uB178\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v102","\uACE0\uB798\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v103","\uBAA8\uC0AC\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v104","\uD1A0\uB07C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v105","\uB514\uD50C\uB85C\uB294 \uB514\uADFF\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v106","\uC0AC\uACFC\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v107","\uAC08\uB9AC\uBBF8\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v108","\uC6B0\uC720\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v109","\uB9C8\uC774\uC544\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v110","\uAE30\uCC28\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v111",\uD2F0:"v112",\uB77C:"v113",\uB178:"v114",\uB098:"v115",\uBB34:"v116",\uC2A4:"v117",\uD14C:"v118",\uACE0:"v119",\uBC14:"v120",\uB2E4:"v121",\uBE0C:"v122",\uD0A4:"v123",\uC624:"v124",\uAD6C:"v125",\uB984:"v126",\uD2B8:"v127",\uB9AC:"v128",\uCF00:"v129",\uBE44:"v130",\uC548:"v131",\uD0AC:"v132",\uB85C:"v133",\uD558:"v134",\uB298:"v135",\uB78D:"v136",\uD1A0:"v137",\uB974:"v138",\uD3EC:"v139",\uB3C4:"v140",\uD53C:"v141",\uB798:"v142",\uBAA8:"v143",\uC0AC:"v144",\uB07C:"v145",\uB514:"v146",\uD50C:"v147",\uACFC:"v148",\uAC08:"v149",\uBBF8:"v150",\uC6B0:"v151",\uC720:"v152",\uB9C8:"v153",\uC774:"v154",\uC544:"v155",\uAE30:"v156",\uCC28:"v157",\uAC00:"v158",\uC790:"v159",\uD30C:"v160",\uBCF4:"v161",\uC218:"v162",\uC8FC:"v163",\uD638:"v164",\uC0B0:"v165",\uBB3C:"v166",\uAF43:"v167",\uC0C8:"v168",\uBCC4:"v169",\uACF0:"v170",\uB2EC:"v171",\uC18C:"v172",\uADE4:"v173"};var Nt,ds,ko,Rn,pr,np,ip,ml=0,Qd=0,y1=!1,sp=0;function rp(){if(Nt){Nt.resume();return}Nt=new(window.AudioContext||window.webkitAudioContext),ds=Nt.createDynamicsCompressor(),ko=Nt.createBiquadFilter(),ko.type="lowpass",ko.frequency.value=2e4,ko.Q.value=.4,ds.connect(ko).connect(Nt.destination),NS(),IS(),Rn=Nt.createGain(),Rn.gain.value=.5,Rn.connect(ds),np=Nt.createBuffer(1,Nt.sampleRate*2,Nt.sampleRate);let n=np.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;let t=op(!0),e=Nt.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=.5,pr=Nt.createGain(),pr.gain.value=0,t.connect(e).connect(pr).connect(ds),t.start();let i=()=>ip=speechSynthesis.getVoices().filter(s=>s.lang.replace("_","-").startsWith("ko")).sort((s,r)=>/yuna|유나|google/i.test(r.name)-/yuna|유나|google/i.test(s.name))[0];window.speechSynthesis&&(i(),speechSynthesis.onvoiceschanged=i)}var op=n=>{let t=Nt.createBufferSource();return t.buffer=np,t.loop=!!n,t};function ap(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function oi(n,t,e,i,s,r,o,a=ds){let l=Nt.createOscillator(),c=Nt.createGain();l.type=n,l.frequency.setValueAtTime(t,i),l.frequency.exponentialRampToValueAtTime(e,i+s+o),ap(c,i,s,r,o),l.connect(c).connect(a),l.start(i),l.stop(i+s+o+.05)}function zo(n,t,e,i,s,r,o,a=1,l=ds){let c=op(),h=Nt.createBiquadFilter(),u=Nt.createGain();h.type=t,h.Q.value=a,h.frequency.setValueAtTime(e,n),h.frequency.exponentialRampToValueAtTime(i,n+r+o),ap(u,n,r,s,o),c.connect(h).connect(u).connect(l),c.start(n,Math.random()),c.stop(n+r+o+.05)}var tp=0,g1=0,RS=[0,2,4,7,9,12,14,16,19,21,24],Zn={egg(){if(!Nt)return;let n=Nt.currentTime;tp=n-g1<1.4?Math.min(tp+1,10):0,g1=n;let t=523*2**(RS[tp]/12);oi("triangle",t,t,n,.005,.3,.28),oi("sine",t*2,t*2,n+.05,.005,.16,.3)},step(n=1){if(!Nt)return;let t=Nt.currentTime;oi("sine",95,42,t,.004,.34*n,.13),zo(t,"lowpass",500,150,.09*n,.003,.07)},splash(n=1){if(!Nt)return;let t=Nt.currentTime;zo(t,"bandpass",2400,500,.4*n,.01,.4,.7)},rustle(){if(!Nt)return;let n=Nt.currentTime;for(let t=0;t<4;t++)zo(n+t*.05,"highpass",2500,3800,.16,.005,.07)},puff(){Nt&&zo(Nt.currentTime,"lowpass",1400,200,.3,.03,.4)},thud(n=1){if(!Nt||n<.03)return;let t=Nt.currentTime;oi("sine",80,26,t,.005,.8*n,.4),zo(t,"lowpass",400,80,.5*n,.005,.35)},roar(n=0){if(!Nt)return;if(!n&&Go.me){Vo("me",1);return}let t=Nt.currentTime,e=n?1:2.1,i=n?1.5:.7,s=Nt.createBiquadFilter(),r=Nt.createGain();s.type="lowpass",s.frequency.setValueAtTime(500*e,t),s.frequency.linearRampToValueAtTime(1500*e,t+i*.35),s.frequency.linearRampToValueAtTime(300*e,t+i),s.Q.value=3,ap(r,t,.08,n?.55:.4,i),s.connect(r).connect(ds);for(let l of[1,1.01,1.5]){let c=Nt.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(75*e*l,t),c.frequency.linearRampToValueAtTime(135*e*l,t+i*.3),c.frequency.exponentialRampToValueAtTime(48*e*l,t+i);let h=Nt.createOscillator(),u=Nt.createGain();h.frequency.value=27,u.gain.value=14*e,h.connect(u).connect(c.frequency),c.connect(s),c.start(t),h.start(t),c.stop(t+i+.2),h.stop(t+i+.2)}let o=op(!0),a=Nt.createGain();a.gain.value=.5,o.connect(a).connect(s),o.start(t),o.stop(t+i+.2)},cue(){if(!Nt)return;let n=Nt.currentTime;oi("triangle",660,660,n,.005,.25,.12),oi("triangle",880,880,n+.12,.005,.25,.2)},join(){if(!Nt)return;let n=Nt.currentTime;[0,4,7,12].forEach((t,e)=>{let i=440*2**(t/12);oi("triangle",i,i,n+e*.08,.005,.25,.25)})},fanfare(){if(!Nt)return;let n=Nt.currentTime;[[0,0],[.18,0],[.36,0],[.54,7],[.9,4],[1.15,7],[1.4,12]].forEach(([t,e])=>{for(let i of[0,4,7]){let s=392*2**((e+i)/12);oi("triangle",s,s,n+t,.01,.14,t>1.3?1.6:.3)}})}},pl=0,Hs=null,Ho={},lp=m1,CS=()=>document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",M1=n=>Ho[n]||=fetch(`voice/${lp[n]}.mp3?${CS()}`).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>Nt.decodeAudioData(t)).then(t=>Ho[n]=t).catch(()=>{delete Ho[n]});async function IS(){let n=Object.keys(lp);for(let t=0;t<n.length;t+=6)await Promise.all(n.slice(t,t+6).map(M1))}function PS(){if(Hs){for(let n of Hs.L){n.onended=null;try{n.stop()}catch{}}Hs=null}window.speechSynthesis&&speechSynthesis.cancel()}var ep=0;function ai(n,t=1,e=0){if(!Nt)return!0;let i=Array.isArray(n)?n:[n];if(!e&&(ep++,i.every(a=>lp[a])&&!i.every(a=>Ho[a]instanceof AudioBuffer))){let a=ep;return Promise.race([Promise.all(i.map(M1)),new Promise(l=>setTimeout(l,2500))]).then(()=>{a===ep&&ai(i,t,1)}),!0}if(Hs||window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending)){if(t<pl)return!1;PS()}let r=()=>{pl===t&&(pl=0),Rn.gain.setTargetAtTime(.5,Nt.currentTime,.3)};if(pl=t,i.every(a=>Ho[a]instanceof AudioBuffer)){let a=Nt.currentTime+.03,l=Hs={L:[]};return i.forEach((c,h)=>{let u=Nt.createBufferSource(),f=Nt.createGain();u.buffer=Ho[c],f.gain.value=1.15,u.connect(f).connect(Nt.destination),u.start(a),a+=u.buffer.duration+.1,l.L.push(u),h===i.length-1&&(u.onended=()=>{Hs===l&&(Hs=null,r())})}),Rn.gain.setTargetAtTime(.2,Nt.currentTime,.08),!0}if(!window.speechSynthesis)return pl=0,!0;let o=new SpeechSynthesisUtterance(i.join(" "));return ip&&(o.voice=ip),o.lang="ko-KR",o.rate=t===1?1.15:.92,o.pitch=1.15,Rn.gain.setTargetAtTime(.22,Nt.currentTime,.08),o.onend=r,speechSynthesis.speak(o),ai.last=o,!0}function hu(n,t=0){y1=n,sp=t,Nt&&n&&ml<Nt.currentTime&&(ml=Nt.currentTime+.1),pr&&pr.gain.setTargetAtTime(n?.05:0,Nt.currentTime,.6)}var LS=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[5,9,12],[7,11,14],[0,4,7]],DS=[12,-1,16,19,-1,16,12,-1,14,-1,11,14,19,-1,-1,-1,16,-1,12,16,21,-1,19,-1,17,16,14,12,14,-1,-1,-1,12,-1,16,19,24,-1,19,16,17,-1,21,-1,19,17,16,14,11,-1,14,-1,19,-1,17,14,12,-1,7,-1,12,-1,-1,-1];function b1(){if(!Nt||!y1)return;let n=60/126/2,t=[0,2,0,-3,0][sp],e=sp===3;for(;ml<Nt.currentTime+.15;){let i=Qd%64,s=LS[i>>3],r=ml,o=l=>261.6*2**((l+t-(e&&[4,9,11,16,21,23].includes((l%24+24)%24)?1:0))/12);if(i%4===0){oi("sine",120,45,r,.004,.4,.16,Rn);let l=s[0]-24;oi("triangle",o(l),o(l),r,.01,.32,.3,Rn)}if(i%4===2&&zo(r,"highpass",5e3,7e3,.07,.003,.06,1,Rn),i%2){let l=s[(i>>1)%3];oi("sine",o(l),o(l),r,.004,.1,.16,Rn)}let a=DS[i];a>=0&&Math.floor(Qd/64)%3!==2&&(oi("triangle",o(a),o(a),r,.008,.15,.32,Rn),oi("sine",o(a)*3,o(a)*3,r,.003,.03,.09,Rn)),Qd++,ml+=n}}var S1=n=>{pr&&pr.gain.setTargetAtTime(n,Nt.currentTime,.3)},Go={},x1={king:3,rex:3,trike:3,long:3,horn:3,raptor:3,chirp:3,ptero:3,sea:3,mosa:2,me:2},v1=0,w1=0;async function NS(){let n=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"";for(let t in x1)for(let e=1;e<=x1[t];e++)fetch(`snd/${t}${e}.mp3${n?"?"+n:""}`).then(i=>i.ok?i.arrayBuffer():Promise.reject()).then(i=>Nt.decodeAudioData(i)).then(i=>(Go[t]||=[]).push(i)).catch(()=>{})}function Vo(n,t=1,e=1){if(!Nt||t<.03)return!1;let i=Nt.currentTime;if(!Go[n])return n==="rex"&&Zn.roar(1),!1;if((i<w1||i-v1<.6)&&t<.9)return!0;v1=i;let s=Nt.createBufferSource(),r=Nt.createGain(),o=Go[n];return s.buffer=o[Math.floor(Math.random()*o.length)],s.playbackRate.value=e*(.94+Math.random()*.12),r.gain.value=t,s.connect(r).connect(ds),s.start(),Rn.gain.setTargetAtTime(.3,i,.05),Rn.gain.setTargetAtTime(.5,i+s.buffer.duration,.4),!0}var cp=()=>!!Hs||!!window.speechSynthesis&&speechSynthesis.speaking;function mr(n=1,t=1){if(!Nt||!Go.king)return!1;let e=Nt.currentTime,i=Nt.createBufferSource(),s=Nt.createGain(),r=Go.king;mr.n=((mr.n??-1)+1)%r.length,i.buffer=r[mr.n],i.playbackRate.value=t,s.gain.value=n,i.connect(s).connect(ds),i.start();let o=i.buffer.duration/t;return w1=e+o*.75,Rn.gain.cancelScheduledValues(e),Rn.gain.setTargetAtTime(.05,e,.12),Rn.gain.setTargetAtTime(.5,e+o*.8,.9),!0}var _1=0;function T1(n){!Nt||n===_1||(_1=n,ko.frequency.setTargetAtTime(n?1100:2e4,Nt.currentTime,.15))}var uu={top:"\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!",cloud:"\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!",can:"\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!",vol:"\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!",snow:"\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!",lag:"\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!"},fu=["\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!","\uCCA8\uBC99!"],du=["\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!"],pu=["\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694."],hp="\uAE00\uC790\uB97C \uCC3E\uC544\uC694!",up="\uC5B4\uB514 \uC788\uC744\uAE4C?",fp="\uC774\uAC74",dp="\uCC3E\uC544\uBCFC\uAE4C?";var US=["\uAE30\uC5ED","\uC30D\uAE30\uC5ED","\uB2C8\uC740","\uB514\uADFF","\uC30D\uB514\uADFF","\uB9AC\uC744","\uBBF8\uC74C","\uBE44\uC74D","\uC30D\uBE44\uC74D","\uC2DC\uC637","\uC30D\uC2DC\uC637","\uC774\uC751","\uC9C0\uC752","\uC30D\uC9C0\uC752","\uCE58\uC753","\uD0A4\uC754","\uD2F0\uC755","\uD53C\uC756","\uD788\uC757"],FS="\u3131\u3132\u3134\u3137\u3138\u3139\u3141\u3142\u3143\u3145\u3146\u3147\u3148\u3149\u314A\u314B\u314C\u314D\u314E",gp=n=>Math.floor((n.charCodeAt(0)-44032)/588),OS=n=>(n.charCodeAt(n.length-1)-44032)%28>0,gl=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB098\uBB34","\u{1F333}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBC14\uB2E4","\u{1F30A}"],["\uBE0C\uB77C\uD0A4\uC624","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAD6C\uB984","\u2601\uFE0F"],["\uD2B8\uB9AC\uCF00\uB77C","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD558\uB298","\u{1F308}"],["\uB78D\uD1A0\uB974","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974"],["\uD3EC\uB3C4","\u{1F347}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uACE0\uB798","\u{1F433}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD1A0\uB07C","\u{1F430}"],["\uB514\uD50C\uB85C","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4"],["\uC0AC\uACFC","\u{1F34E}"],["\uAC08\uB9AC\uBBF8","\uAC08\uB9AC\uBBF8\uBB34\uC2A4"],["\uC6B0\uC720","\u{1F95B}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uAE30\uCC28","\u{1F682}"]],xp=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uC0B0","\u26F0\uFE0F"],["\uBB3C","\u{1F4A7}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAF43","\u{1F337}"],["\uC0C8","\u{1F424}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBCC4","\u2B50"],["\uACF0","\u{1F43B}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uCC28","\u{1F697}"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB2EC","\u{1F319}"],["\uC18C","\u{1F42E}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uADE4","\u{1F34A}"],["\uB098\uBB34","\u{1F333}"]],vp=[...new Set((gl.map(n=>n[0]).join("")+"\uAC00\uB2E4\uB9C8\uC790\uCC28\uD30C\uD558\uACE0\uAD6C\uB178\uB3C4\uB85C\uBAA8\uBCF4\uC218\uC720\uC8FC\uD638").split(""))],C1=n=>`${n}${OS(n)?"\uC740":"\uB294"} ${US[gp(n)]}${gp(n)===5?"\uB85C":"\uC73C\uB85C"} \uC2DC\uC791\uD574\uC694!`;function BS(){let n=new Map,t=(e,i)=>n.has(i)||n.set(i,e);for(let e in Hn)for(let i of Hn[e].say)t("\uC18C\uAC1C",`${e}! ${i}`);for(let e of Object.values(uu))t("\uAC10\uD0C4",e);for(let e of[...fu,...du,...pu])t("\uC2E0\uB098\uAC8C",e);for(let e of[hp,up,fp,dp])t("\uBB3C\uC74C",e);for(let[e]of[...gl,...xp])t("\uB0B1\uB9D0",`${e}!`);for(let[e]of gl)t("\uC18C\uAC1C",C1(e));for(let e of new Set([...vp,...[...gl,...xp].map(i=>i[0]).join("")]))t("\uAE00\uC790",e);return[...n].map(([e,i])=>[i,e])}var I1=["#ff8a3d","#2fb6c9"],pp={};function mu(n,t,e){let i=n+t;if(pp[i])return pp[i];let s=document.createElement("canvas");s.width=s.height=320;let r=s.getContext("2d");if(r.textAlign="center",r.textBaseline="middle",e)r.font='230px "Apple Color Emoji","Noto Color Emoji",sans-serif',r.fillText(n,160,176);else{r.shadowColor="#0a1f1488",r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=I1[t],r.beginPath(),r.arc(160,156,138,0,7),r.fill(),r.shadowColor="#0000",r.fillStyle="#fffaf0",r.beginPath(),r.arc(160,156,118,0,7),r.fill(),r.fillStyle="#26302a",r.font='168px Jua,"Apple SD Gothic Neo",sans-serif';let a=r.measureText(n);r.fillText(n,160,156+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2)}let o=new Ea(s);return o.colorSpace=Tn,o.anisotropy=4,pp[i]=o}var E1=()=>{let n=new Qs(new Si({transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,color:new Rt(1.03,1.03,1.03)}));return n.renderOrder=12,n.visible=!1,n},kS=()=>{let n=new he(new nr(11.6,.32,10,48),new Hi({color:"#ffe9a0",transparent:!0,opacity:.85,fog:!1,depthTest:!1,depthWrite:!1}));return n.renderOrder=11,n.visible=!1,n},Ge={on:!1,level:[1,0]},xr=[0,1].map(n=>({i:n,w:null,n:0,at:0,L:[],miss:0,wait:0,ask:0,show:0,order:[],g:new Oe,box:document.getElementById("word"+n)})),A1,_p,P1,L1;function yp(n,t,e,i){A1=n,_p=t,L1=e,P1=i;for(let s of xr){for(let r=0;r<3;r++){let o=E1();s.g.add(o),s.L.push({e:o,t:"",p:new U,a:0,on:0,bye:0})}s.ring=kS(),s.pic=E1(),s.g.add(s.ring,s.pic),s.g.visible=!1,A1.add(s.g)}}function Mp(){for(let n of xr){n.order=[],n.w=null,n.show=0,n.wait=1.2;for(let t of n.L)t.on=0;n.dino&&(n.g.remove(n.dino),n.dino=null),n.pic.visible=n.ring.visible=!1,n.box.className="word"}}function bp(){Ge.on=!1;for(let n of xr)n.g.visible=!1,n.box.className="word"}function zS(n){n.order.length||(n.order=[...Ge.level[n.i]?gl:xp]),n.w=n.order.shift(),n.n=0,n.miss=0,n.box.innerHTML=[...n.w[0]].map(t=>`<b>${t}</b>`).join(""),n.box.className="word on",D1(n)}function D1(n){[...n.box.children].forEach((t,e)=>t.className=e<n.n?"got":e===n.n?"now":"")}var HS=(n,t)=>{let e=[];for(;e.length<t;){let i=vp[Math.floor(Math.random()*vp.length)];i!==n&&!e.includes(i)&&e.push(i)}return e};function R1(n,t){let e=n.w[0][n.n],i=Ge.level[n.i],s=i?2:1,r=[e,...HS(e,s-1)].sort(()=>Math.random()-.5),o=i?125:95,a=36,l=t.p.y+3+Math.max(-14,Math.min(8,Math.sin(t.pitch)*40)),c=(f,d,p)=>{let v=(f-(s-1)/2)*a,m=-Math.sin(t.yaw+p),g=-Math.cos(t.yaw+p),_=t.p.x+m*d-g*v,w=t.p.z+g*d+m*v,M=nn(_,w),A=t.sub?M+11:Math.max(0,M)+15+dr(_,w),b=t.sub?-9:ks-8;return[_,Re(l,Math.min(A,b),b),w,Math.max(0,A-(t.sub?Math.min(b,l+14):l+14))]},h=null,u=1e9;for(let f of[0,.35,-.35,.7,-.7,1.1,-1.1])for(let d of[o,o*.7]){let p=[],v=[...Array(s).keys()].reduce((m,g)=>(p.push(c(g,d,f)),m+p[g][3]),0)+Math.abs(f)*4+(d<o?1:0);v<u&&(u=v,h=p)}n.L.forEach((f,d)=>{f.on=d<s?1:0,f.bye=0,f.on&&(f.t=r[d],f.a=0,f.e.material.map=mu(f.t,n.i),f.e.material.needsUpdate=!0,f.p.set(h[d][0],h[d][1],h[d][2]))}),n.ask=0}function Sp(n,t,e,i){for(let s of e){let r=xr[s.i];if(r.g.visible=!1,!Ge.on||!s.on){r.box.className="word";continue}if(r.show>0){VS(r,s,n,t);continue}if(r.wait>0){r.wait-=n;continue}r.w||zS(r);let o=r.w[0][r.n],a=r.L.find(d=>d.on&&d.t===o);if(!a){R1(r,s);continue}r.ask-=n,r.ask<=0&&(r.ask=8,ai(Ge.level[r.i]?r.miss?[o,up]:[o,hp,o]:[o],2)===!1&&(r.ask=1.2));let l=-Math.sin(s.yaw),c=-Math.cos(s.yaw),h=(a.p.x-s.p.x)*l+(a.p.z-s.p.z)*c,u=a.p.distanceTo(s.p);if(h<-10||u>210){r.miss++,R1(r,s);continue}for(let d of r.L){if(d.e.visible=d.on>0||d.bye>0,d.bye>0){d.bye-=n,d.e.scale.setScalar(21*(1+(1-d.bye/.35)*.8)),d.e.material.opacity=Math.max(0,d.bye/.35);continue}if(!d.on)continue;d.a=Math.min(1,d.a+n*2.5),d.e.material.opacity=d.a;{let g=d.p.distanceTo(s.p),_=(d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l,w=!Ge.level[r.i],M=Math.min(1,n*(.8+3*st(110,25,g)));d.p.y+=(s.p.y+3-d.p.y)*M;let A=w?Math.min(1,n*(.9+3*st(95,20,g))):Math.abs(_)<15?Math.min(1,n*2.2*st(80,20,g)):0;d.p.x+=c*_*A,d.p.z-=l*_*A;let b=Math.max(s.sub?-99:0,nn(d.p.x,d.p.z))+9;d.p.y<b&&(d.p.y=b)}d.e.position.copy(d.p),d.e.position.y+=Math.sin(t*1.8+d.p.x)*.8,d.e.scale.setScalar(21*(.6+d.a*.4));let p=(d.p.x-s.p.x)*l+(d.p.z-s.p.z)*c,v=Math.abs((d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l);if(!r.L.some(g=>g!==d&&g.on&&Math.abs((g.p.x-s.p.x)*-c+(g.p.z-s.p.z)*l)<v)&&p<11&&p>-9&&v<22&&Math.abs(d.p.y-3-s.p.y)<26&&d.a>.5)if(d.on=0,d.bye=.35,d.t===o){GS(r,s,d,o);break}else ai([fp,d.t,o,dp],3),Zn.puff(),r.ask=5,r.miss++}let f=a.on&&(r.miss>0||!Ge.level[r.i]);r.ring.visible=!!f,f&&(r.ring.position.copy(a.e.position),r.ring.lookAt(s.p.x,s.p.y,s.p.z),r.ring.scale.setScalar(1+Math.sin(t*4)*.06))}}function GS(n,t,e,i){Zn.egg(),P1(t.i),_p(e.p.x,e.p.y,e.p.z,26,["#ffe680","#ffffff",I1[n.i]],9,9,4,t.vel,{glow:2.2});for(let a of n.L)a.on=0;n.n++,n.miss=0,D1(n);let s=n.w[0];if(n.n<s.length){ai([i],3),n.wait=.9;return}n.show=6.4,n.ring.visible=!1,n.box.className="word on full";let r=gp(s),o=Hn[n.w[1]];if(setTimeout(Zn.fanfare,350),ai(Ge.level[n.i]?[i,`${s}!`,C1(s)]:[i,`${s}!`],3),o){n.dino=Xh(n.w[1]);let a=al(n.w[1]);n.dk=Math.min(20/a,26/a),n.dino.rotation.order="YXZ",n.g.add(n.dino),n.king=n.w[1]==="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",n.king&&(n.show=9),n.cried=0}else n.pic.material.map=mu(n.w[1],0,1),n.pic.material.needsUpdate=!0;if(Ge.level[n.i]){let a=document.createElement("i");a.textContent=FS[r],n.box.prepend(a)}}var gr=new U,mp={ph:0,k:.5,roar:0};function VS(n,t,e,i){n.show-=e;let s=Math.min(1,((n.dino&&n.king?9:6.4)-n.show)*1.8)*Math.min(1,n.show*2),r=(n.dino&&n.king?9:6.4)-n.show;for(let o of n.L)o.bye>0&&(o.bye-=e,o.e.material.opacity=Math.max(0,o.bye/.35)),o.e.visible=o.bye>0;if(gr.set(0,n.dino?-2.5:3,-34).applyEuler(new Ze(t.pitch*.92-.1,t.yaw,0,"YXZ")).add(t.p),gr.y+=4,n.dino&&!n.cried&&r>(n.king?3.2:2.6)){n.cried=1;let o=Hn[n.w[1]];n.king?(mr(1),setTimeout(()=>L1(.8),1050)):Vo(o.cry,.8,o.pit)}n.dino?(n.dino.position.copy(gr),n.dino.scale.setScalar(Math.max(.01,n.dk*s)),n.dino.rotation.y=t.yaw+1.9+Math.sin(r*.9)*.5,mp.ph+=e*5,mp.roar=n.king?st(4.1,4.5,r)*st(7.6,6.8,r):r>2.4&&r<4?Math.sin((r-2.4)/1.6*Math.PI):0,n.dino.userData.anim(i,mp)):(n.pic.visible=!0,n.pic.material.opacity=s,n.pic.position.copy(gr),n.pic.position.y+=Math.sin(r*3)*.8,n.pic.scale.setScalar(16*(.4+.6*s))),Math.random()<e*9&&_p(gr.x+(Math.random()-.5)*26,gr.y+Math.random()*12,gr.z+(Math.random()-.5)*8,3,["#ffe680","#ffffff","#ff9ac0"],3,4,3,t.vel,{glow:2.2}),n.show<=0&&(n.dino&&(n.g.remove(n.dino),n.dino=null),n.pic.visible=!1,n.w=null,n.wait=1,n.box.className="word")}function gu(n){let t=xr[0];t.g.visible=!!n,n?(t.L.forEach((e,i)=>{e.e.visible=!0,e.e.material.map=mu("\uAC00",0),e.e.position.set(i*9,50,260),e.e.scale.setScalar(9)}),t.ring.visible=t.pic.visible=!0,t.ring.position.set(0,50,260),t.pic.position.set(0,50,260),t.pic.material.map=mu("\u2B50",0,1)):t.ring.visible=t.pic.visible=!1}var wp=n=>{for(let t of xr)t.g.visible=Ge.on&&t.i===n.i&&!!t.w},WS=xr;var XS={leaf:'<path d="M20 4C10 4 4 9 4 15c0 2 .8 3.7 2 5 1-5 4-8 8-10-3 3-5.5 6-6.5 11C14 22 20 16 20 4z"/>',meat:'<path d="M14.5 3.5a6 6 0 0 0-6.2 7.6c.3 1.2 0 2-.8 2.8L5.6 15.8a2.2 2.2 0 1 0-1.5 3 2.2 2.2 0 1 0 3.9 1.1l1.7-1.8c.8-.8 1.7-1.1 2.9-.8a6 6 0 1 0 1.9-13.8z"/>',fish:'<path d="M2 12c3-5 8-6.5 12-4.5 1.5.8 2.8 1.9 3.8 3L22 7v10l-4.2-3.5c-1 1.1-2.3 2.2-3.8 3C10 18.5 5 17 2 12zm5-1.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>'},qS=document.getElementById("tags"),YS=[0,1].map(()=>Array.from({length:4},()=>{let n=document.createElement("div");return n.className="tag",n.innerHTML="<i></i><b></b>",qS.appendChild(n),{e:n,P:null,a:0}})),ps=new U;function Ap(n,t,e){let i=n.filter(r=>r.on),s=i.length>1;n.forEach((r,o)=>{let a=[];if(t&&r.on)for(let v of ri){if(v.near>320)continue;let m=r.cam,g=m.position.y<0,_=null,w=1e9;for(let A of v.m){if(!A.g.visible||A.kid)continue;let b=A.top.distanceTo(m.position);b<w&&A.top.y>-1!==g&&(ps.copy(A.top).project(m),ps.z<1&&Math.abs(ps.x)<.93&&ps.y<.9&&ps.y>-.9&&(_=A,w=b))}if(!_||w>75+_.len*3.2)continue;let M=0;for(let A=1;A<7;A++){let b=A/7,x=m.position.y+(_.top.y-m.position.y)*b;nn(m.position.x+(_.top.x-m.position.x)*b,m.position.z+(_.top.z-m.position.z)*b)>x&&(M=1)}M||a.push([w,v,_])}a.sort((v,m)=>v[0]-m[0]);let l=new Set,c=a.filter(v=>!l.has(v[1].name)&&l.add(v[1].name)).slice(0,4),h=YS[o];for(let v of h)v.hit=null;for(let v of c){let m=h.find(g=>g.P===v[1]);m&&(m.hit=v)}for(let v of c)if(!h.some(m=>m.hit===v)){let m=h.find(g=>!g.hit&&g.a<.05);if(m){m.hit=v,m.P=v[1],m.D=v[2];let g=Hn[v[1].name];m.e.dataset.at=g.at,m.e.firstChild.innerHTML=`<svg viewBox="0 0 24 24">${XS[g.food]}</svg>`,m.e.lastChild.textContent=v[1].name}}let u=i.indexOf(r),f=s?innerWidth/2:innerWidth,d=s?u*f:0,p=Math.min(innerWidth/100,innerHeight*.0178);for(let v of h){if(v.a+=((v.hit?1:0)-v.a)*Math.min(1,e*(v.hit?6:9)),v.a<.03){v.shown&&(v.e.style.opacity=0,v.shown=0);continue}if(v.hit&&(v.D=v.hit[2]),ps.copy(v.D.top).project(r.cam),ps.z>1){v.a=0;continue}let m=v.D.top.distanceTo(r.cam.position),g=Math.max(.55,Math.min(1.15,34/m+.38)),_=(v.P.name.length*2.7+6)*p*g/2,w=d+Math.max(_,Math.min(f-_,(ps.x*.5+.5)*f)),M=Math.max(7*p*g,(.5-ps.y*.5)*innerHeight);v.shown=1,v.e.style.opacity=v.a.toFixed(2),v.e.style.transform=`translate(${w.toFixed(1)}px,${M.toFixed(1)}px) translate(-50%,-100%) scale(${(g*(.7+v.a*.3)).toFixed(3)})`}})}var Ep={},N1={land:"#4f8f45",sea:"#1e88a8",sky:"#5a78c8"};function Rp(n){if(Ep[n])return Ep[n];let t=Hn[n],e=Ep[n]=document.createElement("canvas"),i=e.width=640,s=zg(n),r=s&&t.m*(s.y1-Math.min(0,s.y0))/(s.z1-s.z0)>t.m*.5,o=e.height=r?400:250,a=e.getContext("2d"),l=o-16,c=s?s.z1-s.z0:1,h=s?(s.y1-Math.min(0,s.y0))/c*t.m:t.m*.34,u=Math.min((i-70)/(t.m+1.2),(o-34)/Math.max(1.05,h)),f=1*u,d=(i-(t.m+1.2)*u)/2+1.2*u;if(a.fillStyle=N1[t.at],s){let p=t.m/c*u,v=Math.min(0,s.y0);a.beginPath();for(let m=0;m<s.T.length;m+=6){let g=[0,2,4].map(_=>[d+(s.T[m+_]-s.z0)*p,l-(s.T[m+_+1]-v)*p]);(g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[2][0]-g[0][0])*(g[1][1]-g[0][1])<0&&g.reverse(),a.moveTo(...g[0]),a.lineTo(...g[1]),a.lineTo(...g[2]),a.closePath()}a.fill("nonzero"),a.lineWidth=1.6,a.lineJoin="round",a.strokeStyle=N1[t.at],a.stroke()}else{let p=t.m*u,v=d+p/2,m=l-p*.17;a.beginPath(),a.moveTo(v,m-p*.035);for(let g of[1,-1])a.moveTo(v,m-p*.03),a.quadraticCurveTo(v+g*p*.13,m-p*.12,v+g*p*.2,m-p*.1),a.quadraticCurveTo(v+g*p*.36,m-p*.12,v+g*p*.5,m+p*.02),a.quadraticCurveTo(v+g*p*.3,m-p*.02,v+g*p*.2,m+p*.06),a.quadraticCurveTo(v+g*p*.1,m+p*.02,v,m+p*.1),a.closePath();a.fill(),a.beginPath(),a.ellipse(v,m+p*.01,p*.035,p*.09,0,0,7),a.fill(),a.beginPath(),a.moveTo(v-p*.022,m-p*.07),a.lineTo(v,m-p*.17),a.lineTo(v+p*.022,m-p*.07),a.fill()}{let p=f,v=d-.75*u,m=(g,..._)=>{a.lineWidth=p*g,a.beginPath(),_.forEach(([w,M],A)=>A?a.lineTo(v+w*p,l-M*p):a.moveTo(v+w*p,l-M*p)),a.stroke()};a.fillStyle=a.strokeStyle="#ff8a3d",a.lineCap=a.lineJoin="round",a.beginPath(),a.arc(v,l-p*.8,p*.185,0,7),a.fill(),m(.14,[-.055,.55],[.055,.55],[.085,.34],[-.085,.34],[-.055,.55]),m(.105,[-.075,.32],[-.085,.055]),m(.105,[.075,.32],[.085,.055]),m(.08,[-.09,.56],[-.21,.4]),m(.08,[.09,.56],[.25,.69])}return e}var ZS="pjagaulfivafamhhiveg.supabase.co",JS="sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI",$S={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function U1(n,t,e){let i="realtime:dino-ride-"+n,s,r=0,o=!1,a,l=500,c=!1,h=(f,d,p=i)=>{s&&s.readyState===1&&s.send(JSON.stringify({topic:p,event:f,payload:d,ref:String(++r),join_ref:"1"}))};function u(){s=new WebSocket(`wss://${ZS}/realtime/v1/websocket?apikey=${JS}&vsn=1.0.0`);let f=s;s.onopen=()=>{h("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}}),clearInterval(a),a=setInterval(()=>h("heartbeat",{},"phoenix"),2e4)},s.onmessage=d=>{let p;try{p=JSON.parse(d.data)}catch{return}p.topic===i&&(p.event==="phx_reply"&&!o&&p.payload&&p.payload.status==="ok"?(o=!0,l=500,e(!0)):p.event==="broadcast"&&p.payload&&p.payload.payload?t(p.payload.payload):(p.event==="phx_error"||p.event==="phx_close")&&f.close())},s.onclose=()=>{f===s&&(clearInterval(a),o&&(o=!1),e(!1),c||(setTimeout(u,l),l=Math.min(l*1.7,6e3)))}}return u(),{send(f){o&&h("broadcast",{type:"broadcast",event:"m",payload:f})},get ready(){return o},kick(){s&&s.readyState>1&&(l=300)},close(){c=!0,s&&s.close()}}}function F1(n,t,e){let i,s,r=[];return{async signal(o){if(window.RTCPeerConnection)try{if(o.k==="offer"){try{i&&i.close()}catch{}r=[],s=null;let a=i=new RTCPeerConnection($S);i.ondatachannel=l=>{s=l.channel,s.onmessage=c=>{try{e(JSON.parse(c.data))}catch{}}},i.onicecandidate=l=>l.candidate&&a===i&&t({k:"ice",to:n,c:l.candidate.toJSON()}),await i.setRemoteDescription({type:"offer",sdp:o.sdp}),await i.setLocalDescription(await i.createAnswer()),t({k:"answer",to:n,sdp:a.localDescription.sdp});for(let l of r)await i.addIceCandidate(l);r=[]}else o.k==="ice"&&(i&&i.remoteDescription?await i.addIceCandidate(o.c):r.push(o.c))}catch(a){console.warn("rtc",a)}},send(o){return s&&s.readyState==="open"?(s.send(JSON.stringify(o)),!0):!1},get open(){return!!s&&s.readyState==="open"},close(){try{i&&i.close()}catch{}i=s=null}}}var{lerp:pi,clamp:Gn,ss:bu,LOOK:Wo,ground:ms}=Oo,Le=n=>document.getElementById(n),gs=new URLSearchParams(location.search),KS=["#ff8a3d","#2fb6c9"],wu="drive",Tu="fly",yr=(n,t,e)=>new U(n,t,e),ce="title",W1=0,Np=!1,ie=[0,1].map(n=>({i:n,on:n===0,p:yr(0,60,210),vel:yr(0,0,0),yaw:0,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:0,idle:0,wp:0,sub:0,cloud:0,rig:new Oe,mount:null,cam:new Nn(68,16/9,.15,5e3)})),Cn=new Dh({antialias:!1,powerPreference:"high-performance"}),Mn=Math.min(devicePixelRatio||1,gs.has("lo")?1:Math.min(1.5,Math.sqrt(23e5/(innerWidth*innerHeight))));Cn.shadowMap.enabled=!0;Cn.shadowMap.type=or;Cn.shadowMap.autoUpdate=!1;Cn.toneMapping=ui;Le("stage").appendChild(Cn.domElement);var sn=new Yr;sn.fog=new Ma("#fff",500,2700);var vu=new za(16777215,8947848,.5),jn=new Ga(16777215,3),X1=new U(.42,.36,-.83).normalize(),jS=new U(.58,.74,-.34).normalize();jn.castShadow=!0;jn.shadow.mapSize.set(2048,2048);Object.assign(jn.shadow.camera,{near:1,far:1100});jn.shadow.bias=-5e-4;jn.shadow.radius=3;sn.add(vu,jn,jn.target);var vl=new Be({side:En,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{top:{value:new Rt},hor:{value:new Rt},sunC:{value:new Rt},star:{value:0},cov:{value:.5},white:{value:0},sd:{value:X1},uN:xn.uN,uTime:xn.uTime},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime,white;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(mix(c,vec3(.93,.96,1.),white),1.);}`}),jo=new he(new fn(800,48,24),vl);jo.renderOrder=-10;jo.frustumCulled=!1;sn.add(jo);var q1=(n,t)=>{let e=vl.uniforms;e.top.value.copy(n.top),e.hor.value.copy(n.hor),e.sunC.value.copy(n.sun),e.cov.value=n.cov,e.star.value=t},QS=new uo(Cn),_l=new Yr,tw=new he(jo.geometry,vl);_l.add(tw);{let n=new he(new As(790,40).rotateX(-Math.PI/2),new Hi);n.position.y=-12,_l.add(n),_l.userData.g=n}var ew=Wo.map(n=>(q1(n,0),_l.userData.g.material.color.copy(n.gnd).multiplyScalar(.55),QS.fromScene(_l,.02,1,1e3).texture)),O1=Array.from({length:22},()=>{let n=new Qs(new Si({map:kn.smoke,transparent:!0,depthWrite:!1,rotation:Math.random()*6}));return n.renderOrder=7,sn.add(n),n}),Ip=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t,e,i){xw(i)}},nw=new Qe(4,4,{type:dn,samples:gs.has("lo")?0:4}),Yo=new Oh(Cn,nw),Up=new _o(new ot(256,256),.3,.7,1),Fp=new vo({uniforms:{tDiffuse:{value:null},uTime:xn.uTime,ex:{value:1.75},two:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`});Fp.material.toneMapped=!1;Yo.addPass(new Ip);Yo.addPass(Up);Yo.addPass(Fp);var wl=700,_r=new rr,Op=[],Cp=0;{let n=new hi(1,1);_r.index=n.index,_r.attributes.position=n.attributes.position,_r.attributes.uv=n.attributes.uv}var _u=new Jn(new Float32Array(wl*4),4),Pp=new Jn(new Float32Array(wl*4),4);_r.setAttribute("iA",_u);_r.setAttribute("iC",Pp);_r.instanceCount=wl;var Bp=new he(_r,new Be({transparent:!0,depthWrite:!1,uniforms:{t:{value:kn.soft},s:{value:kn.smoke},uBend:xn.uBend,uCamZ:xn.uCamZ},vertexShader:"attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}"}));for(let n=0;n<wl;n++)Op.push({t:0});Bp.frustumCulled=!1;Bp.renderOrder=5;sn.add(Bp);var xu=new Rt;function Pi(n,t,e,i,s,r=5,o=5,a=1,l=null,c={}){for(let h=0;h<i;h++){let u=Op[Cp];xu.set(s[h%s.length]).multiplyScalar(c.glow||1),Object.assign(u,{T:(.5+Math.random()*.6)*(c.life||1),x:n+(Math.random()-.5),y:t,z:e,vx:(Math.random()-.5)*r*2,vy:Math.random()*o+(c.dust?.3:1),vz:(Math.random()-.5)*r*2,k:a*(.13+Math.random()*.2)*(c.dust?7:1),g:c.rise?-3:c.dust?1:11,dust:c.dust,r:xu.r,gg:xu.g,b:xu.b,a:c.a||1}),l&&(u.vx+=l.x,u.vy+=l.y,u.vz+=l.z),u.t=u.T,Cp=(Cp+1)%wl}}function iw(n){Op.forEach((t,e)=>{if(t.t>0){t.t-=n,t.vy-=t.g*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n;let i=Math.max(0,t.t/t.T),s=t.k*(t.dust?1.7-i:Math.min(1,i*2.5));_u.setXYZW(e,t.x,t.y,t.z,s),Pp.setXYZW(e,t.r,t.gg,t.b,t.dust?1+i*.55*t.a:t.a*Math.min(1,i*3))}else _u.setW(e,0)}),_u.needsUpdate=Pp.needsUpdate=!0}function Mr(){Cn.setPixelRatio(Mn),Cn.setSize(innerWidth,innerHeight),Yo.setPixelRatio(Mn),Yo.setSize(innerWidth,innerHeight),Up.setSize(innerWidth*Mn*.5,innerHeight*Mn*.5)}addEventListener("resize",()=>{Mn=Math.min(Mn,Math.sqrt(23e5/(innerWidth*innerHeight))),Mr()});Mr();var Zo=gs.get("code")||sessionStorage.dinoCode;/^[A-Z2-9]{5}$/.test(Zo||"")||(Zo=Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[n%31]).join(""));sessionStorage.dinoCode=Zo;var Gs=new Map,Li=null;function Y1(){Li||(Li=U1(Zo,yu,n=>{Le("net").textContent=n?"":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",n&&Li.send({k:"tv"})}))}var kp=new URL("handle.html",location.href);kp.search="";kp.hash=Zo;{let n=yg(0,"M");n.addData(kp.href),n.make();let t=n.getModuleCount(),e="";for(let i=0;i<t;i++)for(let s=0;s<t;s++)n.isDark(i,s)&&(e+=`M${s} ${i}h1v1h-1z`);Le("qr").innerHTML=`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#1d2a22" d="${e}"/></svg>`}function yu(n,t){if(!n||typeof n.id!="string"||n.id.length>16)return;let e=Gs.get(n.id);if(n.k==="hello"){if(!e){let i=[...Gs.values()].filter(r=>$i()-r.seen<6e3).map(r=>r.slot),s=[0,1].find(r=>!i.includes(r));if(s===void 0){Li.send({k:"full",to:n.id});return}for(let[r,o]of Gs)o.slot===s&&(o.rtc.close(),Gs.delete(r));e={id:n.id,slot:s,seen:$i(),at:-1},e.rtc=F1(n.id,r=>Li.send(r),r=>yu({...r,id:e.id},!0)),Gs.set(n.id,e),Zn.join()}e.seen=$i(),Li.send({k:"welcome",to:n.id,slot:e.slot,phase:ce,mode:wu,kind:Tu}),Hp();return}if(!e){n.k==="s"&&$i()-(yu.t||0)>800&&(yu.t=$i(),Li.send({k:"who",to:n.id}));return}if(e.seen=$i(),n.k==="offer"||n.k==="ice"&&n.to==="tv")e.rtc.signal(n);else if(n.k==="s"){let i=+n.v,s=+n.n;if(Number.isFinite(i)&&(s>e.at||s<e.at-200)){e.at=s;let r=ie[e.slot];r.input=Gn(i,-1,1),r.lift=Gn(+n.u||0,-1,1),n.r&&(ie[e.slot].want=1);let o=n.h?1:0;o!==e.h&&((e.h!==void 0||o)&&bl(r,o,e),e.h=o)}}else n.k==="go"&&ce==="lobby"&&Vp()}var $i=()=>performance.now(),vs=()=>[...Gs.values()].filter(n=>$i()-n.seen<6e3),Z1=n=>{for(let t of vs())t.rtc.send(n);Li&&Li.send(n)};setInterval(()=>{if(!Li)return;let n=vs();for(let t of Gs.values())$i()-t.seen>6e3&&(ie[t.slot].input=ie[t.slot].lift=0);ce==="lobby"&&Hp(),n.length&&Li.send({k:"st",phase:ce,mode:wu,kind:Tu})},2500);var Eu=n=>{for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===n);document.body.dataset.phase=ce,document.activeElement&&document.activeElement.blur()};function sw(){let n=document.documentElement;!document.fullscreenElement&&n.requestFullscreen&&!gs.has("nofs")&&n.requestFullscreen().catch(()=>{})}var zp=n=>{Ge.on=n,Le("lobby").classList.toggle("study",n),J1(),rp(),sw(),Y1(),ce="lobby",Eu("lobby"),Hp()},J1=()=>document.querySelectorAll(".lv button").forEach(n=>n.classList.toggle("pick",Ge.level[+n.dataset.s]===+n.dataset.v));Le("bDrive").onclick=()=>zp(!1);Le("bStudy").onclick=()=>zp(!0);for(let n of document.querySelectorAll(".lv button"))n.onclick=()=>{Ge.level[+n.dataset.s]=+n.dataset.v,J1()};Le("bGo").onclick=()=>{rp(),Vp()};Le("bBack").onclick=()=>Au();function Hp(){let n=vs();[0,1].forEach(t=>{let e=n.find(i=>i.slot===t);Le("seat"+t).classList.toggle("in",!!e),Le("seat"+t).querySelector("b").textContent=e?"\uC900\uBE44\uB410\uC5B4\uC694":t?"\uB450 \uBC88\uC9F8 \uD578\uB4DC\uD3F0":"\uCCAB \uBC88\uC9F8 \uD578\uB4DC\uD3F0"}),Le("bGo").textContent=n.length?"\uCD9C\uBC1C!":"\uD0A4\uBCF4\uB4DC\uB85C \uD574 \uBCF4\uAE30",ce==="ride"&&n.some(t=>t.slot===1)&&!ie[1].on&&rw(ie[1])}function Gp(n,t,e,i,s){n.p.set(t,e,i),Object.assign(n,{yaw:s,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:24,idle:0,wp:0,sub:0}),bl(n,0)}function rw(n){let t=ie[1-n.i];Gp(n,t.p.x+Math.cos(t.yaw)*16,t.p.y+4,t.p.z-Math.sin(t.yaw)*16,t.yaw),n.on=!0,Le("hud").classList.toggle("two",ie[0].on&&ie[1].on),Ko=0}function Au(){bp(),ce="title",hu(!1),ie[1].on=!1,ie[0].on=!0,Gp(ie[0],20,62,330,0),ie[0].idle=99,Ko=0,Eu("title"),Z1({k:"st",phase:ce,mode:wu,kind:Tu})}function Vp(){let n=vs();ie[0].on=!n.length||n.some(e=>e.slot===0),ie[1].on=n.some(e=>e.slot===1);let t=ie[0].on&&ie[1].on;ie.forEach(e=>Gp(e,t?e.i?11:-11:0,48,300,0));for(let e of ri)e.said=-999;for(let e in Jo)delete Jo[e];Mp();for(let e in vr)delete vr[e];ce="count",W1=$i(),Lp=9,Eu("hud"),Le("hud").classList.toggle("two",t),Le("name").className="",Ko=0,hu(!0,0),Z1({k:"st",phase:"ride",mode:wu,kind:Tu})}var Jo={},xs=-9;function $1(n){let t=Hn[n.name],e=Jo[n.name]=(Jo[n.name]||0)+1;for(let i of ri)i.name===n.name&&(i.said=Vs);xs=6.5,n.name===Wp&&(Ii={P:n,t:4.6}),Le("nameT").textContent=n.name,Le("nameT").style.fontSize=n.name.length>8?"calc(var(--u)*2.6)":"",Le("name").dataset.at=t.at,Le("pic").replaceChildren(Rp(n.name)),Le("name").className="on",ai(`${n.name}! ${t.say[(e-1)%t.say.length]}`,2)}var Vs=0,Ii=null,Su=-99,Wp="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4";function ow(n){for(let t of ie)t.on&&(t.quake=Math.max(t.quake||0,n));for(let t of vs())t.rtc.send({k:"buzz"})}function $o(n,t){let e=1-st(60,380,n.near),i=n.m.find(s=>!s.kid);if(!(ce!=="ride"||e<.04||!i)){if(!t&&(Vs-Su<16||Ii||cp())){i.roar=1.4,Vo("rex",.3*e,.9);return}mr(e*(Ge.on?.45:1)*(ie.every(s=>!s.on||s.sub)?.5:1))&&(Su=Vs,setTimeout(()=>{i.roar=3.6,u1(n,210);for(let s of ie)s.on&&(s.quake=Math.max(s.quake||0,1-st(30,230,s.p.distanceTo(i.g.position))));if(n.near<170){for(let r of vs())r.rtc.send({k:"buzz"});let s=i.g.position;Pi(s.x,s.y+1,s.z,34,["#e8d9b4","#cdbb92"],16,5,6,null,{dust:1,a:.5,life:1.6})}},1050))}}function aw(n){if(ce!=="ride"){Ii=null;return}if(Ii&&(Ii.t-=n)<0&&(!cp()||Ii.t<-5)){let e=Ii.P;Ii=null,$o(e,1)}let t=Ge.on;for(let e of ri){if(e.near>150)continue;if(e.cry-=n,e.cry<0){e.cry=8+Math.random()*12;let o=e.m.find(a=>a.g.visible&&!a.kid);o&&xs<2&&(e.name===Wp?$o(e):(o.roar=Math.max(o.roar,1.1),yn.cry(e,o)))}if(t||xs>-2.5||Vs-e.said<75)continue;let i=e.who,s=Ml(i),r=0;for(let o of e.m){if(!o.g.visible||o.ds>72+o.len*1.8)continue;let a=o.g.position;(a.x-i.p.x)*s.x+(a.y-i.p.y)*s.y+(a.z-i.p.z)*s.z>o.ds*.62&&a.y>-2.5!=i.sub>0&&(r=1)}if(r){$1(e);break}}}var K1=n=>1-st(20,190,n.near);yn.king=n=>$o(n);yn.dare=(n,t)=>ce==="ride"&&!Ge.on&&(t||!Ii&&xs<3.5&&Jo[n.name]>0);yn.chase=(n,t,e)=>{e?ai(du[n.tag=1-(n.tag??1)],3):Vs-Su>6&&$o(n,1)};yn.safe=(n,t,e)=>{ce==="ride"&&!Ge.on&&t.on&&ai(pu[n.tag??0],2)};yn.cry=(n,t,e)=>{if(n.name===Wp&&e&&!t.kid)return $o(n,1);ce==="ride"&&Vo(Hn[n.name].cry,K1(n)*(e?1:.55)*(Ge.on?.4:1),Hn[n.name].pit*(t.kid?1.5:1))};yn.splash=(n,t,e)=>{if(Pi(n,.4,t,14,["#e8f6f7","#ffffff"],4,9,3),ce==="ride"){let i=1e9;for(let s of ie)s.on&&(i=Math.min(i,Math.hypot(n-s.p.x,t-s.p.z)));i<130&&Zn.splash(.35*(1-i/130))}};yn.thud=(n,t,e=1)=>{if(!(n.near>190)){if(ce==="ride"&&Zn.thud(K1(n)*.7*e),e>1)for(let i of ie)i.prey===n&&(i.quake=Math.max(i.quake||0,.3*(1-st(25,110,n.near))));Pi(t.g.position.x,t.g.position.y+4,t.g.position.z,8,["#e8d9b4"],3,3,3,null,{dust:1,a:.5})}};var Xp={};addEventListener("keydown",n=>{/^(Arrow|Space)/.test(n.code)&&ce!=="title"&&ce!=="lobby"&&n.preventDefault(),!n.repeat&&(Xp[n.code]=1,ce==="ride"&&(n.code==="Space"&&(ie[0].want=1),n.code==="KeyF"&&(ie[1].want=1),n.code==="Enter"&&bl(ie[0],!ie[0].stop),n.code==="KeyE"&&bl(ie[1],!ie[1].stop)),n.code==="Escape"&&ce!=="title"&&Au())});addEventListener("keyup",n=>Xp[n.code]=0);var Lp=9,Ko=0,yl=0,vr={},lw=yr(0,0,0),Ml=n=>lw.set(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch)),j1=n=>Math.atan2(Math.sin(n),Math.cos(n)),Xo=(n,t)=>{let e=ms(n,t);return e>-4?Math.max(0,e):e<-12?e:(e+4)*1.5};function cw(n){let t=$d;if(n.idle<90&&!n.auto){let o=1e9;t.forEach((a,l)=>{let c=Math.hypot(a[0]-n.p.x,(a[1]-n.p.y)*2,a[2]-n.p.z);c<o&&(o=c,n.wp=l)}),n.wp=(n.wp+1)%t.length}n.auto=1;let e=t[n.wp];Math.hypot(e[0]-n.p.x,e[2]-n.p.z)<48&&(n.wp=(n.wp+1)%t.length,e=t[n.wp]);let i=e[0]-n.p.x,s=e[2]-n.p.z,r=Math.hypot(i,s);return[Gn(-j1(Math.atan2(-i,-s)-n.yaw)*1.7,-1,1),Gn((e[1]-n.p.y)/Math.max(40,r)*2.4,-1,1)]}function bl(n,t,e){if(t=t?1:0,!(ce!=="ride"&&t)&&n.stop!==t){if(n.stop=t,n.idle=0,!e)for(let i of vs())i.slot===n.i&&(i.h=t,i.rtc.send({k:"hold",v:t}));t&&(Zn.puff(),n.ask=.7)}}function hw(n){if(Ge.on||Ii||xs>3)return;let t=Ml(n).clone(),e=null,i=1e9;for(let s of ri)if(!(s.near>190))for(let r of s.m){if(!r.g.visible)continue;let o=r.g.position,a=o.distanceTo(n.p),l=((o.x-n.p.x)*t.x+(o.z-n.p.z)*t.z)/Math.max(1,Math.hypot(o.x-n.p.x,o.z-n.p.z)*Math.hypot(t.x,t.z));a<90+r.len*1.5&&l>.8&&o.y>-2.5!=n.sub>0&&a*(1.6-l)<i&&(i=a*(1.6-l),e=s)}e&&$1(e)}function uw(n,t){let e=n.i?["KeyD","KeyA","KeyW","KeyS"]:["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"],i=b=>Xp[e[b]]?1:0,s=Gn(n.input+i(0)-i(1),-1,1),r=Gn(n.lift+i(2)-i(3),-1,1);Math.abs(s)+Math.abs(r)>.06&&ce!=="title"?(n.idle=0,n.auto=0):n.idle+=t,(ce==="title"||n.idle>15&&!n.stop)&&([s,r]=cw(n)),n.stop&&n.idle>180&&bl(n,0),n.ask>0&&(n.ask-=t)<=0&&n.stop&&hw(n),ce==="count"&&(s=r=0);let o=n.p,a=-Math.sin(n.yaw),l=-Math.cos(n.yaw),c=0,h=1,u=0,f=(b,x)=>{let y=Math.cos(b),T=Math.sin(b),S=a*y-l*T,C=l*y+a*T;return ms(o.x+S*x,o.z+C*x)},d=f(0,26),p=f(0,52),v=Math.max(d-o.y+5,(p-o.y+5)*.6);if(v>0){let b=Math.max(f(-.6,30),f(-.95,24)),x=Math.max(f(.6,30),f(.95,24)),y=Gn(v/14,0,1);Math.min(b,x)<o.y-3?c=(b<x?-1:1)*y*1.5:(u=y,c=(b<x?-1:1)*y*.7),h=1-y*.5}n.stop&&(c=u=0);let m=Math.hypot(o.x,o.z);if(m>1300){let b=j1(Math.atan2(o.x,o.z)-n.yaw);c+=Gn(-b*1.4,-1,1)*bu(1300,1370,m)*1.6}let g=n.auto||ce==="title"?1:0;n.steer=pi(n.steer,s,1-Math.exp(-t*(g?6:4))),n.climb=pi(n.climb,r,1-Math.exp(-t*4)),n.turn=pi(n.turn||0,n.steer*(g?.8:.52)+c,1-Math.exp(-t*5)),n.yaw-=n.turn*t;let _=n.climb*(g?n.climb>0?.62:.55:n.climb>0?.42:.38);u&&(_=Math.max(_,u*.8)),n.wood=pi(n.wood||0,dr(o.x+a*24,o.z+l*24),1-Math.exp(-t*2.2));let w=Math.max(Xo(o.x,o.z),Xo(o.x+a*22,o.z+l*22)-6)+8+n.wood;if(o.y<w&&n.wood>1&&(_=Math.max(_,Gn((w-o.y)/14,0,.5))),o.y<w+14&&_<0&&(_*=Gn((o.y-w)/14,0,1)),o.y>ks-30&&_>0&&(_*=Gn((ks-o.y)/30,0,1)),n.stop){let b=o.y+n.climb*11*t;(n.climb>0&&b<ks-2||n.climb<0&&b>w)&&(o.y=b),_=Gn(n.climb*.3,-.3,.3)-.04}n.pitch=pi(n.pitch,_,1-Math.exp(-t*2.6)),n.boost=Math.max(0,n.boost-t);let M=ce==="count"?10:(27-Math.sin(n.pitch)*9+(n.boost>0?17:0))*h*(n.sub?.74:1)*(Ge.on?.72:1)*(ce==="title"?.8:1);n.speed=pi(n.speed,n.stop?0:M,1-Math.exp(-t*(n.stop?3:1.8))),n.vel.copy(Ml(n)).multiplyScalar(n.speed),o.addScaledVector(n.vel,t);for(let b=0;b<4;b++){let x=Xo(o.x,o.z)+6;if(o.y>=x)break;let y=(ms(o.x+4,o.z)-ms(o.x-4,o.z))/8,T=(ms(o.x,o.z+4)-ms(o.x,o.z-4))/8,S=Math.hypot(y,T);if(S>1.1&&x-o.y>1.5)o.x-=y/S*.8,o.z-=T/S*.8;else{o.y=pi(o.y,x,1-Math.exp(-t*9)),x-o.y>5&&(o.y=x-5);break}}for(let b of Bs){let x=o.x-b.x,y=(o.y-b.y+b.r*.42)*1.5,T=o.z-b.z,S=Math.hypot(x,y,T),C=b.r*1.08;S<C&&o.addScaledVector(yr(x,y,T),(C-S)/S*Math.min(1,t*8))}{let b=o.y+4.15;Math.abs(b)<2.2&&Xo(o.x,o.z)<-9&&(o.y+=(Math.abs(n.pitch)>.06?Math.sign(n.pitch):n.sub?-1:1)*t*7)}o.y=Gn(o.y,Uo,ks);{let b=o.y<-4.15?1:0;b!==n.sub&&(n.sub=b,ce!=="title"&&Zn.splash(.8),Pi(o.x+a*8,.5,o.z+l*8,60,["#e8f6f7","#ffffff","#bfeef2"],9,14,5,n.vel.clone().multiplyScalar(.6)),b&&ce==="ride"&&n.idle<90&&!(Vs-(vr.sub??-999)<90)&&(Ge.on||ai(fu[vr.sub===void 0?0:1],2),vr.sub=Vs,xs=Math.min(xs,-3)))}if(n.sub&&Math.random()<t*14&&Pi(o.x+a*6+(Math.random()-.5)*9,o.y-1+Math.random()*4,o.z+l*6+(Math.random()-.5)*9,1,["#d8fbff"],.7,2,2.2,null,{rise:1,a:.75,life:2.6}),n.want&&(n.want=0,n.idle=0,n.roar<.25&&ce==="ride")){n.roar=1,n.boost=1.5,Zn.roar();let b=f1(o);b&&setTimeout(()=>{let x=b.m.find(y=>y.g.visible);x&&yn.cry(b,x,1)},750)}n.roar=Math.max(0,n.roar-t*1.3),n.quake=Math.max(0,(n.quake||0)-t*.4);let A=Zd(o);if(A>.12&&n.cloud<=.12&&ce==="ride"&&Zn.puff(),n.cloud=A,A>.1&&Math.random()<t*26){let b=Ml(n);Pi(o.x+b.x*30+(Math.random()-.5)*26,o.y+b.y*30+(Math.random()-.3)*16,o.z+b.z*30+(Math.random()-.5)*26,1,["#ffffff"],1,1,6,null,{dust:1,a:.8,life:1.5})}if(o.y<13&&o.y>-1&&ms(o.x,o.z)<0&&Math.random()<t*40&&Pi(o.x+(Math.random()-.5)*5,.4,o.z,3,["#e8f6f7","#ffffff"],3,6,1.6,n.vel.clone().multiplyScalar(.5)),ce==="ride"){let b=fs(o.x,o.z),x=n.sub?"sub":o.y>262?"top":A>.3?"cloud":b.dr<45&&o.y<88?"can":b.vol>.5?"vol":b.snow>.5?"snow":b.lag>.6?"lag":"";n.zone=x,x&&x!=="sub"&&!vr[x]&&n.idle<90&&(vr[x]=1,Ge.on||ai(uu[x],2))}}function Mu(n,t){if(xn.uTime.value=t%3600,xs-=n,Vs+=n,xs<=0&&Le("name").className&&(Le("name").className=""),ce==="count"){let s=3-Math.floor(($i()-W1)/900);s!==Lp&&(Lp=s,Le("count").textContent=s>0?s:s===0?"\uCD9C\uBC1C!":"",Le("count").classList.remove("pop"),Le("count").offsetWidth,Le("count").classList.add("pop"),s>=0&&(s?Zn.cue():(Zn.roar(),ie.forEach(r=>r.roar=1)))),s<0&&(ce="ride",Le("count").textContent="")}for(let s of ie)s.on&&uw(s,n);let e=ie.find(s=>s.on);if(ce==="ride"){let s={can:2,vol:3,top:1,cloud:1,sub:4}[e.zone]??0;s!==B1&&(B1=s,hu(!0,s)),S1(e.sub?.02:.03+e.speed*.0022+e.cloud*.05)}if(T1(ie.every(s=>!s.on||s.sub)),h1(n,t,ie),aw(n),ce==="ride"&&Sp(n,t,ie),O1.forEach((s,r)=>{let o=(r/O1.length+t*.012)%1,a=1-bu(0,.22,o);s.position.set(Xe[0]+o*o*230+Math.sin(r*2.4)*16*o,Dp+12+o*260,Xe[1]+Math.cos(r*1.7)*14),s.scale.setScalar(52+o*190),s.material.color.setRGB(.3+a*1.5,.27+a*.4,.28+a*.08),s.material.opacity=Math.min(1,o*9)*(1-o)*.8}),e&&Math.random()<n*20)for(let[s,r]of ou)Math.hypot(s-e.p.x,r-e.p.z)<320&&Pi(s+(Math.random()-.5)*16,1,r+(Math.random()-.5)*10,1,["#f2fafa"],5,5,7,null,{dust:1,a:.7,life:2});e&&Math.hypot(Xe[0]-e.p.x,Xe[1]-e.p.z)<480&&Math.random()<n*16&&Pi(Xe[0],Dp+6,Xe[1],3,["#ffb04a","#ff7a1f"],13,40,7,null,{glow:5,life:2.6}),iw(n),b1();let i=ie.filter(s=>s.on).map(s=>({x:s.p.x,y:s.p.y,z:s.p.z,fx:-Math.sin(s.yaw),fz:-Math.cos(s.yaw)}));for(let s of ie)s.on&&s.rear>0&&i.push({x:s.p.x,y:s.p.y,z:s.p.z,fx:Math.sin(s.yaw),fz:Math.cos(s.yaw)});{let s=Ko<=0;Ko=1,iu(i,s),su(i,s)}}var B1=0,Dp=150,xl={},fw=new Rt(.93,.96,1),dw=new Rt("#12469c");function pw(n){let t=fs(n.p.x,n.p.z),e=1-bu(190,270,n.p.y),i=[0,t.can*.55*e,t.lag*.6*e,t.vol*.6*e,t.flow*.5*e];i[0]=Math.max(0,1-i[1]-i[2]-i[3]-i[4]);for(let r in Wo[0])if(typeof Wo[0][r]=="number")xl[r]=Wo.reduce((o,a,l)=>o+a[r]*i[l],0);else{let o=xl[r]||=new Rt;o.setRGB(0,0,0),Wo.forEach((a,l)=>{o.r+=a[r].r*i[l],o.g+=a[r].g*i[l],o.b+=a[r].b*i[l]})}let s=bu(200,380,n.p.y);return xl.top.lerp(dw,s*.5),xl.cov=pi(.3,.12,s),xl}var k1={...Wo[2],top:new Rt(.16,.82,.92),hor:new Rt(.033,.431,.544),sun:new Rt(1,1.05,.9),si:2.6,gnd:new Rt(.34,.5,.42),env:.9,cov:0,fogC:new Rt(.035,.46,.58)},qo=new Oe;{let n=new hi(1,1).translate(0,-.5,0),t=new Be({transparent:!0,depthWrite:!1,blending:ar,side:ke,fog:!1,uniforms:{uTime:xn.uTime},vertexShader:"varying vec2 u;varying float s,d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);s=modelMatrix[3].x*.13+modelMatrix[3].z*.17;w.x-=position.y*-16.;vec4 m=viewMatrix*w;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying float s,d;uniform float uTime;void main(){float a=pow(max(0.,1.-abs(u.x*2.-1.)),1.7)*pow(clamp(u.y,0.,1.),1.3)*(.55+.45*sin(uTime*.7+s*9.))*smoothstep(3.,22.,d)*exp(-d*.011);if(!(a>0.))discard;gl_FragColor=vec4(vec3(.6,1.,.9)*a*.2,1.);}"});for(let e=0;e<26;e++){let i=new he(n,t);i.frustumCulled=!1,i.renderOrder=6,qo.add(i)}qo.visible=!1,sn.add(qo)}function mw(n){let e=Math.round(n.position.x/34),i=Math.round(n.position.z/34),s=0;for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++){let a=qo.children[s++],l=e+r,c=i+o,h=Math.sin(l*127.1+c*311.7)*43758.5,u=h-Math.floor(h);a.position.set(l*34+u*26,-.2,c*34+u*7%1*26),a.scale.set(5+u*9,48,1),a.rotation.y=Math.atan2(n.position.x-a.position.x,n.position.z-a.position.z)}qo.updateMatrixWorld(!0)}var Q1=0;function Sl(n,t){Q1=t;let e=ie.filter(i=>i.on).length>1;Fp.uniforms.two.value=e?1:0,Up.strength=.26,Yo.render(n),Ap(ie,ce==="ride"&&!Ge.on,n)}var z1=new Ze(0,0,0,"YXZ"),Ji=yr(0,0,0),Ci=new Nn(46,1.6,.5,1500);function gw(n,t,e,i,s,r){let o=n.prey,a=o&&o.m[0],l=Ml(n),c=a&&a.g.position,h=o&&o.hunt&&o.hunt.t>1.6&&(c.x-n.p.x)*l.x+(c.z-n.p.z)*l.z<8&&!n.sub&&n.cloud<.3;n.rear=h?1:0;let u=Le("rear"+n.i);if(u.className=h?"rear on":"rear",!h)return;let f=u.getBoundingClientRect(),d=s/innerWidth,p=f.width*.035,v=(f.left+p)*d,m=(f.width-2*p)*d,g=(f.height-2*p)*d,_=r-(f.bottom-p)*d;i.scissorTest=!0,i.viewport.set(v,_,m,g),i.scissor.copy(i.viewport),n.rig.visible=!1;let w=yr(c.x,c.y+a.len*.3,c.z),M=w.distanceTo(n.p),A=yr(n.p.x-w.x,0,n.p.z-w.z).normalize();Ci.position.copy(w).addScaledVector(A,Math.min(M,19+Math.max(0,M-24)*.1)),Ci.position.y=Math.max(ms(Ci.position.x,Ci.position.z)+5,w.y+1.5),Ci.aspect=m/g,Ci.fov=34,Ci.lookAt(w),Ci.updateProjectionMatrix(),Ci.updateMatrixWorld(),jo.position.copy(Ci.position),Cn.shadowMap.needsUpdate=!1,Cn.setRenderTarget(i),Cn.render(sn,Ci),n.rig.visible=!0}function xw(n){let t=Q1,e=ie.filter(o=>o.on),i=n.width,s=n.height,r=e.length>1;for(let o of ie){if(o.rig.visible=o.on,!o.on)continue;let a=Math.sin(t*3.2)*.22;o.rig.position.copy(o.p),o.rig.position.y+=a,o.rig.quaternion.setFromEuler(z1.set(o.pitch,o.yaw,-o.steer*.5-(o.turn||0)*.1)),o.mount.userData.anim(t,o.steer,o.roar,0),o.rig.updateMatrixWorld(!0)}e.forEach((o,a)=>{let l=o.cam,c=o.p.y<-4.15,h=c?k1:pw(o),u=o.cloud*o.cloud*(3-2*o.cloud);q1(h,0),vl.uniforms.white.value=u*.93,xn.uSkyT.value.copy(h.top),xn.uSkyH.value.copy(h.hor),xn.uSunC.value.copy(h.sun),qd(c),wp(o),qo.visible=c,c&&(vl.uniforms.white.value=0),vu.color.copy(h.hor),vu.groundColor.copy(h.gnd),vu.intensity=c?2.5:1.15,jn.color.copy(h.sun),jn.intensity=h.si,sn.environment=ew[0],sn.environmentIntensity=h.env,sn.fog.color.copy(h.hor).lerp(h.top,.12).lerp(fw,u),sn.fog.near=pi(500,2,u),sn.fog.far=pi(2700,75,Math.pow(u,.35)),c&&(sn.fog.color.copy(k1.fogC),sn.fog.near=-1,sn.fog.far=1),l.aspect=(r?i/2:i)/s,l.fov=l.aspect<1.1?80:68+(o.boost>0?5:0),l.updateProjectionMatrix(),l.position.set(0,4.15,.45).applyQuaternion(o.rig.quaternion).add(o.rig.position),l.quaternion.setFromEuler(z1.set(o.pitch*.92-.15+o.roar*.03+(o.quake||0)*.009*Math.sin(t*47+o.i),o.yaw-o.steer*.05,-o.steer*.3+(o.quake||0)*.007*Math.sin(t*39))),l.updateMatrixWorld(),c&&mw(l),jo.position.copy(l.position),xn.uSunV.value.copy(X1).transformDirection(l.matrixWorldInverse);let f=Xo(o.p.x,o.p.z),d=Math.round(Gn(48+(o.p.y-f)*1.05,55,240)/16)*16,p=d*2/2048*8,v=jn.shadow.camera;Ji.set(o.p.x-Math.sin(o.yaw)*d*.72,0,o.p.z-Math.cos(o.yaw)*d*.72),Ji.y=pi(Xo(Ji.x,Ji.z),o.p.y,.25),Ji.set(Math.round(Ji.x/p)*p,Math.round(Ji.y/p)*p,Math.round(Ji.z/p)*p),v.left=v.bottom=-d,v.right=v.top=d,v.updateProjectionMatrix(),jn.shadow.normalBias=d*.0016,jn.target.position.copy(Ji),jn.position.copy(Ji).addScaledVector(jS,520),jn.target.updateMatrixWorld(),(r||yl%6===0)&&Yd(l.position),Cn.shadowMap.needsUpdate=!0,n.scissorTest=r,n.viewport.set(r?a*i/2:0,0,r?i/2:i,s),n.scissor.copy(n.viewport),Cn.setRenderTarget(n),Cn.autoClear=!0,Cn.render(sn,l),gw(o,a,r,n,i,s)}),n.scissorTest=!1,n.viewport.set(0,0,i,s)}var H1=0,G1=1/60,Ee={n:0,sum:0,prev:0,from:Mn,miss:0,done:0},V1=()=>Math.max(.5,Math.sqrt(82e4/(innerWidth*innerHeight)));try{let n=+localStorage.dinoRatio;n>.4&&n<Mn&&(Mn=n,Mr())}catch{}function vw(n){if(n>.12){Ee.n=Ee.sum=0;return}if(Ee.n++,Ee.sum+=n,Ee.n<100)return;let t=Ee.sum/Ee.n;if(Ee.n=Ee.sum=0,Ee.done){t>Ee.ok*1.25&&++Ee.bad>2?(Ee.done=0,Ee.prev=0,Ee.miss=0):t<=Ee.ok*1.25&&(Ee.bad=0);return}let e=()=>{Ee.done=1,Ee.ok=Math.max(t,.0167),Ee.bad=0;try{localStorage.dinoRatio=Mn}catch{}};if(t<.0176){Ee.good=(Ee.good||0)+1,Ee.good>3&&e();return}if(Ee.good=0,Ee.prev||(Ee.from=Mn),Ee.prev&&t>Ee.prev*.97){if(++Ee.miss>=2){Mn=Ee.from,Mr(),e();return}}else Ee.miss=0;if(Ee.prev=t,Mn<=V1()){e();return}Mn=Math.max(V1(),Mn*.88),Mr()}function tx(n){requestAnimationFrame(tx);let t=(n-H1)/1e3;if(H1=n,gs.has("hold"))return;let e=G1=t>.2?Math.min(.05,t):Gn(pi(G1,Gn(t,.004,.05),.18),.004,.05);Mu(e,n/1e3),(!gs.has("skip")||yl%90===0)&&Sl(e,n/1e3),yl++,!document.hidden&&Np&&vw(t)}function _w(){let n=[],t=ie[0],e=s=>{let r=Mn;Mn=.3,Mr();try{s()}finally{Mn=r,Mr()}},i=(s,r,o,a=0,l=0)=>{t.p.set(s,r,o),t.yaw=a,t.pitch=l,t.sub=r<-4.15?1:0,t.cloud=0;let c=[{x:s,y:r,z:o,fx:-Math.sin(a),fz:-Math.cos(a)}];iu(c,!0),su(c,!0),Sl(.016,10)};for(let s of[0,1])for(let r=0;r<To.length;r+=5)n.push(()=>e(()=>{let o=To.slice(r,r+5).map(a=>cu.find(l=>l.name===a)).filter(Boolean);t.p.set(0,60,300),o.forEach((a,l)=>{a.g.position.set(l*9-18,50,270),a.g.visible=!0,a.g.userData.lod&&a.g.userData.lod(!!s)}),Sl(.016,10),o.forEach(a=>{a.g.visible=!1,a.g.userData.lod&&a.g.userData.lod(!1)})}));for(let[s,r,o,a]of[[0,48,300,0],[60,30,230,2],[-600,-14,460,.4],[0,-14,1190,1.4],[0,300,300,0],[Xe[0],160,Xe[1]+300,0],[-300,60,-300,1],[600,70,500,4]])n.push(()=>e(()=>i(s,r,o,a)));n.push(()=>e(()=>{Pi(0,50,280,9,["#fff"],1,1,1,null,{dust:1}),gu(t),i(0,48,300),gu(null),t.sub=0}));for(let s=0;s<To.length;s+=4)n.push(()=>To.slice(s,s+4).forEach(r=>Hn[r]&&Rp(r)));return n}var ex=async()=>{try{await navigator.wakeLock.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&ex());ex();(gs.has("debug")||gs.has("hold"))&&(window.G={get ready(){return Np},riders:ie,phones:Gs,dinos:cu,packs:ri,met:Jo,H:Tp,enter:zp,kingRoar:$o,get kingT(){return Su},get bow(){return Ii},get phase(){return ce},set phase(n){ce=n},get frames(){return yl},get ratio(){return Mn},code:Zo,start:Vp,title:Au,live:vs,connect:Y1,W:Oo,step(n,t=.033,e=!0){for(let i=0;i<n;i++)G.T=(G.T||10)+t,Mu(t,G.T);e&&(Ko=0,Mu(0,G.T),Sl(t,G.T))},stepReal(n){G.T=(G.T||10)+n,Mu(n,G.T)},drawReal(n){Sl(n,G.T),yl++},show:Eu,tagTick:n=>Ap(ie,!0,n),info:()=>Cn.info.render});document.fonts&&document.fonts.load("40px Jua","\uAC00").catch(()=>{});(async()=>{Bg();let n=[...Array.from({length:hl},(t,e)=>()=>zd(e)),...Array.from({length:nu},(t,e)=>()=>Hd(e)),...Bd,()=>l1(),()=>Vd(),()=>Wd(),()=>sn.add(Do,Xd()),()=>sn.add(Jd()),()=>{Dp=ms(...Xe)},...To.map(t=>()=>kg(t)),()=>c1(sn),()=>yp(sn,Pi,ow,t=>{let e=vs().find(i=>i.slot===t);e&&e.rtc.send({k:"buzz"})}),...ie.map(t=>()=>{t.mount=Hg("fly",KS[t.i]),t.rig.add(t.mount),sn.add(t.rig)}),..._w()];for(let t=0;t<n.length;t++){let e=performance.now();await n[t](),gs.has("prof")&&(window.PROF||=[]).push([String(n[t]).slice(6,30),Math.round(performance.now()-e)]),Le("load").firstElementChild.style.transform=`scaleX(${(t+1)/n.length})`,t%3===0&&await new Promise(i=>setTimeout(i))}Au(),Le("load").remove(),Np=!0,requestAnimationFrame(tx)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
