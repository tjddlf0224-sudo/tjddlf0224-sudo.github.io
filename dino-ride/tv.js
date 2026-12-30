(()=>{var sx=Object.defineProperty;var tm=(i,t)=>{for(var e in t)sx(i,e,{get:t[e],enumerable:!0})};var Vm=0,yf=1,Wm=2;var ar=1,Xm=2,oo=3,Ps=0,wn=1,ze=2,is=0,ao=1,lr=2,Mf=3,bf=4,qm=5;var cr=100,Ym=101,Zm=102,Jm=103,$m=104,Km=200,jm=201,Qm=202,t0=203,Sf=204,wf=205,e0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,l0=213,c0=214,rc=0,oc=1,ac=2,Hr=3,lc=4,cc=5,hc=6,uc=7,Tf=0,h0=1,u0=2,hi=0,Ef=1,Af=2,Rf=3,Cf=4,If=5,Pf=6,Lf=7,lf="attached",f0="detached",Df=300,ss=301,Ls=302,Ga=303,Va=304,Gr=1e3,Fi=1001,fc=1002,We=1003,Hc=1004;var Nf=1005;var on=1006,d0=1007;var Gi=1008;var Jn=1009,Uf=1010,Ff=1011,lo=1012,Gc=1013,Ti=1014,Un=1015,hn=1016,Vc=1017,Wc=1018,hr=1020,Of=35902,Bf=35899,kf=1021,zf=1022,ui=1023,Bi=1026,Vi=1027,co=1028,Xc=1029,Ds=1030,qc=1031;var Yc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Zc=35840,Jc=35841,$c=35842,Kc=35843,jc=36196,Qc=37492,th=37496,eh=37488,nh=37489,Za=37490,ih=37491,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,_h=36492,vh=36494,yh=36495,Mh=36283,bh=36284,Ja=36285,Sh=36286;var fa=2300,dc=2301,ic=2302,cf=2303,hf=2400,uf=2401,ff=2402;var p0=3200;var wh=0,m0=1,rs="",bn="srgb",da="srgb-linear",pa="linear",Re="srgb";var sc=7680;var g0=519,x0=512,_0=513,v0=514,Hf=515,y0=516,M0=517,Gf=518,Vf=519,Wf=35044;var Xf="300 es",ai=2e3,Vr=2001;function rx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ox={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ox.Float16Array=Float16Array);function ax(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=ma("canvas");return i.style.display="block",i}var em={},Wr=null;function ga(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function S0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=S0(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=S0(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oi(...i){let t=i.join(" ");t in em||(em[t]=!0,Zt(...i))}function w0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var T0={[rc]:rc,[ac]:hc,[lc]:lc,[Hr]:cc,[oc]:oc,[hc]:ac,[uc]:uc,[cc]:Hr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pu=Math.PI/180,pc=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function lx(i,t){return(i%t+t)%t}function Lu(i,t,e){return(1-e)*i+e*t}function Th(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function A0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kf=class Kf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kf.prototype.isVector2=!0;var rt=Kf,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,a=Math.sin(a*v)/w,l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+p*a,u=u*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jf=class jf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Du.copy(this).projectOnVector(t),this.sub(Du)}reflect(t){return this.sub(Du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jf.prototype.isVector3=!0;var U=jf,Du=new U,nm=new Je,Qf=class Qf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],w=s[4],M=s[7],A=s[2],b=s[5],x=s[8];return r[0]=o*_+a*v+l*A,r[3]=o*m+a*w+l*b,r[6]=o*g+a*M+l*x,r[1]=c*_+h*v+u*A,r[4]=c*m+h*w+u*b,r[7]=c*g+h*M+u*x,r[2]=f*_+d*v+p*A,r[5]=f*m+d*w+p*b,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nu.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nu.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qf.prototype.isMatrix3=!0;var ne=Qf,Nu=new ne,im=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sm=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:im,fromXYZ:sm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:im,fromXYZ:sm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var xe=cx();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=ma("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hx=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uu(s[o].image)):r.push(Uu(s[o]))}else r=Uu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var ux=0,Fu=new U,Vn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=on,o=Gi,a=ui,l=Jn,c=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=os(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fu).x}get height(){return this.source.getSize(Fu).y}get depth(){return this.source.getSize(Fu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Df;Vn.DEFAULT_ANISOTROPY=1;var td=class td{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(d+1)/2,A=(g+1)/2,b=(h+f)/4,x=(u+_)/4,y=(p+m)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=x/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;var Me=td,gc=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zc=class zc{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fx,t,dx)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ys.crossVectors(n,jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ys.crossVectors(n,jn)),ys.normalize(),Tl.crossVectors(jn,ys),s[0]=ys.x,s[4]=Tl.x,s[8]=jn.x,s[1]=ys.y,s[5]=Tl.y,s[9]=jn.y,s[2]=ys.z,s[6]=Tl.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],w=n[7],M=n[11],A=n[15],b=s[0],x=s[4],y=s[8],T=s[12],S=s[1],C=s[5],L=s[9],P=s[13],D=s[2],k=s[6],V=s[10],F=s[14],Y=s[3],H=s[7],j=s[11],ut=s[15];return r[0]=o*b+a*S+l*D+c*Y,r[4]=o*x+a*C+l*k+c*H,r[8]=o*y+a*L+l*V+c*j,r[12]=o*T+a*P+l*F+c*ut,r[1]=h*b+u*S+f*D+d*Y,r[5]=h*x+u*C+f*k+d*H,r[9]=h*y+u*L+f*V+d*j,r[13]=h*T+u*P+f*F+d*ut,r[2]=p*b+_*S+m*D+g*Y,r[6]=p*x+_*C+m*k+g*H,r[10]=p*y+_*L+m*V+g*j,r[14]=p*T+_*P+m*F+g*ut,r[3]=v*b+w*S+M*D+A*Y,r[7]=v*x+w*C+M*k+A*H,r[11]=v*y+w*L+M*V+A*j,r[15]=v*T+w*P+M*F+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*f,w=a*d-c*u,M=a*f-l*u,A=o*d-c*h,b=o*f-l*h,x=o*u-a*h;return e*(_*v-m*w+g*M)-n*(p*v-m*A+g*b)+s*(p*w-_*A+g*x)-r*(p*M-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-n*o,w=e*l-s*o,M=e*c-r*o,A=n*l-s*a,b=n*c-r*a,x=s*c-r*l,y=h*_-u*p,T=h*m-f*p,S=h*g-d*p,C=u*m-f*_,L=u*g-d*_,P=f*g-d*m,D=v*P-w*L+M*C+A*S-b*T+x*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(a*P-l*L+c*C)*k,t[1]=(s*L-n*P-r*C)*k,t[2]=(_*x-m*b+g*A)*k,t[3]=(f*b-u*x-d*A)*k,t[4]=(l*S-o*P-c*T)*k,t[5]=(e*P-s*S+r*T)*k,t[6]=(m*M-p*x-g*w)*k,t[7]=(h*x-f*M+d*w)*k,t[8]=(o*L-a*S+c*y)*k,t[9]=(n*S-e*L-r*y)*k,t[10]=(p*b-_*M+g*v)*k,t[11]=(u*M-h*b-d*v)*k,t[12]=(a*T-o*C-l*y)*k,t[13]=(e*C-n*T+s*y)*k,t[14]=(_*w-p*A-m*v)*k,t[15]=(h*A-u*w+f*v)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,v=l*c,w=l*h,M=l*u,A=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+M)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+w)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,h=1/a,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zc.prototype.isMatrix4=!0;var te=zc,Sr=new U,xi=new te,fx=new U(0,0,0),dx=new U(1,1,1),ys=new U,Tl=new U,jn=new U,rm=new te,om=new Je,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return om.setFromEuler(this),this.setFromQuaternion(om,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},px=0,am=new U,wr=new Je,Ji=new te,El=new U,jo=new U,mx=new U,gx=new Je,lm=new U(1,0,0),cm=new U(0,1,0),hm=new U(0,0,1),um={type:"added"},xx={type:"removed"},Tr={type:"childadded",child:null},Ou={type:"childremoved",child:null},Bu=!0,ku=!0,Nn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Xe,n=new Je,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ne}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Bu,this.matrixWorldAutoUpdate=ku,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(lm,t)}rotateY(t){return this.rotateOnAxis(cm,t)}rotateZ(t){return this.rotateOnAxis(hm,t)}translateOnAxis(t,e){return am.copy(t).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lm,t)}translateY(t){return this.translateOnAxis(cm,t)}translateZ(t){return this.translateOnAxis(hm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?El.copy(t):El.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(jo,El,this.up):Ji.lookAt(El,jo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ji),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(um),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xx),Ou.child=t,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(um),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,mx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,gx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ku=t}};Nn.DEFAULT_UP=new U(0,1,0);var Ue=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function zu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=lx(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zu(o,r,t+1/3),this.g=zu(o,r,t),this.b=zu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=R0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return xe.workingToColorSpace(Ln.copy(this),t),Math.round(pe(Ln.r*255,0,255))*65536+Math.round(pe(Ln.g*255,0,255))*256+Math.round(pe(Ln.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=bn){xe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Zs),_i.s===0&&(_i.h=Zs.h),Zs.s===0&&(Zs.h=_i.h);let n=Lu(_i.h,Zs.h,e),s=Lu(_i.s,Zs.s,e),r=Lu(_i.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Et;Et.NAMES=R0;var va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new U,$i=new U,Hu=new U,Ki=new U,Er=new U,Ar=new U,fm=new U,Gu=new U,Vu=new U,Wu=new U,Xu=new Me,qu=new Me,Yu=new Me,Zr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),$i.subVectors(n,e),Hu.subVectors(t,e);let o=vi.dot(vi),a=vi.dot($i),l=vi.dot(Hu),c=$i.dot($i),h=$i.dot(Hu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xu.setScalar(0),qu.setScalar(0),Yu.setScalar(0),Xu.fromBufferAttribute(t,e),qu.fromBufferAttribute(t,n),Yu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),$i.subVectors(t,e),vi.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),vi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,n),Ar.subVectors(r,n),Gu.subVectors(t,n);let l=Er.dot(Gu),c=Ar.dot(Gu);if(l<=0&&c<=0)return e.copy(n);Vu.subVectors(t,s);let h=Er.dot(Vu),u=Ar.dot(Vu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Er,o);Wu.subVectors(t,r);let d=Er.dot(Wu),p=Ar.dot(Wu);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ar,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return fm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(fm,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(t.matrixWorld),this.union(Al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qo),Rl.subVectors(this.max,Qo),Rr.subVectors(t.a,Qo),Cr.subVectors(t.b,Qo),Ir.subVectors(t.c,Qo),!Zu(vx,Rr,Cr,Ir,Rl)))return!1;Ms.subVectors(Cr,Rr),bs.subVectors(Ir,Cr),Js.subVectors(Rr,Ir);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Js.z,Js.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Js.z,0,-Js.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Js.y,Js.x,0];return Zu(e,Rr,Cr,Ir,Rl)?(Cl.crossVectors(Ms,bs),e=[Cl.x,Cl.y,Cl.z],Zu(e,Rr,Cr,Ir,Rl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],yi=new U,Al=new bi,Rr=new U,Cr=new U,Ir=new U,Ms=new U,bs=new U,Js=new U,Qo=new U,Rl=new U,Cl=new U,$s=new U,vx=[1,0,0,0,1,0,0,0,1];function Zu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rn=new U,Il=new rt,yx=0,Le=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Il.fromBufferAttribute(this,e),Il.applyMatrix3(t),this.setXY(e,Il.x,Il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):E0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A0(t,this.array)}};var ws=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mx=new bi,ta=new U,Ju=new U,zi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(Ju)),this.expandByPoint(ta.copy(t.center).sub(Ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bx=0,oi=new te,$u=new Nn,Pr=new U,Qn=new bi,ea=new bi,Ni=new U,Pl=new U,Ll=new U,be=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rx(t)?Jr:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return $u.lookAt(t),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,Qn.min),Ll.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Pl.addVectors(Qn.min,ea.min),Ll.addVectors(Qn.max,ea.max),Qn.expandByPoint(Pl),Qn.expandByPoint(Ll)):(Qn.expandByPoint(ea.min),Qn.expandByPoint(ea.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ni));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ni.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(t,c),Ni.add(Pr)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new U,l[T]=new U;let h=new U,u=new U,f=new U,d=new rt,p=new rt,_=new rt,m=new U,g=new U;function v(T,S,C){c[T]=c[S]=c[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),a[T].add(m),a[S].add(m),a[C].add(m),l[T].add(g),l[S].add(g),l[C].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,S=w.length;T<S;++T){let C=w[T],L=C.start,P=C.count;for(let D=L,k=Math.min(t.count,L+P);D<k;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new U,A=new U,b=new U,x=new U;function y(T){b.fromBufferAttribute(s,T),x.copy(b);let S=a[T];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,S);let L=A.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,L)}for(let T=0,S=n.count;T<S;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Le(f,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=dm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new U,$r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Eh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):E0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):A0(t,this.data.array)}},Ku=new U,Sx=new U,wx=new ne,Mi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ku.subVectors(n,e).cross(Sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ku),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wx.getNormalMatrix(t),s=this.coplanarPoint(Ku).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tx=0,es=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=os(),this.name="",this.type="Material",this.blending=ao,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=wf,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lr,na=new U,Dr=new U,Nr=new U,Ur=new rt,ia=new rt,C0=new te,Dl=new U,sa=new U,Nl=new U,pm=new rt,ju=new rt,mm=new rt,tr=class extends Nn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ya(e,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new $r(n,3,0,!1)),Lr.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Lr,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),C0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ul(Dl.set(-.5,-.5,0),Nr,o,Dr,s,r),Ul(sa.set(.5,-.5,0),Nr,o,Dr,s,r),Ul(Nl.set(.5,.5,0),Nr,o,Dr,s,r),pm.set(0,0),ju.set(1,0),mm.set(1,1);let a=t.ray.intersectTriangle(Dl,sa,Nl,!1,na);if(a===null&&(Ul(sa.set(-.5,.5,0),Nr,o,Dr,s,r),ju.set(0,1),a=t.ray.intersectTriangle(Dl,Nl,sa,!1,na),a===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:Zr.getInterpolation(na,Dl,sa,Nl,pm,ju,mm,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ul(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*Ur.x-s*Ur.y,ia.y=s*Ur.x+r*Ur.y):ia.copy(Ur),i.copy(t),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(C0)}var Qi=new U,Qu=new U,Fl=new U,Ol=new U,Ma=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qu.copy(t).add(e).multiplyScalar(.5),Fl.copy(e).sub(t).normalize(),Ol.copy(this.origin).sub(Qu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fl),a=Ol.dot(this.direction),l=-Ol.dot(Fl),c=Ol.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qu).addScaledVector(Fl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,w=n.z-o.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),x,y,T,S,C,L,P,D,k,V,F,Y;if(M>=A&&M>=b?(T=l,L=u,k=p,Y=g,l>=0?(x=c,y=h,S=f,C=d,P=_,D=m,V=v,F=w):(x=h,y=c,S=d,C=f,P=m,D=_,V=w,F=v)):A>=b?(T=c,L=f,k=_,Y=v,c>=0?(x=h,y=l,S=d,C=u,P=m,D=p,V=w,F=g):(x=l,y=h,S=u,C=d,P=p,D=m,V=g,F=w)):(T=h,L=d,k=m,Y=w,h>=0?(x=l,y=c,S=u,C=f,P=p,D=_,V=g,F=v):(x=c,y=l,S=f,C=u,P=_,D=p,V=v,F=g)),T===0)return null;let H=x/T,j=y/T,ut=1/T,Z=S-H*L,st=C-j*L,z=P-H*k,et=D-j*k,gt=V-H*Y,Dt=F-j*Y,ft=gt*et-Dt*z,Nt=Z*Dt-st*gt,Ut=z*st-et*Z;if(s){if(ft<0||Nt<0||Ut<0)return null}else if((ft<0||Nt<0||Ut<0)&&(ft>0||Nt>0||Ut>0))return null;let Pt=ft+Nt+Ut;if(Pt===0)return null;let Xt=ut*(ft*L+Nt*k+Ut*Y);return(Pt>0?Xt<0:Xt>0)?null:this.at(Xt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gm=new te,Ks=new Ma,Bl=new zi,xm=new U,kl=new U,zl=new U,Hl=new U,_m=new U,vm=new U,ym=new U,Gl=new rt,Vl=new rt,Wl=new rt,tf=new Me,Xl=new Me,Mm=new U,ql=new U,he=class extends Nn{constructor(t=new be,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Xl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(tf.fromBufferAttribute(o[c],e),a?Xl.addScaledVector(tf,u):Xl.addScaledVector(tf.sub(n),u))}n.add(Xl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(Bl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Bl,xm)===null||Ks.origin.distanceToSquared(xm)>(t.far-t.near)**2))&&(gm.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(gm),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let b=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);s=Yl(this,g,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=Yl(this,o,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,A=w;M<A;M+=3){let b=M,x=M+1,y=M+2;s=Yl(this,g,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,w=m+1,M=m+2;s=Yl(this,o,t,n,c,h,u,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ex(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ps,a),l===null)return null;ql.copy(a),ql.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ql);return c<e.near||c>e.far?null:{distance:c,point:ql.clone(),object:i}}function Yl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,kl),i.getVertexAttribute("position",l,zl),i.getVertexAttribute("position",c,Hl);let h=Ex(i,t,e,n,kl,zl,Hl,Mm);if(h){let u=new U;Zr.getBarycoord(Mm,kl,zl,Hl,u),s&&(i.getVertexAttribute("uv",a,Gl),i.getVertexAttribute("uv",l,Vl),i.getVertexAttribute("uv",c,Wl),h.uv=new rt().addScaledVector(Gl,u.x).addScaledVector(Vl,u.y).addScaledVector(Wl,u.z)),r&&(i.getVertexAttribute("uv1",a,Gl),i.getVertexAttribute("uv1",l,Vl),i.getVertexAttribute("uv1",c,Wl),h.uv1=new rt().addScaledVector(Gl,u.x).addScaledVector(Vl,u.y).addScaledVector(Wl,u.z)),o&&(i.getVertexAttribute("normal",a,_m),i.getVertexAttribute("normal",l,vm),i.getVertexAttribute("normal",c,ym),h.normal=new U().addScaledVector(_m,u.x).addScaledVector(vm,u.y).addScaledVector(ym,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Zr.getNormal(kl,zl,Hl,f.normal),h.face=f,h.barycoord=u}return h}var ra=new Me,bm=new Me,Sm=new Me,wm=new Me,oa=new Me,Zl=new U,ef=new zi,Tm=new te,nf=new Ma,er=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lf,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zl),this.boundingBox.expandByPoint(Zl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zl),this.boundingSphere.expandByPoint(Zl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(s),t.ray.intersectsSphere(ef)!==!1&&(Tm.copy(s).invert(),nf.copy(t.ray).applyMatrix4(Tm),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,nf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===f0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;bm.fromBufferAttribute(s.attributes.skinIndex,t),Sm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ra.copy(e),e.set(0,0,0,0)):(ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Sm.getComponent(r);if(o!==0){let a=bm.getComponent(r);wm.copy(ra).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(wm,o)}}return e.isVector4&&(e.w=ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Em=new te,Ax=new te,ba=class i{constructor(t=[],e=[]){this.uuid=os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ax;Em.multiplyMatrices(a,e[r]),Em.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wi(e,t,t,ui,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Zt("Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Zn=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fr=new te,Am=new te,Jl=[],Rm=new bi,Rx=new te,aa=new he,la=new zi,Ts=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),Rm.copy(t.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Rm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fr),la.copy(t.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Am.multiplyMatrices(n,Fr),aa.matrixWorld=Am,aa.raycast(t,Jl);for(let o=0,a=Jl.length;o<a;o++){let l=Jl[o];l.instanceId=r,l.object=this,e.push(l)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(s*this.count),s,this.count,co,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new zi,Cx=new rt(.5,.5),$l=new U,Es=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-p,A-v).normalize(),s[1].setComponents(c+o,d+h,g+p,A+v).normalize(),s[2].setComponents(c+a,d+u,g+_,A+w).normalize(),s[3].setComponents(c-a,d-u,g-_,A-w).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-M).normalize(),e===ai)s[5].setComponents(c+l,d+f,g+m,A+M).normalize();else if(e===Vr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=Cx.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($l.x=s.normal.x>0?t.max.x:t.min.x,$l.y=s.normal.y>0?t.max.y:t.min.y,$l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cm=new te,_c=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Cm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sa=class extends Vn{constructor(t=[],e=ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends Vn{constructor(t,e,n=Ti,s,r,o,a=We,l=We,c,h=Bi,u=1){if(h!==Bi&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends ns{constructor(t,e=Ti,n=ss,s,r,o=We,a=We,l,c=Bi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(_,m,g,v,w,M,A,b,x,y,T){let S=M/x,C=A/y,L=M/2,P=A/2,D=b/2,k=x+1,V=y+1,F=0,Y=0,H=new U;for(let j=0;j<V;j++){let ut=j*C-P;for(let Z=0;Z<k;Z++){let st=Z*S-L;H[_]=st*v,H[m]=ut*w,H[g]=D,c.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(Z/x),u.push(1-j/y),F+=1}}for(let j=0;j<y;j++)for(let ut=0;ut<x;ut++){let Z=f+ut+k*j,st=f+ut+k*(j+1),z=f+(ut+1)+k*(j+1),et=f+(ut+1)+k*j;l.push(Z,st,et),l.push(st,z,et),Y+=6}a.addGroup(d,Y,T),d+=Y,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){let M=new U,A=new U,b=0,x=(e-t)/n;for(let y=0;y<=r;y++){let T=[],S=y/r,C=S*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,D=P*l+a,k=Math.sin(D),V=Math.cos(D);A.x=C*k,A.y=-S*n+m,A.z=C*V,u.push(A.x,A.y,A.z),M.set(k,x,V).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-S),T.push(p++)}_.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let S=_[T][y],C=_[T+1][y],L=_[T+1][y+1],P=_[T][y+1];(t>0||T!==0)&&(h.push(S,C,P),b+=3),(e>0||T!==r-1)&&(h.push(C,L,P),b+=3)}c.addGroup(g,b,0),g+=b}function w(M){let A=p,b=new rt,x=new U,y=0,T=M===!0?t:e,S=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let D=L/s*l+a,k=Math.cos(D),V=Math.sin(D);x.x=T*V,x.y=m*S,x.z=T*k,u.push(x.x,x.y,x.z),f.push(0,S,0),b.x=k*.5+.5,b.y=V*.5*S+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let P=A+L,D=C+L;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vc=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new U,M=new U,A=new U;for(let b=0;b<e.length;b+=3)d(e[b+0],w),d(e[b+1],M),d(e[b+2],A),l(w,M,A,v)}function l(v,w,M,A){let b=A+1,x=[];for(let y=0;y<=b;y++){x[y]=[];let T=v.clone().lerp(M,y/b),S=w.clone().lerp(M,y/b),C=b-y;for(let L=0;L<=C;L++)L===0&&y===b?x[y][L]=T:x[y][L]=T.clone().lerp(S,L/C)}for(let y=0;y<b;y++)for(let T=0;T<2*(b-y)-1;T++){let S=Math.floor(T/2);T%2===0?(f(x[y][S+1]),f(x[y+1][S]),f(x[y][S])):(f(x[y][S+1]),f(x[y+1][S+1]),f(x[y+1][S]))}}function c(v){let w=new U;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new U;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,A=g(v)/Math.PI+.5;o.push(M,1-A)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],A=o[v+4],b=Math.max(w,M,A),x=Math.min(w,M,A);b>.9&&x<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let v=new U,w=new U,M=new U,A=new U,b=new rt,x=new rt,y=new rt;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),b.set(o[S+0],o[S+1]),x.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),A.copy(v).add(w).add(M).divideScalar(3);let C=m(A);_(b,S+0,v,C),_(x,S+2,w,C),_(y,S+4,M,C)}}function _(v,w,M,A){A<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yc=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Im=new U,Pm=new U,sf=new qf,rf=new qf,of=new qf,to=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pm.subVectors(s[0],s[1]).add(s[0]),c=Pm);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Im.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Im),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),sf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),rf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),of.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(sf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),rf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),of.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(sf.calc(l),rf.calc(l),of.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ix(i,t){let e=1-i;return e*e*t}function Px(i,t){return 2*(1-i)*i*t}function Lx(i,t){return i*i*t}function ha(i,t,e,n){return Ix(i,t)+Px(i,e)+Lx(i,n)}function Dx(i,t){let e=1-i;return e*e*e*t}function Nx(i,t){let e=1-i;return 3*e*e*i*t}function Ux(i,t){return 3*(1-i)*i*i*t}function Fx(i,t){return i*i*i*t}function ua(i,t,e,n,s){return Dx(i,t)+Nx(i,e)+Ux(i,n)+Fx(i,s)}var Aa=class extends ti{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(t,s.x,r.x,o.x,a.x),ua(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends ti{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(t,s.x,r.x,o.x,a.x),ua(t,s.y,r.y,o.y,a.y),ua(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends ti{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends ti{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ti{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends ti{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y),ha(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Lm(a,l.x,c.x,h.x,u.x),Lm(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},df=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:to,CubicBezierCurve:Aa,CubicBezierCurve3:Mc,EllipseCurve:Qr,LineCurve:Ra,LineCurve3:bc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Sc,SplineCurve:Ia}),wc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new df[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new df[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends wc{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ca(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},eo=class extends Pa{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}};function Ox(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=I0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function I0(i,t,e,n,s){let r;if(s===Qx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Dm(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Dm(o/n|0,i[o],i[o+1],r);return r&&no(r,r.next)&&(Na(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kx(i,n,s,r):Bx(i)){t.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zx(nr(i),t),La(i,t,e,n,s,r,2)):o===2&&Hx(i,t,e,n,s,r):La(nr(i),t,e,n,s,r,1);break}}}function Bx(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ca(s,a,r,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),g=pf(d,p,t,e,n),v=pf(_,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=v;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&ca(a,h,l,u,c,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ca(a,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==o&&ca(a,h,l,u,c,f,w.x,w.y)&&Ve(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ca(a,h,l,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!no(n,s)&&L0(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function Hx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$x(o,a)){let l=D0(o,a);o=nr(o,o.next),l=nr(l,l.next),La(o,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=I0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jx(c))}s.sort(Vx);for(let r=0;r<s.length;r++)e=Wx(s[r],e);return e}function Vx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wx(i,t){let e=Xx(i,t);if(!e)return t;let n=D0(e,i);return nr(n,n.next),nr(e,e.next)}function Xx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(no(i,e))return e;do{if(no(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&P0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qx(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Yx(i,t,e,n){let s=i;do s.z===0&&(s.z=pf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zx(s)}function Zx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function P0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ca(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&P0(i,t,e,n,s,r,o,a)}function $x(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kx(i,t)&&(Da(i,t)&&Da(t,i)&&jx(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||no(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function L0(i,t,e,n){let s=jl(Ve(i,t,e)),r=jl(Ve(i,t,n)),o=jl(Ve(e,n,i)),a=jl(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Kl(i,e,t)||r===0&&Kl(i,n,t)||o===0&&Kl(e,i,n)||a===0&&Kl(e,t,n))}function Kl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jl(i){return i>0?1:i<0?-1:0}function Kx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&L0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function jx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function D0(i,t){let e=mf(i.i,i.x,i.y),n=mf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dm(i,t,e,n){let s=mf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gf=class{static triangulate(t,e,n=2){return Ox(t,e,n)}},Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nm(t),Um(n,t);let o=t.length;e.forEach(Nm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Um(n,e[l]);let a=gf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Um(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ua=class i extends be{constructor(t=new eo([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:t_,w,M=!1,A,b,x,y;if(g){w=g.getSpacedPoints(h),M=!0,f=!1;let it=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,it),b=new U,x=new U,y=new U}f||(m=0,d=0,p=0,_=0);let T=a.extractPoints(c),S=T.shape,C=T.holes;!Qs.isClockWise(S)&&(S=S.reverse());for(let it=0,pt=C.length;it<pt;it++){let ct=C[it];Qs.isClockWise(ct)&&(C[it]=ct.reverse())}function P(it){let ct=10000000000000001e-36,Tt=it[0];for(let mt=1;mt<=it.length;mt++){let Kt=mt%it.length,Ot=it[Kt],re=Ot.x-Tt.x,Gt=Ot.y-Tt.y,ue=re*re+Gt*Gt,O=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Tt.x),Math.abs(Tt.y)),nn=ct*O*O;if(ue<=nn){it.splice(Kt,1),mt--;continue}Tt=Ot}}P(S),C.forEach(P);let D=C.length,k=S;for(let it=0;it<D;it++){let pt=C[it];S=S.concat(pt)}function V(it,pt,ct){return pt||$t("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(pt,ct)}let F=S.length;function Y(it,pt,ct){let Tt,mt,Kt,Ot=it.x-pt.x,re=it.y-pt.y,Gt=ct.x-it.x,ue=ct.y-it.y,O=Ot*Ot+re*re,nn=Ot*ue-re*Gt;if(Math.abs(nn)>Number.EPSILON){let fe=Math.sqrt(O),Ie=Math.sqrt(Gt*Gt+ue*ue),xt=pt.x-re/fe,Ye=pt.y+Ot/fe,Jt=ct.x-ue/Ie,ee=ct.y+Gt/Ie,I=((Jt-xt)*ue-(ee-Ye)*Gt)/(Ot*ue-re*Gt);Tt=xt+Ot*I-it.x,mt=Ye+re*I-it.y;let E=Tt*Tt+mt*mt;if(E<=2)return new rt(Tt,mt);Kt=Math.sqrt(E/2)}else{let fe=!1;Ot>Number.EPSILON?Gt>Number.EPSILON&&(fe=!0):Ot<-Number.EPSILON?Gt<-Number.EPSILON&&(fe=!0):Math.sign(re)===Math.sign(ue)&&(fe=!0),fe?(Tt=-re,mt=Ot,Kt=Math.sqrt(O)):(Tt=Ot,mt=re,Kt=Math.sqrt(O/2))}return new rt(Tt/Kt,mt/Kt)}let H=[];for(let it=0,pt=k.length,ct=pt-1,Tt=it+1;it<pt;it++,ct++,Tt++)ct===pt&&(ct=0),Tt===pt&&(Tt=0),H[it]=Y(k[it],k[ct],k[Tt]);let j=[],ut,Z=H.concat();for(let it=0,pt=D;it<pt;it++){let ct=C[it];ut=[];for(let Tt=0,mt=ct.length,Kt=mt-1,Ot=Tt+1;Tt<mt;Tt++,Kt++,Ot++)Kt===mt&&(Kt=0),Ot===mt&&(Ot=0),ut[Tt]=Y(ct[Tt],ct[Kt],ct[Ot]);j.push(ut),Z=Z.concat(ut)}let st;if(m===0)st=Qs.triangulateShape(k,C);else{let it=[],pt=[];for(let ct=0;ct<m;ct++){let Tt=ct/m,mt=d*Math.cos(Tt*Math.PI/2),Kt=p*Math.sin(Tt*Math.PI/2)+_;for(let Ot=0,re=k.length;Ot<re;Ot++){let Gt=V(k[Ot],H[Ot],Kt);Nt(Gt.x,Gt.y,-mt),Tt===0&&it.push(Gt)}for(let Ot=0,re=D;Ot<re;Ot++){let Gt=C[Ot];ut=j[Ot];let ue=[];for(let O=0,nn=Gt.length;O<nn;O++){let fe=V(Gt[O],ut[O],Kt);Nt(fe.x,fe.y,-mt),Tt===0&&ue.push(fe)}Tt===0&&pt.push(ue)}}st=Qs.triangulateShape(it,pt)}let z=st.length,et=p+_;for(let it=0;it<F;it++){let pt=f?V(S[it],Z[it],et):S[it];M?(x.copy(A.normals[0]).multiplyScalar(pt.x),b.copy(A.binormals[0]).multiplyScalar(pt.y),y.copy(w[0]).add(x).add(b),Nt(y.x,y.y,y.z)):Nt(pt.x,pt.y,0)}for(let it=1;it<=h;it++)for(let pt=0;pt<F;pt++){let ct=f?V(S[pt],Z[pt],et):S[pt];M?(x.copy(A.normals[it]).multiplyScalar(ct.x),b.copy(A.binormals[it]).multiplyScalar(ct.y),y.copy(w[it]).add(x).add(b),Nt(y.x,y.y,y.z)):Nt(ct.x,ct.y,u/h*it)}for(let it=m-1;it>=0;it--){let pt=it/m,ct=d*Math.cos(pt*Math.PI/2),Tt=p*Math.sin(pt*Math.PI/2)+_;for(let mt=0,Kt=k.length;mt<Kt;mt++){let Ot=V(k[mt],H[mt],Tt);Nt(Ot.x,Ot.y,u+ct)}for(let mt=0,Kt=C.length;mt<Kt;mt++){let Ot=C[mt];ut=j[mt];for(let re=0,Gt=Ot.length;re<Gt;re++){let ue=V(Ot[re],ut[re],Tt);M?Nt(ue.x,ue.y+w[h-1].y,w[h-1].x+ct):Nt(ue.x,ue.y,u+ct)}}}gt(),Dt();function gt(){let it=s.length/3;if(f){let pt=0,ct=F*pt;for(let Tt=0;Tt<z;Tt++){let mt=st[Tt];Ut(mt[2]+ct,mt[1]+ct,mt[0]+ct)}pt=h+m*2,ct=F*pt;for(let Tt=0;Tt<z;Tt++){let mt=st[Tt];Ut(mt[0]+ct,mt[1]+ct,mt[2]+ct)}}else{for(let pt=0;pt<z;pt++){let ct=st[pt];Ut(ct[2],ct[1],ct[0])}for(let pt=0;pt<z;pt++){let ct=st[pt];Ut(ct[0]+F*h,ct[1]+F*h,ct[2]+F*h)}}n.addGroup(it,s.length/3-it,0)}function Dt(){let it=s.length/3,pt=0;ft(k,pt),pt+=k.length;for(let ct=0,Tt=C.length;ct<Tt;ct++){let mt=C[ct];ft(mt,pt),pt+=mt.length}n.addGroup(it,s.length/3-it,1)}function ft(it,pt){let ct=it.length;for(;--ct>=0;){let Tt=ct,mt=ct-1;mt<0&&(mt=it.length-1);for(let Kt=0,Ot=h+m*2;Kt<Ot;Kt++){let re=F*Kt,Gt=F*(Kt+1),ue=pt+Tt+re,O=pt+mt+re,nn=pt+mt+Gt,fe=pt+Tt+Gt;Pt(ue,O,nn,fe)}}}function Nt(it,pt,ct){l.push(it),l.push(pt),l.push(ct)}function Ut(it,pt,ct){Xt(it),Xt(pt),Xt(ct);let Tt=s.length/3,mt=v.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ce(mt[0]),ce(mt[1]),ce(mt[2])}function Pt(it,pt,ct,Tt){Xt(it),Xt(pt),Xt(Tt),Xt(pt),Xt(ct),Xt(Tt);let mt=s.length/3,Kt=v.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);ce(Kt[0]),ce(Kt[1]),ce(Kt[3]),ce(Kt[1]),ce(Kt[2]),ce(Kt[3])}function Xt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ce(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return e_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new df[s.type]().fromJSON(s)),new i(n,t.options)}},t_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(f,1-p),new rt(_,1-g)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-p),new rt(m,1-g)]}};function e_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var io=class i extends vc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*f-o;for(let w=0;w<c;w++){let M=w*u-r;p.push(M,-v,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let w=v+c*g,M=v+c*(g+1),A=v+1+c*(g+1),b=v+1+c*g;d.push(w,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},so=class i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let v=g+m,w=v,M=v+n+1,A=v+n+2,b=v+1;a.push(w,M,b),a.push(M,A,b)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sn=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,M=o+w*a,A=t*Math.cos(M),b=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let T=y/e,S=s+T*r;u.x=-b*Math.cos(S),u.y=A,u.z=b*Math.sin(S),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],M=h[g][v],A=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&d.push(w,M,b),(g!==n-1||l<Math.PI)&&d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,w=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fm(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function Fm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Ei={clone:ur,merge:Fn},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=s_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=n_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tc=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sr=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ec=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hf,endingEnd:hf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:r=t,a=2*e-n;break;case ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uf:o=t,l=2*n-e;break;case ff:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+v*o[c+A]+w*o[l+A]+M*o[u+A];return r}},Cc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ic=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pc=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*f+p*2,v=u[g],w=u[g+1],M=t*f+p*2,A=h[M],b=h[M+1],x=o_(n,e,v,A,s);r[p]=N0(x,_,w,b,m)}return r}};function N0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function r_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function o_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=N0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=r_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ql(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case cf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return cf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ql(this.settings)&&(Om(this.settings.inTangents,t),Om(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ql(this.settings)&&(Bm(this.settings.inTangents,t),Bm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ax(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Om(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=dc;var Cs=class extends ei{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=fa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="color";var Dc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Dc.prototype.ValueTypeName="number";var Nc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fa=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ei{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=fa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="vector";var Fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new Fc,Oc=class{constructor(t){this.manager=t!==void 0?t:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ba=class extends Oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},af=new te,km=new U,zm=new U,Bc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;km.setFromMatrixPosition(t.matrixWorld),e.position.copy(km),zm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(af,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(af)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new U,ec=new Je,Ui=new U,ka=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tc,ec,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new U,Hm=new rt,Gm=new rt,Dn=class extends ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pc*2*Math.atan(Math.tan(Pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Hm,Gm),e.subVectors(Gm,Hm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rr=class extends ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xf=class extends Bc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var or=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,kr=1,ro=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Br,kr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Br,kr,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Br,kr,t,e);o.layers=this.layers,this.add(o);let a=new Dn(Br,kr,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Br,kr,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Br,kr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},kc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=a_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function a_(){this._document.hidden===!1&&this.reset()}var Zf="\\[\\]\\.:\\/",l_=new RegExp("["+Zf+"]","g"),Jf="[^"+Zf+"]",c_="[^"+Zf.replace("\\.","")+"]",h_=/((?:WC+[\/:])*)/.source.replace("WC",Jf),u_=/(WCOD+)?/.source.replace("WCOD",c_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),p_=new RegExp("^"+h_+u_+f_+d_+"$"),m_=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],_f=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let e=p_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(e.objectIndex)||nc.includes(s)||nc.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=_f;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gw=new Float32Array(1);var ed=class ed{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ed.prototype.isMatrix2=!0;var vf=ed;function $f(i,t,e,n){let s=g_(n);switch(e){case kf:return i*t;case co:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case Yc:return i*t*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case Zc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Qc:case eh:case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case th:case Za:case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _h:case vh:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case bh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(i){switch(i){case Jn:case Uf:return{byteLength:1,components:1};case lo:case Ff:case hn:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case Ti:case Gc:case Un:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ig(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b_(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w_=`#ifdef USE_ALPHAHASH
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
#endif`,T_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P_=`#ifdef USE_BATCHING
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
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F_=`#ifdef USE_IRIDESCENCE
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
#endif`,O_=`#ifdef USE_BUMPMAP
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q_=`#define PI 3.141592653589793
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
} // validated`,Y_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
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
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pv=`#ifdef USE_ANISOTROPY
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
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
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
#endif`,yv=`uniform sampler2D dfgLUT;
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
}`,Mv=`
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lv=`#if defined( USE_POINTS_UV )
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
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,Zy=`#define TOON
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
}`,Jy=`#define TOON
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
}`,$y=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,tM=`uniform float rotation;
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
}`,eM=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:S_,alphahash_pars_fragment:w_,alphamap_fragment:T_,alphamap_pars_fragment:E_,alphatest_fragment:A_,alphatest_pars_fragment:R_,aomap_fragment:C_,aomap_pars_fragment:I_,batching_pars_vertex:P_,batching_vertex:L_,begin_vertex:D_,beginnormal_vertex:N_,bsdfs:U_,iridescence_fragment:F_,bumpmap_pars_fragment:O_,clipping_planes_fragment:B_,clipping_planes_pars_fragment:k_,clipping_planes_pars_vertex:z_,clipping_planes_vertex:H_,color_fragment:G_,color_pars_fragment:V_,color_pars_vertex:W_,color_vertex:X_,common:q_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:Z_,displacementmap_vertex:J_,emissivemap_fragment:$_,emissivemap_pars_fragment:K_,colorspace_fragment:j_,colorspace_pars_fragment:Q_,envmap_fragment:tv,envmap_common_pars_fragment:ev,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:ov,fog_fragment:av,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:uv,lights_lambert_pars_fragment:fv,lights_pars_begin:dv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:xv,lights_phong_pars_fragment:_v,lights_physical_fragment:vv,lights_physical_pars_fragment:yv,lights_fragment_begin:Mv,lights_fragment_maps:bv,lights_fragment_end:Sv,lightprobes_pars_fragment:wv,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Av,logdepthbuf_vertex:Rv,map_fragment:Cv,map_pars_fragment:Iv,map_particle_fragment:Pv,map_particle_pars_fragment:Lv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Uv,morphcolor_vertex:Fv,morphnormal_vertex:Ov,morphtarget_pars_vertex:Bv,morphtarget_vertex:kv,normal_fragment_begin:zv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Jv,opaque_fragment:$v,packing:Kv,premultiplied_alpha_fragment:jv,project_vertex:Qv,dithering_fragment:ty,dithering_pars_fragment:ey,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:fy,specularmap_pars_fragment:dy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:_y,uv_pars_vertex:vy,uv_vertex:yy,worldpos_vertex:My,background_vert:by,background_frag:Sy,backgroundCube_vert:wy,backgroundCube_frag:Ty,cube_vert:Ey,cube_frag:Ay,depth_vert:Ry,depth_frag:Cy,distance_vert:Iy,distance_frag:Py,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Ny,linedashed_frag:Uy,meshbasic_vert:Fy,meshbasic_frag:Oy,meshlambert_vert:By,meshlambert_frag:ky,meshmatcap_vert:zy,meshmatcap_frag:Hy,meshnormal_vert:Gy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:Zy,meshtoon_frag:Jy,points_vert:$y,points_frag:Ky,shadow_vert:jy,shadow_frag:Qy,sprite_vert:tM,sprite_frag:eM},ja=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:is});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=on),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ch=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ro(1,10,null),this._boxMesh=new he(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ih(i,t,e){return new ja(i,{minFilter:Gi,generateMipmaps:t,type:hn,colorSpace:da,depthBuffer:e})}function fo(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:wn,blending:is,depthTest:!1,depthWrite:!1})}function F0(i){return fo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(i){return fo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nM=256,B0=256,iM=512,sd=class{constructor(t){this._cubeMapGenerator=new Ch(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Th(6/r),16),nM),a=Math.min(2*o,B0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ih(o,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sM());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Th(s),B0),iM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sM(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xi={basic:{uniforms:Fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Fn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Fn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Fn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Et(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Fn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Fn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Fn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Fn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Fn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Fn([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Fn([wt.lights,wt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Xi.physical={uniforms:Fn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ah={r:0,b:0,g:0},rM=new te,sg=new ne;sg.set(-1,0,0,0,1,0,0,0,1);function oM(i,t,e,n,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ss||x===Ls||x===Ga||x===Va)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=t.get(b)}return b}function m(A){let b=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new sd(i)),x.renderTarget=p.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(A){let b=!1,x=_(A);x===null?w(o,a):x&&x.isColor&&(w(x,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new he(new jr(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ur(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sg),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new he(new ci(2,2),new Fe({name:"BackgroundMaterial",uniforms:ur(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,b){A.getRGB(Ah,Yf(i)),e.buffers.color.setClear(Ah.r,Ah.g,Ah.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:g,addToRenderList:v,dispose:M}}function aM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,L,P,D,k){let V=!1,F=u(C,D,P,L);r!==F&&(r=F,c(r.object)),V=d(C,D,P,k),V&&p(C,D,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(C,L,P,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,P,D){let k=D.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let F=C.isInstancedMesh===!0?C.id:0,Y=V[F];Y===void 0&&(Y={},V[F]=Y);let H=Y[P.id];H===void 0&&(H={},Y[P.id]=H);let j=H[k];return j===void 0&&(j=f(l()),H[k]=j),j}function f(C){let L=[],P=[],D=[];for(let k=0;k<e;k++)L[k]=0,P[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,L,P,D){let k=r.attributes,V=L.attributes,F=0,Y=P.getAttributes();for(let H in Y)if(Y[H].location>=0){let ut=k[H],Z=V[H];if(Z===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),ut===void 0||ut.attribute!==Z||Z&&ut.data!==Z.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function p(C,L,P,D){let k={},V=L.attributes,F=0,Y=P.getAttributes();for(let H in Y)if(Y[H].location>=0){let ut=V[H];ut===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let Z={};Z.attribute=ut,ut&&ut.data&&(Z.data=ut.data),k[H]=Z,F++}r.attributes=k,r.attributesNum=F,r.index=D}function _(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let P=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;P[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==C[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function w(C,L,P,D,k,V,F){F===!0?i.vertexAttribIPointer(C,L,P,k,V):i.vertexAttribPointer(C,L,P,D,k,V)}function M(C,L,P,D){_();let k=D.attributes,V=P.getAttributes(),F=L.defaultAttributeValues;for(let Y in V){let H=V[Y];if(H.location>=0){let j=k[Y];if(j===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ut=j.normalized,Z=j.itemSize,st=t.get(j);if(st===void 0)continue;let z=st.buffer,et=st.type,gt=st.bytesPerElement,Dt=et===i.INT||et===i.UNSIGNED_INT||j.gpuType===Gc;if(j.isInterleavedBufferAttribute){let ft=j.data,Nt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ut=j.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)g(H.location+Pt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Pt=0;Pt<H.locationSize;Pt++)w(H.location+Pt,Z/H.locationSize,et,ut,Nt*gt,(Ut+Z/H.locationSize*Pt)*gt,Dt)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)g(H.location+ft,j.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ft=0;ft<H.locationSize;ft++)w(H.location+ft,Z/H.locationSize,et,ut,Z*gt,Z/H.locationSize*ft*gt,Dt)}}else if(F!==void 0){let ut=F[Y];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(H.location,ut);break;case 3:i.vertexAttrib3fv(H.location,ut);break;case 4:i.vertexAttrib4fv(H.location,ut);break;default:i.vertexAttrib1fv(H.location,ut)}}}}v()}function A(){T();for(let C in n){let L=n[C];for(let P in L){let D=L[P];for(let k in D){let V=D[k];for(let F in V)h(V[F].object),delete V[F];delete D[k]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let P in L){let D=L[P];for(let k in D){let V=D[k];for(let F in V)h(V[F].object),delete V[F];delete D[k]}}delete n[C.id]}function x(C){for(let L in n){let P=n[L];for(let D in P){let k=P[D];if(k[C.id]===void 0)continue;let V=k[C.id];for(let F in V)h(V[F].object),delete V[F];delete k[C.id]}}}function y(C){for(let L in n){let P=n[L],D=C.isInstancedMesh===!0?C.id:0,k=P[D];if(k!==void 0){for(let V in k){let F=k[V];for(let Y in F)h(F[Y].object),delete F[Y];delete k[V]}delete P[D],Object.keys(P).length===0&&delete n[L]}}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function lM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==Un&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:b}}function hM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=g.clippingState||null;l.value=M,M=h(p,f,w,d);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=d;w!==_;++w,M+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var k0=256,uM=3,fM=20,rg=256,og=16,dM=3,pM=new U,mM=new Et,uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ch(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=pM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(mM));let m=new ro(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(k0,Th(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ls?this._setSize(t.image.length===0?k0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ih(t,!1,!1),n=Math.log2(t)-uM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gM(),this._integrationMaterial=xM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/og);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(rg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_M());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gM(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rg}u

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
	`)}function xM(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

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
	`)}function _M(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fM}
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
	`)}function vM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ga||d===Va)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new ja(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ga||d===Va,_=d===ss||d===Ls;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new uo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new uo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ga?f.mapping=ss:d===Va&&(f.mapping=Ls),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function MM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,w=m.count>=65535?Jr:ws,M=new w(Math.ceil(v/3)*6,1),A=M.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,T=0;y<v;y+=3){let S=x[y+0],C=x[y+1],L=x[y+2];A[T++]=S,A[T++]=C,A[T++]=C,A[T++]=L,A[T++]=L,A[T++]=S}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let T=x+0,S=x+1,C=x+2;A[y++]=T,A[y++]=S,A[y++]=S,A[y++]=C,A[y++]=C,A[y++]=T}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function bM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function SM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wM(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let M=a.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*u),x=new xa(b,M,A,u);x.type=Un,x.needsUpdate=!0;let y=w*4;for(let S=0;S<u;S++){let C=m[S],L=g[S],P=v[S],D=M*A*4*S;for(let k=0;k<C.count;k++){let V=k*y;d===!0&&(s.fromBufferAttribute(C,k),b[D+V+0]=s.x,b[D+V+1]=s.y,b[D+V+2]=s.z,b[D+V+3]=0),p===!0&&(s.fromBufferAttribute(L,k),b[D+V+4]=s.x,b[D+V+5]=s.y,b[D+V+6]=s.z,b[D+V+7]=0),_===!0&&(s.fromBufferAttribute(P,k),b[D+V+8]=s.x,b[D+V+9]=s.y,b[D+V+10]=s.z,b[D+V+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new rt(M,A)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function TM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var EM={[Ef]:"LINEAR_TONE_MAPPING",[Af]:"REINHARD_TONE_MAPPING",[Rf]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function AM(i,t,e,n,s,r){let o=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,u),d=new rr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,w=[],M=!1,A=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<w.length;y++){let T=w[y];T.setSize&&T.setSize(b,x)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let x=o.width,y=o.height;w.length>0&&a===null&&(a=new $e(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(x,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&w.some(S=>S.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new ns(x,y),r===!0&&(c.format=Vi,c.type=hr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(x,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===hi&&w.length===0)return!1;if(v=x,x!==null){let y=x.width,T=x.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let T=o,S=a;for(let C=0;C<w.length;C++){let L=w[C];L.enabled!==!1&&(L.render(b,S,T,y),L.needsSwap!==!1&&(T=S,S=S===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},xe.getTransfer(p)===Re&&(u.defines.SRGB_TRANSFER="");let C=EM[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ag=new Vn,lg=new ns(1,1),cg=new Ta(1),hg=new xa,ug=new xc,fg=new Sa,z0=[],H0=[],G0=new Float32Array(16),V0=new Float32Array(9),W0=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lh(i,t){let e=H0[t];e===void 0&&(e=new Int32Array(t),H0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function RM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function CM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function LM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;W0.set(n),i.uniformMatrix2fv(this.addr,!1,W0),fn(e,n)}}function DM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;V0.set(n),i.uniformMatrix3fv(this.addr,!1,V0),fn(e,n)}}function NM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;G0.set(n),i.uniformMatrix4fv(this.addr,!1,G0),fn(e,n)}}function UM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function FM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function BM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function kM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function HM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function GM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Dh(i){return i.version===0&&(i.compareFunction=Vf,i.needsUpdate=!0),i}function VM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dh(lg):r=ag,e.setTexture2D(t||r,s)}function WM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ug,s)}function XM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dh(cg):r=fg,e.setTextureCube(t||r,s)}function qM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hg,s)}function YM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return IM;case 35666:return PM;case 35674:return LM;case 35675:return DM;case 35676:return NM;case 5124:case 35670:return UM;case 35667:case 35671:return FM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return zM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}function ZM(i,t){i.uniform1fv(this.addr,t)}function JM(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function $M(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function KM(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function jM(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function QM(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t2(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e2(i,t){i.uniform1iv(this.addr,t)}function n2(i,t){i.uniform2iv(this.addr,t)}function i2(i,t){i.uniform3iv(this.addr,t)}function s2(i,t){i.uniform4iv(this.addr,t)}function r2(i,t){i.uniform1uiv(this.addr,t)}function o2(i,t){i.uniform2uiv(this.addr,t)}function a2(i,t){i.uniform3uiv(this.addr,t)}function l2(i,t){i.uniform4uiv(this.addr,t)}function c2(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dh(lg):o=ag;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h2(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ug,r[o])}function u2(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dh(cg):o=fg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f2(i,t,e){let n=this.cache,s=t.length,r=Lh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hg,r[o])}function d2(i){switch(i){case 5126:return ZM;case 35664:return JM;case 35665:return $M;case 35666:return KM;case 35674:return jM;case 35675:return QM;case 35676:return t2;case 5124:case 35670:return e2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=YM(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d2(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function X0(i,t){i.seq.push(t),i.map[t.id]=t}function p2(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){X0(e,c===void 0?new rd(a,i,t):new od(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ad(a),X0(e,u)),e=u}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);p2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function q0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m2=37297,g2=0;function x2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Y0=new ne;function _2(i){xe._getMatrix(Y0,xe.workingColorSpace,i);let t=`mat3( ${Y0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Z0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+x2(i.getShaderSource(t),a)}else return r}function v2(i,t){let e=_2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y2={[Ef]:"Linear",[Af]:"Reinhard",[Rf]:"Cineon",[Cf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[If]:"Custom"};function M2(i,t){let e=y2[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rh=new U;function b2(){xe.getLuminanceCoefficients(Rh);let i=Rh.x.toFixed(4),t=Rh.y.toFixed(4),e=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function w2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ka(i){return i!==""}function J0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(E2,A2)}function A2(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(i){return i.replace(R2,C2)}function C2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function j0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var I2={[ar]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function P2(i){return I2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L2={[Ls]:"ENVMAP_MODE_REFRACTION"};function D2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N2={[Tf]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};function U2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N2[i.combine]||"ENVMAP_BLENDING_NONE"}function F2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=P2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D2(e),u=U2(e),f=S2(e),d=w2(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(_=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[j0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ae.tonemapping_pars_fragment:"",e.toneMapping!==hi?M2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,v2("linearToOutputTexel",e.outputColorSpace),b2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),o=ld(o),o=J0(o,e),o=$0(o,e),a=ld(a),a=J0(a,e),a=$0(a,e),o=K0(o),a=K0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,w=g+m+a,M=q0(s,s.VERTEX_SHADER,v),A=q0(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",D=C.trim(),k=L.trim(),V=P.trim(),F=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let H=Z0(s,M,"vertex"),j=Z0(s,A,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+H+`
`+j)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(k===""||V==="")&&(Y=!1);Y&&(S.diagnostics={runnable:F,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new ho(s,p),y=T2(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,m2)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var O2=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}},hd=class{constructor(t){this.id=O2++,this.code=t,this.usedTimes=0}};function B2(i){return i===Ds||i===Za||i===Ja}function k2(i,t,e,n,s,r){let o=new _a,a=new cd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,T,S,C,L){let P=S.fog,D=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||k,V),Y=f[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=j!==void 0?j.length:0,Z=0;D.morphAttributes.position!==void 0&&(Z=1),D.morphAttributes.normal!==void 0&&(Z=2),D.morphAttributes.color!==void 0&&(Z=3);let st,z,et,gt;if(Y){let Rt=Xi[Y];st=Rt.vertexShader,z=Rt.fragmentShader}else{st=x.vertexShader,z=x.fragmentShader;let Rt=a.getVertexShaderStage(x),oe=a.getFragmentShaderStage(x);a.update(x,Rt,oe),et=Rt.id,gt=oe.id}let Dt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Nt=C.isInstancedMesh===!0,Ut=C.isBatchedMesh===!0,Pt=!!x.map,Xt=!!x.matcap,ce=!!F,it=ce&&F.isPMREMTexture===!0,pt=!!x.aoMap,ct=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,Kt=!!x.displacementMap,Ot=!!x.emissiveMap,re=!!x.metalnessMap,Gt=!!x.roughnessMap,ue=x.anisotropy>0,O=x.clearcoat>0,nn=x.diffuseRoughness>0,fe=x.dispersion>0,Ie=x.retroreflectivity>0,xt=x.iridescence>0,Ye=x.sheen>0,Jt=x.transmission>0,ee=ue&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,W=O&&!!x.clearcoatRoughnessMap,ot=nn&&!!x.diffuseRoughnessMap,nt=xt&&!!x.iridescenceMap,_t=xt&&!!x.iridescenceThicknessMap,yt=Ye&&!!x.sheenColorMap,Q=Ye&&!!x.sheenRoughnessMap,tt=!!x.specularMap,vt=!!x.specularColorMap,Ft=!!x.specularIntensityMap,N=Jt&&!!x.transmissionMap,K=Jt&&!!x.thicknessMap,at=!!x.gradientMap,dt=!!x.alphaMap,St=x.alphaTest>0,At=!!x.alphaHash,jt=!!x.extensions,lt=hi;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let se=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ht={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:z,defines:x.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Ut,batchingColor:Ut&&C._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&C.instanceColor!==null,instancingMorph:Nt&&C.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:Xt,envMap:ce,envMapMode:ce&&F.mapping,envMapPMREM:it,envMapMaxLod:it?se.length-1:null,envMapSize:it?se[0].width:null,aoMap:pt,lightMap:ct,bumpMap:Tt,normalMap:mt,displacementMap:Kt,emissiveMap:Ot,normalMapObjectSpace:mt&&x.normalMapType===m0,normalMapTangentSpace:mt&&x.normalMapType===wh,packedNormalMap:mt&&x.normalMapType===wh&&B2(x.normalMap.format),metalnessMap:re,roughnessMap:Gt,anisotropy:ue,anisotropyMap:ee,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:nn,diffuseRoughnessMap:ot,dispersion:fe,retroreflection:Ie,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:Ye,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:vt,specularIntensityMap:Ft,transmission:Jt,transmissionMap:N,thicknessMap:K,gradientMap:at,opaque:x.transparent===!1&&x.blending===ao&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:St,alphaHash:At,combine:x.combine,mapUv:Pt&&d(x.map.channel),aoMapUv:pt&&d(x.aoMap.channel),lightMapUv:ct&&d(x.lightMap.channel),bumpMapUv:Tt&&d(x.bumpMap.channel),normalMapUv:mt&&d(x.normalMap.channel),displacementMapUv:Kt&&d(x.displacementMap.channel),emissiveMapUv:Ot&&d(x.emissiveMap.channel),metalnessMapUv:re&&d(x.metalnessMap.channel),roughnessMapUv:Gt&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ft&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:dt&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||ue),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Pt||dt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)y.push(T),y.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=f[x.type],T;if(y){let S=Xi[y];T=Ei.clone(S.uniforms)}else T=x.uniforms;return T}function w(x,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new F2(i,y,x,s),c.push(T),h.set(y,T)),T}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function z2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=g),t++,v}function l(f,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let w=a(f,d,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(f,d,p,_,m,g){let v=a(f,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||H2),n.length>1&&n.sort(d||Q0),s.length>1&&s.sort(d||Q0)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function G2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tg,i.set(n,[o])):s>=r.length?(o=new tg,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function V2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Et};break;case"SpotLight":e={position:new U,direction:new U,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function W2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X2=0;function q2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y2(i){let t=new V2,e=W2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new te,o=new te;function a(c){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,g=0,v=0,w=0,M=0,A=0,b=0,x=0,y=0,T=0;c.sort(q2);for(let C=0,L=c.length;C<L;C++){let P=c[C],D=P.color,k=P.intensity,V=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ds?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=F;let ut=H.getViewportCount();for(let Z=0;Z<ut;Z++)n.sunShadowMatrix[_+Z]=H.getMatrix(Z),n.sunShadowCascade[_+Z]=H._cascadeData[Z];_+=ut,p++}n.sun[d]=Y,d++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=Y,m++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(D).multiplyScalar(k),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[v]=Y;let H=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,H.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=H.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=F,x++}v++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(D).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=Y,w++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=Y,g++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=Y,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.sunLength!==d||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==w||S.hemiLength!==M||S.numSunShadows!==p||S.numDirectionalShadows!==A||S.numPointShadows!==b||S.numSpotShadows!==x||S.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,S.sunLength=d,S.directionalLength=m,S.pointLength=g,S.spotLength=v,S.rectAreaLength=w,S.hemiLength=M,S.numSunShadows=p,S.numDirectionalShadows=A,S.numPointShadows=b,S.numSpotShadows=x,S.numSpotMaps=y,n.version=X2++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function eg(i){let t=new Y2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Z2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eg(i),t.set(s,[a])):r>=o.length?(a=new eg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var J2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$2=`uniform sampler2D shadow_pass;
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
}`,K2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],j2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ng=new te,$a=new U,id=new U;function Q2(i,t,e){let n=new Es,s=new rt,r=new rt,o=new Me,a=new Ec,l=new Ac,c={},h=e.maxTextureSize,u={[Ps]:wn,[wn]:Ps,[ze]:ze},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:J2,fragmentShader:$2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(b,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Xm&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let T=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(is),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let V=b[D],F=V.shadow;if(F===void 0){Zt("WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===oo){if(V.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new $e(s.x,s.y,{format:Ds,type:hn,minFilter:on,magFilter:on,generateMipmaps:!1}),F.map.texture.name=V.name+".shadowMap",F.map.depthTexture=new ns(s.x,s.y,Un),F.map.depthTexture.name=V.name+".shadowMapDepth",F.map.depthTexture.format=Bi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=We,F.map.depthTexture.magFilter=We}else V.isPointLight?(F.map=new ja(s.x),F.map.depthTexture=new Ta(s.x,Ti)):(F.map=new $e(s.x,s.y),F.map.depthTexture=new ns(s.x,s.y,Ti)),F.map.depthTexture.name=V.name+".shadowMap",F.map.depthTexture.format=Bi,this.type===ar?(F.map.depthTexture.compareFunction=H?Gf:Hf,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=We,F.map.depthTexture.magFilter=We);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();V.isPointLight!==!0&&F.updateMatrices(V,y);let ut=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let Z=0;Z<j;Z++){let st=F.getCamera(Z);if(V.isPointLight){let z=F.camera,et=F.matrix,gt=V.distance||z.far;gt!==z.far&&(z.far=gt,z.updateProjectionMatrix()),$a.setFromMatrixPosition(V.matrixWorld),z.position.copy($a),id.copy(z.position),id.add(K2[Z]),z.up.copy(j2[Z]),z.lookAt(id),z.updateMatrixWorld(),et.makeTranslation(-$a.x,-$a.y,-$a.z),ng.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ng,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(F.map),i.clear());let z=F.getViewport(Z);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),L.viewport(o)}n=F.getFrustum(Z),M(x,y,st,V,ut,this.type)}F.isPointLightShadow!==!0&&this.type===oo&&v(F,y),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,S,C)};function v(b,x){let y=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new $e(s.x,s.y,{format:Ds,type:hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,d,_,null)}function w(b,x,y,T){let S=null,C=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=S.uuid,P=x.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let k=D[P];k===void 0&&(k=S.clone(),D[P]=k,x.addEventListener("dispose",A)),S=k}if(S.visible=x.visible,S.wireframe=x.wireframe,T===oo?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:u[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=y}return S}function M(b,x,y,T,S,C){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===oo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let D=t.update(b),k=b.material;if(Array.isArray(k)){let V=D.groups;for(let F=0,Y=V.length;F<Y;F++){let H=V[F],j=k[H.materialIndex];if(j&&j.visible){let ut=w(b,j,T,C);b.onBeforeShadow(i,b,x,y,D,ut,H),i.renderBufferDirect(y,null,D,ut,b,H),b.onAfterShadow(i,b,x,y,D,ut,H)}}}else if(k.visible){let V=w(b,k,T,C);b.onBeforeShadow(i,b,x,y,D,V,null),i.renderBufferDirect(y,null,D,V,b,null),b.onAfterShadow(i,b,x,y,D,V,null)}}let P=b.children;for(let D=0,k=P.length;D<k;D++)M(P[D],x,y,T,S,C)}function A(b){b.target.removeEventListener("dispose",A);for(let y in c){let T=c[y],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}function tb(i,t){function e(){let N=!1,K=new Me,at=null,dt=new Me(0,0,0,0);return{setMask:function(St){at!==St&&!N&&(i.colorMask(St,St,St,St),at=St)},setLocked:function(St){N=St},setClear:function(St,At,jt,lt,se){se===!0&&(St*=lt,At*=lt,jt*=lt),K.set(St,At,jt,lt),dt.equals(K)===!1&&(i.clearColor(St,At,jt,lt),dt.copy(K))},reset:function(){N=!1,at=null,dt.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,at=null,dt=null,St=null;return{setReversed:function(At){if(K!==At){let jt=t.get("EXT_clip_control");At?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),K=At;let lt=St;St=null,this.setClear(lt)}},getReversed:function(){return K},setTest:function(At){At?ft(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(At){at!==At&&!N&&(i.depthMask(At),at=At)},setFunc:function(At){if(K&&(At=T0[At]),dt!==At){switch(At){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=At}},setLocked:function(At){N=At},setClear:function(At){St!==At&&(St=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){N=!1,at=null,dt=null,St=null,K=!1}}}function s(){let N=!1,K=null,at=null,dt=null,St=null,At=null,jt=null,lt=null,se=null;return{setTest:function(Ht){N||(Ht?ft(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Ht){K!==Ht&&!N&&(i.stencilMask(Ht),K=Ht)},setFunc:function(Ht,Rt,oe){(at!==Ht||dt!==Rt||St!==oe)&&(i.stencilFunc(Ht,Rt,oe),at=Ht,dt=Rt,St=oe)},setOp:function(Ht,Rt,oe){(At!==Ht||jt!==Rt||lt!==oe)&&(i.stencilOp(Ht,Rt,oe),At=Ht,jt=Rt,lt=oe)},setLocked:function(Ht){N=Ht},setClear:function(Ht){se!==Ht&&(i.clearStencil(Ht),se=Ht)},reset:function(){N=!1,K=null,at=null,dt=null,St=null,At=null,jt=null,lt=null,se=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,M=null,A=null,b=null,x=null,y=new Et(0,0,0),T=0,S=!1,C=null,L=null,P=null,D=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=Y>=2);let j=null,ut={},Z=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),z=new Me().fromArray(Z),et=new Me().fromArray(st);function gt(N,K,at,dt){let St=new Uint8Array(4),At=i.createTexture();i.bindTexture(N,At),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<at;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(K+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return At}let Dt={};Dt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(Hr),mt(!1),Kt(yf),ft(i.CULL_FACE),ct(is);function ft(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ut(N,K){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(i.bindFramebuffer(N,K),f[N]=K,!0)}function Pt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Xt(N,K){let at=p,dt=!1;if(N){at=d.get(K),at===void 0&&(at=[],d.set(K,at));let St=N.textures;if(at.length!==St.length||at[0]!==i.COLOR_ATTACHMENT0){for(let At=0,jt=St.length;At<jt;At++)at[At]=i.COLOR_ATTACHMENT0+At;at.length=St.length,dt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,dt=!0);dt&&i.drawBuffers(at)}function ce(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let it={[cr]:i.FUNC_ADD,[Ym]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};it[Jm]=i.MIN,it[$m]=i.MAX;let pt={[Km]:i.ZERO,[jm]:i.ONE,[Qm]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[r0]:i.SRC_ALPHA_SATURATE,[i0]:i.DST_COLOR,[e0]:i.DST_ALPHA,[t0]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[o0]:i.CONSTANT_COLOR,[a0]:i.ONE_MINUS_CONSTANT_COLOR,[l0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,K,at,dt,St,At,jt,lt,se,Ht){if(N===is){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(ft(i.BLEND),m=!0),N!==qm){if(N!==g||Ht!==S){if((v!==cr||A!==cr)&&(i.blendEquation(i.FUNC_ADD),v=cr,A=cr),Ht)switch(N){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mf:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}w=null,M=null,b=null,x=null,y.set(0,0,0),T=0,g=N,S=Ht}return}St=St||K,At=At||at,jt=jt||dt,(K!==v||St!==A)&&(i.blendEquationSeparate(it[K],it[St]),v=K,A=St),(at!==w||dt!==M||At!==b||jt!==x)&&(i.blendFuncSeparate(pt[at],pt[dt],pt[At],pt[jt]),w=at,M=dt,b=At,x=jt),(lt.equals(y)===!1||se!==T)&&(i.blendColor(lt.r,lt.g,lt.b,se),y.copy(lt),T=se),g=N,S=!1}function Tt(N,K){N.side===ze?Nt(i.CULL_FACE):ft(i.CULL_FACE);let at=N.side===wn;K&&(at=!at),mt(at),N.blending===ao&&N.transparent===!1?ct(is):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let dt=N.stencilWrite;a.setTest(dt),dt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function Kt(N){N!==Vm?(ft(i.CULL_FACE),N!==L&&(N===yf?i.cullFace(i.BACK):N===Wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),L=N}function Ot(N){N!==P&&(F&&i.lineWidth(N),P=N)}function re(N,K,at){N?(ft(i.POLYGON_OFFSET_FILL),(D!==K||k!==at)&&(D=K,k=at,o.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):Nt(i.POLYGON_OFFSET_FILL)}function Gt(N){N?ft(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function ue(N){N===void 0&&(N=i.TEXTURE0+V-1),j!==N&&(i.activeTexture(N),j=N)}function O(N,K,at){at===void 0&&(j===null?at=i.TEXTURE0+V-1:at=j);let dt=ut[at];dt===void 0&&(dt={type:void 0,texture:void 0},ut[at]=dt),(dt.type!==N||dt.texture!==K)&&(j!==at&&(i.activeTexture(at),j=at),i.bindTexture(N,K||Dt[N]),dt.type=N,dt.texture=K)}function nn(){let N=ut[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function xt(){try{i.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function nt(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function _t(N,K){u[N]!==K&&(i.pixelStorei(N,K),u[N]=K)}function yt(N){z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function Q(N){et.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),et.copy(N))}function tt(N,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let dt=at.get(N);dt===void 0&&(dt=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,dt,dt),at.set(N,dt))}function vt(N,K,at){let St=c.get(K).get(N);l[St]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,at),l[St]=at)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ut={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,w=null,M=null,A=null,b=null,x=null,y=new Et(0,0,0),T=0,S=!1,C=null,L=null,P=null,D=null,k=null,z.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Nt,bindFramebuffer:Ut,getBoundFramebuffer:Pt,drawBuffers:Xt,useProgram:ce,setBlending:ct,setMaterial:Tt,setFlipSided:mt,setCullFace:Kt,setLineWidth:Ot,setPolygonOffset:re,setScissorTest:Gt,activeTexture:ue,bindTexture:O,unbindTexture:nn,compressedTexImage2D:fe,compressedTexImage3D:Ie,texImage2D:W,texImage3D:ot,pixelStorei:_t,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:vt,texStorage2D:I,texStorage3D:E,texSubImage2D:xt,texSubImage3D:Ye,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ee,scissor:yt,viewport:Q,reset:Ft}}function eb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):ma("canvas")}function v(I,E,W){let ot=1,nt=ee(I);if((nt.width>W||nt.height>W)&&(ot=W/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _t=Math.floor(ot*nt.width),yt=Math.floor(ot*nt.height);f===void 0&&(f=g(_t,yt));let Q=E?g(_t,yt):f;return Q.width=_t,Q.height=yt,Q.getContext("2d").drawImage(I,0,0,_t,yt),Zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+yt+")."),Q}else return"data"in I&&Zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function w(I){return I.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,E,W,ot,nt,_t=!1){if(I!==null){if(i[I]!==void 0)return i[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt;ot&&(yt=t.get("EXT_texture_norm16"),yt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),W===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),W===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),W===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let tt=_t?pa:xe.getTransfer(nt);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=tt===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),W===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(I,E){let W;return I?E===null||E===Ti||E===hr?W=i.DEPTH24_STENCIL8:E===Un?W=i.DEPTH32F_STENCIL8:E===lo&&(W=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===hr?W=i.DEPTH_COMPONENT24:E===Un?W=i.DEPTH_COMPONENT32F:E===lo&&(W=i.DEPTH_COMPONENT16),W}function y(I,E){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==We&&I.minFilter!==on?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function T(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),_.register(I,E,E)}function S(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function C(I){P(I.target)}function L(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),S(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",L),S(I),Y(I)}function k(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):P(E))}p.clear(),u.clear()}function V(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,ot=d.get(W);if(ot){let nt=ot[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&F(I),Object.keys(ot).length===0&&d.delete(W)}n.remove(I)}function F(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,ot=d.get(W);delete ot[E.__cacheKey],o.memory.textures--}function Y(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&P(W),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let _t=0;_t<E.__webglFramebuffer[nt].length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[nt][_t]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=I.textures;for(let nt=0,_t=ot.length;nt<_t;nt++){let yt=n.get(ot[nt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ot[nt])}n.remove(I)}let H=0;function j(){H=0}function ut(){return H}function Z(I){H=I}function st(){let I=H;return I>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function z(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function et(I,E){let W=n.get(I);if(I.isVideoTexture&&Ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ot=I.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function gt(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Dt(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function ft(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Tt(W,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Nt={[Gr]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},Ut={[We]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[Nf]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[d0]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Pt={[x0]:i.NEVER,[Vf]:i.ALWAYS,[_0]:i.LESS,[Hf]:i.LEQUAL,[v0]:i.EQUAL,[Gf]:i.GEQUAL,[y0]:i.GREATER,[M0]:i.NOTEQUAL};function Xt(I,E){let W=E.magFilter,ot=E.minFilter;if(E.type===Un&&E.format!==Bi&&E.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((W!==We||ot!==We&&ot!==Hc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=We,ot=ot!==We&&ot!==on&&E.mipmaps.length>0?Hc:We),i.texParameteri(I,i.TEXTURE_WRAP_S,Nt[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Nt[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Nt[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ut[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ut[ot]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===We||E.minFilter!==Nf&&E.minFilter!==Gi||E.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ce(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),T(E));let ot=E.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let _t=z(E);if(_t!==I.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[_t].usedTimes++;let yt=nt[I.__cacheKey];yt!==void 0&&(nt[I.__cacheKey].usedTimes--,yt.usedTimes===0&&F(E)),I.__cacheKey=_t,I.__webglTexture=nt[_t].texture}return W}function it(I,E,W){return Math.floor(Math.floor(I/W)/E)}function pt(I,E,W,ot){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,ot,E.data);else{_t.sort((Ft,N)=>Ft.start-N.start);let yt=0;for(let Ft=1;Ft<_t.length;Ft++){let N=_t[yt],K=_t[Ft],at=N.start+N.count,dt=it(K.start,E.width,4),St=it(N.start,E.width,4);K.start<=at+1&&dt===St&&it(K.start+K.count-1,E.width,4)===dt?N.count=Math.max(N.count,K.start+K.count-N.start):(++yt,_t[yt]=K)}_t.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ft=0,N=_t.length;Ft<N;Ft++){let K=_t[Ft],at=Math.floor(K.start/4),dt=Math.ceil(K.count/4),St=at%E.width,At=Math.floor(at/E.width),jt=dt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,St,At,jt,lt,W,ot,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ct(I,E,W){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let nt=ce(I,E),_t=E.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+W);let yt=n.get(_t);if(_t.version!==yt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let lt=xe.getPrimaries(xe.workingColorSpace),se=E.colorSpace===rs?null:xe.getPrimaries(E.colorSpace),Ht=E.colorSpace===rs||lt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=v(E.image,!1,s.maxTextureSize);tt=Jt(E,tt);let vt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),N=b(E.internalFormat,vt,Ft,E.normalized,E.colorSpace,E.isVideoTexture);Xt(ot,E);let K,at=E.mipmaps,dt=E.isVideoTexture!==!0,St=yt.__version===void 0||nt===!0,At=_t.dataReady,jt=y(E,tt);if(E.isDepthTexture)N=x(E.format===Vi,E.type),St&&(dt?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,vt,Ft,null));else if(E.isDataTexture)if(at.length>0){dt&&St&&e.texStorage2D(i.TEXTURE_2D,jt,N,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],dt?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,vt,Ft,K.data):e.texImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,vt,Ft,K.data);E.generateMipmaps=!1}else dt?(St&&e.texStorage2D(i.TEXTURE_2D,jt,N,tt.width,tt.height),At&&pt(E,tt,vt,Ft)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,vt,Ft,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,at[0].width,at[0].height,tt.depth);for(let lt=0,se=at.length;lt<se;lt++)if(K=at[lt],E.format!==ui)if(vt!==null)if(dt){if(At)if(E.layerUpdates.size>0){let Ht=$f(K.width,K.height,E.format,E.type);for(let Rt of E.layerUpdates){let oe=K.data.subarray(Rt*Ht/K.data.BYTES_PER_ELEMENT,(Rt+1)*Ht/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Rt,K.width,K.height,1,vt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,vt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,tt.depth,0,K.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,vt,Ft,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,K.width,K.height,tt.depth,0,vt,Ft,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&St&&e.texStorage2D(i.TEXTURE_2D,jt,N,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],E.format!==ui?vt!==null?dt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,K.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,vt,Ft,K.data):e.texImage2D(i.TEXTURE_2D,lt,N,K.width,K.height,0,vt,Ft,K.data)}else if(E.isDataArrayTexture)if(dt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,tt.width,tt.height,tt.depth),At)if(E.layerUpdates.size>0){let lt=$f(tt.width,tt.height,E.format,E.type);for(let se of E.layerUpdates){let Ht=tt.data.subarray(se*lt/tt.data.BYTES_PER_ELEMENT,(se+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,tt.width,tt.height,1,vt,Ft,Ht)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ft,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,vt,Ft,tt.data);else if(E.isData3DTexture)dt?(St&&e.texStorage3D(i.TEXTURE_3D,jt,N,tt.width,tt.height,tt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Ft,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,vt,Ft,tt.data);else if(E.isFramebufferTexture){if(St)if(dt)e.texStorage2D(i.TEXTURE_2D,jt,N,tt.width,tt.height);else{let lt=tt.width,se=tt.height;for(let Ht=0;Ht<jt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,N,lt,se,0,vt,Ft,null),lt>>=1,se>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),u.add(E),lt.onpaint=oe=>{let sn=oe.changedElements;for(let mi of u)sn.includes(mi.image)&&(mi.needsUpdate=!0)},lt.requestPaint();return}let se;try{se=lt.getElementImageDefaultSize(tt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;lt.requestPaint();return}let Ht=Math.ceil(se.width),Rt=Math.ceil(se.height);if(Ht===0||Rt===0)return;(St||I.__width!==Ht||I.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ht,I.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ht,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(dt&&St){let lt=ee(at[0]);e.texStorage2D(i.TEXTURE_2D,jt,N,lt.width,lt.height)}for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],dt?At&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,vt,Ft,K):e.texImage2D(i.TEXTURE_2D,lt,N,vt,Ft,K);E.generateMipmaps=!1}else if(dt){if(St){let lt=ee(tt);e.texStorage2D(i.TEXTURE_2D,jt,N,lt.width,lt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ft,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,vt,Ft,tt);w(E)&&E.mipmapsAutoUpdate===!0&&M(ot),yt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Tt(I,E,W){if(E.image.length!==6)return;let ot=ce(I,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let _t=n.get(nt);if(nt.version!==_t.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let yt=xe.getPrimaries(xe.workingColorSpace),Q=E.colorSpace===rs?null:xe.getPrimaries(E.colorSpace),tt=E.colorSpace===rs||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ft=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Rt=0;Rt<6;Rt++)!vt&&!Ft?N[Rt]=v(E.image[Rt],!0,s.maxCubemapSize):N[Rt]=Ft?E.image[Rt].image:E.image[Rt],N[Rt]=Jt(E,N[Rt]);let K=N[0],at=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),St=b(E.internalFormat,at,dt,E.normalized,E.colorSpace),At=E.isVideoTexture!==!0,jt=_t.__version===void 0||ot===!0,lt=nt.dataReady,se=y(E,K);Xt(i.TEXTURE_CUBE_MAP,E);let Ht;if(E.isDepthTexture){if(St=x(E.format===Vi,E.type),jt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,K.width,K.height,0,at,dt,null)}else if(vt){At&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,St,K.width,K.height);for(let Rt=0;Rt<6;Rt++){Ht=N[Rt].mipmaps;for(let oe=0;oe<Ht.length;oe++){let sn=Ht[oe];E.format!==ui?at!==null?At?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe,0,0,sn.width,sn.height,at,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe,St,sn.width,sn.height,0,sn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe,0,0,sn.width,sn.height,at,dt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe,St,sn.width,sn.height,0,at,dt,sn.data)}}}else{if(Ht=E.mipmaps,At&&jt){Ht.length>0&&se++;let Rt=ee(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,St,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Ft){At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,N[Rt].width,N[Rt].height,at,dt,N[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,N[Rt].width,N[Rt].height,0,at,dt,N[Rt].data);for(let oe=0;oe<Ht.length;oe++){let mi=Ht[oe].image[Rt].image;At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe+1,0,0,mi.width,mi.height,at,dt,mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe+1,St,mi.width,mi.height,0,at,dt,mi.data)}}else{At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,at,dt,N[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,at,dt,N[Rt]);for(let oe=0;oe<Ht.length;oe++){let sn=Ht[oe];At?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe+1,0,0,at,dt,sn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,oe+1,St,at,dt,sn.image[Rt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_t.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function mt(I,E,W,ot,nt,_t){let yt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=b(W.internalFormat,yt,Q,W.normalized,W.colorSpace),vt=n.get(E),Ft=n.get(W);if(Ft.__renderTarget=E,!vt.__hasExternalTextures){let N=Math.max(1,E.width>>_t),K=Math.max(1,E.height>>_t);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,tt,N,K,E.depth,0,yt,Q,null):e.texImage2D(nt,_t,tt,N,K,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Ft.__webglTexture,0,Ie(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Ft.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ot=E.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,_t=x(E.stencilBuffer,nt),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(E),_t,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(E),_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,I)}else{let ot=E.textures;for(let nt=0;nt<ot.length;nt++){let _t=ot[nt],yt=r.convert(_t.format,_t.colorSpace),Q=r.convert(_t.type),tt=b(_t.internalFormat,yt,Q,_t.normalized,_t.colorSpace);xt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(E),tt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(I,E,W){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let _t=ot?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),ot?ft(E.depthTexture,0):et(E.depthTexture,0);let yt=nt.__webglTexture,Q=Ie(E),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=E.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Bi)xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,yt,0);else if(E.depthTexture.format===Vi)xt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=ot}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ot(E.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],I,0):Ot(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Kt(E.__webglDepthbuffer[ot],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Kt(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,E,W){let ot=n.get(I);E!==void 0&&mt(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&re(I)}function ue(I){let E=I.texture,W=n.get(I),ot=n.get(E);I.addEventListener("dispose",L),T(I);let nt=I.textures,_t=I.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,o.memory.textures++),_t){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=nt.length;Q<tt;Q++){let vt=n.get(nt[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let vt=r.convert(tt.format,tt.colorSpace),Ft=r.convert(tt.type),N=b(tt.internalFormat,vt,Ft,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),K=Ie(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)mt(W.__webglFramebuffer[Q][tt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else mt(W.__webglFramebuffer[Q],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=nt.length;Q<tt;Q++){let vt=nt[Q],Ft=n.get(vt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ft.__webglTexture),Xt(N,vt),mt(W.__webglFramebuffer,I,vt,i.COLOR_ATTACHMENT0+Q,N,0),w(vt)&&M(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),Xt(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)mt(W.__webglFramebuffer[tt],I,E,i.COLOR_ATTACHMENT0,Q,tt);else mt(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Q,0);w(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&re(I)}function O(I){let E=I.textures;for(let W=0,ot=E.length;W<ot;W++){let nt=E[W];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let _t=A(I),yt=n.get(nt).__webglTexture;e.bindTexture(_t,yt),M(_t),e.unbindTexture()}}}let nn=[];function fe(I){if(I.samples>0){if(xt(I)===!1){let E=I.textures,W=I.width,ot=I.height,nt=i.COLOR_BUFFER_BIT,_t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(I),Q=E.length>1;if(Q)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ft=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,nt,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ft=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ie(I){return Math.min(s.maxSamples,I.samples)}function xt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ye(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Jt(I,E){let W=I.colorSpace,ot=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==da&&W!==rs&&(xe.getTransfer(W)===Re?(ot!==ui||nt!==Jn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",W)),E}function ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=j,this.getTextureUnits=ut,this.setTextureUnits=Z,this.setTexture2D=et,this.setTexture2DArray=gt,this.setTexture3D=Dt,this.setTextureCube=ft,this.rebindTextures=Gt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt,this.dispose=k}function nb(i,t){function e(n,s=rs){let r,o=xe.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===zf)return i.RGB;if(n===ui)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===co)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Jc||n===$c||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===th||n===eh||n===nh||n===Za||n===ih)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===th)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eh)return r.COMPRESSED_R11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_h||n===vh||n===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_h)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===bh||n===Ja||n===Sh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sb=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:ib,fragmentShader:sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new ud,g={},v=e.getContextAttributes(),w=null,M=null,A=[],b=[],x=new rt,y=null,T=null,S=new Dn;S.viewport=new Me;let C=new Dn;C.viewport=new Me;let L=[S,C],P=new kc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let et=A[z];return et===void 0&&(et=new qr,A[z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(z){let et=A[z];return et===void 0&&(et=new qr,A[z]=et),et.getGripSpace()},this.getHand=function(z){let et=A[z];return et===void 0&&(et=new qr,A[z]=et),et.getHandSpace()};function V(z){let et=b.indexOf(z.inputSource);if(et===-1)return;let gt=A[et];gt!==void 0&&(gt.update(z.inputSource,z.frame,c||o),gt.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let z=0;z<A.length;z++){let et=b[z];et!==null&&(b[z]=null,A[z].disconnect(et))}D=null,k=null,m.reset();for(let z in g)delete g[z];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),T!==null){let z=T.camera;z.fov=T.fov,z.zoom=T.zoom,z.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Dt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?Vi:Bi,Dt=v.stencil?hr:Ti);let Nt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new $e(f.textureWidth,f.textureHeight,{format:ui,type:Jn,depthTexture:new ns(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new $e(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(z){for(let et=0;et<z.removed.length;et++){let gt=z.removed[et],Dt=b.indexOf(gt);Dt>=0&&(b[Dt]=null,A[Dt].disconnect(gt))}for(let et=0;et<z.added.length;et++){let gt=z.added[et],Dt=b.indexOf(gt);if(Dt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=b.length){b.push(gt),Dt=Nt;break}else if(b[Nt]===null){b[Nt]=gt,Dt=Nt;break}if(Dt===-1)break}let ft=A[Dt];ft&&ft.connect(gt)}}function H(z,et){et===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(et.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let et=z.near,gt=z.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),P.near=C.near=S.near=et,P.far=C.far=S.far=gt,(D!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,k=P.far),P.layers.mask=z.layers.mask|6,S.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Dt=z.parent,ft=P.cameras;H(P,Dt);for(let Nt=0;Nt<ft.length;Nt++)H(ft[Nt],Dt);P.projectionMatrix.copy(S.projectionMatrix),P.projectionMatrixInverse.copy(S.projectionMatrixInverse),T===null&&z.isPerspectiveCamera&&(T={camera:z,fov:z.fov,zoom:z.zoom}),j(z,P,Dt)};function j(z,et,gt){gt===null?z.matrix.copy(et.matrixWorld):(z.matrix.copy(gt.matrixWorld),z.matrix.invert(),z.matrix.multiply(et.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(et.projectionMatrix),z.projectionMatrixInverse.copy(et.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=pc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(z){return g[z]};let ut=null;function Z(z,et){if(h=et.getViewerPose(c||o),p=et,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;gt.length!==P.cameras.length&&(P.cameras.length=0,Dt=!0);for(let Pt=0;Pt<gt.length;Pt++){let Xt=gt[Pt],ce=null;if(d!==null)ce=d.getViewport(Xt);else{let pt=u.getViewSubImage(f,Xt);ce=pt.viewport,Pt===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let it=L[Pt];it===void 0&&(it=new Dn,it.layers.enable(Pt),it.viewport=new Me,L[Pt]=it),it.matrix.fromArray(Xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ce.x,ce.y,ce.width,ce.height),Pt===0&&(P.matrix.copy(it.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Dt===!0&&P.cameras.push(it)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Pt=u.getDepthInformation(gt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<gt.length;Pt++){let Xt=gt[Pt].camera;if(Xt){let ce=g[Xt];ce||(ce=new Ea,g[Xt]=ce);let it=u.getCameraImage(Xt);ce.sourceTexture=it}}}}for(let gt=0;gt<A.length;gt++){let Dt=b[gt],ft=A[gt];Dt!==null&&ft!==void 0&&ft.update(Dt,et,c||o)}ut&&ut(z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let st=new ig;st.setAnimationLoop(Z),this.setAnimationLoop=function(z){ut=z},this.dispose=function(){}}},rb=new te,dg=new ne;dg.set(-1,0,0,0,1,0,0,0,1);function ob(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(rb.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ab(i,t,e,n){let s={},r={};function o(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,w){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),M=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,x=M.length;b<x;b++){let y=M[b];if(Array.isArray(y))for(let T=0,S=y.length;T<S;T++)h(y[T],b,T,A);else h(y,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,A){if(f(v,w,M,A)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let T=0;T<x.length;T++){let S=x[T],C=_(S,!0);u(S,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function f(v,w,M,A){let b=v.value,x=w+"_"+M;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let y=A[x],T=!1;for(let S=0;S<b.length;S++)d(b[S],y,S)===!0&&(T=!0);return T}return d(b,A,x)}function d(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let A=w[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let w=v.uniforms,M=0,A=16;for(let x=0,y=w.length;x<y;x++){let T=Array.isArray(w[x])?w[x]:[w[x]];for(let S=0,C=T.length;S<C;S++){let L=T[S],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(w[x])||Array.isArray(L.value),k=M;for(let F=0,Y=P.length;F<Y;F++){let H=P[F],j=_(H,D),ut=M%A,Z=ut%j.boundary,st=ut+Z;M+=Z,st!==0&&A-st<j.storage&&(M+=A-st),F===0&&(k=M),M+=j.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let b=M%A;return b>0&&(M+=A-b),v.__size=M,v.__cache={},this}function _(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function cb(){return Wi===null&&(Wi=new wi(lb,16,16,Ds,hn),Wi.name="DFG_LUT",Wi.minFilter=on,Wi.magFilter=on,Wi.wrapS=Fi,Wi.wrapT=Fi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Ph=class{constructor(t={}){let{canvas:e=b0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Yc,qc,Xc]),g=new Set([Jn,Ti,lo,hr,Vc,Wc]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,L=null,P=null,D=null,k=null;this._outputColorSpace=bn;let V=0,F=0,Y=null,H=-1,j=null,ut=new Me,Z=new Me,st=null,z=new Et(0),et=0,gt=e.width,Dt=e.height,ft=1,Nt=null,Ut=null,Pt=new Me(0,0,gt,Dt),Xt=new Me(0,0,gt,Dt),ce=!1,it=new Es,pt=new _c,ct=!1,Tt=!1,mt=new te,Kt=new U,Ot=new Me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ue(){return Y===null?ft:1}let O=n;function nn(R,B){return e.getContext(R,B)}let fe,Ie,xt,Ye,Jt,ee,I,E,W,ot,nt,_t,yt,Q,tt,vt,Ft,N,K,at,dt,St,At;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),O===null){let B="webgl2";if(O=nn(B,R),O===null)throw nn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),$t("WebGLRenderer: "+R.message),R}function jt(){fe=new yM(O),fe.init(),dt=new nb(O,fe),Ie=new cM(O,fe,t,dt),xt=new tb(O,fe),Ie.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),P=O.createFramebuffer(),D=O.createFramebuffer(),k=O.createFramebuffer(),Ye=new SM(O),Jt=new z2,ee=new eb(O,fe,xt,Jt,Ie,dt,Ye),I=new vM(S),E=new b_(O),St=new aM(O,E),W=new MM(O,E,Ye,St),ot=new TM(O,W,E,St,Ye),N=new wM(O,Ie,ee),tt=new hM(Jt),nt=new k2(S,I,fe,Ie,St,tt),_t=new ob(S,Jt),yt=new G2,Q=new Z2(fe),Ft=new oM(S,I,xt,ot,p,l),vt=new Q2(S,ot,Ie),At=new ab(O,Ye,Ie,xt),K=new lM(O,fe,Ye),at=new bM(O,fe,Ye),Ye.programs=nt.programs,S.capabilities=Ie,S.extensions=fe,S.properties=Jt,S.renderLists=yt,S.shadowMap=vt,S.state=xt,S.info=Ye}_!==Jn&&(T=new AM(_,e.width,e.height,a,s,r));let lt=new fd(S,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(R){R===void 0||R===ft||(ft=R,this.setSize(gt,Dt,!1))},this.getSize=function(R){return R.set(gt,Dt)},this.setSize=function(R,B,J=!0){if(lt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=R,Dt=B,e.width=Math.floor(R*ft),e.height=Math.floor(B*ft),J===!0&&(e.style.width=R+"px",e.style.height=B+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(gt*ft,Dt*ft).floor()},this.setDrawingBufferSize=function(R,B,J){gt=R,Dt=B,ft=J,e.width=Math.floor(R*J),e.height=Math.floor(B*J),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(_===Jn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(Pt)},this.setViewport=function(R,B,J,X){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,B,J,X),xt.viewport(ut.copy(Pt).multiplyScalar(ue()).round())},this.getScissor=function(R){return R.copy(Xt)},this.setScissor=function(R,B,J,X){R.isVector4?Xt.set(R.x,R.y,R.z,R.w):Xt.set(R,B,J,X),xt.scissor(Z.copy(Xt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){xt.setScissorTest(ce=R)},this.setOpaqueSort=function(R){Nt=R},this.setTransparentSort=function(R){Ut=R},this.getClearColor=function(R){return R.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,J=!0){let X=0;if(R){let q=!1;if(Y!==null){let Mt=Y.texture.format;q=m.has(Mt)}if(q){let Mt=Y.texture.type,Bt=g.has(Mt),bt=Ft.getClearColor(),It=Ft.getClearAlpha(),qt=bt.r,Qt=bt.g,ge=bt.b;Bt?(v[0]=qt,v[1]=Qt,v[2]=ge,v[3]=It,O.clearBufferuiv(O.COLOR,0,v)):(w[0]=qt,w[1]=Qt,w[2]=ge,w[3]=It,O.clearBufferiv(O.COLOR,0,w))}else X|=O.COLOR_BUFFER_BIT}B&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),T!==null&&T.dispose(),Ft.dispose(),yt.dispose(),Q.dispose(),ee.dispose(),Jt.dispose(),I.dispose(),ot.dispose(),W.dispose(),St.dispose(),At.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Wp),lt.removeEventListener("sessionend",Xp),Xs.stop()};function se(R){R.preventDefault(),ga("WebGLRenderer: Context Lost."),C=!0}function Ht(){ga("WebGLRenderer: Context Restored."),C=!1;let R=Ye.autoReset,B=vt.enabled,J=vt.autoUpdate,X=vt.needsUpdate,q=vt.type;jt(),Ye.autoReset=R,vt.enabled=B,vt.autoUpdate=J,vt.needsUpdate=X,vt.type=q}function Rt(R){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let B=R.target;B.removeEventListener("dispose",oe),sn(B)}function sn(R){mi(R),Jt.remove(R)}function mi(R){let B=Jt.get(R).programs;B!==void 0&&(B.forEach(function(J){nt.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,J,X,q,Mt){B===null&&(B=re);let Bt=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=ex(R,B,J,X,q);xt.setMaterial(X,Bt);let It=J.index,qt=1;if(X.wireframe===!0){if(It=W.getWireframeAttribute(J),It===void 0)return;qt=2}let Qt=J.drawRange,ge=J.attributes.position,zt=Qt.start*qt,de=(Qt.start+Qt.count)*qt;Mt!==null&&(zt=Math.max(zt,Mt.start*qt),de=Math.min(de,(Mt.start+Mt.count)*qt)),It!==null?(zt=Math.max(zt,0),de=Math.min(de,It.count)):ge!=null&&(zt=Math.max(zt,0),de=Math.min(de,ge.count));let Ze=de-zt;if(Ze<0||Ze===1/0)return;St.setup(q,X,bt,J,It);let Ne,Pe=K;if(It!==null&&(Ne=E.get(It),Pe=at,Pe.setIndex(Ne)),q.isMesh)X.wireframe===!0?(xt.setLineWidth(X.wireframeLinewidth*ue()),Pe.setMode(O.LINES)):Pe.setMode(O.TRIANGLES);else if(q.isLine){let Cn=X.linewidth;Cn===void 0&&(Cn=1),xt.setLineWidth(Cn*ue()),q.isLineSegments?Pe.setMode(O.LINES):q.isLineLoop?Pe.setMode(O.LINE_LOOP):Pe.setMode(O.LINE_STRIP)}else q.isPoints?Pe.setMode(O.POINTS):q.isSprite&&Pe.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Cn=q._multiDrawStarts,kt=q._multiDrawCounts,Hn=q._multiDrawCount,Te=It?E.get(It).bytesPerElement:1,qs=Jt.get(X).currentProgram.getUniforms();for(let In=0;In<Hn;In++)qs.setValue(O,"_gl_DrawID",In),Pe.render(Cn[In]/Te,kt[In])}else if(q.isInstancedMesh)Pe.renderInstances(zt,Ze,q.count);else if(J.isInstancedBufferGeometry){let Cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,kt=Math.min(J.instanceCount,Cn);Pe.renderInstances(zt,Ze,kt)}else Pe.render(zt,Ze)};function Vp(R,B,J,X){L!==null&&R.isNodeMaterial&&L.setObject(X,R),ct===!0&&tt.setState(R,J,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,Ko(R,B,X),R.side=Ps,R.needsUpdate=!0,Ko(R,B,X),R.side=ze):Ko(R,B,X)}this.compile=function(R,B,J=null){J===null&&(J=R),L!==null&&L.renderStart(R,B,J),b=Q.get(J),b.init(B),y.push(b),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),R!==J&&R.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Tt=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,Tt),ct===!0&&tt.setGlobalState(this.clippingPlanes,B),L!==null&&vt.render(b.state.shadowsArray,J,B);let X=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Bt=0;Bt<Mt.length;Bt++){let bt=Mt[Bt];Vp(bt,J,B,q),X.add(bt)}else Vp(Mt,J,B,q),X.add(Mt)}),b=y.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(R,B,J=null){let X=this.compile(R,B,J);return new Promise(q=>{function Mt(){if(X.forEach(function(Bt){let It=Jt.get(Bt).currentProgram;(It===void 0||It.isReady())&&X.delete(Bt)}),X.size===0){q(R);return}setTimeout(Mt,10)}fe.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Cu=null;function Q1(R){Cu&&Cu(R)}function Wp(){Xs.stop()}function Xp(){Xs.start()}let Xs=new ig;Xs.setAnimationLoop(Q1),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(R){Cu=R,lt.setAnimationLoop(R),R===null?Xs.stop():Xs.start()},lt.addEventListener("sessionstart",Wp),lt.addEventListener("sessionend",Xp),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,B);let J=lt.enabled===!0&&lt.isPresenting===!0,X=T!==null&&(Y===null||J)&&T.begin(S,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(S,R,B,Y),b=Q.get(R,y.length),b.init(B),b.state.textureUnits=ee.getTextureUnits(),y.push(b),mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pt.setFromArrayCamera(B):it.setFromProjectionMatrix(mt,ai,B.reversedDepth),Tt=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,Tt),A=yt.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Bt=S.xr.getDepthSensingMesh();Bt!==null&&Iu(Bt,B,-1/0,S.sortObjects)}Iu(R,B,0,S.sortObjects),A.finish(),L!==null&&L.updateLights(b.state.lightsArray),S.sortObjects===!0&&A.sort(Nt,Ut),Gt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Gt&&Ft.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&tt.beginShadows();let q=b.state.shadowsArray;if(vt.render(q,R,B),ct===!0&&tt.endShadows(),(X&&T.hasRenderPass())===!1){let Bt=A.opaque,bt=A.transmissive;if(b.setupLights(),B.isArrayCamera){let It=B.cameras;if(bt.length>0)for(let qt=0,Qt=It.length;qt<Qt;qt++){let ge=It[qt];Yp(Bt,bt,R,ge)}Gt&&Ft.render(R);for(let qt=0,Qt=It.length;qt<Qt;qt++){let ge=It[qt];qp(A,R,ge,ge.viewport)}}else bt.length>0&&Yp(Bt,bt,R,B),Gt&&Ft.render(R),qp(A,R,B)}Y!==null&&F===0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y)),X&&T.end(S),R.isScene===!0&&R.onAfterRender(S,R,B),St.resetDefaultState(),H=-1,j=null,y.pop(),y.length>0?(b=y[y.length-1],ee.setTextureUnits(b.state.textureUnits),ct===!0&&tt.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,L!==null&&L.renderEnd()};function Iu(R,B,J,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Bt=B.isArrayCamera?pt:it;if(!R.frustumCulled||R.intersectsFrustum(Bt)){X&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(mt);let bt=ot.update(R),It=R.material;It.visible&&A.push(R,bt,It,J,Ot.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Bt=B.isArrayCamera?pt:it;if(!R.frustumCulled||R.intersectsFrustum(Bt)){let bt=ot.update(R),It=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(mt)),Array.isArray(It)){let qt=bt.groups;for(let Qt=0,ge=qt.length;Qt<ge;Qt++){let zt=qt[Qt],de=It[zt.materialIndex];de&&de.visible&&A.push(R,bt,de,J,Ot.z,zt,B)}}else It.visible&&A.push(R,bt,It,J,Ot.z,null,B)}}}let Mt=R.children;for(let Bt=0,bt=Mt.length;Bt<bt;Bt++)Iu(Mt[Bt],B,J,X)}function qp(R,B,J,X){let{opaque:q,transmissive:Mt,transparent:Bt}=R;b.setupLightsView(J),ct===!0&&tt.setGlobalState(S.clippingPlanes,J),X&&xt.viewport(ut.copy(X)),q.length>0&&Sl(q,B,J),Mt.length>0&&Sl(Mt,B,J),Bt.length>0&&Sl(Bt,B,J),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Yp(R,B,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let zt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new $e(1,1,{generateMipmaps:!0,type:zt?hn:Jn,minFilter:Gi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[X.id],Bt=X.viewport||ut;Mt.setSize(Bt.z*S.transmissionResolutionScale,Bt.w*S.transmissionResolutionScale);let bt=S.getRenderTarget(),It=S.getActiveCubeFace(),qt=S.getActiveMipmapLevel();S.setRenderTarget(Mt),S.getClearColor(z),et=S.getClearAlpha(),et<1&&S.setClearColor(16777215,.5),S.clear(),Gt&&Ft.render(J);let Qt=S.toneMapping;S.toneMapping=hi;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),ct===!0&&tt.setGlobalState(S.clippingPlanes,X),Sl(R,J,X),ee.updateMultisampleRenderTarget(Mt),ee.updateRenderTargetMipmap(Mt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ze=B.length;de<Ze;de++){let Ne=B[de],{object:Pe,geometry:Cn,material:kt,group:Hn}=Ne;if(kt.side===ze&&Pe.layers.test(X.layers)){let Te=kt.side;kt.side=wn,kt.needsUpdate=!0,Zp(Pe,J,X,Cn,kt,Hn),kt.side=Te,kt.needsUpdate=!0,zt=!0}}zt===!0&&(ee.updateMultisampleRenderTarget(Mt),ee.updateRenderTargetMipmap(Mt))}S.setRenderTarget(bt,It,qt),S.setClearColor(z,et),ge!==void 0&&(X.viewport=ge),S.toneMapping=Qt}function Sl(R,B,J){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Mt=R.length;q<Mt;q++){let Bt=R[q],{object:bt,geometry:It,group:qt}=Bt,Qt=Bt.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),bt.layers.test(J.layers)&&Zp(bt,B,J,It,Qt,qt)}}function Zp(R,B,J,X,q,Mt){L!==null&&q.isNodeMaterial&&L.setObject(R,q),R.onBeforeRender(S,B,J,X,q,Mt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(S,B,J,X,R,Mt),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,S.renderBufferDirect(J,B,X,q,R,Mt),q.side=Ps,q.needsUpdate=!0,S.renderBufferDirect(J,B,X,q,R,Mt),q.side=ze):S.renderBufferDirect(J,B,X,q,R,Mt),R.onAfterRender(S,B,J,X,q,Mt)}function Jp(R){let B=0;for(let J of R)J.texture!==null&&B++;return B}function Ko(R,B,J){B.isScene!==!0&&(B=re);let X=Jt.get(R),q=b.state.lights,Mt=b.state.shadowsArray,Bt=q.state.version,bt=nt.getParameters(R,q.state,Mt,B,J,b.state.lightProbeGridArray),It=nt.getProgramCacheKey(bt),qt=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=I.get(R.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",oe),qt=new Map,X.programs=qt,X.programVariants=new Map);let ge=qt.get(It);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===Bt)return Kp(R,bt),ge}else bt.uniforms=nt.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,J,bt),R.onBeforeCompile(bt,S),ge=nt.acquireProgram(bt,It),qt.set(It,ge),X.uniforms=bt.uniforms;let zt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=tt.uniform),Kp(R,bt),X.needsLights=ix(R),X.lightsStateVersion=Bt,X.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Jp(b.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function tx(R,B,J,X,q){let Mt=Jt.get(R),Bt=Mt.currentProgram.id+","+X+","+q,bt=Mt.programVariants.get(Bt);return bt===void 0?(bt=Ko(R,B,J),Mt.programVariants.set(Bt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=q),bt}function $p(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=ho.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Kp(R,B){let J=Jt.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function ex(R,B,J,X,q){B.isScene!==!0&&(B=re),ee.resetTextureUnits();let Mt=B.fog,Bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,bt=Y===null?S.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:xe.workingColorSpace,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qt=I.get(X.envMap||Bt,It),Qt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ge=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,Ze=!!J.morphAttributes.color,Ne=hi;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ne=S.toneMapping);let Pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Cn=Pe!==void 0?Pe.length:0,kt=Jt.get(X),Hn=b.state.lights;if(ct===!0&&(Tt===!0||R!==j)){let Be=R===j&&X.id===H;tt.setState(X,R,Be)}let Te=!1,qs=!1;X.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Hn.state.version||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==qt||X.fog===!0&&kt.fog!==Mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==tt.numPlanes||kt.numIntersection!==tt.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==ge||kt.morphTargets!==zt||kt.morphNormals!==de||kt.morphColors!==Ze||kt.morphTargetsCount!==Cn||kt.numLightProbeGrids!==Jp(b.state.lightProbeGridArray)?Te=!0:(kt.outputColorSpace!==bt||kt.toneMapping!==Ne)&&(qs=!0):(Te=!0,kt.__version=X.version);let In=kt.currentProgram;(Te===!0||qs===!0)&&(In=qs===!0?tx(X,B,q,bt,Ne):Ko(X,B,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,In,kt));let wl=!1,vs=!1,Ys=!1,ye=In.getUniforms(),_n=kt.uniforms;if(xt.useProgram(In.program)&&(wl=!0,vs=!0,Ys=!0),X.id!==H&&(H=X.id,vs=!0),wl||j!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(O,"projectionMatrix",R.projectionMatrix),ye.setValue(O,"viewMatrix",R.matrixWorldInverse);let cn=ye.map.cameraPosition;cn!==void 0&&cn.setValue(O,Kt.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&ye.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ye.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,vs=!0,Ys=!0)}if(kt.needsLights&&(Hn.state.sunShadowMap.length>0&&ye.setValue(O,"sunShadowMap",Hn.state.sunShadowMap,ee),Hn.state.directionalShadowMap.length>0&&ye.setValue(O,"directionalShadowMap",Hn.state.directionalShadowMap,ee),Hn.state.spotShadowMap.length>0&&ye.setValue(O,"spotShadowMap",Hn.state.spotShadowMap,ee),Hn.state.pointShadowMap.length>0&&ye.setValue(O,"pointShadowMap",Hn.state.pointShadowMap,ee)),q.isSkinnedMesh){ye.setOptional(O,q,"bindMatrix"),ye.setOptional(O,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ye.setValue(O,"boneTexture",Be.boneTexture,ee))}q.isBatchedMesh&&(ye.setOptional(O,q,"batchingTexture"),ye.setValue(O,"batchingTexture",q._matricesTexture,ee),ye.setOptional(O,q,"batchingIdTexture"),ye.setValue(O,"batchingIdTexture",q._indirectTexture,ee),ye.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ye.setValue(O,"batchingColorTexture",q._colorsTexture,ee));let gi=J.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&N.update(q,J,In),(vs||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,ye.setValue(O,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(_n.envMapIntensity.value=B.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=cb()),vs){if(ye.setValue(O,"toneMappingExposure",S.toneMappingExposure),kt.needsLights&&nx(_n,Ys),Mt&&X.fog===!0&&_t.refreshFogUniforms(_n,Mt),_t.refreshMaterialUniforms(_n,X,ft,Dt,b.state.transmissionRenderTarget[R.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Be=M,cn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Be.textures[cn]=Di.texture,Be.min[cn]=Di.boundingBox.min,Be.max[cn]=Di.boundingBox.max,Be.resolution[cn]=Di.resolution,Be.intensity[cn]=Di.intensity,cn++);for(let Di in Be)Be[Di].length=cn;_n.probesSH.value=Be.textures,_n.probesMin.value=Be.min,_n.probesMax.value=Be.max,_n.probesResolution.value=Be.resolution,_n.probesIntensity.value=Be.intensity}ho.upload(O,$p(kt),_n,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ho.upload(O,$p(kt),_n,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ye.setValue(O,"center",q.center),ye.setValue(O,"modelViewMatrix",q.modelViewMatrix),ye.setValue(O,"normalMatrix",q.normalMatrix),ye.setValue(O,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Be=X.uniformsGroups;for(let cn=0,Di=Be.length;cn<Di;cn++){let Qp=Be[cn];At.update(Qp,In),At.bind(Qp,In)}}return In}function nx(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ix(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,B,J){let X=Jt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Jt.get(R.texture).__webglTexture=B,Jt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let J=Jt.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){Y=R,V=B,F=J;let X=null,q=!1,Mt=!1;if(R){let bt=Jt.get(R);if(bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,bt.__webglFramebuffer),ut.copy(R.viewport),Z.copy(R.scissor),st=R.scissorTest,xt.viewport(ut),xt.scissor(Z),xt.setScissorTest(st),H=-1;return}else if(bt.__webglFramebuffer===void 0)ee.setupRenderTarget(R);else if(bt.__hasExternalTextures)ee.rebindTextures(R,Jt.get(R.texture).__webglTexture,Jt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qt=R.depthTexture;if(bt.__boundDepthTexture!==Qt){if(Qt!==null&&Jt.has(Qt)&&(R.width!==Qt.image.width||R.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let qt=Jt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?X=qt[B][J]:X=qt[B],q=!0):R.samples>0&&ee.useMultisampledRTT(R)===!1?X=Jt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[J]:X=qt,ut.copy(R.viewport),Z.copy(R.scissor),st=R.scissorTest}else ut.copy(Pt).multiplyScalar(ft).round(),Z.copy(Xt).multiplyScalar(ft).round(),st=ce;if(J!==0&&(X=P),xt.bindFramebuffer(O.FRAMEBUFFER,X)&&xt.drawBuffers(R,X),xt.viewport(ut),xt.scissor(Z),xt.setScissorTest(st),q){let bt=Jt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,J)}else if(Mt){let bt=B;for(let It=0;It<R.textures.length;It++){let qt=Jt.get(R.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,qt.__webglTexture,J,bt)}}else if(R!==null&&J!==0){let bt=Jt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,J)}H=-1};function jp(R){let B=Jt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Ie.textureFormatReadable(R.format),B.__typeReadable=Ie.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,J,X,q,Mt,Bt,bt=0){if(!(R&&R.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It){let qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let Qt=R.textures[bt],ge=Qt.format,zt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let de=jp(Qt);if(de.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&J>=0&&J<=R.height-q&&O.readPixels(B,J,X,q,dt.convert(ge),dt.convert(zt),Mt)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,B,J,X,q,Mt,Bt,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Jt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It)if(B>=0&&B<=R.width-X&&J>=0&&J<=R.height-q){let qt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let Qt=R.textures[bt],ge=Qt.format,zt=Qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let de=jp(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.bufferData(O.PIXEL_PACK_BUFFER,Mt.byteLength,O.STREAM_READ),O.readPixels(B,J,X,q,dt.convert(ge),dt.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,qt);let Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await w0(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ze),O.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,J=0){let X=Math.pow(2,-J),q=Math.floor(R.image.width*X),Mt=Math.floor(R.image.height*X),Bt=B!==null?B.x:0,bt=B!==null?B.y:0;ee.setTexture2D(R,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Bt,bt,q,Mt),xt.unbindTexture()},this.copyTextureToTexture=function(R,B,J=null,X=null,q=0,Mt=0){let Bt,bt,It,qt,Qt,ge,zt,de,Ze,Ne=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(J!==null)Bt=J.max.x-J.min.x,bt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,Qt=J.min.y,ge=J.isBox3?J.min.z:0;else{let ye=Math.pow(2,-q);Bt=Math.floor(R.width*ye),bt=Math.floor(R.height*ye),R.isDataArrayTexture?It=Ne.depth:R.isData3DTexture?It=Math.floor(Ne.depth*ye):It=1,qt=0,Qt=0,ge=0}X!==null?(zt=X.x,de=X.y,Ze=X.z):(zt=0,de=0,Ze=0);let Pe=dt.convert(B.format),Cn=dt.convert(B.type),kt;B.isData3DTexture?(ee.setTexture3D(B,0),kt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),kt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),kt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Hn=xt.getParameter(O.UNPACK_ROW_LENGTH),Te=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),qs=xt.getParameter(O.UNPACK_SKIP_PIXELS),In=xt.getParameter(O.UNPACK_SKIP_ROWS),wl=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let vs=R.isDataArrayTexture||R.isData3DTexture,Ys=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let ye=Jt.get(R),_n=Jt.get(B),gi=Jt.get(ye.__renderTarget),Be=Jt.get(_n.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let cn=0;cn<It;cn++)vs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,q,ge+cn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.get(B).__webglTexture,Mt,Ze+cn)),O.blitFramebuffer(qt,Qt,qt+Bt,Qt+bt,zt,de,zt+Bt,de+bt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Jt.has(R)){let ye=Jt.get(R),_n=Jt.get(B);xt.bindFramebuffer(O.READ_FRAMEBUFFER,D),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let gi=0;gi<It;gi++)vs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.__webglTexture,q,ge+gi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,q),Ys?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_n.__webglTexture,Mt,Ze+gi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_n.__webglTexture,Mt),q!==0?O.blitFramebuffer(qt,Qt,qt+Bt,Qt+bt,zt,de,zt+Bt,de+bt,O.COLOR_BUFFER_BIT,O.NEAREST):Ys?O.copyTexSubImage3D(kt,Mt,zt,de,Ze+gi,qt,Qt,Bt,bt):O.copyTexSubImage2D(kt,Mt,zt,de,qt,Qt,Bt,bt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ys?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(kt,Mt,zt,de,Ze,Bt,bt,It,Pe,Cn,Ne.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(kt,Mt,zt,de,Ze,Ne.width,Ne.height,It,Pe,Ne.data):O.texSubImage3D(kt,Mt,zt,de,Ze,Bt,bt,It,Pe,Cn,Ne):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Mt,zt,de,Bt,bt,Pe,Cn,Ne.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Mt,zt,de,Ne.width,Ne.height,Pe,Ne.data):O.texSubImage2D(O.TEXTURE_2D,Mt,zt,de,Bt,bt,Pe,Cn,Ne);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Hn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,qs),xt.pixelStorei(O.UNPACK_SKIP_ROWS,In),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,wl),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(kt),xt.unbindTexture()},this.initRenderTarget=function(R){Jt.get(R).__webglFramebuffer===void 0&&ee.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ee.setTextureCube(R,0):R.isData3DTexture?ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ee.setTexture2DArray(R,0):ee.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){V=0,F=0,Y=null,xt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var mo=function(i,t){let s=i,r=Qa[t],o=null,a=0,l=null,c=[],h={},u=function(x,y){a=s*4+17,o=(function(T){let S=new Array(T);for(let C=0;C<T;C+=1){S[C]=new Array(T);for(let L=0;L<T;L+=1)S[C][L]=null}return S})(a),f(0,0),f(a-7,0),f(0,a-7),_(),p(),g(x,y),s>=7&&m(x),l==null&&(l=M(s,r,c)),v(l,y)},f=function(x,y){for(let T=-1;T<=7;T+=1)if(!(x+T<=-1||a<=x+T))for(let S=-1;S<=7;S+=1)y+S<=-1||a<=y+S||(0<=T&&T<=6&&(S==0||S==6)||0<=S&&S<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=S&&S<=4?o[x+T][y+S]=!0:o[x+T][y+S]=!1)},d=function(){let x=0,y=0;for(let T=0;T<8;T+=1){u(!0,T);let S=Us.getLostPoint(h);(T==0||x>S)&&(x=S,y=T)}return y},p=function(){for(let x=8;x<a-8;x+=1)o[x][6]==null&&(o[x][6]=x%2==0);for(let x=8;x<a-8;x+=1)o[6][x]==null&&(o[6][x]=x%2==0)},_=function(){let x=Us.getPatternPosition(s);for(let y=0;y<x.length;y+=1)for(let T=0;T<x.length;T+=1){let S=x[y],C=x[T];if(o[S][C]==null)for(let L=-2;L<=2;L+=1)for(let P=-2;P<=2;P+=1)L==-2||L==2||P==-2||P==2||L==0&&P==0?o[S+L][C+P]=!0:o[S+L][C+P]=!1}},m=function(x){let y=Us.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let S=!x&&(y>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=S}for(let T=0;T<18;T+=1){let S=!x&&(y>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=S}},g=function(x,y){let T=r<<3|y,S=Us.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let L=!x&&(S>>C&1)==1;C<6?o[C][8]=L:C<8?o[C+1][8]=L:o[a-15+C][8]=L}for(let C=0;C<15;C+=1){let L=!x&&(S>>C&1)==1;C<8?o[8][a-C-1]=L:C<9?o[8][15-C-1+1]=L:o[8][15-C-1]=L}o[a-8][8]=!x},v=function(x,y){let T=-1,S=a-1,C=7,L=0,P=Us.getMaskFunction(y);for(let D=a-1;D>0;D-=2)for(D==6&&(D-=1);;){for(let k=0;k<2;k+=1)if(o[S][D-k]==null){let V=!1;L<x.length&&(V=(x[L]>>>C&1)==1),P(S,D-k)&&(V=!V),o[S][D-k]=V,C-=1,C==-1&&(L+=1,C=7)}if(S+=T,S<0||a<=S){S-=T,T=-T;break}}},w=function(x,y){let T=0,S=0,C=0,L=new Array(y.length),P=new Array(y.length);for(let F=0;F<y.length;F+=1){let Y=y[F].dataCount,H=y[F].totalCount-Y;S=Math.max(S,Y),C=Math.max(C,H),L[F]=new Array(Y);for(let st=0;st<L[F].length;st+=1)L[F][st]=255&x.getBuffer()[st+T];T+=Y;let j=Us.getErrorCorrectPolynomial(H),Z=tl(L[F],j.getLength()-1).mod(j);P[F]=new Array(j.getLength()-1);for(let st=0;st<P[F].length;st+=1){let z=st+Z.getLength()-P[F].length;P[F][st]=z>=0?Z.getAt(z):0}}let D=0;for(let F=0;F<y.length;F+=1)D+=y[F].totalCount;let k=new Array(D),V=0;for(let F=0;F<S;F+=1)for(let Y=0;Y<y.length;Y+=1)F<L[Y].length&&(k[V]=L[Y][F],V+=1);for(let F=0;F<C;F+=1)for(let Y=0;Y<y.length;Y+=1)F<P[Y].length&&(k[V]=P[Y][F],V+=1);return k},M=function(x,y,T){let S=pg.getRSBlocks(x,y),C=mg();for(let P=0;P<T.length;P+=1){let D=T[P];C.put(D.getMode(),4),C.put(D.getLength(),Us.getLengthInBits(D.getMode(),x)),D.write(C)}let L=0;for(let P=0;P<S.length;P+=1)L+=S[P].dataCount;if(C.getLengthInBits()>L*8)throw"code length overflow. ("+C.getLengthInBits()+">"+L*8+")";for(C.getLengthInBits()+4<=L*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=L*8||(C.put(236,8),C.getLengthInBits()>=L*8));)C.put(17,8);return w(C,S)};h.addData=function(x,y){y=y||"Byte";let T=null;switch(y){case"Numeric":T=hb(x);break;case"Alphanumeric":T=ub(x);break;case"Byte":T=fb(x);break;case"Kanji":T=db(x);break;default:throw"mode:"+y}c.push(T),l=null},h.isDark=function(x,y){if(x<0||a<=x||y<0||a<=y)throw x+","+y;return o[x][y]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let x=1;for(;x<40;x++){let y=pg.getRSBlocks(x,r),T=mg();for(let C=0;C<c.length;C++){let L=c[C];T.put(L.getMode(),4),T.put(L.getLength(),Us.getLengthInBits(L.getMode(),x)),L.write(T)}let S=0;for(let C=0;C<y.length;C++)S+=y[C].dataCount;if(T.getLengthInBits()<=S*8)break}s=x}u(!1,d())},h.createTableTag=function(x,y){x=x||2,y=typeof y>"u"?x*4:y;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+y+"px;",T+='">',T+="<tbody>";for(let S=0;S<h.getModuleCount();S+=1){T+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+x+"px;",T+=" height: "+x+"px;",T+=" background-color: ",T+=h.isDark(S,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},h.createSvgTag=function(x,y,T,S){let C={};typeof arguments[0]=="object"&&(C=arguments[0],x=C.cellSize,y=C.margin,T=C.alt,S=C.title),x=x||2,y=typeof y>"u"?x*4:y,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let L=h.getModuleCount()*x+y*2,P,D,k,V,F="",Y;for(Y="l"+x+",0 0,"+x+" -"+x+",0 0,-"+x+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=C.scalable?"":' width="'+L+'px" height="'+L+'px"',F+=' viewBox="0 0 '+L+" "+L+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=S.text||T.text?' role="img" aria-labelledby="'+A([S.id,T.id].join(" ").trim())+'"':"",F+=">",F+=S.text?'<title id="'+A(S.id)+'">'+A(S.text)+"</title>":"",F+=T.text?'<description id="'+A(T.id)+'">'+A(T.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',k=0;k<h.getModuleCount();k+=1)for(V=k*x+y,P=0;P<h.getModuleCount();P+=1)h.isDark(k,P)&&(D=P*x+y,F+="M"+D+","+V+Y);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},h.createDataURL=function(x,y){x=x||2,y=typeof y>"u"?x*4:y;let T=h.getModuleCount()*x+y*2,S=y,C=T-y;return xb(T,T,function(L,P){if(S<=L&&L<C&&S<=P&&P<C){let D=Math.floor((L-S)/x),k=Math.floor((P-S)/x);return h.isDark(k,D)?0:1}else return 1})},h.createImgTag=function(x,y,T){x=x||2,y=typeof y>"u"?x*4:y;let S=h.getModuleCount()*x+y*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(x,y),C+='"',C+=' width="',C+=S,C+='"',C+=' height="',C+=S,C+='"',T&&(C+=' alt="',C+=A(T),C+='"'),C+="/>",C};let A=function(x){let y="";for(let T=0;T<x.length;T+=1){let S=x.charAt(T);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},b=function(x){x=typeof x>"u"?2:x;let T=h.getModuleCount()*1+x*2,S=x,C=T-x,L,P,D,k,V,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(L=0;L<T;L+=2){for(D=Math.floor((L-S)/1),k=Math.floor((L+1-S)/1),P=0;P<T;P+=1)V="\u2588",S<=P&&P<C&&S<=L&&L<C&&h.isDark(D,Math.floor((P-S)/1))&&(V=" "),S<=P&&P<C&&S<=L+1&&L+1<C&&h.isDark(k,Math.floor((P-S)/1))?V+=" ":V+="\u2588",H+=x<1&&L+1>=C?Y[V]:F[V];H+=`
`}return T%2&&x>0?H.substring(0,H.length-T-1)+Array(T+1).join("\u2580"):H.substring(0,H.length-1)};return h.createASCII=function(x,y){if(x=x||1,x<2)return b(y);x-=1,y=typeof y>"u"?x*2:y;let T=h.getModuleCount()*x+y*2,S=y,C=T-y,L,P,D,k,V=Array(x+1).join("\u2588\u2588"),F=Array(x+1).join("  "),Y="",H="";for(L=0;L<T;L+=1){for(D=Math.floor((L-S)/x),H="",P=0;P<T;P+=1)k=1,S<=P&&P<C&&S<=L&&L<C&&h.isDark(D,Math.floor((P-S)/x))&&(k=0),H+=k?V:F;for(D=0;D<x;D+=1)Y+=H+`
`}return Y.substring(0,Y.length-1)},h.renderTo2dContext=function(x,y){y=y||2;let T=h.getModuleCount();for(let S=0;S<T;S++)for(let C=0;C<T;C++)x.fillStyle=h.isDark(S,C)?"black":"white",x.fillRect(C*y,S*y,y,y)},h};mo.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};mo.createStringToBytes=function(i,t){let e=(function(){let s=mb(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var On={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Qa={L:1,M:0,Q:3,H:2},Ns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Us=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ns.PATTERN000:return function(a,l){return(a+l)%2==0};case Ns.PATTERN001:return function(a,l){return a%2==0};case Ns.PATTERN010:return function(a,l){return l%3==0};case Ns.PATTERN011:return function(a,l){return(a+l)%3==0};case Ns.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ns.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ns.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ns.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=tl([1],0);for(let l=0;l<o;l+=1)a=a.multiply(tl([1,Fs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case On.MODE_NUMBER:return 10;case On.MODE_ALPHA_NUM:return 9;case On.MODE_8BIT_BYTE:return 8;case On.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case On.MODE_NUMBER:return 12;case On.MODE_ALPHA_NUM:return 11;case On.MODE_8BIT_BYTE:return 16;case On.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case On.MODE_NUMBER:return 14;case On.MODE_ALPHA_NUM:return 13;case On.MODE_8BIT_BYTE:return 16;case On.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,p=o.isDark(u,f);for(let _=-1;_<=1;_+=1)if(!(u+_<0||a<=u+_))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||_==0&&m==0||p==o.isDark(u+_,f+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Fs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),tl=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Fs.gexp(Fs.glog(n.getAt(o))+Fs.glog(s.getAt(a)));return tl(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Fs.glog(n.getAt(0))-Fs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Fs.gexp(Fs.glog(s.getAt(a))+r);return tl(o,0).mod(s)},n},pg=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case Qa.L:return i[(s-1)*4+0];case Qa.M:return i[(s-1)*4+1];case Qa.Q:return i[(s-1)*4+2];case Qa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),mg=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},hb=function(i){let t=On.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},ub=function(i){let t=On.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},fb=function(i){let t=On.MODE_8BIT_BYTE,e=i,n=mo.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},db=function(i){let t=On.MODE_KANJI,e=i,n=mo.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},gg=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},pb=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},mb=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},gb=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(p,_){if(p>>>_)throw"length over";for(;u+_>=8;)h.writeByte(255&(p<<u|f)),_-=8-u,p>>>=8-u,f=0,u=0;f=p<<u|f,u=u+_},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let v=0;v<h;v+=1)d.add(String.fromCharCode(v));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let p=gg(),_=o(p);_.write(h,f);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let v=String.fromCharCode(s[m]);m+=1,d.contains(g+v)?g=g+v:(_.write(d.indexOf(g),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(g+v)),g=v)}return _.write(d.indexOf(g),f),_.write(u,f),_.flush(),p.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},xb=function(i,t,e){let n=gb(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=gg();n.write(s);let r=pb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},xg=mo,dE=mo.stringToBytes;var go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_b=new rr(-1,1,1,-1,0,1),dd=class extends be{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},vb=new dd,xo=class{constructor(t){this._mesh=new he(vb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_b)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _o=class extends Ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ei.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var el=class extends Ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Nh=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Uh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _o(go),this.copyPass.material.blending=is,this.timer=new Ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}el!==void 0&&(o instanceof el?n=!0:o instanceof Nh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _g={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vo=class i extends Ai{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(r,o,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new $e(r,o,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new $e(r,o,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=_g;this.highPassUniforms=Ei.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ei.clone(go.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:go.vertexShader,fragmentShader:go.fragmentShader,premultipliedAlpha:!0,blending:lr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new xo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vo.BlurDirectionX=new rt(1,0);vo.BlurDirectionY=new rt(0,1);var _e=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>Math.max(t,Math.min(e,i)),ht=(i,t,e)=>(e=De((e-i)/(t-i),0,1),e*e*(3-2*e)),Ke=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},an=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=ht(0,1,i-e),r=ht(0,1,t-n);return _e(_e(Ke(e,n),Ke(e+1,n),s),_e(Ke(e,n+1),Ke(e+1,n+1),s),r)},Ee=(i,t)=>an(i,t)*.55+an(i*2.1+7,t*2.1)*.28+an(i*4.3,t*4.3+3)*.17,Ct=i=>new Et(i);function Oe(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=Ct(t),o=i.attributes.position,a=i.attributes.normal;for(let l=0;l<n;l++){let c=e?e(o.getX(l),o.getY(l),o.getZ(l),a.getY(l)):1;s[l*3]=r.r*c,s[l*3+1]=r.g*c,s[l*3+2]=r.b*c}i.setAttribute("color",new Le(s,3));for(let l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}var dn={uBend:{value:new rt(0,0)},uCamZ:{value:0},uTime:{value:0},uN:{value:null},uSunV:{value:new U(0,0,-1)},uSunC:{value:new Et},uSkyT:{value:new Et},uSkyH:{value:new Et}};{let t=new Uint8Array(1048576),e=[],n=28,s=(a,l)=>{let c=Array.from({length:a*a},(h,u)=>Ke(u*1.37+l,l*3.1));return(h,u)=>{let f=Math.floor(h),d=Math.floor(u),p=ht(0,1,h-f),_=ht(0,1,u-d),m=(g,v)=>c[(v%a+a)%a*a+(g%a+a)%a];return _e(_e(m(f,d),m(f+1,d),p),_e(m(f,d+1),m(f+1,d+1),p),_)}},r=[4,8,16,32,64,128,256].map((a,l)=>[a,s(a,l+1)]);for(let a=0;a<n*n;a++)e.push([Ke(a,1),Ke(a,2),Ke(a,3)]);for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=l/512,h=a/512,u=0,f=.5;for(let A=0;A<6;A++)u+=r[A][1](c*r[A][0],h*r[A][0])*f,f*=.52;let d=9,p=9,_=0,m=c*n,g=h*n,v=Math.floor(m),w=Math.floor(g);for(let A=-1;A<=1;A++)for(let b=-1;b<=1;b++){let x=e[(w+A+n)%n*n+(v+b+n)%n],y=Math.hypot(v+b+.15+x[0]*.7-m,w+A+.15+x[1]*.7-g);y<d?(p=d,d=y,_=x[2]):y<p&&(p=y)}let M=(a*512+l)*4;t[M]=De(u*1.02,0,1)*255,t[M+1]=Math.pow(De((p-d)*1.5,0,1),.6)*255,t[M+2]=(r[5][1](c*128,h*128)*.5+r[6][1](c*256,h*256)*.5)*255,t[M+3]=_*255}let o=new wi(t,512,512);o.wrapS=o.wrapT=Gr,o.magFilter=on,o.minFilter=Gi,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,dn.uN.value=o}var vg=`
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`,yg=`
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00042);
    if (fogNear < 0.) ff = 1. - exp(-pow(vFogDepth * .0075, 1.5));
    float sg = fogNear < 0. ? 0. : pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`,yb={SKIN:`vec4 a = tri(vP * uSc), b = tri(vP * uSc * 2.9), c = tri(vP * uSc * .42); gW = c.r; gS = vSk.x; gT = smoothstep(.72, 1., c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z) * .022 / uSc; { float gs = length(vec2(dFdx(vSk.x), dFdy(vSk.x))) / max(1e-6, length(vec2(length(dFdx(vP)), length(dFdy(vP))))); gF = vSk.z * (1. - smoothstep(1.3, 2.4, gs)); }
    float far = smoothstep(26., 70., vViewPosition.z), sz = smoothstep(.38, .62, c.r + (.5 - vSk.z) * .22), cr = smoothstep(.0, .5, mix(b.g, a.g, sz)), tb = smoothstep(.78, .93, c.g) * smoothstep(.7, .8, c.a) * (1. - vSk.y) * (1. - vSk.z * .6) * smoothstep(.06, .2, vSk.z), fo = folds(gS), sc = scute(gS) * vSk.y;
    diffuseColor.rgb *= mix(mix(.74, 1.06, cr) * (.88 + a.a * .22), 1., far * .6) * (.8 + c.r * .42) * (1. - fo * .36) * (1. - sc * .4); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + .02, tb * .75);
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
    if (vMix.w > .02) { float lv = smoothstep(.25, .7, vMix.w + (b.r - .5) * .5); float k = texture2D(uN, vP.xz * .03 + vec2(uTime * .012, vP.y * .02 + uTime * .02)).r; float cr = 1. - smoothstep(.03, .4, texture2D(uN, vP.xz * .06 + k * .1).g); vec3 lc = mix(vec3(.5, .035, .004), vec3(3.4, 1.0, .14), clamp(smoothstep(.4, .66, k) + cr * .7, 0., 1.)); diffuseColor.rgb *= 1. - lv * .9; totalEmissiveRadiance += lc * lv; }`},Mb={SKIN:"vec4 a = tri(p * uSc), b = tri(p * uSc * 2.9); float sz = smoothstep(.38, .62, gW + (.5 - vSk.z) * .22), sm = 1. - vSk.y * .7; return (mix(b.g * .34, a.g, sz) * .8 + b.g * .16) * .015 * sm / uSc - folds(gS) * .02 / uSc - scute(gS) * vSk.y * .024 / uSc;",HORN:"return tri(p * vec3(1.2, .35, 1.2)).r * .03;",ROCK:"return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;",BARK:"return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;",CLOTH:"return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;",EGG:"return tri(p * 1.7).b * .006;",CARD:"return 0.;",FISH:"return 0.;",GROUND:"vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 2.1 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;"};function ve(i,t={}){let{scale:e=1,sway:n=0,moss:s=0,mossC:r="#5c7a35",bend:o=!0,skyFog:a=!0,...l}=t,c=new sr({vertexColors:!0,metalness:0,roughness:.8,...l});return c.onBeforeCompile=h=>{Object.assign(h.uniforms,dn,{uSc:{value:e},uMoss:{value:Ct(r)},uMossK:{value:s}});let u=i==="GROUND";h.vertexShader=`varying vec3 vP, vNo; varying float vSd; ${i==="SKIN"?"attribute vec3 aSk; varying vec3 vSk;":""} uniform vec2 uBend; uniform float uCamZ, uTime;
      ${u?"attribute vec4 aMix; attribute vec3 aRock; varying vec4 vMix; varying vec3 vRock;":""}
      `+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.; ${i==="SKIN"?"vSk = aSk;":""}
        ${u?"vMix = aMix; vRock = aRock;":""}
        ${i==="FISH"?"{ float ph = instanceMatrix[3].x * .7 + instanceMatrix[3].z * .5; transformed.x += sin(uTime * 7. + ph * .02 + float(gl_InstanceID) * 1.7 - position.z * 2.2) * .13 * (position.z + 1.1); }":""}
        ${i==="EGG"?"vSd = modelMatrix[3].z * .137;":""}
        ${n?`{ float ph = 0.; 
          #ifdef USE_INSTANCING
            ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          #endif
          float k = ${n.toFixed(3)} * max(0., position.y); transformed.x += (sin(uTime * 1.6 + ph) + .5 * sin(uTime * 3.7 + ph * 2.3 + position.x)) * k; transformed.z += cos(uTime * 1.3 + ph) * k * .6;
          ${n>=.04?`#ifdef USE_INSTANCING
            transformed *= 1. - smoothstep(62., 88., distance(instanceMatrix[3].xyz, cameraPosition));
          #endif`:""}
          }`:""}`).replace("#include <project_vertex>",o?`vec4 mvPosition = vec4(transformed, 1.0); ${vg} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),h.fragmentShader=`#define BFAR ${i==="ROCK"||i==="GROUND"?"170.":"60."}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${u?"varying vec4 vMix; varying vec3 vRock;":""}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      ${i==="SKIN"?`varying vec3 vSk; float gS, gW, gF, gT; // \uBAB8\uC744 \uB530\uB77C \uAC00\uB85C\uB85C \uC811\uD788\uB294 \uC8FC\uB984\uACFC \uBC30\uC758 \uB760
      float gv(float p, float w) { return 1. - smoothstep(0., w, abs(fract(p) - .5)); }
      float folds(float s) { float br = smoothstep(.3, .62, fract(gW * 4.1 + s * .23)), p = s * 3.3 * uSc + gW * .75; return clamp((gv(p, .1) * (.35 + .65 * br) + gv(p * 2.7 + gW * .5, .16) * .5 * (1. - br * .6) + gv(p * 6.3 + gW * .8, .26) * .22) * gF, 0., 1.); }
      float scute(float s) { return 1. - smoothstep(0., .2, abs(fract(s * 4.2 * uSc + gW * .5) - .5)); }`:""}
      float hgt(vec3 p) { ${Mb[i]} }
      `+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${yb[i]} }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(rgh, .04, 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${i==="CARD"||i==="FISH"?"":`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); ${i==="SKIN"?"float dsx = dFdx(vSk.x), dsy = dFdy(vSk.x), dtx = dFdx(gT), dty = dFdy(gT);":""} float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); ${i==="SKIN"?"float s0 = gS; gS = s0 + dsx; hx = (hgt(vP + px) - h0 + dtx) * bf; gS = s0 + dsy; hy = (hgt(vP + py) - h0 + dty) * bf; gS = s0;":"hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf;"} }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`).replace("#include <fog_fragment>",yg),n&&(h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;
#include <color_fragment>`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;`)),i==="CARD"&&(h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <opaque_fragment>",`{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }
#include <opaque_fragment>`))},c.customProgramCacheKey=()=>["v13",i,n,o].join(),c}function nl(i){return new Fe({fog:!0,side:ze,...i,uniforms:{...Ei.clone(wt.fog),...dn,...i.uniforms||{}},vertexShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${vg} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${i.fragmentShader.replace("//FOG",yg.replace("#ifdef USE_FOG","").replace("#endif",""))}`})}function ls(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,i,t);let o=r.getImageData(0,0,i,t),a=o.data,l=Ct(n).convertLinearToSRGB();for(let u=0;u<a.length;u+=4)a[u+3]<12&&(a[u]=l.r*255,a[u+1]=l.g*255,a[u+2]=l.b*255,a[u+3]=0);let c=new Uint8Array(a.length);for(let u=0;u<t;u++)c.set(a.subarray(u*i*4,(u+1)*i*4),(t-1-u)*i*4);let h=new wi(c,i,t);return h.colorSpace=bn,h.magFilter=on,h.minFilter=Gi,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var fi=(i,t,e)=>`hsl(${i} ${t}% ${e}%)`,Ae=(i,t)=>i+Math.random()*(t-i);function Fh(i,t,e,n,s,r,o,a,l){i.save(),i.translate(t,e),i.rotate(r);let c=i.createLinearGradient(0,-s,0,s);c.addColorStop(0,fi(o,a,l*1.18)),c.addColorStop(.49,fi(o,a,l)),c.addColorStop(.51,fi(o,a,l*.72)),c.addColorStop(1,fi(o,a,l*.86)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.35,-s*1.3,n,0),i.quadraticCurveTo(n*.35,s*1.3,0,0),i.fill(),i.strokeStyle=fi(o,a*.7,l*1.35),i.lineWidth=Math.max(.6,s*.08),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.92,0),i.stroke(),i.restore()}var Wn={leaves:ls(512,512,(i,t)=>{for(let e=0;e<230;e++){let n=Ae(0,6.28),s=Math.sqrt(Math.random())*t*.4,r=e/230;Fh(i,t/2+Math.cos(n)*s,t/2+Math.sin(n)*s,Ae(34,62),Ae(9,15),n+Ae(-1,1),Ae(84,112),Ae(45,62),15+r*20+Ae(-3,4))}},"#3c5f22"),frond:ls(256,1024,(i,t,e)=>{i.strokeStyle="#8d8a45",i.lineWidth=7,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,20),i.stroke();for(let n=e-90,s=0;n>12;n-=10.5,s++){let r=1-n/e,o=t*.52*Math.sin(Math.PI*Math.min(1,r*.86+.12));for(let a of[-1,1])Fh(i,t/2,n,o,7.5,a>0?-.72+Ae(-.07,.07):Math.PI+.72+Ae(-.07,.07),Ae(82,104),Ae(44,58),Ae(23,34))}},"#4a6b26"),fern:ls(256,512,(i,t,e)=>{i.strokeStyle="#7c9440",i.lineWidth=4,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,8),i.stroke();for(let n=e-34;n>8;n-=13){let s=1-n/e,r=t*.47*Math.pow(1-s,.7)*Math.min(1,s*7);for(let o of[-1,1])for(let a=0;a<7;a++){let l=a/7,c=o>0?-.35:Math.PI+.35;Fh(i,t/2+Math.cos(c)*r*l,n+Math.sin(c)*r*l,r*.26*(1-l*.5)+4,3.6,c+(a%2?.8:-.8),Ae(86,108),Ae(48,62),Ae(26,37))}}},"#55792c"),grass:ls(512,256,(i,t,e)=>{for(let n=0;n<120;n++){let s=n/120,r=Ae(t*.06,t*.94),o=Ae(.45,.97)*e*(.75+.25*Math.sin(r/t*3.14)),a=Ae(-34,34),l=i.createLinearGradient(0,e,0,e-o),c=Ae(80,98);l.addColorStop(0,fi(c,56,25+s*6)),l.addColorStop(1,fi(c-8,58,34+s*15)),i.fillStyle=l,i.beginPath(),i.moveTo(r-4,e),i.quadraticCurveTo(r-2+a*.2,e-o*.6,r+a,e-o),i.quadraticCurveTo(r+4+a*.25,e-o*.55,r+4.5,e),i.fill()}},"#4c6a24"),flowers:ls(512,512,(i,t,e)=>{let n=[["#fff","#f7d23e"],["#ff86ab","#ffe39a"],["#c79bff","#ffe27a"],["#ffd54a","#e8902a"]];for(let s=0;s<26;s++){let r=Ae(t*.1,t*.9),o=Ae(.4,.92)*e,a=Ae(-24,24),l=r+a,c=e-o;i.strokeStyle=fi(95,45,Ae(22,34)),i.lineWidth=3.5,i.beginPath(),i.moveTo(r,e),i.quadraticCurveTo(r,e-o*.5,l,c),i.stroke(),Fh(i,r,e-o*.35,40,7,-.7,95,50,28);let[h,u]=n[s%4],f=Ae(15,24),d=7;for(let p=0;p<d;p++){i.save(),i.translate(l,c),i.rotate(p/d*6.28),i.scale(1,.5);let _=i.createRadialGradient(f*.7,0,1,f*.7,0,f*.75);_.addColorStop(0,"#fff"),_.addColorStop(.35,h),_.addColorStop(1,h),i.fillStyle=_,i.beginPath(),i.arc(f*.7,0,f*.62,0,7),i.fill(),i.restore()}i.fillStyle=u,i.beginPath(),i.arc(l,c,f*.34,0,7),i.fill()}},"#5b7a34"),kelp:ls(128,512,(i,t,e)=>{for(let[n,s,r,o]of[[64,10,15,58],[36,7,9,48],[94,8,9,70]]){let a=i.createLinearGradient(n-r,0,n+r,0);a.addColorStop(0,fi(0,0,o)),a.addColorStop(.5,fi(0,0,o+26)),a.addColorStop(1,fi(0,0,o-6)),i.fillStyle=a,i.beginPath();for(let l=0;l<=40;l++){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s-r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}for(let l=40;l>=0;l--){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s+r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}i.fill()}},"#b0b0b0"),fan:ls(512,512,(i,t,e)=>{i.lineCap="round";let n=(s,r,o,a,l)=>{if(l<0||a<5)return;let c=s+Math.cos(o)*a,h=r+Math.sin(o)*a;i.strokeStyle=fi(0,0,92-l*5),i.lineWidth=2+l*2.1,i.beginPath(),i.moveTo(s,r),i.lineTo(c,h),i.stroke(),n(c,h,o-Ae(.14,.5),a*Ae(.8,.95),l-1),n(c,h,o+Ae(.14,.5),a*Ae(.8,.95),l-1)};n(t/2,e,-1.57,84,8),n(t/2,e,-1.95,70,7),n(t/2,e,-1.2,70,7)},"#d0d0d0"),soft:ls(128,128,(i,t)=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,t,t)},"#ffffff"),smoke:ls(256,256,(i,t)=>{for(let e=0;e<90;e++){let n=Ae(0,6.28),s=Math.sqrt(Math.random())*74,r=Ae(18,44)*(1-s/130),o=128+Math.cos(n)*s,a=128+Math.sin(n)*s,l=62+(128-a)*.26+Ae(-7,7),c=i.createRadialGradient(o,a,0,o,a,r);c.addColorStop(0,`hsl(0 0% ${l}% / .42)`),c.addColorStop(1,`hsl(0 0% ${l}% / 0)`),i.fillStyle=c,i.fillRect(0,0,t,t)}},"#c0c0c0")};function cs(i){let t=[],e=[],n=[],s=[],r=[],o=new U,a=new Xe,l=new Je;for(let h of i){let u=h.seg||1,f=t.length/3,d=h.c??1;l.setFromEuler(a.set(...h.r,"YXZ"));for(let p=0;p<=u;p++)for(let _ of[-1,0,1]){let m=p/u;o.set(_*h.w/2,h.mid?(m-.5)*h.h:m*h.h*(1-(h.droop||0)*m*.35),(h.droop?-m*m*h.h*h.droop:0)-Math.abs(_)*(h.fold||0)*h.w).applyQuaternion(l),t.push(o.x+h.p[0],o.y+h.p[1],o.z+h.p[2]);let g=h.n?o.set(...h.n):o.set(0,.5,1).applyQuaternion(l);g.normalize(),h.up&&g.lerp(new U(0,1,0),h.up).normalize(),e.push(g.x,g.y,g.z),n.push((_+1)/2,m);let v=d*(h.shade?_e(h.shade,1,m):1);s.push(v,v,v)}for(let p=0;p<u;p++)for(let _ of[0,1]){let m=f+p*3+_;r.push(m,m+1,m+3,m+1,m+4,m+3)}}let c=new be;return c.setAttribute("position",new Yt(t,3)),c.setAttribute("normal",new Yt(e,3)),c.setAttribute("uv",new Yt(n,2)),c.setAttribute("color",new Yt(s,3)),c.setIndex(r),c}function Tn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let p=Mg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Mg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var bb=new Float64Array(1),kE=new Int32Array(bb.buffer);var Mo=(i,t,e)=>new U(i,t,e),pd=class{constructor(){this.a=null,this.b=null,this.ra=.5,this.rb=.5,this.w=.5,this.k=.5,this.bone=null,this.cut=!1,this.g=0,this.sk=!1,this.s0=.5,this.s1=.5,this.limb=!1,this.tor=!1,this.fold=.5,this.vy=.5,this.vz=.5,this.F=.5,this.ax=.5,this.ay=.5,this.az=.5,this.dx=.5,this.dy=.5,this.dz=.5,this.l=.5,this.m=.5}};function xd(i){let t=i.map(o=>{let[a,l,c]=o.a,[h,u,f]=o.b,d=(h-a)/o.w,p=f-c,_=u-l,m=o.flat||1;_/=m;let g=new pd;return g.a=o.a,g.b=o.b,g.ra=+o.ra,g.rb=+o.rb,g.w=+o.w,g.k=+o.k,g.bone=o.bone,g.cut=!!o.cut,g.g=o.g|0,g.sk=o.s0!==void 0,g.s0=+(o.s0||0),g.s1=+(o.s1||0),g.limb=!!o.limb,g.tor=!!o.tor,g.fold=+(o.fold??(o.w<.35?0:.15)),g.vy=+(o.vy||0),g.vz=+(o.vz||0),g.F=+m,g.ax=+a,g.ay=+l,g.az=+c,g.dx=+d,g.dy=+_,g.dz=+p,g.l=d*d+_*_+p*p||1e-9,g.m=Math.min(1,o.w,m),g}),e=(o,a,l,c)=>{let h=(a-o.ax)/o.w,u=(l-o.ay)/o.F,f=c-o.az,d=De((h*o.dx+u*o.dy+f*o.dz)/o.l,0,1),p=h-o.dx*d,_=u-o.dy*d,m=f-o.dz*d;return(Math.sqrt(p*p+_*_+m*m)-(o.ra+(o.rb-o.ra)*d))*o.m},n=o=>(a,l,c)=>{let h=1e9;for(let u=0;u<o.length;u++){let f=o[u],d=e(f,a,l,c);if(f.g)for(;u+1<o.length&&o[u+1].g===f.g;){let _=e(o[++u],a,l,c);_<d&&(d=_)}let p=f.k;if(f.cut){let _=De(.5-.5*(h+d)/p,0,1);h=h*(1-_)+-d*_+p*_*(1-_)}else{let _=De(.5+.5*(h-d)/p,0,1);h=h===1e9?d:h*(1-_)+d*_-p*_*(1-_)}}return h},s=t.reduce((o,a)=>Math.max(o,a.k),0),r=(o,a,l,c)=>{let h=t.map(p=>e(p,o,a,l)),u=1e9;t.forEach((p,_)=>{p.cut||(u=Math.min(u,h[_]))});let f=t.filter((p,_)=>p.cut?h[_]<c+p.k:h[_]<u+s*1.5+c*2),d=n(f);return d.Q=f,d};return{f:n(t),P:t,one:e,near:r}}function pn(i,t,e,n){let{f:s,P:r,one:o,near:a}=xd(i),l=i.some(Z=>Z.s0!==void 0),c=[1e9,1e9,1e9],h=[-1e9,-1e9,-1e9];for(let Z of i)if(!Z.cut)for(let[st,z]of[[Z.a,Z.ra],[Z.b,Z.rb]])for(let et=0;et<3;et++){let gt=z*(et?1:Math.max(1,Z.w))+t*3;c[et]=Math.min(c[et],st[et]-gt),h[et]=Math.max(h[et],st[et]+gt)}let u=4,f=c.map((Z,st)=>Math.ceil((h[st]-Z)/t/u)*u+1),[d,p,_]=f,m=new Float32Array(d*p*_).fill(1),g=(Z,st,z)=>(z*p+st)*d+Z,v=u/2*t,w=v*1.75+t*1.8;for(let Z=0;Z<_-1;Z+=u)for(let st=0;st<p-1;st+=u)for(let z=0;z<d-1;z+=u){let et=c[0]+z*t+v,gt=c[1]+st*t+v,Dt=c[2]+Z*t+v,ft=s(et,gt,Dt);if(Math.abs(ft)>w*1.35){if(ft<0)for(let Ut=0;Ut<=u;Ut++)for(let Pt=0;Pt<=u;Pt++)for(let Xt=0;Xt<=u;Xt++)m[g(z+Xt,st+Pt,Z+Ut)]=-1;continue}let Nt=r.length>12?a(et,gt,Dt,v*1.75):s;for(let Ut=0;Ut<=u;Ut++)for(let Pt=0;Pt<=u;Pt++)for(let Xt=0;Xt<=u;Xt++)m[g(z+Xt,st+Pt,Z+Ut)]=Nt(c[0]+(z+Xt)*t,c[1]+(st+Pt)*t,c[2]+(Z+Ut)*t)}let M=new Int32Array(d*p*_).fill(-1),A=[],b=[],x=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=new Float32Array(8);for(let Z=0;Z<_-1;Z++)for(let st=0;st<p-1;st++)for(let z=0;z<d-1;z++){let et=0;for(let Ut=0;Ut<8;Ut++)T[Ut]=m[g(z+x[Ut][0],st+x[Ut][1],Z+x[Ut][2])],T[Ut]<0&&(et|=1<<Ut);if(et===0||et===255)continue;let gt=0,Dt=0,ft=0,Nt=0;for(let[Ut,Pt]of y)if(T[Ut]<0!=T[Pt]<0){let Xt=T[Ut]/(T[Ut]-T[Pt]);gt+=_e(x[Ut][0],x[Pt][0],Xt),Dt+=_e(x[Ut][1],x[Pt][1],Xt),ft+=_e(x[Ut][2],x[Pt][2],Xt),Nt++}M[g(z,st,Z)]=A.length/3,A.push(c[0]+(z+gt/Nt)*t,c[1]+(st+Dt/Nt)*t,c[2]+(Z+ft/Nt)*t)}let S=(Z,st,z,et,gt)=>{Z<0||st<0||z<0||et<0||(gt?b.push(Z,st,z,Z,z,et):b.push(Z,z,st,Z,et,z))};for(let Z=1;Z<_-1;Z++)for(let st=1;st<p-1;st++)for(let z=1;z<d-1;z++){let et=m[g(z,st,Z)]<0;et!==m[g(z+1,st,Z)]<0&&S(M[g(z,st-1,Z-1)],M[g(z,st,Z-1)],M[g(z,st,Z)],M[g(z,st-1,Z)],et),et!==m[g(z,st+1,Z)]<0&&S(M[g(z-1,st,Z-1)],M[g(z-1,st,Z)],M[g(z,st,Z)],M[g(z,st,Z-1)],et),et!==m[g(z,st,Z+1)]<0&&S(M[g(z-1,st-1,Z)],M[g(z,st-1,Z)],M[g(z,st,Z)],M[g(z-1,st,Z)],et)}let C=A.length/3,L=new Float32Array(C*3),P=new Float32Array(C*3),D=t*.7,k=[],V=[],F=n&&n.map(Z=>Z[0]),Y=l&&new Float32Array(C*3),H=new Map,j=t*6;for(let Z=0;Z<C;Z++){let st=A[Z*3],z=A[Z*3+1],et=A[Z*3+2],gt,Dt,ft,Nt,Ut=s;if(r.length>12){let ct=Math.floor(st/j),Tt=Math.floor(z/j),mt=Math.floor(et/j),Kt=(ct*1009+Tt)*1009+mt;Ut=H.get(Kt),Ut||H.set(Kt,Ut=a((ct+.5)*j,(Tt+.5)*j,(mt+.5)*j,j*.87+t*8))}for(let ct=0;ct<2;ct++)if(gt=Ut(st+D,z,et)-Ut(st-D,z,et),Dt=Ut(st,z+D,et)-Ut(st,z-D,et),ft=Ut(st,z,et+D)-Ut(st,z,et-D),Nt=Math.hypot(gt,Dt,ft)||1,gt/=Nt,Dt/=Nt,ft/=Nt,ct===0){let Tt=De(Ut(st,z,et),-t,t)*.8;st-=gt*Tt,z-=Dt*Tt,et-=ft*Tt}A[Z*3]=st,A[Z*3+1]=z,A[Z*3+2]=et,L[Z*3]=gt,L[Z*3+1]=Dt,L[Z*3+2]=ft;let Pt=t*7,Xt=De(Ut(st+gt*Pt,z+Dt*Pt,et+ft*Pt)/Pt,0,1),ce=l?Ab(Ut.Q||r,o,st,z,et,gt,Dt,ft):0,it=e(st,z,et,gt,Dt,ft,ce),pt=.34+.66*Xt;if(P[Z*3]=it.r*pt,P[Z*3+1]=it.g*pt,P[Z*3+2]=it.b*pt,l&&(Y[Z*3]=ce.s,Y[Z*3+1]=ce.belly,Y[Z*3+2]=ce.fold),n){let ct={},Tt=1e9,mt=Ut.Q||r,Kt=mt.map(Gt=>Gt.cut?1e9:o(Gt,st,z,et));for(let Gt of Kt)Tt=Math.min(Tt,Gt);mt.forEach((Gt,ue)=>{let O=Math.exp(-(Kt[ue]-Tt)/(Gt.k*.62));O>.02&&(ct[Gt.bone]=Gt.g?Math.max(ct[Gt.bone]||0,O):(ct[Gt.bone]||0)+O)});let Ot=Object.entries(ct).sort((Gt,ue)=>ue[1]-Gt[1]).slice(0,4),re=Ot.reduce((Gt,ue)=>Gt+ue[1],0);for(let Gt=0;Gt<4;Gt++)k.push(Ot[Gt]?F.indexOf(Ot[Gt][0]):0),V.push(Ot[Gt]?Ot[Gt][1]/re:0)}}let ut=new be;return ut.setAttribute("position",new Yt(A,3)),ut.setAttribute("normal",new Le(L,3)),ut.setAttribute("color",new Le(P,3)),ut.setIndex(b),l&&ut.setAttribute("aSk",new Le(Y,3)),n&&(ut.setAttribute("skinIndex",new ws(k,4)),ut.setAttribute("skinWeight",new Yt(V,4))),ut}var Sb=0,$=(i,t,e=.2)=>{let n=++Sb;return i.slice(1).map((s,r)=>{let o=i[r];return{c:n,a:o.slice(0,3),b:s.slice(0,3),ra:o[3],rb:s[3],w:((o[4]??1)+(s[4]??1))/2,k:e,bone:Array.isArray(t)?t[Math.min(r,t.length-1)]:t}})},wb=0,Tb=/^(h|f)[RL]/,Eb=/^(body|neck|tail)/;function Ab(i,t,e,n,s,r,o,a){let l=1e9,c=0,h=0,u=0,f=0,d=0,p=0,_=i.map(m=>{let g=m.cut?1e9:t(m,e,n,s);return g<l&&(l=g),g});for(let m=0;m<i.length;m++){let g=i[m],v=Math.exp(-(_[m]-l)/.07);if(v<.03)continue;let w=-s,M=o;if(g.sk){let A=De(((e-g.ax)/g.w*g.dx+(n-g.ay)/g.F*g.dy+(s-g.az)*g.dz)/g.l,0,1);w=g.s0+(g.s1-g.s0)*A,M=g.limb?.12+.4*r*Math.sign(e):-(o*g.vy+a*g.vz)}c+=w*v,u+=M*v,f+=g.fold*v,g.limb&&(d+=v),g.tor&&(p+=v),h+=v}return u/=h,{s:c/h,v:u,fold:f/h,leg:d/h,belly:ht(-.42,-.72,u)*p/h}}function _d(i){let t=[],e=(n,s,r,o,a)=>.5*(2*s+(r-n)*a+(2*n-5*s+4*r-o)*a*a+(3*s-n-3*r+o)*a*a*a);for(let n=0;n<i.length;){let s=i[n];if(!s.c){t.push(s),n++;continue}let r=[];for(;n<i.length&&i[n].c===s.c;)r.push(i[n++]);let o=[[...r[0].a,r[0].ra,r[0].w],...r.map(g=>[...g.b,g.rb,g.w])],a=++wb,l=r.length>1?3:1,c=String(s.bone),h=Tb.test(c)||c==="body"&&Math.abs(o[0][0])>.2&&Math.abs(o[o.length-1][0])>.2,u=/^tail/.test(c),f=Eb.test(c)&&!h||s.bone===0,d=h?o[0][1]:-o[0][2],p=o[0],_=h?.95:/^neck/.test(c)?.8:u?.4:f?.34:.16,m=h||u||r[r.length-1].b[2]>r[0].a[2]?-1:1;r.forEach((g,v)=>{let w=o[Math.max(0,v-1)],M=o[v],A=o[v+1],b=o[Math.min(o.length-1,v+2)];for(let x=1;x<=l;x++){let y=M.map((F,Y)=>{let H=e(w[Y],M[Y],A[Y],b[Y],x/l);return Y>2?De(H,Math.min(M[Y],A[Y])*.96,Math.max(M[Y],A[Y])*1.04):H}),T=y[0]-p[0],S=y[1]-p[1],C=y[2]-p[2],L=Math.hypot(T,S,C)||1e-6,P=d+m*L,D=g.k*.1,k=Math.hypot(S,C)||1,V=u||m<0&&!h?-1:1;t.push({...g,a:p.slice(0,3),b:y.slice(0,3),ra:p[3]+D,rb:y[3]+D,w:(p[4]+y[4])/2,g:a,s0:d,s1:P,limb:h,tor:f,fold:h?_e(.3,.95,ht(0,.45,(v+x/l)/r.length)):_,vy:V*C/k||(S||C?0:-1),vz:-V*S/k}),d=P,p=y}})}return t}var qe=(i,t,e,n,s,r=.12,o=1)=>({a:[i,t,e],b:[i,t,e+.001],ra:n,rb:n,w:o,k:r,bone:s}),je=i=>[1,-1].flatMap(i),Mn=(i,t,e,n,s,r,o=0,a=0,l=0,c=0)=>{let h=new li(i*.03,i,t,14,8),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=u.getY(f)/t+.5;u.setZ(f,u.getZ(f)+c*d*d*t),u.setY(f,u.getY(f)+t/2)}return h.computeVertexNormals(),Oe(h,e,(f,d)=>.55+.6*d/t),h.applyMatrix4(new te().compose(Mo(n,s,r),new Je().setFromEuler(new Xe(o,a,l)),Mo(1,1,1)))};function Rb(i,t,e,n,s,r,o,a){let l=[],c=[],h=[],d=Ct(e),p=Ct(n),_=Ct("#f3d98c"),m=v=>i*(v<.36?_e(.62,1.08,ht(0,.36,v)):1.08*Math.pow(Math.max(0,1-(v-.36)/.64),.72));for(let v of[1,-1]){let w=l.length/3;for(let M=0;M<=16;M++)for(let A=0;A<=16;A++){let b=M/16,x=A/16*2-1,y=Math.atan2(x*m(b),b*t+t*.22),T=Math.pow(Math.abs(Math.sin(y*17+x*.6)),.5),S=Math.max(Math.abs(x),b),C=(.1*Math.sqrt(Math.max(0,1-S*S))+.014*T*(1-S))*(.6+t*.5);l.push(v*C,b*t,x*m(b));let L=d.clone().lerp(p,ht(.02,.5,b+(1-Math.abs(x))*.12)).lerp(_,ht(.72,1,S)*.45).multiplyScalar(.62+.46*T);c.push(L.r,L.g,L.b)}for(let M=0;M<16;M++)for(let A=0;A<16;A++){let b=w+M*17+A,x=b+16+1;v>0?h.push(b,x,b+1,b+1,x,x+1):h.push(b,b+1,x,b+1,x+1,x)}}let g=new be;return g.setAttribute("position",new Yt(l,3)),g.setAttribute("color",new Yt(c,3)),g.setIndex(h),g.computeVertexNormals(),g.rotateZ(a),g.translate(s,r,o),g.toNonIndexed()}var Cb=(i,t,e,n,s)=>{let r=new Sn(i,10,8);return r.scale(1,.95,.62),Oe(r,"#d9cbaa",(o,a)=>.7+.4*a/i),r.applyMatrix4(new te().compose(Mo(t,e,n),new Je().setFromEuler(new Xe(0,s,0)),Mo(1,1,1)))};function Hh(i,t="#e39a2c"){let e=new Sn(i,36,26),n=e.attributes.position,s=[],r=Ct(t),o=Ct("#0a0604"),a=Ct("#3a2a1c");for(let l=0;l<n.count;l++){let c=Math.acos(De(n.getX(l)/i,-1,1)),h=c<.5?o:c<.56?o.clone().lerp(r,.5):c<.98?r.clone().multiplyScalar(_e(1.5,.55,(c-.56)/.42)):c<1.08?o.clone().lerp(r,.3):a;s.push(h.r,h.g,h.b)}return e.setAttribute("color",new Yt(s,3)),e}var Gh={stripe:(i,t,e)=>ht(.52,.7,Math.sin(i*e+Ee(t*1.1,i*.9)*5)*.5+.5),spot:(i,t,e)=>ht(.56,.64,an(i*e,t*e+9))},Ib=(i,t,e)=>{let n=Ee(i*1.3,t*2)-.5,s=Math.abs(((i*e+n*.9)%1+1)%1-.5)*2,r=Math.floor(i*e+n*.9),o=.26+.3*Ke(r,3);return ht(-.1,.1,(t-o)*1.25-s*.82)},Pb=i=>(t,e,n,s,r,o,a)=>{let l=Ee(n*.8+5,e*.8+t*.6),c=Ee(n*2.7+1,e*2.7-t*2),h=a.v+(l-.5)*.5,u=ht(-.5,.12,h),f=De(Math.asin(De(a.v,-1,1))/Math.PI+.5,0,1),d=i.bel.clone().lerp(i.warm,ht(-.62,-.3,h)).lerp(i.top,u);if(d.lerp(i.deep,ht(.72,1,a.v)*.55*(1-a.leg)),i.pat){let p=i.pat==="zig"?Ib(a.s,f+(c-.5)*.16,i.f):Gh[i.pat](n,e,i.f)*ht(-.25,.25,a.v);d.lerp(i.mark,p*u*(1-a.leg*.55)*(i.pat==="zig"?.92:.68))}return i.head&&n<i.head[0]&&d.lerp(i.headC,ht(i.head[0],i.head[1],n)*.7*u),a.leg>.02&&d.lerp(i.foot,a.leg*ht(i.mid*.75,0,e)*.62),d.multiplyScalar(.74+l*.32+c*.22)},vn=(i,t,e,n,s,r,o,a,l)=>{let c=Ct(i),h=Ct(t);return Pb({top:c,bel:h,mark:Ct(e),warm:c.clone().lerp(h,.62).multiply(new Et(1.04,.94,.74)),deep:c.clone().multiplyScalar(.5),foot:c.clone().lerp(Ct("#b9b09a"),.7),mid:n,pat:r,f:o,head:a,headC:l&&Ct(l)})};function yn(i,t,e,n,s,r,o=3,a=0){let l=r?-1:1,c=[],h=[],u=[],f=a?[t*1.02,n*.52,e+l*s*.22]:[t*1.05,n*.53,e+l*s*.8],d=a?[t,n*.22,e-l*s*.06]:[t,n*.21,e-l*s*.55];for(let p of[1,-1]){let _=g=>[g[0]*p,...g.slice(1)],m=i+(p>0?"R":"L");a?c.push(...$([_([t*.84,n,e,s*1.42]),_([...f,s*.96]),_([...d,s*.76]),_([t,s*.66,e-s*.06,s*.78])],[m,m+"2",m+"3"],s*.5)):c.push(...$([_([t*.84,n,e,s*1.45]),_([t*1.02,n*.76,e+l*s*.42,s*1.2]),_([...f,s*.78]),_([t*1.02,n*.38,e+l*s*.1,s*.64]),_([...d,s*.4]),_([t,s*.42,e-s*.02,s*.4])],[m,m,m+"2",m+"2",m+"3"],s*.5));for(let g=0;g<o;g++){let v=(g-(o-1)/2)*(a?.62:.5),w=Math.sin(v),M=Math.cos(v);if(a){let A=t*p+w*s*.62,b=e-s*.06-M*s*.56;c.push(qe(A,s*.24,b,s*.3,m+"3",s*.16)),u.push([m+"3",Cb(s*.19,A+w*s*.2,s*.2,b-M*s*.2,-v)])}else{let A=s*(g*2===o-1?1.75:1.4),b=(x,y,T)=>[t*p+w*A*x,y,e-s*.02-M*A*x,T];c.push(...$([b(.05,s*.38,s*.3),b(.5,s*.3,Math.max(.05,s*.22)),b(.9,s*.17,Math.max(.045,s*.19))],m+"3",s*.14)),u.push([m+"3",Mn(s*.13,s*.5,"#3a3028",...b(.98,s*.2,0).slice(0,3),-1.85,-v,0,.12)])}}h.push([m,"body",[t*p,n,e]],[m+"2",m,_(f)],[m+"3",m+"2",_(d)])}return{out:c,bones:h,ex:u}}var il=(i,t,e,n,s,r,o,a,l)=>{let c=new Sn(1,10,8);return c.scale(i*1.5,t/2,i*.3),c.translate(0,t*.46,0),Oe(c,e,(h,u)=>.55+.6*u/t),c.applyMatrix4(new te().compose(Mo(n,s,r),new Je().setFromEuler(new Xe(o,a,l)),Mo(1,1,1)))},yo=(i,t,e,n,s,r,o,a,l="head",c=0)=>Array.from({length:i*2},(h,u)=>{let f=u%2?1:-1,d=(u>>1)/(i-1);return[l,Mn(a*.2,a*(.75+.35*((u>>1)%2)),"#f3ead2",_e(t,e,d)*f,_e(n,s,d),_e(r,o,d),c?0:Math.PI,0,.06*f)]}),Oh=(i,t=.12)=>({out:i.flatMap(([e,n,s,r,o,a,l])=>je(c=>$([[n*c,s,r,a,.9],[(n+o*.5)*c,s-.1,r+l*.45,a*.82],[(n+o)*c,s-.16,r+l,a*.3]],e+(c>0?"R":"L"),t).map(h=>({...h,flat:.3})))),bones:i.flatMap(([e,n,s,r])=>je(o=>[[e+(o>0?"R":"L"),"body",[n*o,s,r]]]))}),Bh=(i,t,e,n,s,r)=>je(o=>[...$([[i*o,t,e,s*1.5],[(i+n*.16)*o,t-n*.42,e+n*.12,s]],"body",s),...$([[(i+n*.16)*o,t-n*.42,e+n*.12,s*.95],[(i+n*.1)*o,t-n*.62,e-n*.42,s*.6]],"body",s*.5),...[-.5,.5].map(a=>$([[(i+n*.1)*o,t-n*.62,e-n*.42,s*.42],[(i+n*.1+a*s*1.4)*o,t-n*.82,e-n*.6,s*.16]],"body",s*.2)[0])]),bg=(i,t)=>{let e=yn("h",.52,.7,2.3,.4,1,3),n=yn("f",.48,-.95,1.95,.23,0,3,1);return{res:.062,paint:t,hip:2.3,eat:.62,legs:["h","f"],prims:[...$([[0,2.35,1.5,.5],[0,2.55,.7,.95,.86],[0,2.6,-.3,1,.86],[0,2.75,-1.2,.7,.86]],"body",.35),...$([[0,2.75,-1,.66],[0,3.35,-1.8,.4],[0,3.95,-2.2,.34]],["neck","neck2"],.25),...$([[0,3.98,-2.25,.34],[0,4,-2.8,.35,.85],[0,3.86,-3.35,.27,1],[0,3.78,-3.72,.16,1.9]],"head",.13),...$([[0,3.72,-2.7,.24],[0,3.62,-3.65,.1,2.2]],"jaw",.04),...je(s=>[qe(.24*s,4.14,-2.72,.15,"head",.09)]),...i?[...$([[0,4.12,-2.85,.18,.8],[0,4.62,-2.2,.17,.75],[0,4.86,-1.5,.15,.75],[0,4.85,-1,.09,.8]],"head",.1)]:$([[0,4.2,-2.95,.13],[0,4.3,-2.75,.1]],"head",.1),...$([[0,2.4,1.2,.62,.85],[0,2.3,2.5,.38,.8],[0,2.25,3.7,.22,.7],[0,2.3,4.9,.06]],["tail","tail2","tail3"],.25),...e.out,...n.out],bones:[["neck","body",[0,2.75,-1.1]],["neck2","neck",[0,3.35,-1.8]],["head","neck2",[0,3.95,-2.2]],["jaw","head",[0,3.75,-2.6]],["tail","body",[0,2.4,1.3]],["tail2","tail",[0,2.3,2.5]],["tail3","tail2",[0,2.25,3.7]],...e.bones,...n.bones],ex:[...e.ex,...n.ex],eye:["head",.31,4.12,-2.82,.09]}},wg={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:()=>{let i=yn("h",.72,1.05,1.85,.43,1,3,1),t=yn("f",.78,-1.05,1.6,.37,0,4,1);return{hip:1.85,eat:.12,res:.062,paint:vn("#8b7058","#e0cba6","#54402f",1.7,.5,"spot",1.5,[-2,-3.2],"#94694c"),legs:["h","f"],prims:[...$([[0,2,1.95,.55],[0,2.2,1.1,1,1.02],[0,2.18,0,1.12,1.08],[0,2.02,-1.05,.98,1],[0,1.95,-1.7,.7]],"body",.35),...$([[0,2,1.5,.68],[0,1.85,2.5,.4],[0,1.45,3.5,.2],[0,1.2,4.2,.07]],["tail","tail2","tail3"],.25),...$([[0,1.95,-1.4,.74],[0,2.02,-2.15,.66,.95]],"neck",.3),...$([[0,2.05,-2.2,.62,.95],[0,1.88,-2.95,.5,.82],[0,1.6,-3.5,.3,.68],[0,1.42,-3.86,.13,.6]],"head",.16),...$([[0,1.55,-2.5,.42,.9],[0,1.32,-3.4,.19,.8]],"jaw",.07),...je(e=>[qe(.42*e,2.32,-2.85,.24,"head",.14),qe(.5*e,1.75,-2.5,.26,"head",.16)]),...Array.from({length:13},(e,n)=>{let s=-.55+n/12*(Math.PI+1.1);return{a:[0,2.35,-2.05],b:[Math.cos(s)*1.28,2.42+Math.sin(s)*1.12,-1.55+Math.sin(s)*.22],ra:.2,rb:.13,w:1,k:.2,bone:"head"}}),...i.out,...t.out],bones:[["neck","body",[0,1.98,-1.4]],["head","neck",[0,2.05,-2.1]],["jaw","head",[0,1.7,-2.4]],["tail","body",[0,2,1.6]],["tail2","tail",[0,1.85,2.5]],["tail3","tail2",[0,1.45,3.5]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...je(e=>[["head",Mn(.15,1.5,"#e9dcc0",.36*e,2.42,-2.95,-1.3,-.12*e,0,.16)]]),["head",Mn(.13,.55,"#e9dcc0",0,1.98,-3.4,-.55)],...Array.from({length:11},(e,n)=>{let s=-.4+n/10*(Math.PI+.8);return["head",Mn(.1,.24,"#d9c39a",Math.cos(s)*1.36,2.42+Math.sin(s)*1.2,-1.53+Math.sin(s)*.2,.1,0,s-Math.PI/2)]})],eye:["head",.55,2.26,-2.98,.125]}},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",1,1.6,3.5,.56,1,3,1),t=yn("f",1.05,-1.5,4.2,.52,0,4,1);return{hip:3.5,eat:-.12,res:.105,paint:vn("#737f80","#d6cdb4","#4c5a5e",3.6,.3,"stripe",1.1,[-4.4,-5.6],"#8a7a68"),legs:["h","f"],prims:[...$([[0,3.7,2.6,.85],[0,4,1.5,1.5,.98],[0,4.4,0,1.75,1],[0,4.85,-1.5,1.45,.98],[0,5.3,-2.3,1.05]],"body",.6),...$([[0,5.2,-2.1,1.1],[0,6.7,-3.1,.74],[0,8.7,-4,.52],[0,10.5,-4.6,.4]],["neck","neck2","neck3"],.4),...$([[0,10.55,-4.6,.42],[0,10.95,-5.05,.46,.92],[0,10.8,-5.7,.34,1],[0,10.62,-6.2,.24,1.15]],"head",.16),...$([[0,10.6,-5.1,.28,1.1],[0,10.4,-6.05,.15,1.4]],"jaw",.06),...je(e=>[qe(.28*e,11.12,-5.2,.2,"head",.12)]),qe(0,11.25,-5.2,.24,"head",.16),...$([[0,3.8,2.2,.95],[0,3.4,4.2,.55],[0,2.7,6.2,.28],[0,2.2,8.2,.07]],["tail","tail2","tail3"],.4),...i.out,...t.out],bones:[["neck","body",[0,5.2,-2.1]],["neck2","neck",[0,6.7,-3.1]],["neck3","neck2",[0,8.7,-4]],["head","neck3",[0,10.5,-4.6]],["jaw","head",[0,10.7,-5]],["tail","body",[0,3.8,2.4]],["tail2","tail",[0,3.4,4.2]],["tail3","tail2",[0,2.7,6.2]],...i.bones,...t.bones],ex:[...i.ex,...t.ex],eye:["head",.4,11.08,-5.34,.12]}},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.66,.95,2.15,.4,1,3,1),t=yn("f",.62,-1.15,1.45,.3,0,4,1);return{hip:2.15,eat:.2,res:.064,paint:vn("#6e7552","#dcb878","#464d34",2,.4,"spot",1.7),legs:["h","f"],prims:[...$([[0,2.25,1.9,.5],[0,2.7,.9,1.02,.9],[0,2.55,-.2,1.08,.92],[0,1.95,-1.4,.76,.92],[0,1.65,-1.95,.42]],"body",.35),...$([[0,1.8,-1.6,.5],[0,1.6,-2.5,.33]],"neck",.25),...$([[0,1.62,-2.5,.33],[0,1.6,-3,.28,.95],[0,1.48,-3.55,.15,1]],"head",.12),...$([[0,1.46,-2.7,.2],[0,1.36,-3.45,.09,1.2]],"jaw",.04),...je(e=>[qe(.2*e,1.75,-2.98,.13,"head",.08)]),...$([[0,2.35,1.5,.62],[0,2.15,2.7,.36],[0,2.1,3.8,.2],[0,2.3,4.7,.07]],["tail","tail2","tail3"],.25),...i.out,...t.out],bones:[["neck","body",[0,1.8,-1.6]],["head","neck",[0,1.62,-2.5]],["jaw","head",[0,1.5,-2.7]],["tail","body",[0,2.35,1.6]],["tail2","tail",[0,2.15,2.7]],["tail3","tail2",[0,2.1,3.8]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...[[-2.2,1.92,.42,"neck"],[-1.65,2.35,.6],[-1.05,2.85,.85],[-.4,3.4,1.12],[.3,3.62,1.3],[1,3.55,1.15],[1.65,3.1,.85],[2.3,2.6,.6,"tail"],[2.9,2.36,.42,"tail2"]].map(([e,n,s,r="body"],o)=>[r,Rb(s*.44,s*1.12,"#6b5a26","#dda02f",o%2?.13:-.13,n-.12,e,o%2?-.13:.13)]),...je(e=>[["tail3",Mn(.08,.85,"#e9dcc0",.1*e,2.18,4.1,.5,0,-1.1*e)],["tail3",Mn(.07,.7,"#e9dcc0",.06*e,2.24,4.45,.5,0,-1*e)]])],eye:["head",.27,1.75,-3.05,.08]}},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:()=>bg(1,vn("#8f6258","#e2cfb0","#5a3634",2.3,.45,"stripe",2.6,[-2,-3],"#a8704e")),\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:()=>bg(0,vn("#9c7a50","#ecdcb6","#6a4a2a",2.3,.45,"spot",1.5,[-2,-3],"#8a5a2c")),\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",1,1,1.1,.33,1,3,1),t=yn("f",.95,-.95,1.05,.3,0,4,1),e=[];for(let n=-1.2;n<=1.7;n+=.42)for(let s=-3;s<=3;s++){let r=s*.37+(Math.round((n+1.2)/.42)%2?.18:0),o=1-Math.abs(n-.2)/2.6;Math.abs(r)<1.25*o&&e.push(["body",Mn(.15,.22+.08*Ke(s,n),"#b79a68",r,1.52+Math.sqrt(Math.max(0,1-(r/1.62)**2))*.84*(.72+o*.3)-.06,n,.3,0,-r*.75)])}for(let n=-1.2;n<=1.8;n+=.5)for(let s of[1,-1])e.push(["body",Mn(.16,.62,"#dccba4",1.28*s*(1-Math.abs(n-.2)*.16),1.45,n,0,0,-1.45*s)]);return{hip:1.1,eat:.12,club:1,res:.062,paint:vn("#6b5a40","#bfa87c","#45382a",1.4,.6,"spot",2.2),legs:["h","f"],prims:[...$([[0,1.4,1.9,.5,1.3],[0,1.58,.9,.85,1.5],[0,1.6,-.2,.88,1.6],[0,1.5,-1.3,.68,1.45]],"body",.3),...$([[0,1.45,-1.2,.56,1.2],[0,1.35,-1.9,.46,1.2]],"neck",.2),...$([[0,1.36,-1.95,.46,1.25],[0,1.25,-2.5,.36,1.3],[0,1.1,-2.9,.2,1.4]],"head",.12),...$([[0,1.05,-2.1,.24,1.4],[0,.95,-2.8,.1,2]],"jaw",.04),...je(n=>[qe(.44*n,1.52,-2.35,.16,"head",.1)]),...$([[0,1.45,1.6,.5,1.2],[0,1.35,2.7,.3],[0,1.35,3.8,.2]],["tail","tail2"],.2),...je(n=>[qe(.27*n,1.36,4.1,.36,"tail2",.15)]),qe(0,1.38,4.35,.3,"tail2",.15),...i.out,...t.out],bones:[["neck","body",[0,1.45,-1.3]],["head","neck",[0,1.35,-1.95]],["jaw","head",[0,1.1,-2.1]],["tail","body",[0,1.45,1.7]],["tail2","tail",[0,1.35,2.7]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e,...je(n=>[["head",Mn(.13,.4,"#dccba4",.5*n,1.55,-1.95,.5,0,-1*n)]])],eye:["head",.52,1.5,-2.46,.08]}},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.72,.45,3.35,.62,1,3),t=[];for(let e=0;e<9;e++)for(let n of[1,-1]){let s=e/8,r=-3.15-s*1.62,o=(.46-s*s*.24)*n;t.push(["head",Mn(.055,.19+e%2*.05,"#f3ead2",o,5.37+s*.03,r,Math.PI,0,.08*n)]),e<8&&t.push(["jaw",Mn(.045,.18,"#f3ead2",o*.84,5.06-s*.08,r+.1,0,0,0)])}return{hip:3.35,eat:.3,res:.085,paint:vn("#74845e","#e4e0d0","#26382a",3.6,.32,"zig",.95,[-2.6,-4.2],"#4d6440"),legs:["h"],prims:[...$([[0,3.6,1.8,.72,.85],[0,3.8,.8,1.15,.84],[0,3.95,-.5,1.25,.84],[0,4.4,-1.6,.92,.86]],"body",.45),...$([[0,4.3,-1.3,.9,.85],[0,5.05,-2,.68,.85],[0,5.55,-2.5,.62,.9]],["neck","neck2"],.35),...$([[0,5.65,-2.5,.64,.92],[0,5.72,-3.1,.56,.95],[0,5.62,-3.9,.4,.88],[0,5.52,-4.65,.28,.92]],"head",.16),...$([[0,5.2,-2.6,.38,1.1],[0,4.95,-3.5,.26,1.45],[0,4.92,-4.5,.16,1.6]],"jaw",.06),...je(e=>[qe(.42*e,6.05,-3.2,.22,"head",.13),qe(.5*e,5.5,-2.75,.34,"head",.2),qe(.2*e,5.8,-4.5,.12,"head",.08),...$([[.7*e,3.9,-1.55,.24],[.86*e,3.4,-1.75,.14]],"body",.14),...$([[.86*e,3.4,-1.75,.13],[.74*e,3.32,-2.2,.09]],"body",.06),...$([[.72*e,3.34,-2.2,.06],[.66*e,3.18,-2.38,.035]],"body",.03)]),...$([[0,3.65,1.4,.92,.82],[0,3.6,3,.56,.82],[0,3.6,4.6,.32,.82],[0,3.8,6.4,.08]],["tail","tail2","tail3"],.4),...i.out],bones:[["neck","body",[0,4.35,-1.4]],["neck2","neck",[0,5.05,-2]],["head","neck2",[0,5.6,-2.5]],["jaw","head",[0,5.35,-2.75]],["tail","body",[0,3.65,1.6]],["tail2","tail",[0,3.6,3]],["tail3","tail2",[0,3.6,4.6]],...i.bones],ex:[...i.ex,...t],eye:["head",.53,5.98,-3.36,.125],roar:.55}},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>({swim:1,res:.07,paint:vn("#33505e","#c3ccc0","#1e343f",.4,.9,"spot",1.6),legs:[],prims:[...$([[0,.2,2,.45,1.2],[0,.35,.8,.85,1.45],[0,.4,-.4,.88,1.45],[0,.42,-1.5,.58,1.2]],"body",.35),...$([[0,.45,-1.3,.56],[0,1.4,-2.3,.4],[0,2.8,-2.75,.3],[0,3.85,-3.1,.27]],["neck","neck2","neck3"],.25),...$([[0,3.9,-3.1,.29],[0,3.95,-3.6,.27,1],[0,3.82,-4.35,.12,1.2]],"head",.12),...$([[0,3.76,-3.5,.17,1.2],[0,3.68,-4.3,.07,1.6]],"jaw",.04),...je(i=>[qe(.2*i,4.1,-3.58,.12,"head",.07),...$([[1*i,.2,-.9,.3],[2.4*i,-.1,-.2,.12]],"fl"+(i>0?"R":"L"),.2),...$([[1*i,.2,1.2,.26],[2.1*i,-.1,1.9,.1]],"fl"+(i>0?"R":"L"),.2)]),...$([[0,.2,1.8,.4],[0,.1,3.4,.06]],"tail",.2)],bones:[["neck","body",[0,.45,-1.3]],["neck2","neck",[0,1.4,-2.3]],["neck3","neck2",[0,2.8,-2.75]],["head","neck3",[0,3.9,-3.1]],["jaw","head",[0,3.8,-3.4]],["tail","body",[0,.2,1.8]],["flR","body",[.9,.2,0]],["flL","body",[-.9,.2,0]]],ex:[],eye:["head",.27,4.08,-3.66,.075]}),\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:()=>{let i=yn("h",.36,.25,1.75,.21,1,3),t=["#8a5a34","#5a3a26","#c98a4a"],e=[];for(let n of[1,-1])for(let s=0;s<9;s++){let r=s/8;e.push(["body",il(.1,.5+.42*Math.sin(r*2.6+.3),t[s%3],(.5-r*.02)*n,1.72-.3*Math.abs(r-.5),-.62-r*.5+.1,1.9+r*.25,.5*n,-.3*n)])}for(let n=0;n<12;n++){let s=n%2?1:-1,r=(n>>1)/5;e.push(["tail3",il(.12,.95-r*.2,t[n%3],.03*s,2.02+r*.02,3.1+r*.62,1.45,.8*s*(1-r*.8),0)])}for(let n=0;n<7;n++)e.push(["head",il(.06,.34-n*.02,t[(n+1)%3],n%2?.05:-.05,3.02-n*.1,-1.72+n*.11,.95+n*.1,0,0)]);for(let n of[1,-1])e.push(["h"+(n>0?"R":"L")+"3",Mn(.045,.24,"#2b2420",.28*n,.14,.1,-.9,0,0,-.5)]);return{hip:1.75,eat:.45,res:.046,paint:vn("#93704e","#e8dcc0","#4a3424",1.9,.6,"stripe",3.4,[-1.5,-2.6],"#b9824a"),legs:["h"],prims:[...$([[0,1.85,.85,.3,.85],[0,1.95,.2,.5,.84],[0,2.02,-.5,.5,.84],[0,2.2,-.95,.34,.86]],"body",.22),...$([[0,2.2,-.85,.33],[0,2.55,-1.25,.23],[0,2.86,-1.5,.21]],["neck","neck2"],.15),...$([[0,2.9,-1.55,.24,.85],[0,2.88,-1.95,.18,.8],[0,2.78,-2.5,.1,.8]],"head",.08),...$([[0,2.74,-1.65,.13],[0,2.66,-2.42,.055,1.2]],"jaw",.03),...Bh(.42,1.95,-.72,.85,.085),...$([[0,1.9,.65,.36,.85],[0,1.95,1.6,.17],[0,2,2.7,.1],[0,2.02,3.8,.04]],["tail","tail2","tail3"],.15),...i.out],bones:[["neck","body",[0,2.2,-.9]],["neck2","neck",[0,2.55,-1.25]],["head","neck2",[0,2.88,-1.52]],["jaw","head",[0,2.8,-1.65]],["tail","body",[0,1.9,.7]],["tail2","tail",[0,1.95,1.6]],["tail3","tail2",[0,2,2.7]],...i.bones],ex:[...i.ex,...e,...yo(6,.13,.07,2.75,2.7,-1.95,-2.45,.09)],eye:["head",.175,3,-1.92,.06],roar:.5}},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:()=>{let i=yn("h",.27,.2,1.5,.14,1,3);return{hip:1.5,eat:.7,res:.042,paint:vn("#74805a","#e8dfb4","#3f4c30",1.6,.7,"stripe",4,[-1.2,-1.9],"#7d8c50"),legs:["h"],prims:[...$([[0,1.55,.7,.22,.85],[0,1.62,.1,.38,.84],[0,1.72,-.45,.34,.84]],"body",.16),...$([[0,1.75,-.4,.27],[0,2.1,-.75,.15],[0,2.45,-.92,.14]],["neck","neck2"],.1),...$([[0,2.48,-.95,.18,.85],[0,2.44,-1.3,.125,.8],[0,2.37,-1.7,.07]],"head",.06),...$([[0,2.36,-1.02,.09],[0,2.28,-1.62,.052]],"jaw",.02),...Bh(.27,1.65,-.45,.5,.055),...$([[0,1.55,.5,.26,.85],[0,1.6,1.4,.13],[0,1.7,2.4,.075],[0,1.85,3.5,.03]],["tail","tail2","tail3"],.1),...i.out],bones:[["neck","body",[0,1.75,-.45]],["neck2","neck",[0,2.1,-.75]],["head","neck2",[0,2.46,-.93]],["jaw","head",[0,2.4,-1.02]],["tail","body",[0,1.55,.55]],["tail2","tail",[0,1.6,1.4]],["tail3","tail2",[0,1.7,2.4]],...i.bones],ex:[...i.ex],eye:["head",.13,2.55,-1.22,.06]}},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:()=>{let i=yn("h",.4,.3,2.5,.235,1,3),t=[];for(let e of[1,-1])for(let n=0;n<7;n++)t.push(["body",il(.1,.55+.3*Math.sin(n/6*3.1),n%2?"#7d6a52":"#c9b48c",.46*e,2.3,-.7-n*.07,1.95+n*.08,.5*e,-.3*e)]);for(let e=0;e<10;e++)t.push(["tail2",il(.12,.8,e%2?"#7d6a52":"#c9b48c",.05*(e%2?1:-1),2.56,1.7+e*.12,1.5,.55*(e%2?1:-1),0)]);return{hip:2.5,eat:.72,res:.056,paint:vn("#b08a58","#f0e4c8","#6d4f30",2.5,.6,"stripe",2.4,[-1.9,-2.7],"#7ea2a8"),legs:["h"],prims:[...$([[0,2.55,1,.34,.85],[0,2.65,.3,.62,.84],[0,2.75,-.45,.6,.84],[0,2.95,-.95,.38,.85]],"body",.25),...$([[0,2.95,-.85,.37],[0,3.6,-1.35,.2],[0,4.35,-1.55,.16],[0,4.75,-1.68,.16]],["neck","neck2","neck3"],.16),...$([[0,4.82,-1.72,.2,.85],[0,4.8,-2.1,.16,.8],[0,4.68,-2.7,.075,1.1]],"head",.08),...$([[0,4.66,-1.8,.1],[0,4.58,-2.62,.045,1.2]],"jaw",.025),...Bh(.48,2.65,-.75,1.05,.09),...$([[0,2.6,.8,.42,.85],[0,2.55,1.8,.22],[0,2.5,2.9,.12],[0,2.5,4,.04]],["tail","tail2","tail3"],.18),...i.out],bones:[["neck","body",[0,2.95,-.9]],["neck2","neck",[0,3.6,-1.35]],["neck3","neck2",[0,4.35,-1.55]],["head","neck3",[0,4.78,-1.7]],["jaw","head",[0,4.7,-1.8]],["tail","body",[0,2.6,.85]],["tail2","tail",[0,2.55,1.8]],["tail3","tail2",[0,2.5,2.9]],...i.bones],ex:[...i.ex,...t],eye:["head",.165,4.92,-2.02,.075]}},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.48,.35,1.95,.34,1,3),t=[],e=[];for(let n=0;n<11;n++){let s=-1.9+n/10*3.8;t.push(["head",Mn(.075,.2,"#e2cfa6",Math.sin(s)*.36,2.98,-1.6+Math.cos(s)*.36,1.2*Math.cos(s),0,-1.2*Math.sin(s))])}for(let n=0;n<6;n++)e.push(["head",n%2?.1:-.1,-2.18-(n>>1)*.1,-.03,Mn(.05,.14,"#e2cfa6",0,0,0,-.4)]);return{hip:1.95,eat:.5,res:.054,paint:(n=>(s,r,o,a,l,c,h)=>{let u=n(s,r,o,a,l,c,h);return o<-1.2&&r>3?u.lerp(Ct("#d2553a"),ht(3.02,3.2,r)*.85):u})(vn("#6d7f66","#e2d6b0","#3c4c3a",1.95,.6,"spot",2.6)),legs:["h"],prims:[...$([[0,1.95,1,.38,.9],[0,2.05,.3,.68,.88],[0,2.12,-.45,.62,.88],[0,2.35,-.95,.4]],"body",.28),...$([[0,2.3,-.8,.4],[0,2.65,-1.2,.3],[0,2.85,-1.45,.3]],["neck","neck2"],.18),...$([[0,2.95,-1.5,.34,.95],[0,2.86,-1.95,.28,.9],[0,2.72,-2.4,.15,.95]],"head",.1),{a:[0,3.04,-1.52],b:[0,3,-1.86],ra:.37,rb:.33,w:1,k:.16,bone:"head"},...$([[0,2.68,-1.6,.18,1.1],[0,2.58,-2.32,.08,1.3]],"jaw",.04),...Bh(.5,2.05,-.72,.7,.085),...$([[0,1.95,.8,.46,.9],[0,1.95,1.8,.26],[0,1.98,2.8,.14],[0,2.02,3.7,.05]],["tail","tail2","tail3"],.2),...i.out],bones:[["neck","body",[0,2.3,-.85]],["neck2","neck",[0,2.65,-1.2]],["head","neck2",[0,2.88,-1.45]],["jaw","head",[0,2.75,-1.6]],["tail","body",[0,1.95,.85]],["tail2","tail",[0,1.95,1.8]],["tail3","tail2",[0,1.98,2.8]],...i.bones],onTop:e,ex:[...i.ex,...t],eye:["head",.27,2.93,-2,.075]}},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.62,.9,2,.46,1,3),t=Array.from({length:15},(n,s)=>{let r=s/14,o=1.9-r*3.5,a=2.35*Math.pow(Math.sin(Math.PI*(.08+r*.88)),.62);return{a:[0,2.9,o],b:[0,3+a,o+.12],ra:.5,rb:.34,w:.24,k:.22,bone:"body"}}),e=vn("#5a7072","#dccfac","#2c4144",2.4,.5,"stripe",1.5,[-3.4,-5.2],"#5d7f78");return{hip:2,eat:.34,res:.086,paint:(n,s,r,o,a,l,c)=>{let h=e(n,s,r,o,a,l,c),u=ht(3.35,3.9,s)*ht(-2.1,-1.7,r)*(Math.abs(n)<.34?1:0);return u?h.lerp(Ct("#c8452e").lerp(Ct("#f0a03c"),ht(.45,.65,Math.sin(r*5.4)*.5+.5)*.9),u):h},legs:["h"],prims:[...$([[0,2.3,2.2,.6,.9],[0,2.45,1,.95,.88],[0,2.5,-.4,1,.88],[0,2.75,-1.6,.72,.88]],"body",.4),...t,...$([[0,2.75,-1.4,.68],[0,3.3,-2.35,.42],[0,3.85,-3,.38]],["neck","neck2"],.28),...$([[0,3.92,-3.05,.42,.85],[0,3.86,-3.7,.32,.75],[0,3.66,-4.5,.19,.85],[0,3.55,-5.3,.19,.95]],"head",.12),...$([[0,3.62,-3.15,.24],[0,3.42,-4.3,.12,1.05],[0,3.32,-5.2,.12,1.15]],"jaw",.05),qe(0,4.2,-3.75,.14,"head",.12),...je(n=>[...$([[.62*n,2.5,-1.5,.26],[.84*n,1.85,-1.35,.17]],"body",.15),...$([[.84*n,1.85,-1.35,.17],[.72*n,1.35,-2,.12]],"body",.08),...[-.5,0,.5].flatMap(s=>$([[.72*n,1.35,-2,.075],[(.7+s*.22)*n,1.08,-2.35,.035]],"body",.04))]),...$([[0,2.35,1.9,.75,.85],[0,2.2,3.4,.46,.8],[0,2.15,5.2,.26,.7],[0,2.2,7.2,.07]],["tail","tail2","tail3"],.35),...Array.from({length:8},(n,s)=>{let r=s/7,o=3.4+r*3.6,a=.95*Math.sin(Math.PI*(.12+r*.82));return{a:[0,2.25,o],b:[0,2.3+a,o+.15],ra:.28,rb:.2,w:.3,k:.2,bone:o<5.2?"tail2":"tail3"}}),...i.out],bones:[["neck","body",[0,2.75,-1.5]],["neck2","neck",[0,3.3,-2.35]],["head","neck2",[0,3.88,-3]],["jaw","head",[0,3.7,-3.2]],["tail","body",[0,2.35,2]],["tail2","tail",[0,2.2,3.4]],["tail3","tail2",[0,2.15,5.2]],...i.bones],ex:[...i.ex,...yo(11,.2,.16,3.62,3.4,-3.8,-5.35,.2),...yo(9,.15,.13,3.5,3.4,-3.95,-5.2,.14,"jaw",1)],eye:["head",.29,4.08,-3.62,.085],roar:.45}},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:()=>{let i=yn("h",.8,1.5,2.75,.46,1,3,1),t=yn("f",.75,-1.35,2.35,.4,0,4,1),e=[];for(let n=0;n<22;n++){let s=1.6+n*.27;e.push([s<3.4?"tail":s<6?"tail2":"tail3",0,s,-.04,Mn(.07,.3,"#a08a5e",0,0,0,.3)])}return{hip:2.75,eat:.3,whip:1,res:.098,paint:vn("#8c7a52","#dccfa6","#54472e",2.9,.4,"stripe",1.3,[-6,-8.5],"#a08c5c"),legs:["h","f"],prims:[...$([[0,3,2.2,.75],[0,3.2,1.2,1.15,.98],[0,3.15,-.1,1.22,1],[0,3.05,-1.4,.95,.98]],"body",.5),...$([[0,3.15,-1.3,.86],[0,3.6,-3,.5],[0,4.2,-5,.34],[0,4.75,-6.7,.26],[0,4.95,-7.4,.24]],["neck","neck2","neck3","neck4"],.35),...$([[0,4.98,-7.45,.27,.95],[0,4.88,-7.95,.25,.95],[0,4.7,-8.45,.17,1.2]],"head",.12),...$([[0,4.72,-7.7,.15],[0,4.58,-8.4,.08,1.7]],"jaw",.05),...$([[0,3.05,1.9,.82],[0,2.95,3.4,.5],[0,2.4,6,.22],[0,2.1,8.6,.11],[0,2.3,11.4,.1]],["tail","tail2","tail3","tail4"],.35),...i.out,...t.out],bones:[["neck","body",[0,3.15,-1.4]],["neck2","neck",[0,3.6,-3]],["neck3","neck2",[0,4.2,-5]],["neck4","neck3",[0,4.75,-6.7]],["head","neck4",[0,4.96,-7.4]],["jaw","head",[0,4.8,-7.7]],["tail","body",[0,3.05,2]],["tail2","tail",[0,2.95,3.4]],["tail3","tail2",[0,2.4,6]],["tail4","tail3",[0,2.1,8.6]],...i.bones,...t.bones],onTop:e,ex:[...i.ex,...t.ex],eye:["head",.235,5.02,-7.9,.08]}},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Oh([["fl",.75,.1,-.9,2.1,.36,.9],["hl",.7,.1,1.7,1.7,.32,.9]]);return{swim:1,res:.078,paint:vn("#4a7f86","#e6e2c4","#1d5058",.25,.9,"spot",1.7),legs:[],prims:[...$([[0,.1,2.5,.5,1.1],[0,.22,1.2,.95,1.25],[0,.25,-.2,.98,1.3],[0,.25,-1.4,.62,1.1]],"body",.4),...$([[0,.28,-1.2,.56],[0,.5,-3,.36],[0,.8,-5,.27],[0,1.1,-6.9,.22],[0,1.25,-8,.2]],["neck","neck2","neck3","neck4"],.25),...$([[0,1.27,-8.05,.24],[0,1.24,-8.45,.22,1],[0,1.12,-9.05,.1,1.2]],"head",.1),...$([[0,1.08,-8.3,.13,1.2],[0,1,-8.98,.06,1.6]],"jaw",.04),...i.out,...$([[0,.1,2.3,.42],[0,.05,3.6,.2],[0,.1,4.6,.05]],"tail",.2)],bones:[["neck","body",[0,.28,-1.3]],["neck2","neck",[0,.5,-3]],["neck3","neck2",[0,.8,-5]],["neck4","neck3",[0,1.1,-6.9]],["head","neck4",[0,1.26,-8]],["jaw","head",[0,1.14,-8.25]],["tail","body",[0,.1,2.4]],...i.bones],ex:[...yo(6,.13,.07,1.09,1.05,-8.5,-9,.13)],eye:["head",.21,1.36,-8.5,.065]}},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Oh([["fl",.8,-.25,-1.9,2,.5,.9],["hl",.55,-.2,1.7,1.5,.4,.8]]);return{swim:1,big:1,res:.094,paint:vn("#1f5c78","#eef0e2","#123a50",.05,1,"stripe",1.5),legs:[],prims:[...$([[0,0,2.2,.55,.9],[0,.05,.9,.95,1],[0,.05,-.8,1.1,1.05],[0,.05,-2.4,.9,1]],"body",.45),...$([[0,.05,-2.2,.85],[0,.08,-3.4,.72,1]],"neck",.3),...$([[0,.14,-3.4,.72,.95],[0,.16,-4.3,.58,.92],[0,.06,-5.4,.32,.95],[0,0,-6.2,.16,1]],"head",.16),...$([[0,-.3,-3.6,.42,1.1],[0,-.42,-5,.22,1.3],[0,-.36,-6.05,.11,1.4]],"jaw",.06),...i.out,...$([[0,0,1.9,.62,.85],[0,-.02,3.6,.42,.75],[0,.05,5.4,.26,.65],[0,-.35,7.4,.07]],["tail","tail2","tail3"],.3),...$([[0,.1,5.6,.24,.4],[0,1,6.7,.1,.4]],"tail3",.25),...Array.from({length:5},(t,e)=>({a:[0,-.05-e*.07,5.5+e*.35],b:[0,-.5-e*.06,5.9+e*.35],ra:.22,rb:.1,w:.35,k:.15,bone:"tail3"}))],bones:[["neck","body",[0,.05,-2.3]],["head","neck",[0,.1,-3.4]],["jaw","head",[0,-.1,-3.7]],["tail","body",[0,0,2]],["tail2","tail",[0,0,3.6]],["tail3","tail2",[0,.05,5.4]],...i.bones],ex:[...yo(10,.42,.16,-.1,-.08,-4.4,-6.1,.26),...yo(9,.36,.14,-.22,-.26,-4.5,-5.95,.2,"jaw",1)],eye:["head",.54,.34,-4.25,.12],roar:.5}},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Oh([["fl",.5,-.25,-1.2,1.35,.34,.8],["hl",.32,-.2,1.1,.7,.2,.5]]);return{swim:1,fish:1,res:.054,paint:vn("#5279a4","#f2f1e6","#24487c",.05,1.1,"stripe",1.2),legs:[],prims:[...$([[0,0,2,.28,.85],[0,.05,.9,.6,.9],[0,.08,-.4,.78,.92],[0,.05,-1.5,.6,.95]],"body",.35),...$([[0,.05,-1.4,.58,.95],[0,.04,-2,.42,.92],[0,0,-2.6,.15,.9],[0,-.02,-3.7,.06]],"head",.16),...$([[0,-.2,-2,.22],[0,-.14,-2.7,.085],[0,-.12,-3.6,.035]],"jaw",.03),...Array.from({length:4},(t,e)=>({a:[0,.6,-.45+e*.16],b:[0,1.38-e*.12,.15+e*.16],ra:.2,rb:.07,w:.4,k:.14,bone:"body"})),...i.out,...$([[0,0,1.8,.3,.8],[0,0,2.9,.15,.7]],"tail",.18),...$([[0,0,2.8,.17,.45],[0,.75,3.55,.14,.4],[0,1.2,3.9,.05,.5]],"tail2",.14),...$([[0,0,2.8,.17,.45],[0,-.7,3.5,.14,.4],[0,-1.1,3.85,.05,.5]],"tail2",.14)],bones:[["head","body",[0,.05,-1.5]],["jaw","head",[0,-.1,-2]],["tail","body",[0,0,1.6]],["tail2","tail",[0,0,2.8]],...i.bones],ex:[],eye:["head",.36,.16,-2.05,.15]}},\uC544\uB974\uCF08\uB860:()=>{let i=Oh([["fl",1,0,-1,2.1,.34,.9],["hl",.8,0,1.4,.95,.3,.7]]),t=vn("#4f8a5a","#f0e2b0","#2f5a3c",.1,1,"spot",1.8);return{swim:1,turtle:1,res:.07,paint:(e,n,s,r,o,a,l)=>{let c=t(e,n,s,r,o,a,l);if(n>.12&&Math.abs(s)<2.3&&Math.abs(e)<1.5){let h=Math.abs(e)*1.5,u=s*1.25+Math.floor(h)%2*.5,f=Math.min(Math.abs(h-Math.round(h)),Math.abs(u-Math.round(u)));c.copy(Ct("#a8662f")).lerp(Ct("#e2a552"),ht(.05,.32,f)).multiplyScalar(.85+.3*Ee(e*3,s*3))}return c},legs:[],prims:[{a:[0,.2,-.95],b:[0,.2,1.05],ra:1.15,rb:.92,w:1.32,flat:.62,k:.25,bone:"body"},...$([[0,.15,-1.6,.46],[0,.22,-2.4,.4]],"neck",.2),...$([[0,.25,-2.45,.44],[0,.2,-2.95,.32,.9],[0,.06,-3.35,.15,.8]],"head",.12),...$([[0,-.02,-2.6,.24],[0,-.1,-3.2,.1]],"jaw",.05),...i.out,...$([[0,.05,1.8,.2],[0,0,2.7,.05]],"tail",.12)],bones:[["neck","body",[0,.15,-1.7]],["head","neck",[0,.22,-2.45]],["jaw","head",[0,.1,-2.6]],["tail","body",[0,.05,1.8]],...i.bones],ex:[],eye:["head",.37,.36,-2.78,.095]}}},Sg={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:[1.5,-4.05,1.63,-2.75,.6],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[10.5,-6.7,10.64,-5.35,.5],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:[1.415,-3.85,1.51,-2.95,.35],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:[3.65,-4.2,3.76,-2.95,.45],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[1.02,-3.3,1.14,-2.35,.7],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[5.17,-5.2,5.33,-2.95,.75],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[3.745,-4.7,3.82,-3.5,.35],\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:[3.65,-4.2,3.76,-2.95,.45],\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:[2.7,-2.75,2.79,-1.85,.3],\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:[2.315,-1.85,2.4,-1.2,.18],\uAC08\uB9AC\uBBF8\uBB34\uC2A4:[4.61,-2.9,4.71,-2,.26],\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[2.64,-2.65,2.74,-1.85,.4],\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[3.43,-5.6,3.68,-3.6,.4],\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:[4.62,-8.75,4.78,-7.95,.4],\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:[1.05,-9.3,1.13,-8.5,.3],\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:[-.17,-6.5,-.14,-4.1,.7],\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[-.085,-3.9,-.1,-2.3,.2],\uC544\uB974\uCF08\uB860:[-.01,-3.6,.06,-2.75,.35]},Lb=Object.keys(wg),md={\uD504\uD14C\uB77C\uB178\uB3C8:()=>zh([...$([[0,0,1.2,.12],[0,0,.6,.3],[0,.05,-.35,.42],[0,.2,-1.05,.24],[0,.42,-1.6,.25]],0,.2),...$([[0,.42,-1.65,.24,.85],[0,.38,-2.2,.13,.8],[0,.25,-3.4,.03]],0,.1),...$([[0,.5,-1.6,.13,.5],[0,.95,-1,.1,.5],[0,1.2,-.3,.03,.6]],0,.1),...je(i=>[qe(.16*i,.52,-1.74,.1,0,.06),...$([[.15*i,-.05,.8,.13],[.2*i,-.12,1.6,.05]],0,.08)])],.045,(i,t,e,n,s)=>{let r=Ee(e*2,t*2);return e<-2?Ct("#d9a04c").multiplyScalar(.8+r*.4):t>.62?Ct("#2f8f8a").lerp(Ct("#e0733a"),ht(.8,1.2,t)):Ct("#e6cfa4").lerp(Ct("#a8623a"),ht(-.4,.3,s+(r-.5)))}),\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:()=>zh([...$([[0,0,1,.1],[0,0,.5,.27],[0,.04,-.35,.36],[0,.16,-.95,.22]],0,.18),...$([[0,.18,-.9,.22],[0,.42,-1.9,.13],[0,.62,-2.8,.13]],0,.12),...$([[0,.66,-2.8,.2,.8],[0,.62,-3.4,.14,.75],[0,.42,-5.1,.025]],0,.1),...$([[0,.78,-2.95,.1,.45],[0,1.12,-2.55,.06,.45]],0,.08),...je(i=>[qe(.13*i,.74,-2.95,.08,0,.05),...$([[.14*i,-.05,.7,.12],[.2*i,-.12,1.9,.045]],0,.08)])],.042,(i,t,e,n,s)=>{let r=Ee(e*2,t*2);return e<-3.15?Ct("#e6b45a").lerp(Ct("#c8542e"),ht(-3.6,-4.8,e)*.7).multiplyScalar(.8+r*.4):t>.86?Ct("#d8432f"):Ct("#f4efe0").lerp(Ct("#4c5c78"),ht(-.35,.3,s+(r-.5))).lerp(Ct("#f6f0de"),e<-1&&e>-2.6?.5:0)})},kh=(i,t,e,n,s,r,o)=>{let a=Math.hypot(t-s,e-r);return Math.abs(i)>n&&a<o?a<o*.55?"#101418":"#ffffff":0},En=(i,t,e,n,s=.16)=>({a:i,b:t,ra:e,rb:n,w:s,k:.06,bone:0}),gd={\uC5F4\uB300\uC5B4:()=>pn([{a:[0,0,-.35],b:[0,0,.3],ra:.62,rb:.5,w:.34,k:.1,bone:0},En([0,.5,0],[0,1.05,.62],.2,.06),En([0,-.5,0],[0,-1,.62],.2,.06),En([0,0,.75],[0,.3,1.15],.14,.12),En([0,0,.75],[0,-.3,1.15],.14,.12),{a:[0,-.05,-.85],b:[0,-.06,-1.05],ra:.16,rb:.08,w:.6,k:.15,bone:0}],.05,(i,t,e)=>{let n=kh(i,t,e,.06,.14,-.68,.13);return n?Ct(n):Math.sin(e*7.2+.4)>.25&&e<.6?Ct("#22252e"):Ct("#ffd21f").lerp(Ct("#fff6d8"),ht(-.3,.5,-e))}),\uD770\uB3D9\uAC00\uB9AC:()=>pn([{a:[0,0,-.5],b:[0,0,.45],ra:.42,rb:.3,w:.55,k:.1,bone:0},{a:[0,0,-.6],b:[0,-.02,-.85],ra:.3,rb:.2,w:.7,k:.1,bone:0},En([0,.32,-.2],[0,.42,.4],.16,.12),En([0,-.3,.15],[0,-.42,.4],.12,.08),En([0,0,.8],[0,0,1.15],.16,.26),...je(i=>[En([.2*i,-.05,-.2],[.5*i,-.1,.05],.12,.14,.8)])],.045,(i,t,e)=>{let n=kh(i,t,e,.06,.1,-.74,.11);if(n)return Ct(n);let s=[-.45,.12,.68].map(o=>Math.abs(e-o+t*t*.25)),r=Math.min(...s);return r<.1?Ct("#ffffff"):r<.15||e>1.22?Ct("#1c1c22"):Ct("#ff6a1f")}),\uD30C\uB791\uB3D4:()=>pn([{a:[0,0,-.4],b:[0,0,.5],ra:.5,rb:.3,w:.36,k:.1,bone:0},{a:[0,-.02,-.7],b:[0,-.05,-.95],ra:.24,rb:.1,w:.6,k:.12,bone:0},En([0,.42,-.3],[0,.42,.6],.14,.1),En([0,-.4,-.05],[0,-.38,.6],.12,.09),En([0,.02,.95],[0,.42,1.35],.12,.06),En([0,-.02,.95],[0,-.42,1.35],.12,.06),En([0,0,.6],[0,0,1.05],.16,.14,.3)],.045,(i,t,e)=>{let n=kh(i,t,e,.06,.12,-.68,.11);if(n)return Ct(n);if(e>.85)return Ct("#ffd52a");let s=Math.hypot((e-.12)*.8,t-.14);return s>.26&&s<.42&&e>-.4?Ct("#10163a"):Ct("#1f7bff").lerp(Ct("#58b6ff"),ht(.1,-.5,t))}),\uBD84\uD64D\uCE58:()=>pn([{a:[0,0,-.55],b:[0,0,.5],ra:.3,rb:.2,w:.5,k:.1,bone:0},En([0,.22,-.1],[0,.5,.35],.14,.05),En([0,-.2,.1],[0,-.42,.4],.11,.05),En([0,0,.7],[0,.5,1.45],.13,.03),En([0,0,.7],[0,-.5,1.45],.13,.03)],.042,(i,t,e)=>{let n=kh(i,t,e,.05,.07,-.62,.09);return n?Ct(n):Ct("#ff5fb0").lerp(Ct("#a44cff"),ht(-.2,.5,e)).lerp(Ct("#ffd36a"),ht(.9,1.4,e))}),\uC554\uBAA8\uB098\uC774\uD2B8:()=>{let i=[];for(let n=0;n<30;n++){let s=n/29,r=s*12.2+.3,o=.1+s*s*.72,a=.05+s*s*.3;i.push([0,Math.sin(r)*o,Math.cos(r)*o,a,.95])}let t=i[i.length-1],e=Array.from({length:8},(n,s)=>{let r=s/8*6.283;return $([[Math.cos(r)*.13,t[1]+.05+Math.sin(r)*.13,t[2]-.1,.07],[Math.cos(r)*.24,t[1]+.3+Math.sin(r)*.2,t[2]-.75,.02]],0,.06)[0]});return pn([...$(i,0,.02),...e],.045,(n,s,r)=>{let o=Math.hypot(s,r),a=Math.atan2(s,r);return o>1.13?Ct("#ffb3a0"):(Math.sin(a*11)>.1?Ct("#e2873c"):Ct("#fff0cf")).multiplyScalar(.9)})}},bo=Object.keys(gd),vd=[...Lb,...Object.keys(md)],Db=new Set(["\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4"]),Nb=(i,t,e=0)=>{let n=xd(_d(i)).f,s=9;for(;s>0&&n(e,s,t)>0;)s-=.02;return s},zh=(i,t,e)=>pn(_d(i),t,e);function Tg(i){if(md[i]||gd[i])return{geo:(md[i]||gd[i])()};let t=wg[i]();{let[g,v,w,M,A]=Sg[i],b=t.res*1.05;t.prims.push({a:[0,g,v],b:[0,w,M],ra:b*1.15,rb:b*.8,w:A/b,k:.02,cut:!0,bone:"head"})}if(t.raw=t.prims,t.prims=_d(t.prims),t.swim)for(let g of t.prims)g.fold=(g.fold??.15)*.35;{let[,g,v,w,M]=t.eye,[A,b,x,y]=Sg[i],T=xd(t.prims).f,S=_e(b,y,.3),C=t.paint,L=t.duck?.5:.62,P=Math.sqrt(1-L*L),D=t.res;for(;D<1.5&&T(L*D,A+(x-A)*.3+t.res*1.6+P*D,S)<0;)D+=t.res*.25;let k=L*D,V=A+(x-A)*.3+t.res*1.6+P*D,F=Math.max(t.res*.9,D*.2);t.paint=(Y,H,j,...ut)=>{let Z=C(Y,H,j,...ut),st=Math.abs(Y),z=Math.hypot(st-g,H-v,j-w),et=Math.hypot(st-k,(H-V)*1.3,(j-S)*.7);return Z.multiplyScalar(_e(.34,1,ht(M*.95,M*2.3,z))*_e(.22,1,ht(F*.5,F*1.3,et)))}}t.onTop&&t.ex.push(...t.onTop.map(([g,v,w,M,A])=>(A.translate(v,Nb(t.raw,w,v)+M,w),[g,A]))),t.bones=[["body",null,[0,0,0]],...t.bones];let e={geo:pn(t.prims,t.res,t.paint,t.bones),low:pn(t.prims.map(g=>g.cut?g:{...g,ra:Math.max(g.ra,t.res*1.35),rb:Math.max(g.rb,t.res*1.35)}),t.res*2.3,t.paint,t.bones)},n=g=>t.bones.findIndex(v=>v[0]===g),s=(g,v)=>{let w=g.index?g.toNonIndexed():g,M=w.attributes.position.count,A=new Float32Array(M*4),b=new Uint16Array(M*4);for(let x=0;x<M;x++)A[x*4]=1,b[x*4]=n(v);for(let x of Object.keys(w.attributes))["position","normal","color"].includes(x)||w.deleteAttribute(x);return w.setAttribute("skinIndex",new Le(b,4)),w.setAttribute("skinWeight",new Le(A,4)),w};t.ex.length&&(e.horn=Tn(t.ex.map(([g,v])=>s(v,g))));let[r,o,a,l,c]=t.eye;e.eyes=Tn([1,-1].map(g=>{let v=Hh(c,Db.has(i)?"#e39a2c":"#7a4a1e");return v.rotateY(g>0?.28:Math.PI-.28),v.translate(o*g,a,l),s(v,r)}));let{prims:h,raw:u,onTop:f,paint:d,ex:p,eye:_,...m}=t;return e.meta=m,e}var Eg=i=>{let t={};for(let e in i)if(i[e].a){let n=t[e]=new be;for(let s in i[e].a)n.setAttribute(s,new Le(...i[e].a[s]));i[e].i&&n.setIndex(new Le(i[e].i,1))}else t[e]=i[e];return t};var Ag=(i,t,e)=>new U(i,t,e),Ub=ve("SKIN",{scale:.72}),bd=ve("SKIN",{scale:1.15}),Fb=ve("SKIN",{scale:1.75}),Lg=ve("HORN"),So=ve("CARD",{roughness:.08,envMapIntensity:1.6});So.customProgramCacheKey=()=>"eye";{let i=So.onBeforeCompile;So.onBeforeCompile=t=>{i(t),t.fragmentShader=t.fragmentShader.replace("rgh = .78;","rgh = .06;").replace(/\{ float bk[^}]*\}/,"")}}var wo={},Dg={},yd=[],To=[...vd,...bo],Ng=i=>wo[i].geo;function Ug(){let i=[...vd,...bo].sort((r,o)=>/사우루스|톱스/.test(o)-/사우루스|톱스/.test(r)),t=new Set(i),e={};for(let r of i)Dg[r]=new Promise(o=>e[r]=o);let n=(r,o)=>{t.has(r)&&(t.delete(r),wo[r]=o,e[r]())},s=()=>{for(let r of yd)r.terminate();yd=[],(async()=>{for(let r of[...t])n(r,Tg(r)),await new Promise(o=>setTimeout(o))})()};try{let r=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",o=0;for(let a=0;a<De((navigator.hardwareConcurrency||4)-1,1,5);a++){let l=new Worker("grow.js"+(r?"?"+r:""));yd.push(l);let c=()=>{o<i.length?l.postMessage(i[o++]):l.terminate()};l.onmessage=h=>{n(h.data[0],Eg(h.data[1])),c()},l.onerror=h=>{h.preventDefault(),s()},c()}}catch{s()}}var Fg=i=>Dg[i];function Wh(i){let t=wo[i];if(!t.low)return Ob(i,t);let e=new Ue,n={},s=[],r=t.meta,o=m=>r.bones.find(g=>g[0]===m)[2];for(let[m,g,v]of r.bones){let w=new Kr,M=g?o(g):[0,0,0];w.position.set(v[0]-M[0],v[1]-M[1],v[2]-M[2]),n[m]=w,s.push(w),g&&n[g].add(w)}let a=new er(t.geo,Ub);a.add(n.body),a.updateMatrixWorld(!0);let l=new ba(s),c=[a];t.horn&&c.push(new er(t.horn,Lg)),c.push(new er(t.eyes,So));for(let m of c)m.bind(l,a.matrixWorld),m.frustumCulled=!1,e.add(m);let h=c[c.length-1];a.castShadow=a.receiveShadow=!0,t.horn&&(c[1].castShadow=!0),e.userData.lod=m=>{let g=m?t.low:t.geo;a.geometry!==g&&(a.geometry=g),h.visible=!m,a.castShadow=!m};let u=r.legs.flatMap((m,g)=>["R","L"].map((v,w)=>[n[m+v],n[m+v+"2"],n[m+v+"3"],(r.legs.length>1?g*.5:0)*Math.PI+w*Math.PI,m==="h"])),f=["neck","neck2","neck3","neck4"].filter(m=>n[m]),d=["tail","tail2","tail3","tail4"].filter(m=>n[m]),p=r.eat||0,_=f.length||1;return e.userData.hip=r.hip||1,e.userData.meta=r,e.userData.anim=(m,g)=>{let v=g.ph,w=g.k||0,M=g.roar||0,A=g.swing||0;if(r.swim){let x=r.fish?1:r.big?.75:.3,y=v*(r.turtle?.6:1);n.body.rotation.y=r.turtle?0:Math.sin(y)*.06*x,d.forEach((T,S)=>{n[T].rotation.y=Math.sin(y-.8-S*.75)*(.16+S*.1)*x});for(let[T,S,C]of[["fl",1,0],["hl",.8,1.4]])for(let[L,P]of[["R",1],["L",-1]])if(n[T+L]){let D=r.fish||r.big?.16:r.turtle?.6:.42;n[T+L].rotation.z=P*(Math.sin(y-C)*D*S+.05),n[T+L].rotation.x=Math.cos(y-C)*D*.5*S}f.forEach((T,S)=>{n[T].rotation.y=Math.sin(m*.8-S*.6)*.09,n[T].rotation.x=Math.sin(m*.6-S*.5)*.05+M*.08}),n.head.rotation.y=Math.sin(m*.8-2)*.1,n.jaw.rotation.x=-(.03+M*(r.roar||.4)),n.body.position.y=Math.sin(y)*(r.turtle?.12:.04);return}for(let[x,y,T,S,C]of u){let L=Math.sin(v+S)*.46*w,P=Math.max(0,Math.cos(v+S))*.75*w*(C?-1:1);x.rotation.x=L+(C?-P*.3:-P*.35),y.rotation.x=P,T.rotation.x=-(x.rotation.x+P)*.7}n.body.position.y=w*Math.abs(Math.sin(v))*.09,n.body.rotation.z=Math.sin(v)*.025*w,n.body.rotation.x=Math.sin(v*2)*.012*w-(g.dip||0);let b=g.eat||0;f.forEach((x,y)=>{n[x].rotation.x=Math.sin(m*1.3-y*.6)*.045+M*(r.roar?.1:.14)-b*p*(1.6/_)-(g.dip||0)*.1,n[x].rotation.y=Math.sin(m*.7-y*.5)*.1*(1-b*.4)+(g.look||0)/_}),n.head.rotation.x=Math.sin(m*1.3+1)*.05+M*.12-(w?Math.sin(v*2)*.02:0)+b*p*.3,n.head.rotation.y=Math.sin(m*.9)*.1,n.jaw.rotation.x=-(.03+Math.max(0,Math.sin(m*1.1))*.04+b*Math.max(0,Math.sin(m*5))*.12+M*(r.roar||.35)),d.forEach((x,y)=>{n[x].rotation.y=Math.sin(m*1.9-y*.8)*(.12+y*.05)*(r.whip?.6:1)+A*Math.sin(m*7-y*.7)*(.32+y*.1),n[x].rotation.x=Math.sin(m*1.1-y)*.04+(g.dip||0)*.8/d.length})},e.userData.anim(0,{ph:0}),e}function Og(i){let t=wo[i],e=[];if(t.low)for(let a of[t.low,t.horn].filter(Boolean)){let l=a.attributes.position,c=a.index,h=c?c.count:l.count;for(let u=0;u<h;u++){let f=c?c.getX(u):u;e.push(l.getZ(f),l.getY(f))}}else return null;let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a=0;a<e.length;a+=2)n=Math.min(n,e[a]),s=Math.max(s,e[a]),r=Math.min(r,e[a+1]),o=Math.max(o,e[a+1]);return{T:e,z0:n,z1:s,y0:r,y1:o}}var rl=i=>{let t=wo[i].geo;t.computeBoundingBox();let e=t.boundingBox;return wo[i].low?e.max.z-e.min.z:11.6};function Rg(i,t,e,n,s,r,o){let a=[],l=[],c=[],h=Ct(r),u=Ct(o),f=10;for(let p=0;p<=s;p++){let _=p/s,m=e(_),g=n(_);for(let v=0;v<=f;v++){let w=v/f;a.push(_*t*i,m[1]*(1-w)+g[1]*w-Math.sin(w*Math.PI)*.1*(1-_*.5),_e(m[0],g[0],w));let M=h.clone().lerp(u,ht(.5,1,w)*.8+_*.15).multiplyScalar(.8+.3*an(_*9,w*5)-(Math.abs(Math.sin(_*t*2.6+w*1.5))<.13?.18:0));l.push(M.r,M.g,M.b)}}for(let p=0;p<s;p++)for(let _=0;_<f;_++){let m=p*(f+1)+_;c.push(m,m+1,m+f+1,m+1,m+f+2,m+f+1)}let d=new be;return d.setAttribute("position",new Yt(a,3)),d.setAttribute("color",new Yt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var Sd=ve("SKIN",{scale:.9,side:ze}),Cg;function Vh(i,t=Sd){Cg||={};let e=Cg[i]||=(()=>{let o=()=>Ct("#a8623a");return{mi:Rg(i,2.2,a=>[-.5-.4*Math.sin(a*1.57),.06],a=>[1.05-.3*a-.22*Math.sin(a*Math.PI),0],14,"#b06a40","#e2b078"),mo:Rg(i,3.6,a=>[-.9+a*a*1.35,.04],a=>[.75-.38*Math.sin(a*3)+a*a*-.24,0],18,"#b06a40","#8c4a2c"),bi:pn($([[0,.04,-.45,.2],[1.1*i,.1,-.82,.13],[2.2*i,.06,-.9,.12]],0,.1),.035,o),bo:pn([...$([[0,0,-.9,.12],[1.3*i,.03,-.74,.07],[3.55*i,.03,.42,.015]],0,.05),...[0,1,2].flatMap(a=>$([[.05*i,0,-.92,.045],[(.05+a*.12)*i,-.06,-1.16+a*.04,.02]],0,.03))],.03,o)}})(),n=new Ue,s=new Ue,r=(o,a)=>{let l=new he(o,a);return l.castShadow=!0,l.frustumCulled=!1,l};return s.position.set(2.2*i,.05,0),s.add(r(e.mo,t),r(e.bo,bd)),n.add(r(e.mi,t),r(e.bi,bd),s),{g:n,flap(o,a=1){let l=Math.sin(o);n.rotation.z=i*(l*.4*a+.08),s.rotation.z=i*(Math.sin(o-.9)*.46*a-.12)}}}var Ig=ve("SKIN",{scale:.9,side:ze,color:"#8fa2c4"});function Ob(i,t){let e=i==="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",n=new Ue,s=new he(t.geo,bd);s.castShadow=!0,n.add(s),t.eye||=Hh(e?.06:.07);for(let l of[1,-1]){let c=new he(t.eye,So);c.position.set(...e?[.19*l,.75,-2.99]:[.23*l,.53,-1.78]),l<0&&(c.rotation.y=Math.PI),s.add(c)}let r=Vh(-1,e?Ig:Sd),o=Vh(1,e?Ig:Sd);r.g.position.x=-.25,o.g.position.x=.25,n.add(r.g,o.g);let a=e?2.2:4.4;return n.userData.anim=l=>{let c=.4+.6*ht(-.2,.6,Math.sin(l*.5));r.flap(l*a,c),o.flap(l*a,c),s.position.y=-Math.sin(l*a)*.12*c},n.userData.hip=1,n}var Md={},ZE=ve("CLOTH"),Pg=ve("CLOTH",{roughness:.6}),Bb=ve("BARK",{});function kb(i){let t=i?"f":"r";if(Md[t])return Md[t];let e=0,n=[...$([[0,-.35,1.3,.95,1.05],[0,-.2,.3,.92,1],[0,.1,-.55,.72,.92],[0,.42,-1.3,.5,.92],[0,.78,-2,.4,.95]],0,.3),...$([[0,.86,-2.1,.4,1],[0,.98,-2.6,.42,1.08],[0,.86,-3.2,.32,1.1],[0,.74,-3.85,.2,1.25]],0,.14),...je(l=>[qe(.36*l,1.27,-2.72,.19,0,.1),...$([[.3*l,1.32,-2.55,.1],[.34*l,1.24,-3.05,.05]],0,.07),qe(.4*l,.82,-2.45,.24,0,.16),qe(.13*l,.93,-3.8,.09,0,.06),...$([[.75*l,-.35,.2,.55],[.62*l,-.3,-.5,.35]],0,.3)])],s=[...$([[0,-.35,1.2,.8,1.05],[0,-.22,.2,.82,1.05],[0,.06,-.7,.6,.95],[0,.34,-1.5,.36],[0,.58,-2.2,.3]],0,.25),...$([[0,.62,-2.3,.33,.95],[0,.6,-2.85,.26,.95],[0,.42,-3.6,.14,.9],[0,.2,-4.9,.025]],0,.1),...$([[0,.82,-2.5,.16,.5],[0,1.18,-2.1,.13,.45],[0,1.4,-1.6,.04,.6]],0,.1),...je(l=>[qe(.25*l,.78,-2.6,.13,0,.07),qe(.55*l,-.1,-.6,.34,0,.25)])],r=i?(l,c,h,u,f)=>{let d=Ee(h*2+3,l*2);return h<-3?Ct("#d9a04c").multiplyScalar(.75+d*.5):c>.95&&h<-1.4?Ct("#2f8f8a").lerp(Ct("#e0733a"),ht(1.1,1.4,c)):Ct("#e0c795").lerp(Ct("#9c5834"),ht(-.5,.2,f+(d-.5))).lerp(Ct("#5d2f1c"),Gh.stripe(h,l,4)*.5*ht(.2,.8,f))}:(l,c,h,u,f)=>{let d=Ee(h*1.8+3,l*1.8);return Ct("#d2bb82").lerp(Ct("#4f7a3f"),ht(-.6,.1,f+(d-.5)*.8)).lerp(Ct("#22401f"),Gh.stripe(h,l,4.4)*.68*ht(.1,.7,f)).lerp(Ct("#b8752f"),ht(-2.9,-3.7,h)*.35).multiplyScalar(.8+d*.42)},o=Md[t]={body:zh(i?s:n,.036,r),eye:Hh(i?.085:.12)},a=i?[]:[[.86,-.85],[.93,-1.12],[1.03,-1.4],[1.14,-1.67],[1.25,-1.94],[1.36,-2.2],[1.42,-2.46]].map(([l,c],h)=>Mn(.12-h*.009,.36-h*.02,"#c8742e",0,l-.1,c,.55,0,0,.25));return a.length&&(o.spikes=Tn(a.map(l=>l.toNonIndexed()))),o}var zb;function Hb(){return zb||=(()=>{let i=[...$([[0,.035,.1,.062,1.25],[0,.075,.02,.06,1.35]],0,.05)];for(let e=0;e<4;e++){let n=-.068+e*.045,s=.031-(e===3||e===0?.003:0);i.push(...$([[n,.088,-.005,s],[n,.062,-.075,s],[n,-.004,-.092,s*.95],[n,-.052,-.055,s*.85]],0,.012))}i.push(...$([[-.075,.03,.075,.034],[-.1,.005,-.005,.031],[-.075,-.045,-.05,.026]],0,.02),...$([[0,.015,.14,.066,1.1],[0,-.02,.23,.07,1.05]],0,.05));let t=[...$([[0,-.02,.2,.088,1.05],[0,-.06,.32,.1],[0,-.17,.6,.115],[0,-.36,.98,.14]],0,.05),{a:[0,-.015,.185,0],b:[0,-.022,.215,0],ra:.1,rb:.1,w:1.05,k:.02,bone:0},...[.36,.47,.6,.74].map((e,n)=>({a:[-.05,-.02-(e-.2)*.5,e],b:[.07,-.05-(e-.2)*.42,e+.04],ra:.1,rb:.095,w:1.1,k:.05,bone:0}))];return{hand:pn(i,.0085,(e,n,s)=>{let r=Ee(e*20,s*20+n*9);return Ct("#b07f4a").multiplyScalar(.6+r*.75)}),sleeve:pn(t,.017,(e,n,s)=>{let r=s<.235?.55:1;return new Et(r,r,r)})}})()}var sl=(i,t,e,n,s,r,o,a=0,l=0,c=0)=>Oe(new li(i,t,e,18,4),n).applyMatrix4(new te().compose(Ag(s,r,o),new Je().setFromEuler(new Xe(a,l,c)),Ag(1,1,1))).toNonIndexed();function Bg(i,t){let e=i==="fly",n=kb(e),s=Hb(),r=new Ue,o=(p,_)=>{let m=new he(p,_);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m},a=new Ue;a.position.set(0,1.6,0),a.scale.set(.92,.88,1),a.add(o(n.body,Fb)),n.spikes&&a.add(o(n.spikes,Lg));for(let p of[1,-1]){let _=o(n.eye,So);_.position.set((e?.34:.49)*p,e?.8:1.26,e?-2.66:-2.8),_.rotation.y=p>0?.5:Math.PI-.5,a.add(_)}r.add(a);let l=new Ue;l.position.set(0,2.72,-1.02);let c=ve("HORN",{metalness:.85,roughness:.3});l.add(o(Tn([sl(.042,.046,1.42,"#7a4a28",0,0,0,0,0,Math.PI/2),sl(.05,.08,.62,"#5c3519",0,-.3,.03,.1)]),Bb),o(Tn([sl(.056,.056,.07,"#d8a645",.7,0,0,0,0,Math.PI/2),sl(.056,.056,.07,"#d8a645",-.7,0,0,0,0,Math.PI/2),sl(.062,.062,.1,"#d8a645",0,0,0,0,0,Math.PI/2),Oe(new ir(.13,.02,10,26),"#d8a645").applyMatrix4(new te().makeTranslation(0,.16,0)).toNonIndexed()]),c));let h=ve("CLOTH");h.color.set(t);for(let p of[1,-1]){let _=new Ue;_.add(o(s.hand,Pg),o(s.sleeve,h)),_.scale.set(p*1.35,1.35,1.35),_.position.set(.47*p,.005,.01),_.rotation.set(.12,-.2*p,0),l.add(_)}r.add(l);let u=Oe(new Sn(1,40,24),"#6e3b1f",(p,_)=>.6+.5*_).toNonIndexed();u.scale(.93,.62,1.05),u.translate(0,1.55,.42),r.add(o(u,Pg));let f,d;if(e){f=Vh(-1),d=Vh(1);for(let[p,_]of[[f,-1],[d,1]])p.g.position.set(.62*_,1.3,-1.15),p.g.scale.set(1.25,.9,1.05),r.add(p.g)}return r.userData.anim=(p,_,m,g)=>{if(a.rotation.y=-_*.2,a.rotation.z=-_*.1,a.rotation.x=e?Math.sin(p*2.4)*.03+m*.12:Math.sin(g*2)*.03+m*.16,l.rotation.z=-_*.5,l.rotation.y=-_*.22,e){let v=p*(3.2+m*5);f.flap(v),d.flap(v)}},r}var Uo={};tm(Uo,{CEIL:()=>zs,CN:()=>iu,DEEP:()=>Do,FLOW:()=>Io,HALF:()=>ln,HOMES:()=>Qh,ISLES:()=>ks,LAG:()=>mn,LOOK:()=>Gb,MIST:()=>iS,MISTS:()=>au,N:()=>Xn,RIVER:()=>Ri,SNOW:()=>No,STEP:()=>Bs,SZ:()=>Lo,TOUR:()=>Yd,VOLC:()=>Ge,bakeChunks:()=>Bd,bakePlants:()=>zd,bakeRows:()=>Od,biome:()=>fs,canopyAt:()=>dr,clamp:()=>De,clouds:()=>tu,eggG:()=>Qg,eggMat:()=>t1,ground:()=>tn,home:()=>kd,inCloud:()=>Xd,isles:()=>Zb,lerp:()=>_e,lod:()=>ru,makeClouds:()=>Gd,makeExtras:()=>qd,makeNest:()=>ou,makePools:()=>Hd,refill:()=>su,river:()=>Yg,rows:()=>ll,sortClouds:()=>Wd,ss:()=>ht,terrain:()=>Po,under:()=>Vd,warm:()=>Ud});var Gb=[{top:"#1f5fb8",hor:"#9cc6e6",sun:"#ffedc9",si:3.6,gnd:"#4d5b2c",env:.75,cov:.4,g:"#5f7d2a",rock:"#7d7566",path:"#a98a5c",fog:330},{top:"#2b62ad",hor:"#eac79a",sun:"#ffe0b4",si:4,gnd:"#8a5a34",env:.7,cov:.33,g:"#a07a48",rock:"#ad6c45",path:"#c2996c",fog:340},{top:"#1c69ae",hor:"#b5e0e2",sun:"#fff0cf",si:3.6,gnd:"#4a6b50",env:.8,cov:.4,g:"#567a30",rock:"#6b7270",path:"#a8966a",fog:330},{top:"#33202c",hor:"#bd6038",sun:"#ffb488",si:3.8,gnd:"#4a2a22",env:.95,cov:.56,g:"#3c3230",rock:"#3a3032",path:"#6f5c52",fog:300},{top:"#2c3a78",hor:"#efb490",sun:"#ffd2a4",si:3.5,gnd:"#54502f",env:.75,cov:.42,g:"#5f8232",rock:"#7c6c60",path:"#b39672",fog:340}].map(i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,typeof e=="string"?Ct(e):e]))),Se={ground:ve("GROUND"),rockO:ve("ROCK",{moss:.25,mossC:"#8f7a42"}),rockG:ve("ROCK",{moss:1}),rockD:ve("ROCK"),strata:ve("ROCK",{moss:.8,mossC:"#6f7a38"}),bark:ve("BARK"),plant:ve("CLOTH",{roughness:.7}),egg:ve("EGG"),leaves:ve("CARD",{map:Wn.leaves,alphaTest:.42,side:ze,sway:.012}),frond:ve("CARD",{map:Wn.frond,alphaTest:.4,side:ze,sway:.012}),fern:ve("CARD",{map:Wn.fern,alphaTest:.4,side:ze,sway:.04}),grass:ve("CARD",{map:Wn.grass,alphaTest:.4,side:ze,sway:.09}),flowers:ve("CARD",{map:Wn.flowers,alphaTest:.4,side:ze,sway:.06}),crystal:new sr,coral:ve("HORN",{roughness:.55,emissive:"#ffffff",emissiveIntensity:0}),kelp:ve("CARD",{map:Wn.kelp,alphaTest:.35,side:ze,sway:.035}),fan:ve("CARD",{map:Wn.fan,alphaTest:.35,side:ze,sway:.03})};Se.crystal=ve("HORN",{emissive:"#ff5a1a",emissiveIntensity:.9,roughness:.2});var Wt=(()=>{let i=7;return(e=0,n=1)=>(i=i*16807%2147483647,e+(n-e)*i/2147483647)})(),Qe=0,Os=(i,t)=>Oe(pn($(i,0,.15),Math.max(.05,i[0][3]*.28)*(Qe?2:1),()=>new Et(1,1,1)),t),wd=i=>{let t=[],e=Qe?1.5:1;for(let[n,s,r,o,a]of i)for(let l=0,c=Math.ceil(a*(Qe?.36:1));l<c;l++){let h=Wt(-.55,1),u=Wt(0,6.283),f=Math.sqrt(1-h*h),d=[f*Math.cos(u),h,f*Math.sin(u)],p=o*Wt(.72,1.02),_=s+d[1]*p*.8;t.push({p:[n+d[0]*p,_,r+d[2]*p],r:[Wt(0,6.28),Wt(-.9,.9),Wt(0,6.28)],w:o*e*Wt(.95,1.35),h:o*e*Wt(.95,1.35),mid:1,n:[d[0],d[1]*.9+.35,d[2]],c:.5+.62*ht(-.6,.9,d[1])*Wt(.85,1.1)})}return cs(t)},Td=(i,t,e,n)=>Os([[0,-.4,0,t*1.7],[e*.1,i*.12,0,t*1.05],[e*.4,i*.5,.1,t*.8],[e,i,0,t*.5]],n),Id={tree:()=>[[Tn([Td(6.2,.42,.5,"#6b5138"),Os([[.25,3.6,0,.2],[1.8,5.8,.5,.1]],"#6b5138"),Os([[.2,4,0,.18],[-1.6,6.2,-.4,.09]],"#6b5138")]),Se.bark],[wd([[.4,7.8,0,2.3,46],[2.1,6.7,.6,1.7,30],[-1.7,7,-.5,1.8,32],[.3,6.6,1.9,1.5,24],[.2,6.5,-1.9,1.5,24]]),Se.leaves]],tall:()=>[[Tn([Td(11,.5,-.6,"#5d4a36"),Os([[-.4,7.5,0,.2],[1.6,9.8,.4,.1]],"#5d4a36")]),Se.bark],[wd([[-.5,13,0,2.6,52],[1.6,11.2,.4,1.9,34],[-2.4,11.4,-.4,1.9,34],[-.4,10.4,1.8,1.6,24]]),Se.leaves]],palm:()=>{let i=[],t=[1.1,7.4];for(let e=0;e<17;e++){let n=e*2.399,s=e/17;i.push({p:[t[0],t[1],0],r:[n,-_e(.35,1.45,s)+.2,Wt(-.25,.25)],w:1.35,h:Wt(3.6,4.7),seg:Qe?3:7,droop:_e(.42,.62,s),fold:.1,up:.5,shade:.55,c:_e(1.08,.66,s)})}return[[Os([[0,-.4,0,.46],[.05,.6,0,.3],[.3,3.6,0,.23],[1.1,7.3,0,.2],[1.1,7.6,0,.28]],"#7d6a4d"),Se.bark],[cs(i),Se.frond]]},fern:()=>{let i=[];for(let t=0;t<(Qe?7:13);t++)i.push({p:[0,.02,0],r:[t*2.399,_e(-.25,-1,t/(Qe?7:13)),0],w:Qe?.9:.62,h:Wt(1.3,1.9),seg:Qe?2:4,droop:.55,fold:.1,up:.6,shade:.4,c:Wt(.8,1.15)});return[[cs(i),Se.fern]]},grass:()=>{let i=[];for(let t=0;t<6;t++)i.push({p:[Wt(-.8,.8),-.06,Wt(-.8,.8)],r:[t*1.05+Wt(-.4,.4),Wt(-.85,-.25),0],w:Wt(1.1,1.6),h:Wt(.6,1.05),n:[0,1,0],shade:.78,c:1});return[[cs(i),Se.grass]]},flowers:()=>{let i=[];for(let t=0;t<3;t++)i.push({p:[Wt(-.4,.4),-.05,Wt(-.4,.4)],r:[t*1.05+Wt(-.2,.2),Wt(-.12,.12),0],w:1.5,h:Wt(.95,1.25),n:[0,1,0],shade:.6,c:1});return[[cs(i),Se.flowers]]},reed:()=>{let i=[];for(let t=0;t<7;t++)i.push({p:[Wt(-.5,.5),0,Wt(-.5,.5)],r:[Wt(0,6.28),Wt(-.12,.12),0],w:1.1,h:Wt(1.6,2.6),n:[0,1,.2],shade:.5,c:.9});return[[cs(i),Se.grass]]},lily:()=>{let i=[];for(let t=0;t<5;t++){let e=new As(Wt(.4,.85),26,.25,5.75);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let s=1;s<n.count;s++)n.setY(s,.05);e.computeVertexNormals(),e.rotateY(Wt(0,6)),e.translate(Wt(-1.7,1.7),.02+t*.006,Wt(-1.7,1.7)),i.push(Oe(e.toNonIndexed(),t%2?"#3f6b2c":"#527c34"))}for(let t=0;t<14;t++){let e=new Sn(.2,10,8);e.scale(.34,.22,1),e.translate(0,0,.17),e.rotateX(t<8?-.35:-.95),e.rotateY(t*(t<8?.785:1.05)),e.translate(.2,.16,.1),i.push(Oe(e.toNonIndexed(),t<8?"#f3a9c4":"#fbe0ea"))}return[[Tn(i),Se.plant]]},cactus:()=>[[Oe(pn([...$([[0,-.3,0,.34],[0,3,0,.32],[0,3.3,0,.2]],0,.1),...$([[0,1.3,0,.2],[.85,1.5,0,.22],[.9,2.6,0,.19]],0,.1),...$([[0,1.7,0,.18],[-.7,1.9,.1,.18],[-.75,2.7,.1,.15]],0,.1)],.07,()=>new Et(1,1,1)),"#5e7d45",(i,t,e)=>.72+.34*Math.abs(Math.sin(Math.atan2(e,i)*7))),Se.plant]],dead:()=>[[Tn([Td(5.5,.3,.8,"#2c2422"),Os([[.3,2.6,0,.15],[1.9,4.6,.5,.05]],"#2c2422"),Os([[.35,3.2,0,.13],[-1.1,4.9,-.6,.05]],"#2c2422"),Os([[.7,4.8,0,.1],[1,6.4,-.7,.03]],"#2c2422")]),Se.bark]],bush:()=>[[wd([[0,.75,0,1,40],[.8,.5,.2,.7,22],[-.75,.5,-.1,.72,22]]),Se.leaves],[Tn(Array.from({length:Qe?10:22},(i,t)=>{let e=t*2.4,n=new Sn(.09,Qe?5:10,Qe?4:7);return n.translate(Math.cos(e)*Wt(.6,1.25),Wt(.5,1.35),Math.sin(e)*Wt(.6,1)),Oe(n,"#c7262e")})),Se.egg]],coralA:()=>{let i=[],t=(e,n,s,r,o,a,l,c)=>{let h=e+r*a,u=n+a*Wt(.75,1),f=s+o*a;if(i.push(...$([[e,n,s,l],[h,u,f,l*.72]],0,.07)),c)for(let d=0;d<(Qe?2:3);d++){let p=Wt(0,6.28);t(h,u,f,Math.cos(p)*.75,Math.sin(p)*.75,a*.74,l*.74,c-1)}else i.push({a:[h,u,f],b:[h,u+.05,f],ra:l*.95,rb:l*.95,w:1,k:.05,bone:0})};for(let e=0;e<3;e++){let n=e*2.1;t(Math.cos(n)*.15,-.2,Math.sin(n)*.15,Math.cos(n)*.4,Math.sin(n)*.4,.85,.17,2)}return[[Oe(pn(i,Qe?.13:.065,()=>new Et(1,1,1)),"#ffffff",(e,n)=>.55+.5*ht(0,2,n)),Se.coral]]},coralB:()=>{let i=new Sn(1.1,Qe?18:48,Qe?12:32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.055*Math.sin((an(n*2+4,r*2+s*2)*9+n*3)*3.2)+(an(n*1.4+9,r*1.4)-.5)*.3;t.setXYZ(e,n*o,Math.max(-.2,s*o*.72),r*o)}return i.computeVertexNormals(),[[Oe(i,"#ffffff",(e,n)=>.55+.5*n),Se.coral]]},coralC:()=>[[Oe(pn(Array.from({length:6},(i,t)=>{let e=t*1.9,n=t?.55:0,s=1+Ke(t,9)*1.5;return[...$([[Math.cos(e)*n,-.2,Math.sin(e)*n,.2],[Math.cos(e)*n*1.25,s,Math.sin(e)*n*1.25,.3]],0,.08),{a:[Math.cos(e)*n*1.25,s-.3,Math.sin(e)*n*1.25],b:[Math.cos(e)*n*1.3,s+.5,Math.sin(e)*n*1.3],ra:.17,rb:.22,w:1,k:.05,cut:!0,bone:0}]}).flat(),Qe?.13:.07,()=>new Et(1,1,1)),"#ffffff",(i,t)=>.5+.3*t),Se.coral]],fan:()=>[[cs(Array.from({length:3},(i,t)=>({p:[Wt(-.25,.25),-.1,Wt(-.2,.2)],r:[t*1.1+Wt(-.3,.3),Wt(-.15,.15),0],w:Wt(2,2.6),h:Wt(1.9,2.5),shade:.6,c:1}))),Se.fan]],kelp:()=>{let i=[];for(let t=0;t<(Qe?3:6);t++)i.push({p:[Wt(-.7,.7),-.1,Wt(-.7,.7)],r:[Wt(0,6.28),Wt(-.1,.1),0],w:Qe?1.1:.8,h:Wt(4.5,8),seg:5,droop:.12,shade:.55,c:Wt(.9,1.2)});return[[cs(i),Se.kelp]]},shell:()=>[[Tn([0,1,2].map(i=>{let t=i*2.2;new li(.42,.42,.16,5).dispose();let n=new eo;for(let r=0;r<=40;r++){let o=r/40*6.283,a=.26+.24*Math.pow(Math.abs(Math.cos(o*2.5)),1.4);r?n.lineTo(Math.cos(o)*a*1.4,Math.sin(o)*a*1.4):n.moveTo(a*1.4,0)}let s=new Ua(n,{depth:.05,bevelEnabled:!0,bevelSize:.06,bevelThickness:.07,bevelSegments:3,curveSegments:4});return s.rotateX(-Math.PI/2),s.translate(Math.cos(t)*1.3,.1,Math.sin(t)*1.3),Oe(s,["#ff8a3a","#ff5d7a","#ffd04a"][i])})),Se.coral]],crystal:()=>[[Tn(Array.from({length:7},()=>{let i=Wt(.9,2.4),t=new li(0,Wt(.16,.3),i,6,1);t.translate(0,i/2,0);let e=t.toNonIndexed();return e.computeVertexNormals(),e.rotateX(Wt(-.5,.5)),e.rotateZ(Wt(-.5,.5)),e.translate(Wt(-.6,.6),-.1,Wt(-.6,.6)),Oe(e,"#ff9a52")})),Se.crystal]]},Ed=(i,t,e,n)=>()=>{let s=new io(1,Qe?3:9),r=s.attributes.position,o=new U;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);let f=.62+Ee(o.x*1.3+i,o.y*1.3+o.z*1.7+i)*.8;o.multiplyScalar(f),o.y=Math.max(o.y*t,-.4),r.setXYZ(u,o.x,o.y,o.z)}let a=s;a.computeVertexNormals();let l=new Map,c=a.attributes.normal,h=u=>[r.getX(u),r.getY(u),r.getZ(u)].map(f=>f.toFixed(3)).join();for(let u=0;u<r.count;u++){let f=h(u),d=l.get(f)||[0,0,0];d[0]+=c.getX(u),d[1]+=c.getY(u),d[2]+=c.getZ(u),l.set(f,d)}for(let u=0;u<r.count;u++)o.set(...l.get(h(u))).normalize(),c.setXYZ(u,o.x,o.y,o.z);return[[Oe(a,e),n]]};Object.assign(Id,{rockO:Ed(1,.8,"#b8713f",Se.rockO),rockD:Ed(4,.9,"#4b3f40",Se.rockD),rockG:Ed(8,.7,"#85806f",Se.rockG),pillar:()=>{let e=[],n=[],s=[],o=["#c98350","#a9572f","#d49b63","#8f4a2b","#bf6f42"].map(Ct);for(let l=0;l<=46;l++){let c=l/46,h=c*24-1,u=Math.floor(c*17+an(c*6,1)*2),f=(2.5-c*.7+Ke(u,4)*.75)*(l===46?.02:1);for(let d=0;d<=30;d++){let p=d/30*6.2832,_=f*(.84+an(Math.cos(p)*1.7+5,Math.sin(p)*1.7+5+h*.05)*.5);e.push(Math.cos(p)*_,h,Math.sin(p)*_);let m=o[(u%5+5)%5];n.push(m.r,m.g,m.b)}}for(let l=0;l<46;l++)for(let c=0;c<30;c++){let h=l*31+c;s.push(h,h+30+1,h+1,h+1,h+30+1,h+30+2)}let a=new be;return a.setAttribute("position",new Yt(e,3)),a.setAttribute("color",new Yt(n,3)),a.setIndex(s),a.computeVertexNormals(),[[a,Se.strata]]}});var Ad={},Vb=["shell","fan","grass","flowers","reed","lily","crystal","pillar"],Ao=i=>{if(Ad[i])return Ad[i];let t=Id[i]();return Vb.includes(i)||(Qe=1,Id[i]().forEach(([e],n)=>{t[n][0].userData.low=e}),Qe=0),Ad[i]=t},kg={},Co=(i,t)=>kg[i]||(kg[i]=t()),Wb=["tree","tall","palm","fern","grass","flowers","bush","cactus","dead","rockO","rockG","rockD","pillar","coralA","coralB","coralC","fan","kelp","shell"],Ud=Wb.map(i=>()=>Ao(i)),Lo=2880,ln=Lo/2,Bs=3,Xn=Lo/Bs+1,zs=430,Do=-60,nu=new Float32Array(Xn*Xn).fill(Do),Wg=(i,t)=>new to(i.map(([n,s])=>new U(n,0,s)),!1,"centripetal").getSpacedPoints(t),Ri=Wg([[-1420,-300],[-1080,-470],[-800,-540],[-480,-410],[-200,-560],[80,-430],[330,-600],[640,-540],[880,-740],[1e3,-1060],[1060,-1420]],260),Xb=Wg([[0,-130],[-20,-230],[35,-340],[80,-430]],40),us=241,Xg=new Float32Array(us*us),qg=new Float32Array(us*us);for(let[i,t]of[[Xg,[...Ri,...Xb]],[qg,Ri]])for(let e=0;e<us;e++)for(let n=0;n<us;n++){let s=n*12-ln,r=e*12-ln,o=1e9;for(let a of t){let l=(a.x-s)**2+(a.z-r)**2;l<o&&(o=l)}i[e*us+n]=Math.sqrt(o)}var Fd=(i,t,e,n,s)=>{let r=De((n+ln)/e,0,t-1.001),o=De((s+ln)/e,0,t-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=l*t+a;return(i[u]*(1-c)+i[u+1]*c)*(1-h)+(i[u+t]*(1-c)+i[u+t+1]*c)*h},Yg=(i,t)=>Fd(Xg,us,12,i,t),tn=(i,t)=>Math.abs(i)>=ln||Math.abs(t)>=ln?Do:Fd(nu,Xn,Bs,i,t),Ge=[790,330],mn=[-640,380],No=[-300,880],Io=[330,690],hs=(i,t,e)=>Math.hypot(i-e[0],t-e[1]);function fs(i,t){return{dr:Yg(i,t),can:1-ht(165,222,Fd(qg,us,12,i,t)+(Ee(i*.009+40,t*.009)-.5)*120),vol:1-ht(290,440,hs(i,t,Ge)),snow:1-ht(250,380,hs(i,t,No)),flow:1-ht(210,330,hs(i,t,Io)),lag:1-ht(230,330,hs(i,t,mn))}}function qb(i,t){let e=Math.hypot(i,t),n=fs(i,t),s=Ee(i*.0035+30,t*.0035+80),r=e+(s-.5)*520-n.snow*190-n.vol*90,o=1-ht(960,1150,r),a=Ee(i*.013+60,t*.013+20),l=_e(-17,Do+6,ht(1090,1330,e+(s-.5)*160))+(a-.5)*26+ht(.62,.72,an(i*.02+3,t*.02))*11;if(o<=0)return Math.min(-13,l);let c=Ee(i*.012+9,t*.012+4),h=6+s*20+c*11+ht(.5,.75,s)*26*c;if(n.vol){let u=hs(i,t,Ge),f=Math.atan2(t-Ge[1],i-Ge[0]),d=Ee(Math.cos(f)*4+9,Math.sin(f)*4+u*.012),p=Math.max(u,54);h=_e(h,h*.5+262*Math.pow(Math.max(0,1-p/440),1.45)+(d-.5)*52*ht(50,150,u)-46*(1-ht(30,54,u)),n.vol)}if(n.snow){let u=hs(i,t,No),f=Math.pow(Math.max(0,1-u/370),.95),d=1-Math.abs(Ee(i*.011+5,t*.011)-.5)*4.2;h+=n.snow*f*(70+165*Math.max(0,d)+c*40)}if(n.lag){let u=hs(i,t,mn),f=Math.atan2(t-mn[1],i-mn[0]),d=ht(-.15,.35,-Math.cos(f)+(c-.5)*.5);h+=d*62*ht(174,183,u+(c-.5)*14)*(1-ht(230,330,u)),h=_e(h,-13-30*(1-ht(70,160,u+(c-.5)*30))+(Ee(i*.03,t*.03)-.5)*13,1-ht(162,176,u+(c-.5)*14))}if(n.can){let u=27+an(i*.011+3,t*.011)*21,f=n.dr+(Ee(i*.035,t*.035)-.5)*26,d=88+Ee(i*.008+2,t*.008)*44,p=.46*ht(u,u+8,f)+.16*ht(u+17,u+22,f)+.38*ht(u+33,u+43,f);h=_e(h,Math.max(h,d),n.can),h=_e(-22+(c-.5)*7,h,p)}return _e(Math.min(-13,l),h,o)}var ll=32;function Od(i){for(let t=Math.floor(Xn*i/ll);t<Math.floor(Xn*(i+1)/ll);t++)for(let e=0;e<Xn;e++)nu[t*Xn+e]=qb(e*Bs-ln,t*Bs-ln)}var $n=40,al=$n*Bs,iu=Lo/al,Zg=[],Yb=[1,2,4,8].map(i=>{let t=$n/i,e=[],n=(r,o)=>o*i*($n+1)+r*i,s=($n+1)**2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=n(o,r),l=n(o+1,r),c=n(o,r+1),h=n(o+1,r+1);(o+r)%2?e.push(a,c,l,l,c,h):e.push(a,c,h,a,h,l)}for(let r=0;r<t;r++){let o=(a,l,c,h)=>{let u=s+a*($n+1)+r*i,f=u+i;h?e.push(l,c,u,c,f,u):e.push(l,u,c,c,u,f)};o(0,n(r,0),n(r+1,0),1),o(1,n(r,t),n(r+1,t),0),o(2,n(0,r),n(0,r+1),0),o(3,n(t,r),n(t,r+1),1)}return new Le(new Uint16Array(e),1)}),Po=new Ue,Eo=["#5f7d2a","#48631f","#a07a48","#3a302e","#7f9a3c","#eef3f8"].map(Ct),Xh=["#7d7566","#ad6c45","#3a3032","#6f767e"].map(Ct);function Bd(i){let t=new Et,e=new Et,n=$n+1,s=n*n+n*4,r=(o,a)=>nu[De(a,0,Xn-1)*Xn+De(o,0,Xn-1)];for(let o=0;o<iu;o++){let a=-99;for(let v=0;v<=$n;v+=2)for(let w=0;w<=$n;w+=2)a=Math.max(a,r(o*$n+w,i*$n+v));let l=a<-8,c=new Float32Array(s*3),h=new Int8Array(s*4),u=new Uint16Array(s*4),f=new Uint16Array(s*4),d=new Uint8Array(s*4);for(let v=0;v<n;v++)for(let w=0;w<n;w++){let M=o*$n+w,A=i*$n+v,b=v*n+w,x=M*Bs-ln,y=A*Bs-ln,T=r(M,A),S=(r(M+1,A)-r(M-1,A))/6,C=(r(M,A+1)-r(M,A-1))/6,L=Math.hypot(S,1,C),P=1/L,D=fs(x,y);c.set([x,T,y],b*3),h.set([-S/L*127,P*127,-C/L*127,0],b*4);let k=ht(.42,.6,Ee(x*.006+11,y*.006));t.copy(Eo[0]).lerp(Eo[1],k).lerp(Eo[4],D.flow),t.lerp(Eo[2],D.can),t.lerp(Eo[3],ht(.1,.6,D.vol));let V=D.snow*ht(88,120,T+(Ee(x*.03,y*.03)-.5)*40);t.lerp(Eo[5],V),t.multiplyScalar(.82+an(x*.03,y*.03)*.4),e.copy(Xh[0]).lerp(Xh[1],D.can).lerp(Xh[2],D.vol).lerp(Xh[3],D.snow),u.set([Math.min(1,t.r)*65535,Math.min(1,t.g)*65535,Math.min(1,t.b)*65535,65535],b*4),f.set([e.r*65535,e.g*65535,e.b*65535,65535],b*4);let F=0;if(D.vol>.3){let H=hs(x,y,Ge),j=Math.atan2(y-Ge[1],x-Ge[0]);F=H<34?1:ht(.8,.97,Math.sin(j*5+(Ee(H*.016,3)-.5)*7))*ht(40,60,H)*(1-ht(180,330,H))}let Y=(1-ht(1.5,5.5,T))*(1-D.can*.5)*(1-D.vol);d.set([Y*255,De((1-P)*2.7+D.vol*.35*(1-ht(380,440,hs(x,y,Ge)))+(D.can>.4?ht(.12,.3,1-P)*.3:0)-V*.32,0,1)*255,D.can*255,F*255],b*4)}for(let v=0;v<4;v++)for(let w=0;w<n;w++){let M=v===0?w:v===1?$n*n+w:v===2?w*n:w*n+$n,A=n*n+v*n+w;c.set([c[M*3],c[M*3+1]-9,c[M*3+2]],A*3);for(let b of[h,u,f,d])for(let x=0;x<4;x++)b[A*4+x]=b[M*4+x]}let p=(v,w=4)=>new Le(v,w,w===4),_=[p(c,3),p(h),p(u),p(f),p(d)],m=Yb.map(v=>{let w=new be;return["position","normal","color","aRock","aMix"].forEach((M,A)=>w.setAttribute(M,_[A])),w.setIndex(v),w});m[0].computeBoundingSphere();for(let v of m)v.boundingSphere=m[0].boundingSphere;let g=new he(m[3],Se.ground);g.receiveShadow=!0,g.renderOrder=3,g.matrixAutoUpdate=!1,g.visible=!l,g.userData={deep:l,gs:m,x:o*al-ln+al/2,z:i*al-ln+al/2,y:a},Po.add(g),Zg.push(g)}}var ks=[[-60,292,60,48],[70,318,-40,30],[-175,306,-45,27],[55,344,160,24],[-640,276,40,34],[420,300,520,32]].map(([i,t,e,n])=>({x:i,y:t,z:e,r:n})),Zb=new Ue;function Jb(i,t){let e=new Sn(1,72,48),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=Math.atan2(a,r),c=.82+Ee(Math.cos(l)*1.6+t,Math.sin(l)*1.6+7)*.42,h=Ee(r*2.6+t,a*2.6+o*3),u=Math.hypot(r,a),f=u>.001?1/u:0;if(o>=0)u=Math.pow(u,.6),o=o*.1+(h-.5)*.05*(1-u);else{let d=-o;u=Math.pow(1-d,.62)*(.94+(h-.5)*.4),o=-Math.pow(d,1.25)*(1+h*.45)}n.setXYZ(s,r*f*u*c*i,o*i,a*f*u*c*i)}return e.computeVertexNormals(),Oe(e,"#8a7d6c")}var Qh=[];function kd(i,t,e,n={}){let s=1e9,r=i,o=t;for(let a=0;a<90;a++){let l=a*2.39996,c=Math.sqrt(a)*(n.far||9),h=i+Math.cos(l)*c,u=t+Math.sin(l)*c,f=1e9,d=-1e9,p=0;for(let _=0;_<12;_++)for(let m of[.35,1]){let g=_/12*6.283,v=tn(h+Math.cos(g)*e*m,u+Math.sin(g)*e*m);f=Math.min(f,v),d=Math.max(d,v)}p=d-f+(f<3?(3-f)*4:0)+c*.05;for(let _ of Qh){let m=Math.hypot(_[0]-h,_[1]-u);m<_[2]+e+10&&(p+=(_[2]+e+10-m)*.8)}p<s&&(s=p,r=h,o=u)}return Qh.push([r,o,e]),[r,o]}var Jg=(i,t)=>{let e=1;for(let n of Qh){let s=i-n[0],r=t-n[1],o=n[2]+20;s<o&&s>-o&&r<o&&r>-o&&(e=Math.min(e,ht(n[2]+6,n[2]+20,Math.hypot(s,r))+.02))}return e},cl=120,Pd=Lo/cl,$g={},Yh=[],Vt=(()=>{let i=424243;return(t=0,e=1)=>(i=i*48271%2147483647,t+(e-t)*i/2147483647)})(),$b=new te,Kb=new Je,jb=new U(0,1,0),Qb=new U,tS=new U,Zh=(i,t,e,n,s=Vt)=>{let r=new Float32Array(19);$b.compose(Qb.set(i,t,e),Kb.setFromAxisAngle(jb,s(0,6.28)),tS.set(n,n*s(.88,1.15),n)).toArray(r);let o=s(.76,1.16),a=s(-.09,.09);return r[16]=o*(1+a),r[17]=o,r[18]=o*(1-a),r},ol=(i,t,e,n,s,r)=>{let o=Math.floor((t+ln)/cl),a=Math.floor((n+ln)/cl),l=$g[i]||=new Map,c=a*Pd+o,h=l.get(c);h||l.set(c,h=[]);let u=Zh(t,e,n,s);r&&(u[16]*=r.r,u[17]*=r.g,u[18]*=r.b),h.push(u)},Kg=(i,t)=>Math.hypot(tn(i+3,t)-tn(i-3,t),tn(i,t+3)-tn(i,t-3))/6,Jh=(i,t)=>ht(.4,.56,Ee(i*.006+11,t*.006)),$h=(i,t,e)=>ht(42,85,i.dr)*(1-ht(.1,.5,i.can))*(1-ht(.05,.3,i.vol))*(1-i.flow*.93)*(1-ht(.35,.75,i.snow))*(Math.hypot(t,e-250)<70?.1:1)*Jg(t,e),dr=(i,t)=>tn(i,t)<4?0:17*ht(.12,.6,Jh(i,t)*$h(fs(i,t),i,t));function zd(){let i=(n,s,r)=>{for(let o=0;o<s;o++){let a=Math.sqrt(Vt())*1240,l=Vt(0,6.2832),c=Math.cos(l)*a,h=Math.sin(l)*a,u=tn(c,h);if(u<2.2)continue;let f=r(c,h,u,fs(c,h),Kg(c,h));f&&ol(n,c,u-.15*f,h,f)}};i("tree",26e3,(n,s,r,o,a)=>r>4&&a<.55&&Vt()<(.1+Jh(n,s)*.9)*$h(o,n,s)&&Vt(1,2.1)),i("tall",15e3,(n,s,r,o,a)=>r>6&&a<.5&&Vt()<Jh(n,s)*$h(o,n,s)&&Vt(1,1.9)),i("palm",26e3,(n,s,r,o,a)=>r<11&&a<.5&&Vt()<(1-o.can*.75)*(1-o.vol)*ht(26,60,o.dr)*Jg(n,s)*(.12+ht(7,3,r)*.4)&&Vt(1,1.9)),i("bush",9e3,(n,s,r,o,a)=>r>4&&a<.6&&Vt()<(.3+Jh(n,s)*.4)*$h(o,n,s)&&Vt(.9,2.2)),i("rockG",5e3,(n,s,r,o,a)=>Vt()<(.16+ht(.3,.8,a)*.5+o.lag*.4)*(1-o.can)*(1-o.vol)&&Math.pow(Vt(),2)*4+.6),i("rockO",9e3,(n,s,r,o,a)=>o.can>.5&&a<.8&&Vt()<.45&&Math.pow(Vt(),2)*4+.5),i("rockD",8e3,(n,s,r,o,a)=>o.vol>.15&&a<1&&Math.pow(Vt(),2)*5+.6),i("cactus",9e3,(n,s,r,o,a)=>o.can>.7&&r>50&&a<.4&&Vt(1,2.1)),i("dead",5e3,(n,s,r,o,a)=>(o.vol>.1||o.can>.8&&Vt()<.1)&&a<.8&&r<190&&Vt(1,2.2)),i("pillar",700,(n,s,r,o,a)=>o.can>.75&&r>70&&a<.3&&o.dr>80&&Vt(1,2.3));let t={coralA:["#ff4f7b","#ff8a3c","#ffd23f","#c86bff"],coralB:["#ffb03a","#59d98e","#ff7fa8","#7f8cff"],coralC:["#a45cff","#ff6f91","#35c9d6","#ffc23d"],fan:["#ff5fa0","#a65cff","#ff9a3c"],kelp:["#8fd04a","#4fc07a","#c9c94a"],shell:["#ffffff"]};for(let n in t)t[n]=t[n].map(Ct);let e=(n,s,r,o,a)=>{for(let l=0;l<s;l++){let c,h,u=Vt();if(u<.17){let p=Vt(0,6.283),_=Math.sqrt(Vt())*172;c=mn[0]+Math.cos(p)*_,h=mn[1]+Math.sin(p)*_}else if(u<.24){let p=Ri[Math.floor(Vt(0,Ri.length))];c=p.x+Vt(-40,40),h=p.z+Vt(-40,40)}else{let p=Vt(0,6.283),_=Vt(920,1400);c=Math.cos(p)*_,h=Math.sin(p)*_}let f=tn(c,h);f>-7||f<-58||an(c*.045+a,h*.045+a)<.42&&Vt()<.88||ol(n,c,f-.1,h,Vt(r,o),t[n][Math.floor(an(c*.03+a*3,h*.03)*1.6*t[n].length+Vt())%t[n].length])}};e("coralA",13e3,1.3,3.4,1),e("coralB",8e3,1.1,3,5),e("coralC",8e3,1.2,2.8,9),e("fan",8e3,1.3,2.7,13),e("kelp",8e3,1.2,2.6,17),e("shell",2500,.9,1.8,21);for(let n=0;n<1500;n++){let s=Vt(0,6.283),r=Vt(900,1400),o=Math.cos(s)*r,a=Math.sin(s)*r,l=tn(o,a);l<-10&&ol("rockG",o,l-1,a,Vt(1,7))}for(let n=0;n<90;n++){let s=Vt(0,6.283),r=Math.sqrt(Vt())*165,o=mn[0]+Math.cos(s)*r,a=mn[1]+Math.sin(s)*r,l=tn(o,a);l<-10&&ol("rockG",o,l-1,a,Vt(1,5))}for(let n of ks)for(let s=0;s<n.r*.8;s++){let r=Vt(0,6.28),o=Math.sqrt(Vt())*n.r*.72;n===ks[0]&&o<17||ol(s%5===0?"bush":s%7===3?"rockG":s%3?"tree":"palm",n.x+Math.cos(r)*o,n.y+n.r*.03,n.z+Math.sin(r)*o,Vt(.6,1.05))}}var zg=(i,t,e,n)=>{let s=new io(1,2),r=s.attributes.position,o=s.attributes.normal;for(let c=0;c<r.count;c++){let h=r.getX(c),u=r.getY(c),f=r.getZ(c),d=.8+an(h*2.2+5,f*2.2+u*2+5)*.42;r.setXYZ(c,h*d*t,i+u*d*e,f*d*t),o.setXYZ(c,h,u*.8+.35,f)}let a=Oe(s,n,(c,h)=>.45+.6*ht(i-e,i+e,h)),l=Oe(new li(.35,.5,i,5,1),"#4a3826");return l.translate(0,i/2,0),Tn([a,l.toNonIndexed()])};function Hd(){let i=(e,n,s,r,o,a)=>{let l=n.map(([c,h])=>{let u=new Ts(c,h,o);return u.count=0,u.frustumCulled=!1,u.castShadow=a,u.receiveShadow=!0,u.instanceColor=new Zn(new Float32Array(o*3),3),u.renderOrder=1+s/1e3,Po.add(u),u});Yh.push({key:e,ms:l,a:s,b:r,cap:o})},t=e=>Ao(e).map(([n,s])=>[n.userData.low||n,s]);for(let[e,n,s]of[["tree",85,260],["tall",90,280],["palm",80,420],["bush",60,240],["rockG",60,420],["rockO",60,360],["rockD",60,420],["cactus",90,300],["dead",100,380],["coralA",45,230],["coralB",45,230],["coralC",45,230],["kelp",60,230]])i(e,Ao(e),0,n,700,!0),i(e,t(e),n,s,3600,!0);for(let e of["fan","shell"])i(e,Ao(e),0,170,1200,!1);i("pillar",Ao("pillar"),0,1500,500,!0),i("tree",[[zg(6.6,3.3,2.7,"#64883a"),Se.plant]],260,1500,9e3,!1),i("tall",[[zg(11.2,3,3,"#5a7d34"),Se.plant]],280,1500,7e3,!1);for(let[e,n]of[["grass",15e3],["flowers",2600],["fern",1600]]){let s=Ao(e).map(([r,o])=>{let a=new Ts(e==="fern"?r.userData.low:r,o,n);return a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.instanceColor=new Zn(new Float32Array(n*3),3),a.renderOrder=4,Po.add(a),a});Ld[e]={ms:s,cap:n}}}var Ld={},Ro=new Map,qi=24;function eS(i,t){let e=i*4096+t,n=Ro.get(e);if(n)return n;n={grass:[],flowers:[],fern:[]},Ro.set(e,n),Ro.size>900&&Ro.delete(Ro.keys().next().value);let s=(r=0,o=1)=>r+Math.random()*(o-r);for(let r=0;r<300;r++){let o=i*qi+s(0,qi),a=t*qi+s(0,qi),l=tn(o,a);if(l<3)continue;let c=fs(o,a);if(Kg(o,a)>.7||c.vol>.15||c.snow>.3&&l>80||c.can>.3&&Math.random()<c.can*.93||an(o*.13+9,a*.13)<.22)continue;let u=Zh(o,l-.06,a,s(.9,1.7),s);c.can>.3&&(u[16]*=1.1,u[17]*=.78,u[18]*=.5),n.grass.push(u),r<(c.flow>.3?110:5)&&n.flowers.push(Zh(o+.4,l-.05,a,s(.9,1.5),s)),r>285&&c.flow<.3&&n.fern.push(Zh(o,l,a+.5,s(1,1.9),s))}return n}function Hg(i,t,e){for(let n of i)n.instanceMatrix.array.set(e.subarray(0,16),t*16),n.instanceColor.array[t*3]=e[16],n.instanceColor.array[t*3+1]=e[17],n.instanceColor.array[t*3+2]=e[18]}var Rd=(i,t)=>{for(let e of i){e.count=t,e.visible=t>0;for(let[n,s]of[[e.instanceMatrix,16],[e.instanceColor,3]])n.clearUpdateRanges(),n.addUpdateRange(0,t*s),n.needsUpdate=!0}},nS=new Set(["coralA","coralB","coralC","fan","kelp","shell"]),Gg=0,qh=null,Vg="";function su(i,t){let e=i.some(c=>c.y<14);qh||=[...new Set(Yh.map(c=>c.key))].map(c=>Yh.filter(h=>h.key===c));let n=qh.length+1,s=[];if(t)s.push(...Yh);else for(let c=0;c<2;c++){let h=Gg++%n;h<qh.length&&s.push(...qh[h])}for(let c of s){if(nS.has(c.key)&&!e){c.ms[0].count&&Rd(c.ms,0),c.n=0,c.sig=0;continue}let h=0,u=0,f=$g[c.key];if(f)for(let[d,p]of f){let _=(d%Pd+.5)*cl-ln,m=(Math.floor(d/Pd)+.5)*cl-ln,g=0;for(let v of i){let w=Math.hypot(_-v.x,m-v.z);w<c.b+85&&(w<200||(_-v.x)*v.fx+(m-v.z)*v.fz>w*.45-110)&&(g=1)}if(g)for(let v of p){let w=1e9;for(let M of i){let A=v[12]-M.x,b=v[13]-M.y,x=v[14]-M.z,y=Math.sqrt(A*A+b*b+x*x);y<w&&(y<70||A*M.fx+x*M.fz>y*.4-60)&&(w=y)}w>=c.a&&w<c.b&&h<c.cap&&(Hg(c.ms,h++,v),u=Math.imul(u,31)+v[12]*97+v[14]*13|0)}}(h!==c.n||u!==c.sig)&&(c.n=h,c.sig=u,Rd(c.ms,h))}if(!t&&Gg%3)return;let r=new Set,o=[];for(let c of i)if(c.y-tn(c.x,c.z)<88)for(let h=Math.floor((c.x-88)/qi);h<=(c.x+88)/qi;h++)for(let u=Math.floor((c.z-88)/qi);u<=(c.z+88)/qi;u++){let f=(h+.5)*qi-c.x,d=(u+.5)*qi-c.z,p=Math.hypot(f,d);p<100&&(p<40||f*c.fx+d*c.fz>p*.4-22)&&o.push([p,h,u])}o.sort((c,h)=>c[0]-h[0]);let a=0,l="";for(let[,c,h]of o){let u=c*4096+h;!Ro.has(u)&&!t&&a++>=1||(r.add(eS(c,h)),l+=u+",")}if(l!==Vg){Vg=l;for(let c in Ld){let h=0,u=Ld[c];for(let f of r)for(let d of f[c])h<u.cap&&Hg(u.ms,h++,d);Rd(u.ms,h)}}}function ru(i,t){let e=i.some(s=>s.y<14),n=0;for(let s of Zg){let r=s.userData,o=1e9;for(let l of i)o=Math.min(o,Math.hypot(r.x-l.x,r.z-l.z,Math.max(0,l.y-r.y)));let a=o<190?0:o<420?1:o<900?2:3;s.geometry!==r.gs[a]&&(t||(r.seen||={})[a]||n++<1)&&(s.geometry=r.gs[a],(r.seen||={})[a]=1),s.castShadow=a<2,r.deep&&(s.visible=e&&o<420)}}var tu=[],Kh,fr,Dd,jh;function Gd(){let i=(s,r,o,a,l)=>tu.push({x:s,y:r,z:o,r:a,h:l});for(let s=0;s<150;s++){let r=s*2.39996,o=Math.sqrt((s+.5)/150)*1500;i(Math.cos(r)*o+Vt(-50,50),Vt(176,226),Math.sin(r)*o+Vt(-50,50),Vt(34,78),Vt(.36,.55))}for(let s of ks)for(let r=0;r<9;r++){let o=r/9*6.28+Vt(-.2,.2),a=s.r*Vt(1.25,2.2);i(s.x+Math.cos(o)*a,s.y-s.r*Vt(.5,.9),s.z+Math.sin(o)*a,Vt(26,46),Vt(.35,.5))}for(let s=0;s<26;s++){let r=s/26*6.28*2.4,o=60+s*8;i(-60+Math.cos(r)*o,Vt(222,252),60+Math.sin(r)*o,Vt(40,66),Vt(.3,.42))}let t=[];for(let s of tu){let r=Math.round(9+s.r*.15);for(let o=0;o<r;o++){let a=Vt(0,6.28),l=Math.sqrt(Vt())*.82,c=1-l*l,h=Vt(0,1)*c*s.h;t.push([s.x+Math.cos(a)*l*s.r,s.y+h*s.r,s.z+Math.sin(a)*l*s.r,s.r*Vt(.55,.95)*(.55+c*.5),h/s.h,Vt(0,6.28)])}}Kh=t,Dd=new Uint16Array(t.length).map((s,r)=>r),jh=new Float32Array(t.length);let e=new ci(1,1),n=new or;return n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv,n.instanceCount=t.length,n.setAttribute("iA",new Zn(new Float32Array(t.length*4),4)),n.setAttribute("iB",new Zn(new Float32Array(t.length*2),2)),fr=new he(n,new Fe({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...Ei.clone(wt.fog),...dn,map:{value:Wn.smoke}},vertexShader:"attribute vec4 iA; attribute vec2 iB; varying vec2 u, q; varying vec3 vViewPosition; varying float vFogDepth, hh, fade; varying vec3 sd; void main(){ vec4 m = viewMatrix * vec4(iA.xyz, 1.); float D = -m.z; fade = smoothstep(iA.w * .25, iA.w * 1.1, length(m.xyz)); float c = cos(iB.y), s = sin(iB.y); q = position.xy * 2.; u = uv; m.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(1.5, 1.25); hh = iB.x; vViewPosition = -m.xyz; vFogDepth = D; sd = mat3(viewMatrix) * normalize(vec3(.58, .74, -.34)); sd.xy = mat2(c, -s, s, c) * sd.xy; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 u, q; varying vec3 vViewPosition, sd; varying float vFogDepth, hh, fade; uniform sampler2D map, uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH;
      void main(){ vec4 t = texture2D(map, u); float a = t.a * fade; if (a < .01) discard; float r = min(1., dot(q, q)); vec3 n = normalize(vec3(q + (t.r - .5) * .8, sqrt(1.02 - r) * .8)); float l = clamp(dot(n, sd) * .5 + .5, 0., 1.); l = mix(l, hh, .42); vec3 V = normalize(-vViewPosition); float bk = pow(max(0., dot(V, uSunV)), 6.);
        vec3 c = mix(mix(uSkyH, uSkyT, .5) * .62 + .1, uSunC * .5 + uSkyH * .24, smoothstep(.12, .82, l)); c += uSunC * bk * (1. - t.a * .6) * .5;
        gl_FragColor = vec4(c, a * .92); float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00034); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); }`})),fr.frustumCulled=!1,fr.renderOrder=8,fr}var Vd=i=>{Nd.uniforms.uSub.value=i?1:0,fr.visible=!i;for(let t of jg)t.visible=!i},jg=[];function Wd(i){let t=Kh.length;for(let s=0;s<t;s++){let r=Kh[s];jh[s]=(r[0]-i.x)**2+(r[1]-i.y)**2+(r[2]-i.z)**2}Dd.sort((s,r)=>jh[r]-jh[s]);let e=fr.geometry.attributes.iA,n=fr.geometry.attributes.iB;for(let s=0;s<t;s++){let r=Kh[Dd[s]],o=e.array,a=s*4;o[a]=r[0],o[a+1]=r[1],o[a+2]=r[2],o[a+3]=r[3],n.array[s*2]=r[4],n.array[s*2+1]=r[5]}e.needsUpdate=n.needsUpdate=!0}function Xd(i){let t=0;for(let e of tu){let n=(i.x-e.x)/e.r,s=(i.z-e.z)/e.r;if(Math.abs(n)>1.2||Math.abs(s)>1.2)continue;let r=(i.y-e.y-e.h*e.r*.3)/(e.r*e.h*1.05);t+=Math.max(0,1-Math.sqrt(n*n+r*r+s*s))}return Math.min(1,t*1.7)}function ou(){let i=new Ue,t=new he(Co("nest",()=>Tn(Array.from({length:230},(e,n)=>{let s=n*2.39996,r=3.5+(Ke(n,1)-.5)*1.7,o=1.6+Ke(n,2)*1.8,a=new li(.035,.06,o,6,2);return a.rotateZ(Math.PI/2+(Ke(n,3)-.5)*.7),a.rotateY(-s+Math.PI/2+(Ke(n,4)-.5)*.8),a.translate(Math.cos(s)*r,.1+Ke(n,5)*1.25*(1-Math.abs(r-3.6)/1.3),Math.sin(s)*r),Oe(a,["#8a6540","#6b4a2c","#a57d4e"][n%3])}))),Se.bark);return t.castShadow=t.receiveShadow=!0,i.add(t),["#f0e4cc","#e9d9ba","#f4ead6"].forEach((e,n)=>{let s=new he(Qg(),t1(e)),r=n/3*6.28;s.scale.setScalar(1.7),s.position.set(Math.cos(r)*1.8,1.2,Math.sin(r)*1.8),i.add(s)}),i}function qd(){let i=new Ue,t=new Uint8Array(Xn*Xn);for(let h=0;h<t.length;h++)t[h]=De((nu[h]+14)/18,0,1)*255;let e=new wi(t,Xn,Xn,co);e.magFilter=e.minFilter=on,e.unpackAlignment=1,e.needsUpdate=!0,Nd.uniforms.uDepth.value=e;let n=new he(new ci(9e3,9e3,8,8).rotateX(-Math.PI/2),Nd);n.renderOrder=5,i.add(n);let s=new he(new As(46,40).rotateX(-Math.PI/2),rS);s.position.set(Ge[0],tn(...Ge)+5,Ge[1]),i.add(s);let r=(h,u,f,d,p,_)=>{let m=new he(Co("fall",()=>new ci(1,1,6,16)),oS);m.scale.set(p,f-u,1),m.position.set(h,(u+f)/2,d),m.rotation.y=_,m.renderOrder=6,i.add(m)};for(let[h,u]of[[2.5,13],[2.95,24],[3.35,17],[3.75,11]]){let f=158,d,p;for(;f<215&&(d=mn[0]+Math.cos(h)*f,p=mn[1]+Math.sin(h)*f,!(tn(d,p)>30));f+=1);let _=0;for(let m=f;m<f+25;m+=3)_=Math.max(_,tn(mn[0]+Math.cos(h)*m,mn[1]+Math.sin(h)*m));r(d-Math.cos(h)*4,-2,_-1,p-Math.sin(h)*4,u,Math.atan2(-Math.cos(h),-Math.sin(h))),au.push([d-Math.cos(h)*10,p-Math.sin(h)*10])}ks.forEach((h,u)=>{let f=new he(Jb(h.r,u*3.7),aS);if(f.position.set(h.x,h.y,h.z),f.castShadow=f.receiveShadow=!0,f.renderOrder=2,i.add(f),u%2===0){let d=1+u,p=h.r*.93;for(let _ of[0,1.57])r(h.x+Math.cos(d)*p,h.y-h.r*2.3,h.y+h.r*.03,h.z+Math.sin(d)*p,h.r*.13,_+d)}});let o=Co("arch",()=>{let h=["#c98350","#a9572f","#d49b63","#8f4a2b"].map(Ct);return pn([...$(Array.from({length:11},(u,f)=>{let d=f/10*Math.PI;return[Math.cos(d)*62,Math.pow(Math.sin(d),.75)*34,Math.sin(f*1.7)*3,8.5+6*Math.abs(Math.cos(d))+Ke(f,3)*2.5]}),0,5)],1.7,(u,f,d)=>{let p=Ee(u*.05,d*.05+f*.02);return h[(Math.floor(f*.3+p*3)%4+4)%4].clone().multiplyScalar(.75+p*.5)})});for(let h of[96,126,146,172]){let u=Ri[h],f=Ri[h+1],d=new he(o,Se.strata);d.position.set(u.x,46+h%5*3,u.z),d.rotation.y=Math.atan2(-(f.x-u.x),-(f.z-u.z)),d.scale.set(1.12,1,1.15),d.castShadow=d.receiveShadow=!0,d.renderOrder=2,i.add(d)}let a=(h,u,f,d,p,_)=>{let m=new he(_?Co("ring",()=>new so(62,78,128,1)):Co("bow",()=>new so(62,78,96,1,0,Math.PI)),_?eu:hl);m.position.set(h,u,f),m.scale.setScalar(d),m.rotation.y=p,m.renderOrder=9,i.add(m)};a(mn[0]-70,-6,mn[1],1.35,1.57),a(Io[0],-10,Io[1]+190,2.2,0),a(-60,330,190,.5,.15,1),a(-120,318,-110,.42,.6,1),a(300,262,380,.55,.8,1);let l=ks[0],c=ou();return c.position.set(l.x,l.y+l.r*.06,l.z),c.scale.setScalar(2.1),i.add(c),i.traverse(h=>{(h.material===hl||h.material===eu)&&jg.push(h)}),i}var au=[],Qg=()=>Co("egg",()=>{let i=new Sn(.56,28,20),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);t.setXYZ(e,t.getX(e)*(1-n*.24),n*1.28,t.getZ(e)*(1-n*.24))}return i.computeVertexNormals(),Oe(i,"#ffffff")}),Yd=[[0,60,210],[0,42,30],[-15,36,-160],[40,34,-320],[100,34,-440],[200,34,-520],[330,36,-590],[500,44,-560],[620,90,-480],[590,170,-250],[540,190,40],[600,215,330],[560,170,540],[420,60,640],[300,45,760],[190,80,700],[230,180,560],[220,262,340],[130,325,210],[30,340,60],[-60,335,-60],[-190,330,70],[-120,325,190],[-300,235,260],[-430,120,300],[-540,30,350],[-610,-8,370],[-680,-20,400],[-700,-18,330],[-620,-14,300],[-560,4,400],[-560,45,480],[-430,46,520],[-330,40,420],[-240,34,330],[-280,30,210],[-170,30,170],[-70,30,190],[50,32,260],[150,34,230],[210,34,150],[140,40,90],[50,60,120]],Cd={},t1=i=>{if(Cd[i])return Cd[i];let t=Cd[i]=ve("EGG",{envMapIntensity:1.3,emissive:i,emissiveIntensity:.04});return t.color.set(i),t};function e1(i){return i.onBeforeCompile=t=>{t.uniforms.uBend=dn.uBend,t.uniforms.uCamZ=dn.uCamZ,t.vertexShader=`uniform vec2 uBend;uniform float uCamZ;
`+t.vertexShader.replace("vec4 mvPosition = modelViewMatrix[ 3 ];","vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;")},i}var iS=e1(new Si({map:Wn.smoke,transparent:!0,opacity:.34,depthWrite:!1})),tA=e1(new Si({map:Wn.smoke,transparent:!0,opacity:.85,depthWrite:!1,color:new Et(1.7,1.7,1.75)})),sS="vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }",Nd=nl({transparent:!0,uniforms:{uDepth:{value:null},uSub:{value:0}},fragmentShader:"uniform sampler2D uDepth;"+sS+`
  uniform float uSub;
  void main(){ vec2 p = vP.xz; if (uSub > .5) { vec3 V = normalize(vP - cameraPosition); float t = uTime * .03; vec2 q = p * .03; float a = texture2D(uN, q + vec2(t, t * .7)).g * texture2D(uN, q * 1.13 - vec2(t * .8, t)).g, b = texture2D(uN, q * .35 + t * .4).r; float up = smoothstep(.12, .8, V.y), sp = pow(max(0., dot(normalize(V + vec3((b - .5) * .5, 0., (a - .3) * .4)), normalize(vec3(.35, .8, -.4)))), 26.); vec3 c = mix(vec3(.03, .42, .52), vec3(.42, 1.02, 1.0), up * (.55 + b * .7)) + vec3(.75, .95, .85) * pow(1. - a, 6.) * .5 * (.25 + up) + vec3(1.6, 1.6, 1.3) * sp; gl_FragColor = vec4(c, 1.); float ff = 1. - exp(-pow(vFogDepth * .0075, 1.5)); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); return; }
    float D = vFogDepth, wx = smoothstep(${ln}., ${ln-80}., max(abs(p.x), abs(p.y))); float dep = texture2D(uDepth, (p + ${ln}.) / ${Lo}.).r * wx; dep = max(0., 14. / 18. - dep) * 18.;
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
  }`}),rS=nl({fragmentShader:`
  void main(){ vec2 p = vP.xz * vec2(.03, .03) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }`}),oS=nl({transparent:!0,depthWrite:!1,fragmentShader:`
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(clamp(1. - vUv.y, 0., 1.), 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }`}),hl=nl({transparent:!0,depthWrite:!1,fog:!1,fragmentShader:`
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }`}),eu=hl.clone();eu.uniforms=hl.uniforms;eu.fragmentShader=hl.fragmentShader.replace(/ \* smoothstep\(-4\., 14\., vP\.y\)/,"");var aS=ve("ROCK",{moss:1,mossC:"#54752b"});var{ground:ni,clamp:ul,lerp:di,ss:i1}=Uo,me=(i=0,t=1)=>i+Math.random()*(t-i),kn={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:1,say:["\uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.","\uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694."]},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:22,at:"land",food:"leaf",cry:"long",pit:.82,say:["\uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.","\uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694."]},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:{m:26,at:"land",food:"leaf",cry:"long",pit:1.12,say:["\uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.","\uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694."]},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:.8,say:["\uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.","\uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:{m:9.5,at:"land",food:"leaf",cry:"horn",pit:.88,say:["\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!","\uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694."]},\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:{m:9,at:"land",food:"leaf",cry:"horn",pit:1.25,say:["\uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.","\uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694."]},\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:7.5,at:"land",food:"leaf",cry:"trike",pit:1.22,say:["\uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.","\uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694."]},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:12,at:"land",food:"meat",cry:"rex",pit:.95,say:["\uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!","\uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!","\uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694."]},\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:{m:2,x:1.6,at:"land",food:"meat",cry:"raptor",pit:1,say:["\uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.","\uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694."]},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:{m:1.1,x:2,at:"land",food:"meat",cry:"chirp",pit:1.45,say:["\uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.","\uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!"]},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:{m:6,x:1.1,at:"land",food:"leaf",cry:"chirp",pit:.9,say:["\uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!","\uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:4.5,x:1.25,at:"land",food:"leaf",cry:"trike",pit:1.5,say:["\uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!","\uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694."]},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"land",food:"fish",cry:"rex",pit:1.25,say:["\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.","\uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694."]},\uD504\uD14C\uB77C\uB178\uB3C8:{m:6.5,x:1.5,at:"sky",food:"fish",cry:"ptero",pit:1.2,say:["\uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.","\uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694."]},\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:{m:10.5,x:1.5,at:"sky",food:"meat",cry:"ptero",pit:.8,say:["\uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!","\uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694."]},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:3.5,x:1.5,at:"sea",food:"fish",cry:"sea",pit:1.05,say:["\uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.","\uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694."]},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:{m:11,at:"sea",food:"fish",cry:"sea",pit:.82,say:["\uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.","\uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694."]},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"sea",food:"fish",cry:"mosa",pit:1,say:["\uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!","\uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694."]},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:2.5,x:1.6,at:"sea",food:"fish",cry:"sea",pit:1.55,say:["\uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.","\uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!"]},\uC544\uB974\uCF08\uB860:{m:4.5,x:1.3,at:"sea",food:"fish",cry:"sea",pit:.62,say:["\uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.","\uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694."]}},ii=[],hu=[],cu,lS=0,gn={cry(){},splash(){},thud(){},king(){},dare:()=>!1,chase(){},safe(){}},cS=1.8,hS=i=>kn[i].m*cS*(kn[i].x||1)/rl(i);function Bn(i,t,e,n,s,r,o,a={}){let l={name:i,mode:o,x:e,z:n,r:s,sp:r,a:me(0,6.28),dir:Math.random()<.5?1:-1,y:a.y,v:1,t:me(3,9),go:1,fear:0,said:-999,cry:me(2,9),m:[],near:1e9,...a},c=hS(i),h=rl(i)*c;for(let u=0;u<t;u++){let f=u>=t-(a.kids||0),d=c*(f?a.kidK||.42:me(.92,1.06)),p=Wh(i);p.scale.setScalar(d),p.visible=!1,p.rotation.order="YXZ",cu.add(p);let _=Math.max(3,h*.62),m=Math.floor((u+1)/2),g=u%2?1:-1,v=u?g*m*_*.55+me(-.15,.15)*_:0,w=m*_*.85+me(-.15,.15)*_;o==="fly"&&(v=g*m*h*.95,w=m*h*.8),o==="tiny"&&(v=me(-6,6),w=me(0,16)),o==="swim"&&(w=m*_*2.1+me(0,3),v=g*m*_*.9),o==="leap"&&(w=m*_*1.15);let M={P:l,i:u,kid:f,name:i,g:p,k:d,len:h*(f?.42:1),side:ul(v,-s*.75,60),back:w,ph:me(0,6.28),v:0,eat:0,roar:0,swing:0,seed:me(0,9),next:me(4,12),top:new U,up:-1};l.m.push(M),hu.push(M)}return ii.push(l),l}var Zd=i=>{let t=900;for(;t<1250&&!(ni(Math.cos(i)*t,Math.sin(i)*t)<-.5);t+=4);return[Math.cos(i)*t,Math.sin(i)*t]},uS=(i,t=-34)=>{let e=1050;for(;e<1270&&!(ni(Math.cos(i)*e,Math.sin(i)*e)<t);e+=6);return[Math.cos(i)*e,Math.sin(i)*e]},s1=[];function r1(){let i=mn,t=Io,e=Ge,n=(s,r,o,a,l,c,h,u={})=>{let f=kd(o,a,l+(u.pad||6),u);s1.push([s,r,f[0],f[1],l,c,h,u])};n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",9,60,170,62,23,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",6,-70,130,24,2.6,"graze",{kids:2}),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,0,235,13,9,"tiny"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",8,150,260,34,4,"graze",{kids:2}),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,130,40,24,2,"tall",{kids:1}),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",4,70,-70,18,2.2,"graze",{kids:1}),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,-120,30,12,3,"butt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",3,-160,200,16,2,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",4,-230,300,40,2.6,"graze",{kids:1}),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",9,250,180,15,0,"nest",{pad:16,kids:5,kidK:.28}),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,-300,170,34,15,"hunt"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-420,90,30,4.4,"stalk"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",2,e[0]-330,e[1]-40,32,4.4,"stalk",{kids:1,kidK:.5}),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,t[0]-40,t[1]+40,30,4,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,t[0]+90,t[1]-60,52,22,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",4,t[0]-110,t[1]-100,22,2.6,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",3,560,640,38,2.6,"graze"),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",3,-330,560,18,2.2,"graze"),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,-120,500,24,2,"tall"),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,420,330,30,15,"hunt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",2,430,470,15,2,"graze"),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,90,420,12,3,"butt"),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,300,760,12,9,"tiny"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",5,-900,200,24,2.6,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,-760,-60,50,22,"run"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-820,560,28,4.4,"stalk"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,60,800,30,4,"graze"),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",7,-620,760,15,0,"nest",{pad:16,kids:4,kidK:.28})}function o1(i){cu=i;for(let r of s1)Bn(...r);let t=mn;for(let r of[1.9,2.9,.5]){let o=r,a=1e9;for(let h=-12;h<=12;h++){let[u,f]=Zd(r+h*.045),d=0;for(let p=0;p<12;p++)d=Math.max(d,ni(u+Math.cos(p*.524)*34,f+Math.sin(p*.524)*34));d<a&&(a=d,o=r+h*.045)}let[l,c]=Zd(o);Bn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,l,c,34,4,"wade")}Bn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,t[0]+60,t[1]-30,60,5,"wade"),Bn("\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,t[0],t[1],78,17,"leap",{y:-11}),Bn("\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,t[0]-10,t[1]+10,92,7,"swim",{y:-19,kids:1,kidK:.5}),Bn("\uC544\uB974\uCF08\uB860",3,t[0]+20,t[1]-20,56,4,"swim",{y:-15,kids:1}),Bn("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,t[0],t[1],45,8,"swim",{y:-24}),[[1.62,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[1.35,"\uC544\uB974\uCF08\uB860",3,-14],[1.95,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",3,-20],[2.35,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[2.7,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-14],[.95,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[.45,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",2,-26],[.1,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,-20],[3.25,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[3.7,"\uC544\uB974\uCF08\uB860",3,-14],[4.4,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-15],[5.1,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,0],[5.8,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26]].forEach(([r,o,a,l])=>{let c=o==="\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",[h,u]=uS(r,c?-24:l-10);Bn(o,a,h,u,c?60:55,{\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:10,\uC544\uB974\uCF08\uB860:4,\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:7,\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:8,\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:18}[o],c?"leap":"swim",{y:c?-11:l})});let e="\uD504\uD14C\uB77C\uB178\uB3C8",n="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",s=r=>Ri[r];Bn(e,5,s(112).x,s(112).z,40,13,"fly",{y:62}),Bn(e,7,-60,60,130,16,"fly",{y:342}),Bn(e,5,0,60,165,14,"fly",{y:82}),Bn(e,5,t[0],t[1],120,14,"fly",{y:62});{let[r,o]=Zd(1.7);Bn(e,6,r,o,90,14,"fly",{y:40})}Bn(n,3,150,130,210,17,"fly",{y:128}),Bn(n,1,No[0]+120,No[1]-150,170,16,"fly",{y:190}),Bn(n,2,330,-520,120,16,"fly",{y:165});for(let r of ii)if(r.mode==="nest")for(let o=0;o<3;o++){let a=ou(),l=o*2.1+.5,c=r.x+Math.cos(l)*7,h=r.z+Math.sin(l)*7;a.position.set(c,ni(c,h),h),a.visible=!1,cu.add(a),(r.nests||=[]).push(a)}yS()}var Jd={};function fS(i,t){if(Jd[i])return Jd[i];let e=t.children.find(s=>s.isSkinnedMesh)||t,n=e.geometry;return n.computeBoundingBox(),Jd[i]=n.boundingBox.max.y}var qn={ph:0,k:0,eat:0,roar:0,swing:0,dip:0,look:0};function a1(i,t,e){lS=t;for(let n of ii){n.near=1e9,n.who=null;for(let r of e)if(r.on){let o=Math.hypot(n.x-r.p.x,n.z-r.p.z,(n.y??10)-r.p.y);o<n.near&&(n.near=o,n.who=r)}if(n.mode==="stalk"&&dS(n,i,e),n.nests)for(let r of n.nests)r.visible=n.near<260;n.t-=i,n.fear=Math.max(0,n.fear-i),n.t<=0&&(n.go=n.go?0:1,n.t=n.mode==="run"?n.go?me(16,30):me(3,5):n.mode==="hunt"?n.go?me(6,11):me(2,4):n.mode==="tiny"?n.go?me(1.5,4):me(1,2.5):n.mode==="tall"?n.go?me(5,8):me(14,20):n.mode==="stalk"?n.go?me(12,18):me(6.5,8):(n.go,me(7,12)),!n.go&&n.mode==="stalk"&&n.near<330&&gn.king(n));let s=n.go||n.fear>0||/swim|leap|fly|wade/.test(n.mode)?1:0;if(n.v=di(n.v,s*(n.fear>0&&!/swim|leap|fly/.test(n.mode)?1.7:1),1-Math.exp(-i*2)),n.a+=n.dir*n.sp*n.v/n.r*i,n.near>640){for(let r of n.m)r.g.visible=!1;continue}for(let r of n.m)pS(n,r,i,t,e)}MS(i,t,e)}var Hs={near:95,high:75,time:15,rate:.86,gap:24};function lu(i,t){return ni(i,t)>1.2&&dr(i,t)<2&&Math.abs(ni(i+5,t)-ni(i-5,t))<7&&Math.abs(ni(i,t+5)-ni(i,t-5))<7}function n1(i,t,e,n,s){let r=Math.atan2(t-i.x,e-i.z),o=null;for(let c of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){let h=r+c+(c?(i.o||0)*.01:0),u=Math.sin(h),f=Math.cos(h);if(lu(i.x+u*7,i.z+f*7)&&lu(i.x+u*15,i.z+f*15)){o=h;break}}if(o===null)return i.v=di(i.v,0,Math.min(1,s*4)),!1;i.yaw+=ul(Math.atan2(Math.sin(o-i.yaw),Math.cos(o-i.yaw)),-s*2.6,s*2.6),i.v=di(i.v,n*Math.max(.25,Math.cos(o-i.yaw)),1-Math.exp(-s*2.5));let a=i.x+Math.sin(i.yaw)*i.v*s,l=i.z+Math.cos(i.yaw)*i.v*s;return lu(a,l)||!lu(i.x,i.z)?(i.x=a,i.z=l):i.v*=.8,!0}function dS(i,t,e){let n=i.m[0],s=n.g.position;if(i.rest=(i.rest??0)-t,!i.hunt){if(i.rest>0||i.near>260||!(s.x||s.z))return;for(let p of e)if(!(!p.on||p.sub||p.idle>12||Math.hypot(s.x-p.p.x,s.z-p.p.z)>Hs.near||p.p.y-s.y>Hs.high||!gn.dare(i))){i.hunt={r:p,x:s.x,z:s.z,yaw:(n.yaw??0)+Math.PI,v:0,t:0,far:0,stuck:0},p.prey=i,gn.chase(i,p,0);break}return}let r=i.hunt,o=r.r;r.t+=t;let a=o.p.x-r.x,l=o.p.z-r.z,c=Math.hypot(a,l);if(i.near=Math.min(i.near,Math.hypot(c,o.p.y-s.y)),!r.back){let p=Math.hypot(o.vel.x,o.vel.z);if(r.t<1.6){r.v=0;let _=Math.atan2(a,l);r.yaw+=Math.atan2(Math.sin(_-r.yaw),Math.cos(_-r.yaw))*Math.min(1,t*4)}else{let _=n1(r,o.p.x,o.p.z,c<Hs.gap?0:Math.max(o.stop?7:0,Math.min(25,p*Hs.rate))*i1(Hs.gap,Hs.gap+14,c),t);r.stuck=_?0:r.stuck+t,!r.said&&r.t>3.4&&(r.said=1,gn.chase(i,o,1)),c<42&&n.roar<=0&&Math.random()<t*.8&&(n.roar=.9)}(r.t>Hs.time||c>165||r.stuck>1.2||o.sub||!o.on||o.p.y-s.y>Hs.high+30||o.idle>14||!gn.dare(i,1))&&(r.back=1,r.t=0,o.prey=null,i.rest=22,gn.safe(i,o,c));return}let h=i.a-i.dir*n.back/i.r,u=i.r+n.side,f=i.x+Math.cos(h)*u,d=i.z+Math.sin(h)*u;n1(r,f,d,9,t),(Math.hypot(f-r.x,d-r.z)<4||r.t>6&&i.near>330||r.t>60&&!n.g.visible)&&(i.hunt=null)}function pS(i,t,e,n,s){let r=t.g,o=r.position,a=i.mode,l=a==="fly",c=a==="swim"||a==="leap",h,u,f,d,p=i.sp*i.v,_=0,m=0,g=0,v=r.userData.hip*t.k;if(a==="butt"){let S=t.i>>1,C=t.i%2?1:-1,L=S*1.7+i.a*0+1,P=i.x+Math.cos(S*3.14)*8,D=i.z+Math.sin(S*3.14+.6)*8,k=(n*.16+S*.5)%1,V=t.len*.52,F=k<.35?di(9,7,k/.35):k<.5?di(7,0,Math.pow((k-.35)/.15,1.5)):k<.56?0:di(0,9,i1(.56,1,k));h=P+Math.cos(L)*C*(V+F),u=D+Math.sin(L)*C*(V+F),d=Math.atan2(Math.cos(L)*C,Math.sin(L)*C),p=k<.35?.8:k<.5?13:k<.56?0:3,t.dip=di(t.dip||0,k>.33&&k<.6?.5:0,1-Math.exp(-e*9)),C>0&&t.c<.5&&k>=.5&&i.near<150&&gn.thud(i,t),t.c=k}else if(a==="nest"&&!t.kid){let S=t.i*1.57+.8;h=i.x+Math.cos(S)*15,u=i.z+Math.sin(S)*15,d=Math.atan2(Math.cos(S),Math.sin(S)),p=0,g=1}else if(a==="nest"){t.a=(t.a??t.seed)+e*(.28+t.seed*.02)*(i.go||i.fear>0?1:.15);let S=4+t.i%3*3.2;h=i.x+Math.cos(t.a)*S,u=i.z+Math.sin(t.a)*S,d=-t.a+Math.PI,p=S*.35}else{let S=i.r+t.side+(a==="tiny"?Math.sin(n*1.3+t.seed*5)*2.4:0),C=i.a-i.dir*(t.back+(a==="tiny"?Math.sin(n*1.7+t.seed*3)*2:0))/i.r;h=i.x+Math.cos(C)*S,u=i.z+Math.sin(C)*S,d=-C+(i.dir>0?Math.PI:0)}let w=!t.i&&i.hunt;w&&(h=w.x,u=w.z,d=w.yaw+Math.PI,p=w.v);let M=ni(h,u);if(l)f=i.y+Math.sin(n*.4+i.a)*6+Math.sin(n*.7+t.seed)*1.6,m=i.dir*.2;else if(a==="leap"){let S=n*1.05+t.back*.09+t.seed*.1,C=Math.sin(S),L=i.y-2,P=7+t.seed*.35;f=C>0?di(L,P,C):L+C*3,f=Math.max(f,M+4),_=Math.cos(S)*(C>0?.75:.2);let D=f>0?1:0;t.up>=0&&D!==t.up&&i.near<260&&gn.splash(h,u,1),t.up=D}else if(a==="swim")f=Math.min(-3,Math.max(i.y+Math.sin(n*.3+t.seed)*3.5+t.i%3*2.2,M+4+t.len*.12)),_=Math.cos(n*.3+t.seed)*.08,m=i.dir*.12;else{if(f=M-.1,a==="wade"){let P=-v*.95;M<P?(f=P,t.float=1):t.float=0,t.dip=di(t.dip||0,Math.sin(n*.35+t.seed)>.82&&M<1?.32:0,1-Math.exp(-e*3))}let S=Math.max(2,t.len*.3),C=Math.sin(d),L=Math.cos(d);t.float||(_=ul((ni(h-C*S,u-L*S)-ni(h+C*S,u+L*S))/(2*S),-.45,.45))}let A=1e9,b=0,x=ul(150+t.len*9,160,520)*(l?1.35:1);for(let S of s)if(S.on){let C=h-S.p.x,L=f-S.p.y,P=u-S.p.z,D=Math.hypot(C,L,P);A=Math.min(A,D),D<x&&(D<t.len+25||w&&!w.back||-C*Math.sin(S.yaw)-P*Math.cos(S.yaw)>D*.42-t.len)&&(!c||f>-4||S.p.y<6)&&(b=1)}if(t.ds=A,r.visible=!!b,o.set(h,f,u),t.roar>0&&(t.roar-=e),t.swing>0&&(t.swing-=e),!b||(t.yaw===void 0&&(t.yaw=d),t.yaw+=Math.atan2(Math.sin(d-t.yaw),Math.cos(d-t.yaw))*Math.min(1,e*5||1),t.pi=di(t.pi??_,_,Math.min(1,e*6)),r.rotation.set(t.pi,t.yaw,m),r.userData.lod&&r.userData.lod(A>45+t.len*1.7),A>300&&!l&&Math.random()<.5))return;if(l){r.userData.anim(n+t.seed),t.top.set(h,f+2.4*t.k,u);return}let y=t.roar>0?Math.sin(Math.min(1,t.roar)*Math.PI*.5):0;if(c){t.ph+=e*(r.userData.meta.turtle?1.6:r.userData.meta.fish?7:2.2)*(1+(i.fear>0?.8:0)),qn.ph=t.ph,qn.roar=y,r.userData.anim(n+t.seed,qn),t.top.set(h,f+t.len*.13,u);return}if(t.v=di(t.v,p,1-Math.exp(-e*4)),t.ph+=e*3.4*t.v/Math.max(.6,v)*(t.kid?.8:w&&t.v>10?.75:1),t.float&&(t.ph+=e*2),i.mode==="stalk"&&!t.kid&&t.v>1){let S=Math.floor(t.ph/Math.PI);S!==t.stp&&(t.stp=S,gn.thud(i,t,w&&!w.back?1.25:.55))}let T=t.v<.6&&a!=="butt";t.eat=di(t.eat,T&&y===0&&kn[i.name].food!=="meat"&&a!=="wade"?.5+.5*Math.sin(n*.5+t.seed*2):0,1-Math.exp(-e*1.6)),t.next-=e,t.next<0&&(t.next=me(6,14),/안킬로|디플로|스테고/.test(i.name)&&(t.swing=2.4)),qn.ph=t.ph,qn.k=t.float?.35:ul(t.v/2.5,0,1)*(t.v>10?1.55:1),qn.eat=t.eat,qn.roar=y,qn.swing=t.swing>0?Math.sin(Math.min(1,t.swing/2.4)*Math.PI):0,qn.dip=t.dip||0,qn.look=a==="hunt"&&!i.go?Math.sin(n*2+t.seed)*.6:0,r.userData.anim(n+t.seed,qn),qn.swing=qn.dip=qn.look=qn.eat=0,t.top.set(h,f+(t.H||=fS(i.name,r)*t.k)+1.2,u)}function l1(i,t){for(let e of ii)e!==i&&Math.hypot(e.x-i.x,e.z-i.z)<t&&(e.fear=6)}function c1(i){let t=null;for(let e of ii)if(!(e.near>190)){e.fear=3.5;for(let n of e.m)n.g.visible&&!/run|tiny/.test(e.mode)&&(n.roar=me(.9,1.6));(!t||e.near<t.near)&&(t=e)}return t}var Fo={},h1=[],mS=new te,gS=new Je,xS=new Xe(0,0,0,"YXZ"),_S=new U,vS=new U,u1=260;function yS(){let i=ve("FISH");bo.forEach(n=>{let s=new Ts(Ng(n),i,u1);s.count=0,s.frustumCulled=!1,s.visible=!1,cu.add(s),Fo[n]=s});let t=mn,e=(n,s,r)=>{let o=ni(n,s);if(o>-9)return;let a=bo[r%5],l=a==="\uC554\uBAA8\uB098\uC774\uD2B8";h1.push({n:a,x:n,z:s,y:Math.max(o+5,Math.min(-4,o*me(.35,.8))),r:me(7,20),sp:l?1.6:me(4,7.5),a:me(0,6.28),dir:Math.random()<.5?1:-1,f:Array.from({length:l?7:24},()=>[me(-4.5,4.5),me(-3,3),me(0,15),l?me(1,2):me(.8,1.6),me(0,6)])})};for(let n=0;n<24;n++){let s=n*2.39996,r=Math.sqrt((n+.5)/24)*140;e(t[0]+Math.cos(s)*r,t[1]+Math.sin(s)*r,n)}for(let n=0;n<190;n++){let s=n*2.39996,r=me(1060,1330);e(Math.cos(s)*r,Math.sin(s)*r,n)}for(let n=8;n<250;n+=7)e(Ri[n].x,Ri[n].z,n)}function MS(i,t,e){let n=e.filter(s=>s.on&&s.p.y<6);for(let s in Fo)Fo[s].count=0;if(n.length)for(let s of h1){let r=1e9;for(let a of n)r=Math.min(r,Math.hypot(s.x-a.p.x,s.z-a.p.z));if(s.a+=s.dir*s.sp/s.r*i*(r<16?2.4:1),r>190)continue;let o=Fo[s.n];for(let[a,l,c,h,u]of s.f){if(o.count>=u1)break;let f=s.a-s.dir*c/s.r,d=s.r+a+Math.sin(t*.9+u)*.8,p=s.x+Math.cos(f)*d,_=s.z+Math.sin(f)*d;mS.compose(_S.set(p,Math.min(-.8,s.y+l+Math.sin(t*.7+u)*.7),_),gS.setFromEuler(xS.set(Math.cos(t*.7+u)*.1,-f+(s.dir>0?Math.PI:0),0)),vS.setScalar(h)).toArray(o.instanceMatrix.array,o.count*16),o.count++}}for(let s in Fo){let r=Fo[s];r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0)}}var bp={};tm(bp,{begin:()=>_p,end:()=>vp,lines:()=>DS,peek:()=>kS,setup:()=>xp,step:()=>yp,study:()=>He,view:()=>Mp,warm:()=>xu});var f1={"\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.":"v001","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694.":"v002","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.":"v003","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694.":"v004","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.":"v005","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694.":"v006","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.":"v007","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694.":"v008","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!":"v009","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694.":"v010","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.":"v011","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694.":"v012","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.":"v013","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694.":"v014","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!":"v015","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!":"v016","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694.":"v017","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.":"v018","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694.":"v019","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.":"v020","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!":"v021","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!":"v022","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694.":"v023","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!":"v024","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694.":"v025","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.":"v026","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694.":"v027","\uD504\uD14C\uB77C\uB178\uB3C8! \uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.":"v028","\uD504\uD14C\uB77C\uB178\uB3C8! \uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694.":"v029","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!":"v030","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694.":"v031","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.":"v032","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694.":"v033","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.":"v034","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694.":"v035","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!":"v036","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694.":"v037","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.":"v038","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!":"v039","\uC544\uB974\uCF08\uB860! \uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.":"v040","\uC544\uB974\uCF08\uB860! \uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694.":"v041","\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!":"v042","\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!":"v043","\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!":"v044","\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!":"v045","\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!":"v046","\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!":"v047","\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!":"v048","\uCCA8\uBC99!":"v049","\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!":"v050","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!":"v051","\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!":"v052","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694.":"v053","\uAE00\uC790\uB97C \uCC3E\uC544\uC694!":"v054","\uC5B4\uB514 \uC788\uC744\uAE4C?":"v055",\uC774\uAC74:"v056","\uCC3E\uC544\uBCFC\uAE4C?":"v057","\uD2F0\uB77C\uB178!":"v058","\uB098\uBB34!":"v059","\uC2A4\uD14C\uACE0!":"v060","\uBC14\uB2E4!":"v061","\uBE0C\uB77C\uD0A4\uC624!":"v062","\uAD6C\uB984!":"v063","\uD2B8\uB9AC\uCF00\uB77C!":"v064","\uB098\uBE44!":"v065","\uC548\uD0AC\uB85C!":"v066","\uD558\uB298!":"v067","\uB78D\uD1A0\uB974!":"v068","\uD3EC\uB3C4!":"v069","\uC2A4\uD53C\uB178!":"v070","\uACE0\uB798!":"v071","\uBAA8\uC0AC!":"v072","\uD1A0\uB07C!":"v073","\uB514\uD50C\uB85C!":"v074","\uC0AC\uACFC!":"v075","\uAC08\uB9AC\uBBF8!":"v076","\uC6B0\uC720!":"v077","\uB9C8\uC774\uC544!":"v078","\uAE30\uCC28!":"v079","\uC0B0!":"v080","\uBB3C!":"v081","\uAF43!":"v082","\uC0C8!":"v083","\uBCC4!":"v084","\uACF0!":"v085","\uCC28!":"v086","\uB2EC!":"v087","\uC18C!":"v088","\uADE4!":"v089","\uD2F0\uB77C\uB178\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v090","\uB098\uBB34\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v091","\uC2A4\uD14C\uACE0\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v092","\uBC14\uB2E4\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v093","\uBE0C\uB77C\uD0A4\uC624\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v094","\uAD6C\uB984\uC740 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v095","\uD2B8\uB9AC\uCF00\uB77C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v096","\uB098\uBE44\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v097","\uC548\uD0AC\uB85C\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v098","\uD558\uB298\uC740 \uD788\uC757\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v099","\uB78D\uD1A0\uB974\uB294 \uB9AC\uC744\uB85C \uC2DC\uC791\uD574\uC694!":"v100","\uD3EC\uB3C4\uB294 \uD53C\uC756\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v101","\uC2A4\uD53C\uB178\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v102","\uACE0\uB798\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v103","\uBAA8\uC0AC\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v104","\uD1A0\uB07C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v105","\uB514\uD50C\uB85C\uB294 \uB514\uADFF\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v106","\uC0AC\uACFC\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v107","\uAC08\uB9AC\uBBF8\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v108","\uC6B0\uC720\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v109","\uB9C8\uC774\uC544\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v110","\uAE30\uCC28\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v111",\uD2F0:"v112",\uB77C:"v113",\uB178:"v114",\uB098:"v115",\uBB34:"v116",\uC2A4:"v117",\uD14C:"v118",\uACE0:"v119",\uBC14:"v120",\uB2E4:"v121",\uBE0C:"v122",\uD0A4:"v123",\uC624:"v124",\uAD6C:"v125",\uB984:"v126",\uD2B8:"v127",\uB9AC:"v128",\uCF00:"v129",\uBE44:"v130",\uC548:"v131",\uD0AC:"v132",\uB85C:"v133",\uD558:"v134",\uB298:"v135",\uB78D:"v136",\uD1A0:"v137",\uB974:"v138",\uD3EC:"v139",\uB3C4:"v140",\uD53C:"v141",\uB798:"v142",\uBAA8:"v143",\uC0AC:"v144",\uB07C:"v145",\uB514:"v146",\uD50C:"v147",\uACFC:"v148",\uAC08:"v149",\uBBF8:"v150",\uC6B0:"v151",\uC720:"v152",\uB9C8:"v153",\uC774:"v154",\uC544:"v155",\uAE30:"v156",\uCC28:"v157",\uAC00:"v158",\uC790:"v159",\uD30C:"v160",\uBCF4:"v161",\uC218:"v162",\uC8FC:"v163",\uD638:"v164",\uC0B0:"v165",\uBB3C:"v166",\uAF43:"v167",\uC0C8:"v168",\uBCC4:"v169",\uACF0:"v170",\uB2EC:"v171",\uC18C:"v172",\uADE4:"v173"};var Lt,ds,Oo,An,pr,Qd,tp,dl=0,$d=0,x1=!1,ep=0;function np(){if(Lt){Lt.resume();return}Lt=new(window.AudioContext||window.webkitAudioContext),ds=Lt.createDynamicsCompressor(),Oo=Lt.createBiquadFilter(),Oo.type="lowpass",Oo.frequency.value=2e4,Oo.Q.value=.4,ds.connect(Oo).connect(Lt.destination),CS(),TS(),An=Lt.createGain(),An.gain.value=.5,An.connect(ds),Qd=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate);let i=Qd.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;let t=ip(!0),e=Lt.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=.5,pr=Lt.createGain(),pr.gain.value=0,t.connect(e).connect(pr).connect(ds),t.start();let n=()=>tp=speechSynthesis.getVoices().filter(s=>s.lang.replace("_","-").startsWith("ko")).sort((s,r)=>/yuna|유나|google/i.test(r.name)-/yuna|유나|google/i.test(s.name))[0];window.speechSynthesis&&(n(),speechSynthesis.onvoiceschanged=n)}var ip=i=>{let t=Lt.createBufferSource();return t.buffer=Qd,t.loop=!!i,t};function sp(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function si(i,t,e,n,s,r,o,a=ds){let l=Lt.createOscillator(),c=Lt.createGain();l.type=i,l.frequency.setValueAtTime(t,n),l.frequency.exponentialRampToValueAtTime(e,n+s+o),sp(c,n,s,r,o),l.connect(c).connect(a),l.start(n),l.stop(n+s+o+.05)}function Bo(i,t,e,n,s,r,o,a=1,l=ds){let c=ip(),h=Lt.createBiquadFilter(),u=Lt.createGain();h.type=t,h.Q.value=a,h.frequency.setValueAtTime(e,i),h.frequency.exponentialRampToValueAtTime(n,i+r+o),sp(u,i,r,s,o),c.connect(h).connect(u).connect(l),c.start(i,Math.random()),c.stop(i+r+o+.05)}var Kd=0,d1=0,SS=[0,2,4,7,9,12,14,16,19,21,24],Yn={egg(){if(!Lt)return;let i=Lt.currentTime;Kd=i-d1<1.4?Math.min(Kd+1,10):0,d1=i;let t=523*2**(SS[Kd]/12);si("triangle",t,t,i,.005,.3,.28),si("sine",t*2,t*2,i+.05,.005,.16,.3)},step(i=1){if(!Lt)return;let t=Lt.currentTime;si("sine",95,42,t,.004,.34*i,.13),Bo(t,"lowpass",500,150,.09*i,.003,.07)},splash(i=1){if(!Lt)return;let t=Lt.currentTime;Bo(t,"bandpass",2400,500,.4*i,.01,.4,.7)},rustle(){if(!Lt)return;let i=Lt.currentTime;for(let t=0;t<4;t++)Bo(i+t*.05,"highpass",2500,3800,.16,.005,.07)},puff(){Lt&&Bo(Lt.currentTime,"lowpass",1400,200,.3,.03,.4)},thud(i=1){if(!Lt||i<.03)return;let t=Lt.currentTime;si("sine",80,26,t,.005,.8*i,.4),Bo(t,"lowpass",400,80,.5*i,.005,.35)},roar(i=0){if(!Lt)return;if(!i&&zo.me){Ho("me",1);return}let t=Lt.currentTime,e=i?1:2.1,n=i?1.5:.7,s=Lt.createBiquadFilter(),r=Lt.createGain();s.type="lowpass",s.frequency.setValueAtTime(500*e,t),s.frequency.linearRampToValueAtTime(1500*e,t+n*.35),s.frequency.linearRampToValueAtTime(300*e,t+n),s.Q.value=3,sp(r,t,.08,i?.55:.4,n),s.connect(r).connect(ds);for(let l of[1,1.01,1.5]){let c=Lt.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(75*e*l,t),c.frequency.linearRampToValueAtTime(135*e*l,t+n*.3),c.frequency.exponentialRampToValueAtTime(48*e*l,t+n);let h=Lt.createOscillator(),u=Lt.createGain();h.frequency.value=27,u.gain.value=14*e,h.connect(u).connect(c.frequency),c.connect(s),c.start(t),h.start(t),c.stop(t+n+.2),h.stop(t+n+.2)}let o=ip(!0),a=Lt.createGain();a.gain.value=.5,o.connect(a).connect(s),o.start(t),o.stop(t+n+.2)},cue(){if(!Lt)return;let i=Lt.currentTime;si("triangle",660,660,i,.005,.25,.12),si("triangle",880,880,i+.12,.005,.25,.2)},join(){if(!Lt)return;let i=Lt.currentTime;[0,4,7,12].forEach((t,e)=>{let n=440*2**(t/12);si("triangle",n,n,i+e*.08,.005,.25,.25)})},fanfare(){if(!Lt)return;let i=Lt.currentTime;[[0,0],[.18,0],[.36,0],[.54,7],[.9,4],[1.15,7],[1.4,12]].forEach(([t,e])=>{for(let n of[0,4,7]){let s=392*2**((e+n)/12);si("triangle",s,s,i+t,.01,.14,t>1.3?1.6:.3)}})}},fl=0,Gs=null,ko={},rp=f1,wS=()=>document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",_1=i=>ko[i]||=fetch(`voice/${rp[i]}.mp3?${wS()}`).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>Lt.decodeAudioData(t)).then(t=>ko[i]=t).catch(()=>{delete ko[i]});async function TS(){let i=Object.keys(rp);for(let t=0;t<i.length;t+=6)await Promise.all(i.slice(t,t+6).map(_1))}function ES(){if(Gs){for(let i of Gs.L){i.onended=null;try{i.stop()}catch{}}Gs=null}window.speechSynthesis&&speechSynthesis.cancel()}var jd=0;function ri(i,t=1,e=0){if(!Lt)return!0;let n=Array.isArray(i)?i:[i];if(!e&&(jd++,n.every(a=>rp[a])&&!n.every(a=>ko[a]instanceof AudioBuffer))){let a=jd;return Promise.race([Promise.all(n.map(_1)),new Promise(l=>setTimeout(l,2500))]).then(()=>{a===jd&&ri(n,t,1)}),!0}if(Gs||window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending)){if(t<fl)return!1;ES()}let r=()=>{fl===t&&(fl=0),An.gain.setTargetAtTime(.5,Lt.currentTime,.3)};if(fl=t,n.every(a=>ko[a]instanceof AudioBuffer)){let a=Lt.currentTime+.03,l=Gs={L:[]};return n.forEach((c,h)=>{let u=Lt.createBufferSource(),f=Lt.createGain();u.buffer=ko[c],f.gain.value=1.15,u.connect(f).connect(Lt.destination),u.start(a),a+=u.buffer.duration+.1,l.L.push(u),h===n.length-1&&(u.onended=()=>{Gs===l&&(Gs=null,r())})}),An.gain.setTargetAtTime(.2,Lt.currentTime,.08),!0}if(!window.speechSynthesis)return fl=0,!0;let o=new SpeechSynthesisUtterance(n.join(" "));return tp&&(o.voice=tp),o.lang="ko-KR",o.rate=t===1?1.15:.92,o.pitch=1.15,An.gain.setTargetAtTime(.22,Lt.currentTime,.08),o.onend=r,speechSynthesis.speak(o),ri.last=o,!0}function uu(i,t=0){x1=i,ep=t,Lt&&i&&dl<Lt.currentTime&&(dl=Lt.currentTime+.1),pr&&pr.gain.setTargetAtTime(i?.05:0,Lt.currentTime,.6)}var AS=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[5,9,12],[7,11,14],[0,4,7]],RS=[12,-1,16,19,-1,16,12,-1,14,-1,11,14,19,-1,-1,-1,16,-1,12,16,21,-1,19,-1,17,16,14,12,14,-1,-1,-1,12,-1,16,19,24,-1,19,16,17,-1,21,-1,19,17,16,14,11,-1,14,-1,19,-1,17,14,12,-1,7,-1,12,-1,-1,-1];function v1(){if(!Lt||!x1)return;let i=60/126/2,t=[0,2,0,-3,0][ep],e=ep===3;for(;dl<Lt.currentTime+.15;){let n=$d%64,s=AS[n>>3],r=dl,o=l=>261.6*2**((l+t-(e&&[4,9,11,16,21,23].includes((l%24+24)%24)?1:0))/12);if(n%4===0){si("sine",120,45,r,.004,.4,.16,An);let l=s[0]-24;si("triangle",o(l),o(l),r,.01,.32,.3,An)}if(n%4===2&&Bo(r,"highpass",5e3,7e3,.07,.003,.06,1,An),n%2){let l=s[(n>>1)%3];si("sine",o(l),o(l),r,.004,.1,.16,An)}let a=RS[n];a>=0&&Math.floor($d/64)%3!==2&&(si("triangle",o(a),o(a),r,.008,.15,.32,An),si("sine",o(a)*3,o(a)*3,r,.003,.03,.09,An)),$d++,dl+=i}}var y1=i=>{pr&&pr.gain.setTargetAtTime(i,Lt.currentTime,.3)},zo={},p1={king:3,rex:3,trike:3,long:3,horn:3,raptor:3,chirp:3,ptero:3,sea:3,mosa:2,me:2},m1=0,M1=0;async function CS(){let i=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"";for(let t in p1)for(let e=1;e<=p1[t];e++)fetch(`snd/${t}${e}.mp3${i?"?"+i:""}`).then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>Lt.decodeAudioData(n)).then(n=>(zo[t]||=[]).push(n)).catch(()=>{})}function Ho(i,t=1,e=1){if(!Lt||t<.03)return!1;let n=Lt.currentTime;if(!zo[i])return i==="rex"&&Yn.roar(1),!1;if((n<M1||n-m1<.6)&&t<.9)return!0;m1=n;let s=Lt.createBufferSource(),r=Lt.createGain(),o=zo[i];return s.buffer=o[Math.floor(Math.random()*o.length)],s.playbackRate.value=e*(.94+Math.random()*.12),r.gain.value=t,s.connect(r).connect(ds),s.start(),An.gain.setTargetAtTime(.3,n,.05),An.gain.setTargetAtTime(.5,n+s.buffer.duration,.4),!0}var op=()=>!!Gs||!!window.speechSynthesis&&speechSynthesis.speaking;function mr(i=1,t=1){if(!Lt||!zo.king)return!1;let e=Lt.currentTime,n=Lt.createBufferSource(),s=Lt.createGain(),r=zo.king;mr.n=((mr.n??-1)+1)%r.length,n.buffer=r[mr.n],n.playbackRate.value=t,s.gain.value=i,n.connect(s).connect(ds),n.start();let o=n.buffer.duration/t;return M1=e+o*.75,An.gain.cancelScheduledValues(e),An.gain.setTargetAtTime(.05,e,.12),An.gain.setTargetAtTime(.5,e+o*.8,.9),!0}var g1=0;function b1(i){!Lt||i===g1||(g1=i,Oo.frequency.setTargetAtTime(i?1100:2e4,Lt.currentTime,.15))}var fu={top:"\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!",cloud:"\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!",can:"\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!",vol:"\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!",snow:"\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!",lag:"\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!"},du=["\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!","\uCCA8\uBC99!"],pu=["\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!"],mu=["\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694."],ap="\uAE00\uC790\uB97C \uCC3E\uC544\uC694!",lp="\uC5B4\uB514 \uC788\uC744\uAE4C?",cp="\uC774\uAC74",hp="\uCC3E\uC544\uBCFC\uAE4C?";var IS=["\uAE30\uC5ED","\uC30D\uAE30\uC5ED","\uB2C8\uC740","\uB514\uADFF","\uC30D\uB514\uADFF","\uB9AC\uC744","\uBBF8\uC74C","\uBE44\uC74D","\uC30D\uBE44\uC74D","\uC2DC\uC637","\uC30D\uC2DC\uC637","\uC774\uC751","\uC9C0\uC752","\uC30D\uC9C0\uC752","\uCE58\uC753","\uD0A4\uC754","\uD2F0\uC755","\uD53C\uC756","\uD788\uC757"],PS="\u3131\u3132\u3134\u3137\u3138\u3139\u3141\u3142\u3143\u3145\u3146\u3147\u3148\u3149\u314A\u314B\u314C\u314D\u314E",dp=i=>Math.floor((i.charCodeAt(0)-44032)/588),LS=i=>(i.charCodeAt(i.length-1)-44032)%28>0,pl=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB098\uBB34","\u{1F333}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBC14\uB2E4","\u{1F30A}"],["\uBE0C\uB77C\uD0A4\uC624","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAD6C\uB984","\u2601\uFE0F"],["\uD2B8\uB9AC\uCF00\uB77C","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD558\uB298","\u{1F308}"],["\uB78D\uD1A0\uB974","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974"],["\uD3EC\uB3C4","\u{1F347}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uACE0\uB798","\u{1F433}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD1A0\uB07C","\u{1F430}"],["\uB514\uD50C\uB85C","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4"],["\uC0AC\uACFC","\u{1F34E}"],["\uAC08\uB9AC\uBBF8","\uAC08\uB9AC\uBBF8\uBB34\uC2A4"],["\uC6B0\uC720","\u{1F95B}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uAE30\uCC28","\u{1F682}"]],pp=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uC0B0","\u26F0\uFE0F"],["\uBB3C","\u{1F4A7}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAF43","\u{1F337}"],["\uC0C8","\u{1F424}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBCC4","\u2B50"],["\uACF0","\u{1F43B}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uCC28","\u{1F697}"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB2EC","\u{1F319}"],["\uC18C","\u{1F42E}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uADE4","\u{1F34A}"],["\uB098\uBB34","\u{1F333}"]],mp=[...new Set((pl.map(i=>i[0]).join("")+"\uAC00\uB2E4\uB9C8\uC790\uCC28\uD30C\uD558\uACE0\uAD6C\uB178\uB3C4\uB85C\uBAA8\uBCF4\uC218\uC720\uC8FC\uD638").split(""))],E1=i=>`${i}${LS(i)?"\uC740":"\uB294"} ${IS[dp(i)]}${dp(i)===5?"\uB85C":"\uC73C\uB85C"} \uC2DC\uC791\uD574\uC694!`;function DS(){let i=new Map,t=(e,n)=>i.has(n)||i.set(n,e);for(let e in kn)for(let n of kn[e].say)t("\uC18C\uAC1C",`${e}! ${n}`);for(let e of Object.values(fu))t("\uAC10\uD0C4",e);for(let e of[...du,...pu,...mu])t("\uC2E0\uB098\uAC8C",e);for(let e of[ap,lp,cp,hp])t("\uBB3C\uC74C",e);for(let[e]of[...pl,...pp])t("\uB0B1\uB9D0",`${e}!`);for(let[e]of pl)t("\uC18C\uAC1C",E1(e));for(let e of new Set([...mp,...[...pl,...pp].map(n=>n[0]).join("")]))t("\uAE00\uC790",e);return[...i].map(([e,n])=>[n,e])}var A1=["#ff8a3d","#2fb6c9"],up={};function gu(i,t,e){let n=i+t;if(up[n])return up[n];let s=document.createElement("canvas");s.width=s.height=320;let r=s.getContext("2d");if(r.textAlign="center",r.textBaseline="middle",e)r.font='230px "Apple Color Emoji","Noto Color Emoji",sans-serif',r.fillText(i,160,176);else{r.shadowColor="#0a1f1488",r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=A1[t],r.beginPath(),r.arc(160,156,138,0,7),r.fill(),r.shadowColor="#0000",r.fillStyle="#fffaf0",r.beginPath(),r.arc(160,156,118,0,7),r.fill(),r.fillStyle="#26302a",r.font='168px Jua,"Apple SD Gothic Neo",sans-serif';let a=r.measureText(i);r.fillText(i,160,156+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2)}let o=new wa(s);return o.colorSpace=bn,o.anisotropy=4,up[n]=o}var S1=()=>{let i=new tr(new Si({transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,color:new Et(1.03,1.03,1.03)}));return i.renderOrder=12,i.visible=!1,i},NS=()=>{let i=new he(new ir(11.6,.32,10,48),new Hi({color:"#ffe9a0",transparent:!0,opacity:.85,fog:!1,depthTest:!1,depthWrite:!1}));return i.renderOrder=11,i.visible=!1,i},He={on:!1,level:[1,0]},xr=[0,1].map(i=>({i,w:null,n:0,at:0,L:[],miss:0,wait:0,ask:0,show:0,order:[],g:new Ue,box:document.getElementById("word"+i)})),w1,gp,R1,C1;function xp(i,t,e,n){w1=i,gp=t,C1=e,R1=n;for(let s of xr){for(let r=0;r<3;r++){let o=S1();s.g.add(o),s.L.push({e:o,t:"",p:new U,a:0,on:0,bye:0})}s.ring=NS(),s.pic=S1(),s.g.add(s.ring,s.pic),s.g.visible=!1,w1.add(s.g)}}function _p(){for(let i of xr){i.order=[],i.w=null,i.show=0,i.wait=1.2;for(let t of i.L)t.on=0;i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=i.ring.visible=!1,i.box.className="word"}}function vp(){He.on=!1;for(let i of xr)i.g.visible=!1,i.box.className="word"}function US(i){i.order.length||(i.order=[...He.level[i.i]?pl:pp]),i.w=i.order.shift(),i.n=0,i.miss=0,i.box.innerHTML=[...i.w[0]].map(t=>`<b>${t}</b>`).join(""),i.box.className="word on",I1(i)}function I1(i){[...i.box.children].forEach((t,e)=>t.className=e<i.n?"got":e===i.n?"now":"")}var FS=(i,t)=>{let e=[];for(;e.length<t;){let n=mp[Math.floor(Math.random()*mp.length)];n!==i&&!e.includes(n)&&e.push(n)}return e};function T1(i,t){let e=i.w[0][i.n],n=He.level[i.i],s=n?2:1,r=[e,...FS(e,s-1)].sort(()=>Math.random()-.5),o=n?125:95,a=36,l=t.p.y+3+Math.max(-14,Math.min(8,Math.sin(t.pitch)*40)),c=(f,d,p)=>{let _=(f-(s-1)/2)*a,m=-Math.sin(t.yaw+p),g=-Math.cos(t.yaw+p),v=t.p.x+m*d-g*_,w=t.p.z+g*d+m*_,M=tn(v,w),A=t.sub?M+11:Math.max(0,M)+15+dr(v,w),b=t.sub?-9:zs-8;return[v,De(l,Math.min(A,b),b),w,Math.max(0,A-(t.sub?Math.min(b,l+14):l+14))]},h=null,u=1e9;for(let f of[0,.35,-.35,.7,-.7,1.1,-1.1])for(let d of[o,o*.7]){let p=[],_=[...Array(s).keys()].reduce((m,g)=>(p.push(c(g,d,f)),m+p[g][3]),0)+Math.abs(f)*4+(d<o?1:0);_<u&&(u=_,h=p)}i.L.forEach((f,d)=>{f.on=d<s?1:0,f.bye=0,f.on&&(f.t=r[d],f.a=0,f.e.material.map=gu(f.t,i.i),f.e.material.needsUpdate=!0,f.p.set(h[d][0],h[d][1],h[d][2]))}),i.ask=0}function yp(i,t,e,n){for(let s of e){let r=xr[s.i];if(r.g.visible=!1,!He.on||!s.on){r.box.className="word";continue}if(r.show>0){BS(r,s,i,t);continue}if(r.wait>0){r.wait-=i;continue}r.w||US(r);let o=r.w[0][r.n],a=r.L.find(d=>d.on&&d.t===o);if(!a){T1(r,s);continue}r.ask-=i,r.ask<=0&&(r.ask=8,ri(He.level[r.i]?r.miss?[o,lp]:[o,ap,o]:[o],2)===!1&&(r.ask=1.2));let l=-Math.sin(s.yaw),c=-Math.cos(s.yaw),h=(a.p.x-s.p.x)*l+(a.p.z-s.p.z)*c,u=a.p.distanceTo(s.p);if(h<-10||u>210){r.miss++,T1(r,s);continue}for(let d of r.L){if(d.e.visible=d.on>0||d.bye>0,d.bye>0){d.bye-=i,d.e.scale.setScalar(21*(1+(1-d.bye/.35)*.8)),d.e.material.opacity=Math.max(0,d.bye/.35);continue}if(!d.on)continue;d.a=Math.min(1,d.a+i*2.5),d.e.material.opacity=d.a;{let g=d.p.distanceTo(s.p),v=(d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l,w=!He.level[r.i],M=Math.min(1,i*(.8+3*ht(110,25,g)));d.p.y+=(s.p.y+3-d.p.y)*M;let A=w?Math.min(1,i*(.9+3*ht(95,20,g))):Math.abs(v)<15?Math.min(1,i*2.2*ht(80,20,g)):0;d.p.x+=c*v*A,d.p.z-=l*v*A;let b=Math.max(s.sub?-99:0,tn(d.p.x,d.p.z))+9;d.p.y<b&&(d.p.y=b)}d.e.position.copy(d.p),d.e.position.y+=Math.sin(t*1.8+d.p.x)*.8,d.e.scale.setScalar(21*(.6+d.a*.4));let p=(d.p.x-s.p.x)*l+(d.p.z-s.p.z)*c,_=Math.abs((d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l);if(!r.L.some(g=>g!==d&&g.on&&Math.abs((g.p.x-s.p.x)*-c+(g.p.z-s.p.z)*l)<_)&&p<11&&p>-9&&_<22&&Math.abs(d.p.y-3-s.p.y)<26&&d.a>.5)if(d.on=0,d.bye=.35,d.t===o){OS(r,s,d,o);break}else ri([cp,d.t,o,hp],3),Yn.puff(),r.ask=5,r.miss++}let f=a.on&&(r.miss>0||!He.level[r.i]);r.ring.visible=!!f,f&&(r.ring.position.copy(a.e.position),r.ring.lookAt(s.p.x,s.p.y,s.p.z),r.ring.scale.setScalar(1+Math.sin(t*4)*.06))}}function OS(i,t,e,n){Yn.egg(),R1(t.i),gp(e.p.x,e.p.y,e.p.z,26,["#ffe680","#ffffff",A1[i.i]],9,9,4,t.vel,{glow:2.2});for(let a of i.L)a.on=0;i.n++,i.miss=0,I1(i);let s=i.w[0];if(i.n<s.length){ri([n],3),i.wait=.9;return}i.show=6.4,i.ring.visible=!1,i.box.className="word on full";let r=dp(s),o=kn[i.w[1]];if(setTimeout(Yn.fanfare,350),ri(He.level[i.i]?[n,`${s}!`,E1(s)]:[n,`${s}!`],3),o){i.dino=Wh(i.w[1]);let a=rl(i.w[1]);i.dk=Math.min(20/a,26/a),i.dino.rotation.order="YXZ",i.g.add(i.dino),i.king=i.w[1]==="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",i.king&&(i.show=9),i.cried=0}else i.pic.material.map=gu(i.w[1],0,1),i.pic.material.needsUpdate=!0;if(He.level[i.i]){let a=document.createElement("i");a.textContent=PS[r],i.box.prepend(a)}}var gr=new U,fp={ph:0,k:.5,roar:0};function BS(i,t,e,n){i.show-=e;let s=Math.min(1,((i.dino&&i.king?9:6.4)-i.show)*1.8)*Math.min(1,i.show*2),r=(i.dino&&i.king?9:6.4)-i.show;for(let o of i.L)o.bye>0&&(o.bye-=e,o.e.material.opacity=Math.max(0,o.bye/.35)),o.e.visible=o.bye>0;if(gr.set(0,i.dino?-2.5:3,-34).applyEuler(new Xe(t.pitch*.92-.1,t.yaw,0,"YXZ")).add(t.p),gr.y+=4,i.dino&&!i.cried&&r>(i.king?3.2:2.6)){i.cried=1;let o=kn[i.w[1]];i.king?(mr(1),setTimeout(()=>C1(.8),1050)):Ho(o.cry,.8,o.pit)}i.dino?(i.dino.position.copy(gr),i.dino.scale.setScalar(Math.max(.01,i.dk*s)),i.dino.rotation.y=t.yaw+1.9+Math.sin(r*.9)*.5,fp.ph+=e*5,fp.roar=i.king?ht(4.1,4.5,r)*ht(7.6,6.8,r):r>2.4&&r<4?Math.sin((r-2.4)/1.6*Math.PI):0,i.dino.userData.anim(n,fp)):(i.pic.visible=!0,i.pic.material.opacity=s,i.pic.position.copy(gr),i.pic.position.y+=Math.sin(r*3)*.8,i.pic.scale.setScalar(16*(.4+.6*s))),Math.random()<e*9&&gp(gr.x+(Math.random()-.5)*26,gr.y+Math.random()*12,gr.z+(Math.random()-.5)*8,3,["#ffe680","#ffffff","#ff9ac0"],3,4,3,t.vel,{glow:2.2}),i.show<=0&&(i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=!1,i.w=null,i.wait=1,i.box.className="word")}function xu(i){let t=xr[0];t.g.visible=!!i,i?(t.L.forEach((e,n)=>{e.e.visible=!0,e.e.material.map=gu("\uAC00",0),e.e.position.set(n*9,50,260),e.e.scale.setScalar(9)}),t.ring.visible=t.pic.visible=!0,t.ring.position.set(0,50,260),t.pic.position.set(0,50,260),t.pic.material.map=gu("\u2B50",0,1)):t.ring.visible=t.pic.visible=!1}var Mp=i=>{for(let t of xr)t.g.visible=He.on&&t.i===i.i&&!!t.w},kS=xr;var zS={leaf:'<path d="M20 4C10 4 4 9 4 15c0 2 .8 3.7 2 5 1-5 4-8 8-10-3 3-5.5 6-6.5 11C14 22 20 16 20 4z"/>',meat:'<path d="M14.5 3.5a6 6 0 0 0-6.2 7.6c.3 1.2 0 2-.8 2.8L5.6 15.8a2.2 2.2 0 1 0-1.5 3 2.2 2.2 0 1 0 3.9 1.1l1.7-1.8c.8-.8 1.7-1.1 2.9-.8a6 6 0 1 0 1.9-13.8z"/>',fish:'<path d="M2 12c3-5 8-6.5 12-4.5 1.5.8 2.8 1.9 3.8 3L22 7v10l-4.2-3.5c-1 1.1-2.3 2.2-3.8 3C10 18.5 5 17 2 12zm5-1.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>'},HS=document.getElementById("tags"),GS=[0,1].map(()=>Array.from({length:4},()=>{let i=document.createElement("div");return i.className="tag",i.innerHTML="<i></i><b></b>",HS.appendChild(i),{e:i,P:null,a:0}})),ps=new U;function wp(i,t,e){let n=i.filter(r=>r.on),s=n.length>1;i.forEach((r,o)=>{let a=[];if(t&&r.on)for(let _ of ii){if(_.near>320)continue;let m=r.cam,g=m.position.y<0,v=null,w=1e9;for(let A of _.m){if(!A.g.visible||A.kid)continue;let b=A.top.distanceTo(m.position);b<w&&A.top.y>-1!==g&&(ps.copy(A.top).project(m),ps.z<1&&Math.abs(ps.x)<.93&&ps.y<.9&&ps.y>-.9&&(v=A,w=b))}if(!v||w>75+v.len*3.2)continue;let M=0;for(let A=1;A<7;A++){let b=A/7,x=m.position.y+(v.top.y-m.position.y)*b;tn(m.position.x+(v.top.x-m.position.x)*b,m.position.z+(v.top.z-m.position.z)*b)>x&&(M=1)}M||a.push([w,_,v])}a.sort((_,m)=>_[0]-m[0]);let l=new Set,c=a.filter(_=>!l.has(_[1].name)&&l.add(_[1].name)).slice(0,4),h=GS[o];for(let _ of h)_.hit=null;for(let _ of c){let m=h.find(g=>g.P===_[1]);m&&(m.hit=_)}for(let _ of c)if(!h.some(m=>m.hit===_)){let m=h.find(g=>!g.hit&&g.a<.05);if(m){m.hit=_,m.P=_[1],m.D=_[2];let g=kn[_[1].name];m.e.dataset.at=g.at,m.e.firstChild.innerHTML=`<svg viewBox="0 0 24 24">${zS[g.food]}</svg>`,m.e.lastChild.textContent=_[1].name}}let u=n.indexOf(r),f=s?innerWidth/2:innerWidth,d=s?u*f:0,p=Math.min(innerWidth/100,innerHeight*.0178);for(let _ of h){if(_.a+=((_.hit?1:0)-_.a)*Math.min(1,e*(_.hit?6:9)),_.a<.03){_.shown&&(_.e.style.opacity=0,_.shown=0);continue}if(_.hit&&(_.D=_.hit[2]),ps.copy(_.D.top).project(r.cam),ps.z>1){_.a=0;continue}let m=_.D.top.distanceTo(r.cam.position),g=Math.max(.55,Math.min(1.15,34/m+.38)),v=(_.P.name.length*2.7+6)*p*g/2,w=d+Math.max(v,Math.min(f-v,(ps.x*.5+.5)*f)),M=Math.max(7*p*g,(.5-ps.y*.5)*innerHeight);_.shown=1,_.e.style.opacity=_.a.toFixed(2),_.e.style.transform=`translate(${w.toFixed(1)}px,${M.toFixed(1)}px) translate(-50%,-100%) scale(${(g*(.7+_.a*.3)).toFixed(3)})`}})}var Sp={},P1={land:"#4f8f45",sea:"#1e88a8",sky:"#5a78c8"};function Tp(i){if(Sp[i])return Sp[i];let t=kn[i],e=Sp[i]=document.createElement("canvas"),n=e.width=640,s=Og(i),r=s&&t.m*(s.y1-Math.min(0,s.y0))/(s.z1-s.z0)>t.m*.5,o=e.height=r?400:250,a=e.getContext("2d"),l=o-16,c=s?s.z1-s.z0:1,h=s?(s.y1-Math.min(0,s.y0))/c*t.m:t.m*.34,u=Math.min((n-70)/(t.m+1.2),(o-34)/Math.max(1.05,h)),f=1*u,d=(n-(t.m+1.2)*u)/2+1.2*u;if(a.fillStyle=P1[t.at],s){let p=t.m/c*u,_=Math.min(0,s.y0);a.beginPath();for(let m=0;m<s.T.length;m+=6){let g=[0,2,4].map(v=>[d+(s.T[m+v]-s.z0)*p,l-(s.T[m+v+1]-_)*p]);(g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[2][0]-g[0][0])*(g[1][1]-g[0][1])<0&&g.reverse(),a.moveTo(...g[0]),a.lineTo(...g[1]),a.lineTo(...g[2]),a.closePath()}a.fill("nonzero"),a.lineWidth=1.6,a.lineJoin="round",a.strokeStyle=P1[t.at],a.stroke()}else{let p=t.m*u,_=d+p/2,m=l-p*.17;a.beginPath(),a.moveTo(_,m-p*.035);for(let g of[1,-1])a.moveTo(_,m-p*.03),a.quadraticCurveTo(_+g*p*.13,m-p*.12,_+g*p*.2,m-p*.1),a.quadraticCurveTo(_+g*p*.36,m-p*.12,_+g*p*.5,m+p*.02),a.quadraticCurveTo(_+g*p*.3,m-p*.02,_+g*p*.2,m+p*.06),a.quadraticCurveTo(_+g*p*.1,m+p*.02,_,m+p*.1),a.closePath();a.fill(),a.beginPath(),a.ellipse(_,m+p*.01,p*.035,p*.09,0,0,7),a.fill(),a.beginPath(),a.moveTo(_-p*.022,m-p*.07),a.lineTo(_,m-p*.17),a.lineTo(_+p*.022,m-p*.07),a.fill()}{let p=f,_=d-.75*u,m=(g,...v)=>{a.lineWidth=p*g,a.beginPath(),v.forEach(([w,M],A)=>A?a.lineTo(_+w*p,l-M*p):a.moveTo(_+w*p,l-M*p)),a.stroke()};a.fillStyle=a.strokeStyle="#ff8a3d",a.lineCap=a.lineJoin="round",a.beginPath(),a.arc(_,l-p*.8,p*.185,0,7),a.fill(),m(.14,[-.055,.55],[.055,.55],[.085,.34],[-.085,.34],[-.055,.55]),m(.105,[-.075,.32],[-.085,.055]),m(.105,[.075,.32],[.085,.055]),m(.08,[-.09,.56],[-.21,.4]),m(.08,[.09,.56],[.25,.69])}return e}var VS="pjagaulfivafamhhiveg.supabase.co",WS="sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI",XS={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function L1(i,t,e){let n="realtime:dino-ride-"+i,s,r=0,o=!1,a,l=500,c=!1,h=(f,d,p=n)=>{s&&s.readyState===1&&s.send(JSON.stringify({topic:p,event:f,payload:d,ref:String(++r),join_ref:"1"}))};function u(){s=new WebSocket(`wss://${VS}/realtime/v1/websocket?apikey=${WS}&vsn=1.0.0`);let f=s;s.onopen=()=>{h("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}}),clearInterval(a),a=setInterval(()=>h("heartbeat",{},"phoenix"),2e4)},s.onmessage=d=>{let p;try{p=JSON.parse(d.data)}catch{return}p.topic===n&&(p.event==="phx_reply"&&!o&&p.payload&&p.payload.status==="ok"?(o=!0,l=500,e(!0)):p.event==="broadcast"&&p.payload&&p.payload.payload?t(p.payload.payload):(p.event==="phx_error"||p.event==="phx_close")&&f.close())},s.onclose=()=>{f===s&&(clearInterval(a),o&&(o=!1),e(!1),c||(setTimeout(u,l),l=Math.min(l*1.7,6e3)))}}return u(),{send(f){o&&h("broadcast",{type:"broadcast",event:"m",payload:f})},get ready(){return o},kick(){s&&s.readyState>1&&(l=300)},close(){c=!0,s&&s.close()}}}function D1(i,t,e){let n,s,r=[];return{async signal(o){if(window.RTCPeerConnection)try{if(o.k==="offer"){try{n&&n.close()}catch{}r=[],s=null;let a=n=new RTCPeerConnection(XS);n.ondatachannel=l=>{s=l.channel,s.onmessage=c=>{try{e(JSON.parse(c.data))}catch{}}},n.onicecandidate=l=>l.candidate&&a===n&&t({k:"ice",to:i,c:l.candidate.toJSON()}),await n.setRemoteDescription({type:"offer",sdp:o.sdp}),await n.setLocalDescription(await n.createAnswer()),t({k:"answer",to:i,sdp:a.localDescription.sdp});for(let l of r)await n.addIceCandidate(l);r=[]}else o.k==="ice"&&(n&&n.remoteDescription?await n.addIceCandidate(o.c):r.push(o.c))}catch(a){console.warn("rtc",a)}},send(o){return s&&s.readyState==="open"?(s.send(JSON.stringify(o)),!0):!1},get open(){return!!s&&s.readyState==="open"},close(){try{n&&n.close()}catch{}n=s=null}}}var{lerp:pi,clamp:zn,ss:Su,LOOK:Go,ground:ms}=Uo,Ce=i=>document.getElementById(i),gs=new URLSearchParams(location.search),qS=["#ff8a3d","#2fb6c9"],Tu="drive",Eu="fly",yr=(i,t,e)=>new U(i,t,e),le="title",H1=0,Pp=!1,ie=[0,1].map(i=>({i,on:i===0,p:yr(0,60,210),vel:yr(0,0,0),yaw:0,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:0,idle:0,wp:0,sub:0,cloud:0,rig:new Ue,mount:null,cam:new Dn(68,16/9,.15,5e3)})),Rn=new Ph({antialias:!1,powerPreference:"high-performance"}),xn=Math.min(devicePixelRatio||1,gs.has("lo")?1:Math.min(1.5,Math.sqrt(23e5/(innerWidth*innerHeight))));Rn.shadowMap.enabled=!0;Rn.shadowMap.type=ar;Rn.shadowMap.autoUpdate=!1;Rn.toneMapping=hi;Ce("stage").appendChild(Rn.domElement);var en=new Yr;en.fog=new va("#fff",500,2700);var vu=new Ba(16777215,8947848,.5),Kn=new za(16777215,3),G1=new U(.42,.36,-.83).normalize(),YS=new U(.58,.74,-.34).normalize();Kn.castShadow=!0;Kn.shadow.mapSize.set(2048,2048);Object.assign(Kn.shadow.camera,{near:1,far:1100});Kn.shadow.bias=-5e-4;Kn.shadow.radius=3;en.add(vu,Kn,Kn.target);var gl=new Fe({side:wn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{top:{value:new Et},hor:{value:new Et},sunC:{value:new Et},star:{value:0},cov:{value:.5},white:{value:0},sd:{value:G1},uN:dn.uN,uTime:dn.uTime},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime,white;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(mix(c,vec3(.93,.96,1.),white),1.);}`}),$o=new he(new Sn(800,48,24),gl);$o.renderOrder=-10;$o.frustumCulled=!1;en.add($o);var V1=(i,t)=>{let e=gl.uniforms;e.top.value.copy(i.top),e.hor.value.copy(i.hor),e.sunC.value.copy(i.sun),e.cov.value=i.cov,e.star.value=t},ZS=new uo(Rn),xl=new Yr,JS=new he($o.geometry,gl);xl.add(JS);{let i=new he(new As(790,40).rotateX(-Math.PI/2),new Hi);i.position.y=-12,xl.add(i),xl.userData.g=i}var $S=Go.map(i=>(V1(i,0),xl.userData.g.material.color.copy(i.gnd).multiplyScalar(.55),ZS.fromScene(xl,.02,1,1e3).texture)),N1=Array.from({length:22},()=>{let i=new tr(new Si({map:Wn.smoke,transparent:!0,depthWrite:!1,rotation:Math.random()*6}));return i.renderOrder=7,en.add(i),i}),Ap=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t,e,n){fw(n)}},KS=new $e(4,4,{type:hn,samples:gs.has("lo")?0:4}),Xo=new Uh(Rn,KS),Lp=new vo(new rt(256,256),.3,.7,1),Dp=new _o({uniforms:{tDiffuse:{value:null},uTime:dn.uTime,ex:{value:1.75},two:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`});Dp.material.toneMapped=!1;Xo.addPass(new Ap);Xo.addPass(Lp);Xo.addPass(Dp);var bl=700,vr=new or,Np=[],Ep=0;{let i=new ci(1,1);vr.index=i.index,vr.attributes.position=i.attributes.position,vr.attributes.uv=i.attributes.uv}var yu=new Zn(new Float32Array(bl*4),4),Rp=new Zn(new Float32Array(bl*4),4);vr.setAttribute("iA",yu);vr.setAttribute("iC",Rp);vr.instanceCount=bl;var Up=new he(vr,new Fe({transparent:!0,depthWrite:!1,uniforms:{t:{value:Wn.soft},s:{value:Wn.smoke},uBend:dn.uBend,uCamZ:dn.uCamZ},vertexShader:"attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}"}));for(let i=0;i<bl;i++)Np.push({t:0});Up.frustumCulled=!1;Up.renderOrder=5;en.add(Up);var _u=new Et;function Pi(i,t,e,n,s,r=5,o=5,a=1,l=null,c={}){for(let h=0;h<n;h++){let u=Np[Ep];_u.set(s[h%s.length]).multiplyScalar(c.glow||1),Object.assign(u,{T:(.5+Math.random()*.6)*(c.life||1),x:i+(Math.random()-.5),y:t,z:e,vx:(Math.random()-.5)*r*2,vy:Math.random()*o+(c.dust?.3:1),vz:(Math.random()-.5)*r*2,k:a*(.13+Math.random()*.2)*(c.dust?7:1),g:c.rise?-3:c.dust?1:11,dust:c.dust,r:_u.r,gg:_u.g,b:_u.b,a:c.a||1}),l&&(u.vx+=l.x,u.vy+=l.y,u.vz+=l.z),u.t=u.T,Ep=(Ep+1)%bl}}function jS(i){Np.forEach((t,e)=>{if(t.t>0){t.t-=i,t.vy-=t.g*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i;let n=Math.max(0,t.t/t.T),s=t.k*(t.dust?1.7-n:Math.min(1,n*2.5));yu.setXYZW(e,t.x,t.y,t.z,s),Rp.setXYZW(e,t.r,t.gg,t.b,t.dust?1+n*.55*t.a:t.a*Math.min(1,n*3))}else yu.setW(e,0)}),yu.needsUpdate=Rp.needsUpdate=!0}function Mr(){Rn.setPixelRatio(xn),Rn.setSize(innerWidth,innerHeight),Xo.setPixelRatio(xn),Xo.setSize(innerWidth,innerHeight),Lp.setSize(innerWidth*xn*.5,innerHeight*xn*.5)}addEventListener("resize",()=>{xn=Math.min(xn,Math.sqrt(23e5/(innerWidth*innerHeight))),Mr()});Mr();var qo=gs.get("code")||sessionStorage.dinoCode;/^[A-Z2-9]{5}$/.test(qo||"")||(qo=Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[i%31]).join(""));sessionStorage.dinoCode=qo;var Vs=new Map,Li=null;function W1(){Li||(Li=L1(qo,Mu,i=>{Ce("net").textContent=i?"":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",i&&Li.send({k:"tv"})}))}var Fp=new URL("handle.html",location.href);Fp.search="";Fp.hash=qo;{let i=xg(0,"M");i.addData(Fp.href),i.make();let t=i.getModuleCount(),e="";for(let n=0;n<t;n++)for(let s=0;s<t;s++)i.isDark(n,s)&&(e+=`M${s} ${n}h1v1h-1z`);Ce("qr").innerHTML=`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#1d2a22" d="${e}"/></svg>`}function Mu(i,t){if(!i||typeof i.id!="string"||i.id.length>16)return;let e=Vs.get(i.id);if(i.k==="hello"){if(!e){let n=[...Vs.values()].filter(r=>Zi()-r.seen<6e3).map(r=>r.slot),s=[0,1].find(r=>!n.includes(r));if(s===void 0){Li.send({k:"full",to:i.id});return}for(let[r,o]of Vs)o.slot===s&&(o.rtc.close(),Vs.delete(r));e={id:i.id,slot:s,seen:Zi(),at:-1},e.rtc=D1(i.id,r=>Li.send(r),r=>Mu({...r,id:e.id},!0)),Vs.set(i.id,e),Yn.join()}e.seen=Zi(),Li.send({k:"welcome",to:i.id,slot:e.slot,phase:le,mode:Tu,kind:Eu}),Bp();return}if(!e){i.k==="s"&&Zi()-(Mu.t||0)>800&&(Mu.t=Zi(),Li.send({k:"who",to:i.id}));return}if(e.seen=Zi(),i.k==="offer"||i.k==="ice"&&i.to==="tv")e.rtc.signal(i);else if(i.k==="s"){let n=+i.v,s=+i.n;if(Number.isFinite(n)&&(s>e.at||s<e.at-200)){e.at=s;let r=ie[e.slot];r.input=zn(n,-1,1),r.lift=zn(+i.u||0,-1,1),i.r&&(ie[e.slot].want=1);let o=i.h?1:0;o!==e.h&&((e.h!==void 0||o)&&yl(r,o,e),e.h=o)}}else i.k==="go"&&le==="lobby"&&zp()}var Zi=()=>performance.now(),_s=()=>[...Vs.values()].filter(i=>Zi()-i.seen<6e3),X1=i=>{for(let t of _s())t.rtc.send(i);Li&&Li.send(i)};setInterval(()=>{if(!Li)return;let i=_s();for(let t of Vs.values())Zi()-t.seen>6e3&&(ie[t.slot].input=ie[t.slot].lift=0);le==="lobby"&&Bp(),i.length&&Li.send({k:"st",phase:le,mode:Tu,kind:Eu})},2500);var Au=i=>{for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);document.body.dataset.phase=le,document.activeElement&&document.activeElement.blur()};function QS(){let i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&!gs.has("nofs")&&i.requestFullscreen().catch(()=>{})}var Op=i=>{He.on=i,Ce("lobby").classList.toggle("study",i),q1(),np(),QS(),W1(),le="lobby",Au("lobby"),Bp()},q1=()=>document.querySelectorAll(".lv button").forEach(i=>i.classList.toggle("pick",He.level[+i.dataset.s]===+i.dataset.v));Ce("bDrive").onclick=()=>Op(!1);Ce("bStudy").onclick=()=>Op(!0);for(let i of document.querySelectorAll(".lv button"))i.onclick=()=>{He.level[+i.dataset.s]=+i.dataset.v,q1()};Ce("bGo").onclick=()=>{np(),zp()};Ce("bBack").onclick=()=>Ru();function Bp(){let i=_s();[0,1].forEach(t=>{let e=i.find(n=>n.slot===t);Ce("seat"+t).classList.toggle("in",!!e),Ce("seat"+t).querySelector("b").textContent=e?"\uC900\uBE44\uB410\uC5B4\uC694":t?"\uB450 \uBC88\uC9F8 \uD578\uB4DC\uD3F0":"\uCCAB \uBC88\uC9F8 \uD578\uB4DC\uD3F0"}),Ce("bGo").textContent=i.length?"\uCD9C\uBC1C!":"\uD0A4\uBCF4\uB4DC\uB85C \uD574 \uBCF4\uAE30",le==="ride"&&i.some(t=>t.slot===1)&&!ie[1].on&&tw(ie[1])}function kp(i,t,e,n,s){i.p.set(t,e,n),Object.assign(i,{yaw:s,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:24,idle:0,wp:0,sub:0}),yl(i,0)}function tw(i){let t=ie[1-i.i];kp(i,t.p.x+Math.cos(t.yaw)*16,t.p.y+4,t.p.z-Math.sin(t.yaw)*16,t.yaw),i.on=!0,Ce("hud").classList.toggle("two",ie[0].on&&ie[1].on),Jo=0}function Ru(){vp(),le="title",uu(!1),ie[1].on=!1,ie[0].on=!0,kp(ie[0],20,62,330,0),ie[0].idle=99,Jo=0,Au("title"),X1({k:"st",phase:le,mode:Tu,kind:Eu})}function zp(){let i=_s();ie[0].on=!i.length||i.some(e=>e.slot===0),ie[1].on=i.some(e=>e.slot===1);let t=ie[0].on&&ie[1].on;ie.forEach(e=>kp(e,t?e.i?11:-11:0,48,300,0));for(let e of ii)e.said=-999;for(let e in Yo)delete Yo[e];_p();for(let e in _r)delete _r[e];le="count",H1=Zi(),Cp=9,Au("hud"),Ce("hud").classList.toggle("two",t),Ce("name").className="",Jo=0,uu(!0,0),X1({k:"st",phase:"ride",mode:Tu,kind:Eu})}var Yo={},xs=-9;function Y1(i){let t=kn[i.name],e=Yo[i.name]=(Yo[i.name]||0)+1;for(let n of ii)n.name===i.name&&(n.said=Ws);xs=6.5,i.name===Hp&&(Ii={P:i,t:4.6}),Ce("nameT").textContent=i.name,Ce("nameT").style.fontSize=i.name.length>8?"calc(var(--u)*2.6)":"",Ce("name").dataset.at=t.at,Ce("pic").replaceChildren(Tp(i.name)),Ce("name").className="on",ri(`${i.name}! ${t.say[(e-1)%t.say.length]}`,2)}var Ws=0,Ii=null,wu=-99,Hp="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4";function ew(i){for(let t of ie)t.on&&(t.quake=Math.max(t.quake||0,i));for(let t of _s())t.rtc.send({k:"buzz"})}function Zo(i,t){let e=1-ht(60,380,i.near),n=i.m.find(s=>!s.kid);if(!(le!=="ride"||e<.04||!n)){if(!t&&(Ws-wu<16||Ii||op())){n.roar=1.4,Ho("rex",.3*e,.9);return}mr(e*(He.on?.45:1)*(ie.every(s=>!s.on||s.sub)?.5:1))&&(wu=Ws,setTimeout(()=>{n.roar=3.6,l1(i,210);for(let s of ie)s.on&&(s.quake=Math.max(s.quake||0,1-ht(30,230,s.p.distanceTo(n.g.position))));if(i.near<170){for(let r of _s())r.rtc.send({k:"buzz"});let s=n.g.position;Pi(s.x,s.y+1,s.z,34,["#e8d9b4","#cdbb92"],16,5,6,null,{dust:1,a:.5,life:1.6})}},1050))}}function nw(i){if(le!=="ride"){Ii=null;return}if(Ii&&(Ii.t-=i)<0&&(!op()||Ii.t<-5)){let e=Ii.P;Ii=null,Zo(e,1)}let t=He.on;for(let e of ii){if(e.near>150)continue;if(e.cry-=i,e.cry<0){e.cry=8+Math.random()*12;let o=e.m.find(a=>a.g.visible&&!a.kid);o&&xs<2&&(e.name===Hp?Zo(e):(o.roar=Math.max(o.roar,1.1),gn.cry(e,o)))}if(t||xs>-2.5||Ws-e.said<75)continue;let n=e.who,s=vl(n),r=0;for(let o of e.m){if(!o.g.visible||o.ds>72+o.len*1.8)continue;let a=o.g.position;(a.x-n.p.x)*s.x+(a.y-n.p.y)*s.y+(a.z-n.p.z)*s.z>o.ds*.62&&a.y>-2.5!=n.sub>0&&(r=1)}if(r){Y1(e);break}}}var Z1=i=>1-ht(20,190,i.near);gn.king=i=>Zo(i);gn.dare=(i,t)=>le==="ride"&&!He.on&&(t||!Ii&&xs<3.5&&Yo[i.name]>0);gn.chase=(i,t,e)=>{e?ri(pu[i.tag=1-(i.tag??1)],3):Ws-wu>6&&Zo(i,1)};gn.safe=(i,t,e)=>{le==="ride"&&!He.on&&t.on&&ri(mu[i.tag??0],2)};gn.cry=(i,t,e)=>{if(i.name===Hp&&e&&!t.kid)return Zo(i,1);le==="ride"&&Ho(kn[i.name].cry,Z1(i)*(e?1:.55)*(He.on?.4:1),kn[i.name].pit*(t.kid?1.5:1))};gn.splash=(i,t,e)=>{if(Pi(i,.4,t,14,["#e8f6f7","#ffffff"],4,9,3),le==="ride"){let n=1e9;for(let s of ie)s.on&&(n=Math.min(n,Math.hypot(i-s.p.x,t-s.p.z)));n<130&&Yn.splash(.35*(1-n/130))}};gn.thud=(i,t,e=1)=>{if(!(i.near>190)){if(le==="ride"&&Yn.thud(Z1(i)*.7*e),e>1)for(let n of ie)n.prey===i&&(n.quake=Math.max(n.quake||0,.3*(1-ht(25,110,i.near))));Pi(t.g.position.x,t.g.position.y+4,t.g.position.z,8,["#e8d9b4"],3,3,3,null,{dust:1,a:.5})}};var Gp={};addEventListener("keydown",i=>{/^(Arrow|Space)/.test(i.code)&&le!=="title"&&le!=="lobby"&&i.preventDefault(),!i.repeat&&(Gp[i.code]=1,le==="ride"&&(i.code==="Space"&&(ie[0].want=1),i.code==="KeyF"&&(ie[1].want=1),i.code==="Enter"&&yl(ie[0],!ie[0].stop),i.code==="KeyE"&&yl(ie[1],!ie[1].stop)),i.code==="Escape"&&le!=="title"&&Ru())});addEventListener("keyup",i=>Gp[i.code]=0);var Cp=9,Jo=0,_l=0,_r={},iw=yr(0,0,0),vl=i=>iw.set(-Math.sin(i.yaw)*Math.cos(i.pitch),Math.sin(i.pitch),-Math.cos(i.yaw)*Math.cos(i.pitch)),J1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Vo=(i,t)=>{let e=ms(i,t);return e>-4?Math.max(0,e):e<-12?e:(e+4)*1.5};function sw(i){let t=Yd;if(i.idle<90&&!i.auto){let o=1e9;t.forEach((a,l)=>{let c=Math.hypot(a[0]-i.p.x,(a[1]-i.p.y)*2,a[2]-i.p.z);c<o&&(o=c,i.wp=l)}),i.wp=(i.wp+1)%t.length}i.auto=1;let e=t[i.wp];Math.hypot(e[0]-i.p.x,e[2]-i.p.z)<48&&(i.wp=(i.wp+1)%t.length,e=t[i.wp]);let n=e[0]-i.p.x,s=e[2]-i.p.z,r=Math.hypot(n,s);return[zn(-J1(Math.atan2(-n,-s)-i.yaw)*1.7,-1,1),zn((e[1]-i.p.y)/Math.max(40,r)*2.4,-1,1)]}function yl(i,t,e){if(t=t?1:0,!(le!=="ride"&&t)&&i.stop!==t){if(i.stop=t,i.idle=0,!e)for(let n of _s())n.slot===i.i&&(n.h=t,n.rtc.send({k:"hold",v:t}));t&&(Yn.puff(),i.ask=.7)}}function rw(i){if(He.on||Ii||xs>3)return;let t=vl(i).clone(),e=null,n=1e9;for(let s of ii)if(!(s.near>190))for(let r of s.m){if(!r.g.visible)continue;let o=r.g.position,a=o.distanceTo(i.p),l=((o.x-i.p.x)*t.x+(o.z-i.p.z)*t.z)/Math.max(1,Math.hypot(o.x-i.p.x,o.z-i.p.z)*Math.hypot(t.x,t.z));a<90+r.len*1.5&&l>.8&&o.y>-2.5!=i.sub>0&&a*(1.6-l)<n&&(n=a*(1.6-l),e=s)}e&&Y1(e)}function ow(i,t){let e=i.i?["KeyD","KeyA","KeyW","KeyS"]:["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"],n=b=>Gp[e[b]]?1:0,s=zn(i.input+n(0)-n(1),-1,1),r=zn(i.lift+n(2)-n(3),-1,1);Math.abs(s)+Math.abs(r)>.06&&le!=="title"?(i.idle=0,i.auto=0):i.idle+=t,(le==="title"||i.idle>15&&!i.stop)&&([s,r]=sw(i)),i.stop&&i.idle>180&&yl(i,0),i.ask>0&&(i.ask-=t)<=0&&i.stop&&rw(i),le==="count"&&(s=r=0);let o=i.p,a=-Math.sin(i.yaw),l=-Math.cos(i.yaw),c=0,h=1,u=0,f=(b,x)=>{let y=Math.cos(b),T=Math.sin(b),S=a*y-l*T,C=l*y+a*T;return ms(o.x+S*x,o.z+C*x)},d=f(0,26),p=f(0,52),_=Math.max(d-o.y+5,(p-o.y+5)*.6);if(_>0){let b=Math.max(f(-.6,30),f(-.95,24)),x=Math.max(f(.6,30),f(.95,24)),y=zn(_/14,0,1);Math.min(b,x)<o.y-3?c=(b<x?-1:1)*y*1.5:(u=y,c=(b<x?-1:1)*y*.7),h=1-y*.5}i.stop&&(c=u=0);let m=Math.hypot(o.x,o.z);if(m>1300){let b=J1(Math.atan2(o.x,o.z)-i.yaw);c+=zn(-b*1.4,-1,1)*Su(1300,1370,m)*1.6}let g=i.auto||le==="title"?1:0;i.steer=pi(i.steer,s,1-Math.exp(-t*(g?6:4))),i.climb=pi(i.climb,r,1-Math.exp(-t*4)),i.turn=pi(i.turn||0,i.steer*(g?.8:.52)+c,1-Math.exp(-t*5)),i.yaw-=i.turn*t;let v=i.climb*(g?i.climb>0?.62:.55:i.climb>0?.42:.38);u&&(v=Math.max(v,u*.8)),i.wood=pi(i.wood||0,dr(o.x+a*24,o.z+l*24),1-Math.exp(-t*2.2));let w=Math.max(Vo(o.x,o.z),Vo(o.x+a*22,o.z+l*22)-6)+8+i.wood;if(o.y<w&&i.wood>1&&(v=Math.max(v,zn((w-o.y)/14,0,.5))),o.y<w+14&&v<0&&(v*=zn((o.y-w)/14,0,1)),o.y>zs-30&&v>0&&(v*=zn((zs-o.y)/30,0,1)),i.stop){let b=o.y+i.climb*11*t;(i.climb>0&&b<zs-2||i.climb<0&&b>w)&&(o.y=b),v=zn(i.climb*.3,-.3,.3)-.04}i.pitch=pi(i.pitch,v,1-Math.exp(-t*2.6)),i.boost=Math.max(0,i.boost-t);let M=le==="count"?10:(27-Math.sin(i.pitch)*9+(i.boost>0?17:0))*h*(i.sub?.74:1)*(He.on?.72:1)*(le==="title"?.8:1);i.speed=pi(i.speed,i.stop?0:M,1-Math.exp(-t*(i.stop?3:1.8))),i.vel.copy(vl(i)).multiplyScalar(i.speed),o.addScaledVector(i.vel,t);for(let b=0;b<4;b++){let x=Vo(o.x,o.z)+6;if(o.y>=x)break;let y=(ms(o.x+4,o.z)-ms(o.x-4,o.z))/8,T=(ms(o.x,o.z+4)-ms(o.x,o.z-4))/8,S=Math.hypot(y,T);if(S>1.1&&x-o.y>1.5)o.x-=y/S*.8,o.z-=T/S*.8;else{o.y=pi(o.y,x,1-Math.exp(-t*9)),x-o.y>5&&(o.y=x-5);break}}for(let b of ks){let x=o.x-b.x,y=(o.y-b.y+b.r*.42)*1.5,T=o.z-b.z,S=Math.hypot(x,y,T),C=b.r*1.08;S<C&&o.addScaledVector(yr(x,y,T),(C-S)/S*Math.min(1,t*8))}{let b=o.y+4.15;Math.abs(b)<2.2&&Vo(o.x,o.z)<-9&&(o.y+=(Math.abs(i.pitch)>.06?Math.sign(i.pitch):i.sub?-1:1)*t*7)}o.y=zn(o.y,Do,zs);{let b=o.y<-4.15?1:0;b!==i.sub&&(i.sub=b,le!=="title"&&Yn.splash(.8),Pi(o.x+a*8,.5,o.z+l*8,60,["#e8f6f7","#ffffff","#bfeef2"],9,14,5,i.vel.clone().multiplyScalar(.6)),b&&le==="ride"&&i.idle<90&&!(Ws-(_r.sub??-999)<90)&&(He.on||ri(du[_r.sub===void 0?0:1],2),_r.sub=Ws,xs=Math.min(xs,-3)))}if(i.sub&&Math.random()<t*14&&Pi(o.x+a*6+(Math.random()-.5)*9,o.y-1+Math.random()*4,o.z+l*6+(Math.random()-.5)*9,1,["#d8fbff"],.7,2,2.2,null,{rise:1,a:.75,life:2.6}),i.want&&(i.want=0,i.idle=0,i.roar<.25&&le==="ride")){i.roar=1,i.boost=1.5,Yn.roar();let b=c1(o);b&&setTimeout(()=>{let x=b.m.find(y=>y.g.visible);x&&gn.cry(b,x,1)},750)}i.roar=Math.max(0,i.roar-t*1.3),i.quake=Math.max(0,(i.quake||0)-t*.4);let A=Xd(o);if(A>.12&&i.cloud<=.12&&le==="ride"&&Yn.puff(),i.cloud=A,A>.1&&Math.random()<t*26){let b=vl(i);Pi(o.x+b.x*30+(Math.random()-.5)*26,o.y+b.y*30+(Math.random()-.3)*16,o.z+b.z*30+(Math.random()-.5)*26,1,["#ffffff"],1,1,6,null,{dust:1,a:.8,life:1.5})}if(o.y<13&&o.y>-1&&ms(o.x,o.z)<0&&Math.random()<t*40&&Pi(o.x+(Math.random()-.5)*5,.4,o.z,3,["#e8f6f7","#ffffff"],3,6,1.6,i.vel.clone().multiplyScalar(.5)),le==="ride"){let b=fs(o.x,o.z),x=i.sub?"sub":o.y>262?"top":A>.3?"cloud":b.dr<45&&o.y<88?"can":b.vol>.5?"vol":b.snow>.5?"snow":b.lag>.6?"lag":"";i.zone=x,x&&x!=="sub"&&!_r[x]&&i.idle<90&&(_r[x]=1,He.on||ri(fu[x],2))}}function bu(i,t){if(dn.uTime.value=t%3600,xs-=i,Ws+=i,xs<=0&&Ce("name").className&&(Ce("name").className=""),le==="count"){let s=3-Math.floor((Zi()-H1)/900);s!==Cp&&(Cp=s,Ce("count").textContent=s>0?s:s===0?"\uCD9C\uBC1C!":"",Ce("count").classList.remove("pop"),Ce("count").offsetWidth,Ce("count").classList.add("pop"),s>=0&&(s?Yn.cue():(Yn.roar(),ie.forEach(r=>r.roar=1)))),s<0&&(le="ride",Ce("count").textContent="")}for(let s of ie)s.on&&ow(s,i);let e=ie.find(s=>s.on);if(le==="ride"){let s={can:2,vol:3,top:1,cloud:1,sub:4}[e.zone]??0;s!==U1&&(U1=s,uu(!0,s)),y1(e.sub?.02:.03+e.speed*.0022+e.cloud*.05)}if(b1(ie.every(s=>!s.on||s.sub)),a1(i,t,ie),nw(i),le==="ride"&&yp(i,t,ie),N1.forEach((s,r)=>{let o=(r/N1.length+t*.012)%1,a=1-Su(0,.22,o);s.position.set(Ge[0]+o*o*230+Math.sin(r*2.4)*16*o,Ip+12+o*260,Ge[1]+Math.cos(r*1.7)*14),s.scale.setScalar(52+o*190),s.material.color.setRGB(.3+a*1.5,.27+a*.4,.28+a*.08),s.material.opacity=Math.min(1,o*9)*(1-o)*.8}),e&&Math.random()<i*20)for(let[s,r]of au)Math.hypot(s-e.p.x,r-e.p.z)<320&&Pi(s+(Math.random()-.5)*16,1,r+(Math.random()-.5)*10,1,["#f2fafa"],5,5,7,null,{dust:1,a:.7,life:2});e&&Math.hypot(Ge[0]-e.p.x,Ge[1]-e.p.z)<480&&Math.random()<i*16&&Pi(Ge[0],Ip+6,Ge[1],3,["#ffb04a","#ff7a1f"],13,40,7,null,{glow:5,life:2.6}),jS(i),v1();let n=ie.filter(s=>s.on).map(s=>({x:s.p.x,y:s.p.y,z:s.p.z,fx:-Math.sin(s.yaw),fz:-Math.cos(s.yaw)}));for(let s of ie)s.on&&s.rear>0&&n.push({x:s.p.x,y:s.p.y,z:s.p.z,fx:Math.sin(s.yaw),fz:Math.cos(s.yaw)});{let s=Jo<=0;Jo=1,su(n,s),ru(n,s)}}var U1=0,Ip=150,ml={},aw=new Et(.93,.96,1),lw=new Et("#12469c");function cw(i){let t=fs(i.p.x,i.p.z),e=1-Su(190,270,i.p.y),n=[0,t.can*.55*e,t.lag*.6*e,t.vol*.6*e,t.flow*.5*e];n[0]=Math.max(0,1-n[1]-n[2]-n[3]-n[4]);for(let r in Go[0])if(typeof Go[0][r]=="number")ml[r]=Go.reduce((o,a,l)=>o+a[r]*n[l],0);else{let o=ml[r]||=new Et;o.setRGB(0,0,0),Go.forEach((a,l)=>{o.r+=a[r].r*n[l],o.g+=a[r].g*n[l],o.b+=a[r].b*n[l]})}let s=Su(200,380,i.p.y);return ml.top.lerp(lw,s*.5),ml.cov=pi(.3,.12,s),ml}var F1={...Go[2],top:new Et(.16,.82,.92),hor:new Et(.033,.431,.544),sun:new Et(1,1.05,.9),si:2.6,gnd:new Et(.34,.5,.42),env:.9,cov:0,fogC:new Et(.035,.46,.58)},Wo=new Ue;{let i=new ci(1,1).translate(0,-.5,0),t=new Fe({transparent:!0,depthWrite:!1,blending:lr,side:ze,fog:!1,uniforms:{uTime:dn.uTime},vertexShader:"varying vec2 u;varying float s,d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);s=modelMatrix[3].x*.13+modelMatrix[3].z*.17;w.x-=position.y*-16.;vec4 m=viewMatrix*w;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying float s,d;uniform float uTime;void main(){float a=pow(max(0.,1.-abs(u.x*2.-1.)),1.7)*pow(clamp(u.y,0.,1.),1.3)*(.55+.45*sin(uTime*.7+s*9.))*smoothstep(3.,22.,d)*exp(-d*.011);if(!(a>0.))discard;gl_FragColor=vec4(vec3(.6,1.,.9)*a*.2,1.);}"});for(let e=0;e<26;e++){let n=new he(i,t);n.frustumCulled=!1,n.renderOrder=6,Wo.add(n)}Wo.visible=!1,en.add(Wo)}function hw(i){let e=Math.round(i.position.x/34),n=Math.round(i.position.z/34),s=0;for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++){let a=Wo.children[s++],l=e+r,c=n+o,h=Math.sin(l*127.1+c*311.7)*43758.5,u=h-Math.floor(h);a.position.set(l*34+u*26,-.2,c*34+u*7%1*26),a.scale.set(5+u*9,48,1),a.rotation.y=Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z)}Wo.updateMatrixWorld(!0)}var $1=0;function Ml(i,t){$1=t;let e=ie.filter(n=>n.on).length>1;Dp.uniforms.two.value=e?1:0,Lp.strength=.26,Xo.render(i),wp(ie,le==="ride"&&!He.on,i)}var O1=new Xe(0,0,0,"YXZ"),Yi=yr(0,0,0),Ci=new Dn(46,1.6,.5,1500);function uw(i,t,e,n,s,r){let o=i.prey,a=o&&o.m[0],l=vl(i),c=a&&a.g.position,h=o&&o.hunt&&o.hunt.t>1.6&&(c.x-i.p.x)*l.x+(c.z-i.p.z)*l.z<8&&!i.sub&&i.cloud<.3;i.rear=h?1:0;let u=Ce("rear"+i.i);if(u.className=h?"rear on":"rear",!h)return;let f=u.getBoundingClientRect(),d=s/innerWidth,p=f.width*.035,_=(f.left+p)*d,m=(f.width-2*p)*d,g=(f.height-2*p)*d,v=r-(f.bottom-p)*d;n.scissorTest=!0,n.viewport.set(_,v,m,g),n.scissor.copy(n.viewport),i.rig.visible=!1;let w=yr(c.x,c.y+a.len*.3,c.z),M=w.distanceTo(i.p),A=yr(i.p.x-w.x,0,i.p.z-w.z).normalize();Ci.position.copy(w).addScaledVector(A,Math.min(M,19+Math.max(0,M-24)*.1)),Ci.position.y=Math.max(ms(Ci.position.x,Ci.position.z)+5,w.y+1.5),Ci.aspect=m/g,Ci.fov=34,Ci.lookAt(w),Ci.updateProjectionMatrix(),Ci.updateMatrixWorld(),$o.position.copy(Ci.position),Rn.shadowMap.needsUpdate=!1,Rn.setRenderTarget(n),Rn.render(en,Ci),i.rig.visible=!0}function fw(i){let t=$1,e=ie.filter(o=>o.on),n=i.width,s=i.height,r=e.length>1;for(let o of ie){if(o.rig.visible=o.on,!o.on)continue;let a=Math.sin(t*3.2)*.22;o.rig.position.copy(o.p),o.rig.position.y+=a,o.rig.quaternion.setFromEuler(O1.set(o.pitch,o.yaw,-o.steer*.5-(o.turn||0)*.1)),o.mount.userData.anim(t,o.steer,o.roar,0),o.rig.updateMatrixWorld(!0)}e.forEach((o,a)=>{let l=o.cam,c=o.p.y<-4.15,h=c?F1:cw(o),u=o.cloud*o.cloud*(3-2*o.cloud);V1(h,0),gl.uniforms.white.value=u*.93,dn.uSkyT.value.copy(h.top),dn.uSkyH.value.copy(h.hor),dn.uSunC.value.copy(h.sun),Vd(c),Mp(o),Wo.visible=c,c&&(gl.uniforms.white.value=0),vu.color.copy(h.hor),vu.groundColor.copy(h.gnd),vu.intensity=c?2.5:1.15,Kn.color.copy(h.sun),Kn.intensity=h.si,en.environment=$S[0],en.environmentIntensity=h.env,en.fog.color.copy(h.hor).lerp(h.top,.12).lerp(aw,u),en.fog.near=pi(500,2,u),en.fog.far=pi(2700,75,Math.pow(u,.35)),c&&(en.fog.color.copy(F1.fogC),en.fog.near=-1,en.fog.far=1),l.aspect=(r?n/2:n)/s,l.fov=l.aspect<1.1?80:68+(o.boost>0?5:0),l.updateProjectionMatrix(),l.position.set(0,4.15,.45).applyQuaternion(o.rig.quaternion).add(o.rig.position),l.quaternion.setFromEuler(O1.set(o.pitch*.92-.15+o.roar*.03+(o.quake||0)*.009*Math.sin(t*47+o.i),o.yaw-o.steer*.05,-o.steer*.3+(o.quake||0)*.007*Math.sin(t*39))),l.updateMatrixWorld(),c&&hw(l),$o.position.copy(l.position),dn.uSunV.value.copy(G1).transformDirection(l.matrixWorldInverse);let f=Vo(o.p.x,o.p.z),d=Math.round(zn(48+(o.p.y-f)*1.05,55,240)/16)*16,p=d*2/2048*8,_=Kn.shadow.camera;Yi.set(o.p.x-Math.sin(o.yaw)*d*.72,0,o.p.z-Math.cos(o.yaw)*d*.72),Yi.y=pi(Vo(Yi.x,Yi.z),o.p.y,.25),Yi.set(Math.round(Yi.x/p)*p,Math.round(Yi.y/p)*p,Math.round(Yi.z/p)*p),_.left=_.bottom=-d,_.right=_.top=d,_.updateProjectionMatrix(),Kn.shadow.normalBias=d*.0016,Kn.target.position.copy(Yi),Kn.position.copy(Yi).addScaledVector(YS,520),Kn.target.updateMatrixWorld(),(r||_l%6===0)&&Wd(l.position),Rn.shadowMap.needsUpdate=!0,i.scissorTest=r,i.viewport.set(r?a*n/2:0,0,r?n/2:n,s),i.scissor.copy(i.viewport),Rn.setRenderTarget(i),Rn.autoClear=!0,Rn.render(en,l),uw(o,a,r,i,n,s)}),i.scissorTest=!1,i.viewport.set(0,0,n,s)}var B1=0,k1=1/60,we={n:0,sum:0,prev:0,from:xn,miss:0,done:0},z1=()=>Math.max(.5,Math.sqrt(82e4/(innerWidth*innerHeight)));try{let i=+localStorage.dinoRatio;i>.4&&i<xn&&(xn=i,Mr())}catch{}function dw(i){if(i>.12){we.n=we.sum=0;return}if(we.n++,we.sum+=i,we.n<100)return;let t=we.sum/we.n;if(we.n=we.sum=0,we.done){t>we.ok*1.25&&++we.bad>2?(we.done=0,we.prev=0,we.miss=0):t<=we.ok*1.25&&(we.bad=0);return}let e=()=>{we.done=1,we.ok=Math.max(t,.0167),we.bad=0;try{localStorage.dinoRatio=xn}catch{}};if(t<.0176){we.good=(we.good||0)+1,we.good>3&&e();return}if(we.good=0,we.prev||(we.from=xn),we.prev&&t>we.prev*.97){if(++we.miss>=2){xn=we.from,Mr(),e();return}}else we.miss=0;if(we.prev=t,xn<=z1()){e();return}xn=Math.max(z1(),xn*.88),Mr()}function K1(i){requestAnimationFrame(K1);let t=(i-B1)/1e3;if(B1=i,gs.has("hold"))return;let e=k1=t>.2?Math.min(.05,t):zn(pi(k1,zn(t,.004,.05),.18),.004,.05);bu(e,i/1e3),(!gs.has("skip")||_l%90===0)&&Ml(e,i/1e3),_l++,!document.hidden&&Pp&&dw(t)}function pw(){let i=[],t=ie[0],e=s=>{let r=xn;xn=.3,Mr();try{s()}finally{xn=r,Mr()}},n=(s,r,o,a=0,l=0)=>{t.p.set(s,r,o),t.yaw=a,t.pitch=l,t.sub=r<-4.15?1:0,t.cloud=0;let c=[{x:s,y:r,z:o,fx:-Math.sin(a),fz:-Math.cos(a)}];su(c,!0),ru(c,!0),Ml(.016,10)};for(let s of[0,1])for(let r=0;r<To.length;r+=5)i.push(()=>e(()=>{let o=To.slice(r,r+5).map(a=>hu.find(l=>l.name===a)).filter(Boolean);t.p.set(0,60,300),o.forEach((a,l)=>{a.g.position.set(l*9-18,50,270),a.g.visible=!0,a.g.userData.lod&&a.g.userData.lod(!!s)}),Ml(.016,10),o.forEach(a=>{a.g.visible=!1,a.g.userData.lod&&a.g.userData.lod(!1)})}));for(let[s,r,o,a]of[[0,48,300,0],[60,30,230,2],[-600,-14,460,.4],[0,-14,1190,1.4],[0,300,300,0],[Ge[0],160,Ge[1]+300,0],[-300,60,-300,1],[600,70,500,4]])i.push(()=>e(()=>n(s,r,o,a)));i.push(()=>e(()=>{Pi(0,50,280,9,["#fff"],1,1,1,null,{dust:1}),xu(t),n(0,48,300),xu(null),t.sub=0}));for(let s=0;s<To.length;s+=4)i.push(()=>To.slice(s,s+4).forEach(r=>kn[r]&&Tp(r)));return i}var j1=async()=>{try{await navigator.wakeLock.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&j1());j1();(gs.has("debug")||gs.has("hold"))&&(window.G={get ready(){return Pp},riders:ie,phones:Vs,dinos:hu,packs:ii,met:Yo,H:bp,enter:Op,kingRoar:Zo,get kingT(){return wu},get bow(){return Ii},get phase(){return le},set phase(i){le=i},get frames(){return _l},get ratio(){return xn},code:qo,start:zp,title:Ru,live:_s,connect:W1,W:Uo,step(i,t=.033,e=!0){for(let n=0;n<i;n++)G.T=(G.T||10)+t,bu(t,G.T);e&&(Jo=0,bu(0,G.T),Ml(t,G.T))},stepReal(i){G.T=(G.T||10)+i,bu(i,G.T)},drawReal(i){Ml(i,G.T),_l++},show:Au,tagTick:i=>wp(ie,!0,i),info:()=>Rn.info.render});document.fonts&&document.fonts.load("40px Jua","\uAC00").catch(()=>{});(async()=>{Ug();let i=[...Array.from({length:ll},(t,e)=>()=>Od(e)),...Array.from({length:iu},(t,e)=>()=>Bd(e)),...Ud,()=>r1(),()=>zd(),()=>Hd(),()=>en.add(Po,Gd()),()=>en.add(qd()),()=>{Ip=ms(...Ge)},...To.map(t=>()=>Fg(t)),()=>o1(en),()=>xp(en,Pi,ew,t=>{let e=_s().find(n=>n.slot===t);e&&e.rtc.send({k:"buzz"})}),...ie.map(t=>()=>{t.mount=Bg("fly",qS[t.i]),t.rig.add(t.mount),en.add(t.rig)}),...pw()];for(let t=0;t<i.length;t++){let e=performance.now();await i[t](),gs.has("prof")&&(window.PROF||=[]).push([String(i[t]).slice(6,30),Math.round(performance.now()-e)]),Ce("load").firstElementChild.style.transform=`scaleX(${(t+1)/i.length})`,t%3===0&&await new Promise(n=>setTimeout(n))}Ru(),Ce("load").remove(),Pp=!0,requestAnimationFrame(K1)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
