(()=>{var C1=Object.defineProperty;var wp=(i,t)=>{for(var e in t)C1(i,e,{get:t[e],enumerable:!0})};var dm=0,ef=1,pm=2;var or=1,mm=2,io=3,Is=0,Mn=1,Be=2,es=0,so=1,ar=2,nf=3,sf=4,gm=5;var lr=100,xm=101,_m=102,vm=103,ym=104,Mm=200,bm=201,Sm=202,wm=203,rf=204,of=205,Tm=206,Em=207,Am=208,Rm=209,Cm=210,Im=211,Pm=212,Lm=213,Dm=214,Jl=0,$l=1,Kl=2,kr=3,jl=4,Ql=5,tc=6,ec=7,af=0,Nm=1,Um=2,li=0,lf=1,cf=2,hf=3,uf=4,ff=5,df=6,pf=7,Vu="attached",Fm="detached",mf=300,ns=301,Ps=302,Ua=303,Fa=304,zr=1e3,Di=1001,nc=1002,He=1003,Pc=1004;var gf=1005;var sn=1006,Om=1007;var ki=1008;var Xn=1009,xf=1010,_f=1011,ro=1012,Lc=1013,bi=1014,Ln=1015,hn=1016,Dc=1017,Nc=1018,cr=1020,vf=35902,yf=35899,Mf=1021,bf=1022,ci=1023,Ui=1026,zi=1027,oo=1028,Uc=1029,Ls=1030,Fc=1031;var Oc=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Bc=35840,kc=35841,zc=35842,Hc=35843,Gc=36196,Vc=37492,Wc=37496,Xc=37488,qc=37489,Ha=37490,Yc=37491,Zc=37808,Jc=37809,$c=37810,Kc=37811,jc=37812,Qc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,Ga=36285,dh=36286;var oa=2300,ic=2301,Yl=2302,Wu=2303,Xu=2400,qu=2401,Yu=2402;var Bm=3200;var ph=0,km=1,is="",yn="srgb",aa="srgb-linear",la="linear",Ee="srgb";var Zl=7680;var zm=519,Hm=512,Gm=513,Vm=514,Sf=515,Wm=516,Xm=517,wf=518,Tf=519,Ef=35044;var Af="300 es",ri=2e3,Hr=2001;function I1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var P1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(P1.Float16Array=Float16Array);function L1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){let i=ca("canvas");return i.style.display="block",i}var Tp={},Gr=null;function ha(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Ym(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=Ym(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Ym(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ni(...i){let t=i.join(" ");t in Tp||(Tp[t]=!0,Wt(...i))}function Zm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jm={[Jl]:Jl,[Kl]:tc,[jl]:jl,[kr]:Ql,[$l]:$l,[tc]:Kl,[ec]:ec,[Ql]:kr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,sc=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function D1(i,t){return(i%t+t)%t}function pu(i,t,e){return(1-e)*i+e*t}function mh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $m(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Km(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Df=class Df{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;var nt=Df,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+_*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nf=class Nf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nf.prototype.isVector3=!0;var U=Nf,mu=new U,Ep=new Ze,Uf=class Uf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],S=s[4],b=s[7],T=s[2],w=s[5],g=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*S+l*w,r[6]=o*x+a*b+l*g,r[1]=c*_+h*y+u*T,r[4]=c*m+h*S+u*w,r[7]=c*x+h*b+u*g,r[2]=f*_+d*y+p*T,r[5]=f*m+d*S+p*w,r[8]=f*x+d*b+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;var jt=Uf,gu=new jt,Ap=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rp=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N1(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Ap,fromXYZ:Rp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Ap,fromXYZ:Rp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var me=N1();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=ca("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U1=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var F1=0,_u=new U,kn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=sn,o=ki,a=ci,l=Xn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=ss(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=mf;kn.DEFAULT_ANISOTROPY=1;var Ff=class Ff{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(d+1)/2,T=(x+1)/2,w=(h+f)/4,g=(u+_)/4,v=(p+m)/4;return S>b&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=g/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;var ve=Ff,oc=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends oc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ic=class Ic{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O1,t,B1)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),_s.crossVectors(n,Jn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),_s.crossVectors(n,Jn)),_s.normalize(),ml.crossVectors(Jn,_s),s[0]=_s.x,s[4]=ml.x,s[8]=Jn.x,s[1]=_s.y,s[5]=ml.y,s[9]=Jn.y,s[2]=_s.z,s[6]=ml.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],S=n[7],b=n[11],T=n[15],w=s[0],g=s[4],v=s[8],A=s[12],M=s[1],C=s[5],D=s[9],L=s[13],F=s[2],H=s[6],V=s[10],P=s[14],z=s[3],O=s[7],q=s[11],it=s[15];return r[0]=o*w+a*M+l*F+c*z,r[4]=o*g+a*C+l*H+c*O,r[8]=o*v+a*D+l*V+c*q,r[12]=o*A+a*L+l*P+c*it,r[1]=h*w+u*M+f*F+d*z,r[5]=h*g+u*C+f*H+d*O,r[9]=h*v+u*D+f*V+d*q,r[13]=h*A+u*L+f*P+d*it,r[2]=p*w+_*M+m*F+x*z,r[6]=p*g+_*C+m*H+x*O,r[10]=p*v+_*D+m*V+x*q,r[14]=p*A+_*L+m*P+x*it,r[3]=y*w+S*M+b*F+T*z,r[7]=y*g+S*C+b*H+T*O,r[11]=y*v+S*D+b*V+T*q,r[15]=y*A+S*L+b*P+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=l*d-c*f,S=a*d-c*u,b=a*f-l*u,T=o*d-c*h,w=o*f-l*h,g=o*u-a*h;return e*(_*y-m*S+x*b)-n*(p*y-m*T+x*w)+s*(p*S-_*T+x*g)-r*(p*b-_*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*a-n*o,S=e*l-s*o,b=e*c-r*o,T=n*l-s*a,w=n*c-r*a,g=s*c-r*l,v=h*_-u*p,A=h*m-f*p,M=h*x-d*p,C=u*m-f*_,D=u*x-d*_,L=f*x-d*m,F=y*L-S*D+b*C+T*M-w*A+g*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(a*L-l*D+c*C)*H,t[1]=(s*D-n*L-r*C)*H,t[2]=(_*g-m*w+x*T)*H,t[3]=(f*w-u*g-d*T)*H,t[4]=(l*M-o*L-c*A)*H,t[5]=(e*L-s*M+r*A)*H,t[6]=(m*b-p*g-x*S)*H,t[7]=(h*g-f*b+d*S)*H,t[8]=(o*D-a*M+c*v)*H,t[9]=(n*M-e*D-r*v)*H,t[10]=(p*w-_*b+x*y)*H,t[11]=(u*b-h*w-d*y)*H,t[12]=(a*A-o*C-l*v)*H,t[13]=(e*C-n*A+s*v)*H,t[14]=(_*S-p*T-m*y)*H,t[15]=(h*T-u*S+f*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,_=o*h,m=o*u,x=a*u,y=l*c,S=l*h,b=l*u,T=n.x,w=n.y,g=n.z;return s[0]=(1-(_+x))*T,s[1]=(d+b)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+x))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+S)*g,s[9]=(m-y)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ri)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ic.prototype.isMatrix4=!0;var Kt=Ic,Mr=new U,mi=new Kt,O1=new U(0,0,0),B1=new U(1,1,1),_s=new U,ml=new U,Jn=new U,Cp=new Kt,Ip=new Ze,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ip.setFromEuler(this),this.setFromQuaternion(Ip,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k1=0,Pp=new U,br=new Ze,Yi=new Kt,gl=new U,qo=new U,z1=new U,H1=new Ze,Lp=new U(1,0,0),Dp=new U(0,1,0),Np=new U(0,0,1),Up={type:"added"},G1={type:"removed"},Sr={type:"childadded",child:null},vu={type:"childremoved",child:null},yu=!0,Mu=!0,In=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new qe,n=new Ze,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=yu,this.matrixWorldAutoUpdate=Mu,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Lp,t)}rotateY(t){return this.rotateOnAxis(Dp,t)}rotateZ(t){return this.rotateOnAxis(Np,t)}translateOnAxis(t,e){return Pp.copy(t).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lp,t)}translateY(t){return this.translateOnAxis(Dp,t)}translateZ(t){return this.translateOnAxis(Np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gl.copy(t):gl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(qo,gl,this.up):Yi.lookAt(gl,qo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Yi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Up),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G1),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Up),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,t,z1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,H1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mu=t}};In.DEFAULT_UP=new U(0,1,0);var Le=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function bu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=D1(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=jm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return me.workingToColorSpace(Rn.copy(this),t),Math.round(he(Rn.r*255,0,255))*65536+Math.round(he(Rn.g*255,0,255))*256+Math.round(he(Rn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=yn){me.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(qs),gi.s===0&&(gi.h=qs.h),qs.s===0&&(qs.h=gi.h);let n=pu(gi.h,qs.h,e),s=pu(gi.s,qs.s,e),r=pu(gi.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Et;Et.NAMES=jm;var da=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xr=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new U,Zi=new U,Su=new U,Ji=new U,wr=new U,Tr=new U,Fp=new U,wu=new U,Tu=new U,Eu=new U,Au=new ve,Ru=new ve,Cu=new ve,qr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Zi.subVectors(n,e),Su.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Zi),l=xi.dot(Su),c=Zi.dot(Zi),h=Zi.dot(Su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,n),Cu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Au,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Cu,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Zi.subVectors(t,e),xi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),xi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Tr.subVectors(r,n),wu.subVectors(t,n);let l=wr.dot(wu),c=Tr.dot(wu);if(l<=0&&c<=0)return e.copy(n);Tu.subVectors(t,s);let h=wr.dot(Tu),u=Tr.dot(Tu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(wr,o);Eu.subVectors(t,r);let d=wr.dot(Eu),p=Tr.dot(Eu);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Tr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Fp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Fp,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(n).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xl.copy(n.boundingBox)),xl.applyMatrix4(t.matrixWorld),this.union(xl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yo),_l.subVectors(this.max,Yo),Er.subVectors(t.a,Yo),Ar.subVectors(t.b,Yo),Rr.subVectors(t.c,Yo),!Iu(W1,Er,Ar,Rr,_l)))return!1;vs.subVectors(Ar,Er),ys.subVectors(Rr,Ar),Ys.subVectors(Er,Rr);let e=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-Ys.z,Ys.y,vs.z,0,-vs.x,ys.z,0,-ys.x,Ys.z,0,-Ys.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-Ys.y,Ys.x,0];return Iu(e,Er,Ar,Rr,_l)?(vl.crossVectors(vs,ys),e=[vl.x,vl.y,vl.z],Iu(e,Er,Ar,Rr,_l)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new U,new U,new U,new U,new U,new U,new U,new U],_i=new U,xl=new Kn,Er=new U,Ar=new U,Rr=new U,vs=new U,ys=new U,Ys=new U,Yo=new U,_l=new U,vl=new U,Zs=new U,W1=[1,0,0,0,1,0,0,0,1];function Iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new U,yl=new nt,X1=0,De=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ef,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Km(t,this.array)}};var bs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},q1=new Kn,Zo=new U,Pu=new U,Oi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):q1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Pu)),this.expandByPoint(Zo.copy(t.center).sub(Pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y1=0,si=new Kt,Lu=new In,Cr=new U,$n=new Kn,Jo=new Kn,Pi=new U,Ml=new U,bl=new U,we=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I1(t)?Yr:bs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,$n.min),bl.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ml.addVectors($n.min,Jo.min),bl.addVectors($n.max,Jo.max),$n.expandByPoint(Ml),$n.expandByPoint(bl)):($n.expandByPoint(Jo.min),$n.expandByPoint(Jo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pi.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(t,c),Pi.add(Cr)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let h=new U,u=new U,f=new U,d=new nt,p=new nt,_=new nt,m=new U,x=new U;function y(A,M,C){c[A]=c[M]=c[C]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(D),a[A].add(m),a[M].add(m),a[C].add(m),l[A].add(x),l[M].add(x),l[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,M=S.length;A<M;++A){let C=S[A],D=C.start,L=C.count;for(let F=D,H=Math.min(t.count,D+L);F<H;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new U,T=new U,w=new U,g=new U;function v(A){w.fromBufferAttribute(s,A),g.copy(w);let M=a[A];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),T.crossVectors(g,M);let D=T.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,D)}for(let A=0,M=n.count;A<M;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new De(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ef,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Op(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new U,Zr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$m(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Km(t,this.data.array)}},Du=new U,Z1=new U,J1=new jt,vi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Du.subVectors(n,e).cross(Z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||J1.getNormalMatrix(t),s=this.coplanarPoint(Du).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$1=0,Qi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=so,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=of,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zl,this.stencilZFail=Zl,this.stencilZPass=Zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ir,$o=new U,Pr=new U,Lr=new U,Dr=new nt,Ko=new nt,Qm=new Kt,Sl=new U,jo=new U,wl=new U,Bp=new nt,Nu=new nt,kp=new nt,js=class extends In{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",Ir===void 0){Ir=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pa(e,5);Ir.setIndex([0,1,2,0,2,3]),Ir.setAttribute("position",new Zr(n,3,0,!1)),Ir.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=Ir,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),Qm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Lr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Tl(Sl.set(-.5,-.5,0),Lr,o,Pr,s,r),Tl(jo.set(.5,-.5,0),Lr,o,Pr,s,r),Tl(wl.set(.5,.5,0),Lr,o,Pr,s,r),Bp.set(0,0),Nu.set(1,0),kp.set(1,1);let a=t.ray.intersectTriangle(Sl,jo,wl,!1,$o);if(a===null&&(Tl(jo.set(-.5,.5,0),Lr,o,Pr,s,r),Nu.set(0,1),a=t.ray.intersectTriangle(Sl,wl,jo,!1,$o),a===null))return;let l=t.ray.origin.distanceTo($o);l<t.near||l>t.far||e.push({distance:l,point:$o.clone(),uv:qr.getInterpolation($o,Sl,jo,wl,Bp,Nu,kp,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Tl(i,t,e,n,s,r){Dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ko.x=r*Dr.x-s*Dr.y,Ko.y=s*Dr.x+r*Dr.y):Ko.copy(Dr),i.copy(t),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(Qm)}var Ki=new U,Uu=new U,El=new U,Al=new U,ma=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uu.copy(t).add(e).multiplyScalar(.5),El.copy(e).sub(t).normalize(),Al.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(El),a=Al.dot(this.direction),l=-Al.dot(El),c=Al.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uu).addScaledVector(El,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,b=Math.abs(l),T=Math.abs(c),w=Math.abs(h),g,v,A,M,C,D,L,F,H,V,P,z;if(b>=T&&b>=w?(A=l,D=u,H=p,z=x,l>=0?(g=c,v=h,M=f,C=d,L=_,F=m,V=y,P=S):(g=h,v=c,M=d,C=f,L=m,F=_,V=S,P=y)):T>=w?(A=c,D=f,H=_,z=y,c>=0?(g=h,v=l,M=d,C=u,L=m,F=p,V=S,P=x):(g=l,v=h,M=u,C=d,L=p,F=m,V=x,P=S)):(A=h,D=d,H=m,z=S,h>=0?(g=l,v=c,M=u,C=f,L=p,F=_,V=x,P=y):(g=c,v=l,M=f,C=u,L=_,F=p,V=y,P=x)),A===0)return null;let O=g/A,q=v/A,it=1/A,lt=M-O*D,Tt=C-q*D,J=L-O*H,at=F-q*H,At=V-O*z,Ut=P-q*z,gt=At*at-Ut*J,Ft=lt*Ut-Tt*At,xe=J*Tt-at*lt;if(s){if(gt<0||Ft<0||xe<0)return null}else if((gt<0||Ft<0||xe<0)&&(gt>0||Ft>0||xe>0))return null;let Gt=gt+Ft+xe;if(Gt===0)return null;let Qt=it*(gt*D+Ft*H+xe*z);return(Gt>0?Qt<0:Qt>0)?null:this.at(Qt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zp=new Kt,Js=new ma,Rl=new Oi,Hp=new U,Cl=new U,Il=new U,Pl=new U,Gp=new U,Vp=new U,Wp=new U,Ll=new nt,Dl=new nt,Nl=new nt,Fu=new ve,Ul=new ve,Xp=new U,Fl=new U,re=class extends In{constructor(t=new we,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ul.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Fu.fromBufferAttribute(o[c],e),a?Ul.addScaledVector(Fu,u):Ul.addScaledVector(Fu.sub(n),u))}n.add(Ul)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Rl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Rl,Hp)===null||Js.origin.distanceToSquared(Hp)>(t.far-t.near)**2))&&(zp.copy(r).invert(),Js.copy(t.ray).applyMatrix4(zp),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,T=S;b<T;b+=3){let w=a.getX(b),g=a.getX(b+1),v=a.getX(b+2);s=Ol(this,x,t,n,c,h,u,w,g,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Ol(this,o,t,n,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,T=S;b<T;b+=3){let w=b,g=b+1,v=b+2;s=Ol(this,x,t,n,c,h,u,w,g,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=m,S=m+1,b=m+2;s=Ol(this,o,t,n,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function K1(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Is,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fl);return c<e.near||c>e.far?null:{distance:c,point:Fl.clone(),object:i}}function Ol(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Cl),i.getVertexAttribute("position",l,Il),i.getVertexAttribute("position",c,Pl);let h=K1(i,t,e,n,Cl,Il,Pl,Xp);if(h){let u=new U;qr.getBarycoord(Xp,Cl,Il,Pl,u),s&&(i.getVertexAttribute("uv",a,Ll),i.getVertexAttribute("uv",l,Dl),i.getVertexAttribute("uv",c,Nl),h.uv=new nt().addScaledVector(Ll,u.x).addScaledVector(Dl,u.y).addScaledVector(Nl,u.z)),r&&(i.getVertexAttribute("uv1",a,Ll),i.getVertexAttribute("uv1",l,Dl),i.getVertexAttribute("uv1",c,Nl),h.uv1=new nt().addScaledVector(Ll,u.x).addScaledVector(Dl,u.y).addScaledVector(Nl,u.z)),o&&(i.getVertexAttribute("normal",a,Gp),i.getVertexAttribute("normal",l,Vp),i.getVertexAttribute("normal",c,Wp),h.normal=new U().addScaledVector(Gp,u.x).addScaledVector(Vp,u.y).addScaledVector(Wp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};qr.getNormal(Cl,Il,Pl,f.normal),h.face=f,h.barycoord=u}return h}var Qo=new ve,qp=new ve,Yp=new ve,Zp=new ve,ta=new ve,Bl=new U,Ou=new Oi,Jp=new Kt,Bu=new ma,Qs=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bl),this.boundingBox.expandByPoint(Bl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bl),this.boundingSphere.expandByPoint(Bl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(s),t.ray.intersectsSphere(Ou)!==!1&&(Jp.copy(s).invert(),Bu.copy(t.ray).applyMatrix4(Jp),!(this.boundingBox!==null&&Bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ta.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ta),n.x=ta.x,n.y=ta.y,n.z=ta.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;qp.fromBufferAttribute(s.attributes.skinIndex,t),Yp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Qo.copy(e),e.set(0,0,0,0)):(Qo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Qo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Yp.getComponent(r);if(o!==0){let a=qp.getComponent(r);Zp.copy(Qo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Zp,o)}}return e.isVector4&&(e.w=Qo.w),e.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mi=class extends kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=new Kt,j1=new Kt,ga=class i{constructor(t=[],e=[]){this.uuid=ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:j1;$p.multiplyMatrices(a,e[r]),$p.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mi(e,t,t,ci,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Wt("Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Wn=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Kt,Kp=new Kt,kl=[],jp=new Kn,Q1=new Kt,ea=new re,na=new Oi,Ss=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),jp.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(jp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),na.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Kp.multiplyMatrices(n,Nr),ea.matrixWorld=Kp,ea.raycast(t,kl);for(let o=0,a=kl.length;o<a;o++){let l=kl[o];l.instanceId=r,l.object=this,e.push(l)}kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,oo,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Oi,tx=new nt(.5,.5),zl=new U,ws=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],S=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,x-p,T-y).normalize(),s[1].setComponents(c+o,d+h,x+p,T+y).normalize(),s[2].setComponents(c+a,d+u,x+_,T+S).normalize(),s[3].setComponents(c-a,d-u,x-_,T-S).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,x-m,T-b).normalize();else if(s[4].setComponents(c-l,d-f,x-m,T-b).normalize(),e===ri)s[5].setComponents(c+l,d+f,x+m,T+b).normalize();else if(e===Hr)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=tx.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qp=new Kt,lc=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(Qp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xa=class extends kn{constructor(t=[],e=ns,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends kn{constructor(t,e,n=bi,s,r,o,a=He,l=He,c,h=Ui,u=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},va=class extends ts{constructor(t,e=bi,n=ns,s,r,o=He,a=He,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(_,m,x,y,S,b,T,w,g,v,A){let M=b/g,C=T/v,D=b/2,L=T/2,F=w/2,H=g+1,V=v+1,P=0,z=0,O=new U;for(let q=0;q<V;q++){let it=q*C-L;for(let lt=0;lt<H;lt++){let Tt=lt*M-D;O[_]=Tt*y,O[m]=it*S,O[x]=F,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[x]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(lt/g),u.push(1-q/v),P+=1}}for(let q=0;q<v;q++)for(let it=0;it<g;it++){let lt=f+it+H*q,Tt=f+it+H*(q+1),J=f+(it+1)+H*(q+1),at=f+(it+1)+H*q;l.push(lt,Tt,at),l.push(Tt,J,at),z+=6}a.addGroup(d,z,A),d+=z,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ts=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){let b=new U,T=new U,w=0,g=(e-t)/n;for(let v=0;v<=r;v++){let A=[],M=v/r,C=M*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,F=L*l+a,H=Math.sin(F),V=Math.cos(F);T.x=C*H,T.y=-M*n+m,T.z=C*V,u.push(T.x,T.y,T.z),b.set(H,g,V).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-M),A.push(p++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let M=_[A][v],C=_[A+1][v],D=_[A+1][v+1],L=_[A][v+1];(t>0||A!==0)&&(h.push(M,C,L),w+=3),(e>0||A!==r-1)&&(h.push(C,D,L),w+=3)}c.addGroup(x,w,0),x+=w}function S(b){let T=p,w=new nt,g=new U,v=0,A=b===!0?t:e,M=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let F=D/s*l+a,H=Math.cos(F),V=Math.sin(F);g.x=A*V,g.y=m*M,g.z=A*H,u.push(g.x,g.y,g.z),f.push(0,M,0),w.x=H*.5+.5,w.y=V*.5*M+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){let L=T+D,F=C+D;b===!0?h.push(F,F+1,L):h.push(F+1,F,L),v+=3}c.addGroup(x,v,b===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cc=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new U,b=new U,T=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],b),d(e[w+2],T),l(S,b,T,y)}function l(y,S,b,T){let w=T+1,g=[];for(let v=0;v<=w;v++){g[v]=[];let A=y.clone().lerp(b,v/w),M=S.clone().lerp(b,v/w),C=w-v;for(let D=0;D<=C;D++)D===0&&v===w?g[v][D]=A:g[v][D]=A.clone().lerp(M,D/C)}for(let v=0;v<w;v++)for(let A=0;A<2*(w-v)-1;A++){let M=Math.floor(A/2);A%2===0?(f(g[v][M+1]),f(g[v+1][M]),f(g[v][M])):(f(g[v][M+1]),f(g[v+1][M+1]),f(g[v+1][M]))}}function c(y){let S=new U;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(y),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let y=new U;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let b=m(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;o.push(b,1-T)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],b=o[y+2],T=o[y+4],w=Math.max(S,b,T),g=Math.min(S,b,T);w>.9&&g<.1&&(S<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let b=y*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function p(){let y=new U,S=new U,b=new U,T=new U,w=new nt,g=new nt,v=new nt;for(let A=0,M=0;A<r.length;A+=9,M+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),w.set(o[M+0],o[M+1]),g.set(o[M+2],o[M+3]),v.set(o[M+4],o[M+5]),T.copy(y).add(S).add(b).divideScalar(3);let C=m(T);_(w,M+0,y,C),_(g,M+2,S,C),_(v,M+4,b,C)}}function _(y,S,b,T){T<0&&y.x===1&&(o[S]=y.x-1),b.x===0&&b.z===0&&(o[S]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var tm=new U,em=new U,ku=new Rf,zu=new Rf,Hu=new Rf,jr=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(em.subVectors(s[0],s[1]).add(s[0]),c=em);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(tm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ku.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),zu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),Hu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ku.calc(l),zu.calc(l),Hu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ex(i,t){let e=1-i;return e*e*t}function nx(i,t){return 2*(1-i)*i*t}function ix(i,t){return i*i*t}function sa(i,t,e,n){return ex(i,t)+nx(i,e)+ix(i,n)}function sx(i,t){let e=1-i;return e*e*e*t}function rx(i,t){let e=1-i;return 3*e*e*i*t}function ox(i,t){return 3*(1-i)*i*i*t}function ax(i,t){return i*i*i*t}function ra(i,t,e,n,s){return sx(i,t)+rx(i,e)+ox(i,n)+ax(i,s)}var Ma=class extends jn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends jn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y),ra(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends jn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends jn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends jn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends jn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y),sa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(nm(a,l.x,c.x,h.x,u.x),nm(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:jr,CubicBezierCurve:Ma,CubicBezierCurve3:uc,EllipseCurve:Kr,LineCurve:ba,LineCurve3:fc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:dc,SplineCurve:wa}),pc=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ta=class extends pc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ba(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sa(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Kr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Es=class extends Ta{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ta().fromJSON(s))}return this}};function lx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=t0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ea(r,o,e,a,l,c,0),o}function t0(i,t,e,n,s){let r;if(s===wx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=im(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=im(o/n|0,i[o],i[o+1],r);return r&&Qr(r,r.next)&&(Ra(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||ze(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ea(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_x(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hx(i,n,s,r):cx(i)){t.push(l.i,i.i,c.i),Ra(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ux(tr(i),t),Ea(i,t,e,n,s,r,2)):o===2&&fx(i,t,e,n,s,r):Ea(tr(i),t,e,n,s,r,1);break}}}function cx(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ia(s,a,r,l,o,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),x=Ju(d,p,t,e,n),y=Ju(_,m,t,e,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=x&&b&&b.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ia(a,h,l,u,c,f,S.x,S.y)&&ze(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ia(a,h,l,u,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ia(a,h,l,u,c,f,S.x,S.y)&&ze(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ia(a,h,l,u,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ux(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qr(n,s)&&n0(n,e,e.next,s)&&Aa(n,s)&&Aa(s,n)&&(t.push(n.i,e.i,s.i),Ra(e),Ra(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function fx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mx(o,a)){let l=i0(o,a);o=tr(o,o.next),l=tr(l,l.next),Ea(o,t,e,n,s,r,0),Ea(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=t0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yx(c))}s.sort(px);for(let r=0;r<s.length;r++)e=mx(s[r],e);return e}function px(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mx(i,t){let e=gx(i,t);if(!e)return t;let n=i0(e,i);return tr(n,n.next),tr(e,e.next)}function gx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Qr(i,e))return e;do{if(Qr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&e0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Aa(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&xx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function xx(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function _x(i,t,e,n){let s=i;do s.z===0&&(s.z=Ju(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ju(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function e0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ia(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&e0(i,t,e,n,s,r,o,a)}function Mx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bx(i,t)&&(Aa(i,t)&&Aa(t,i)&&Sx(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Qr(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function n0(i,t,e,n){let s=Gl(ze(i,t,e)),r=Gl(ze(i,t,n)),o=Gl(ze(e,n,i)),a=Gl(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Hl(i,e,t)||r===0&&Hl(i,n,t)||o===0&&Hl(e,i,n)||a===0&&Hl(e,t,n))}function Hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Gl(i){return i>0?1:i<0?-1:0}function bx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&n0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Sx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function i0(i,t){let e=$u(i.i,i.x,i.y),n=$u(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function im(i,t,e,n){let s=$u(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $u(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ku=class{static triangulate(t,e,n=2){return lx(t,e,n)}},Ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sm(t),rm(n,t);let o=t.length;e.forEach(sm);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rm(n,e[l]);let a=Ku.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var er=class i extends we{constructor(t=new Es([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tx,S,b=!1,T,w,g,v;if(x){S=x.getSpacedPoints(h),b=!0,f=!1;let K=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,K),w=new U,g=new U,v=new U}f||(m=0,d=0,p=0,_=0);let A=a.extractPoints(c),M=A.shape,C=A.holes;!Ks.isClockWise(M)&&(M=M.reverse());for(let K=0,ht=C.length;K<ht;K++){let ct=C[K];Ks.isClockWise(ct)&&(C[K]=ct.reverse())}function L(K){let ct=10000000000000001e-36,It=K[0];for(let yt=1;yt<=K.length;yt++){let te=yt%K.length,zt=K[te],ae=zt.x-It.x,de=zt.y-It.y,ye=ae*ae+de*de,k=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),tn=ct*k*k;if(ye<=tn){K.splice(te,1),yt--;continue}It=zt}}L(M),C.forEach(L);let F=C.length,H=M;for(let K=0;K<F;K++){let ht=C[K];M=M.concat(ht)}function V(K,ht,ct){return ht||qt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ht,ct)}let P=M.length;function z(K,ht,ct){let It,yt,te,zt=K.x-ht.x,ae=K.y-ht.y,de=ct.x-K.x,ye=ct.y-K.y,k=zt*zt+ae*ae,tn=zt*ye-ae*de;if(Math.abs(tn)>Number.EPSILON){let le=Math.sqrt(k),Ce=Math.sqrt(de*de+ye*ye),dt=ht.x-ae/le,We=ht.y+zt/le,Xt=ct.x-ye/Ce,$t=ct.y+de/Ce,I=((Xt-dt)*ye-($t-We)*de)/(zt*ye-ae*de);It=dt+zt*I-K.x,yt=We+ae*I-K.y;let E=It*It+yt*yt;if(E<=2)return new nt(It,yt);te=Math.sqrt(E/2)}else{let le=!1;zt>Number.EPSILON?de>Number.EPSILON&&(le=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(ye)&&(le=!0),le?(It=-ae,yt=zt,te=Math.sqrt(k)):(It=zt,yt=ae,te=Math.sqrt(k/2))}return new nt(It/te,yt/te)}let O=[];for(let K=0,ht=H.length,ct=ht-1,It=K+1;K<ht;K++,ct++,It++)ct===ht&&(ct=0),It===ht&&(It=0),O[K]=z(H[K],H[ct],H[It]);let q=[],it,lt=O.concat();for(let K=0,ht=F;K<ht;K++){let ct=C[K];it=[];for(let It=0,yt=ct.length,te=yt-1,zt=It+1;It<yt;It++,te++,zt++)te===yt&&(te=0),zt===yt&&(zt=0),it[It]=z(ct[It],ct[te],ct[zt]);q.push(it),lt=lt.concat(it)}let Tt;if(m===0)Tt=Ks.triangulateShape(H,C);else{let K=[],ht=[];for(let ct=0;ct<m;ct++){let It=ct/m,yt=d*Math.cos(It*Math.PI/2),te=p*Math.sin(It*Math.PI/2)+_;for(let zt=0,ae=H.length;zt<ae;zt++){let de=V(H[zt],O[zt],te);Ft(de.x,de.y,-yt),It===0&&K.push(de)}for(let zt=0,ae=F;zt<ae;zt++){let de=C[zt];it=q[zt];let ye=[];for(let k=0,tn=de.length;k<tn;k++){let le=V(de[k],it[k],te);Ft(le.x,le.y,-yt),It===0&&ye.push(le)}It===0&&ht.push(ye)}}Tt=Ks.triangulateShape(K,ht)}let J=Tt.length,at=p+_;for(let K=0;K<P;K++){let ht=f?V(M[K],lt[K],at):M[K];b?(g.copy(T.normals[0]).multiplyScalar(ht.x),w.copy(T.binormals[0]).multiplyScalar(ht.y),v.copy(S[0]).add(g).add(w),Ft(v.x,v.y,v.z)):Ft(ht.x,ht.y,0)}for(let K=1;K<=h;K++)for(let ht=0;ht<P;ht++){let ct=f?V(M[ht],lt[ht],at):M[ht];b?(g.copy(T.normals[K]).multiplyScalar(ct.x),w.copy(T.binormals[K]).multiplyScalar(ct.y),v.copy(S[K]).add(g).add(w),Ft(v.x,v.y,v.z)):Ft(ct.x,ct.y,u/h*K)}for(let K=m-1;K>=0;K--){let ht=K/m,ct=d*Math.cos(ht*Math.PI/2),It=p*Math.sin(ht*Math.PI/2)+_;for(let yt=0,te=H.length;yt<te;yt++){let zt=V(H[yt],O[yt],It);Ft(zt.x,zt.y,u+ct)}for(let yt=0,te=C.length;yt<te;yt++){let zt=C[yt];it=q[yt];for(let ae=0,de=zt.length;ae<de;ae++){let ye=V(zt[ae],it[ae],It);b?Ft(ye.x,ye.y+S[h-1].y,S[h-1].x+ct):Ft(ye.x,ye.y,u+ct)}}}At(),Ut();function At(){let K=s.length/3;if(f){let ht=0,ct=P*ht;for(let It=0;It<J;It++){let yt=Tt[It];xe(yt[2]+ct,yt[1]+ct,yt[0]+ct)}ht=h+m*2,ct=P*ht;for(let It=0;It<J;It++){let yt=Tt[It];xe(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let ht=0;ht<J;ht++){let ct=Tt[ht];xe(ct[2],ct[1],ct[0])}for(let ht=0;ht<J;ht++){let ct=Tt[ht];xe(ct[0]+P*h,ct[1]+P*h,ct[2]+P*h)}}n.addGroup(K,s.length/3-K,0)}function Ut(){let K=s.length/3,ht=0;gt(H,ht),ht+=H.length;for(let ct=0,It=C.length;ct<It;ct++){let yt=C[ct];gt(yt,ht),ht+=yt.length}n.addGroup(K,s.length/3-K,1)}function gt(K,ht){let ct=K.length;for(;--ct>=0;){let It=ct,yt=ct-1;yt<0&&(yt=K.length-1);for(let te=0,zt=h+m*2;te<zt;te++){let ae=P*te,de=P*(te+1),ye=ht+It+ae,k=ht+yt+ae,tn=ht+yt+de,le=ht+It+de;Gt(ye,k,tn,le)}}}function Ft(K,ht,ct){l.push(K),l.push(ht),l.push(ct)}function xe(K,ht,ct){Qt(K),Qt(ht),Qt(ct);let It=s.length/3,yt=y.generateTopUV(n,s,It-3,It-2,It-1);fe(yt[0]),fe(yt[1]),fe(yt[2])}function Gt(K,ht,ct,It){Qt(K),Qt(ht),Qt(It),Qt(ht),Qt(ct),Qt(It);let yt=s.length/3,te=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);fe(te[0]),fe(te[1]),fe(te[3]),fe(te[1]),fe(te[2]),fe(te[3])}function Qt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function fe(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ex(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zu[s.type]().fromJSON(s)),new i(n,t.options)}},Tx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(f,1-p),new nt(_,1-x)]:[new nt(a,1-l),new nt(h,1-u),new nt(d,1-p),new nt(m,1-x)]}};function Ex(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var to=class i extends cc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ai=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*f-o;for(let S=0;S<c;S++){let b=S*u-r;p.push(b,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let S=y+c*x,b=y+c*(x+1),T=y+1+c*(x+1),w=y+1+c*x;d.push(S,b,w),d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},eo=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new U,p=new nt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let y=x+m,S=y,b=y+n+1,T=y+n+2,w=y+1;a.push(S,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pn=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,b=o+S*a,T=t*Math.cos(b),w=Math.sqrt(t*t-T*T),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let A=v/e,M=s+A*r;u.x=-w*Math.cos(M),u.y=T,u.z=w*Math.sin(M),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+g,1-S),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let S=h[x][y+1],b=h[x][y],T=h[x+1][y],w=h[x+1][y+1];(x!==0||o>0)&&d.push(S,b,w),(x!==n-1||l<Math.PI)&&d.push(b,T,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nr=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(x,y,b),l.push(y,S,b)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(om(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(om(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function om(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ax(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Si={clone:hr,merge:Dn},Rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rx,this.fragmentShader=Cx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Ax(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mc=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ir=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gc=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,l=2*n-e;break;case Yu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,b=d*m-d*_;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+y*o[c+T]+S*o[l+T]+b*o[u+T];return r}},vc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},yc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mc=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=d*f+p*2,y=u[x],S=u[x+1],b=t*f+p*2,T=h[b],w=h[b+1],g=Px(n,e,y,T,s);r[p]=s0(g,_,S,w,m)}return r}};function s0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ix(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Px(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=s0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ix(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vl(t.settings)&&(n.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break;case Wu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Yl;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vl(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vl(this.settings)&&(lm(this.settings.inTangents,t),lm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&L1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function am(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ic;var Rs=class extends Qn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=oa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Sc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Sc.prototype.ValueTypeName="number";var wc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Qn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=oa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},r0=new Ec,Ac=class{constructor(t){this.manager=t!==void 0?t:r0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pa=class extends Ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gu=new Kt,cm=new U,hm=new U,Rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cm.setFromMatrixPosition(t.matrixWorld),e.position.copy(cm),hm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new U,Xl=new Ze,Li=new U,La=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,Xl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wl,Xl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new U,um=new nt,fm=new nt,Cn=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,um,fm),e.subVectors(fm,um)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(du*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sr=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends Rc{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rr=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fr=-90,Or=1,no=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Fr,Or,t,e);r.layers=this.layers,this.add(r);let o=new Cn(Fr,Or,t,e);o.layers=this.layers,this.add(o);let a=new Cn(Fr,Or,t,e);a.layers=this.layers,this.add(a);let l=new Cn(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Cn(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Lx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lx(){this._document.hidden===!1&&this.reset()}var If="\\[\\]\\.:\\/",Dx=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",Nx="[^"+If.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Pf),Fx=/(WCOD+)?/.source.replace("WCOD",Nx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),kx=new RegExp("^"+Ux+Fx+Ox+Bx+"$"),zx=["material","materials","bones","map"],ql=["__proto__","constructor","prototype"],Qu=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ql.includes(n)||ql.includes(e.objectIndex)||ql.includes(s)||ql.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Qu;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AS=new Float32Array(1);var Of=class Of{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Of.prototype.isMatrix2=!0;var tf=Of;function Lf(i,t,e,n){let s=Hx(n);switch(e){case Mf:return i*t;case oo:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Ls:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case bf:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Hc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(t,8)/2;case Gc:case Vc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Ha:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ga:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hx(i){switch(i){case Xn:case xf:return{byteLength:1,components:1};case ro:case _f:case hn:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case bi:case Lc:case Ln:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function A0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n_=`#ifdef USE_BATCHING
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
#endif`,i_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ANISOTROPY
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
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
}`,q_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zv=`uniform sampler2D t2D;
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,xy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,My=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Zx,alphahash_pars_fragment:Jx,alphamap_fragment:$x,alphamap_pars_fragment:Kx,alphatest_fragment:jx,alphatest_pars_fragment:Qx,aomap_fragment:t_,aomap_pars_fragment:e_,batching_pars_vertex:n_,batching_vertex:i_,begin_vertex:s_,beginnormal_vertex:r_,bsdfs:o_,iridescence_fragment:a_,bumpmap_pars_fragment:l_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:u_,clipping_planes_vertex:f_,color_fragment:d_,color_pars_fragment:p_,color_pars_vertex:m_,color_vertex:g_,common:x_,defaultnormal_vertex:__,displacementmap_pars_vertex:v_,displacementmap_vertex:y_,emissivemap_fragment:M_,emissivemap_pars_fragment:b_,colorspace_fragment:S_,colorspace_pars_fragment:w_,envmap_fragment:T_,envmap_common_pars_fragment:E_,envmap_pars_fragment:A_,envmap_pars_vertex:R_,envmap_physical_pars_fragment:k_,envmap_vertex:C_,fog_vertex:I_,fog_pars_vertex:P_,fog_fragment:L_,fog_pars_fragment:D_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:U_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:O_,lights_pars_begin:B_,lights_toon_fragment:z_,lights_toon_pars_fragment:H_,lights_phong_fragment:G_,lights_phong_pars_fragment:V_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:J_,logdepthbuf_fragment:$_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:Q_,map_fragment:tv,map_pars_fragment:ev,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:dv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:bv,premultiplied_alpha_fragment:Sv,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Ev,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Nv,skinning_vertex:Uv,skinnormal_vertex:Fv,specularmap_fragment:Ov,specularmap_pars_fragment:Bv,tonemapping_fragment:kv,tonemapping_pars_fragment:zv,transmission_fragment:Hv,transmission_pars_fragment:Gv,uv_pars_fragment:Vv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:Yv,background_frag:Zv,backgroundCube_vert:Jv,backgroundCube_frag:$v,cube_vert:Kv,cube_frag:jv,depth_vert:Qv,depth_frag:ty,distance_vert:ey,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:_y,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:My,points_frag:by,shadow_vert:Sy,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ey},Xa=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:es});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=sn),new no(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},vh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new no(1,10,null),this._boxMesh=new re(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ns||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(i,t,e){return new Xa(i,{minFilter:ki,generateMipmaps:t,type:hn,colorSpace:aa,depthBuffer:e})}function co(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Mn,blending:es,depthTest:!1,depthWrite:!1})}function o0(i){return co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(i){return co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ay=256,l0=256,Ry=512,zf=class{constructor(t){this._cubeMapGenerator=new vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mh(6/r),16),Ay),a=Math.min(2*o,l0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yh(o,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mh(s),l0),Ry);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Gi={basic:{uniforms:Dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Dn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Dn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Dn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Dn([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Dn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Dn([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Dn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Dn([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Dn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Dn([bt.lights,bt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Gi.physical={uniforms:Dn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var xh={r:0,b:0,g:0},Iy=new Kt,R0=new jt;R0.set(-1,0,0,0,1,0,0,0,1);function Py(i,t,e,n,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ns||g===Ps||g===Ua||g===Fa)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=t.get(w)}return w}function m(T){let w=T.background,g=d.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(T,g));let v=T.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==v){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new zf(i)),g.renderTarget=p.fromTexture(w,v,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(T){let w=!1,g=_(T);g===null?S(o,a):g&&g.isColor&&(S(g,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,w){let g=_(w);g&&g.isCubeTexture?(c===void 0&&(c=new re(new $r(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:hr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(R0),c.material.toneMapped=me.getTransfer(g.colorSpace)!==Ee,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new re(new ai(2,2),new Ne({name:"BackgroundMaterial",uniforms:hr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,w){T.getRGB(xh,Cf(i)),e.buffers.color.setClear(xh.r,xh.g,xh.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:x,addToRenderList:y,dispose:b}}function Ly(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,D,L,F,H){let V=!1,P=u(C,F,L,D);r!==P&&(r=P,c(r.object)),V=d(C,F,L,H),V&&p(C,F,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(C,D,L,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,D,L,F){let H=F.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let P=C.isInstancedMesh===!0?C.id:0,z=V[P];z===void 0&&(z={},V[P]=z);let O=z[L.id];O===void 0&&(O={},z[L.id]=O);let q=O[H];return q===void 0&&(q=f(l()),O[H]=q),q}function f(C){let D=[],L=[],F=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,D,L,F){let H=r.attributes,V=D.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let it=H[O],lt=V[O];if(lt===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;P++}return r.attributesNum!==P||r.index!==F}function p(C,D,L,F){let H={},V=D.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let it=V[O];it===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),H[O]=lt,P++}r.attributes=H,r.attributesNum=P,r.index=F}function _(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){x(C,0)}function x(C,D){let L=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function y(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function S(C,D,L,F,H,V,P){P===!0?i.vertexAttribIPointer(C,D,L,H,V):i.vertexAttribPointer(C,D,L,F,H,V)}function b(C,D,L,F){_();let H=F.attributes,V=L.getAttributes(),P=D.defaultAttributeValues;for(let z in V){let O=V[z];if(O.location>=0){let q=H[z];if(q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let it=q.normalized,lt=q.itemSize,Tt=t.get(q);if(Tt===void 0)continue;let J=Tt.buffer,at=Tt.type,At=Tt.bytesPerElement,Ut=at===i.INT||at===i.UNSIGNED_INT||q.gpuType===Lc;if(q.isInterleavedBufferAttribute){let gt=q.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,xe=q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Gt=0;Gt<O.locationSize;Gt++)x(O.location+Gt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)m(O.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Gt=0;Gt<O.locationSize;Gt++)S(O.location+Gt,lt/O.locationSize,at,it,Ft*At,(xe+lt/O.locationSize*Gt)*At,Ut)}else{if(q.isInstancedBufferAttribute){for(let gt=0;gt<O.locationSize;gt++)x(O.location+gt,q.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<O.locationSize;gt++)m(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<O.locationSize;gt++)S(O.location+gt,lt/O.locationSize,at,it,lt*At,lt/O.locationSize*gt*At,Ut)}}else if(P!==void 0){let it=P[z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(O.location,it);break;case 3:i.vertexAttrib3fv(O.location,it);break;case 4:i.vertexAttrib4fv(O.location,it);break;default:i.vertexAttrib1fv(O.location,it)}}}}y()}function T(){A();for(let C in n){let D=n[C];for(let L in D){let F=D[L];for(let H in F){let V=F[H];for(let P in V)h(V[P].object),delete V[P];delete F[H]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let F=D[L];for(let H in F){let V=F[H];for(let P in V)h(V[P].object),delete V[P];delete F[H]}}delete n[C.id]}function g(C){for(let D in n){let L=n[D];for(let F in L){let H=L[F];if(H[C.id]===void 0)continue;let V=H[C.id];for(let P in V)h(V[P].object),delete V[P];delete H[C.id]}}}function v(C){for(let D in n){let L=n[D],F=C.isInstancedMesh===!0?C.id:0,H=L[F];if(H!==void 0){for(let V in H){let P=H[V];for(let z in P)h(P[z].object),delete P[z];delete H[V]}delete L[F],Object.keys(L).length===0&&delete n[D]}}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Dy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ny(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ci&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==Ln&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:T,samples:w}}function Uy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,b=x.clippingState||null;l.value=b,b=h(p,f,S,d);for(let T=0;T!==S;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,b=d;S!==_;++S,b+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var c0=256,Fy=3,Oy=20,C0=256,I0=16,By=3,ky=new U,zy=new Et,lo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zy));let m=new no(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(c0,mh(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Ps?this._setSize(t.image.length===0?c0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yh(t,!1,!1),n=Math.log2(t)-Fy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hy(),this._integrationMaterial=Gy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/I0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-By)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(C0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hy(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C0}u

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
	`)}function Gy(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I0}},`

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
	`)}function Vy(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oy}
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
	`)}function Wy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ua||d===Fa)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Xa(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ua||d===Fa,_=d===ns||d===Ps;if(p||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new lo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new lo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ua?f.mapping=ns:d===Fa&&(f.mapping=Ps),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ni("WebGLRenderer: "+n+" extension not supported."),s}}}function qy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,S=m.count>=65535?Yr:bs,b=new S(Math.ceil(y/3)*6,1),T=b.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,A=0;v<y;v+=3){let M=g[v+0],C=g[v+1],D=g[v+2];T[A++]=M,T[A++]=C,T[A++]=C,T[A++]=D,T[A++]=D,T[A++]=M}}else{x=m.version;for(let g=0,v=0;g<y;g+=3){let A=g+0,M=g+1,C=g+2;T[v++]=A,T[v++]=M,T[v++]=M,T[v++]=C,T[v++]=C,T[v++]=A}}b.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Yy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jy(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let b=a.attributes.position.count*S,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*T*4*u),g=new ua(w,b,T,u);g.type=Ln,g.needsUpdate=!0;let v=S*4;for(let M=0;M<u;M++){let C=m[M],D=x[M],L=y[M],F=b*T*4*M;for(let H=0;H<C.count;H++){let V=H*v;d===!0&&(s.fromBufferAttribute(C,H),w[F+V+0]=s.x,w[F+V+1]=s.y,w[F+V+2]=s.z,w[F+V+3]=0),p===!0&&(s.fromBufferAttribute(D,H),w[F+V+4]=s.x,w[F+V+5]=s.y,w[F+V+6]=s.z,w[F+V+7]=0),_===!0&&(s.fromBufferAttribute(L,H),w[F+V+8]=s.x,w[F+V+9]=s.y,w[F+V+10]=s.z,w[F+V+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new nt(b,T)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $y(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ky={[lf]:"LINEAR_TONE_MAPPING",[cf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[uf]:"ACES_FILMIC_TONE_MAPPING",[df]:"AGX_TONE_MAPPING",[pf]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};function jy(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new re(h,u),d=new sr(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,S=[],b=!1,T=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let v=0;v<S.length;v++){let A=S[v];A.setSize&&A.setSize(w,g)}},this.setEffects=function(w){S=w,b=S.length>0&&S[0].isRenderPass===!0;let g=o.width,v=o.height;S.length>0&&a===null&&(a=new Je(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(M=>M.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new ts(g,v),r===!0&&(c.format=zi,c.type=cr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let M=0;M<S.length;M++){let C=S[M];C.setSize&&C.setSize(g,v),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===li&&S.length===0)return!1;if(y=g,g!==null){let v=g.width,A=g.height;(o.width!==v||o.height!==A)&&this.setSize(v,A)}return b===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=li,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=x,m=!0;let g=performance.now(),v=(g-T)/1e3;T=g;let A=o,M=a;for(let C=0;C<S.length;C++){let D=S[C];D.enabled!==!1&&(D.render(w,M,A,v),D.needsSwap!==!1&&(A=M,M=M===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},me.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let C=Ky[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var P0=new kn,L0=new ts(1,1),D0=new va(1),N0=new ua,U0=new ac,F0=new xa,h0=[],u0=[],f0=new Float32Array(16),d0=new Float32Array(9),p0=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=h0[s];if(r===void 0&&(r=new Float32Array(s),h0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bh(i,t){let e=u0[t];e===void 0&&(e=new Int32Array(t),u0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function eM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function nM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function iM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;p0.set(n),i.uniformMatrix2fv(this.addr,!1,p0),fn(e,n)}}function sM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;d0.set(n),i.uniformMatrix3fv(this.addr,!1,d0),fn(e,n)}}function rM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;f0.set(n),i.uniformMatrix4fv(this.addr,!1,f0),fn(e,n)}}function oM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function aM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function lM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function cM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function hM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function fM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function dM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Sh(i){return i.version===0&&(i.compareFunction=Tf,i.needsUpdate=!0),i}function pM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sh(L0):r=P0,e.setTexture2D(t||r,s)}function mM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||U0,s)}function gM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sh(D0):r=F0,e.setTextureCube(t||r,s)}function xM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||N0,s)}function _M(i){switch(i){case 5126:return Qy;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}function vM(i,t){i.uniform1fv(this.addr,t)}function yM(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function MM(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function bM(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function SM(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wM(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function TM(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function EM(i,t){i.uniform1iv(this.addr,t)}function AM(i,t){i.uniform2iv(this.addr,t)}function RM(i,t){i.uniform3iv(this.addr,t)}function CM(i,t){i.uniform4iv(this.addr,t)}function IM(i,t){i.uniform1uiv(this.addr,t)}function PM(i,t){i.uniform2uiv(this.addr,t)}function LM(i,t){i.uniform3uiv(this.addr,t)}function DM(i,t){i.uniform4uiv(this.addr,t)}function NM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sh(L0):o=P0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function UM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||U0,r[o])}function FM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sh(D0):o=F0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function OM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||N0,r[o])}function BM(i){switch(i){case 5126:return vM;case 35664:return yM;case 35665:return MM;case 35666:return bM;case 35674:return SM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return IM;case 36294:return PM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}var Hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_M(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BM(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function m0(i,t){i.seq.push(t),i.map[t.id]=t}function kM(i,t,e){let n=i.name,s=n.length;for(Bf.lastIndex=0;;){let r=Bf.exec(n),o=Bf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){m0(e,c===void 0?new Hf(a,i,t):new Gf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Vf(a),m0(e,u)),e=u}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);kM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function g0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zM=37297,HM=0;function GM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var x0=new jt;function VM(i){me._getMatrix(x0,me.workingColorSpace,i);let t=`mat3( ${x0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+GM(i.getShaderSource(t),a)}else return r}function WM(i,t){let e=VM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XM={[lf]:"Linear",[cf]:"Reinhard",[hf]:"Cineon",[uf]:"ACESFilmic",[df]:"AgX",[pf]:"Neutral",[ff]:"Custom"};function qM(i,t){let e=XM[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _h=new U;function YM(){me.getLuminanceCoefficients(_h);let i=_h.x.toFixed(4),t=_h.y.toFixed(4),e=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function JM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $M(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wa(i){return i!==""}function v0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(KM,jM)}function jM(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wf(e)}var QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(i){return i.replace(QM,t2)}function t2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function b0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e2={[or]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function n2(i){return e2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i2={[Ps]:"ENVMAP_MODE_REFRACTION"};function s2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r2={[af]:"ENVMAP_BLENDING_MULTIPLY",[Nm]:"ENVMAP_BLENDING_MIX",[Um]:"ENVMAP_BLENDING_ADD"};function o2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r2[i.combine]||"ENVMAP_BLENDING_NONE"}function a2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=n2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s2(e),u=o2(e),f=ZM(e),d=JM(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?se.tonemapping_pars_fragment:"",e.toneMapping!==li?qM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,WM("linearToOutputTexel",e.outputColorSpace),YM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=Wf(o),o=v0(o,e),o=y0(o,e),a=Wf(a),a=v0(a,e),a=y0(a,e),o=M0(o),a=M0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,S=x+m+a,b=g0(s,s.VERTEX_SHADER,y),T=g0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(M){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(T)||"",F=C.trim(),H=D.trim(),V=L.trim(),P=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,T);else{let O=_0(s,b,"vertex"),q=_0(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+O+`
`+q)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(H===""||V==="")&&(z=!1);z&&(M.diagnostics={runnable:P,programLog:F,vertexShader:{log:H,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(T),g=new ao(s,p),v=$M(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,zM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=HM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var l2=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qf(t),e.set(t,n)),n}},qf=class{constructor(t){this.id=l2++,this.code=t,this.usedTimes=0}};function c2(i){return i===Ls||i===Ha||i===Ga}function h2(i,t,e,n,s,r){let o=new fa,a=new Xf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,A,M,C,D){let L=M.fog,F=C.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||H,V),z=f[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=q!==void 0?q.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Tt,J,at,At;if(z){let wt=Gi[z];Tt=wt.vertexShader,J=wt.fragmentShader}else{Tt=g.vertexShader,J=g.fragmentShader;let wt=a.getVertexShaderStage(g),ie=a.getFragmentShaderStage(g);a.update(g,wt,ie),at=wt.id,At=ie.id}let Ut=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Gt=!!g.map,Qt=!!g.matcap,fe=!!P,K=fe&&P.isPMREMTexture===!0,ht=!!g.aoMap,ct=!!g.lightMap,It=!!g.bumpMap&&g.wireframe===!1,yt=!!g.normalMap,te=!!g.displacementMap,zt=!!g.emissiveMap,ae=!!g.metalnessMap,de=!!g.roughnessMap,ye=g.anisotropy>0,k=g.clearcoat>0,tn=g.diffuseRoughness>0,le=g.dispersion>0,Ce=g.retroreflectivity>0,dt=g.iridescence>0,We=g.sheen>0,Xt=g.transmission>0,$t=ye&&!!g.anisotropyMap,I=k&&!!g.clearcoatMap,E=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,st=tn&&!!g.diffuseRoughnessMap,et=dt&&!!g.iridescenceMap,pt=dt&&!!g.iridescenceThicknessMap,xt=We&&!!g.sheenColorMap,Q=We&&!!g.sheenRoughnessMap,tt=!!g.specularMap,mt=!!g.specularColorMap,Pt=!!g.specularIntensityMap,N=Xt&&!!g.transmissionMap,j=Xt&&!!g.thicknessMap,rt=!!g.gradientMap,ut=!!g.alphaMap,Mt=g.alphaTest>0,St=!!g.alphaHash,Zt=!!g.extensions,ot=li;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ne=K?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Bt={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Tt,fragmentShader:J,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Gt,matcap:Qt,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:K,envMapMaxLod:K?ne.length-1:null,envMapSize:K?ne[0].width:null,aoMap:ht,lightMap:ct,bumpMap:It,normalMap:yt,displacementMap:te,emissiveMap:zt,normalMapObjectSpace:yt&&g.normalMapType===km,normalMapTangentSpace:yt&&g.normalMapType===ph,packedNormalMap:yt&&g.normalMapType===ph&&c2(g.normalMap.format),metalnessMap:ae,roughnessMap:de,anisotropy:ye,anisotropyMap:$t,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:tn,diffuseRoughnessMap:st,dispersion:le,retroreflection:Ce,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:We,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:mt,specularIntensityMap:Pt,transmission:Xt,transmissionMap:N,thicknessMap:j,gradientMap:rt,opaque:g.transparent===!1&&g.blending===so&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:Mt,alphaHash:St,combine:g.combine,mapUv:Gt&&d(g.map.channel),aoMapUv:ht&&d(g.aoMap.channel),lightMapUv:ct&&d(g.lightMap.channel),bumpMapUv:It&&d(g.bumpMap.channel),normalMapUv:yt&&d(g.normalMap.channel),displacementMapUv:te&&d(g.displacementMap.channel),emissiveMapUv:zt&&d(g.emissiveMap.channel),metalnessMapUv:ae&&d(g.metalnessMap.channel),roughnessMapUv:de&&d(g.roughnessMap.channel),anisotropyMapUv:$t&&d(g.anisotropyMap.channel),clearcoatMapUv:I&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(g.sheenRoughnessMap.channel),specularMapUv:tt&&d(g.specularMap.channel),specularColorMapUv:mt&&d(g.specularColorMap.channel),specularIntensityMapUv:Pt&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:ut&&d(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||ye),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Gt||ut),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&yt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Be,flipSided:g.side===Mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)v.push(A),v.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let v=f[g.type],A;if(v){let M=Gi[v];A=Si.clone(M.uniforms)}else A=g.uniforms;return A}function S(g,v){let A=h.get(v);return A!==void 0?++A.usedTimes:(A=new a2(i,v,g,s),c.push(A),h.set(v,A)),A}function b(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:w}}function u2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function S0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function w0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,x){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),t++,y}function l(f,d,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(f,d,p,_,m,x){let y=a(f,d,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||f2),n.length>1&&n.sort(d||S0),s.length>1&&s.sort(d||S0)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function d2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new w0,i.set(n,[o])):s>=r.length?(o=new w0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Et};break;case"SpotLight":e={position:new U,direction:new U,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function m2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g2=0;function x2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _2(i){let t=new p2,e=m2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Kt,o=new Kt;function a(c){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,x=0,y=0,S=0,b=0,T=0,w=0,g=0,v=0,A=0;c.sort(x2);for(let C=0,D=c.length;C<D;C++){let L=c[C],F=L.color,H=L.intensity,V=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ls?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,u+=F.g*H,f+=F.b*H;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=P;let it=O.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[_+lt]=O.getMatrix(lt),n.sunShadowCascade[_+lt]=O._cascadeData[lt];_+=it,p++}n.sun[d]=z,d++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=z,m++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(H),z.distance=V,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[y]=z;let O=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,O.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[y]=O.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=P,g++}y++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=z,S++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=L.shadow.matrix,w++}n.point[x]=z,x++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(H),z.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[b]=z,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let M=n.hash;(M.sunLength!==d||M.directionalLength!==m||M.pointLength!==x||M.spotLength!==y||M.rectAreaLength!==S||M.hemiLength!==b||M.numSunShadows!==p||M.numDirectionalShadows!==T||M.numPointShadows!==w||M.numSpotShadows!==g||M.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,M.sunLength=d,M.directionalLength=m,M.pointLength=x,M.spotLength=y,M.rectAreaLength=S,M.hemiLength=b,M.numSunShadows=p,M.numDirectionalShadows=T,M.numPointShadows=w,M.numSpotShadows=g,M.numSpotMaps=v,n.version=g2++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let b=c[y];if(b.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),u++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(b.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),p++}else if(b.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function T0(i){let t=new _2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function v2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new T0(i),t.set(s,[a])):r>=o.length?(a=new T0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M2=`uniform sampler2D shadow_pass;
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
}`,b2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],S2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],E0=new Kt,Va=new U,kf=new U;function w2(i,t,e){let n=new ws,s=new nt,r=new nt,o=new ve,a=new gc,l=new xc,c={},h=e.maxTextureSize,u={[Is]:Mn,[Mn]:Is,[Be]:Be},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:y2,fragmentShader:M2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new re(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let x=this.type;this.render=function(w,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===mm&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let A=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(es),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=w.length;F<H;F++){let V=w[F],P=V.shadow;if(P===void 0){Wt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let z=P.getFrameExtents();s.multiply(z),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,P.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===io){if(V.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Je(s.x,s.y,{format:Ls,type:hn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new ts(s.x,s.y,Ln),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=Ui,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=He,P.map.depthTexture.magFilter=He}else V.isPointLight?(P.map=new Xa(s.x),P.map.depthTexture=new va(s.x,bi)):(P.map=new Je(s.x,s.y),P.map.depthTexture=new ts(s.x,s.y,bi)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=Ui,this.type===or?(P.map.depthTexture.compareFunction=O?wf:Sf,P.map.depthTexture.minFilter=sn,P.map.depthTexture.magFilter=sn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=He,P.map.depthTexture.magFilter=He);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let q=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,v);let it=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:v.layers;for(let lt=0;lt<q;lt++){let Tt=P.getCamera(lt);if(V.isPointLight){let J=P.camera,at=P.matrix,At=V.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),Va.setFromMatrixPosition(V.matrixWorld),J.position.copy(Va),kf.copy(J.position),kf.add(b2[lt]),J.up.copy(S2[lt]),J.lookAt(kf),J.updateMatrixWorld(),at.makeTranslation(-Va.x,-Va.y,-Va.z),E0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P._frustum.setFromProjectionMatrix(E0,J.coordinateSystem,J.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(P.map),i.clear());let J=P.getViewport(lt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=P.getFrustum(lt),b(g,v,Tt,V,it,this.type)}P.isPointLightShadow!==!0&&this.type===io&&y(P,v),P.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(A,M,C)};function y(w,g){let v=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Je(s.x,s.y,{format:Ls,type:hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,v,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,v,d,_,null)}function S(w,g,v,A){let M=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=v.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=M.uuid,L=g.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let H=F[L];H===void 0&&(H=M.clone(),F[L]=H,g.addEventListener("dispose",T)),M=H}if(M.visible=g.visible,M.wireframe=g.wireframe,A===io?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:u[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=v}return M}function b(w,g,v,A,M,C){if(w.visible===!1)return;if(w.layers.test(M)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===io)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let F=t.update(w),H=w.material;if(Array.isArray(H)){let V=F.groups;for(let P=0,z=V.length;P<z;P++){let O=V[P],q=H[O.materialIndex];if(q&&q.visible){let it=S(w,q,A,C);w.onBeforeShadow(i,w,g,v,F,it,O),i.renderBufferDirect(v,null,F,it,w,O),w.onAfterShadow(i,w,g,v,F,it,O)}}}else if(H.visible){let V=S(w,H,A,C);w.onBeforeShadow(i,w,g,v,F,V,null),i.renderBufferDirect(v,null,F,V,w,null),w.onAfterShadow(i,w,g,v,F,V,null)}}let L=w.children;for(let F=0,H=L.length;F<H;F++)b(L[F],g,v,A,M,C)}function T(w){w.target.removeEventListener("dispose",T);for(let v in c){let A=c[v],M=w.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}function T2(i,t){function e(){let N=!1,j=new ve,rt=null,ut=new ve(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,St,Zt,ot,ne){ne===!0&&(Mt*=ot,St*=ot,Zt*=ot),j.set(Mt,St,Zt,ot),ut.equals(j)===!1&&(i.clearColor(Mt,St,Zt,ot),ut.copy(j))},reset:function(){N=!1,rt=null,ut.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,rt=null,ut=null,Mt=null;return{setReversed:function(St){if(j!==St){let Zt=t.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),j=St;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return j},setTest:function(St){St?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(St){rt!==St&&!N&&(i.depthMask(St),rt=St)},setFunc:function(St){if(j&&(St=Jm[St]),ut!==St){switch(St){case Jl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Kl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=St}},setLocked:function(St){N=St},setClear:function(St){Mt!==St&&(Mt=St,j&&(St=1-St),i.clearDepth(St))},reset:function(){N=!1,rt=null,ut=null,Mt=null,j=!1}}}function s(){let N=!1,j=null,rt=null,ut=null,Mt=null,St=null,Zt=null,ot=null,ne=null;return{setTest:function(Bt){N||(Bt?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Bt){j!==Bt&&!N&&(i.stencilMask(Bt),j=Bt)},setFunc:function(Bt,wt,ie){(rt!==Bt||ut!==wt||Mt!==ie)&&(i.stencilFunc(Bt,wt,ie),rt=Bt,ut=wt,Mt=ie)},setOp:function(Bt,wt,ie){(St!==Bt||Zt!==wt||ot!==ie)&&(i.stencilOp(Bt,wt,ie),St=Bt,Zt=wt,ot=ie)},setLocked:function(Bt){N=Bt},setClear:function(Bt){ne!==Bt&&(i.clearStencil(Bt),ne=Bt)},reset:function(){N=!1,j=null,rt=null,ut=null,Mt=null,St=null,Zt=null,ot=null,ne=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,b=null,T=null,w=null,g=null,v=new Et(0,0,0),A=0,M=!1,C=null,D=null,L=null,F=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let q=null,it={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),J=new ve().fromArray(lt),at=new ve().fromArray(Tt);function At(N,j,rt,ut){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(N,St),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<rt;Zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(j+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Ut={};Ut[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(kr),yt(!1),te(ef),gt(i.CULL_FACE),ct(es);function gt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function xe(N,j){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(i.bindFramebuffer(N,j),f[N]=j,!0)}function Gt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Qt(N,j){let rt=p,ut=!1;if(N){rt=d.get(j),rt===void 0&&(rt=[],d.set(j,rt));let Mt=N.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Zt=Mt.length;St<Zt;St++)rt[St]=i.COLOR_ATTACHMENT0+St;rt.length=Mt.length,ut=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(rt)}function fe(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let K={[lr]:i.FUNC_ADD,[xm]:i.FUNC_SUBTRACT,[_m]:i.FUNC_REVERSE_SUBTRACT};K[vm]=i.MIN,K[ym]=i.MAX;let ht={[Mm]:i.ZERO,[bm]:i.ONE,[Sm]:i.SRC_COLOR,[rf]:i.SRC_ALPHA,[Cm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[Tm]:i.DST_ALPHA,[wm]:i.ONE_MINUS_SRC_COLOR,[of]:i.ONE_MINUS_SRC_ALPHA,[Rm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Im]:i.CONSTANT_COLOR,[Pm]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,j,rt,ut,Mt,St,Zt,ot,ne,Bt){if(N===es){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),N!==gm){if(N!==x||Bt!==M){if((y!==lr||T!==lr)&&(i.blendEquation(i.FUNC_ADD),y=lr,T=lr),Bt)switch(N){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nf:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}S=null,b=null,w=null,g=null,v.set(0,0,0),A=0,x=N,M=Bt}return}Mt=Mt||j,St=St||rt,Zt=Zt||ut,(j!==y||Mt!==T)&&(i.blendEquationSeparate(K[j],K[Mt]),y=j,T=Mt),(rt!==S||ut!==b||St!==w||Zt!==g)&&(i.blendFuncSeparate(ht[rt],ht[ut],ht[St],ht[Zt]),S=rt,b=ut,w=St,g=Zt),(ot.equals(v)===!1||ne!==A)&&(i.blendColor(ot.r,ot.g,ot.b,ne),v.copy(ot),A=ne),x=N,M=!1}function It(N,j){N.side===Be?Ft(i.CULL_FACE):gt(i.CULL_FACE);let rt=N.side===Mn;j&&(rt=!rt),yt(rt),N.blending===so&&N.transparent===!1?ct(es):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function te(N){N!==dm?(gt(i.CULL_FACE),N!==D&&(N===ef?i.cullFace(i.BACK):N===pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=N}function zt(N){N!==L&&(P&&i.lineWidth(N),L=N)}function ae(N,j,rt){N?(gt(i.POLYGON_OFFSET_FILL),(F!==j||H!==rt)&&(F=j,H=rt,o.getReversed()&&(j=-j,rt=-rt),i.polygonOffset(j,rt))):Ft(i.POLYGON_OFFSET_FILL)}function de(N){N?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function ye(N){N===void 0&&(N=i.TEXTURE0+V-1),q!==N&&(i.activeTexture(N),q=N)}function k(N,j,rt){rt===void 0&&(q===null?rt=i.TEXTURE0+V-1:rt=q);let ut=it[rt];ut===void 0&&(ut={type:void 0,texture:void 0},it[rt]=ut),(ut.type!==N||ut.texture!==j)&&(q!==rt&&(i.activeTexture(rt),q=rt),i.bindTexture(N,j||Ut[N]),ut.type=N,ut.texture=j)}function tn(){let N=it[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function dt(){try{i.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function We(){try{i.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function pt(N,j){u[N]!==j&&(i.pixelStorei(N,j),u[N]=j)}function xt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function tt(N,j){let rt=c.get(j);rt===void 0&&(rt=new WeakMap,c.set(j,rt));let ut=rt.get(N);ut===void 0&&(ut=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,ut,ut),rt.set(N,ut))}function mt(N,j,rt){let Mt=c.get(j).get(N);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,it={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,b=null,T=null,w=null,g=null,v=new Et(0,0,0),A=0,M=!1,C=null,D=null,L=null,F=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:xe,getBoundFramebuffer:Gt,drawBuffers:Qt,useProgram:fe,setBlending:ct,setMaterial:It,setFlipSided:yt,setCullFace:te,setLineWidth:zt,setPolygonOffset:ae,setScissorTest:de,activeTexture:ye,bindTexture:k,unbindTexture:tn,compressedTexImage2D:le,compressedTexImage3D:Ce,texImage2D:W,texImage3D:st,pixelStorei:pt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:mt,texStorage2D:I,texStorage3D:E,texSubImage2D:dt,texSubImage3D:We,compressedTexSubImage2D:Xt,compressedTexSubImage3D:$t,scissor:xt,viewport:Q,reset:Pt}}function E2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return m?new OffscreenCanvas(I,E):ca("canvas")}function y(I,E,W){let st=1,et=$t(I);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(st*et.width),xt=Math.floor(st*et.height);f===void 0&&(f=x(pt,xt));let Q=E?x(pt,xt):f;return Q.width=pt,Q.height=xt,Q.getContext("2d").drawImage(I,0,0,pt,xt),Wt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+xt+")."),Q}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function S(I){return I.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,E,W,st,et,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),W===i.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),W===i.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),W===i.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let tt=pt?la:me.getTransfer(et);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),W===i.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(I,E){let W;return I?E===null||E===bi||E===cr?W=i.DEPTH24_STENCIL8:E===Ln?W=i.DEPTH32F_STENCIL8:E===ro&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===cr?W=i.DEPTH_COMPONENT24:E===Ln?W=i.DEPTH_COMPONENT32F:E===ro&&(W=i.DEPTH_COMPONENT16),W}function v(I,E){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==He&&I.minFilter!==sn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),_.register(I,E,E)}function M(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function C(I){L(I.target)}function D(I){F(I.target)}function L(I){I.removeEventListener("dispose",C),M(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",D),M(I),z(I)}function H(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):L(E))}p.clear(),u.clear()}function V(I){let E=n.get(I);if(E.__webglInit===void 0)return;let W=I.source,st=d.get(W);if(st){let et=st[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(I),Object.keys(st).length===0&&d.delete(W)}n.remove(I)}function P(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let W=I.source,st=d.get(W);delete st[E.__cacheKey],o.memory.textures--}function z(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&L(W),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let pt=0;pt<E.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(E.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=I.textures;for(let et=0,pt=st.length;et<pt;et++){let xt=n.get(st[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(I)}let O=0;function q(){O=0}function it(){return O}function lt(I){O=I}function Tt(){let I=O;return I>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function J(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function at(I,E){let W=n.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let st=I.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function At(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Ut(I,E){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function gt(I,E){let W=n.get(I);if(I.version>0&&W.__version!==I.version){It(W,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Ft={[zr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[nc]:i.MIRRORED_REPEAT},xe={[He]:i.NEAREST,[Pc]:i.NEAREST_MIPMAP_NEAREST,[gf]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Om]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Gt={[Hm]:i.NEVER,[Tf]:i.ALWAYS,[Gm]:i.LESS,[Sf]:i.LEQUAL,[Vm]:i.EQUAL,[wf]:i.GEQUAL,[Wm]:i.GREATER,[Xm]:i.NOTEQUAL};function Qt(I,E){let W=E.magFilter,st=E.minFilter;if(E.type===Ln&&E.format!==Ui&&E.format!==zi&&t.has("OES_texture_float_linear")===!1&&((W!==He||st!==He&&st!==Pc)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=He,st=st!==He&&st!==sn&&E.mipmaps.length>0?Pc:He),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xe[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xe[st]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==gf&&E.minFilter!==ki||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function fe(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),A(E));let st=E.source,et=d.get(st);et===void 0&&(et={},d.set(st,et));let pt=J(E);if(pt!==I.__cacheKey){et[pt]===void 0&&(et[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[pt].usedTimes++;let xt=et[I.__cacheKey];xt!==void 0&&(et[I.__cacheKey].usedTimes--,xt.usedTimes===0&&P(E)),I.__cacheKey=pt,I.__webglTexture=et[pt].texture}return W}function K(I,E,W){return Math.floor(Math.floor(I/W)/E)}function ht(I,E,W,st){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,st,E.data);else{pt.sort((Pt,N)=>Pt.start-N.start);let xt=0;for(let Pt=1;Pt<pt.length;Pt++){let N=pt[xt],j=pt[Pt],rt=N.start+N.count,ut=K(j.start,E.width,4),Mt=K(N.start,E.width,4);j.start<=rt+1&&ut===Mt&&K(j.start+j.count-1,E.width,4)===ut?N.count=Math.max(N.count,j.start+j.count-N.start):(++xt,pt[xt]=j)}pt.length=xt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Pt=0,N=pt.length;Pt<N;Pt++){let j=pt[Pt],rt=Math.floor(j.start/4),ut=Math.ceil(j.count/4),Mt=rt%E.width,St=Math.floor(rt/E.width),Zt=ut,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Zt,ot,W,st,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ct(I,E,W){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let et=fe(I,E),pt=E.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+W);let xt=n.get(pt);if(pt.version!==xt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=me.getPrimaries(me.workingColorSpace),ne=E.colorSpace===is?null:me.getPrimaries(E.colorSpace),Bt=E.colorSpace===is||ot===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=y(E.image,!1,s.maxTextureSize);tt=Xt(E,tt);let mt=r.convert(E.format,E.colorSpace),Pt=r.convert(E.type),N=w(E.internalFormat,mt,Pt,E.normalized,E.colorSpace,E.isVideoTexture);Qt(st,E);let j,rt=E.mipmaps,ut=E.isVideoTexture!==!0,Mt=xt.__version===void 0||et===!0,St=pt.dataReady,Zt=v(E,tt);if(E.isDepthTexture)N=g(E.format===zi,E.type),Mt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Pt,null));else if(E.isDataTexture)if(rt.length>0){ut&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,rt[0].width,rt[0].height);for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],ut?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,Pt,j.data):e.texImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,mt,Pt,j.data);E.generateMipmaps=!1}else ut?(Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,tt.width,tt.height),St&&ht(E,tt,mt,Pt)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Pt,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ut&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,rt[0].width,rt[0].height,tt.depth);for(let ot=0,ne=rt.length;ot<ne;ot++)if(j=rt[ot],E.format!==ci)if(mt!==null)if(ut){if(St)if(E.layerUpdates.size>0){let Bt=Lf(j.width,j.height,E.format,E.type);for(let wt of E.layerUpdates){let ie=j.data.subarray(wt*Bt/j.data.BYTES_PER_ELEMENT,(wt+1)*Bt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,wt,j.width,j.height,1,mt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,tt.depth,mt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,j.width,j.height,tt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,tt.depth,mt,Pt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,j.width,j.height,tt.depth,0,mt,Pt,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ut&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,rt[0].width,rt[0].height);for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],E.format!==ci?mt!==null?ut?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,Pt,j.data):e.texImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,mt,Pt,j.data)}else if(E.isDataArrayTexture)if(ut){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,tt.width,tt.height,tt.depth),St)if(E.layerUpdates.size>0){let ot=Lf(tt.width,tt.height,E.format,E.type);for(let ne of E.layerUpdates){let Bt=tt.data.subarray(ne*ot/tt.data.BYTES_PER_ELEMENT,(ne+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,tt.width,tt.height,1,mt,Pt,Bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Pt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,mt,Pt,tt.data);else if(E.isData3DTexture)ut?(Mt&&e.texStorage3D(i.TEXTURE_3D,Zt,N,tt.width,tt.height,tt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Pt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,mt,Pt,tt.data);else if(E.isFramebufferTexture){if(Mt)if(ut)e.texStorage2D(i.TEXTURE_2D,Zt,N,tt.width,tt.height);else{let ot=tt.width,ne=tt.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,N,ot,ne,0,mt,Pt,null),ot>>=1,ne>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ot){ot.appendChild(tt),u.add(E),ot.onpaint=ie=>{let en=ie.changedElements;for(let di of u)en.includes(di.image)&&(di.needsUpdate=!0)},ot.requestPaint();return}let ne;try{ne=ot.getElementImageDefaultSize(tt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ot.requestPaint();return}let Bt=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(Bt===0||wt===0)return;(Mt||I.__width!==Bt||I.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Bt,I.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Bt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&Mt){let ot=$t(rt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,N,ot.width,ot.height)}for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],ut?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,mt,Pt,j):e.texImage2D(i.TEXTURE_2D,ot,N,mt,Pt,j);E.generateMipmaps=!1}else if(ut){if(Mt){let ot=$t(tt);e.texStorage2D(i.TEXTURE_2D,Zt,N,ot.width,ot.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Pt,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Pt,tt);S(E)&&E.mipmapsAutoUpdate===!0&&b(st),xt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function It(I,E,W){if(E.image.length!==6)return;let st=fe(I,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let pt=n.get(et);if(et.version!==pt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let xt=me.getPrimaries(me.workingColorSpace),Q=E.colorSpace===is?null:me.getPrimaries(E.colorSpace),tt=E.colorSpace===is||xt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=E.isCompressedTexture||E.image[0].isCompressedTexture,Pt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!mt&&!Pt?N[wt]=y(E.image[wt],!0,s.maxCubemapSize):N[wt]=Pt?E.image[wt].image:E.image[wt],N[wt]=Xt(E,N[wt]);let j=N[0],rt=r.convert(E.format,E.colorSpace),ut=r.convert(E.type),Mt=w(E.internalFormat,rt,ut,E.normalized,E.colorSpace),St=E.isVideoTexture!==!0,Zt=pt.__version===void 0||st===!0,ot=et.dataReady,ne=v(E,j);Qt(i.TEXTURE_CUBE_MAP,E);let Bt;if(E.isDepthTexture){if(Mt=g(E.format===zi,E.type),Zt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,j.width,j.height,0,rt,ut,null)}else if(mt){St&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,j.width,j.height);for(let wt=0;wt<6;wt++){Bt=N[wt].mipmaps;for(let ie=0;ie<Bt.length;ie++){let en=Bt[ie];E.format!==ci?rt!==null?St?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,en.width,en.height,rt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,en.width,en.height,0,en.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,en.width,en.height,rt,ut,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,en.width,en.height,0,rt,ut,en.data)}}}else{if(Bt=E.mipmaps,St&&Zt){Bt.length>0&&ne++;let wt=$t(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Pt){St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,rt,ut,N[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,N[wt].width,N[wt].height,0,rt,ut,N[wt].data);for(let ie=0;ie<Bt.length;ie++){let di=Bt[ie].image[wt].image;St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,di.width,di.height,rt,ut,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,di.width,di.height,0,rt,ut,di.data)}}else{St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ut,N[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,rt,ut,N[wt]);for(let ie=0;ie<Bt.length;ie++){let en=Bt[ie];St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,rt,ut,en.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,rt,ut,en.image[wt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),pt.__version=et.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function yt(I,E,W,st,et,pt){let xt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=w(W.internalFormat,xt,Q,W.normalized,W.colorSpace),mt=n.get(E),Pt=n.get(W);if(Pt.__renderTarget=E,!mt.__hasExternalTextures){let N=Math.max(1,E.width>>pt),j=Math.max(1,E.height>>pt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,tt,N,j,E.depth,0,xt,Q,null):e.texImage2D(et,pt,tt,N,j,0,xt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Pt.__webglTexture,0,Ce(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Pt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let st=E.depthTexture,et=st&&st.isDepthTexture?st.type:null,pt=g(E.stencilBuffer,et),xt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),pt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,pt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,I)}else{let st=E.textures;for(let et=0;et<st.length;et++){let pt=st[et],xt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),tt=w(pt.internalFormat,xt,Q,pt.normalized,pt.colorSpace);dt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),tt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,E,W){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let pt=st?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||pt.width!==E.width||pt.height!==E.height)&&(pt.width=E.width,pt.height=E.height,E.depthTexture.needsUpdate=!0),st?gt(E.depthTexture,0):at(E.depthTexture,0);let xt=et.__webglTexture,Q=Ce(E),tt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=E.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ui)dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else if(E.depthTexture.format===zi)dt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let E=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=st}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)zt(E.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],I,0):zt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),te(E.__webglDepthbuffer[st],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),te(E.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,E,W){let st=n.get(I);E!==void 0&&yt(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ae(I)}function ye(I){let E=I.texture,W=n.get(I),st=n.get(E);I.addEventListener("dispose",D),A(I);let et=I.textures,pt=I.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,o.memory.textures++),pt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Q=0,tt=et.length;Q<tt;Q++){let mt=n.get(et[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&dt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let mt=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),N=w(tt.internalFormat,mt,Pt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),j=Ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),te(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)yt(W.__webglFramebuffer[Q][tt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else yt(W.__webglFramebuffer[Q],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,tt=et.length;Q<tt;Q++){let mt=et[Q],Pt=n.get(mt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Pt.__webglTexture),Qt(N,mt),yt(W.__webglFramebuffer,I,mt,i.COLOR_ATTACHMENT0+Q,N,0),S(mt)&&b(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),Qt(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)yt(W.__webglFramebuffer[tt],I,E,i.COLOR_ATTACHMENT0,Q,tt);else yt(W.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Q,0);S(E)?b(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function k(I){let E=I.textures;for(let W=0,st=E.length;W<st;W++){let et=E[W];if(S(et)&&et.mipmapsAutoUpdate===!0){let pt=T(I),xt=n.get(et).__webglTexture;e.bindTexture(pt,xt),b(pt),e.unbindTexture()}}}let tn=[];function le(I){if(I.samples>0){if(dt(I)===!1){let E=I.textures,W=I.width,st=I.height,et=i.COLOR_BUFFER_BIT,pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(I),Q=E.length>1;if(Q)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Pt=n.get(E[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,et,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Pt=n.get(E[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Xt(I,E){let W=I.colorSpace,st=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==aa&&W!==is&&(me.getTransfer(W)===Ee?(st!==ci||et!==Xn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),E}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=lt,this.setTexture2D=at,this.setTexture2DArray=At,this.setTexture3D=Ut,this.setTextureCube=gt,this.rebindTextures=de,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=dt,this.dispose=H}function A2(i,t){function e(n,s=is){let r,o=me.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===_f)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===bf)return i.RGB;if(n===ci)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===oo)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Ha||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gc||n===Vc)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===fh||n===Ga||n===dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C2=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:R2,fragmentShader:C2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Yf,x={},y=e.getContextAttributes(),S=null,b=null,T=[],w=[],g=new nt,v=null,A=null,M=new Cn;M.viewport=new ve;let C=new Cn;C.viewport=new ve;let D=[M,C],L=new Cc,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=T[J];return at===void 0&&(at=new Wr,T[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=T[J];return at===void 0&&(at=new Wr,T[J]=at),at.getGripSpace()},this.getHand=function(J){let at=T[J];return at===void 0&&(at=new Wr,T[J]=at),at.getHandSpace()};function V(J){let at=w.indexOf(J.inputSource);if(at===-1)return;let At=T[at];At!==void 0&&(At.update(J.inputSource,J.frame,c||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let J=0;J<T.length;J++){let at=w[J];at!==null&&(w[J]=null,T[J].disconnect(at))}F=null,H=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),A!==null){let J=A.camera;J.fov=A.fov,J.zoom=A.zoom,J.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?zi:Ui,Ut=y.stencil?cr:bi);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Je(f.textureWidth,f.textureHeight,{format:ci,type:Xn,depthTexture:new ts(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Je(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(J){for(let at=0;at<J.removed.length;at++){let At=J.removed[at],Ut=w.indexOf(At);Ut>=0&&(w[Ut]=null,T[Ut].disconnect(At))}for(let at=0;at<J.added.length;at++){let At=J.added[at],Ut=w.indexOf(At);if(Ut===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=w.length){w.push(At),Ut=Ft;break}else if(w[Ft]===null){w[Ft]=At,Ut=Ft;break}if(Ut===-1)break}let gt=T[Ut];gt&&gt.connect(At)}}function O(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(At=m.depthFar)),L.near=C.near=M.near=at,L.far=C.far=M.far=At,(F!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=J.layers.mask|6,M.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ut=J.parent,gt=L.cameras;O(L,Ut);for(let Ft=0;Ft<gt.length;Ft++)O(gt[Ft],Ut);L.projectionMatrix.copy(M.projectionMatrix),L.projectionMatrixInverse.copy(M.projectionMatrixInverse),A===null&&J.isPerspectiveCamera&&(A={camera:J,fov:J.fov,zoom:J.zoom}),q(J,L,Ut)};function q(J,at,At){At===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let it=null;function lt(J,at){if(h=at.getViewerPose(c||o),p=at,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ut=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let Gt=0;Gt<At.length;Gt++){let Qt=At[Gt],fe=null;if(d!==null)fe=d.getViewport(Qt);else{let ht=u.getViewSubImage(f,Qt);fe=ht.viewport,Gt===0&&(t.setRenderTargetTextures(b,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(b))}let K=D[Gt];K===void 0&&(K=new Cn,K.layers.enable(Gt),K.viewport=new ve,D[Gt]=K),K.matrix.fromArray(Qt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Qt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(K)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Gt=u.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let Qt=At[Gt].camera;if(Qt){let fe=x[Qt];fe||(fe=new ya,x[Qt]=fe);let K=u.getCameraImage(Qt);fe.sourceTexture=K}}}}for(let At=0;At<T.length;At++){let Ut=w[At],gt=T[At];Ut!==null&&gt!==void 0&&gt.update(Ut,at,c||o)}it&&it(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Tt=new A0;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},I2=new Kt,O0=new jt;O0.set(-1,0,0,0,1,0,0,0,1);function P2(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Cf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Mn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Mn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(I2.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(O0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L2(i,t,e,n){let s={},r={};function o(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,S){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,g=b.length;w<g;w++){let v=b[w];if(Array.isArray(v))for(let A=0,M=v.length;A<M;A++)h(v[A],w,A,T);else h(v,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,b,T){if(f(y,S,b,T)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let v=0;for(let A=0;A<g.length;A++){let M=g[A],C=_(M,!0);u(M,y.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function f(y,S,b,T){let w=y.value,g=S+"_"+b;if(Array.isArray(w)){T[g]===void 0&&(T[g]=[]);let v=T[g],A=!1;for(let M=0;M<w.length;M++)d(w[M],v,M)===!0&&(A=!0);return A}return d(w,T,g)}function d(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let T=S[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let S=y.uniforms,b=0,T=16;for(let g=0,v=S.length;g<v;g++){let A=Array.isArray(S[g])?S[g]:[S[g]];for(let M=0,C=A.length;M<C;M++){let D=A[M],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(S[g])||Array.isArray(D.value),H=b;for(let P=0,z=L.length;P<z;P++){let O=L[P],q=_(O,F),it=b%T,lt=it%q.boundary,Tt=it+lt;b+=lt,Tt!==0&&T-Tt<q.storage&&(b+=T-Tt),P===0&&(H=b),b+=q.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((b-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=b%T;return w>0&&(b+=T-w),y.__size=b,y.__cache={},this}function _(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var D2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function N2(){return Hi===null&&(Hi=new Mi(D2,16,16,Ls,hn),Hi.name="DFG_LUT",Hi.minFilter=sn,Hi.magFilter=sn,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Mh=class{constructor(t={}){let{canvas:e=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Oc,Fc,Uc]),x=new Set([Xn,bi,ro,cr,Dc,Nc]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,g=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1,D=null,L=null,F=null,H=null;this._outputColorSpace=yn;let V=0,P=0,z=null,O=-1,q=null,it=new ve,lt=new ve,Tt=null,J=new Et(0),at=0,At=e.width,Ut=e.height,gt=1,Ft=null,xe=null,Gt=new ve(0,0,At,Ut),Qt=new ve(0,0,At,Ut),fe=!1,K=new ws,ht=new lc,ct=!1,It=!1,yt=new Kt,te=new U,zt=new ve,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ye(){return z===null?gt:1}let k=n;function tn(R,B){return e.getContext(R,B)}let le,Ce,dt,We,Xt,$t,I,E,W,st,et,pt,xt,Q,tt,mt,Pt,N,j,rt,ut,Mt,St;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let B="webgl2";if(k=tn(B,R),k===null)throw tn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+R.message),R}function Zt(){le=new Xy(k),le.init(),ut=new A2(k,le),Ce=new Ny(k,le,t,ut),dt=new T2(k,le),Ce.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),We=new Zy(k),Xt=new u2,$t=new E2(k,le,dt,Xt,Ce,ut,We),I=new Wy(M),E=new Yx(k),Mt=new Ly(k,E),W=new qy(k,E,We,Mt),st=new $y(k,W,E,Mt,We),N=new Jy(k,Ce,$t),tt=new Uy(Xt),et=new h2(M,I,le,Ce,Mt,tt),pt=new P2(M,Xt),xt=new d2,Q=new v2(le),Pt=new Py(M,I,dt,st,p,l),mt=new w2(M,st,Ce),St=new L2(k,We,Ce,dt),j=new Dy(k,le,We),rt=new Yy(k,le,We),We.programs=et.programs,M.capabilities=Ce,M.extensions=le,M.properties=Xt,M.renderLists=xt,M.shadowMap=mt,M.state=dt,M.info=We}_!==Xn&&(A=new jy(_,e.width,e.height,a,s,r));let ot=new Zf(M,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(R){R===void 0||R===gt||(gt=R,this.setSize(At,Ut,!1))},this.getSize=function(R){return R.set(At,Ut)},this.setSize=function(R,B,Z=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Ut=B,e.width=Math.floor(R*gt),e.height=Math.floor(B*gt),Z===!0&&(e.style.width=R+"px",e.style.height=B+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(At*gt,Ut*gt).floor()},this.setDrawingBufferSize=function(R,B,Z){At=R,Ut=B,gt=Z,e.width=Math.floor(R*Z),e.height=Math.floor(B*Z),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(_===Xn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(it)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,B,Z,X){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,B,Z,X),dt.viewport(it.copy(Gt).multiplyScalar(ye()).round())},this.getScissor=function(R){return R.copy(Qt)},this.setScissor=function(R,B,Z,X){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,B,Z,X),dt.scissor(lt.copy(Qt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){dt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){Ft=R},this.setTransparentSort=function(R){xe=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Z=!0){let X=0;if(R){let Y=!1;if(z!==null){let _t=z.texture.format;Y=m.has(_t)}if(Y){let _t=z.texture.type,Dt=x.has(_t),vt=Pt.getClearColor(),Rt=Pt.getClearAlpha(),Vt=vt.r,Jt=vt.g,pe=vt.b;Dt?(y[0]=Vt,y[1]=Jt,y[2]=pe,y[3]=Rt,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=Vt,S[1]=Jt,S[2]=pe,S[3]=Rt,k.clearBufferiv(k.COLOR,0,S))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),A!==null&&A.dispose(),Pt.dispose(),xt.dispose(),Q.dispose(),$t.dispose(),Xt.dispose(),I.dispose(),st.dispose(),W.dispose(),Mt.dispose(),St.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",pp),ot.removeEventListener("sessionend",mp),Vs.stop()};function ne(R){R.preventDefault(),ha("WebGLRenderer: Context Lost."),C=!0}function Bt(){ha("WebGLRenderer: Context Restored."),C=!1;let R=We.autoReset,B=mt.enabled,Z=mt.autoUpdate,X=mt.needsUpdate,Y=mt.type;Zt(),We.autoReset=R,mt.enabled=B,mt.autoUpdate=Z,mt.needsUpdate=X,mt.type=Y}function wt(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let B=R.target;B.removeEventListener("dispose",ie),en(B)}function en(R){di(R),Xt.remove(R)}function di(R){let B=Xt.get(R).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,X,Y,_t){B===null&&(B=ae);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=E1(R,B,Z,X,Y);dt.setMaterial(X,Dt);let Rt=Z.index,Vt=1;if(X.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;Vt=2}let Jt=Z.drawRange,pe=Z.attributes.position,Ot=Jt.start*Vt,ce=(Jt.start+Jt.count)*Vt;_t!==null&&(Ot=Math.max(Ot,_t.start*Vt),ce=Math.min(ce,(_t.start+_t.count)*Vt)),Rt!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,Rt.count)):pe!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,pe.count));let Xe=ce-Ot;if(Xe<0||Xe===1/0)return;Mt.setup(Y,X,vt,Z,Rt);let Pe,Ie=j;if(Rt!==null&&(Pe=E.get(Rt),Ie=rt,Ie.setIndex(Pe)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*ye()),Ie.setMode(k.LINES)):Ie.setMode(k.TRIANGLES);else if(Y.isLine){let Tn=X.linewidth;Tn===void 0&&(Tn=1),dt.setLineWidth(Tn*ye()),Y.isLineSegments?Ie.setMode(k.LINES):Y.isLineLoop?Ie.setMode(k.LINE_LOOP):Ie.setMode(k.LINE_STRIP)}else Y.isPoints?Ie.setMode(k.POINTS):Y.isSprite&&Ie.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Tn=Y._multiDrawStarts,Nt=Y._multiDrawCounts,On=Y._multiDrawCount,Se=Rt?E.get(Rt).bytesPerElement:1,Ws=Xt.get(X).currentProgram.getUniforms();for(let En=0;En<On;En++)Ws.setValue(k,"_gl_DrawID",En),Ie.render(Tn[En]/Se,Nt[En])}else if(Y.isInstancedMesh)Ie.renderInstances(Ot,Xe,Y.count);else if(Z.isInstancedBufferGeometry){let Tn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,Tn);Ie.renderInstances(Ot,Xe,Nt)}else Ie.render(Ot,Xe)};function dp(R,B,Z,X){D!==null&&R.isNodeMaterial&&D.setObject(X,R),ct===!0&&tt.setState(R,Z,!1),R.transparent===!0&&R.side===Be&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Xo(R,B,X),R.side=Is,R.needsUpdate=!0,Xo(R,B,X),R.side=Be):Xo(R,B,X)}this.compile=function(R,B,Z=null){Z===null&&(Z=R),D!==null&&D.renderStart(R,B,Z),w=Q.get(Z),w.init(B),v.push(w),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),R!==Z&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),It=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,It),ct===!0&&tt.setGlobalState(this.clippingPlanes,B),D!==null&&mt.render(w.state.shadowsArray,Z,B);let X=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let vt=_t[Dt];dp(vt,Z,B,Y),X.add(vt)}else dp(_t,Z,B,Y),X.add(_t)}),w=v.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(R,B,Z=null){let X=this.compile(R,B,Z);return new Promise(Y=>{function _t(){if(X.forEach(function(Dt){let Rt=Xt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Dt)}),X.size===0){Y(R);return}setTimeout(_t,10)}le.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let uu=null;function w1(R){uu&&uu(R)}function pp(){Vs.stop()}function mp(){Vs.start()}let Vs=new A0;Vs.setAnimationLoop(w1),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(R){uu=R,ot.setAnimationLoop(R),R===null?Vs.stop():Vs.start()},ot.addEventListener("sessionstart",pp),ot.addEventListener("sessionend",mp),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,B);let Z=ot.enabled===!0&&ot.isPresenting===!0,X=A!==null&&(z===null||Z)&&A.begin(M,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,B,z),w=Q.get(R,v.length),w.init(B),w.state.textureUnits=$t.getTextureUnits(),v.push(w),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ht.setFromArrayCamera(B):K.setFromProjectionMatrix(yt,ri,B.reversedDepth),It=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,It),T=xt.get(R,g.length),T.init(),g.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Dt=M.xr.getDepthSensingMesh();Dt!==null&&fu(Dt,B,-1/0,M.sortObjects)}fu(R,B,0,M.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),M.sortObjects===!0&&T.sort(Ft,xe),de=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,de&&Pt.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ct===!0&&tt.beginShadows();let Y=w.state.shadowsArray;if(mt.render(Y,R,B),ct===!0&&tt.endShadows(),(X&&A.hasRenderPass())===!1){let Dt=T.opaque,vt=T.transmissive;if(w.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(vt.length>0)for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){let pe=Rt[Vt];xp(Dt,vt,R,pe)}de&&Pt.render(R);for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){let pe=Rt[Vt];gp(T,R,pe,pe.viewport)}}else vt.length>0&&xp(Dt,vt,R,B),de&&Pt.render(R),gp(T,R,B)}z!==null&&P===0&&($t.updateMultisampleRenderTarget(z),$t.updateRenderTargetMipmap(z)),X&&A.end(M),R.isScene===!0&&R.onAfterRender(M,R,B),Mt.resetDefaultState(),O=-1,q=null,v.pop(),v.length>0?(w=v[v.length-1],$t.setTextureUnits(w.state.textureUnits),ct===!0&&tt.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,D!==null&&D.renderEnd()};function fu(R,B,Z,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Dt=B.isArrayCamera?ht:K;if(!R.frustumCulled||R.intersectsFrustum(Dt)){X&&zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);let vt=st.update(R),Rt=R.material;Rt.visible&&T.push(R,vt,Rt,Z,zt.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Dt=B.isArrayCamera?ht:K;if(!R.frustumCulled||R.intersectsFrustum(Dt)){let vt=st.update(R),Rt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),zt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Rt)){let Vt=vt.groups;for(let Jt=0,pe=Vt.length;Jt<pe;Jt++){let Ot=Vt[Jt],ce=Rt[Ot.materialIndex];ce&&ce.visible&&T.push(R,vt,ce,Z,zt.z,Ot,B)}}else Rt.visible&&T.push(R,vt,Rt,Z,zt.z,null,B)}}}let _t=R.children;for(let Dt=0,vt=_t.length;Dt<vt;Dt++)fu(_t[Dt],B,Z,X)}function gp(R,B,Z,X){let{opaque:Y,transmissive:_t,transparent:Dt}=R;w.setupLightsView(Z),ct===!0&&tt.setGlobalState(M.clippingPlanes,Z),X&&dt.viewport(it.copy(X)),Y.length>0&&dl(Y,B,Z),_t.length>0&&dl(_t,B,Z),Dt.length>0&&dl(Dt,B,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function xp(R,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ot=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Je(1,1,{generateMipmaps:!0,type:Ot?hn:Xn,minFilter:ki,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let _t=w.state.transmissionRenderTarget[X.id],Dt=X.viewport||it;_t.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let vt=M.getRenderTarget(),Rt=M.getActiveCubeFace(),Vt=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(J),at=M.getClearAlpha(),at<1&&M.setClearColor(16777215,.5),M.clear(),de&&Pt.render(Z);let Jt=M.toneMapping;M.toneMapping=li;let pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),ct===!0&&tt.setGlobalState(M.clippingPlanes,X),dl(R,Z,X),$t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,Xe=B.length;ce<Xe;ce++){let Pe=B[ce],{object:Ie,geometry:Tn,material:Nt,group:On}=Pe;if(Nt.side===Be&&Ie.layers.test(X.layers)){let Se=Nt.side;Nt.side=Mn,Nt.needsUpdate=!0,_p(Ie,Z,X,Tn,Nt,On),Nt.side=Se,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&($t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t))}M.setRenderTarget(vt,Rt,Vt),M.setClearColor(J,at),pe!==void 0&&(X.viewport=pe),M.toneMapping=Jt}function dl(R,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,_t=R.length;Y<_t;Y++){let Dt=R[Y],{object:vt,geometry:Rt,group:Vt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&X!==null&&(Jt=X),vt.layers.test(Z.layers)&&_p(vt,B,Z,Rt,Jt,Vt)}}function _p(R,B,Z,X,Y,_t){D!==null&&Y.isNodeMaterial&&D.setObject(R,Y),R.onBeforeRender(M,B,Z,X,Y,_t),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(M,B,Z,X,R,_t),Y.transparent===!0&&Y.side===Be&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,M.renderBufferDirect(Z,B,X,Y,R,_t),Y.side=Is,Y.needsUpdate=!0,M.renderBufferDirect(Z,B,X,Y,R,_t),Y.side=Be):M.renderBufferDirect(Z,B,X,Y,R,_t),R.onAfterRender(M,B,Z,X,Y,_t)}function vp(R){let B=0;for(let Z of R)Z.texture!==null&&B++;return B}function Xo(R,B,Z){B.isScene!==!0&&(B=ae);let X=Xt.get(R),Y=w.state.lights,_t=w.state.shadowsArray,Dt=Y.state.version,vt=et.getParameters(R,Y.state,_t,B,Z,w.state.lightProbeGridArray),Rt=et.getProgramCacheKey(vt),Vt=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=I.get(R.envMap||X.environment,Jt),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",ie),Vt=new Map,X.programs=Vt,X.programVariants=new Map);let pe=Vt.get(Rt);if(pe!==void 0){if(X.currentProgram===pe&&X.lightsStateVersion===Dt)return Mp(R,vt),pe}else vt.uniforms=et.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,Z,vt),R.onBeforeCompile(vt,M),pe=et.acquireProgram(vt,Rt),Vt.set(Rt,pe),X.uniforms=vt.uniforms;let Ot=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),Mp(R,vt),X.needsLights=R1(R),X.lightsStateVersion=Dt,X.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=vp(w.state.lightProbeGridArray),X.currentProgram=pe,X.uniformsList=null,pe}function T1(R,B,Z,X,Y){let _t=Xt.get(R),Dt=_t.currentProgram.id+","+X+","+Y,vt=_t.programVariants.get(Dt);return vt===void 0?(vt=Xo(R,B,Z),_t.programVariants.set(Dt,vt)):(_t.currentProgram=vt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=Y),vt}function yp(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=ao.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Mp(R,B){let Z=Xt.get(R);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function E1(R,B,Z,X,Y){B.isScene!==!0&&(B=ae),$t.resetTextureUnits();let _t=B.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,vt=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:me.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Vt=I.get(X.envMap||Dt,Rt),Jt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pe=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Xe=!!Z.morphAttributes.color,Pe=li;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pe=M.toneMapping);let Ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tn=Ie!==void 0?Ie.length:0,Nt=Xt.get(X),On=w.state.lights;if(ct===!0&&(It===!0||R!==q)){let Fe=R===q&&X.id===O;tt.setState(X,R,Fe)}let Se=!1,Ws=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==On.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Vt||X.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==pe||Nt.morphTargets!==Ot||Nt.morphNormals!==ce||Nt.morphColors!==Xe||Nt.morphTargetsCount!==Tn||Nt.numLightProbeGrids!==vp(w.state.lightProbeGridArray)?Se=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Pe)&&(Ws=!0):(Se=!0,Nt.__version=X.version);let En=Nt.currentProgram;(Se===!0||Ws===!0)&&(En=Ws===!0?T1(X,B,Y,vt,Pe):Xo(X,B,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,En,Nt));let pl=!1,xs=!1,Xs=!1,_e=En.getUniforms(),gn=Nt.uniforms;if(dt.useProgram(En.program)&&(pl=!0,xs=!0,Xs=!0),X.id!==O&&(O=X.id,xs=!0),pl||q!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",R.projectionMatrix),_e.setValue(k,"viewMatrix",R.matrixWorldInverse);let cn=_e.map.cameraPosition;cn!==void 0&&cn.setValue(k,te.setFromMatrixPosition(R.matrixWorld)),Ce.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,xs=!0,Xs=!0)}if(Nt.needsLights&&(On.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",On.state.sunShadowMap,$t),On.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",On.state.directionalShadowMap,$t),On.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",On.state.spotShadowMap,$t),On.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",On.state.pointShadowMap,$t)),Y.isSkinnedMesh){_e.setOptional(k,Y,"bindMatrix"),_e.setOptional(k,Y,"bindMatrixInverse");let Fe=Y.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(k,"boneTexture",Fe.boneTexture,$t))}Y.isBatchedMesh&&(_e.setOptional(k,Y,"batchingTexture"),_e.setValue(k,"batchingTexture",Y._matricesTexture,$t),_e.setOptional(k,Y,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",Y._indirectTexture,$t),_e.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",Y._colorsTexture,$t));let pi=Z.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&N.update(Y,Z,En),(xs||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,_e.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(gn.envMapIntensity.value=B.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=N2()),xs){if(_e.setValue(k,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&A1(gn,Xs),_t&&X.fog===!0&&pt.refreshFogUniforms(gn,_t),pt.refreshMaterialUniforms(gn,X,gt,Ut,w.state.transmissionRenderTarget[R.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Fe=b,cn=0;for(let Ii of w.state.lightProbeGridArray)Ii.texture!==null&&(Fe.textures[cn]=Ii.texture,Fe.min[cn]=Ii.boundingBox.min,Fe.max[cn]=Ii.boundingBox.max,Fe.resolution[cn]=Ii.resolution,Fe.intensity[cn]=Ii.intensity,cn++);for(let Ii in Fe)Fe[Ii].length=cn;gn.probesSH.value=Fe.textures,gn.probesMin.value=Fe.min,gn.probesMax.value=Fe.max,gn.probesResolution.value=Fe.resolution,gn.probesIntensity.value=Fe.intensity}ao.upload(k,yp(Nt),gn,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ao.upload(k,yp(Nt),gn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(k,"center",Y.center),_e.setValue(k,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(k,"normalMatrix",Y.normalMatrix),_e.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Fe=X.uniformsGroups;for(let cn=0,Ii=Fe.length;cn<Ii;cn++){let Sp=Fe[cn];St.update(Sp,En),St.bind(Sp,En)}}return En}function A1(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function R1(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,B,Z){let X=Xt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(R.texture).__webglTexture=B,Xt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Z=Xt.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Z=0){z=R,V=B,P=Z;let X=null,Y=!1,_t=!1;if(R){let vt=Xt.get(R);if(vt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(R.viewport),lt.copy(R.scissor),Tt=R.scissorTest,dt.viewport(it),dt.scissor(lt),dt.setScissorTest(Tt),O=-1;return}else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(vt.__hasExternalTextures)$t.rebindTextures(R,Xt.get(R.texture).__webglTexture,Xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(vt.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let Rt=R.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Vt=Xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?X=Vt[B][Z]:X=Vt[B],Y=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?X=Xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?X=Vt[Z]:X=Vt,it.copy(R.viewport),lt.copy(R.scissor),Tt=R.scissorTest}else it.copy(Gt).multiplyScalar(gt).round(),lt.copy(Qt).multiplyScalar(gt).round(),Tt=fe;if(Z!==0&&(X=L),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&dt.drawBuffers(R,X),dt.viewport(it),dt.scissor(lt),dt.setScissorTest(Tt),Y){let vt=Xt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,Z)}else if(_t){let vt=B;for(let Rt=0;Rt<R.textures.length;Rt++){let Vt=Xt.get(R.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,Z,vt)}}else if(R!==null&&Z!==0){let vt=Xt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,Z)}O=-1};function bp(R){let B=Xt.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Ce.textureFormatReadable(R.format),B.__typeReadable=Ce.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Z,X,Y,_t,Dt,vt=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let Jt=R.textures[vt],pe=Jt.format,Ot=Jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let ce=bp(Jt);if(ce.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-Y&&k.readPixels(B,Z,X,Y,ut.convert(pe),ut.convert(Ot),_t)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,B,Z,X,Y,_t,Dt,vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(B>=0&&B<=R.width-X&&Z>=0&&Z<=R.height-Y){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let Jt=R.textures[vt],pe=Jt.format,Ot=Jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let ce=bp(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xe),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(B,Z,X,Y,ut.convert(pe),ut.convert(Ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);let Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Zm(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Xe),k.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(R.image.width*X),_t=Math.floor(R.image.height*X),Dt=B!==null?B.x:0,vt=B!==null?B.y:0;$t.setTexture2D(R,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Dt,vt,Y,_t),dt.unbindTexture()},this.copyTextureToTexture=function(R,B,Z=null,X=null,Y=0,_t=0){let Dt,vt,Rt,Vt,Jt,pe,Ot,ce,Xe,Pe=R.isCompressedTexture?R.mipmaps[_t]:R.image;if(Z!==null)Dt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,Jt=Z.min.y,pe=Z.isBox3?Z.min.z:0;else{let _e=Math.pow(2,-Y);Dt=Math.floor(R.width*_e),vt=Math.floor(R.height*_e),R.isDataArrayTexture?Rt=Pe.depth:R.isData3DTexture?Rt=Math.floor(Pe.depth*_e):Rt=1,Vt=0,Jt=0,pe=0}X!==null?(Ot=X.x,ce=X.y,Xe=X.z):(Ot=0,ce=0,Xe=0);let Ie=ut.convert(B.format),Tn=ut.convert(B.type),Nt;B.isData3DTexture?($t.setTexture3D(B,0),Nt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Nt=k.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Nt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let On=dt.getParameter(k.UNPACK_ROW_LENGTH),Se=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ws=dt.getParameter(k.UNPACK_SKIP_PIXELS),En=dt.getParameter(k.UNPACK_SKIP_ROWS),pl=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Pe.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pe.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let xs=R.isDataArrayTexture||R.isData3DTexture,Xs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let _e=Xt.get(R),gn=Xt.get(B),pi=Xt.get(_e.__renderTarget),Fe=Xt.get(gn.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,pi.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let cn=0;cn<Rt;cn++)xs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(R).__webglTexture,Y,pe+cn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(B).__webglTexture,_t,Xe+cn)),k.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+vt,Ot,ce,Ot+Dt,ce+vt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Xt.has(R)){let _e=Xt.get(R),gn=Xt.get(B);dt.bindFramebuffer(k.READ_FRAMEBUFFER,F),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let pi=0;pi<Rt;pi++)xs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,Y,pe+pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,Y),Xs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,_t,Xe+pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,_t),Y!==0?k.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+vt,Ot,ce,Ot+Dt,ce+vt,k.COLOR_BUFFER_BIT,k.NEAREST):Xs?k.copyTexSubImage3D(Nt,_t,Ot,ce,Xe+pi,Vt,Jt,Dt,vt):k.copyTexSubImage2D(Nt,_t,Ot,ce,Vt,Jt,Dt,vt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xs?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Nt,_t,Ot,ce,Xe,Dt,vt,Rt,Ie,Tn,Pe.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,_t,Ot,ce,Xe,Pe.width,Pe.height,Rt,Ie,Pe.data):k.texSubImage3D(Nt,_t,Ot,ce,Xe,Dt,vt,Rt,Ie,Tn,Pe):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Dt,vt,Ie,Tn,Pe.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Pe.width,Pe.height,Ie,Pe.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Dt,vt,Ie,Tn,Pe);dt.pixelStorei(k.UNPACK_ROW_LENGTH,On),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ws),dt.pixelStorei(k.UNPACK_SKIP_ROWS,En),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,pl),_t===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(R){Xt.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){V=0,P=0,z=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var uo=function(i,t){let s=i,r=qa[t],o=null,a=0,l=null,c=[],h={},u=function(g,v){a=s*4+17,o=(function(A){let M=new Array(A);for(let C=0;C<A;C+=1){M[C]=new Array(A);for(let D=0;D<A;D+=1)M[C][D]=null}return M})(a),f(0,0),f(a-7,0),f(0,a-7),_(),p(),x(g,v),s>=7&&m(g),l==null&&(l=b(s,r,c)),y(l,v)},f=function(g,v){for(let A=-1;A<=7;A+=1)if(!(g+A<=-1||a<=g+A))for(let M=-1;M<=7;M+=1)v+M<=-1||a<=v+M||(0<=A&&A<=6&&(M==0||M==6)||0<=M&&M<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=M&&M<=4?o[g+A][v+M]=!0:o[g+A][v+M]=!1)},d=function(){let g=0,v=0;for(let A=0;A<8;A+=1){u(!0,A);let M=Ns.getLostPoint(h);(A==0||g>M)&&(g=M,v=A)}return v},p=function(){for(let g=8;g<a-8;g+=1)o[g][6]==null&&(o[g][6]=g%2==0);for(let g=8;g<a-8;g+=1)o[6][g]==null&&(o[6][g]=g%2==0)},_=function(){let g=Ns.getPatternPosition(s);for(let v=0;v<g.length;v+=1)for(let A=0;A<g.length;A+=1){let M=g[v],C=g[A];if(o[M][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?o[M+D][C+L]=!0:o[M+D][C+L]=!1}},m=function(g){let v=Ns.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let M=!g&&(v>>A&1)==1;o[Math.floor(A/3)][A%3+a-8-3]=M}for(let A=0;A<18;A+=1){let M=!g&&(v>>A&1)==1;o[A%3+a-8-3][Math.floor(A/3)]=M}},x=function(g,v){let A=r<<3|v,M=Ns.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let D=!g&&(M>>C&1)==1;C<6?o[C][8]=D:C<8?o[C+1][8]=D:o[a-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!g&&(M>>C&1)==1;C<8?o[8][a-C-1]=D:C<9?o[8][15-C-1+1]=D:o[8][15-C-1]=D}o[a-8][8]=!g},y=function(g,v){let A=-1,M=a-1,C=7,D=0,L=Ns.getMaskFunction(v);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let H=0;H<2;H+=1)if(o[M][F-H]==null){let V=!1;D<g.length&&(V=(g[D]>>>C&1)==1),L(M,F-H)&&(V=!V),o[M][F-H]=V,C-=1,C==-1&&(D+=1,C=7)}if(M+=A,M<0||a<=M){M-=A,A=-A;break}}},S=function(g,v){let A=0,M=0,C=0,D=new Array(v.length),L=new Array(v.length);for(let P=0;P<v.length;P+=1){let z=v[P].dataCount,O=v[P].totalCount-z;M=Math.max(M,z),C=Math.max(C,O),D[P]=new Array(z);for(let Tt=0;Tt<D[P].length;Tt+=1)D[P][Tt]=255&g.getBuffer()[Tt+A];A+=z;let q=Ns.getErrorCorrectPolynomial(O),lt=Ya(D[P],q.getLength()-1).mod(q);L[P]=new Array(q.getLength()-1);for(let Tt=0;Tt<L[P].length;Tt+=1){let J=Tt+lt.getLength()-L[P].length;L[P][Tt]=J>=0?lt.getAt(J):0}}let F=0;for(let P=0;P<v.length;P+=1)F+=v[P].totalCount;let H=new Array(F),V=0;for(let P=0;P<M;P+=1)for(let z=0;z<v.length;z+=1)P<D[z].length&&(H[V]=D[z][P],V+=1);for(let P=0;P<C;P+=1)for(let z=0;z<v.length;z+=1)P<L[z].length&&(H[V]=L[z][P],V+=1);return H},b=function(g,v,A){let M=B0.getRSBlocks(g,v),C=k0();for(let L=0;L<A.length;L+=1){let F=A[L];C.put(F.getMode(),4),C.put(F.getLength(),Ns.getLengthInBits(F.getMode(),g)),F.write(C)}let D=0;for(let L=0;L<M.length;L+=1)D+=M[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return S(C,M)};h.addData=function(g,v){v=v||"Byte";let A=null;switch(v){case"Numeric":A=U2(g);break;case"Alphanumeric":A=F2(g);break;case"Byte":A=O2(g);break;case"Kanji":A=B2(g);break;default:throw"mode:"+v}c.push(A),l=null},h.isDark=function(g,v){if(g<0||a<=g||v<0||a<=v)throw g+","+v;return o[g][v]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let g=1;for(;g<40;g++){let v=B0.getRSBlocks(g,r),A=k0();for(let C=0;C<c.length;C++){let D=c[C];A.put(D.getMode(),4),A.put(D.getLength(),Ns.getLengthInBits(D.getMode(),g)),D.write(A)}let M=0;for(let C=0;C<v.length;C++)M+=v[C].dataCount;if(A.getLengthInBits()<=M*8)break}s=g}u(!1,d())},h.createTableTag=function(g,v){g=g||2,v=typeof v>"u"?g*4:v;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+v+"px;",A+='">',A+="<tbody>";for(let M=0;M<h.getModuleCount();M+=1){A+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+g+"px;",A+=" height: "+g+"px;",A+=" background-color: ",A+=h.isDark(M,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(g,v,A,M){let C={};typeof arguments[0]=="object"&&(C=arguments[0],g=C.cellSize,v=C.margin,A=C.alt,M=C.title),g=g||2,v=typeof v>"u"?g*4:v,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let D=h.getModuleCount()*g+v*2,L,F,H,V,P="",z;for(z="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',P+=' viewBox="0 0 '+D+" "+D+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=M.text||A.text?' role="img" aria-labelledby="'+T([M.id,A.id].join(" ").trim())+'"':"",P+=">",P+=M.text?'<title id="'+T(M.id)+'">'+T(M.text)+"</title>":"",P+=A.text?'<description id="'+T(A.id)+'">'+T(A.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',H=0;H<h.getModuleCount();H+=1)for(V=H*g+v,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(F=L*g+v,P+="M"+F+","+V+z);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},h.createDataURL=function(g,v){g=g||2,v=typeof v>"u"?g*4:v;let A=h.getModuleCount()*g+v*2,M=v,C=A-v;return G2(A,A,function(D,L){if(M<=D&&D<C&&M<=L&&L<C){let F=Math.floor((D-M)/g),H=Math.floor((L-M)/g);return h.isDark(H,F)?0:1}else return 1})},h.createImgTag=function(g,v,A){g=g||2,v=typeof v>"u"?g*4:v;let M=h.getModuleCount()*g+v*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(g,v),C+='"',C+=' width="',C+=M,C+='"',C+=' height="',C+=M,C+='"',A&&(C+=' alt="',C+=T(A),C+='"'),C+="/>",C};let T=function(g){let v="";for(let A=0;A<g.length;A+=1){let M=g.charAt(A);switch(M){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=M;break}}return v},w=function(g){g=typeof g>"u"?2:g;let A=h.getModuleCount()*1+g*2,M=g,C=A-g,D,L,F,H,V,P={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},O="";for(D=0;D<A;D+=2){for(F=Math.floor((D-M)/1),H=Math.floor((D+1-M)/1),L=0;L<A;L+=1)V="\u2588",M<=L&&L<C&&M<=D&&D<C&&h.isDark(F,Math.floor((L-M)/1))&&(V=" "),M<=L&&L<C&&M<=D+1&&D+1<C&&h.isDark(H,Math.floor((L-M)/1))?V+=" ":V+="\u2588",O+=g<1&&D+1>=C?z[V]:P[V];O+=`
`}return A%2&&g>0?O.substring(0,O.length-A-1)+Array(A+1).join("\u2580"):O.substring(0,O.length-1)};return h.createASCII=function(g,v){if(g=g||1,g<2)return w(v);g-=1,v=typeof v>"u"?g*2:v;let A=h.getModuleCount()*g+v*2,M=v,C=A-v,D,L,F,H,V=Array(g+1).join("\u2588\u2588"),P=Array(g+1).join("  "),z="",O="";for(D=0;D<A;D+=1){for(F=Math.floor((D-M)/g),O="",L=0;L<A;L+=1)H=1,M<=L&&L<C&&M<=D&&D<C&&h.isDark(F,Math.floor((L-M)/g))&&(H=0),O+=H?V:P;for(F=0;F<g;F+=1)z+=O+`
`}return z.substring(0,z.length-1)},h.renderTo2dContext=function(g,v){v=v||2;let A=h.getModuleCount();for(let M=0;M<A;M++)for(let C=0;C<A;C++)g.fillStyle=h.isDark(M,C)?"black":"white",g.fillRect(C*v,M*v,v,v)},h};uo.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};uo.createStringToBytes=function(i,t){let e=(function(){let s=z2(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Nn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},qa={L:1,M:0,Q:3,H:2},Ds={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ns=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ds.PATTERN000:return function(a,l){return(a+l)%2==0};case Ds.PATTERN001:return function(a,l){return a%2==0};case Ds.PATTERN010:return function(a,l){return l%3==0};case Ds.PATTERN011:return function(a,l){return(a+l)%3==0};case Ds.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ds.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ds.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ds.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Ya([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Ya([1,Us.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Nn.MODE_NUMBER:return 10;case Nn.MODE_ALPHA_NUM:return 9;case Nn.MODE_8BIT_BYTE:return 8;case Nn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Nn.MODE_NUMBER:return 12;case Nn.MODE_ALPHA_NUM:return 11;case Nn.MODE_8BIT_BYTE:return 16;case Nn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Nn.MODE_NUMBER:return 14;case Nn.MODE_ALPHA_NUM:return 13;case Nn.MODE_8BIT_BYTE:return 16;case Nn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,p=o.isDark(u,f);for(let _=-1;_<=1;_+=1)if(!(u+_<0||a<=u+_))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||_==0&&m==0||p==o.isDark(u+_,f+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Us=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Ya=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Us.gexp(Us.glog(n.getAt(o))+Us.glog(s.getAt(a)));return Ya(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Us.glog(n.getAt(0))-Us.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Us.gexp(Us.glog(s.getAt(a))+r);return Ya(o,0).mod(s)},n},B0=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case qa.L:return i[(s-1)*4+0];case qa.M:return i[(s-1)*4+1];case qa.Q:return i[(s-1)*4+2];case qa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),k0=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},U2=function(i){let t=Nn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},F2=function(i){let t=Nn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},O2=function(i){let t=Nn.MODE_8BIT_BYTE,e=i,n=uo.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},B2=function(i){let t=Nn.MODE_KANJI,e=i,n=uo.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},z0=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},k2=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},z2=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},H2=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(p,_){if(p>>>_)throw"length over";for(;u+_>=8;)h.writeByte(255&(p<<u|f)),_-=8-u,p>>>=8-u,f=0,u=0;f=p<<u|f,u=u+_},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let y=0;y<h;y+=1)d.add(String.fromCharCode(y));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let p=z0(),_=o(p);_.write(h,f);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let y=String.fromCharCode(s[m]);m+=1,d.contains(x+y)?x=x+y:(_.write(d.indexOf(x),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(x+y)),x=y)}return _.write(d.indexOf(x),f),_.write(u,f),_.flush(),p.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},G2=function(i,t,e){let n=H2(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=z0();n.write(s);let r=k2(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},H0=uo,wT=uo.stringToBytes;var fo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V2=new sr(-1,1,1,-1,0,1),Jf=class extends we{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},W2=new Jf,po=class{constructor(t){this._mesh=new re(W2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mo=class extends wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Si.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new po(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=class extends wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wh=class extends wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Th=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mo(fo),this.copyPass.material.blending=es,this.timer=new Na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(o instanceof Za?n=!0:o instanceof wh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var G0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var go=class i extends wi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Je(r,o,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Je(r,o,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=G0;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(fo.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader,premultipliedAlpha:!0,blending:ar,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Bi,this._fsQuad=new po(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};go.BlurDirectionX=new nt(1,0);go.BlurDirectionY=new nt(0,1);var Me=(i,t,e)=>i+(t-i)*e,Ge=(i,t,e)=>Math.max(t,Math.min(e,i)),ft=(i,t,e)=>(e=Ge((e-i)/(t-i),0,1),e*e*(3-2*e)),rn=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},on=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=ft(0,1,i-e),r=ft(0,1,t-n);return Me(Me(rn(e,n),rn(e+1,n),s),Me(rn(e,n+1),rn(e+1,n+1),s),r)},Ae=(i,t)=>on(i,t)*.55+on(i*2.1+7,t*2.1)*.28+on(i*4.3,t*4.3+3)*.17,Ct=i=>new Et(i);function Ue(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=Ct(t),o=i.attributes.position,a=i.attributes.normal;for(let l=0;l<n;l++){let c=e?e(o.getX(l),o.getY(l),o.getZ(l),a.getY(l)):1;s[l*3]=r.r*c,s[l*3+1]=r.g*c,s[l*3+2]=r.b*c}i.setAttribute("color",new De(s,3));for(let l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}var dn={uBend:{value:new nt(0,0)},uCamZ:{value:0},uTime:{value:0},uN:{value:null},uSunV:{value:new U(0,0,-1)},uSunC:{value:new Et},uSkyT:{value:new Et},uSkyH:{value:new Et}};{let t=new Uint8Array(1048576),e=[],n=28,s=(a,l)=>{let c=Array.from({length:a*a},(h,u)=>rn(u*1.37+l,l*3.1));return(h,u)=>{let f=Math.floor(h),d=Math.floor(u),p=ft(0,1,h-f),_=ft(0,1,u-d),m=(x,y)=>c[(y%a+a)%a*a+(x%a+a)%a];return Me(Me(m(f,d),m(f+1,d),p),Me(m(f,d+1),m(f+1,d+1),p),_)}},r=[4,8,16,32,64,128,256].map((a,l)=>[a,s(a,l+1)]);for(let a=0;a<n*n;a++)e.push([rn(a,1),rn(a,2),rn(a,3)]);for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=l/512,h=a/512,u=0,f=.5;for(let T=0;T<6;T++)u+=r[T][1](c*r[T][0],h*r[T][0])*f,f*=.52;let d=9,p=9,_=0,m=c*n,x=h*n,y=Math.floor(m),S=Math.floor(x);for(let T=-1;T<=1;T++)for(let w=-1;w<=1;w++){let g=e[(S+T+n)%n*n+(y+w+n)%n],v=Math.hypot(y+w+.15+g[0]*.7-m,S+T+.15+g[1]*.7-x);v<d?(p=d,d=v,_=g[2]):v<p&&(p=v)}let b=(a*512+l)*4;t[b]=Ge(u*1.02,0,1)*255,t[b+1]=Math.pow(Ge((p-d)*1.5,0,1),.6)*255,t[b+2]=(r[5][1](c*128,h*128)*.5+r[6][1](c*256,h*256)*.5)*255,t[b+3]=_*255}let o=new Mi(t,512,512);o.wrapS=o.wrapT=zr,o.magFilter=sn,o.minFilter=ki,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,dn.uN.value=o}var V0=`
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`,W0=`
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00042);
    if (fogNear < 0.) ff = 1. - exp(-pow(vFogDepth * .0075, 1.5));
    float sg = fogNear < 0. ? 0. : pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`,X2={SKIN:`vec4 a = tri(vP * uSc), b = tri(vP * uSc * 3.1), c = tri(vP * uSc * .16); float cr = smoothstep(.0, .55, a.g);
    diffuseColor.rgb *= mix(.5, 1.12, cr) * (.82 + a.a * .3) * (.72 + c.r * .62); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .98, .8), b.r * .5);
    H = a.g * .75 + b.g * .22 + c.r * .9; bumpK = .036 / uSc; rgh = mix(.86, .52, cr) + (b.b - .5) * .2;`,HORN:"vec4 a = tri(vP * vec3(1.2, .35, 1.2)), b = tri(vP * 2.7); diffuseColor.rgb *= .62 + a.r * .75; H = a.r * .6 + b.b * .2; bumpK = .03; rgh = .5;",ROCK:`vec4 a = tri(vP * .055), b = tri(vP * .23), c = tri(vP * .9); float r = a.r * .5 + b.r * .35 + c.r * .15;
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
    if (vMix.w > .02) { float lv = smoothstep(.25, .7, vMix.w + (b.r - .5) * .5); float k = texture2D(uN, vP.xz * .03 + vec2(uTime * .012, vP.y * .02 + uTime * .02)).r; float cr = 1. - smoothstep(.03, .4, texture2D(uN, vP.xz * .06 + k * .1).g); vec3 lc = mix(vec3(.5, .035, .004), vec3(3.4, 1.0, .14), clamp(smoothstep(.4, .66, k) + cr * .7, 0., 1.)); diffuseColor.rgb *= 1. - lv * .9; totalEmissiveRadiance += lc * lv; }`},q2={SKIN:"vec4 a = tri(p * uSc), b = tri(p * uSc * 3.1); return (a.g * .8 + b.g * .25) * .022 / uSc;",HORN:"return tri(p * vec3(1.2, .35, 1.2)).r * .03;",ROCK:"return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;",BARK:"return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;",CLOTH:"return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;",EGG:"return tri(p * 1.7).b * .006;",CARD:"return 0.;",FISH:"return 0.;",GROUND:"vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 2.1 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;"};function ge(i,t={}){let{scale:e=1,sway:n=0,moss:s=0,mossC:r="#5c7a35",bend:o=!0,skyFog:a=!0,...l}=t,c=new ir({vertexColors:!0,metalness:0,roughness:.8,...l});return c.onBeforeCompile=h=>{Object.assign(h.uniforms,dn,{uSc:{value:e},uMoss:{value:Ct(r)},uMossK:{value:s}});let u=i==="GROUND";h.vertexShader=`varying vec3 vP, vNo; varying float vSd; uniform vec2 uBend; uniform float uCamZ, uTime;
      ${u?"attribute vec4 aMix; attribute vec3 aRock; varying vec4 vMix; varying vec3 vRock;":""}
      `+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.;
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
          }`:""}`).replace("#include <project_vertex>",o?`vec4 mvPosition = vec4(transformed, 1.0); ${V0} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),h.fragmentShader=`#define BFAR ${i==="ROCK"||i==="GROUND"?"170.":"60."}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${u?"varying vec4 vMix; varying vec3 vRock;":""}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      float hgt(vec3 p) { ${q2[i]} }
      `+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${X2[i]} }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(rgh, .04, 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${i==="CARD"||i==="FISH"?"":`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf; }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`).replace("#include <fog_fragment>",W0),n&&(h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;
#include <color_fragment>`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;`)),i==="CARD"&&(h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <opaque_fragment>",`{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }
#include <opaque_fragment>`))},c.customProgramCacheKey=()=>["v6",i,n,o].join(),c}function Ja(i){return new Ne({fog:!0,side:Be,...i,uniforms:{...Si.clone(bt.fog),...dn,...i.uniforms||{}},vertexShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${V0} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${i.fragmentShader.replace("//FOG",W0.replace("#ifdef USE_FOG","").replace("#endif",""))}`})}function os(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,i,t);let o=r.getImageData(0,0,i,t),a=o.data,l=Ct(n).convertLinearToSRGB();for(let u=0;u<a.length;u+=4)a[u+3]<12&&(a[u]=l.r*255,a[u+1]=l.g*255,a[u+2]=l.b*255,a[u+3]=0);let c=new Uint8Array(a.length);for(let u=0;u<t;u++)c.set(a.subarray(u*i*4,(u+1)*i*4),(t-1-u)*i*4);let h=new Mi(c,i,t);return h.colorSpace=yn,h.magFilter=sn,h.minFilter=ki,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var hi=(i,t,e)=>`hsl(${i} ${t}% ${e}%)`,Te=(i,t)=>i+Math.random()*(t-i);function Eh(i,t,e,n,s,r,o,a,l){i.save(),i.translate(t,e),i.rotate(r);let c=i.createLinearGradient(0,-s,0,s);c.addColorStop(0,hi(o,a,l*1.18)),c.addColorStop(.49,hi(o,a,l)),c.addColorStop(.51,hi(o,a,l*.72)),c.addColorStop(1,hi(o,a,l*.86)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.35,-s*1.3,n,0),i.quadraticCurveTo(n*.35,s*1.3,0,0),i.fill(),i.strokeStyle=hi(o,a*.7,l*1.35),i.lineWidth=Math.max(.6,s*.08),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.92,0),i.stroke(),i.restore()}var zn={leaves:os(512,512,(i,t)=>{for(let e=0;e<230;e++){let n=Te(0,6.28),s=Math.sqrt(Math.random())*t*.4,r=e/230;Eh(i,t/2+Math.cos(n)*s,t/2+Math.sin(n)*s,Te(34,62),Te(9,15),n+Te(-1,1),Te(84,112),Te(45,62),15+r*20+Te(-3,4))}},"#3c5f22"),frond:os(256,1024,(i,t,e)=>{i.strokeStyle="#8d8a45",i.lineWidth=7,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,20),i.stroke();for(let n=e-90,s=0;n>12;n-=10.5,s++){let r=1-n/e,o=t*.52*Math.sin(Math.PI*Math.min(1,r*.86+.12));for(let a of[-1,1])Eh(i,t/2,n,o,7.5,a>0?-.72+Te(-.07,.07):Math.PI+.72+Te(-.07,.07),Te(82,104),Te(44,58),Te(23,34))}},"#4a6b26"),fern:os(256,512,(i,t,e)=>{i.strokeStyle="#7c9440",i.lineWidth=4,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,8),i.stroke();for(let n=e-34;n>8;n-=13){let s=1-n/e,r=t*.47*Math.pow(1-s,.7)*Math.min(1,s*7);for(let o of[-1,1])for(let a=0;a<7;a++){let l=a/7,c=o>0?-.35:Math.PI+.35;Eh(i,t/2+Math.cos(c)*r*l,n+Math.sin(c)*r*l,r*.26*(1-l*.5)+4,3.6,c+(a%2?.8:-.8),Te(86,108),Te(48,62),Te(26,37))}}},"#55792c"),grass:os(512,256,(i,t,e)=>{for(let n=0;n<120;n++){let s=n/120,r=Te(t*.06,t*.94),o=Te(.45,.97)*e*(.75+.25*Math.sin(r/t*3.14)),a=Te(-34,34),l=i.createLinearGradient(0,e,0,e-o),c=Te(80,98);l.addColorStop(0,hi(c,56,25+s*6)),l.addColorStop(1,hi(c-8,58,34+s*15)),i.fillStyle=l,i.beginPath(),i.moveTo(r-4,e),i.quadraticCurveTo(r-2+a*.2,e-o*.6,r+a,e-o),i.quadraticCurveTo(r+4+a*.25,e-o*.55,r+4.5,e),i.fill()}},"#4c6a24"),flowers:os(512,512,(i,t,e)=>{let n=[["#fff","#f7d23e"],["#ff86ab","#ffe39a"],["#c79bff","#ffe27a"],["#ffd54a","#e8902a"]];for(let s=0;s<26;s++){let r=Te(t*.1,t*.9),o=Te(.4,.92)*e,a=Te(-24,24),l=r+a,c=e-o;i.strokeStyle=hi(95,45,Te(22,34)),i.lineWidth=3.5,i.beginPath(),i.moveTo(r,e),i.quadraticCurveTo(r,e-o*.5,l,c),i.stroke(),Eh(i,r,e-o*.35,40,7,-.7,95,50,28);let[h,u]=n[s%4],f=Te(15,24),d=7;for(let p=0;p<d;p++){i.save(),i.translate(l,c),i.rotate(p/d*6.28),i.scale(1,.5);let _=i.createRadialGradient(f*.7,0,1,f*.7,0,f*.75);_.addColorStop(0,"#fff"),_.addColorStop(.35,h),_.addColorStop(1,h),i.fillStyle=_,i.beginPath(),i.arc(f*.7,0,f*.62,0,7),i.fill(),i.restore()}i.fillStyle=u,i.beginPath(),i.arc(l,c,f*.34,0,7),i.fill()}},"#5b7a34"),kelp:os(128,512,(i,t,e)=>{for(let[n,s,r,o]of[[64,10,15,58],[36,7,9,48],[94,8,9,70]]){let a=i.createLinearGradient(n-r,0,n+r,0);a.addColorStop(0,hi(0,0,o)),a.addColorStop(.5,hi(0,0,o+26)),a.addColorStop(1,hi(0,0,o-6)),i.fillStyle=a,i.beginPath();for(let l=0;l<=40;l++){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s-r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}for(let l=40;l>=0;l--){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s+r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}i.fill()}},"#b0b0b0"),fan:os(512,512,(i,t,e)=>{i.lineCap="round";let n=(s,r,o,a,l)=>{if(l<0||a<5)return;let c=s+Math.cos(o)*a,h=r+Math.sin(o)*a;i.strokeStyle=hi(0,0,92-l*5),i.lineWidth=2+l*2.1,i.beginPath(),i.moveTo(s,r),i.lineTo(c,h),i.stroke(),n(c,h,o-Te(.14,.5),a*Te(.8,.95),l-1),n(c,h,o+Te(.14,.5),a*Te(.8,.95),l-1)};n(t/2,e,-1.57,84,8),n(t/2,e,-1.95,70,7),n(t/2,e,-1.2,70,7)},"#d0d0d0"),soft:os(128,128,(i,t)=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,t,t)},"#ffffff"),smoke:os(256,256,(i,t)=>{for(let e=0;e<90;e++){let n=Te(0,6.28),s=Math.sqrt(Math.random())*74,r=Te(18,44)*(1-s/130),o=128+Math.cos(n)*s,a=128+Math.sin(n)*s,l=62+(128-a)*.26+Te(-7,7),c=i.createRadialGradient(o,a,0,o,a,r);c.addColorStop(0,`hsl(0 0% ${l}% / .42)`),c.addColorStop(1,`hsl(0 0% ${l}% / 0)`),i.fillStyle=c,i.fillRect(0,0,t,t)}},"#c0c0c0")};function as(i){let t=[],e=[],n=[],s=[],r=[],o=new U,a=new qe,l=new Ze;for(let h of i){let u=h.seg||1,f=t.length/3,d=h.c??1;l.setFromEuler(a.set(...h.r,"YXZ"));for(let p=0;p<=u;p++)for(let _ of[-1,0,1]){let m=p/u;o.set(_*h.w/2,h.mid?(m-.5)*h.h:m*h.h*(1-(h.droop||0)*m*.35),(h.droop?-m*m*h.h*h.droop:0)-Math.abs(_)*(h.fold||0)*h.w).applyQuaternion(l),t.push(o.x+h.p[0],o.y+h.p[1],o.z+h.p[2]);let x=h.n?o.set(...h.n):o.set(0,.5,1).applyQuaternion(l);x.normalize(),h.up&&x.lerp(new U(0,1,0),h.up).normalize(),e.push(x.x,x.y,x.z),n.push((_+1)/2,m);let y=d*(h.shade?Me(h.shade,1,m):1);s.push(y,y,y)}for(let p=0;p<u;p++)for(let _ of[0,1]){let m=f+p*3+_;r.push(m,m+1,m+3,m+1,m+4,m+3)}}let c=new we;return c.setAttribute("position",new Yt(t,3)),c.setAttribute("normal",new Yt(e,3)),c.setAttribute("uv",new Yt(n,2)),c.setAttribute("color",new Yt(s,3)),c.setIndex(r),c}function bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=X0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let p=X0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function X0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Y2=new Float64Array(1),$T=new Int32Array(Y2.buffer);var Ih=(i,t,e)=>new U(i,t,e);function Z2(i){let t=i.map(s=>{let[r,o,a]=s.a,[l,c,h]=s.b,u=(l-r)/s.w,f=h-a,d=c-o,p=s.flat||1;return d/=p,{...s,F:p,ax:r,ay:o,az:a,dx:u,dy:d,dz:f,l:u*u+d*d+f*f||1e-9,m:Math.min(1,s.w,p)}}),e=(s,r,o,a)=>{let l=(r-s.ax)/s.w,c=(o-s.ay)/s.F,h=a-s.az,u=Ge((l*s.dx+c*s.dy+h*s.dz)/s.l,0,1),f=l-s.dx*u,d=c-s.dy*u,p=h-s.dz*u;return(Math.sqrt(f*f+d*d+p*p)-(s.ra+(s.rb-s.ra)*u))*s.m};return{f:(s,r,o)=>{let a=1e9;for(let l of t){let c=e(l,s,r,o);if(l.cut){let h=l.k,u=Ge(.5-.5*(a+c)/h,0,1);a=a*(1-u)+-c*u+h*u*(1-u)}else{let h=l.k,u=Ge(.5+.5*(a-c)/h,0,1);a=a===1e9?c:a*(1-u)+c*u-h*u*(1-u)}}return a},P:t,one:e}}function Ke(i,t,e,n){let{f:s,P:r,one:o}=Z2(i),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let P of i)if(!P.cut)for(let[z,O]of[[P.a,P.ra],[P.b,P.rb]])for(let q=0;q<3;q++){let it=O*(q?1:Math.max(1,P.w))+t*3;a[q]=Math.min(a[q],z[q]-it),l[q]=Math.max(l[q],z[q]+it)}let c=4,h=a.map((P,z)=>Math.ceil((l[z]-P)/t/c)*c+1),[u,f,d]=h,p=new Float32Array(u*f*d).fill(1),_=(P,z,O)=>(O*f+z)*u+P,m=c/2*t,x=m*1.75+t*1.8;for(let P=0;P<d-1;P+=c)for(let z=0;z<f-1;z+=c)for(let O=0;O<u-1;O+=c){let q=s(a[0]+O*t+m,a[1]+z*t+m,a[2]+P*t+m);if(Math.abs(q)>x*1.35){if(q<0)for(let it=0;it<=c;it++)for(let lt=0;lt<=c;lt++)for(let Tt=0;Tt<=c;Tt++)p[_(O+Tt,z+lt,P+it)]=-1;continue}for(let it=0;it<=c;it++)for(let lt=0;lt<=c;lt++)for(let Tt=0;Tt<=c;Tt++)p[_(O+Tt,z+lt,P+it)]=s(a[0]+(O+Tt)*t,a[1]+(z+lt)*t,a[2]+(P+it)*t)}let y=new Int32Array(u*f*d).fill(-1),S=[],b=[],T=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],w=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=new Float32Array(8);for(let P=0;P<d-1;P++)for(let z=0;z<f-1;z++)for(let O=0;O<u-1;O++){let q=0;for(let at=0;at<8;at++)g[at]=p[_(O+T[at][0],z+T[at][1],P+T[at][2])],g[at]<0&&(q|=1<<at);if(q===0||q===255)continue;let it=0,lt=0,Tt=0,J=0;for(let[at,At]of w)if(g[at]<0!=g[At]<0){let Ut=g[at]/(g[at]-g[At]);it+=Me(T[at][0],T[At][0],Ut),lt+=Me(T[at][1],T[At][1],Ut),Tt+=Me(T[at][2],T[At][2],Ut),J++}y[_(O,z,P)]=S.length/3,S.push(a[0]+(O+it/J)*t,a[1]+(z+lt/J)*t,a[2]+(P+Tt/J)*t)}let v=(P,z,O,q,it)=>{P<0||z<0||O<0||q<0||(it?b.push(P,z,O,P,O,q):b.push(P,O,z,P,q,O))};for(let P=1;P<d-1;P++)for(let z=1;z<f-1;z++)for(let O=1;O<u-1;O++){let q=p[_(O,z,P)]<0;q!==p[_(O+1,z,P)]<0&&v(y[_(O,z-1,P-1)],y[_(O,z,P-1)],y[_(O,z,P)],y[_(O,z-1,P)],q),q!==p[_(O,z+1,P)]<0&&v(y[_(O-1,z,P-1)],y[_(O-1,z,P)],y[_(O,z,P)],y[_(O,z,P-1)],q),q!==p[_(O,z,P+1)]<0&&v(y[_(O-1,z-1,P)],y[_(O,z-1,P)],y[_(O,z,P)],y[_(O-1,z,P)],q)}let A=S.length/3,M=new Float32Array(A*3),C=new Float32Array(A*3),D=t*.7,L=[],F=[],H=n&&n.map(P=>P[0]);for(let P=0;P<A;P++){let z=S[P*3],O=S[P*3+1],q=S[P*3+2],it,lt,Tt,J;for(let Ft=0;Ft<2;Ft++)if(it=s(z+D,O,q)-s(z-D,O,q),lt=s(z,O+D,q)-s(z,O-D,q),Tt=s(z,O,q+D)-s(z,O,q-D),J=Math.hypot(it,lt,Tt)||1,it/=J,lt/=J,Tt/=J,Ft===0){let xe=Ge(s(z,O,q),-t,t)*.8;z-=it*xe,O-=lt*xe,q-=Tt*xe}S[P*3]=z,S[P*3+1]=O,S[P*3+2]=q,M[P*3]=it,M[P*3+1]=lt,M[P*3+2]=Tt;let at=t*7,At=Ge(s(z+it*at,O+lt*at,q+Tt*at)/at,0,1),Ut=e(z,O,q,it,lt,Tt),gt=.34+.66*At;if(C[P*3]=Ut.r*gt,C[P*3+1]=Ut.g*gt,C[P*3+2]=Ut.b*gt,n){let Ft={},xe=1e9,Gt=r.map(K=>K.cut?1e9:o(K,z,O,q));for(let K of Gt)xe=Math.min(xe,K);r.forEach((K,ht)=>{let ct=Math.exp(-(Gt[ht]-xe)/(K.k*.62));ct>.02&&(Ft[K.bone]=(Ft[K.bone]||0)+ct)});let Qt=Object.entries(Ft).sort((K,ht)=>ht[1]-K[1]).slice(0,4),fe=Qt.reduce((K,ht)=>K+ht[1],0);for(let K=0;K<4;K++)L.push(Qt[K]?H.indexOf(Qt[K][0]):0),F.push(Qt[K]?Qt[K][1]/fe:0)}}let V=new we;return V.setAttribute("position",new Yt(S,3)),V.setAttribute("normal",new De(M,3)),V.setAttribute("color",new De(C,3)),V.setIndex(b),n&&(V.setAttribute("skinIndex",new bs(L,4)),V.setAttribute("skinWeight",new Yt(F,4))),V}var $=(i,t,e=.2)=>i.slice(1).map((n,s)=>{let r=i[s];return{a:r.slice(0,3),b:n.slice(0,3),ra:r[3],rb:n[3],w:((r[4]??1)+(n[4]??1))/2,k:e,bone:Array.isArray(t)?t[Math.min(s,t.length-1)]:t}}),Ve=(i,t,e,n,s,r=.12,o=1)=>({a:[i,t,e],b:[i,t,e+.001],ra:n,rb:n,w:o,k:r,bone:s}),$e=i=>[1,-1].flatMap(i),vn=(i,t,e,n,s,r,o=0,a=0,l=0,c=0)=>{let h=new oi(i*.03,i,t,14,8),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=u.getY(f)/t+.5;u.setZ(f,u.getZ(f)+c*d*d*t),u.setY(f,u.getY(f)+t/2)}return h.computeVertexNormals(),Ue(h,e,(f,d)=>.55+.6*d/t),h.applyMatrix4(new Kt().compose(Ih(n,s,r),new Ze().setFromEuler(new qe(o,a,l)),Ih(1,1,1)))};function J2(i,t,e,n,s,r,o,a){let l=new Es;l.moveTo(-i*.45,0),l.bezierCurveTo(-i*1.15,t*.35,-i*.45,t*.8,0,t),l.bezierCurveTo(i*.5,t*.75,i*1.1,t*.35,i*.45,0);let c=new er(l,{depth:.05,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:3,curveSegments:10});c.translate(0,0,-.025),c.computeVertexNormals();let h=Ct(e),u=Ct(n);Ue(c,"#fff");let f=c.attributes.position,d=c.attributes.color;for(let p=0;p<f.count;p++){let _=h.clone().lerp(u,ft(.1,.9,f.getY(p)/t));d.setXYZ(p,_.r,_.g,_.b)}return c.rotateY(Math.PI/2),c.rotateZ(a),c.translate(s,r,o),c.index?c.toNonIndexed():c}function Ph(i,t="#e39a2c"){let e=new Pn(i,36,26),n=e.attributes.position,s=[],r=Ct(t),o=Ct("#0a0604"),a=Ct("#d9c9a4");for(let l=0;l<n.count;l++){let c=Math.acos(Ge(n.getX(l)/i,-1,1)),h=c<.5?o:c<.56?o.clone().lerp(r,.5):c<.98?r.clone().multiplyScalar(Me(1.5,.55,(c-.56)/.42)):c<1.08?o.clone().lerp(r,.3):a;s.push(h.r,h.g,h.b)}return e.setAttribute("color",new Yt(s,3)),e}var Lh={stripe:(i,t,e)=>ft(.52,.7,Math.sin(i*e+Ae(t*1.1,i*.9)*5)*.5+.5),spot:(i,t,e)=>ft(.56,.64,on(i*e,t*e+9))},$2=i=>(t,e,n,s,r)=>{let o=Ae(n*.8+5,e*.8+t*.6),a=Math.max(ft(-.55,.3,r+(o-.5)*.7+(e-i.mid)*i.up),.72*(1-ft(i.mid*.5,i.mid*.85,e))),l=i.bel.clone().lerp(i.top,a);return i.pat&&l.lerp(i.mark,Lh[i.pat](n,e,i.f)*a*.75*ft(-.2,.5,r+(e-i.mid)*i.up+.3)),i.head&&n<i.head[0]&&l.lerp(i.headC,ft(i.head[0],i.head[1],n)*.7*a),l.multiplyScalar(.82+o*.38)},xn=(i,t,e,n,s,r,o,a,l)=>$2({top:Ct(i),bel:Ct(t),mark:Ct(e),mid:n,up:s,pat:r,f:o,head:a,headC:l&&Ct(l)});function _n(i,t,e,n,s,r,o=3){let a=r?-1:1,l=[t*1.04,n*.5,e+a*s*.55],c=[t,n*.2,e-a*s*.28],h=[],u=[],f=[];for(let d of[1,-1]){let p=m=>[m[0]*d,...m.slice(1)],_=i+(d>0?"R":"L");h.push(...$([p([t*.86,n,e,s*1.3]),p([...l,s*.84])],_,s*.5),...$([p([...l,s*.78]),p([...c,s*.56])],_+"2",s*.3),...$([p([...c,s*.55]),p([t,s*.42,e-s*.2,s*.62])],_+"3",s*.25));for(let m=0;m<o;m++){let x=(m-(o-1)/2)*.55,y=t*d+Math.sin(x)*s*.62,S=e-s*.25-Math.cos(x)*s*.55;h.push(Ve(y,s*.2,S,s*.27,_+"3",s*.14)),f.push([_+"3",vn(s*.17,s*.36,"#cdbb98",y+Math.sin(x)*s*.12,s*.16,S-s*.16,-1.75,x*-.9,0)])}u.push([_,"body",[t*d,n,e]],[_+"2",_,p(l)],[_+"3",_+"2",p(c)])}return{out:h,bones:u,ex:f}}var $a=(i,t,e,n,s,r,o,a,l)=>{let c=new Pn(1,10,8);return c.scale(i*1.5,t/2,i*.3),c.translate(0,t*.46,0),Ue(c,e,(h,u)=>.55+.6*u/t),c.applyMatrix4(new Kt().compose(Ih(n,s,r),new Ze().setFromEuler(new qe(o,a,l)),Ih(1,1,1)))},xo=(i,t,e,n,s,r,o,a,l="head",c=0)=>Array.from({length:i*2},(h,u)=>{let f=u%2?1:-1,d=(u>>1)/(i-1);return[l,vn(a*.2,a*(.75+.35*((u>>1)%2)),"#f3ead2",Me(t,e,d)*f,Me(n,s,d),Me(r,o,d),c?0:Math.PI,0,.06*f)]}),Ah=(i,t=.12)=>({out:i.flatMap(([e,n,s,r,o,a,l])=>$e(c=>$([[n*c,s,r,a,.9],[(n+o*.5)*c,s-.1,r+l*.45,a*.82],[(n+o)*c,s-.16,r+l,a*.3]],e+(c>0?"R":"L"),t).map(h=>({...h,flat:.3})))),bones:i.flatMap(([e,n,s,r])=>$e(o=>[[e+(o>0?"R":"L"),"body",[n*o,s,r]]]))}),Rh=(i,t,e,n,s,r)=>$e(o=>[...$([[i*o,t,e,s*1.5],[(i+n*.16)*o,t-n*.42,e+n*.12,s]],"body",s),...$([[(i+n*.16)*o,t-n*.42,e+n*.12,s*.95],[(i+n*.1)*o,t-n*.62,e-n*.42,s*.6]],"body",s*.5),...[-.5,.5].map(a=>$([[(i+n*.1)*o,t-n*.62,e-n*.42,s*.42],[(i+n*.1+a*s*1.4)*o,t-n*.82,e-n*.6,s*.16]],"body",s*.2)[0])]),q0=(i,t)=>{let e=_n("h",.52,.7,2.3,.4,1,3),n=_n("f",.48,-.95,1.95,.2,0,3);return{res:.062,paint:t,hip:2.3,eat:.62,legs:["h","f"],prims:[...$([[0,2.35,1.5,.5],[0,2.55,.7,.95,.86],[0,2.6,-.3,1,.86],[0,2.75,-1.2,.7,.86]],"body",.35),...$([[0,2.75,-1,.66],[0,3.35,-1.8,.4],[0,3.95,-2.2,.34]],["neck","neck2"],.25),...$([[0,3.98,-2.25,.34],[0,4,-2.8,.32,.85],[0,3.8,-3.35,.2,1],[0,3.72,-3.75,.11,2]],"head",.13),...$([[0,3.72,-2.7,.2],[0,3.6,-3.65,.08,2]],"jaw",.04),...$e(s=>[Ve(.24*s,4.14,-2.72,.15,"head",.09)]),...i?[...$([[0,4.12,-2.85,.18,.8],[0,4.62,-2.2,.17,.75],[0,4.86,-1.5,.15,.75],[0,4.85,-1,.09,.8]],"head",.1)]:$([[0,4.2,-2.95,.13],[0,4.3,-2.75,.1]],"head",.1),...$([[0,2.4,1.2,.62,.85],[0,2.3,2.5,.38,.8],[0,2.25,3.7,.22,.7],[0,2.3,4.9,.06]],["tail","tail2","tail3"],.25),...e.out,...n.out],bones:[["neck","body",[0,2.75,-1.1]],["neck2","neck",[0,3.35,-1.8]],["head","neck2",[0,3.95,-2.2]],["jaw","head",[0,3.75,-2.6]],["tail","body",[0,2.4,1.3]],["tail2","tail",[0,2.3,2.5]],["tail3","tail2",[0,2.25,3.7]],...e.bones,...n.bones],ex:[...e.ex],eye:["head",.31,4.12,-2.82,.09]}},Y0={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:()=>{let i=_n("h",.72,1.05,1.85,.43,1,3),t=_n("f",.78,-1.05,1.6,.37,0,4);return{hip:1.85,eat:.12,res:.062,paint:xn("#8a5230","#d8b684","#54301d",1.7,.5,"spot",1.5,[-2,-3.2],"#a8683a"),legs:["h","f"],prims:[...$([[0,2,1.95,.55],[0,2.2,1.1,1,1.02],[0,2.18,0,1.12,1.08],[0,2.02,-1.05,.98,1],[0,1.95,-1.7,.7]],"body",.35),...$([[0,2,1.5,.68],[0,1.85,2.5,.4],[0,1.45,3.5,.2],[0,1.2,4.2,.07]],["tail","tail2","tail3"],.25),...$([[0,1.95,-1.4,.74],[0,2.02,-2.15,.66,.95]],"neck",.3),...$([[0,2.05,-2.2,.62,.95],[0,1.88,-2.95,.5,.82],[0,1.6,-3.5,.3,.68],[0,1.42,-3.86,.13,.6]],"head",.16),...$([[0,1.55,-2.5,.42,.9],[0,1.32,-3.4,.19,.8]],"jaw",.07),...$e(e=>[Ve(.42*e,2.32,-2.85,.24,"head",.14),Ve(.5*e,1.75,-2.5,.26,"head",.16)]),...Array.from({length:13},(e,n)=>{let s=-.55+n/12*(Math.PI+1.1);return{a:[0,2.35,-2.05],b:[Math.cos(s)*1.28,2.42+Math.sin(s)*1.12,-1.55+Math.sin(s)*.22],ra:.2,rb:.13,w:1,k:.2,bone:"head"}}),...i.out,...t.out],bones:[["neck","body",[0,1.98,-1.4]],["head","neck",[0,2.05,-2.1]],["jaw","head",[0,1.7,-2.4]],["tail","body",[0,2,1.6]],["tail2","tail",[0,1.85,2.5]],["tail3","tail2",[0,1.45,3.5]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...$e(e=>[["head",vn(.15,1.5,"#e9dcc0",.36*e,2.42,-2.95,-1.3,-.12*e,0,.16)]]),["head",vn(.13,.55,"#e9dcc0",0,1.98,-3.4,-.55)],...Array.from({length:11},(e,n)=>{let s=-.4+n/10*(Math.PI+.8);return["head",vn(.1,.24,"#d9c39a",Math.cos(s)*1.36,2.42+Math.sin(s)*1.2,-1.53+Math.sin(s)*.2,.1,0,s-Math.PI/2)]})],eye:["head",.55,2.26,-2.98,.125]}},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",1,1.6,3.5,.56,1,3),t=_n("f",1.05,-1.5,4.2,.52,0,4);return{hip:3.5,eat:-.12,res:.105,paint:xn("#5b7078","#c4bda4","#3d4f58",3.6,.3,"stripe",1.1,[-4.4,-5.6],"#8a7a68"),legs:["h","f"],prims:[...$([[0,3.7,2.6,.85],[0,4,1.5,1.5,.98],[0,4.4,0,1.75,1],[0,4.85,-1.5,1.45,.98],[0,5.3,-2.3,1.05]],"body",.6),...$([[0,5.2,-2.1,1.1],[0,6.7,-3.1,.74],[0,8.7,-4,.52],[0,10.5,-4.6,.4]],["neck","neck2","neck3"],.4),...$([[0,10.55,-4.6,.42],[0,10.95,-5.05,.46,.92],[0,10.8,-5.7,.34,1],[0,10.62,-6.2,.24,1.15]],"head",.16),...$([[0,10.6,-5.1,.28,1.1],[0,10.4,-6.05,.15,1.4]],"jaw",.06),...$e(e=>[Ve(.28*e,11.12,-5.2,.2,"head",.12)]),Ve(0,11.25,-5.2,.24,"head",.16),...$([[0,3.8,2.2,.95],[0,3.4,4.2,.55],[0,2.7,6.2,.28],[0,2.2,8.2,.07]],["tail","tail2","tail3"],.4),...i.out,...t.out],bones:[["neck","body",[0,5.2,-2.1]],["neck2","neck",[0,6.7,-3.1]],["neck3","neck2",[0,8.7,-4]],["head","neck3",[0,10.5,-4.6]],["jaw","head",[0,10.7,-5]],["tail","body",[0,3.8,2.4]],["tail2","tail",[0,3.4,4.2]],["tail3","tail2",[0,2.7,6.2]],...i.bones,...t.bones],ex:[...i.ex,...t.ex],eye:["head",.4,11.08,-5.34,.12]}},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",.66,.95,2.15,.4,1,3),t=_n("f",.62,-1.15,1.45,.3,0,4);return{hip:2.15,eat:.2,res:.064,paint:xn("#66713a","#c9b98a","#3c4522",2,.4,"stripe",2.2),legs:["h","f"],prims:[...$([[0,2.25,1.9,.5],[0,2.7,.9,1.02,.9],[0,2.55,-.2,1.08,.92],[0,1.95,-1.4,.76,.92],[0,1.65,-1.95,.42]],"body",.35),...$([[0,1.8,-1.6,.5],[0,1.6,-2.5,.33]],"neck",.25),...$([[0,1.62,-2.5,.33],[0,1.6,-3,.28,.95],[0,1.48,-3.55,.15,1]],"head",.12),...$([[0,1.46,-2.7,.2],[0,1.36,-3.45,.09,1.2]],"jaw",.04),...$e(e=>[Ve(.2*e,1.75,-2.98,.13,"head",.08)]),...$([[0,2.35,1.5,.62],[0,2.15,2.7,.36],[0,2.1,3.8,.2],[0,2.3,4.7,.07]],["tail","tail2","tail3"],.25),...i.out,...t.out],bones:[["neck","body",[0,1.8,-1.6]],["head","neck",[0,1.62,-2.5]],["jaw","head",[0,1.5,-2.7]],["tail","body",[0,2.35,1.6]],["tail2","tail",[0,2.15,2.7]],["tail3","tail2",[0,2.1,3.8]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...[[-2.2,1.92,.42,"neck"],[-1.65,2.35,.6],[-1.05,2.85,.85],[-.4,3.4,1.12],[.3,3.62,1.3],[1,3.55,1.15],[1.65,3.1,.85],[2.3,2.6,.6,"tail"],[2.9,2.36,.42,"tail2"]].map(([e,n,s,r="body"],o)=>[r,J2(s*.46,s,"#7a4326","#e08a45",o%2?.13:-.13,n-.12,e,o%2?-.13:.13)]),...$e(e=>[["tail3",vn(.08,.85,"#e9dcc0",.1*e,2.18,4.1,.5,0,-1.1*e)],["tail3",vn(.07,.7,"#e9dcc0",.06*e,2.24,4.45,.5,0,-1*e)]])],eye:["head",.27,1.75,-3.05,.08]}},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:()=>q0(1,xn("#9a4a4e","#dcc3a0","#5d2630",2.3,.45,"stripe",2.6,[-2,-3],"#c2703f")),\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:()=>q0(0,xn("#7c6a3c","#e0cda0","#4c3d22",2.3,.45,"spot",2.2,[-2,-3],"#a08a4c")),\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",1,1,1.1,.33,1,3),t=_n("f",.95,-.95,1.05,.3,0,4),e=[];for(let n=-1.2;n<=1.7;n+=.42)for(let s=-3;s<=3;s++){let r=s*.37+(Math.round((n+1.2)/.42)%2?.18:0),o=1-Math.abs(n-.2)/2.6;Math.abs(r)<1.25*o&&e.push(["body",vn(.15,.22+.08*rn(s,n),"#b79a68",r,1.52+Math.sqrt(Math.max(0,1-(r/1.62)**2))*.84*(.72+o*.3)-.06,n,.3,0,-r*.75)])}for(let n=-1.2;n<=1.8;n+=.5)for(let s of[1,-1])e.push(["body",vn(.16,.62,"#dccba4",1.28*s*(1-Math.abs(n-.2)*.16),1.45,n,0,0,-1.45*s)]);return{hip:1.1,eat:.12,club:1,res:.062,paint:xn("#6b5a40","#bfa87c","#45382a",1.4,.6,"spot",2.2),legs:["h","f"],prims:[...$([[0,1.4,1.9,.5,1.3],[0,1.58,.9,.85,1.5],[0,1.6,-.2,.88,1.6],[0,1.5,-1.3,.68,1.45]],"body",.3),...$([[0,1.45,-1.2,.56,1.2],[0,1.35,-1.9,.46,1.2]],"neck",.2),...$([[0,1.36,-1.95,.46,1.25],[0,1.25,-2.5,.36,1.3],[0,1.1,-2.9,.2,1.4]],"head",.12),...$([[0,1.05,-2.1,.24,1.4],[0,.95,-2.8,.1,2]],"jaw",.04),...$e(n=>[Ve(.44*n,1.52,-2.35,.16,"head",.1)]),...$([[0,1.45,1.6,.5,1.2],[0,1.35,2.7,.3],[0,1.35,3.8,.2]],["tail","tail2"],.2),...$e(n=>[Ve(.27*n,1.36,4.1,.36,"tail2",.15)]),Ve(0,1.38,4.35,.3,"tail2",.15),...i.out,...t.out],bones:[["neck","body",[0,1.45,-1.3]],["head","neck",[0,1.35,-1.95]],["jaw","head",[0,1.1,-2.1]],["tail","body",[0,1.45,1.7]],["tail2","tail",[0,1.35,2.7]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e,...$e(n=>[["head",vn(.13,.4,"#dccba4",.5*n,1.55,-1.95,.5,0,-1*n)]])],eye:["head",.52,1.5,-2.46,.08]}},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",.72,.45,3.35,.62,1,3),t=[];for(let e=0;e<9;e++)for(let n of[1,-1]){let s=e/8,r=-3.15-s*1.62,o=(.46-s*s*.24)*n;t.push(["head",vn(.055,.24+e%2*.06,"#f3ead2",o,5.32-s*.06,r,Math.PI,0,.08*n)]),e<8&&t.push(["jaw",vn(.045,.18,"#f3ead2",o*.84,5.06-s*.08,r+.1,0,0,0)])}return{hip:3.35,eat:.3,res:.085,paint:xn("#5a5f3c","#c8b88e","#2f3320",3.6,.32,"stripe",1.7,[-2.6,-4.2],"#6d5a3c"),legs:["h"],prims:[...$([[0,3.6,1.8,.72,.85],[0,3.8,.8,1.15,.84],[0,3.95,-.5,1.25,.84],[0,4.4,-1.6,.92,.86]],"body",.45),...$([[0,4.3,-1.3,.9,.85],[0,5.05,-2,.68,.85],[0,5.55,-2.5,.62,.9]],["neck","neck2"],.35),...$([[0,5.65,-2.5,.64,.92],[0,5.72,-3.1,.56,.95],[0,5.62,-3.9,.4,.88],[0,5.52,-4.65,.28,.92]],"head",.16),...$([[0,5.2,-2.6,.38,1.1],[0,4.95,-3.5,.26,1.45],[0,4.92,-4.5,.16,1.6]],"jaw",.06),...$e(e=>[Ve(.42*e,6.05,-3.2,.22,"head",.13),Ve(.5*e,5.5,-2.75,.34,"head",.2),Ve(.2*e,5.8,-4.5,.12,"head",.08),...$([[.7*e,3.9,-1.55,.24],[.86*e,3.4,-1.75,.14]],"body",.14),...$([[.86*e,3.4,-1.75,.13],[.74*e,3.32,-2.2,.09]],"body",.06),...$([[.72*e,3.34,-2.2,.06],[.66*e,3.18,-2.38,.035]],"body",.03)]),...$([[0,3.65,1.4,.92,.82],[0,3.6,3,.56,.82],[0,3.6,4.6,.32,.82],[0,3.8,6.4,.08]],["tail","tail2","tail3"],.4),...i.out],bones:[["neck","body",[0,4.35,-1.4]],["neck2","neck",[0,5.05,-2]],["head","neck2",[0,5.6,-2.5]],["jaw","head",[0,5.35,-2.75]],["tail","body",[0,3.65,1.6]],["tail2","tail",[0,3.6,3]],["tail3","tail2",[0,3.6,4.6]],...i.bones],ex:[...i.ex,...t],eye:["head",.53,5.98,-3.36,.125],roar:.55}},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>({swim:1,res:.07,paint:xn("#33505e","#c3ccc0","#1e343f",.4,.9,"spot",1.6),legs:[],prims:[...$([[0,.2,2,.45,1.2],[0,.35,.8,.85,1.45],[0,.4,-.4,.88,1.45],[0,.42,-1.5,.58,1.2]],"body",.35),...$([[0,.45,-1.3,.56],[0,1.4,-2.3,.4],[0,2.8,-2.75,.3],[0,3.85,-3.1,.27]],["neck","neck2","neck3"],.25),...$([[0,3.9,-3.1,.29],[0,3.95,-3.6,.27,1],[0,3.82,-4.35,.12,1.2]],"head",.12),...$([[0,3.76,-3.5,.17,1.2],[0,3.68,-4.3,.07,1.6]],"jaw",.04),...$e(i=>[Ve(.2*i,4.1,-3.58,.12,"head",.07),...$([[1*i,.2,-.9,.3],[2.4*i,-.1,-.2,.12]],"fl"+(i>0?"R":"L"),.2),...$([[1*i,.2,1.2,.26],[2.1*i,-.1,1.9,.1]],"fl"+(i>0?"R":"L"),.2)]),...$([[0,.2,1.8,.4],[0,.1,3.4,.06]],"tail",.2)],bones:[["neck","body",[0,.45,-1.3]],["neck2","neck",[0,1.4,-2.3]],["neck3","neck2",[0,2.8,-2.75]],["head","neck3",[0,3.9,-3.1]],["jaw","head",[0,3.8,-3.4]],["tail","body",[0,.2,1.8]],["flR","body",[.9,.2,0]],["flL","body",[-.9,.2,0]]],ex:[],eye:["head",.27,4.08,-3.66,.075]}),\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:()=>{let i=_n("h",.36,.25,1.75,.21,1,3),t=["#8a5a34","#5a3a26","#c98a4a"],e=[];for(let n of[1,-1])for(let s=0;s<9;s++){let r=s/8;e.push(["body",$a(.1,.5+.42*Math.sin(r*2.6+.3),t[s%3],(.5-r*.02)*n,1.72-.3*Math.abs(r-.5),-.62-r*.5+.1,1.9+r*.25,.5*n,-.3*n)])}for(let n=0;n<12;n++){let s=n%2?1:-1,r=(n>>1)/5;e.push(["tail3",$a(.12,.95-r*.2,t[n%3],.03*s,2.02+r*.02,3.1+r*.62,1.45,.8*s*(1-r*.8),0)])}for(let n=0;n<7;n++)e.push(["head",$a(.06,.34-n*.02,t[(n+1)%3],n%2?.05:-.05,3.02-n*.1,-1.72+n*.11,.95+n*.1,0,0)]);for(let n of[1,-1])e.push(["h"+(n>0?"R":"L")+"3",vn(.045,.24,"#2b2420",.28*n,.14,.1,-.9,0,0,-.5)]);return{hip:1.75,eat:.45,res:.046,paint:xn("#9a6236","#ead9b6","#4a2c1c",1.9,.6,"stripe",3.4,[-1.5,-2.6],"#b9824a"),legs:["h"],prims:[...$([[0,1.85,.85,.3,.85],[0,1.95,.2,.5,.84],[0,2.02,-.5,.5,.84],[0,2.2,-.95,.34,.86]],"body",.22),...$([[0,2.2,-.85,.33],[0,2.55,-1.25,.23],[0,2.86,-1.5,.21]],["neck","neck2"],.15),...$([[0,2.9,-1.55,.24,.85],[0,2.88,-1.95,.18,.8],[0,2.78,-2.5,.1,.8]],"head",.08),...$([[0,2.74,-1.65,.13],[0,2.66,-2.42,.055,1.2]],"jaw",.03),...Rh(.42,1.95,-.72,.85,.085),...$([[0,1.9,.65,.36,.85],[0,1.95,1.6,.17],[0,2,2.7,.1],[0,2.02,3.8,.04]],["tail","tail2","tail3"],.15),...i.out],bones:[["neck","body",[0,2.2,-.9]],["neck2","neck",[0,2.55,-1.25]],["head","neck2",[0,2.88,-1.52]],["jaw","head",[0,2.8,-1.65]],["tail","body",[0,1.9,.7]],["tail2","tail",[0,1.95,1.6]],["tail3","tail2",[0,2,2.7]],...i.bones],ex:[...i.ex,...e,...xo(6,.13,.07,2.75,2.7,-1.95,-2.45,.09)],eye:["head",.175,3,-1.92,.06],roar:.5}},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:()=>{let i=_n("h",.27,.2,1.5,.14,1,3);return{hip:1.5,eat:.7,res:.05,paint:xn("#5f8a3c","#eee2a8","#2f4d24",1.6,.7,"stripe",4,[-1.2,-1.9],"#8bb04a"),legs:["h"],prims:[...$([[0,1.55,.7,.22,.85],[0,1.62,.1,.38,.84],[0,1.72,-.45,.34,.84]],"body",.16),...$([[0,1.75,-.4,.27],[0,2.1,-.75,.15],[0,2.45,-.92,.14]],["neck","neck2"],.1),...$([[0,2.48,-.95,.18,.85],[0,2.44,-1.3,.12,.8],[0,2.36,-1.72,.05]],"head",.06),...$([[0,2.36,-1.02,.09],[0,2.29,-1.64,.035]],"jaw",.02),...Rh(.27,1.65,-.45,.5,.055),...$([[0,1.55,.5,.26,.85],[0,1.6,1.4,.13],[0,1.7,2.4,.075],[0,1.85,3.5,.03]],["tail","tail2","tail3"],.1),...i.out],bones:[["neck","body",[0,1.75,-.45]],["neck2","neck",[0,2.1,-.75]],["head","neck2",[0,2.46,-.93]],["jaw","head",[0,2.4,-1.02]],["tail","body",[0,1.55,.55]],["tail2","tail",[0,1.6,1.4]],["tail3","tail2",[0,1.7,2.4]],...i.bones],ex:[...i.ex],eye:["head",.13,2.55,-1.22,.06]}},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:()=>{let i=_n("h",.4,.3,2.5,.235,1,3),t=[];for(let e of[1,-1])for(let n=0;n<7;n++)t.push(["body",$a(.1,.55+.3*Math.sin(n/6*3.1),n%2?"#7d6a52":"#c9b48c",.46*e,2.3,-.7-n*.07,1.95+n*.08,.5*e,-.3*e)]);for(let e=0;e<10;e++)t.push(["tail2",$a(.12,.8,e%2?"#7d6a52":"#c9b48c",.05*(e%2?1:-1),2.42,1.7+e*.12,1.5,.55*(e%2?1:-1),0)]);return{hip:2.5,eat:.72,res:.056,paint:xn("#b08a58","#f0e4c8","#6d4f30",2.5,.6,"stripe",2.4,[-1.9,-2.7],"#7ea2a8"),legs:["h"],prims:[...$([[0,2.55,1,.34,.85],[0,2.65,.3,.62,.84],[0,2.75,-.45,.6,.84],[0,2.95,-.95,.38,.85]],"body",.25),...$([[0,2.95,-.85,.37],[0,3.6,-1.35,.2],[0,4.35,-1.55,.16],[0,4.75,-1.68,.16]],["neck","neck2","neck3"],.16),...$([[0,4.82,-1.72,.2,.85],[0,4.8,-2.1,.16,.8],[0,4.68,-2.7,.075,1.1]],"head",.08),...$([[0,4.66,-1.8,.1],[0,4.58,-2.62,.045,1.2]],"jaw",.025),...Rh(.48,2.65,-.75,1.05,.09),...$([[0,2.6,.8,.42,.85],[0,2.55,1.8,.22],[0,2.5,2.9,.12],[0,2.5,4,.04]],["tail","tail2","tail3"],.18),...i.out],bones:[["neck","body",[0,2.95,-.9]],["neck2","neck",[0,3.6,-1.35]],["neck3","neck2",[0,4.35,-1.55]],["head","neck3",[0,4.78,-1.7]],["jaw","head",[0,4.7,-1.8]],["tail","body",[0,2.6,.85]],["tail2","tail",[0,2.55,1.8]],["tail3","tail2",[0,2.5,2.9]],...i.bones],ex:[...i.ex,...t],eye:["head",.165,4.92,-2.02,.075]}},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",.48,.35,1.95,.34,1,3),t=[];for(let e=0;e<11;e++){let n=-1.9+e/10*3.8;t.push(["head",vn(.075,.2,"#e2cfa6",Math.sin(n)*.36,2.98,-1.6+Math.cos(n)*.36,1.2*Math.cos(n),0,-1.2*Math.sin(n))])}for(let e=0;e<6;e++)t.push(["head",vn(.05,.14,"#e2cfa6",e%2?.1:-.1,2.98,-2.22-(e>>1)*.1,-.4)]);return{hip:1.95,eat:.5,res:.054,paint:(e=>(n,s,r,o,a,l)=>{let c=e(n,s,r,o,a,l);return r<-1.2&&s>3?c.lerp(Ct("#d2553a"),ft(3.02,3.2,s)*.85):c})(xn("#5d7a58","#e2d3a4","#33482f",1.95,.6,"spot",2.6)),legs:["h"],prims:[...$([[0,1.95,1,.38,.9],[0,2.05,.3,.68,.88],[0,2.12,-.45,.62,.88],[0,2.35,-.95,.4]],"body",.28),...$([[0,2.3,-.8,.4],[0,2.65,-1.2,.3],[0,2.85,-1.45,.3]],["neck","neck2"],.18),...$([[0,2.95,-1.5,.34,.95],[0,2.86,-1.95,.28,.9],[0,2.72,-2.4,.15,.95]],"head",.1),{a:[0,3.04,-1.52],b:[0,3,-1.86],ra:.37,rb:.33,w:1,k:.16,bone:"head"},...$([[0,2.68,-1.6,.18,1.1],[0,2.58,-2.32,.08,1.3]],"jaw",.04),...Rh(.5,2.05,-.72,.7,.085),...$([[0,1.95,.8,.46,.9],[0,1.95,1.8,.26],[0,1.98,2.8,.14],[0,2.02,3.7,.05]],["tail","tail2","tail3"],.2),...i.out],bones:[["neck","body",[0,2.3,-.85]],["neck2","neck",[0,2.65,-1.2]],["head","neck2",[0,2.88,-1.45]],["jaw","head",[0,2.75,-1.6]],["tail","body",[0,1.95,.85]],["tail2","tail",[0,1.95,1.8]],["tail3","tail2",[0,1.98,2.8]],...i.bones],ex:[...i.ex,...t],eye:["head",.27,2.93,-2,.075]}},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=_n("h",.62,.9,2,.46,1,3),t=Array.from({length:15},(n,s)=>{let r=s/14,o=1.9-r*3.5,a=2.35*Math.pow(Math.sin(Math.PI*(.08+r*.88)),.62);return{a:[0,2.9,o],b:[0,3+a,o+.12],ra:.5,rb:.34,w:.24,k:.22,bone:"body"}}),e=xn("#3f6467","#d8c79c","#22393d",2.4,.5,"stripe",1.5,[-3.4,-5.2],"#5d7f78");return{hip:2,eat:.34,res:.086,paint:(n,s,r,o,a,l)=>{let c=e(n,s,r,o,a,l),h=ft(3.35,3.9,s)*ft(-2.1,-1.7,r)*(Math.abs(n)<.34?1:0);return h?c.lerp(Ct("#c8452e").lerp(Ct("#f0a03c"),ft(.45,.65,Math.sin(r*5.4)*.5+.5)*.9),h):c},legs:["h"],prims:[...$([[0,2.3,2.2,.6,.9],[0,2.45,1,.95,.88],[0,2.5,-.4,1,.88],[0,2.75,-1.6,.72,.88]],"body",.4),...t,...$([[0,2.75,-1.4,.68],[0,3.3,-2.35,.42],[0,3.85,-3,.38]],["neck","neck2"],.28),...$([[0,3.92,-3.05,.42,.85],[0,3.86,-3.7,.32,.75],[0,3.66,-4.5,.19,.85],[0,3.55,-5.3,.19,.95]],"head",.12),...$([[0,3.62,-3.15,.24],[0,3.42,-4.3,.12,1.05],[0,3.32,-5.2,.12,1.15]],"jaw",.05),Ve(0,4.2,-3.75,.14,"head",.12),...$e(n=>[...$([[.62*n,2.5,-1.5,.26],[.84*n,1.85,-1.35,.17]],"body",.15),...$([[.84*n,1.85,-1.35,.17],[.72*n,1.35,-2,.12]],"body",.08),...[-.5,0,.5].flatMap(s=>$([[.72*n,1.35,-2,.075],[(.7+s*.22)*n,1.08,-2.35,.035]],"body",.04))]),...$([[0,2.35,1.9,.75,.85],[0,2.2,3.4,.46,.8],[0,2.15,5.2,.26,.7],[0,2.2,7.2,.07]],["tail","tail2","tail3"],.35),...Array.from({length:8},(n,s)=>{let r=s/7,o=3.4+r*3.6,a=.95*Math.sin(Math.PI*(.12+r*.82));return{a:[0,2.25,o],b:[0,2.3+a,o+.15],ra:.28,rb:.2,w:.3,k:.2,bone:o<5.2?"tail2":"tail3"}}),...i.out],bones:[["neck","body",[0,2.75,-1.5]],["neck2","neck",[0,3.3,-2.35]],["head","neck2",[0,3.88,-3]],["jaw","head",[0,3.7,-3.2]],["tail","body",[0,2.35,2]],["tail2","tail",[0,2.2,3.4]],["tail3","tail2",[0,2.15,5.2]],...i.bones],ex:[...i.ex,...xo(11,.2,.16,3.62,3.4,-3.8,-5.35,.2),...xo(9,.15,.13,3.5,3.4,-3.95,-5.2,.14,"jaw",1)],eye:["head",.29,4.08,-3.62,.085],roar:.45}},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:()=>{let i=_n("h",.8,1.5,2.75,.46,1,3),t=_n("f",.75,-1.35,2.35,.4,0,4),e=[];for(let n=0;n<22;n++){let s=1.6+n*.27;e.push([s<3.4?"tail":s<6?"tail2":"tail3",vn(.07,.3,"#a08a5e",0,s<3.4?Me(3.95,3.35,(s-1.6)/1.8):Me(3.35,2.6,(s-3.4)/4.2),s,.3)])}return{hip:2.75,eat:.3,whip:1,res:.098,paint:xn("#8c7a52","#dccfa6","#54472e",2.9,.4,"stripe",1.3,[-6,-8.5],"#a08c5c"),legs:["h","f"],prims:[...$([[0,3,2.2,.75],[0,3.2,1.2,1.15,.98],[0,3.15,-.1,1.22,1],[0,3.05,-1.4,.95,.98]],"body",.5),...$([[0,3.15,-1.3,.86],[0,3.6,-3,.5],[0,4.2,-5,.34],[0,4.75,-6.7,.26],[0,4.95,-7.4,.24]],["neck","neck2","neck3","neck4"],.35),...$([[0,4.98,-7.45,.27,.95],[0,4.88,-7.95,.25,.95],[0,4.7,-8.45,.17,1.2]],"head",.12),...$([[0,4.72,-7.7,.15],[0,4.58,-8.4,.08,1.7]],"jaw",.05),...$([[0,3.05,1.9,.82],[0,2.95,3.4,.5],[0,2.4,6,.22],[0,2.1,8.6,.11],[0,2.3,11.4,.1]],["tail","tail2","tail3","tail4"],.35),...i.out,...t.out],bones:[["neck","body",[0,3.15,-1.4]],["neck2","neck",[0,3.6,-3]],["neck3","neck2",[0,4.2,-5]],["neck4","neck3",[0,4.75,-6.7]],["head","neck4",[0,4.96,-7.4]],["jaw","head",[0,4.8,-7.7]],["tail","body",[0,3.05,2]],["tail2","tail",[0,2.95,3.4]],["tail3","tail2",[0,2.4,6]],["tail4","tail3",[0,2.1,8.6]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e],eye:["head",.235,5.02,-7.9,.08]}},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Ah([["fl",.75,.1,-.9,2.1,.36,.9],["hl",.7,.1,1.7,1.7,.32,.9]]);return{swim:1,res:.078,paint:xn("#2f7f86","#e6e2c4","#1d5058",.25,.9,"spot",1.7),legs:[],prims:[...$([[0,.1,2.5,.5,1.1],[0,.22,1.2,.95,1.25],[0,.25,-.2,.98,1.3],[0,.25,-1.4,.62,1.1]],"body",.4),...$([[0,.28,-1.2,.56],[0,.5,-3,.36],[0,.8,-5,.27],[0,1.1,-6.9,.22],[0,1.25,-8,.2]],["neck","neck2","neck3","neck4"],.25),...$([[0,1.27,-8.05,.24],[0,1.24,-8.45,.22,1],[0,1.12,-9.05,.1,1.2]],"head",.1),...$([[0,1.08,-8.3,.13,1.2],[0,1,-8.98,.06,1.6]],"jaw",.04),...i.out,...$([[0,.1,2.3,.42],[0,.05,3.6,.2],[0,.1,4.6,.05]],"tail",.2)],bones:[["neck","body",[0,.28,-1.3]],["neck2","neck",[0,.5,-3]],["neck3","neck2",[0,.8,-5]],["neck4","neck3",[0,1.1,-6.9]],["head","neck4",[0,1.26,-8]],["jaw","head",[0,1.14,-8.25]],["tail","body",[0,.1,2.4]],...i.bones],ex:[...xo(6,.13,.07,1.09,1.05,-8.5,-9,.13)],eye:["head",.21,1.36,-8.5,.065]}},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Ah([["fl",.8,-.25,-1.9,2,.5,.9],["hl",.55,-.2,1.7,1.5,.4,.8]]);return{swim:1,big:1,res:.094,paint:xn("#1f5c78","#eef0e2","#123a50",.05,1,"stripe",1.5),legs:[],prims:[...$([[0,0,2.2,.55,.9],[0,.05,.9,.95,1],[0,.05,-.8,1.1,1.05],[0,.05,-2.4,.9,1]],"body",.45),...$([[0,.05,-2.2,.85],[0,.08,-3.4,.72,1]],"neck",.3),...$([[0,.14,-3.4,.72,.95],[0,.16,-4.3,.58,.92],[0,.06,-5.4,.32,.95],[0,0,-6.2,.16,1]],"head",.16),...$([[0,-.3,-3.6,.42,1.1],[0,-.42,-5,.22,1.3],[0,-.36,-6.05,.11,1.4]],"jaw",.06),...i.out,...$([[0,0,1.9,.62,.85],[0,-.02,3.6,.42,.75],[0,.05,5.4,.26,.65],[0,-.35,7.4,.07]],["tail","tail2","tail3"],.3),...$([[0,.1,5.6,.24,.4],[0,1,6.7,.1,.4]],"tail3",.25),...Array.from({length:5},(t,e)=>({a:[0,-.05-e*.07,5.5+e*.35],b:[0,-.5-e*.06,5.9+e*.35],ra:.22,rb:.1,w:.35,k:.15,bone:"tail3"}))],bones:[["neck","body",[0,.05,-2.3]],["head","neck",[0,.1,-3.4]],["jaw","head",[0,-.1,-3.7]],["tail","body",[0,0,2]],["tail2","tail",[0,0,3.6]],["tail3","tail2",[0,.05,5.4]],...i.bones],ex:[...xo(10,.42,.16,-.1,-.08,-4.4,-6.1,.26),...xo(9,.36,.14,-.22,-.26,-4.5,-5.95,.2,"jaw",1)],eye:["head",.54,.34,-4.25,.12],roar:.5}},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Ah([["fl",.5,-.25,-1.2,1.35,.34,.8],["hl",.32,-.2,1.1,.7,.2,.5]]);return{swim:1,fish:1,res:.054,paint:xn("#3a6fb0","#f2f1e6","#24487c",.05,1.1,"stripe",1.2),legs:[],prims:[...$([[0,0,2,.28,.85],[0,.05,.9,.6,.9],[0,.08,-.4,.78,.92],[0,.05,-1.5,.6,.95]],"body",.35),...$([[0,.05,-1.4,.58,.95],[0,.04,-2,.42,.92],[0,0,-2.6,.15,.9],[0,-.02,-3.7,.06]],"head",.16),...$([[0,-.2,-2,.22],[0,-.14,-2.7,.085],[0,-.12,-3.6,.035]],"jaw",.03),...Array.from({length:4},(t,e)=>({a:[0,.6,-.45+e*.16],b:[0,1.38-e*.12,.15+e*.16],ra:.2,rb:.07,w:.4,k:.14,bone:"body"})),...i.out,...$([[0,0,1.8,.3,.8],[0,0,2.9,.15,.7]],"tail",.18),...$([[0,0,2.8,.17,.45],[0,.75,3.55,.14,.4],[0,1.2,3.9,.05,.5]],"tail2",.14),...$([[0,0,2.8,.17,.45],[0,-.7,3.5,.14,.4],[0,-1.1,3.85,.05,.5]],"tail2",.14)],bones:[["head","body",[0,.05,-1.5]],["jaw","head",[0,-.1,-2]],["tail","body",[0,0,1.6]],["tail2","tail",[0,0,2.8]],...i.bones],ex:[],eye:["head",.36,.16,-2.05,.15]}},\uC544\uB974\uCF08\uB860:()=>{let i=Ah([["fl",1,0,-1,2.1,.34,.9],["hl",.8,0,1.4,.95,.3,.7]]),t=xn("#4f8a5a","#f0e2b0","#2f5a3c",.1,1,"spot",1.8);return{swim:1,turtle:1,res:.07,paint:(e,n,s,r,o,a)=>{let l=t(e,n,s,r,o,a);if(n>.12&&Math.abs(s)<2.3&&Math.abs(e)<1.5){let c=Math.abs(e)*1.5,h=s*1.25+Math.floor(c)%2*.5,u=Math.min(Math.abs(c-Math.round(c)),Math.abs(h-Math.round(h)));l.copy(Ct("#a8662f")).lerp(Ct("#e2a552"),ft(.05,.32,u)).multiplyScalar(.85+.3*Ae(e*3,s*3))}return l},legs:[],prims:[{a:[0,.2,-.95],b:[0,.2,1.05],ra:1.15,rb:.92,w:1.32,flat:.62,k:.25,bone:"body"},...$([[0,.15,-1.6,.46],[0,.22,-2.4,.4]],"neck",.2),...$([[0,.25,-2.45,.44],[0,.2,-2.95,.32,.9],[0,.06,-3.35,.15,.8]],"head",.12),...$([[0,-.02,-2.6,.24],[0,-.1,-3.2,.1]],"jaw",.05),...i.out,...$([[0,.05,1.8,.2],[0,0,2.7,.05]],"tail",.12)],bones:[["neck","body",[0,.15,-1.7]],["head","neck",[0,.22,-2.45]],["jaw","head",[0,.1,-2.6]],["tail","body",[0,.05,1.8]],...i.bones],ex:[],eye:["head",.37,.36,-2.78,.095]}}},K2={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:[1.5,-4.05,1.63,-2.75,.6],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[10.5,-6.7,10.64,-5.35,.5],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:[1.415,-3.85,1.51,-2.95,.35],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:[3.65,-4.2,3.76,-2.95,.45],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[1.02,-3.3,1.14,-2.35,.7],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[5.17,-5.2,5.33,-2.95,.75],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[3.745,-4.7,3.82,-3.5,.35],\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:[3.65,-4.2,3.76,-2.95,.45],\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:[2.7,-2.75,2.79,-1.85,.3],\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:[2.315,-1.85,2.4,-1.2,.18],\uAC08\uB9AC\uBBF8\uBB34\uC2A4:[4.61,-2.9,4.71,-2,.26],\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[2.64,-2.65,2.74,-1.85,.4],\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[3.43,-5.6,3.68,-3.6,.4],\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:[4.62,-8.75,4.78,-7.95,.4],\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:[1.05,-9.3,1.13,-8.5,.3],\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:[-.17,-6.5,-.14,-4.1,.7],\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[-.085,-3.9,-.1,-2.3,.2],\uC544\uB974\uCF08\uB860:[-.01,-3.6,.06,-2.75,.35]},j2=Object.keys(Y0),$f={\uD504\uD14C\uB77C\uB178\uB3C8:()=>Ke([...$([[0,0,1.2,.12],[0,0,.6,.3],[0,.05,-.35,.42],[0,.2,-1.05,.24],[0,.42,-1.6,.25]],0,.2),...$([[0,.42,-1.65,.24,.85],[0,.38,-2.2,.13,.8],[0,.25,-3.4,.03]],0,.1),...$([[0,.5,-1.6,.13,.5],[0,.95,-1,.1,.5],[0,1.2,-.3,.03,.6]],0,.1),...$e(i=>[Ve(.16*i,.52,-1.74,.1,0,.06),...$([[.15*i,-.05,.8,.13],[.2*i,-.12,1.6,.05]],0,.08)])],.045,(i,t,e,n,s)=>{let r=Ae(e*2,t*2);return e<-2?Ct("#d9a04c").multiplyScalar(.8+r*.4):t>.62?Ct("#2f8f8a").lerp(Ct("#e0733a"),ft(.8,1.2,t)):Ct("#e6cfa4").lerp(Ct("#a8623a"),ft(-.4,.3,s+(r-.5)))}),\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:()=>Ke([...$([[0,0,1,.1],[0,0,.5,.27],[0,.04,-.35,.36],[0,.16,-.95,.22]],0,.18),...$([[0,.18,-.9,.22],[0,.42,-1.9,.13],[0,.62,-2.8,.13]],0,.12),...$([[0,.66,-2.8,.2,.8],[0,.62,-3.4,.14,.75],[0,.42,-5.1,.025]],0,.1),...$([[0,.78,-2.95,.1,.45],[0,1.12,-2.55,.06,.45]],0,.08),...$e(i=>[Ve(.13*i,.74,-2.95,.08,0,.05),...$([[.14*i,-.05,.7,.12],[.2*i,-.12,1.9,.045]],0,.08)])],.042,(i,t,e,n,s)=>{let r=Ae(e*2,t*2);return e<-3.15?Ct("#e6b45a").lerp(Ct("#c8542e"),ft(-3.6,-4.8,e)*.7).multiplyScalar(.8+r*.4):t>.86?Ct("#d8432f"):Ct("#f4efe0").lerp(Ct("#4c5c78"),ft(-.35,.3,s+(r-.5))).lerp(Ct("#f6f0de"),e<-1&&e>-2.6?.5:0)})},Ch=(i,t,e,n,s,r,o)=>{let a=Math.hypot(t-s,e-r);return Math.abs(i)>n&&a<o?a<o*.55?"#101418":"#ffffff":0},Sn=(i,t,e,n,s=.16)=>({a:i,b:t,ra:e,rb:n,w:s,k:.06,bone:0}),Kf={\uC5F4\uB300\uC5B4:()=>Ke([{a:[0,0,-.35],b:[0,0,.3],ra:.62,rb:.5,w:.34,k:.1,bone:0},Sn([0,.5,0],[0,1.05,.62],.2,.06),Sn([0,-.5,0],[0,-1,.62],.2,.06),Sn([0,0,.75],[0,.3,1.15],.14,.12),Sn([0,0,.75],[0,-.3,1.15],.14,.12),{a:[0,-.05,-.85],b:[0,-.06,-1.05],ra:.16,rb:.08,w:.6,k:.15,bone:0}],.05,(i,t,e)=>{let n=Ch(i,t,e,.06,.14,-.68,.13);return n?Ct(n):Math.sin(e*7.2+.4)>.25&&e<.6?Ct("#22252e"):Ct("#ffd21f").lerp(Ct("#fff6d8"),ft(-.3,.5,-e))}),\uD770\uB3D9\uAC00\uB9AC:()=>Ke([{a:[0,0,-.5],b:[0,0,.45],ra:.42,rb:.3,w:.55,k:.1,bone:0},{a:[0,0,-.6],b:[0,-.02,-.85],ra:.3,rb:.2,w:.7,k:.1,bone:0},Sn([0,.32,-.2],[0,.42,.4],.16,.12),Sn([0,-.3,.15],[0,-.42,.4],.12,.08),Sn([0,0,.8],[0,0,1.15],.16,.26),...$e(i=>[Sn([.2*i,-.05,-.2],[.5*i,-.1,.05],.12,.14,.8)])],.045,(i,t,e)=>{let n=Ch(i,t,e,.06,.1,-.74,.11);if(n)return Ct(n);let s=[-.45,.12,.68].map(o=>Math.abs(e-o+t*t*.25)),r=Math.min(...s);return r<.1?Ct("#ffffff"):r<.15||e>1.22?Ct("#1c1c22"):Ct("#ff6a1f")}),\uD30C\uB791\uB3D4:()=>Ke([{a:[0,0,-.4],b:[0,0,.5],ra:.5,rb:.3,w:.36,k:.1,bone:0},{a:[0,-.02,-.7],b:[0,-.05,-.95],ra:.24,rb:.1,w:.6,k:.12,bone:0},Sn([0,.42,-.3],[0,.42,.6],.14,.1),Sn([0,-.4,-.05],[0,-.38,.6],.12,.09),Sn([0,.02,.95],[0,.42,1.35],.12,.06),Sn([0,-.02,.95],[0,-.42,1.35],.12,.06),Sn([0,0,.6],[0,0,1.05],.16,.14,.3)],.045,(i,t,e)=>{let n=Ch(i,t,e,.06,.12,-.68,.11);if(n)return Ct(n);if(e>.85)return Ct("#ffd52a");let s=Math.hypot((e-.12)*.8,t-.14);return s>.26&&s<.42&&e>-.4?Ct("#10163a"):Ct("#1f7bff").lerp(Ct("#58b6ff"),ft(.1,-.5,t))}),\uBD84\uD64D\uCE58:()=>Ke([{a:[0,0,-.55],b:[0,0,.5],ra:.3,rb:.2,w:.5,k:.1,bone:0},Sn([0,.22,-.1],[0,.5,.35],.14,.05),Sn([0,-.2,.1],[0,-.42,.4],.11,.05),Sn([0,0,.7],[0,.5,1.45],.13,.03),Sn([0,0,.7],[0,-.5,1.45],.13,.03)],.042,(i,t,e)=>{let n=Ch(i,t,e,.05,.07,-.62,.09);return n?Ct(n):Ct("#ff5fb0").lerp(Ct("#a44cff"),ft(-.2,.5,e)).lerp(Ct("#ffd36a"),ft(.9,1.4,e))}),\uC554\uBAA8\uB098\uC774\uD2B8:()=>{let i=[];for(let n=0;n<30;n++){let s=n/29,r=s*12.2+.3,o=.1+s*s*.72,a=.05+s*s*.3;i.push([0,Math.sin(r)*o,Math.cos(r)*o,a,.95])}let t=i[i.length-1],e=Array.from({length:8},(n,s)=>{let r=s/8*6.283;return $([[Math.cos(r)*.13,t[1]+.05+Math.sin(r)*.13,t[2]-.1,.07],[Math.cos(r)*.24,t[1]+.3+Math.sin(r)*.2,t[2]-.75,.02]],0,.06)[0]});return Ke([...$(i,0,.02),...e],.045,(n,s,r)=>{let o=Math.hypot(s,r),a=Math.atan2(s,r);return o>1.13?Ct("#ffb3a0"):(Math.sin(a*11)>.1?Ct("#e2873c"):Ct("#fff0cf")).multiplyScalar(.9)})}},_o=Object.keys(Kf),jf=[...j2,...Object.keys($f)];function Z0(i){if($f[i]||Kf[i])return{geo:($f[i]||Kf[i])()};let t=Y0[i]();{let[_,m,x,y,S]=K2[i],b=t.res*1.05;t.prims.push({a:[0,_,m],b:[0,x,y],ra:b*1.15,rb:b*.8,w:S/b,k:.02,cut:!0,bone:"head"})}t.bones=[["body",null,[0,0,0]],...t.bones];let e={geo:Ke(t.prims,t.res,t.paint,t.bones),low:Ke(t.prims,t.res*2.3,t.paint,t.bones)},n=_=>t.bones.findIndex(m=>m[0]===_),s=(_,m)=>{let x=_.index?_.toNonIndexed():_,y=x.attributes.position.count,S=new Float32Array(y*4),b=new Uint16Array(y*4);for(let T=0;T<y;T++)S[T*4]=1,b[T*4]=n(m);for(let T of Object.keys(x.attributes))["position","normal","color"].includes(T)||x.deleteAttribute(T);return x.setAttribute("skinIndex",new De(b,4)),x.setAttribute("skinWeight",new De(S,4)),x};t.ex.length&&(e.horn=bn(t.ex.map(([_,m])=>s(m,_))));let[r,o,a,l,c]=t.eye;e.eyes=bn([1,-1].map(_=>{let m=Ph(c);return m.rotateY(_>0?.28:Math.PI-.28),m.translate(o*_,a,l),s(m,r)}));let{prims:h,paint:u,ex:f,eye:d,...p}=t;return e.meta=p,e}var J0=i=>{let t={};for(let e in i)if(i[e].a){let n=t[e]=new we;for(let s in i[e].a)n.setAttribute(s,new De(...i[e].a[s]));i[e].i&&n.setIndex(new De(i[e].i,1))}else t[e]=i[e];return t};var $0=(i,t,e)=>new U(i,t,e),Q2=ge("SKIN",{scale:.72}),Dh=ge("SKIN",{scale:1.15}),eg=ge("HORN"),vo=ge("CARD",{roughness:.08,envMapIntensity:1.6});vo.customProgramCacheKey=()=>"eye";{let i=vo.onBeforeCompile;vo.onBeforeCompile=t=>{i(t),t.fragmentShader=t.fragmentShader.replace("rgh = .78;","rgh = .06;").replace(/\{ float bk[^}]*\}/,"")}}var yo={},ng={},Qf=[],ig=[...jf,..._o],sg=i=>yo[i].geo;function rg(){let i=[...jf,..._o].sort((r,o)=>/사우루스|톱스/.test(o)-/사우루스|톱스/.test(r)),t=new Set(i),e={};for(let r of i)ng[r]=new Promise(o=>e[r]=o);let n=(r,o)=>{t.has(r)&&(t.delete(r),yo[r]=o,e[r]())},s=()=>{for(let r of Qf)r.terminate();Qf=[],(async()=>{for(let r of[...t])n(r,Z0(r)),await new Promise(o=>setTimeout(o))})()};try{let r=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",o=0;for(let a=0;a<Ge((navigator.hardwareConcurrency||4)-1,1,5);a++){let l=new Worker("grow.js"+(r?"?"+r:""));Qf.push(l);let c=()=>{o<i.length?l.postMessage(i[o++]):l.terminate()};l.onmessage=h=>{n(h.data[0],J0(h.data[1])),c()},l.onerror=h=>{h.preventDefault(),s()},c()}}catch{s()}}var og=i=>ng[i];function Uh(i){let t=yo[i];if(!t.low)return tb(i,t);let e=new Le,n={},s=[],r=t.meta,o=m=>r.bones.find(x=>x[0]===m)[2];for(let[m,x,y]of r.bones){let S=new Jr,b=x?o(x):[0,0,0];S.position.set(y[0]-b[0],y[1]-b[1],y[2]-b[2]),n[m]=S,s.push(S),x&&n[x].add(S)}let a=new Qs(t.geo,Q2);a.add(n.body),a.updateMatrixWorld(!0);let l=new ga(s),c=[a];t.horn&&c.push(new Qs(t.horn,eg)),c.push(new Qs(t.eyes,vo));for(let m of c)m.bind(l,a.matrixWorld),m.frustumCulled=!1,e.add(m);let h=c[c.length-1];a.castShadow=a.receiveShadow=!0,t.horn&&(c[1].castShadow=!0),e.userData.lod=m=>{let x=m?t.low:t.geo;a.geometry!==x&&(a.geometry=x),h.visible=!m,a.castShadow=!m};let u=r.legs.flatMap((m,x)=>["R","L"].map((y,S)=>[n[m+y],n[m+y+"2"],n[m+y+"3"],(r.legs.length>1?x*.5:0)*Math.PI+S*Math.PI,m==="h"])),f=["neck","neck2","neck3","neck4"].filter(m=>n[m]),d=["tail","tail2","tail3","tail4"].filter(m=>n[m]),p=r.eat||0,_=f.length||1;return e.userData.hip=r.hip||1,e.userData.meta=r,e.userData.anim=(m,x)=>{let y=x.ph,S=x.k||0,b=x.roar||0,T=x.swing||0;if(r.swim){let g=r.fish?1:r.big?.75:.3,v=y*(r.turtle?.6:1);n.body.rotation.y=r.turtle?0:Math.sin(v)*.06*g,d.forEach((A,M)=>{n[A].rotation.y=Math.sin(v-.8-M*.75)*(.16+M*.1)*g});for(let[A,M,C]of[["fl",1,0],["hl",.8,1.4]])for(let[D,L]of[["R",1],["L",-1]])if(n[A+D]){let F=r.fish||r.big?.16:r.turtle?.6:.42;n[A+D].rotation.z=L*(Math.sin(v-C)*F*M+.05),n[A+D].rotation.x=Math.cos(v-C)*F*.5*M}f.forEach((A,M)=>{n[A].rotation.y=Math.sin(m*.8-M*.6)*.09,n[A].rotation.x=Math.sin(m*.6-M*.5)*.05+b*.08}),n.head.rotation.y=Math.sin(m*.8-2)*.1,n.jaw.rotation.x=-(.03+b*(r.roar||.4)),n.body.position.y=Math.sin(v)*(r.turtle?.12:.04);return}for(let[g,v,A,M,C]of u){let D=Math.sin(y+M)*.46*S,L=Math.max(0,Math.cos(y+M))*.75*S*(C?-1:1);g.rotation.x=D+(C?-L*.3:-L*.35),v.rotation.x=L,A.rotation.x=-(g.rotation.x+L)*.7}n.body.position.y=S*Math.abs(Math.sin(y))*.09,n.body.rotation.z=Math.sin(y)*.025*S,n.body.rotation.x=Math.sin(y*2)*.012*S-(x.dip||0);let w=x.eat||0;f.forEach((g,v)=>{n[g].rotation.x=Math.sin(m*1.3-v*.6)*.045+b*(r.roar?.1:.14)-w*p*(1.6/_)-(x.dip||0)*.1,n[g].rotation.y=Math.sin(m*.7-v*.5)*.1*(1-w*.4)+(x.look||0)/_}),n.head.rotation.x=Math.sin(m*1.3+1)*.05+b*.12-(S?Math.sin(y*2)*.02:0)+w*p*.3,n.head.rotation.y=Math.sin(m*.9)*.1,n.jaw.rotation.x=-(.03+Math.max(0,Math.sin(m*1.1))*.04+w*Math.max(0,Math.sin(m*5))*.12+b*(r.roar||.35)),d.forEach((g,v)=>{n[g].rotation.y=Math.sin(m*1.9-v*.8)*(.12+v*.05)*(r.whip?.6:1)+T*Math.sin(m*7-v*.7)*(.32+v*.1),n[g].rotation.x=Math.sin(m*1.1-v)*.04+(x.dip||0)*.8/d.length})},e.userData.anim(0,{ph:0}),e}function ag(i){let t=yo[i],e=[];if(t.low)for(let a of[t.low,t.horn].filter(Boolean)){let l=a.attributes.position,c=a.index,h=c?c.count:l.count;for(let u=0;u<h;u++){let f=c?c.getX(u):u;e.push(l.getZ(f),l.getY(f))}}else return null;let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a=0;a<e.length;a+=2)n=Math.min(n,e[a]),s=Math.max(s,e[a]),r=Math.min(r,e[a+1]),o=Math.max(o,e[a+1]);return{T:e,z0:n,z1:s,y0:r,y1:o}}var ja=i=>{let t=yo[i].geo;t.computeBoundingBox();let e=t.boundingBox;return yo[i].low?e.max.z-e.min.z:11.6};function K0(i,t,e,n,s,r,o){let a=[],l=[],c=[],h=Ct(r),u=Ct(o),f=10;for(let p=0;p<=s;p++){let _=p/s,m=e(_),x=n(_);for(let y=0;y<=f;y++){let S=y/f;a.push(_*t*i,m[1]*(1-S)+x[1]*S-Math.sin(S*Math.PI)*.1*(1-_*.5),Me(m[0],x[0],S));let b=h.clone().lerp(u,ft(.5,1,S)*.8+_*.15).multiplyScalar(.8+.3*on(_*9,S*5)-(Math.abs(Math.sin(_*t*2.6+S*1.5))<.13?.18:0));l.push(b.r,b.g,b.b)}}for(let p=0;p<s;p++)for(let _=0;_<f;_++){let m=p*(f+1)+_;c.push(m,m+1,m+f+1,m+1,m+f+2,m+f+1)}let d=new we;return d.setAttribute("position",new Yt(a,3)),d.setAttribute("color",new Yt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var ed=ge("SKIN",{scale:.9,side:Be}),j0;function Nh(i,t=ed){j0||={};let e=j0[i]||=(()=>{let o=()=>Ct("#a8623a");return{mi:K0(i,2.2,a=>[-.5-.4*Math.sin(a*1.57),.06],a=>[1.05-.3*a-.22*Math.sin(a*Math.PI),0],14,"#b06a40","#e2b078"),mo:K0(i,3.6,a=>[-.9+a*a*1.35,.04],a=>[.75-.38*Math.sin(a*3)+a*a*-.24,0],18,"#b06a40","#8c4a2c"),bi:Ke($([[0,.04,-.45,.2],[1.1*i,.1,-.82,.13],[2.2*i,.06,-.9,.12]],0,.1),.035,o),bo:Ke([...$([[0,0,-.9,.12],[1.3*i,.03,-.74,.07],[3.55*i,.03,.42,.015]],0,.05),...[0,1,2].flatMap(a=>$([[.05*i,0,-.92,.045],[(.05+a*.12)*i,-.06,-1.16+a*.04,.02]],0,.03))],.03,o)}})(),n=new Le,s=new Le,r=(o,a)=>{let l=new re(o,a);return l.castShadow=!0,l.frustumCulled=!1,l};return s.position.set(2.2*i,.05,0),s.add(r(e.mo,t),r(e.bo,Dh)),n.add(r(e.mi,t),r(e.bi,Dh),s),{g:n,flap(o,a=1){let l=Math.sin(o);n.rotation.z=i*(l*.4*a+.08),s.rotation.z=i*(Math.sin(o-.9)*.46*a-.12)}}}var Q0=ge("SKIN",{scale:.9,side:Be,color:"#8fa2c4"});function tb(i,t){let e=i==="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",n=new Le,s=new re(t.geo,Dh);s.castShadow=!0,n.add(s),t.eye||=Ph(e?.06:.07);for(let l of[1,-1]){let c=new re(t.eye,vo);c.position.set(...e?[.19*l,.75,-2.99]:[.23*l,.53,-1.78]),l<0&&(c.rotation.y=Math.PI),s.add(c)}let r=Nh(-1,e?Q0:ed),o=Nh(1,e?Q0:ed);r.g.position.x=-.25,o.g.position.x=.25,n.add(r.g,o.g);let a=e?2.2:4.4;return n.userData.anim=l=>{let c=.4+.6*ft(-.2,.6,Math.sin(l*.5));r.flap(l*a,c),o.flap(l*a,c),s.position.y=-Math.sin(l*a)*.12*c},n.userData.hip=1,n}var td={},rE=ge("CLOTH"),tg=ge("CLOTH",{roughness:.6}),eb=ge("BARK",{});function nb(i){let t=i?"f":"r";if(td[t])return td[t];let e=0,n=[...$([[0,-.35,1.3,.95,1.05],[0,-.2,.3,.92,1],[0,.1,-.55,.72,.92],[0,.42,-1.3,.5,.92],[0,.78,-2,.4,.95]],0,.3),...$([[0,.86,-2.1,.4,1],[0,.98,-2.6,.42,1.08],[0,.86,-3.2,.32,1.1],[0,.74,-3.85,.2,1.25]],0,.14),...$e(l=>[Ve(.36*l,1.27,-2.72,.19,0,.1),...$([[.3*l,1.32,-2.55,.1],[.34*l,1.24,-3.05,.05]],0,.07),Ve(.4*l,.82,-2.45,.24,0,.16),Ve(.13*l,.93,-3.8,.09,0,.06),...$([[.75*l,-.35,.2,.55],[.62*l,-.3,-.5,.35]],0,.3)])],s=[...$([[0,-.35,1.2,.8,1.05],[0,-.22,.2,.82,1.05],[0,.06,-.7,.6,.95],[0,.34,-1.5,.36],[0,.58,-2.2,.3]],0,.25),...$([[0,.62,-2.3,.33,.95],[0,.6,-2.85,.26,.95],[0,.42,-3.6,.14,.9],[0,.2,-4.9,.025]],0,.1),...$([[0,.82,-2.5,.16,.5],[0,1.18,-2.1,.13,.45],[0,1.4,-1.6,.04,.6]],0,.1),...$e(l=>[Ve(.25*l,.78,-2.6,.13,0,.07),Ve(.55*l,-.1,-.6,.34,0,.25)])],r=i?(l,c,h,u,f)=>{let d=Ae(h*2+3,l*2);return h<-3?Ct("#d9a04c").multiplyScalar(.75+d*.5):c>.95&&h<-1.4?Ct("#2f8f8a").lerp(Ct("#e0733a"),ft(1.1,1.4,c)):Ct("#e0c795").lerp(Ct("#9c5834"),ft(-.5,.2,f+(d-.5))).lerp(Ct("#5d2f1c"),Lh.stripe(h,l,4)*.5*ft(.2,.8,f))}:(l,c,h,u,f)=>{let d=Ae(h*1.8+3,l*1.8);return Ct("#d2bb82").lerp(Ct("#4f7a3f"),ft(-.6,.1,f+(d-.5)*.8)).lerp(Ct("#22401f"),Lh.stripe(h,l,4.4)*.68*ft(.1,.7,f)).lerp(Ct("#b8752f"),ft(-2.9,-3.7,h)*.35).multiplyScalar(.8+d*.42)},o=td[t]={body:Ke(i?s:n,.036,r),eye:Ph(i?.085:.12)},a=i?[]:[[.86,-.85],[.93,-1.12],[1.03,-1.4],[1.14,-1.67],[1.25,-1.94],[1.36,-2.2],[1.42,-2.46]].map(([l,c],h)=>vn(.12-h*.009,.36-h*.02,"#c8742e",0,l-.1,c,.55,0,0,.25));return a.length&&(o.spikes=bn(a.map(l=>l.toNonIndexed()))),o}var ib;function sb(){return ib||=(()=>{let i=[...$([[0,.035,.1,.062,1.25],[0,.075,.02,.06,1.35]],0,.05)];for(let e=0;e<4;e++){let n=-.068+e*.045,s=.031-(e===3||e===0?.003:0);i.push(...$([[n,.088,-.005,s],[n,.062,-.075,s],[n,-.004,-.092,s*.95],[n,-.052,-.055,s*.85]],0,.012))}i.push(...$([[-.075,.03,.075,.034],[-.1,.005,-.005,.031],[-.075,-.045,-.05,.026]],0,.02),...$([[0,.015,.14,.066,1.1],[0,-.02,.23,.07,1.05]],0,.05));let t=[...$([[0,-.02,.2,.088,1.05],[0,-.06,.32,.1],[0,-.17,.6,.115],[0,-.36,.98,.14]],0,.05),{a:[0,-.015,.185,0],b:[0,-.022,.215,0],ra:.1,rb:.1,w:1.05,k:.02,bone:0},...[.36,.47,.6,.74].map((e,n)=>({a:[-.05,-.02-(e-.2)*.5,e],b:[.07,-.05-(e-.2)*.42,e+.04],ra:.1,rb:.095,w:1.1,k:.05,bone:0}))];return{hand:Ke(i,.0085,(e,n,s)=>{let r=Ae(e*20,s*20+n*9);return Ct("#b07f4a").multiplyScalar(.6+r*.75)}),sleeve:Ke(t,.017,(e,n,s)=>{let r=s<.235?.55:1;return new Et(r,r,r)})}})()}var Ka=(i,t,e,n,s,r,o,a=0,l=0,c=0)=>Ue(new oi(i,t,e,18,4),n).applyMatrix4(new Kt().compose($0(s,r,o),new Ze().setFromEuler(new qe(a,l,c)),$0(1,1,1))).toNonIndexed();function lg(i,t){let e=i==="fly",n=nb(e),s=sb(),r=new Le,o=(p,_)=>{let m=new re(p,_);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m},a=new Le;a.position.set(0,1.6,0),a.scale.set(.92,.88,1),a.add(o(n.body,Dh)),n.spikes&&a.add(o(n.spikes,eg));for(let p of[1,-1]){let _=o(n.eye,vo);_.position.set((e?.34:.49)*p,e?.8:1.26,e?-2.66:-2.8),_.rotation.y=p>0?.5:Math.PI-.5,a.add(_)}r.add(a);let l=new Le;l.position.set(0,2.72,-1.02);let c=ge("HORN",{metalness:.85,roughness:.3});l.add(o(bn([Ka(.042,.046,1.42,"#7a4a28",0,0,0,0,0,Math.PI/2),Ka(.05,.08,.62,"#5c3519",0,-.3,.03,.1)]),eb),o(bn([Ka(.056,.056,.07,"#d8a645",.7,0,0,0,0,Math.PI/2),Ka(.056,.056,.07,"#d8a645",-.7,0,0,0,0,Math.PI/2),Ka(.062,.062,.1,"#d8a645",0,0,0,0,0,Math.PI/2),Ue(new nr(.13,.02,10,26),"#d8a645").applyMatrix4(new Kt().makeTranslation(0,.16,0)).toNonIndexed()]),c));let h=ge("CLOTH");h.color.set(t);for(let p of[1,-1]){let _=new Le;_.add(o(s.hand,tg),o(s.sleeve,h)),_.scale.set(p*1.35,1.35,1.35),_.position.set(.47*p,.005,.01),_.rotation.set(.12,-.2*p,0),l.add(_)}r.add(l);let u=Ue(new Pn(1,40,24),"#6e3b1f",(p,_)=>.6+.5*_).toNonIndexed();u.scale(.93,.62,1.05),u.translate(0,1.55,.42),r.add(o(u,tg));let f,d;if(e){f=Nh(-1),d=Nh(1);for(let[p,_]of[[f,-1],[d,1]])p.g.position.set(.62*_,1.3,-1.15),p.g.scale.set(1.25,.9,1.05),r.add(p.g)}return r.userData.anim=(p,_,m,x)=>{if(a.rotation.y=-_*.2,a.rotation.z=-_*.1,a.rotation.x=e?Math.sin(p*2.4)*.03+m*.12:Math.sin(x*2)*.03+m*.16,l.rotation.z=-_*.5,l.rotation.y=-_*.22,e){let y=p*(3.2+m*5);f.flap(y),d.flap(y)}},r}var Co={};wp(Co,{CEIL:()=>ks,CN:()=>qh,DEEP:()=>Ao,FLOW:()=>wo,HALF:()=>an,HOMES:()=>Gh,ISLES:()=>Bs,LAG:()=>pn,LOOK:()=>rb,MIST:()=>yb,MISTS:()=>Zh,N:()=>Hn,RIVER:()=>Ti,SNOW:()=>Ro,STEP:()=>Os,SZ:()=>Eo,TOUR:()=>Ad,VOLC:()=>Ye,bakeChunks:()=>gd,bakePlants:()=>_d,bakeRows:()=>md,biome:()=>hs,canopyAt:()=>fr,clamp:()=>Ge,clouds:()=>Vh,eggG:()=>bg,eggMat:()=>Sg,ground:()=>ln,home:()=>xd,inCloud:()=>Td,isles:()=>ub,lerp:()=>Me,lod:()=>Md,makeClouds:()=>bd,makeExtras:()=>Ed,makeNest:()=>Yh,makePools:()=>vd,refill:()=>yd,river:()=>mg,rows:()=>nl,sortClouds:()=>wd,ss:()=>ft,terrain:()=>To,under:()=>Sd,warm:()=>dd});var rb=[{top:"#1f5fb8",hor:"#9cc6e6",sun:"#ffedc9",si:3.6,gnd:"#4d5b2c",env:.75,cov:.4,g:"#5f7d2a",rock:"#7d7566",path:"#a98a5c",fog:330},{top:"#2b62ad",hor:"#eac79a",sun:"#ffe0b4",si:4,gnd:"#8a5a34",env:.7,cov:.33,g:"#a07a48",rock:"#ad6c45",path:"#c2996c",fog:340},{top:"#1c69ae",hor:"#b5e0e2",sun:"#fff0cf",si:3.6,gnd:"#4a6b50",env:.8,cov:.4,g:"#567a30",rock:"#6b7270",path:"#a8966a",fog:330},{top:"#33202c",hor:"#bd6038",sun:"#ffb488",si:3.8,gnd:"#4a2a22",env:.95,cov:.56,g:"#3c3230",rock:"#3a3032",path:"#6f5c52",fog:300},{top:"#2c3a78",hor:"#efb490",sun:"#ffd2a4",si:3.5,gnd:"#54502f",env:.75,cov:.42,g:"#5f8232",rock:"#7c6c60",path:"#b39672",fog:340}].map(i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,typeof e=="string"?Ct(e):e]))),be={ground:ge("GROUND"),rockO:ge("ROCK",{moss:.25,mossC:"#8f7a42"}),rockG:ge("ROCK",{moss:1}),rockD:ge("ROCK"),strata:ge("ROCK",{moss:.8,mossC:"#6f7a38"}),bark:ge("BARK"),plant:ge("CLOTH",{roughness:.7}),egg:ge("EGG"),leaves:ge("CARD",{map:zn.leaves,alphaTest:.42,side:Be,sway:.012}),frond:ge("CARD",{map:zn.frond,alphaTest:.4,side:Be,sway:.012}),fern:ge("CARD",{map:zn.fern,alphaTest:.4,side:Be,sway:.04}),grass:ge("CARD",{map:zn.grass,alphaTest:.4,side:Be,sway:.09}),flowers:ge("CARD",{map:zn.flowers,alphaTest:.4,side:Be,sway:.06}),crystal:new ir,coral:ge("HORN",{roughness:.55,emissive:"#ffffff",emissiveIntensity:0}),kelp:ge("CARD",{map:zn.kelp,alphaTest:.35,side:Be,sway:.035}),fan:ge("CARD",{map:zn.fan,alphaTest:.35,side:Be,sway:.03})};be.crystal=ge("HORN",{emissive:"#ff5a1a",emissiveIntensity:.9,roughness:.2});var Ht=(()=>{let i=7;return(e=0,n=1)=>(i=i*16807%2147483647,e+(n-e)*i/2147483647)})(),je=0,Fs=(i,t)=>Ue(Ke($(i,0,.15),Math.max(.05,i[0][3]*.28)*(je?2:1),()=>new Et(1,1,1)),t),nd=i=>{let t=[],e=je?1.5:1;for(let[n,s,r,o,a]of i)for(let l=0,c=Math.ceil(a*(je?.36:1));l<c;l++){let h=Ht(-.55,1),u=Ht(0,6.283),f=Math.sqrt(1-h*h),d=[f*Math.cos(u),h,f*Math.sin(u)],p=o*Ht(.72,1.02),_=s+d[1]*p*.8;t.push({p:[n+d[0]*p,_,r+d[2]*p],r:[Ht(0,6.28),Ht(-.9,.9),Ht(0,6.28)],w:o*e*Ht(.95,1.35),h:o*e*Ht(.95,1.35),mid:1,n:[d[0],d[1]*.9+.35,d[2]],c:.5+.62*ft(-.6,.9,d[1])*Ht(.85,1.1)})}return as(t)},id=(i,t,e,n)=>Fs([[0,-.4,0,t*1.7],[e*.1,i*.12,0,t*1.05],[e*.4,i*.5,.1,t*.8],[e,i,0,t*.5]],n),ld={tree:()=>[[bn([id(6.2,.42,.5,"#6b5138"),Fs([[.25,3.6,0,.2],[1.8,5.8,.5,.1]],"#6b5138"),Fs([[.2,4,0,.18],[-1.6,6.2,-.4,.09]],"#6b5138")]),be.bark],[nd([[.4,7.8,0,2.3,46],[2.1,6.7,.6,1.7,30],[-1.7,7,-.5,1.8,32],[.3,6.6,1.9,1.5,24],[.2,6.5,-1.9,1.5,24]]),be.leaves]],tall:()=>[[bn([id(11,.5,-.6,"#5d4a36"),Fs([[-.4,7.5,0,.2],[1.6,9.8,.4,.1]],"#5d4a36")]),be.bark],[nd([[-.5,13,0,2.6,52],[1.6,11.2,.4,1.9,34],[-2.4,11.4,-.4,1.9,34],[-.4,10.4,1.8,1.6,24]]),be.leaves]],palm:()=>{let i=[],t=[1.1,7.4];for(let e=0;e<17;e++){let n=e*2.399,s=e/17;i.push({p:[t[0],t[1],0],r:[n,-Me(.35,1.45,s)+.2,Ht(-.25,.25)],w:1.35,h:Ht(3.6,4.7),seg:je?3:7,droop:Me(.42,.62,s),fold:.1,up:.5,shade:.55,c:Me(1.08,.66,s)})}return[[Fs([[0,-.4,0,.46],[.05,.6,0,.3],[.3,3.6,0,.23],[1.1,7.3,0,.2],[1.1,7.6,0,.28]],"#7d6a4d"),be.bark],[as(i),be.frond]]},fern:()=>{let i=[];for(let t=0;t<(je?7:13);t++)i.push({p:[0,.02,0],r:[t*2.399,Me(-.25,-1,t/(je?7:13)),0],w:je?.9:.62,h:Ht(1.3,1.9),seg:je?2:4,droop:.55,fold:.1,up:.6,shade:.4,c:Ht(.8,1.15)});return[[as(i),be.fern]]},grass:()=>{let i=[];for(let t=0;t<6;t++)i.push({p:[Ht(-.8,.8),-.06,Ht(-.8,.8)],r:[t*1.05+Ht(-.4,.4),Ht(-.85,-.25),0],w:Ht(1.1,1.6),h:Ht(.6,1.05),n:[0,1,0],shade:.78,c:1});return[[as(i),be.grass]]},flowers:()=>{let i=[];for(let t=0;t<3;t++)i.push({p:[Ht(-.4,.4),-.05,Ht(-.4,.4)],r:[t*1.05+Ht(-.2,.2),Ht(-.12,.12),0],w:1.5,h:Ht(.95,1.25),n:[0,1,0],shade:.6,c:1});return[[as(i),be.flowers]]},reed:()=>{let i=[];for(let t=0;t<7;t++)i.push({p:[Ht(-.5,.5),0,Ht(-.5,.5)],r:[Ht(0,6.28),Ht(-.12,.12),0],w:1.1,h:Ht(1.6,2.6),n:[0,1,.2],shade:.5,c:.9});return[[as(i),be.grass]]},lily:()=>{let i=[];for(let t=0;t<5;t++){let e=new Ts(Ht(.4,.85),26,.25,5.75);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let s=1;s<n.count;s++)n.setY(s,.05);e.computeVertexNormals(),e.rotateY(Ht(0,6)),e.translate(Ht(-1.7,1.7),.02+t*.006,Ht(-1.7,1.7)),i.push(Ue(e.toNonIndexed(),t%2?"#3f6b2c":"#527c34"))}for(let t=0;t<14;t++){let e=new Pn(.2,10,8);e.scale(.34,.22,1),e.translate(0,0,.17),e.rotateX(t<8?-.35:-.95),e.rotateY(t*(t<8?.785:1.05)),e.translate(.2,.16,.1),i.push(Ue(e.toNonIndexed(),t<8?"#f3a9c4":"#fbe0ea"))}return[[bn(i),be.plant]]},cactus:()=>[[Ue(Ke([...$([[0,-.3,0,.34],[0,3,0,.32],[0,3.3,0,.2]],0,.1),...$([[0,1.3,0,.2],[.85,1.5,0,.22],[.9,2.6,0,.19]],0,.1),...$([[0,1.7,0,.18],[-.7,1.9,.1,.18],[-.75,2.7,.1,.15]],0,.1)],.07,()=>new Et(1,1,1)),"#5e7d45",(i,t,e)=>.72+.34*Math.abs(Math.sin(Math.atan2(e,i)*7))),be.plant]],dead:()=>[[bn([id(5.5,.3,.8,"#2c2422"),Fs([[.3,2.6,0,.15],[1.9,4.6,.5,.05]],"#2c2422"),Fs([[.35,3.2,0,.13],[-1.1,4.9,-.6,.05]],"#2c2422"),Fs([[.7,4.8,0,.1],[1,6.4,-.7,.03]],"#2c2422")]),be.bark]],bush:()=>[[nd([[0,.75,0,1,40],[.8,.5,.2,.7,22],[-.75,.5,-.1,.72,22]]),be.leaves],[bn(Array.from({length:je?10:22},(i,t)=>{let e=t*2.4,n=new Pn(.09,je?5:10,je?4:7);return n.translate(Math.cos(e)*Ht(.6,1.25),Ht(.5,1.35),Math.sin(e)*Ht(.6,1)),Ue(n,"#c7262e")})),be.egg]],coralA:()=>{let i=[],t=(e,n,s,r,o,a,l,c)=>{let h=e+r*a,u=n+a*Ht(.75,1),f=s+o*a;if(i.push(...$([[e,n,s,l],[h,u,f,l*.72]],0,.07)),c)for(let d=0;d<(je?2:3);d++){let p=Ht(0,6.28);t(h,u,f,Math.cos(p)*.75,Math.sin(p)*.75,a*.74,l*.74,c-1)}else i.push({a:[h,u,f],b:[h,u+.05,f],ra:l*.95,rb:l*.95,w:1,k:.05,bone:0})};for(let e=0;e<3;e++){let n=e*2.1;t(Math.cos(n)*.15,-.2,Math.sin(n)*.15,Math.cos(n)*.4,Math.sin(n)*.4,.85,.17,2)}return[[Ue(Ke(i,je?.13:.065,()=>new Et(1,1,1)),"#ffffff",(e,n)=>.55+.5*ft(0,2,n)),be.coral]]},coralB:()=>{let i=new Pn(1.1,je?18:48,je?12:32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.055*Math.sin((on(n*2+4,r*2+s*2)*9+n*3)*3.2)+(on(n*1.4+9,r*1.4)-.5)*.3;t.setXYZ(e,n*o,Math.max(-.2,s*o*.72),r*o)}return i.computeVertexNormals(),[[Ue(i,"#ffffff",(e,n)=>.55+.5*n),be.coral]]},coralC:()=>[[Ue(Ke(Array.from({length:6},(i,t)=>{let e=t*1.9,n=t?.55:0,s=1+rn(t,9)*1.5;return[...$([[Math.cos(e)*n,-.2,Math.sin(e)*n,.2],[Math.cos(e)*n*1.25,s,Math.sin(e)*n*1.25,.3]],0,.08),{a:[Math.cos(e)*n*1.25,s-.3,Math.sin(e)*n*1.25],b:[Math.cos(e)*n*1.3,s+.5,Math.sin(e)*n*1.3],ra:.17,rb:.22,w:1,k:.05,cut:!0,bone:0}]}).flat(),je?.13:.07,()=>new Et(1,1,1)),"#ffffff",(i,t)=>.5+.3*t),be.coral]],fan:()=>[[as(Array.from({length:3},(i,t)=>({p:[Ht(-.25,.25),-.1,Ht(-.2,.2)],r:[t*1.1+Ht(-.3,.3),Ht(-.15,.15),0],w:Ht(2,2.6),h:Ht(1.9,2.5),shade:.6,c:1}))),be.fan]],kelp:()=>{let i=[];for(let t=0;t<(je?3:6);t++)i.push({p:[Ht(-.7,.7),-.1,Ht(-.7,.7)],r:[Ht(0,6.28),Ht(-.1,.1),0],w:je?1.1:.8,h:Ht(4.5,8),seg:5,droop:.12,shade:.55,c:Ht(.9,1.2)});return[[as(i),be.kelp]]},shell:()=>[[bn([0,1,2].map(i=>{let t=i*2.2;new oi(.42,.42,.16,5).dispose();let n=new Es;for(let r=0;r<=40;r++){let o=r/40*6.283,a=.26+.24*Math.pow(Math.abs(Math.cos(o*2.5)),1.4);r?n.lineTo(Math.cos(o)*a*1.4,Math.sin(o)*a*1.4):n.moveTo(a*1.4,0)}let s=new er(n,{depth:.05,bevelEnabled:!0,bevelSize:.06,bevelThickness:.07,bevelSegments:3,curveSegments:4});return s.rotateX(-Math.PI/2),s.translate(Math.cos(t)*1.3,.1,Math.sin(t)*1.3),Ue(s,["#ff8a3a","#ff5d7a","#ffd04a"][i])})),be.coral]],crystal:()=>[[bn(Array.from({length:7},()=>{let i=Ht(.9,2.4),t=new oi(0,Ht(.16,.3),i,6,1);t.translate(0,i/2,0);let e=t.toNonIndexed();return e.computeVertexNormals(),e.rotateX(Ht(-.5,.5)),e.rotateZ(Ht(-.5,.5)),e.translate(Ht(-.6,.6),-.1,Ht(-.6,.6)),Ue(e,"#ff9a52")})),be.crystal]]},sd=(i,t,e,n)=>()=>{let s=new to(1,je?3:9),r=s.attributes.position,o=new U;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);let f=.62+Ae(o.x*1.3+i,o.y*1.3+o.z*1.7+i)*.8;o.multiplyScalar(f),o.y=Math.max(o.y*t,-.4),r.setXYZ(u,o.x,o.y,o.z)}let a=s;a.computeVertexNormals();let l=new Map,c=a.attributes.normal,h=u=>[r.getX(u),r.getY(u),r.getZ(u)].map(f=>f.toFixed(3)).join();for(let u=0;u<r.count;u++){let f=h(u),d=l.get(f)||[0,0,0];d[0]+=c.getX(u),d[1]+=c.getY(u),d[2]+=c.getZ(u),l.set(f,d)}for(let u=0;u<r.count;u++)o.set(...l.get(h(u))).normalize(),c.setXYZ(u,o.x,o.y,o.z);return[[Ue(a,e),n]]};Object.assign(ld,{rockO:sd(1,.8,"#b8713f",be.rockO),rockD:sd(4,.9,"#4b3f40",be.rockD),rockG:sd(8,.7,"#85806f",be.rockG),pillar:()=>{let e=[],n=[],s=[],o=["#c98350","#a9572f","#d49b63","#8f4a2b","#bf6f42"].map(Ct);for(let l=0;l<=46;l++){let c=l/46,h=c*24-1,u=Math.floor(c*17+on(c*6,1)*2),f=(2.5-c*.7+rn(u,4)*.75)*(l===46?.02:1);for(let d=0;d<=30;d++){let p=d/30*6.2832,_=f*(.84+on(Math.cos(p)*1.7+5,Math.sin(p)*1.7+5+h*.05)*.5);e.push(Math.cos(p)*_,h,Math.sin(p)*_);let m=o[(u%5+5)%5];n.push(m.r,m.g,m.b)}}for(let l=0;l<46;l++)for(let c=0;c<30;c++){let h=l*31+c;s.push(h,h+30+1,h+1,h+1,h+30+1,h+30+2)}let a=new we;return a.setAttribute("position",new Yt(e,3)),a.setAttribute("color",new Yt(n,3)),a.setIndex(s),a.computeVertexNormals(),[[a,be.strata]]}});var rd={},ob=["shell","fan","grass","flowers","reed","lily","crystal","pillar"],bo=i=>{if(rd[i])return rd[i];let t=ld[i]();return ob.includes(i)||(je=1,ld[i]().forEach(([e],n)=>{t[n][0].userData.low=e}),je=0),rd[i]=t},cg={},So=(i,t)=>cg[i]||(cg[i]=t()),ab=["tree","tall","palm","fern","grass","flowers","bush","cactus","dead","rockO","rockG","rockD","pillar","coralA","coralB","coralC","fan","kelp","shell"],dd=ab.map(i=>()=>bo(i)),Eo=2880,an=Eo/2,Os=3,Hn=Eo/Os+1,ks=430,Ao=-60,Xh=new Float32Array(Hn*Hn).fill(Ao),fg=(i,t)=>new jr(i.map(([n,s])=>new U(n,0,s)),!1,"centripetal").getSpacedPoints(t),Ti=fg([[-1420,-300],[-1080,-470],[-800,-540],[-480,-410],[-200,-560],[80,-430],[330,-600],[640,-540],[880,-740],[1e3,-1060],[1060,-1420]],260),lb=fg([[0,-130],[-20,-230],[35,-340],[80,-430]],40),cs=241,dg=new Float32Array(cs*cs),pg=new Float32Array(cs*cs);for(let[i,t]of[[dg,[...Ti,...lb]],[pg,Ti]])for(let e=0;e<cs;e++)for(let n=0;n<cs;n++){let s=n*12-an,r=e*12-an,o=1e9;for(let a of t){let l=(a.x-s)**2+(a.z-r)**2;l<o&&(o=l)}i[e*cs+n]=Math.sqrt(o)}var pd=(i,t,e,n,s)=>{let r=Ge((n+an)/e,0,t-1.001),o=Ge((s+an)/e,0,t-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=l*t+a;return(i[u]*(1-c)+i[u+1]*c)*(1-h)+(i[u+t]*(1-c)+i[u+t+1]*c)*h},mg=(i,t)=>pd(dg,cs,12,i,t),ln=(i,t)=>Math.abs(i)>=an||Math.abs(t)>=an?Ao:pd(Xh,Hn,Os,i,t),Ye=[790,330],pn=[-640,380],Ro=[-300,880],wo=[330,690],ls=(i,t,e)=>Math.hypot(i-e[0],t-e[1]);function hs(i,t){return{dr:mg(i,t),can:1-ft(165,222,pd(pg,cs,12,i,t)+(Ae(i*.009+40,t*.009)-.5)*120),vol:1-ft(290,440,ls(i,t,Ye)),snow:1-ft(250,380,ls(i,t,Ro)),flow:1-ft(210,330,ls(i,t,wo)),lag:1-ft(230,330,ls(i,t,pn))}}function cb(i,t){let e=Math.hypot(i,t),n=hs(i,t),s=Ae(i*.0035+30,t*.0035+80),r=e+(s-.5)*520-n.snow*190-n.vol*90,o=1-ft(960,1150,r),a=Ae(i*.013+60,t*.013+20),l=Me(-17,Ao+6,ft(1090,1330,e+(s-.5)*160))+(a-.5)*26+ft(.62,.72,on(i*.02+3,t*.02))*11;if(o<=0)return Math.min(-13,l);let c=Ae(i*.012+9,t*.012+4),h=6+s*20+c*11+ft(.5,.75,s)*26*c;if(n.vol){let u=ls(i,t,Ye),f=Math.atan2(t-Ye[1],i-Ye[0]),d=Ae(Math.cos(f)*4+9,Math.sin(f)*4+u*.012),p=Math.max(u,54);h=Me(h,h*.5+262*Math.pow(Math.max(0,1-p/440),1.45)+(d-.5)*52*ft(50,150,u)-46*(1-ft(30,54,u)),n.vol)}if(n.snow){let u=ls(i,t,Ro),f=Math.pow(Math.max(0,1-u/370),.95),d=1-Math.abs(Ae(i*.011+5,t*.011)-.5)*4.2;h+=n.snow*f*(70+165*Math.max(0,d)+c*40)}if(n.lag){let u=ls(i,t,pn),f=Math.atan2(t-pn[1],i-pn[0]),d=ft(-.15,.35,-Math.cos(f)+(c-.5)*.5);h+=d*62*ft(174,183,u+(c-.5)*14)*(1-ft(230,330,u)),h=Me(h,-13-30*(1-ft(70,160,u+(c-.5)*30))+(Ae(i*.03,t*.03)-.5)*13,1-ft(162,176,u+(c-.5)*14))}if(n.can){let u=27+on(i*.011+3,t*.011)*21,f=n.dr+(Ae(i*.035,t*.035)-.5)*26,d=88+Ae(i*.008+2,t*.008)*44,p=.46*ft(u,u+8,f)+.16*ft(u+17,u+22,f)+.38*ft(u+33,u+43,f);h=Me(h,Math.max(h,d),n.can),h=Me(-22+(c-.5)*7,h,p)}return Me(Math.min(-13,l),h,o)}var nl=32;function md(i){for(let t=Math.floor(Hn*i/nl);t<Math.floor(Hn*(i+1)/nl);t++)for(let e=0;e<Hn;e++)Xh[t*Hn+e]=cb(e*Os-an,t*Os-an)}var qn=40,el=qn*Os,qh=Eo/el,gg=[],hb=[1,2,4,8].map(i=>{let t=qn/i,e=[],n=(r,o)=>o*i*(qn+1)+r*i,s=(qn+1)**2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=n(o,r),l=n(o+1,r),c=n(o,r+1),h=n(o+1,r+1);(o+r)%2?e.push(a,c,l,l,c,h):e.push(a,c,h,a,h,l)}for(let r=0;r<t;r++){let o=(a,l,c,h)=>{let u=s+a*(qn+1)+r*i,f=u+i;h?e.push(l,c,u,c,f,u):e.push(l,u,c,c,u,f)};o(0,n(r,0),n(r+1,0),1),o(1,n(r,t),n(r+1,t),0),o(2,n(0,r),n(0,r+1),0),o(3,n(t,r),n(t,r+1),1)}return new De(new Uint16Array(e),1)}),To=new Le,Mo=["#5f7d2a","#48631f","#a07a48","#3a302e","#7f9a3c","#eef3f8"].map(Ct),Fh=["#7d7566","#ad6c45","#3a3032","#6f767e"].map(Ct);function gd(i){let t=new Et,e=new Et,n=qn+1,s=n*n+n*4,r=(o,a)=>Xh[Ge(a,0,Hn-1)*Hn+Ge(o,0,Hn-1)];for(let o=0;o<qh;o++){let a=-99;for(let y=0;y<=qn;y+=2)for(let S=0;S<=qn;S+=2)a=Math.max(a,r(o*qn+S,i*qn+y));let l=a<-8,c=new Float32Array(s*3),h=new Int8Array(s*4),u=new Uint16Array(s*4),f=new Uint16Array(s*4),d=new Uint8Array(s*4);for(let y=0;y<n;y++)for(let S=0;S<n;S++){let b=o*qn+S,T=i*qn+y,w=y*n+S,g=b*Os-an,v=T*Os-an,A=r(b,T),M=(r(b+1,T)-r(b-1,T))/6,C=(r(b,T+1)-r(b,T-1))/6,D=Math.hypot(M,1,C),L=1/D,F=hs(g,v);c.set([g,A,v],w*3),h.set([-M/D*127,L*127,-C/D*127,0],w*4);let H=ft(.42,.6,Ae(g*.006+11,v*.006));t.copy(Mo[0]).lerp(Mo[1],H).lerp(Mo[4],F.flow),t.lerp(Mo[2],F.can),t.lerp(Mo[3],ft(.1,.6,F.vol));let V=F.snow*ft(88,120,A+(Ae(g*.03,v*.03)-.5)*40);t.lerp(Mo[5],V),t.multiplyScalar(.82+on(g*.03,v*.03)*.4),e.copy(Fh[0]).lerp(Fh[1],F.can).lerp(Fh[2],F.vol).lerp(Fh[3],F.snow),u.set([Math.min(1,t.r)*65535,Math.min(1,t.g)*65535,Math.min(1,t.b)*65535,65535],w*4),f.set([e.r*65535,e.g*65535,e.b*65535,65535],w*4);let P=0;if(F.vol>.3){let O=ls(g,v,Ye),q=Math.atan2(v-Ye[1],g-Ye[0]);P=O<34?1:ft(.8,.97,Math.sin(q*5+(Ae(O*.016,3)-.5)*7))*ft(40,60,O)*(1-ft(180,330,O))}let z=(1-ft(1.5,5.5,A))*(1-F.can*.5)*(1-F.vol);d.set([z*255,Ge((1-L)*2.7+F.vol*.35*(1-ft(380,440,ls(g,v,Ye)))+(F.can>.4?ft(.12,.3,1-L)*.3:0)-V*.32,0,1)*255,F.can*255,P*255],w*4)}for(let y=0;y<4;y++)for(let S=0;S<n;S++){let b=y===0?S:y===1?qn*n+S:y===2?S*n:S*n+qn,T=n*n+y*n+S;c.set([c[b*3],c[b*3+1]-9,c[b*3+2]],T*3);for(let w of[h,u,f,d])for(let g=0;g<4;g++)w[T*4+g]=w[b*4+g]}let p=(y,S=4)=>new De(y,S,S===4),_=[p(c,3),p(h),p(u),p(f),p(d)],m=hb.map(y=>{let S=new we;return["position","normal","color","aRock","aMix"].forEach((b,T)=>S.setAttribute(b,_[T])),S.setIndex(y),S});m[0].computeBoundingSphere();for(let y of m)y.boundingSphere=m[0].boundingSphere;let x=new re(m[3],be.ground);x.receiveShadow=!0,x.renderOrder=3,x.matrixAutoUpdate=!1,x.visible=!l,x.userData={deep:l,gs:m,x:o*el-an+el/2,z:i*el-an+el/2,y:a},To.add(x),gg.push(x)}}var Bs=[[-60,292,60,48],[70,318,-40,30],[-175,306,-45,27],[55,344,160,24],[-640,276,40,34],[420,300,520,32]].map(([i,t,e,n])=>({x:i,y:t,z:e,r:n})),ub=new Le;function fb(i,t){let e=new Pn(1,72,48),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=Math.atan2(a,r),c=.82+Ae(Math.cos(l)*1.6+t,Math.sin(l)*1.6+7)*.42,h=Ae(r*2.6+t,a*2.6+o*3),u=Math.hypot(r,a),f=u>.001?1/u:0;if(o>=0)u=Math.pow(u,.6),o=o*.1+(h-.5)*.05*(1-u);else{let d=-o;u=Math.pow(1-d,.62)*(.94+(h-.5)*.4),o=-Math.pow(d,1.25)*(1+h*.45)}n.setXYZ(s,r*f*u*c*i,o*i,a*f*u*c*i)}return e.computeVertexNormals(),Ue(e,"#8a7d6c")}var Gh=[];function xd(i,t,e,n={}){let s=1e9,r=i,o=t;for(let a=0;a<90;a++){let l=a*2.39996,c=Math.sqrt(a)*(n.far||9),h=i+Math.cos(l)*c,u=t+Math.sin(l)*c,f=1e9,d=-1e9,p=0;for(let _=0;_<12;_++)for(let m of[.35,1]){let x=_/12*6.283,y=ln(h+Math.cos(x)*e*m,u+Math.sin(x)*e*m);f=Math.min(f,y),d=Math.max(d,y)}p=d-f+(f<3?(3-f)*4:0)+c*.05;for(let _ of Gh){let m=Math.hypot(_[0]-h,_[1]-u);m<_[2]+e+10&&(p+=(_[2]+e+10-m)*.8)}p<s&&(s=p,r=h,o=u)}return Gh.push([r,o,e]),[r,o]}var xg=(i,t)=>{let e=1;for(let n of Gh){let s=i-n[0],r=t-n[1],o=n[2]+20;s<o&&s>-o&&r<o&&r>-o&&(e=Math.min(e,ft(n[2]+6,n[2]+20,Math.hypot(s,r))+.02))}return e},il=120,cd=Eo/il,_g={},vg=[],kt=(()=>{let i=424243;return(t=0,e=1)=>(i=i*48271%2147483647,t+(e-t)*i/2147483647)})(),db=new Kt,pb=new Ze,mb=new U(0,1,0),gb=new U,xb=new U,Oh=(i,t,e,n,s=kt)=>{let r=new Float32Array(19);db.compose(gb.set(i,t,e),pb.setFromAxisAngle(mb,s(0,6.28)),xb.set(n,n*s(.88,1.15),n)).toArray(r);let o=s(.76,1.16),a=s(-.09,.09);return r[16]=o*(1+a),r[17]=o,r[18]=o*(1-a),r},Qa=(i,t,e,n,s,r)=>{let o=Math.floor((t+an)/il),a=Math.floor((n+an)/il),l=_g[i]||=new Map,c=a*cd+o,h=l.get(c);h||l.set(c,h=[]);let u=Oh(t,e,n,s);r&&(u[16]*=r.r,u[17]*=r.g,u[18]*=r.b),h.push(u)},yg=(i,t)=>Math.hypot(ln(i+3,t)-ln(i-3,t),ln(i,t+3)-ln(i,t-3))/6,Bh=(i,t)=>ft(.4,.56,Ae(i*.006+11,t*.006)),kh=(i,t,e)=>ft(42,85,i.dr)*(1-ft(.1,.5,i.can))*(1-ft(.05,.3,i.vol))*(1-i.flow*.93)*(1-ft(.35,.75,i.snow))*(Math.hypot(t,e-250)<70?.1:1)*xg(t,e),fr=(i,t)=>ln(i,t)<4?0:17*ft(.12,.6,Bh(i,t)*kh(hs(i,t),i,t));function _d(){let i=(n,s,r)=>{for(let o=0;o<s;o++){let a=Math.sqrt(kt())*1240,l=kt(0,6.2832),c=Math.cos(l)*a,h=Math.sin(l)*a,u=ln(c,h);if(u<2.2)continue;let f=r(c,h,u,hs(c,h),yg(c,h));f&&Qa(n,c,u-.15*f,h,f)}};i("tree",26e3,(n,s,r,o,a)=>r>4&&a<.55&&kt()<(.1+Bh(n,s)*.9)*kh(o,n,s)&&kt(1,2.1)),i("tall",15e3,(n,s,r,o,a)=>r>6&&a<.5&&kt()<Bh(n,s)*kh(o,n,s)&&kt(1,1.9)),i("palm",26e3,(n,s,r,o,a)=>r<11&&a<.5&&kt()<(1-o.can*.75)*(1-o.vol)*ft(26,60,o.dr)*xg(n,s)*(.12+ft(7,3,r)*.4)&&kt(1,1.9)),i("bush",9e3,(n,s,r,o,a)=>r>4&&a<.6&&kt()<(.3+Bh(n,s)*.4)*kh(o,n,s)&&kt(.9,2.2)),i("rockG",5e3,(n,s,r,o,a)=>kt()<(.16+ft(.3,.8,a)*.5+o.lag*.4)*(1-o.can)*(1-o.vol)&&Math.pow(kt(),2)*4+.6),i("rockO",9e3,(n,s,r,o,a)=>o.can>.5&&a<.8&&kt()<.45&&Math.pow(kt(),2)*4+.5),i("rockD",8e3,(n,s,r,o,a)=>o.vol>.15&&a<1&&Math.pow(kt(),2)*5+.6),i("cactus",9e3,(n,s,r,o,a)=>o.can>.7&&r>50&&a<.4&&kt(1,2.1)),i("dead",5e3,(n,s,r,o,a)=>(o.vol>.1||o.can>.8&&kt()<.1)&&a<.8&&r<190&&kt(1,2.2)),i("pillar",700,(n,s,r,o,a)=>o.can>.75&&r>70&&a<.3&&o.dr>80&&kt(1,2.3));let t={coralA:["#ff4f7b","#ff8a3c","#ffd23f","#c86bff"],coralB:["#ffb03a","#59d98e","#ff7fa8","#7f8cff"],coralC:["#a45cff","#ff6f91","#35c9d6","#ffc23d"],fan:["#ff5fa0","#a65cff","#ff9a3c"],kelp:["#8fd04a","#4fc07a","#c9c94a"],shell:["#ffffff"]};for(let n in t)t[n]=t[n].map(Ct);let e=(n,s,r,o,a)=>{for(let l=0;l<s;l++){let c,h,u=kt();if(u<.17){let p=kt(0,6.283),_=Math.sqrt(kt())*172;c=pn[0]+Math.cos(p)*_,h=pn[1]+Math.sin(p)*_}else if(u<.24){let p=Ti[Math.floor(kt(0,Ti.length))];c=p.x+kt(-40,40),h=p.z+kt(-40,40)}else{let p=kt(0,6.283),_=kt(920,1400);c=Math.cos(p)*_,h=Math.sin(p)*_}let f=ln(c,h);f>-7||f<-58||on(c*.045+a,h*.045+a)<.42&&kt()<.88||Qa(n,c,f-.1,h,kt(r,o),t[n][Math.floor(on(c*.03+a*3,h*.03)*1.6*t[n].length+kt())%t[n].length])}};e("coralA",13e3,1.3,3.4,1),e("coralB",8e3,1.1,3,5),e("coralC",8e3,1.2,2.8,9),e("fan",8e3,1.3,2.7,13),e("kelp",8e3,1.2,2.6,17),e("shell",2500,.9,1.8,21);for(let n=0;n<1500;n++){let s=kt(0,6.283),r=kt(900,1400),o=Math.cos(s)*r,a=Math.sin(s)*r,l=ln(o,a);l<-10&&Qa("rockG",o,l-1,a,kt(1,7))}for(let n=0;n<90;n++){let s=kt(0,6.283),r=Math.sqrt(kt())*165,o=pn[0]+Math.cos(s)*r,a=pn[1]+Math.sin(s)*r,l=ln(o,a);l<-10&&Qa("rockG",o,l-1,a,kt(1,5))}for(let n of Bs)for(let s=0;s<n.r*.8;s++){let r=kt(0,6.28),o=Math.sqrt(kt())*n.r*.72;n===Bs[0]&&o<17||Qa(s%5===0?"bush":s%7===3?"rockG":s%3?"tree":"palm",n.x+Math.cos(r)*o,n.y+n.r*.03,n.z+Math.sin(r)*o,kt(.6,1.05))}}var hg=(i,t,e,n)=>{let s=new to(1,2),r=s.attributes.position,o=s.attributes.normal;for(let c=0;c<r.count;c++){let h=r.getX(c),u=r.getY(c),f=r.getZ(c),d=.8+on(h*2.2+5,f*2.2+u*2+5)*.42;r.setXYZ(c,h*d*t,i+u*d*e,f*d*t),o.setXYZ(c,h,u*.8+.35,f)}let a=Ue(s,n,(c,h)=>.45+.6*ft(i-e,i+e,h)),l=Ue(new oi(.35,.5,i,5,1),"#4a3826");return l.translate(0,i/2,0),bn([a,l.toNonIndexed()])};function vd(){let i=(e,n,s,r,o,a)=>{let l=n.map(([c,h])=>{let u=new Ss(c,h,o);return u.count=0,u.frustumCulled=!1,u.castShadow=a,u.receiveShadow=!0,u.instanceColor=new Wn(new Float32Array(o*3),3),u.renderOrder=1+s/1e3,To.add(u),u});vg.push({key:e,ms:l,a:s,b:r,cap:o})},t=e=>bo(e).map(([n,s])=>[n.userData.low||n,s]);for(let[e,n,s]of[["tree",85,260],["tall",90,280],["palm",80,420],["bush",60,240],["rockG",60,420],["rockO",60,360],["rockD",60,420],["cactus",90,300],["dead",100,380],["coralA",45,230],["coralB",45,230],["coralC",45,230],["kelp",60,230]])i(e,bo(e),0,n,700,!0),i(e,t(e),n,s,3600,!0);for(let e of["fan","shell"])i(e,bo(e),0,170,1200,!1);i("pillar",bo("pillar"),0,1500,500,!0),i("tree",[[hg(6.6,3.3,2.7,"#64883a"),be.plant]],260,1500,9e3,!1),i("tall",[[hg(11.2,3,3,"#5a7d34"),be.plant]],280,1500,7e3,!1);for(let[e,n]of[["grass",15e3],["flowers",2600],["fern",1600]]){let s=bo(e).map(([r,o])=>{let a=new Ss(e==="fern"?r.userData.low:r,o,n);return a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.instanceColor=new Wn(new Float32Array(n*3),3),a.renderOrder=4,To.add(a),a});hd[e]={ms:s,cap:n}}}var hd={},tl=new Map,Vi=24;function _b(i,t){let e=i*4096+t,n=tl.get(e);if(n)return n;n={grass:[],flowers:[],fern:[]},tl.set(e,n),tl.size>900&&tl.delete(tl.keys().next().value);let s=(r=0,o=1)=>r+Math.random()*(o-r);for(let r=0;r<300;r++){let o=i*Vi+s(0,Vi),a=t*Vi+s(0,Vi),l=ln(o,a);if(l<3)continue;let c=hs(o,a);if(yg(o,a)>.7||c.vol>.15||c.snow>.3&&l>80||c.can>.3&&Math.random()<c.can*.93||on(o*.13+9,a*.13)<.22)continue;let u=Oh(o,l-.06,a,s(.9,1.7),s);c.can>.3&&(u[16]*=1.1,u[17]*=.78,u[18]*=.5),n.grass.push(u),r<(c.flow>.3?110:5)&&n.flowers.push(Oh(o+.4,l-.05,a,s(.9,1.5),s)),r>285&&c.flow<.3&&n.fern.push(Oh(o,l,a+.5,s(1,1.9),s))}return n}function ug(i,t,e){for(let n of i)n.instanceMatrix.array.set(e.subarray(0,16),t*16),n.instanceColor.array[t*3]=e[16],n.instanceColor.array[t*3+1]=e[17],n.instanceColor.array[t*3+2]=e[18]}var od=(i,t)=>{for(let e of i){e.count=t,e.visible=t>0;for(let[n,s]of[[e.instanceMatrix,16],[e.instanceColor,3]])n.clearUpdateRanges(),n.addUpdateRange(0,t*s),n.needsUpdate=!0}},vb=new Set(["coralA","coralB","coralC","fan","kelp","shell"]);function yd(i){let t=i.some(n=>n.y<14);for(let n of vg){if(vb.has(n.key)&&!t){n.ms[0].count&&od(n.ms,0);continue}let s=0,r=_g[n.key];if(r)for(let[o,a]of r){let l=(o%cd+.5)*il-an,c=(Math.floor(o/cd)+.5)*il-an,h=0;for(let u of i){let f=Math.hypot(l-u.x,c-u.z);f<n.b+85&&(f<200||(l-u.x)*u.fx+(c-u.z)*u.fz>f*.45-110)&&(h=1)}if(h)for(let u of a){let f=1e9;for(let d of i){let p=u[12]-d.x,_=u[13]-d.y,m=u[14]-d.z,x=Math.sqrt(p*p+_*_+m*m);x<f&&(x<70||p*d.fx+m*d.fz>x*.4-60)&&(f=x)}f>=n.a&&f<n.b&&s<n.cap&&ug(n.ms,s++,u)}}od(n.ms,s)}let e=new Set;for(let n of i)if(n.y-ln(n.x,n.z)<88)for(let s=Math.floor((n.x-88)/Vi);s<=(n.x+88)/Vi;s++)for(let r=Math.floor((n.z-88)/Vi);r<=(n.z+88)/Vi;r++){let o=(s+.5)*Vi-n.x,a=(r+.5)*Vi-n.z,l=Math.hypot(o,a);l<100&&(l<40||o*n.fx+a*n.fz>l*.4-22)&&e.add(_b(s,r))}for(let n in hd){let s=0,r=hd[n];for(let o of e)for(let a of o[n])s<r.cap&&ug(r.ms,s++,a);od(r.ms,s)}}function Md(i){let t=i.some(e=>e.y<14);for(let e of gg){let n=e.userData,s=1e9;for(let o of i)s=Math.min(s,Math.hypot(n.x-o.x,n.z-o.z,Math.max(0,o.y-n.y)));let r=s<190?0:s<420?1:s<900?2:3;e.geometry!==n.gs[r]&&(e.geometry=n.gs[r]),e.castShadow=r<2,n.deep&&(e.visible=t&&s<420)}}var Vh=[],zh,ur,ud,Hh;function bd(){let i=(s,r,o,a,l)=>Vh.push({x:s,y:r,z:o,r:a,h:l});for(let s=0;s<150;s++){let r=s*2.39996,o=Math.sqrt((s+.5)/150)*1500;i(Math.cos(r)*o+kt(-50,50),kt(176,226),Math.sin(r)*o+kt(-50,50),kt(34,78),kt(.36,.55))}for(let s of Bs)for(let r=0;r<9;r++){let o=r/9*6.28+kt(-.2,.2),a=s.r*kt(1.25,2.2);i(s.x+Math.cos(o)*a,s.y-s.r*kt(.5,.9),s.z+Math.sin(o)*a,kt(26,46),kt(.35,.5))}for(let s=0;s<26;s++){let r=s/26*6.28*2.4,o=60+s*8;i(-60+Math.cos(r)*o,kt(222,252),60+Math.sin(r)*o,kt(40,66),kt(.3,.42))}let t=[];for(let s of Vh){let r=Math.round(9+s.r*.15);for(let o=0;o<r;o++){let a=kt(0,6.28),l=Math.sqrt(kt())*.82,c=1-l*l,h=kt(0,1)*c*s.h;t.push([s.x+Math.cos(a)*l*s.r,s.y+h*s.r,s.z+Math.sin(a)*l*s.r,s.r*kt(.55,.95)*(.55+c*.5),h/s.h,kt(0,6.28)])}}zh=t,ud=new Uint16Array(t.length).map((s,r)=>r),Hh=new Float32Array(t.length);let e=new ai(1,1),n=new rr;return n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv,n.instanceCount=t.length,n.setAttribute("iA",new Wn(new Float32Array(t.length*4),4)),n.setAttribute("iB",new Wn(new Float32Array(t.length*2),2)),ur=new re(n,new Ne({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...Si.clone(bt.fog),...dn,map:{value:zn.smoke}},vertexShader:"attribute vec4 iA; attribute vec2 iB; varying vec2 u, q; varying vec3 vViewPosition; varying float vFogDepth, hh, fade; varying vec3 sd; void main(){ vec4 m = viewMatrix * vec4(iA.xyz, 1.); float D = -m.z; fade = smoothstep(iA.w * .25, iA.w * 1.1, length(m.xyz)); float c = cos(iB.y), s = sin(iB.y); q = position.xy * 2.; u = uv; m.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(1.5, 1.25); hh = iB.x; vViewPosition = -m.xyz; vFogDepth = D; sd = mat3(viewMatrix) * normalize(vec3(.58, .74, -.34)); sd.xy = mat2(c, -s, s, c) * sd.xy; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 u, q; varying vec3 vViewPosition, sd; varying float vFogDepth, hh, fade; uniform sampler2D map, uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH;
      void main(){ vec4 t = texture2D(map, u); float a = t.a * fade; if (a < .01) discard; float r = min(1., dot(q, q)); vec3 n = normalize(vec3(q + (t.r - .5) * .8, sqrt(1.02 - r) * .8)); float l = clamp(dot(n, sd) * .5 + .5, 0., 1.); l = mix(l, hh, .42); vec3 V = normalize(-vViewPosition); float bk = pow(max(0., dot(V, uSunV)), 6.);
        vec3 c = mix(mix(uSkyH, uSkyT, .5) * .62 + .1, uSunC * .5 + uSkyH * .24, smoothstep(.12, .82, l)); c += uSunC * bk * (1. - t.a * .6) * .5;
        gl_FragColor = vec4(c, a * .92); float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00034); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); }`})),ur.frustumCulled=!1,ur.renderOrder=8,ur}var Sd=i=>{fd.uniforms.uSub.value=i?1:0,ur.visible=!i;for(let t of Mg)t.visible=!i},Mg=[];function wd(i){let t=zh.length;for(let s=0;s<t;s++){let r=zh[s];Hh[s]=(r[0]-i.x)**2+(r[1]-i.y)**2+(r[2]-i.z)**2}ud.sort((s,r)=>Hh[r]-Hh[s]);let e=ur.geometry.attributes.iA,n=ur.geometry.attributes.iB;for(let s=0;s<t;s++){let r=zh[ud[s]];e.array.set([r[0],r[1],r[2],r[3]],s*4),n.array[s*2]=r[4],n.array[s*2+1]=r[5]}e.needsUpdate=n.needsUpdate=!0}function Td(i){let t=0;for(let e of Vh){let n=(i.x-e.x)/e.r,s=(i.z-e.z)/e.r;if(Math.abs(n)>1.2||Math.abs(s)>1.2)continue;let r=(i.y-e.y-e.h*e.r*.3)/(e.r*e.h*1.05);t+=Math.max(0,1-Math.sqrt(n*n+r*r+s*s))}return Math.min(1,t*1.7)}function Yh(){let i=new Le,t=new re(So("nest",()=>bn(Array.from({length:230},(e,n)=>{let s=n*2.39996,r=3.5+(rn(n,1)-.5)*1.7,o=1.6+rn(n,2)*1.8,a=new oi(.035,.06,o,6,2);return a.rotateZ(Math.PI/2+(rn(n,3)-.5)*.7),a.rotateY(-s+Math.PI/2+(rn(n,4)-.5)*.8),a.translate(Math.cos(s)*r,.1+rn(n,5)*1.25*(1-Math.abs(r-3.6)/1.3),Math.sin(s)*r),Ue(a,["#8a6540","#6b4a2c","#a57d4e"][n%3])}))),be.bark);return t.castShadow=t.receiveShadow=!0,i.add(t),["#f0e4cc","#e9d9ba","#f4ead6"].forEach((e,n)=>{let s=new re(bg(),Sg(e)),r=n/3*6.28;s.scale.setScalar(1.7),s.position.set(Math.cos(r)*1.8,1.2,Math.sin(r)*1.8),i.add(s)}),i}function Ed(){let i=new Le,t=new Uint8Array(Hn*Hn);for(let h=0;h<t.length;h++)t[h]=Ge((Xh[h]+14)/18,0,1)*255;let e=new Mi(t,Hn,Hn,oo);e.magFilter=e.minFilter=sn,e.unpackAlignment=1,e.needsUpdate=!0,fd.uniforms.uDepth.value=e;let n=new re(new ai(9e3,9e3,8,8).rotateX(-Math.PI/2),fd);n.renderOrder=5,i.add(n);let s=new re(new Ts(46,40).rotateX(-Math.PI/2),bb);s.position.set(Ye[0],ln(...Ye)+5,Ye[1]),i.add(s);let r=(h,u,f,d,p,_)=>{let m=new re(So("fall",()=>new ai(1,1,6,16)),Sb);m.scale.set(p,f-u,1),m.position.set(h,(u+f)/2,d),m.rotation.y=_,m.renderOrder=6,i.add(m)};for(let[h,u]of[[2.5,13],[2.95,24],[3.35,17],[3.75,11]]){let f=158,d,p;for(;f<215&&(d=pn[0]+Math.cos(h)*f,p=pn[1]+Math.sin(h)*f,!(ln(d,p)>30));f+=1);let _=0;for(let m=f;m<f+25;m+=3)_=Math.max(_,ln(pn[0]+Math.cos(h)*m,pn[1]+Math.sin(h)*m));r(d-Math.cos(h)*4,-2,_-1,p-Math.sin(h)*4,u,Math.atan2(-Math.cos(h),-Math.sin(h))),Zh.push([d-Math.cos(h)*10,p-Math.sin(h)*10])}Bs.forEach((h,u)=>{let f=new re(fb(h.r,u*3.7),wb);if(f.position.set(h.x,h.y,h.z),f.castShadow=f.receiveShadow=!0,f.renderOrder=2,i.add(f),u%2===0){let d=1+u,p=h.r*.93;for(let _ of[0,1.57])r(h.x+Math.cos(d)*p,h.y-h.r*2.3,h.y+h.r*.03,h.z+Math.sin(d)*p,h.r*.13,_+d)}});let o=So("arch",()=>{let h=["#c98350","#a9572f","#d49b63","#8f4a2b"].map(Ct);return Ke([...$(Array.from({length:11},(u,f)=>{let d=f/10*Math.PI;return[Math.cos(d)*62,Math.pow(Math.sin(d),.75)*34,Math.sin(f*1.7)*3,8.5+6*Math.abs(Math.cos(d))+rn(f,3)*2.5]}),0,5)],1.7,(u,f,d)=>{let p=Ae(u*.05,d*.05+f*.02);return h[(Math.floor(f*.3+p*3)%4+4)%4].clone().multiplyScalar(.75+p*.5)})});for(let h of[96,126,146,172]){let u=Ti[h],f=Ti[h+1],d=new re(o,be.strata);d.position.set(u.x,46+h%5*3,u.z),d.rotation.y=Math.atan2(-(f.x-u.x),-(f.z-u.z)),d.scale.set(1.12,1,1.15),d.castShadow=d.receiveShadow=!0,d.renderOrder=2,i.add(d)}let a=(h,u,f,d,p,_)=>{let m=new re(_?So("ring",()=>new eo(62,78,128,1)):So("bow",()=>new eo(62,78,96,1,0,Math.PI)),_?Wh:sl);m.position.set(h,u,f),m.scale.setScalar(d),m.rotation.y=p,m.renderOrder=9,i.add(m)};a(pn[0]-70,-6,pn[1],1.35,1.57),a(wo[0],-10,wo[1]+190,2.2,0),a(-60,330,190,.5,.15,1),a(-120,318,-110,.42,.6,1),a(300,262,380,.55,.8,1);let l=Bs[0],c=Yh();return c.position.set(l.x,l.y+l.r*.06,l.z),c.scale.setScalar(2.1),i.add(c),i.traverse(h=>{(h.material===sl||h.material===Wh)&&Mg.push(h)}),i}var Zh=[],bg=()=>So("egg",()=>{let i=new Pn(.56,28,20),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);t.setXYZ(e,t.getX(e)*(1-n*.24),n*1.28,t.getZ(e)*(1-n*.24))}return i.computeVertexNormals(),Ue(i,"#ffffff")}),Ad=[[0,60,210],[0,42,30],[-15,36,-160],[40,34,-320],[100,34,-440],[200,34,-520],[330,36,-590],[500,44,-560],[620,90,-480],[590,170,-250],[540,190,40],[600,215,330],[560,170,540],[420,60,640],[300,45,760],[190,80,700],[230,180,560],[220,262,340],[130,325,210],[30,340,60],[-60,335,-60],[-190,330,70],[-120,325,190],[-300,235,260],[-430,120,300],[-540,30,350],[-610,-8,370],[-680,-20,400],[-700,-18,330],[-620,-14,300],[-560,4,400],[-560,45,480],[-430,46,520],[-330,40,420],[-240,34,330],[-280,30,210],[-170,30,170],[-70,30,190],[50,32,260],[150,34,230],[210,34,150],[140,40,90],[50,60,120]],ad={},Sg=i=>{if(ad[i])return ad[i];let t=ad[i]=ge("EGG",{envMapIntensity:1.3,emissive:i,emissiveIntensity:.04});return t.color.set(i),t};function wg(i){return i.onBeforeCompile=t=>{t.uniforms.uBend=dn.uBend,t.uniforms.uCamZ=dn.uCamZ,t.vertexShader=`uniform vec2 uBend;uniform float uCamZ;
`+t.vertexShader.replace("vec4 mvPosition = modelViewMatrix[ 3 ];","vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;")},i}var yb=wg(new yi({map:zn.smoke,transparent:!0,opacity:.34,depthWrite:!1})),uE=wg(new yi({map:zn.smoke,transparent:!0,opacity:.85,depthWrite:!1,color:new Et(1.7,1.7,1.75)})),Mb="vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }",fd=Ja({transparent:!0,uniforms:{uDepth:{value:null},uSub:{value:0}},fragmentShader:"uniform sampler2D uDepth;"+Mb+`
  uniform float uSub;
  void main(){ vec2 p = vP.xz; if (uSub > .5) { vec3 V = normalize(vP - cameraPosition); float t = uTime * .03; vec2 q = p * .03; float a = texture2D(uN, q + vec2(t, t * .7)).g * texture2D(uN, q * 1.13 - vec2(t * .8, t)).g, b = texture2D(uN, q * .35 + t * .4).r; float up = smoothstep(.12, .8, V.y), sp = pow(max(0., dot(normalize(V + vec3((b - .5) * .5, 0., (a - .3) * .4)), normalize(vec3(.35, .8, -.4)))), 26.); vec3 c = mix(vec3(.03, .42, .52), vec3(.42, 1.02, 1.0), up * (.55 + b * .7)) + vec3(.75, .95, .85) * pow(1. - a, 6.) * .5 * (.25 + up) + vec3(1.6, 1.6, 1.3) * sp; gl_FragColor = vec4(c, 1.); float ff = 1. - exp(-pow(vFogDepth * .0075, 1.5)); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); return; }
    float D = vFogDepth, wx = smoothstep(${an}., ${an-80}., max(abs(p.x), abs(p.y))); float dep = texture2D(uDepth, (p + ${an}.) / ${Eo}.).r * wx; dep = max(0., 14. / 18. - dep) * 18.;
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
  }`}),bb=Ja({fragmentShader:`
  void main(){ vec2 p = vP.xz * vec2(.03, .03) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }`}),Sb=Ja({transparent:!0,depthWrite:!1,fragmentShader:`
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(1. - vUv.y, 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }`}),sl=Ja({transparent:!0,depthWrite:!1,fog:!1,fragmentShader:`
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }`}),Wh=sl.clone();Wh.uniforms=sl.uniforms;Wh.fragmentShader=sl.fragmentShader.replace(/ \* smoothstep\(-4\., 14\., vP\.y\)/,"");var wb=ge("ROCK",{moss:1,mossC:"#54752b"});var{ground:ti,clamp:rl,lerp:ui,ss:Eg}=Co,ue=(i=0,t=1)=>i+Math.random()*(t-i),ei={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:1,say:["\uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.","\uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694."]},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:22,at:"land",food:"leaf",cry:"long",pit:.82,say:["\uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.","\uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694."]},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:{m:26,at:"land",food:"leaf",cry:"long",pit:1.12,say:["\uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.","\uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694."]},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:.8,say:["\uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.","\uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:{m:9.5,at:"land",food:"leaf",cry:"horn",pit:.88,say:["\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!","\uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694."]},\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:{m:9,at:"land",food:"leaf",cry:"horn",pit:1.25,say:["\uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.","\uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694."]},\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:7.5,at:"land",food:"leaf",cry:"trike",pit:1.22,say:["\uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.","\uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694."]},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:12,at:"land",food:"meat",cry:"rex",pit:.95,say:["\uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!","\uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!","\uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694."]},\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:{m:2,x:1.6,at:"land",food:"meat",cry:"raptor",pit:1,say:["\uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.","\uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694."]},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:{m:1.1,x:2,at:"land",food:"meat",cry:"chirp",pit:1.45,say:["\uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.","\uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!"]},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:{m:6,x:1.1,at:"land",food:"leaf",cry:"chirp",pit:.9,say:["\uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!","\uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:4.5,x:1.25,at:"land",food:"leaf",cry:"trike",pit:1.5,say:["\uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!","\uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694."]},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"land",food:"fish",cry:"rex",pit:1.25,say:["\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.","\uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694."]},\uD504\uD14C\uB77C\uB178\uB3C8:{m:6.5,x:1.5,at:"sky",food:"fish",cry:"ptero",pit:1.2,say:["\uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.","\uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694."]},\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:{m:10.5,x:1.5,at:"sky",food:"meat",cry:"ptero",pit:.8,say:["\uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!","\uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694."]},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:3.5,x:1.5,at:"sea",food:"fish",cry:"sea",pit:1.05,say:["\uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.","\uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694."]},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:{m:11,at:"sea",food:"fish",cry:"sea",pit:.82,say:["\uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.","\uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694."]},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"sea",food:"fish",cry:"mosa",pit:1,say:["\uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!","\uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694."]},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:2.5,x:1.6,at:"sea",food:"fish",cry:"sea",pit:1.55,say:["\uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.","\uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!"]},\uC544\uB974\uCF08\uB860:{m:4.5,x:1.3,at:"sea",food:"fish",cry:"sea",pit:.62,say:["\uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.","\uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694."]}},ni=[],Cd=[],$h,Tb=0,mn={cry(){},splash(){},thud(){},king(){},dare:()=>!1,chase(){},safe(){}},Eb=1.8,Ab=i=>ei[i].m*Eb*(ei[i].x||1)/ja(i);function Un(i,t,e,n,s,r,o,a={}){let l={name:i,mode:o,x:e,z:n,r:s,sp:r,a:ue(0,6.28),dir:Math.random()<.5?1:-1,y:a.y,v:1,t:ue(3,9),go:1,fear:0,said:-999,cry:ue(2,9),m:[],near:1e9,...a},c=Ab(i),h=ja(i)*c;for(let u=0;u<t;u++){let f=u>=t-(a.kids||0),d=c*(f?a.kidK||.42:ue(.92,1.06)),p=Uh(i);p.scale.setScalar(d),p.visible=!1,p.rotation.order="YXZ",$h.add(p);let _=Math.max(3,h*.62),m=Math.floor((u+1)/2),x=u%2?1:-1,y=u?x*m*_*.55+ue(-.15,.15)*_:0,S=m*_*.85+ue(-.15,.15)*_;o==="fly"&&(y=x*m*h*.95,S=m*h*.8),o==="tiny"&&(y=ue(-6,6),S=ue(0,16)),o==="swim"&&(S=m*_*2.1+ue(0,3),y=x*m*_*.9),o==="leap"&&(S=m*_*1.15);let b={P:l,i:u,kid:f,name:i,g:p,k:d,len:h*(f?.42:1),side:rl(y,-s*.75,60),back:S,ph:ue(0,6.28),v:0,eat:0,roar:0,swing:0,seed:ue(0,9),next:ue(4,12),top:new U,up:-1};l.m.push(b),Cd.push(b)}return ni.push(l),l}var Rd=i=>{let t=900;for(;t<1250&&!(ti(Math.cos(i)*t,Math.sin(i)*t)<-.5);t+=4);return[Math.cos(i)*t,Math.sin(i)*t]},Rb=(i,t=-34)=>{let e=1050;for(;e<1270&&!(ti(Math.cos(i)*e,Math.sin(i)*e)<t);e+=6);return[Math.cos(i)*e,Math.sin(i)*e]},Ag=[];function Rg(){let i=pn,t=wo,e=Ye,n=(s,r,o,a,l,c,h,u={})=>{let f=xd(o,a,l+(u.pad||6),u);Ag.push([s,r,f[0],f[1],l,c,h,u])};n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",9,60,170,62,23,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",6,-70,130,24,2.6,"graze",{kids:2}),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,0,235,13,9,"tiny"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",8,150,260,34,4,"graze",{kids:2}),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,130,40,24,2,"tall",{kids:1}),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",4,70,-70,18,2.2,"graze",{kids:1}),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,-120,30,12,3,"butt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",3,-160,200,16,2,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",4,-230,300,40,2.6,"graze",{kids:1}),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",9,250,180,15,0,"nest",{pad:16,kids:5,kidK:.28}),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,-300,170,34,15,"hunt"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-420,90,30,4.4,"stalk"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",2,e[0]-330,e[1]-40,32,4.4,"stalk",{kids:1,kidK:.5}),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,t[0]-40,t[1]+40,30,4,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,t[0]+90,t[1]-60,52,22,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",4,t[0]-110,t[1]-100,22,2.6,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",3,560,640,38,2.6,"graze"),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",3,-330,560,18,2.2,"graze"),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,-120,500,24,2,"tall"),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,420,330,30,15,"hunt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",2,430,470,15,2,"graze"),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,90,420,12,3,"butt"),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,300,760,12,9,"tiny"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",5,-900,200,24,2.6,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,-760,-60,50,22,"run"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-820,560,28,4.4,"stalk"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,60,800,30,4,"graze"),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",7,-620,760,15,0,"nest",{pad:16,kids:4,kidK:.28})}function Cg(i){$h=i;for(let r of Ag)Un(...r);let t=pn;for(let r of[1.9,2.9,.5]){let o=r,a=1e9;for(let h=-12;h<=12;h++){let[u,f]=Rd(r+h*.045),d=0;for(let p=0;p<12;p++)d=Math.max(d,ti(u+Math.cos(p*.524)*34,f+Math.sin(p*.524)*34));d<a&&(a=d,o=r+h*.045)}let[l,c]=Rd(o);Un("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,l,c,34,4,"wade")}Un("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,t[0]+60,t[1]-30,60,5,"wade"),Un("\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,t[0],t[1],78,17,"leap",{y:-11}),Un("\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,t[0]-10,t[1]+10,92,7,"swim",{y:-19,kids:1,kidK:.5}),Un("\uC544\uB974\uCF08\uB860",3,t[0]+20,t[1]-20,56,4,"swim",{y:-15,kids:1}),Un("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,t[0],t[1],45,8,"swim",{y:-24}),[[1.62,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[1.35,"\uC544\uB974\uCF08\uB860",3,-14],[1.95,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",3,-20],[2.35,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[2.7,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-14],[.95,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[.45,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",2,-26],[.1,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,-20],[3.25,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[3.7,"\uC544\uB974\uCF08\uB860",3,-14],[4.4,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-15],[5.1,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,0],[5.8,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26]].forEach(([r,o,a,l])=>{let c=o==="\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",[h,u]=Rb(r,c?-24:l-10);Un(o,a,h,u,c?60:55,{\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:10,\uC544\uB974\uCF08\uB860:4,\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:7,\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:8,\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:18}[o],c?"leap":"swim",{y:c?-11:l})});let e="\uD504\uD14C\uB77C\uB178\uB3C8",n="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",s=r=>Ti[r];Un(e,5,s(112).x,s(112).z,40,13,"fly",{y:62}),Un(e,7,-60,60,130,16,"fly",{y:342}),Un(e,5,0,60,165,14,"fly",{y:82}),Un(e,5,t[0],t[1],120,14,"fly",{y:62});{let[r,o]=Rd(1.7);Un(e,6,r,o,90,14,"fly",{y:40})}Un(n,3,150,130,210,17,"fly",{y:128}),Un(n,1,Ro[0]+120,Ro[1]-150,170,16,"fly",{y:190}),Un(n,2,330,-520,120,16,"fly",{y:165});for(let r of ni)if(r.mode==="nest")for(let o=0;o<3;o++){let a=Yh(),l=o*2.1+.5,c=r.x+Math.cos(l)*7,h=r.z+Math.sin(l)*7;a.position.set(c,ti(c,h),h),a.visible=!1,$h.add(a),(r.nests||=[]).push(a)}Fb()}var Gn={ph:0,k:0,eat:0,roar:0,swing:0,dip:0,look:0};function Ig(i,t,e){Tb=t;for(let n of ni){n.near=1e9,n.who=null;for(let r of e)if(r.on){let o=Math.hypot(n.x-r.p.x,n.z-r.p.z,(n.y??10)-r.p.y);o<n.near&&(n.near=o,n.who=r)}if(n.mode==="stalk"&&Cb(n,i,e),n.nests)for(let r of n.nests)r.visible=n.near<260;n.t-=i,n.fear=Math.max(0,n.fear-i),n.t<=0&&(n.go=n.go?0:1,n.t=n.mode==="run"?n.go?ue(16,30):ue(3,5):n.mode==="hunt"?n.go?ue(6,11):ue(2,4):n.mode==="tiny"?n.go?ue(1.5,4):ue(1,2.5):n.mode==="tall"?n.go?ue(5,8):ue(14,20):n.mode==="stalk"?n.go?ue(12,18):ue(6.5,8):(n.go,ue(7,12)),!n.go&&n.mode==="stalk"&&n.near<330&&mn.king(n));let s=n.go||n.fear>0||/swim|leap|fly|wade/.test(n.mode)?1:0;if(n.v=ui(n.v,s*(n.fear>0&&!/swim|leap|fly/.test(n.mode)?1.7:1),1-Math.exp(-i*2)),n.a+=n.dir*n.sp*n.v/n.r*i,n.near>640){for(let r of n.m)r.g.visible=!1;continue}for(let r of n.m)Ib(n,r,i,t,e)}Ob(i,t,e)}var zs={near:95,high:75,time:15,rate:.86,gap:24};function Jh(i,t){return ti(i,t)>1.2&&fr(i,t)<2&&Math.abs(ti(i+5,t)-ti(i-5,t))<7&&Math.abs(ti(i,t+5)-ti(i,t-5))<7}function Tg(i,t,e,n,s){let r=Math.atan2(t-i.x,e-i.z),o=null;for(let c of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){let h=r+c+(c?(i.o||0)*.01:0),u=Math.sin(h),f=Math.cos(h);if(Jh(i.x+u*7,i.z+f*7)&&Jh(i.x+u*15,i.z+f*15)){o=h;break}}if(o===null)return i.v=ui(i.v,0,Math.min(1,s*4)),!1;i.yaw+=rl(Math.atan2(Math.sin(o-i.yaw),Math.cos(o-i.yaw)),-s*2.6,s*2.6),i.v=ui(i.v,n*Math.max(.25,Math.cos(o-i.yaw)),1-Math.exp(-s*2.5));let a=i.x+Math.sin(i.yaw)*i.v*s,l=i.z+Math.cos(i.yaw)*i.v*s;return Jh(a,l)||!Jh(i.x,i.z)?(i.x=a,i.z=l):i.v*=.8,!0}function Cb(i,t,e){let n=i.m[0],s=n.g.position;if(i.rest=(i.rest??0)-t,!i.hunt){if(i.rest>0||i.near>260||!(s.x||s.z))return;for(let p of e)if(!(!p.on||p.sub||p.idle>12||Math.hypot(s.x-p.p.x,s.z-p.p.z)>zs.near||p.p.y-s.y>zs.high||!mn.dare(i))){i.hunt={r:p,x:s.x,z:s.z,yaw:(n.yaw??0)+Math.PI,v:0,t:0,far:0,stuck:0},p.prey=i,mn.chase(i,p,0);break}return}let r=i.hunt,o=r.r;r.t+=t;let a=o.p.x-r.x,l=o.p.z-r.z,c=Math.hypot(a,l);if(i.near=Math.min(i.near,Math.hypot(c,o.p.y-s.y)),!r.back){let p=Math.hypot(o.vel.x,o.vel.z);if(r.t<1.6){r.v=0;let _=Math.atan2(a,l);r.yaw+=Math.atan2(Math.sin(_-r.yaw),Math.cos(_-r.yaw))*Math.min(1,t*4)}else{let _=Tg(r,o.p.x,o.p.z,c<zs.gap?0:Math.max(o.stop?7:0,Math.min(25,p*zs.rate))*Eg(zs.gap,zs.gap+14,c),t);r.stuck=_?0:r.stuck+t,!r.said&&r.t>3.4&&(r.said=1,mn.chase(i,o,1)),c<42&&n.roar<=0&&Math.random()<t*.8&&(n.roar=.9)}(r.t>zs.time||c>165||r.stuck>1.2||o.sub||!o.on||o.p.y-s.y>zs.high+30||o.idle>14||!mn.dare(i,1))&&(r.back=1,r.t=0,o.prey=null,i.rest=22,mn.safe(i,o,c));return}let h=i.a-i.dir*n.back/i.r,u=i.r+n.side,f=i.x+Math.cos(h)*u,d=i.z+Math.sin(h)*u;Tg(r,f,d,9,t),(Math.hypot(f-r.x,d-r.z)<4||r.t>6&&i.near>330||r.t>60&&!n.g.visible)&&(i.hunt=null)}function Ib(i,t,e,n,s){let r=t.g,o=r.position,a=i.mode,l=a==="fly",c=a==="swim"||a==="leap",h,u,f,d,p=i.sp*i.v,_=0,m=0,x=0,y=r.userData.hip*t.k;if(a==="butt"){let M=t.i>>1,C=t.i%2?1:-1,D=M*1.7+i.a*0+1,L=i.x+Math.cos(M*3.14)*8,F=i.z+Math.sin(M*3.14+.6)*8,H=(n*.16+M*.5)%1,V=t.len*.52,P=H<.35?ui(9,7,H/.35):H<.5?ui(7,0,Math.pow((H-.35)/.15,1.5)):H<.56?0:ui(0,9,Eg(.56,1,H));h=L+Math.cos(D)*C*(V+P),u=F+Math.sin(D)*C*(V+P),d=Math.atan2(Math.cos(D)*C,Math.sin(D)*C),p=H<.35?.8:H<.5?13:H<.56?0:3,t.dip=ui(t.dip||0,H>.33&&H<.6?.5:0,1-Math.exp(-e*9)),C>0&&t.c<.5&&H>=.5&&i.near<150&&mn.thud(i,t),t.c=H}else if(a==="nest"&&!t.kid){let M=t.i*1.57+.8;h=i.x+Math.cos(M)*15,u=i.z+Math.sin(M)*15,d=Math.atan2(Math.cos(M),Math.sin(M)),p=0,x=1}else if(a==="nest"){t.a=(t.a??t.seed)+e*(.28+t.seed*.02)*(i.go||i.fear>0?1:.15);let M=4+t.i%3*3.2;h=i.x+Math.cos(t.a)*M,u=i.z+Math.sin(t.a)*M,d=-t.a+Math.PI,p=M*.35}else{let M=i.r+t.side+(a==="tiny"?Math.sin(n*1.3+t.seed*5)*2.4:0),C=i.a-i.dir*(t.back+(a==="tiny"?Math.sin(n*1.7+t.seed*3)*2:0))/i.r;h=i.x+Math.cos(C)*M,u=i.z+Math.sin(C)*M,d=-C+(i.dir>0?Math.PI:0)}let S=!t.i&&i.hunt;S&&(h=S.x,u=S.z,d=S.yaw+Math.PI,p=S.v);let b=ti(h,u);if(l)f=i.y+Math.sin(n*.4+i.a)*6+Math.sin(n*.7+t.seed)*1.6,m=i.dir*.2;else if(a==="leap"){let M=n*1.05+t.back*.09+t.seed*.1,C=Math.sin(M),D=i.y-2,L=7+t.seed*.35;f=C>0?ui(D,L,C):D+C*3,f=Math.max(f,b+4),_=Math.cos(M)*(C>0?.75:.2);let F=f>0?1:0;t.up>=0&&F!==t.up&&i.near<260&&mn.splash(h,u,1),t.up=F}else if(a==="swim")f=Math.min(-3,Math.max(i.y+Math.sin(n*.3+t.seed)*3.5+t.i%3*2.2,b+4+t.len*.12)),_=Math.cos(n*.3+t.seed)*.08,m=i.dir*.12;else{if(f=b-.1,a==="wade"){let L=-y*.95;b<L?(f=L,t.float=1):t.float=0,t.dip=ui(t.dip||0,Math.sin(n*.35+t.seed)>.82&&b<1?.32:0,1-Math.exp(-e*3))}let M=Math.max(2,t.len*.3),C=Math.sin(d),D=Math.cos(d);t.float||(_=rl((ti(h-C*M,u-D*M)-ti(h+C*M,u+D*M))/(2*M),-.45,.45))}let T=1e9,w=0,g=rl(150+t.len*9,160,520)*(l?1.35:1);for(let M of s)if(M.on){let C=h-M.p.x,D=f-M.p.y,L=u-M.p.z,F=Math.hypot(C,D,L);T=Math.min(T,F),F<g&&(F<t.len+25||S&&!S.back||-C*Math.sin(M.yaw)-L*Math.cos(M.yaw)>F*.42-t.len)&&(!c||f>-4||M.p.y<6)&&(w=1)}if(t.ds=T,r.visible=!!w,o.set(h,f,u),t.roar>0&&(t.roar-=e),t.swing>0&&(t.swing-=e),!w||(t.yaw===void 0&&(t.yaw=d),t.yaw+=Math.atan2(Math.sin(d-t.yaw),Math.cos(d-t.yaw))*Math.min(1,e*5||1),t.pi=ui(t.pi??_,_,Math.min(1,e*6)),r.rotation.set(t.pi,t.yaw,m),r.userData.lod&&r.userData.lod(T>45+t.len*1.7),T>300&&!l&&Math.random()<.5))return;if(l){r.userData.anim(n+t.seed),t.top.set(h,f+2.4*t.k,u);return}let v=t.roar>0?Math.sin(Math.min(1,t.roar)*Math.PI*.5):0;if(c){t.ph+=e*(r.userData.meta.turtle?1.6:r.userData.meta.fish?7:2.2)*(1+(i.fear>0?.8:0)),Gn.ph=t.ph,Gn.roar=v,r.userData.anim(n+t.seed,Gn),t.top.set(h,f+t.len*.13,u);return}if(t.v=ui(t.v,p,1-Math.exp(-e*4)),t.ph+=e*3.4*t.v/Math.max(.6,y)*(t.kid?.8:S&&t.v>10?.75:1),t.float&&(t.ph+=e*2),i.mode==="stalk"&&!t.kid&&t.v>1){let M=Math.floor(t.ph/Math.PI);M!==t.stp&&(t.stp=M,mn.thud(i,t,S&&!S.back?1.25:.55))}let A=t.v<.6&&a!=="butt";t.eat=ui(t.eat,A&&v===0&&ei[i.name].food!=="meat"&&a!=="wade"?.5+.5*Math.sin(n*.5+t.seed*2):0,1-Math.exp(-e*1.6)),t.next-=e,t.next<0&&(t.next=ue(6,14),/안킬로|디플로|스테고/.test(i.name)&&(t.swing=2.4)),Gn.ph=t.ph,Gn.k=t.float?.35:rl(t.v/2.5,0,1)*(t.v>10?1.55:1),Gn.eat=t.eat,Gn.roar=v,Gn.swing=t.swing>0?Math.sin(Math.min(1,t.swing/2.4)*Math.PI):0,Gn.dip=t.dip||0,Gn.look=a==="hunt"&&!i.go?Math.sin(n*2+t.seed)*.6:0,r.userData.anim(n+t.seed,Gn),Gn.swing=Gn.dip=Gn.look=Gn.eat=0,t.top.set(h,f+(t.H||=new Kn().setFromObject(r).max.y-f)+1.2,u)}function Pg(i,t){for(let e of ni)e!==i&&Math.hypot(e.x-i.x,e.z-i.z)<t&&(e.fear=6)}function Lg(i){let t=null;for(let e of ni)if(!(e.near>190)){e.fear=3.5;for(let n of e.m)n.g.visible&&!/run|tiny/.test(e.mode)&&(n.roar=ue(.9,1.6));(!t||e.near<t.near)&&(t=e)}return t}var Io={},Dg=[],Pb=new Kt,Lb=new Ze,Db=new qe(0,0,0,"YXZ"),Nb=new U,Ub=new U,Ng=260;function Fb(){let i=ge("FISH");_o.forEach(n=>{let s=new Ss(sg(n),i,Ng);s.count=0,s.frustumCulled=!1,s.visible=!1,$h.add(s),Io[n]=s});let t=pn,e=(n,s,r)=>{let o=ti(n,s);if(o>-9)return;let a=_o[r%5],l=a==="\uC554\uBAA8\uB098\uC774\uD2B8";Dg.push({n:a,x:n,z:s,y:Math.max(o+5,Math.min(-4,o*ue(.35,.8))),r:ue(7,20),sp:l?1.6:ue(4,7.5),a:ue(0,6.28),dir:Math.random()<.5?1:-1,f:Array.from({length:l?7:24},()=>[ue(-4.5,4.5),ue(-3,3),ue(0,15),l?ue(1,2):ue(.8,1.6),ue(0,6)])})};for(let n=0;n<24;n++){let s=n*2.39996,r=Math.sqrt((n+.5)/24)*140;e(t[0]+Math.cos(s)*r,t[1]+Math.sin(s)*r,n)}for(let n=0;n<190;n++){let s=n*2.39996,r=ue(1060,1330);e(Math.cos(s)*r,Math.sin(s)*r,n)}for(let n=8;n<250;n+=7)e(Ti[n].x,Ti[n].z,n)}function Ob(i,t,e){let n=e.filter(s=>s.on&&s.p.y<6);for(let s in Io)Io[s].count=0;if(n.length)for(let s of Dg){let r=1e9;for(let a of n)r=Math.min(r,Math.hypot(s.x-a.p.x,s.z-a.p.z));if(s.a+=s.dir*s.sp/s.r*i*(r<16?2.4:1),r>190)continue;let o=Io[s.n];for(let[a,l,c,h,u]of s.f){if(o.count>=Ng)break;let f=s.a-s.dir*c/s.r,d=s.r+a+Math.sin(t*.9+u)*.8,p=s.x+Math.cos(f)*d,_=s.z+Math.sin(f)*d;Pb.compose(Nb.set(p,Math.min(-.8,s.y+l+Math.sin(t*.7+u)*.7),_),Lb.setFromEuler(Db.set(Math.cos(t*.7+u)*.1,-f+(s.dir>0?Math.PI:0),0)),Ub.setScalar(h)).toArray(o.instanceMatrix.array,o.count*16),o.count++}}for(let s in Io){let r=Io[s];r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0)}}var Yd={};wp(Yd,{begin:()=>Vd,end:()=>Wd,peek:()=>jb,setup:()=>Gd,step:()=>Xd,study:()=>ke,view:()=>qd});var Lt,us,Po,Fn,dr,Ld,Dd,ol=0,Id=0,kg=!1,Nd=0;function Ud(){if(Lt){Lt.resume();return}Lt=new(window.AudioContext||window.webkitAudioContext),us=Lt.createDynamicsCompressor(),Po=Lt.createBiquadFilter(),Po.type="lowpass",Po.frequency.value=2e4,Po.Q.value=.4,us.connect(Po).connect(Lt.destination),Hb(),Fn=Lt.createGain(),Fn.gain.value=.5,Fn.connect(us),Ld=Lt.createBuffer(1,Lt.sampleRate*2,Lt.sampleRate);let i=Ld.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;let t=Fd(!0),e=Lt.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=.5,dr=Lt.createGain(),dr.gain.value=0,t.connect(e).connect(dr).connect(us),t.start();let n=()=>Dd=speechSynthesis.getVoices().filter(s=>s.lang.replace("_","-").startsWith("ko")).sort((s,r)=>/yuna|유나|google/i.test(r.name)-/yuna|유나|google/i.test(s.name))[0];window.speechSynthesis&&(n(),speechSynthesis.onvoiceschanged=n)}var Fd=i=>{let t=Lt.createBufferSource();return t.buffer=Ld,t.loop=!!i,t};function Od(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function ii(i,t,e,n,s,r,o,a=us){let l=Lt.createOscillator(),c=Lt.createGain();l.type=i,l.frequency.setValueAtTime(t,n),l.frequency.exponentialRampToValueAtTime(e,n+s+o),Od(c,n,s,r,o),l.connect(c).connect(a),l.start(n),l.stop(n+s+o+.05)}function Lo(i,t,e,n,s,r,o,a=1,l=us){let c=Fd(),h=Lt.createBiquadFilter(),u=Lt.createGain();h.type=t,h.Q.value=a,h.frequency.setValueAtTime(e,i),h.frequency.exponentialRampToValueAtTime(n,i+r+o),Od(u,i,r,s,o),c.connect(h).connect(u).connect(l),c.start(i,Math.random()),c.stop(i+r+o+.05)}var Pd=0,Ug=0,Bb=[0,2,4,7,9,12,14,16,19,21,24],Vn={egg(){if(!Lt)return;let i=Lt.currentTime;Pd=i-Ug<1.4?Math.min(Pd+1,10):0,Ug=i;let t=523*2**(Bb[Pd]/12);ii("triangle",t,t,i,.005,.3,.28),ii("sine",t*2,t*2,i+.05,.005,.16,.3)},step(i=1){if(!Lt)return;let t=Lt.currentTime;ii("sine",95,42,t,.004,.34*i,.13),Lo(t,"lowpass",500,150,.09*i,.003,.07)},splash(i=1){if(!Lt)return;let t=Lt.currentTime;Lo(t,"bandpass",2400,500,.4*i,.01,.4,.7)},rustle(){if(!Lt)return;let i=Lt.currentTime;for(let t=0;t<4;t++)Lo(i+t*.05,"highpass",2500,3800,.16,.005,.07)},puff(){Lt&&Lo(Lt.currentTime,"lowpass",1400,200,.3,.03,.4)},thud(i=1){if(!Lt||i<.03)return;let t=Lt.currentTime;ii("sine",80,26,t,.005,.8*i,.4),Lo(t,"lowpass",400,80,.5*i,.005,.35)},roar(i=0){if(!Lt)return;if(!i&&Do.me){No("me",1);return}let t=Lt.currentTime,e=i?1:2.1,n=i?1.5:.7,s=Lt.createBiquadFilter(),r=Lt.createGain();s.type="lowpass",s.frequency.setValueAtTime(500*e,t),s.frequency.linearRampToValueAtTime(1500*e,t+n*.35),s.frequency.linearRampToValueAtTime(300*e,t+n),s.Q.value=3,Od(r,t,.08,i?.55:.4,n),s.connect(r).connect(us);for(let l of[1,1.01,1.5]){let c=Lt.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(75*e*l,t),c.frequency.linearRampToValueAtTime(135*e*l,t+n*.3),c.frequency.exponentialRampToValueAtTime(48*e*l,t+n);let h=Lt.createOscillator(),u=Lt.createGain();h.frequency.value=27,u.gain.value=14*e,h.connect(u).connect(c.frequency),c.connect(s),c.start(t),h.start(t),c.stop(t+n+.2),h.stop(t+n+.2)}let o=Fd(!0),a=Lt.createGain();a.gain.value=.5,o.connect(a).connect(s),o.start(t),o.stop(t+n+.2)},cue(){if(!Lt)return;let i=Lt.currentTime;ii("triangle",660,660,i,.005,.25,.12),ii("triangle",880,880,i+.12,.005,.25,.2)},join(){if(!Lt)return;let i=Lt.currentTime;[0,4,7,12].forEach((t,e)=>{let n=440*2**(t/12);ii("triangle",n,n,i+e*.08,.005,.25,.25)})},fanfare(){if(!Lt)return;let i=Lt.currentTime;[[0,0],[.18,0],[.36,0],[.54,7],[.9,4],[1.15,7],[1.4,12]].forEach(([t,e])=>{for(let n of[0,4,7]){let s=392*2**((e+n)/12);ii("triangle",s,s,i+t,.01,.14,t>1.3?1.6:.3)}})}},Kh=0;function fi(i,t=1){if(!Lt||!window.speechSynthesis)return!0;if(speechSynthesis.speaking||speechSynthesis.pending){if(t<Kh)return!1;speechSynthesis.cancel()}let e=new SpeechSynthesisUtterance(i);return Dd&&(e.voice=Dd),e.lang="ko-KR",e.rate=t===1?1.15:.92,e.pitch=1.15,Kh=t,Fn.gain.setTargetAtTime(.22,Lt.currentTime,.08),e.onend=()=>{Kh===t&&(Kh=0),Fn.gain.setTargetAtTime(.5,Lt.currentTime,.3)},speechSynthesis.speak(e),fi.last=e,!0}function jh(i,t=0){kg=i,Nd=t,Lt&&i&&ol<Lt.currentTime&&(ol=Lt.currentTime+.1),dr&&dr.gain.setTargetAtTime(i?.05:0,Lt.currentTime,.6)}var kb=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[5,9,12],[7,11,14],[0,4,7]],zb=[12,-1,16,19,-1,16,12,-1,14,-1,11,14,19,-1,-1,-1,16,-1,12,16,21,-1,19,-1,17,16,14,12,14,-1,-1,-1,12,-1,16,19,24,-1,19,16,17,-1,21,-1,19,17,16,14,11,-1,14,-1,19,-1,17,14,12,-1,7,-1,12,-1,-1,-1];function zg(){if(!Lt||!kg)return;let i=60/126/2,t=[0,2,0,-3,0][Nd],e=Nd===3;for(;ol<Lt.currentTime+.15;){let n=Id%64,s=kb[n>>3],r=ol,o=l=>261.6*2**((l+t-(e&&[4,9,11,16,21,23].includes((l%24+24)%24)?1:0))/12);if(n%4===0){ii("sine",120,45,r,.004,.4,.16,Fn);let l=s[0]-24;ii("triangle",o(l),o(l),r,.01,.32,.3,Fn)}if(n%4===2&&Lo(r,"highpass",5e3,7e3,.07,.003,.06,1,Fn),n%2){let l=s[(n>>1)%3];ii("sine",o(l),o(l),r,.004,.1,.16,Fn)}let a=zb[n];a>=0&&Math.floor(Id/64)%3!==2&&(ii("triangle",o(a),o(a),r,.008,.15,.32,Fn),ii("sine",o(a)*3,o(a)*3,r,.003,.03,.09,Fn)),Id++,ol+=i}}var Hg=i=>{dr&&dr.gain.setTargetAtTime(i,Lt.currentTime,.3)},Do={},Fg={king:3,rex:3,trike:3,long:3,horn:3,raptor:3,chirp:3,ptero:3,sea:3,mosa:2,me:2},Og=0,Gg=0;async function Hb(){let i=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"";for(let t in Fg)for(let e=1;e<=Fg[t];e++)fetch(`snd/${t}${e}.mp3${i?"?"+i:""}`).then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>Lt.decodeAudioData(n)).then(n=>(Do[t]||=[]).push(n)).catch(()=>{})}function No(i,t=1,e=1){if(!Lt||t<.03)return!1;let n=Lt.currentTime;if(!Do[i])return i==="rex"&&Vn.roar(1),!1;if((n<Gg||n-Og<.6)&&t<.9)return!0;Og=n;let s=Lt.createBufferSource(),r=Lt.createGain(),o=Do[i];return s.buffer=o[Math.floor(Math.random()*o.length)],s.playbackRate.value=e*(.94+Math.random()*.12),r.gain.value=t,s.connect(r).connect(us),s.start(),Fn.gain.setTargetAtTime(.3,n,.05),Fn.gain.setTargetAtTime(.5,n+s.buffer.duration,.4),!0}var Bd=()=>!!window.speechSynthesis&&speechSynthesis.speaking;function pr(i=1,t=1){if(!Lt||!Do.king)return!1;let e=Lt.currentTime,n=Lt.createBufferSource(),s=Lt.createGain(),r=Do.king;pr.n=((pr.n??-1)+1)%r.length,n.buffer=r[pr.n],n.playbackRate.value=t,s.gain.value=i,n.connect(s).connect(us),n.start();let o=n.buffer.duration/t;return Gg=e+o*.75,Fn.gain.cancelScheduledValues(e),Fn.gain.setTargetAtTime(.05,e,.12),Fn.gain.setTargetAtTime(.5,e+o*.8,.9),!0}var Bg=0;function Vg(i){!Lt||i===Bg||(Bg=i,Po.frequency.setTargetAtTime(i?1100:2e4,Lt.currentTime,.15))}var Gb=["\uAE30\uC5ED","\uC30D\uAE30\uC5ED","\uB2C8\uC740","\uB514\uADFF","\uC30D\uB514\uADFF","\uB9AC\uC744","\uBBF8\uC74C","\uBE44\uC74D","\uC30D\uBE44\uC74D","\uC2DC\uC637","\uC30D\uC2DC\uC637","\uC774\uC751","\uC9C0\uC752","\uC30D\uC9C0\uC752","\uCE58\uC753","\uD0A4\uC754","\uD2F0\uC755","\uD53C\uC756","\uD788\uC757"],Vb="\u3131\u3132\u3134\u3137\u3138\u3139\u3141\u3142\u3143\u3145\u3146\u3147\u3148\u3149\u314A\u314B\u314C\u314D\u314E",Wb=i=>Math.floor((i.charCodeAt(0)-44032)/588),Xb=i=>(i.charCodeAt(i.length-1)-44032)%28>0,Zg=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB098\uBB34","\u{1F333}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBC14\uB2E4","\u{1F30A}"],["\uBE0C\uB77C\uD0A4\uC624","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAD6C\uB984","\u2601\uFE0F"],["\uD2B8\uB9AC\uCF00\uB77C","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD558\uB298","\u{1F308}"],["\uB78D\uD1A0\uB974","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974"],["\uD3EC\uB3C4","\u{1F347}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uACE0\uB798","\u{1F433}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD1A0\uB07C","\u{1F430}"],["\uB514\uD50C\uB85C","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4"],["\uC0AC\uACFC","\u{1F34E}"],["\uAC08\uB9AC\uBBF8","\uAC08\uB9AC\uBBF8\uBB34\uC2A4"],["\uC6B0\uC720","\u{1F95B}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uAE30\uCC28","\u{1F682}"]],qb=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uC0B0","\u26F0\uFE0F"],["\uBB3C","\u{1F4A7}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAF43","\u{1F337}"],["\uC0C8","\u{1F424}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBCC4","\u2B50"],["\uACF0","\u{1F43B}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uCC28","\u{1F697}"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB2EC","\u{1F319}"],["\uC18C","\u{1F42E}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uADE4","\u{1F34A}"],["\uB098\uBB34","\u{1F333}"]],Wg=[...new Set((Zg.map(i=>i[0]).join("")+"\uAC00\uB2E4\uB9C8\uC790\uCC28\uD30C\uD558\uACE0\uAD6C\uB178\uB3C4\uB85C\uBAA8\uBCF4\uC218\uC720\uC8FC\uD638").split(""))],Jg=["#ff8a3d","#2fb6c9"],kd={};function $g(i,t,e){let n=i+t;if(kd[n])return kd[n];let s=document.createElement("canvas");s.width=s.height=320;let r=s.getContext("2d");if(r.textAlign="center",r.textBaseline="middle",e)r.font='230px "Apple Color Emoji","Noto Color Emoji",sans-serif',r.fillText(i,160,176);else{r.shadowColor="#0a1f1488",r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=Jg[t],r.beginPath(),r.arc(160,156,138,0,7),r.fill(),r.shadowColor="#0000",r.fillStyle="#fffaf0",r.beginPath(),r.arc(160,156,118,0,7),r.fill(),r.fillStyle="#26302a",r.font='168px Jua,"Apple SD Gothic Neo",sans-serif';let a=r.measureText(i);r.fillText(i,160,156+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2)}let o=new _a(s);return o.colorSpace=yn,o.anisotropy=4,kd[n]=o}var Xg=()=>{let i=new js(new yi({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,color:new Et(1.03,1.03,1.03)}));return i.renderOrder=12,i.visible=!1,i},Yb=()=>{let i=new re(new nr(9.5,.32,10,48),new Bi({color:"#ffe9a0",transparent:!0,opacity:.85,fog:!1}));return i.renderOrder=11,i.visible=!1,i},ke={on:!1,level:[1,0]},Uo=[0,1].map(i=>({i,w:null,n:0,at:0,L:[],miss:0,wait:0,ask:0,show:0,order:[],g:new Le,box:document.getElementById("word"+i)})),qg,Hd,Kg,jg;function Gd(i,t,e,n){qg=i,Hd=t,jg=e,Kg=n;for(let s of Uo){for(let r=0;r<3;r++){let o=Xg();s.g.add(o),s.L.push({e:o,t:"",p:new U,a:0,on:0,bye:0})}s.ring=Yb(),s.pic=Xg(),s.g.add(s.ring,s.pic),s.g.visible=!1,qg.add(s.g)}}function Vd(){for(let i of Uo){i.order=[],i.w=null,i.show=0,i.wait=1.2;for(let t of i.L)t.on=0;i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=i.ring.visible=!1,i.box.className="word"}}function Wd(){ke.on=!1;for(let i of Uo)i.g.visible=!1,i.box.className="word"}function Zb(i){i.order.length||(i.order=[...ke.level[i.i]?Zg:qb]),i.w=i.order.shift(),i.n=0,i.miss=0,i.box.innerHTML=[...i.w[0]].map(t=>`<b>${t}</b>`).join(""),i.box.className="word on",Qg(i)}function Qg(i){[...i.box.children].forEach((t,e)=>t.className=e<i.n?"got":e===i.n?"now":"")}var Jb=(i,t)=>{let e=[];for(;e.length<t;){let n=Wg[Math.floor(Math.random()*Wg.length)];n!==i&&!e.includes(n)&&e.push(n)}return e};function Yg(i,t){let e=i.w[0][i.n],n=ke.level[i.i],s=n?i.w[0].length>2&&i.miss<2?3:2:1,r=[e,...Jb(e,s-1)].sort(()=>Math.random()-.5),o=n?125:95,a=s===3?27:32,l=t.p.y+3+Math.max(-14,Math.min(8,Math.sin(t.pitch)*40)),c=(f,d,p)=>{let _=(f-(s-1)/2)*a,m=-Math.sin(t.yaw+p),x=-Math.cos(t.yaw+p),y=t.p.x+m*d-x*_,S=t.p.z+x*d+m*_,b=ln(y,S),T=t.sub?b+11:Math.max(0,b)+15+fr(y,S),w=t.sub?-9:ks-8;return[y,Ge(l,Math.min(T,w),w),S,Math.max(0,T-(t.sub?Math.min(w,l+14):l+14))]},h=null,u=1e9;for(let f of[0,.35,-.35,.7,-.7,1.1,-1.1])for(let d of[o,o*.7]){let p=[],_=[...Array(s).keys()].reduce((m,x)=>(p.push(c(x,d,f)),m+p[x][3]),0)+Math.abs(f)*4+(d<o?1:0);_<u&&(u=_,h=p)}i.L.forEach((f,d)=>{f.on=d<s?1:0,f.bye=0,f.on&&(f.t=r[d],f.a=0,f.e.material.map=$g(f.t,i.i),f.e.material.needsUpdate=!0,f.p.set(h[d][0],h[d][1],h[d][2]))}),i.ask=0}function Xd(i,t,e,n){for(let s of e){let r=Uo[s.i];if(r.g.visible=!1,!ke.on||!s.on){r.box.className="word";continue}if(r.show>0){Kb(r,s,i,t);continue}if(r.wait>0){r.wait-=i;continue}r.w||Zb(r);let o=r.w[0][r.n],a=r.L.find(d=>d.on&&d.t===o);if(!a){Yg(r,s);continue}r.ask-=i,r.ask<=0&&(r.ask=8,fi(ke.level[r.i]?r.miss?`${o}! ${o}, \uC5B4\uB514 \uC788\uC744\uAE4C?`:`${o} \uAE00\uC790\uB97C \uCC3E\uC544\uC694. ${o}!`:`${o}!`,2)===!1&&(r.ask=1.2));let l=-Math.sin(s.yaw),c=-Math.cos(s.yaw),h=(a.p.x-s.p.x)*l+(a.p.z-s.p.z)*c,u=a.p.distanceTo(s.p);if(h<-10||u>210){r.miss++,Yg(r,s);continue}for(let d of r.L){if(d.e.visible=d.on>0||d.bye>0,d.bye>0){d.bye-=i,d.e.scale.setScalar(17*(1+(1-d.bye/.35)*.8)),d.e.material.opacity=Math.max(0,d.bye/.35);continue}if(!d.on)continue;if(d.a=Math.min(1,d.a+i*2.5),d.e.material.opacity=d.a,!ke.level[r.i]){let _=Math.min(1,i*1.6*ft(95,20,d.p.distanceTo(s.p))+i*.5),m=(d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l;d.p.x+=c*m*_,d.p.z-=l*m*_,d.p.y+=(s.p.y+3-d.p.y)*_}if(d.e.position.copy(d.p),d.e.position.y+=Math.sin(t*1.8+d.p.x)*.8,d.e.scale.setScalar(17*(.6+d.a*.4)),Math.hypot(d.p.x-s.p.x,(d.p.y-3-s.p.y)*.75,d.p.z-s.p.z)<11.5&&d.a>.5)if(d.on=0,d.bye=.35,d.t===o){$b(r,s,d,o);break}else fi(`\uC774\uAC74 ${d.t}! ${o}, \uCC3E\uC544\uBCFC\uAE4C?`,3),Vn.puff(),r.ask=5,r.miss++}let f=a.on&&(r.miss>1||!ke.level[r.i]);r.ring.visible=!!f,f&&(r.ring.position.copy(a.e.position),r.ring.lookAt(s.p.x,s.p.y,s.p.z),r.ring.scale.setScalar(1+Math.sin(t*4)*.06))}}function $b(i,t,e,n){Vn.egg(),Kg(t.i),Hd(e.p.x,e.p.y,e.p.z,26,["#ffe680","#ffffff",Jg[i.i]],9,9,4,t.vel,{glow:2.2});for(let a of i.L)a.on=0;i.n++,i.miss=0,Qg(i);let s=i.w[0];if(i.n<s.length){fi(n,3),i.wait=.9;return}i.show=6.4,i.ring.visible=!1,i.box.className="word on full";let r=Wb(s),o=ei[i.w[1]];if(setTimeout(Vn.fanfare,350),fi(`${n}! ${s}! `+(ke.level[i.i]?`${s}${Xb(s)?"\uC740":"\uB294"} ${Gb[r]}${r===5?"\uB85C":"\uC73C\uB85C"} \uC2DC\uC791\uD574\uC694!`:o?"\uD06C\uC544\uC559!":`${s}!`),3),o){i.dino=Uh(i.w[1]);let a=ja(i.w[1]);i.dk=Math.min(20/a,26/a),i.dino.rotation.order="YXZ",i.g.add(i.dino),i.king=i.w[1]==="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",i.king&&(i.show=9),i.cried=0}else i.pic.material.map=$g(i.w[1],0,1),i.pic.material.needsUpdate=!0;if(ke.level[i.i]){let a=document.createElement("i");a.textContent=Vb[r],i.box.prepend(a)}}var mr=new U,zd={ph:0,k:.5,roar:0};function Kb(i,t,e,n){i.show-=e;let s=Math.min(1,((i.dino&&i.king?9:6.4)-i.show)*1.8)*Math.min(1,i.show*2),r=(i.dino&&i.king?9:6.4)-i.show;for(let o of i.L)o.bye>0&&(o.bye-=e,o.e.material.opacity=Math.max(0,o.bye/.35)),o.e.visible=o.bye>0;if(mr.set(0,i.dino?-2.5:3,-34).applyEuler(new qe(t.pitch*.92-.1,t.yaw,0,"YXZ")).add(t.p),mr.y+=4,i.dino&&!i.cried&&r>(i.king?3.2:2.6)){i.cried=1;let o=ei[i.w[1]];i.king?(pr(1),setTimeout(()=>jg(.8),1050)):No(o.cry,.8,o.pit)}i.dino?(i.dino.position.copy(mr),i.dino.scale.setScalar(Math.max(.01,i.dk*s)),i.dino.rotation.y=t.yaw+1.9+Math.sin(r*.9)*.5,zd.ph+=e*5,zd.roar=i.king?ft(4.1,4.5,r)*ft(7.6,6.8,r):r>2.4&&r<4?Math.sin((r-2.4)/1.6*Math.PI):0,i.dino.userData.anim(n,zd)):(i.pic.visible=!0,i.pic.material.opacity=s,i.pic.position.copy(mr),i.pic.position.y+=Math.sin(r*3)*.8,i.pic.scale.setScalar(16*(.4+.6*s))),Math.random()<e*9&&Hd(mr.x+(Math.random()-.5)*26,mr.y+Math.random()*12,mr.z+(Math.random()-.5)*8,3,["#ffe680","#ffffff","#ff9ac0"],3,4,3,t.vel,{glow:2.2}),i.show<=0&&(i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=!1,i.w=null,i.wait=1,i.box.className="word")}var qd=i=>{for(let t of Uo)t.g.visible=ke.on&&t.i===i.i&&!!t.w},jb=Uo;var Qb={leaf:'<path d="M20 4C10 4 4 9 4 15c0 2 .8 3.7 2 5 1-5 4-8 8-10-3 3-5.5 6-6.5 11C14 22 20 16 20 4z"/>',meat:'<path d="M14.5 3.5a6 6 0 0 0-6.2 7.6c.3 1.2 0 2-.8 2.8L5.6 15.8a2.2 2.2 0 1 0-1.5 3 2.2 2.2 0 1 0 3.9 1.1l1.7-1.8c.8-.8 1.7-1.1 2.9-.8a6 6 0 1 0 1.9-13.8z"/>',fish:'<path d="M2 12c3-5 8-6.5 12-4.5 1.5.8 2.8 1.9 3.8 3L22 7v10l-4.2-3.5c-1 1.1-2.3 2.2-3.8 3C10 18.5 5 17 2 12zm5-1.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>'},tS=document.getElementById("tags"),eS=[0,1].map(()=>Array.from({length:4},()=>{let i=document.createElement("div");return i.className="tag",i.innerHTML="<i></i><b></b>",tS.appendChild(i),{e:i,P:null,a:0}})),fs=new U;function Jd(i,t,e){let n=i.filter(r=>r.on),s=n.length>1;i.forEach((r,o)=>{let a=[];if(t&&r.on)for(let _ of ni){if(_.near>320)continue;let m=r.cam,x=m.position.y<0,y=null,S=1e9;for(let T of _.m){if(!T.g.visible||T.kid)continue;let w=T.top.distanceTo(m.position);w<S&&T.top.y>-1!==x&&(fs.copy(T.top).project(m),fs.z<1&&Math.abs(fs.x)<.93&&fs.y<.9&&fs.y>-.9&&(y=T,S=w))}if(!y||S>75+y.len*3.2)continue;let b=0;for(let T=1;T<7;T++){let w=T/7,g=m.position.y+(y.top.y-m.position.y)*w;ln(m.position.x+(y.top.x-m.position.x)*w,m.position.z+(y.top.z-m.position.z)*w)>g&&(b=1)}b||a.push([S,_,y])}a.sort((_,m)=>_[0]-m[0]);let l=new Set,c=a.filter(_=>!l.has(_[1].name)&&l.add(_[1].name)).slice(0,4),h=eS[o];for(let _ of h)_.hit=null;for(let _ of c){let m=h.find(x=>x.P===_[1]);m&&(m.hit=_)}for(let _ of c)if(!h.some(m=>m.hit===_)){let m=h.find(x=>!x.hit&&x.a<.05);if(m){m.hit=_,m.P=_[1],m.D=_[2];let x=ei[_[1].name];m.e.dataset.at=x.at,m.e.firstChild.innerHTML=`<svg viewBox="0 0 24 24">${Qb[x.food]}</svg>`,m.e.lastChild.textContent=_[1].name}}let u=n.indexOf(r),f=s?innerWidth/2:innerWidth,d=s?u*f:0,p=Math.min(innerWidth/100,innerHeight*.0178);for(let _ of h){if(_.a+=((_.hit?1:0)-_.a)*Math.min(1,e*(_.hit?6:9)),_.a<.03){_.shown&&(_.e.style.opacity=0,_.shown=0);continue}if(_.hit&&(_.D=_.hit[2]),fs.copy(_.D.top).project(r.cam),fs.z>1){_.a=0;continue}let m=_.D.top.distanceTo(r.cam.position),x=Math.max(.55,Math.min(1.15,34/m+.38)),y=(_.P.name.length*2.7+6)*p*x/2,S=d+Math.max(y,Math.min(f-y,(fs.x*.5+.5)*f)),b=Math.max(7*p*x,(.5-fs.y*.5)*innerHeight);_.shown=1,_.e.style.opacity=_.a.toFixed(2),_.e.style.transform=`translate(${S.toFixed(1)}px,${b.toFixed(1)}px) translate(-50%,-100%) scale(${(x*(.7+_.a*.3)).toFixed(3)})`}})}var Zd={},t1={land:"#4f8f45",sea:"#1e88a8",sky:"#5a78c8"};function e1(i){if(Zd[i])return Zd[i];let t=ei[i],e=Zd[i]=document.createElement("canvas"),n=e.width=640,s=ag(i),r=s&&t.m*(s.y1-Math.min(0,s.y0))/(s.z1-s.z0)>t.m*.5,o=e.height=r?400:250,a=e.getContext("2d"),l=o-16,c=s?s.z1-s.z0:1,h=s?(s.y1-Math.min(0,s.y0))/c*t.m:t.m*.34,u=Math.min((n-70)/(t.m+1.2),(o-34)/Math.max(1.05,h)),f=1*u,d=(n-(t.m+1.2)*u)/2+1.2*u;if(a.fillStyle=t1[t.at],s){let p=t.m/c*u,_=Math.min(0,s.y0);a.beginPath();for(let m=0;m<s.T.length;m+=6){let x=[0,2,4].map(y=>[d+(s.T[m+y]-s.z0)*p,l-(s.T[m+y+1]-_)*p]);(x[1][0]-x[0][0])*(x[2][1]-x[0][1])-(x[2][0]-x[0][0])*(x[1][1]-x[0][1])<0&&x.reverse(),a.moveTo(...x[0]),a.lineTo(...x[1]),a.lineTo(...x[2]),a.closePath()}a.fill("nonzero"),a.lineWidth=1.6,a.lineJoin="round",a.strokeStyle=t1[t.at],a.stroke()}else{let p=t.m*u,_=d+p/2,m=l-p*.17;a.beginPath(),a.moveTo(_,m-p*.035);for(let x of[1,-1])a.moveTo(_,m-p*.03),a.quadraticCurveTo(_+x*p*.13,m-p*.12,_+x*p*.2,m-p*.1),a.quadraticCurveTo(_+x*p*.36,m-p*.12,_+x*p*.5,m+p*.02),a.quadraticCurveTo(_+x*p*.3,m-p*.02,_+x*p*.2,m+p*.06),a.quadraticCurveTo(_+x*p*.1,m+p*.02,_,m+p*.1),a.closePath();a.fill(),a.beginPath(),a.ellipse(_,m+p*.01,p*.035,p*.09,0,0,7),a.fill(),a.beginPath(),a.moveTo(_-p*.022,m-p*.07),a.lineTo(_,m-p*.17),a.lineTo(_+p*.022,m-p*.07),a.fill()}{let p=f,_=d-.75*u,m=(x,...y)=>{a.lineWidth=p*x,a.beginPath(),y.forEach(([S,b],T)=>T?a.lineTo(_+S*p,l-b*p):a.moveTo(_+S*p,l-b*p)),a.stroke()};a.fillStyle=a.strokeStyle="#ff8a3d",a.lineCap=a.lineJoin="round",a.beginPath(),a.arc(_,l-p*.8,p*.185,0,7),a.fill(),m(.14,[-.055,.55],[.055,.55],[.085,.34],[-.085,.34],[-.055,.55]),m(.105,[-.075,.32],[-.085,.055]),m(.105,[.075,.32],[.085,.055]),m(.08,[-.09,.56],[-.21,.4]),m(.08,[.09,.56],[.25,.69])}return e}var nS="pjagaulfivafamhhiveg.supabase.co",iS="sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI",sS={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function n1(i,t,e){let n="realtime:dino-ride-"+i,s,r=0,o=!1,a,l=500,c=!1,h=(f,d,p=n)=>{s&&s.readyState===1&&s.send(JSON.stringify({topic:p,event:f,payload:d,ref:String(++r),join_ref:"1"}))};function u(){s=new WebSocket(`wss://${nS}/realtime/v1/websocket?apikey=${iS}&vsn=1.0.0`);let f=s;s.onopen=()=>{h("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}}),clearInterval(a),a=setInterval(()=>h("heartbeat",{},"phoenix"),2e4)},s.onmessage=d=>{let p;try{p=JSON.parse(d.data)}catch{return}p.topic===n&&(p.event==="phx_reply"&&!o&&p.payload&&p.payload.status==="ok"?(o=!0,l=500,e(!0)):p.event==="broadcast"&&p.payload&&p.payload.payload?t(p.payload.payload):(p.event==="phx_error"||p.event==="phx_close")&&f.close())},s.onclose=()=>{f===s&&(clearInterval(a),o&&(o=!1),e(!1),c||(setTimeout(u,l),l=Math.min(l*1.7,6e3)))}}return u(),{send(f){o&&h("broadcast",{type:"broadcast",event:"m",payload:f})},get ready(){return o},kick(){s&&s.readyState>1&&(l=300)},close(){c=!0,s&&s.close()}}}function i1(i,t,e){let n,s,r=[];return{async signal(o){if(window.RTCPeerConnection)try{if(o.k==="offer"){try{n&&n.close()}catch{}r=[],s=null;let a=n=new RTCPeerConnection(sS);n.ondatachannel=l=>{s=l.channel,s.onmessage=c=>{try{e(JSON.parse(c.data))}catch{}}},n.onicecandidate=l=>l.candidate&&a===n&&t({k:"ice",to:i,c:l.candidate.toJSON()}),await n.setRemoteDescription({type:"offer",sdp:o.sdp}),await n.setLocalDescription(await n.createAnswer()),t({k:"answer",to:i,sdp:a.localDescription.sdp});for(let l of r)await n.addIceCandidate(l);r=[]}else o.k==="ice"&&(n&&n.remoteDescription?await n.addIceCandidate(o.c):r.push(o.c))}catch(a){console.warn("rtc",a)}},send(o){return s&&s.readyState==="open"?(s.send(JSON.stringify(o)),!0):!1},get open(){return!!s&&s.readyState==="open"},close(){try{n&&n.close()}catch{}n=s=null}}}var{lerp:Ai,clamp:Yn,ss:su,LOOK:Fo,ground:ds}=Co,Re=i=>document.getElementById(i),ps=new URLSearchParams(location.search),rS=["#ff8a3d","#2fb6c9"],au="drive",lu="fly",_r=(i,t,e)=>new U(i,t,e),oe="title",c1=0,h1=!1,ee=[0,1].map(i=>({i,on:i===0,p:_r(0,60,210),vel:_r(0,0,0),yaw:0,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:0,idle:0,wp:0,sub:0,cloud:0,rig:new Le,mount:null,cam:new Cn(68,16/9,.15,5e3)})),wn=new Mh({antialias:!1,powerPreference:"high-performance"}),vr=Math.min(devicePixelRatio||1,ps.has("lo")?1:Math.min(1.5,Math.sqrt(23e5/(innerWidth*innerHeight))));wn.shadowMap.enabled=!0;wn.shadowMap.type=or;wn.shadowMap.autoUpdate=!1;wn.toneMapping=li;Re("stage").appendChild(wn.domElement);var Qe=new Xr;Qe.fog=new da("#fff",500,2700);var eu=new Pa(16777215,8947848,.5),Zn=new Da(16777215,3),u1=new U(.42,.36,-.83).normalize(),oS=new U(.58,.74,-.34).normalize();Zn.castShadow=!0;Zn.shadow.mapSize.set(2048,2048);Object.assign(Zn.shadow.camera,{near:1,far:1100});Zn.shadow.bias=-5e-4;Zn.shadow.radius=3;Qe.add(eu,Zn,Zn.target);var ll=new Ne({side:Mn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{top:{value:new Et},hor:{value:new Et},sunC:{value:new Et},star:{value:0},cov:{value:.5},white:{value:0},sd:{value:u1},uN:dn.uN,uTime:dn.uTime},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime,white;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(mix(c,vec3(.93,.96,1.),white),1.);}`}),Wo=new re(new Pn(800,48,24),ll);Wo.renderOrder=-10;Wo.frustumCulled=!1;Qe.add(Wo);var f1=(i,t)=>{let e=ll.uniforms;e.top.value.copy(i.top),e.hor.value.copy(i.hor),e.sunC.value.copy(i.sun),e.cov.value=i.cov,e.star.value=t},aS=new lo(wn),cl=new Xr,lS=new re(Wo.geometry,ll);cl.add(lS);{let i=new re(new Ts(790,40).rotateX(-Math.PI/2),new Bi);i.position.y=-12,cl.add(i),cl.userData.g=i}var cS=Fo.map(i=>(f1(i,0),cl.userData.g.material.color.copy(i.gnd).multiplyScalar(.55),aS.fromScene(cl,.02,1,1e3).texture)),s1=Array.from({length:22},()=>{let i=new js(new yi({map:zn.smoke,transparent:!0,depthWrite:!1,rotation:Math.random()*6}));return i.renderOrder=7,Qe.add(i),i}),Kd=class extends wi{constructor(){super(),this.needsSwap=!1}render(t,e,n){TS(n)}},hS=new Je(4,4,{type:hn,samples:ps.has("lo")?0:4}),ko=new Th(wn,hS),d1=new go(new nt(256,256),.3,.7,1),np=new mo({uniforms:{tDiffuse:{value:null},uTime:dn.uTime,ex:{value:1.75},two:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`});np.material.toneMapped=!1;ko.addPass(new Kd);ko.addPass(d1);ko.addPass(np);var fl=700,xr=new rr,ip=[],$d=0;{let i=new ai(1,1);xr.index=i.index,xr.attributes.position=i.attributes.position,xr.attributes.uv=i.attributes.uv}var nu=new Wn(new Float32Array(fl*4),4),jd=new Wn(new Float32Array(fl*4),4);xr.setAttribute("iA",nu);xr.setAttribute("iC",jd);xr.instanceCount=fl;var sp=new re(xr,new Ne({transparent:!0,depthWrite:!1,uniforms:{t:{value:zn.soft},s:{value:zn.smoke},uBend:dn.uBend,uCamZ:dn.uCamZ},vertexShader:"attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}"}));for(let i=0;i<fl;i++)ip.push({t:0});sp.frustumCulled=!1;sp.renderOrder=5;Qe.add(sp);var Qh=new Et;function qi(i,t,e,n,s,r=5,o=5,a=1,l=null,c={}){for(let h=0;h<n;h++){let u=ip[$d];Qh.set(s[h%s.length]).multiplyScalar(c.glow||1),Object.assign(u,{T:(.5+Math.random()*.6)*(c.life||1),x:i+(Math.random()-.5),y:t,z:e,vx:(Math.random()-.5)*r*2,vy:Math.random()*o+(c.dust?.3:1),vz:(Math.random()-.5)*r*2,k:a*(.13+Math.random()*.2)*(c.dust?7:1),g:c.rise?-3:c.dust?1:11,dust:c.dust,r:Qh.r,gg:Qh.g,b:Qh.b,a:c.a||1}),l&&(u.vx+=l.x,u.vy+=l.y,u.vz+=l.z),u.t=u.T,$d=($d+1)%fl}}function uS(i){ip.forEach((t,e)=>{if(t.t>0){t.t-=i,t.vy-=t.g*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i;let n=Math.max(0,t.t/t.T),s=t.k*(t.dust?1.7-n:Math.min(1,n*2.5));nu.setXYZW(e,t.x,t.y,t.z,s),jd.setXYZW(e,t.r,t.gg,t.b,t.dust?1+n*.55*t.a:t.a*Math.min(1,n*3))}else nu.setW(e,0)}),nu.needsUpdate=jd.needsUpdate=!0}function rp(){wn.setPixelRatio(vr),wn.setSize(innerWidth,innerHeight),ko.setPixelRatio(vr),ko.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{vr=Math.min(vr,Math.sqrt(23e5/(innerWidth*innerHeight))),rp()});rp();var zo=ps.get("code")||sessionStorage.dinoCode;/^[A-Z2-9]{5}$/.test(zo||"")||(zo=Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[i%31]).join(""));sessionStorage.dinoCode=zo;var Hs=new Map,Ci=null;function p1(){Ci||(Ci=n1(zo,iu,i=>{Re("net").textContent=i?"":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",i&&Ci.send({k:"tv"})}))}var op=new URL("handle.html",location.href);op.search="";op.hash=zo;{let i=H0(0,"M");i.addData(op.href),i.make();let t=i.getModuleCount(),e="";for(let n=0;n<t;n++)for(let s=0;s<t;s++)i.isDark(n,s)&&(e+=`M${s} ${n}h1v1h-1z`);Re("qr").innerHTML=`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#1d2a22" d="${e}"/></svg>`}function iu(i,t){if(!i||typeof i.id!="string"||i.id.length>16)return;let e=Hs.get(i.id);if(i.k==="hello"){if(!e){let n=[...Hs.values()].filter(r=>Xi()-r.seen<6e3).map(r=>r.slot),s=[0,1].find(r=>!n.includes(r));if(s===void 0){Ci.send({k:"full",to:i.id});return}for(let[r,o]of Hs)o.slot===s&&(o.rtc.close(),Hs.delete(r));e={id:i.id,slot:s,seen:Xi(),at:-1},e.rtc=i1(i.id,r=>Ci.send(r),r=>iu({...r,id:e.id},!0)),Hs.set(i.id,e),Vn.join()}e.seen=Xi(),Ci.send({k:"welcome",to:i.id,slot:e.slot,phase:oe,mode:au,kind:lu}),lp();return}if(!e){i.k==="s"&&Xi()-(iu.t||0)>800&&(iu.t=Xi(),Ci.send({k:"who",to:i.id}));return}if(e.seen=Xi(),i.k==="offer"||i.k==="ice"&&i.to==="tv")e.rtc.signal(i);else if(i.k==="s"){let n=+i.v,s=+i.n;if(Number.isFinite(n)&&(s>e.at||s<e.at-200)){e.at=s;let r=ee[e.slot];r.input=Yn(n,-1,1),r.lift=Yn(+i.u||0,-1,1),i.r&&(ee[e.slot].want=1);let o=i.h?1:0;o!==e.h&&((e.h!==void 0||o)&&ul(r,o,e),e.h=o)}}else i.k==="go"&&oe==="lobby"&&hp()}var Xi=()=>performance.now(),gs=()=>[...Hs.values()].filter(i=>Xi()-i.seen<6e3),m1=i=>{for(let t of gs())t.rtc.send(i);Ci&&Ci.send(i)};setInterval(()=>{if(!Ci)return;let i=gs();for(let t of Hs.values())Xi()-t.seen>6e3&&(ee[t.slot].input=ee[t.slot].lift=0);oe==="lobby"&&lp(),i.length&&Ci.send({k:"st",phase:oe,mode:au,kind:lu})},2500);var cu=i=>{for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);document.body.dataset.phase=oe,document.activeElement&&document.activeElement.blur()};function fS(){let i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&!ps.has("nofs")&&i.requestFullscreen().catch(()=>{})}var ap=i=>{ke.on=i,Re("lobby").classList.toggle("study",i),g1(),Ud(),fS(),p1(),oe="lobby",cu("lobby"),lp()},g1=()=>document.querySelectorAll(".lv button").forEach(i=>i.classList.toggle("pick",ke.level[+i.dataset.s]===+i.dataset.v));Re("bDrive").onclick=()=>ap(!1);Re("bStudy").onclick=()=>ap(!0);for(let i of document.querySelectorAll(".lv button"))i.onclick=()=>{ke.level[+i.dataset.s]=+i.dataset.v,g1()};Re("bGo").onclick=()=>{Ud(),hp()};Re("bBack").onclick=()=>hu();function lp(){let i=gs();[0,1].forEach(t=>{let e=i.find(n=>n.slot===t);Re("seat"+t).classList.toggle("in",!!e),Re("seat"+t).querySelector("b").textContent=e?"\uC900\uBE44\uB410\uC5B4\uC694":t?"\uB450 \uBC88\uC9F8 \uD578\uB4DC\uD3F0":"\uCCAB \uBC88\uC9F8 \uD578\uB4DC\uD3F0"}),Re("bGo").textContent=i.length?"\uCD9C\uBC1C!":"\uD0A4\uBCF4\uB4DC\uB85C \uD574 \uBCF4\uAE30",oe==="ride"&&i.some(t=>t.slot===1)&&!ee[1].on&&dS(ee[1])}function cp(i,t,e,n,s){i.p.set(t,e,n),Object.assign(i,{yaw:s,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:24,idle:0,wp:0,sub:0}),ul(i,0)}function dS(i){let t=ee[1-i.i];cp(i,t.p.x+Math.cos(t.yaw)*16,t.p.y+4,t.p.z-Math.sin(t.yaw)*16,t.yaw),i.on=!0,Re("hud").classList.toggle("two",ee[0].on&&ee[1].on),Vo=0}function hu(){Wd(),oe="title",jh(!1),ee[1].on=!1,ee[0].on=!0,cp(ee[0],20,62,330,0),ee[0].idle=99,Vo=0,cu("title"),m1({k:"st",phase:oe,mode:au,kind:lu})}function hp(){let i=gs();ee[0].on=!i.length||i.some(e=>e.slot===0),ee[1].on=i.some(e=>e.slot===1);let t=ee[0].on&&ee[1].on;ee.forEach(e=>cp(e,t?e.i?11:-11:0,48,300,0));for(let e of ni)e.said=-999;for(let e in Ho)delete Ho[e];Vd();for(let e in gr)delete gr[e];oe="count",c1=Xi(),Qd=9,cu("hud"),Re("hud").classList.toggle("two",t),Re("name").className="",Vo=0,jh(!0,0),m1({k:"st",phase:"ride",mode:au,kind:lu})}var Ho={},ms=-9;function x1(i){let t=ei[i.name],e=Ho[i.name]=(Ho[i.name]||0)+1;for(let n of ni)n.name===i.name&&(n.said=Gs);ms=6.5,i.name===up&&(Ri={P:i,t:4.6}),Re("nameT").textContent=i.name,Re("nameT").style.fontSize=i.name.length>8?"calc(var(--u)*2.6)":"",Re("name").dataset.at=t.at,Re("pic").replaceChildren(e1(i.name)),Re("name").className="on",fi(`${i.name}! ${t.say[(e-1)%t.say.length]}`,2)}var Gs=0,Ri=null,ru=-99,up="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4";function pS(i){for(let t of ee)t.on&&(t.quake=Math.max(t.quake||0,i));for(let t of gs())t.rtc.send({k:"buzz"})}function Go(i,t){let e=1-ft(60,380,i.near),n=i.m.find(s=>!s.kid);if(!(oe!=="ride"||e<.04||!n)){if(!t&&(Gs-ru<16||Ri||Bd())){n.roar=1.4,No("rex",.3*e,.9);return}pr(e*(ke.on?.45:1)*(ee.every(s=>!s.on||s.sub)?.5:1))&&(ru=Gs,setTimeout(()=>{n.roar=3.6,Pg(i,210);for(let s of ee)s.on&&(s.quake=Math.max(s.quake||0,1-ft(30,230,s.p.distanceTo(n.g.position))));if(i.near<170){for(let r of gs())r.rtc.send({k:"buzz"});let s=n.g.position;qi(s.x,s.y+1,s.z,34,["#e8d9b4","#cdbb92"],16,5,6,null,{dust:1,a:.5,life:1.6})}},1050))}}function mS(i){if(oe!=="ride"){Ri=null;return}if(Ri&&(Ri.t-=i)<0&&(!Bd()||Ri.t<-5)){let e=Ri.P;Ri=null,Go(e,1)}let t=ke.on;for(let e of ni){if(e.near>150)continue;if(e.cry-=i,e.cry<0){e.cry=8+Math.random()*12;let o=e.m.find(a=>a.g.visible&&!a.kid);o&&ms<2&&(e.name===up?Go(e):(o.roar=Math.max(o.roar,1.1),mn.cry(e,o)))}if(t||ms>-2.5||Gs-e.said<75)continue;let n=e.who,s=hl(n),r=0;for(let o of e.m){if(!o.g.visible||o.ds>72+o.len*1.8)continue;let a=o.g.position;(a.x-n.p.x)*s.x+(a.y-n.p.y)*s.y+(a.z-n.p.z)*s.z>o.ds*.62&&a.y>-2.5!=n.sub>0&&(r=1)}if(r){x1(e);break}}}var _1=i=>1-ft(20,190,i.near);mn.king=i=>Go(i);mn.dare=(i,t)=>oe==="ride"&&!ke.on&&(t||!Ri&&ms<3.5&&Ho[i.name]>0);mn.chase=(i,t,e)=>{e?fi(["\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!"][i.tag=1-(i.tag??1)],3):Gs-ru>6&&Go(i,1)};mn.safe=(i,t,e)=>{oe==="ride"&&!ke.on&&t.on&&fi(["\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694."][i.tag??0],2)};mn.cry=(i,t,e)=>{if(i.name===up&&e&&!t.kid)return Go(i,1);oe==="ride"&&No(ei[i.name].cry,_1(i)*(e?1:.55)*(ke.on?.4:1),ei[i.name].pit*(t.kid?1.5:1))};mn.splash=(i,t,e)=>{if(qi(i,.4,t,14,["#e8f6f7","#ffffff"],4,9,3),oe==="ride"){let n=1e9;for(let s of ee)s.on&&(n=Math.min(n,Math.hypot(i-s.p.x,t-s.p.z)));n<130&&Vn.splash(.35*(1-n/130))}};mn.thud=(i,t,e=1)=>{if(!(i.near>190)){if(oe==="ride"&&Vn.thud(_1(i)*.7*e),e>1)for(let n of ee)n.prey===i&&(n.quake=Math.max(n.quake||0,.3*(1-ft(25,110,i.near))));qi(t.g.position.x,t.g.position.y+4,t.g.position.z,8,["#e8d9b4"],3,3,3,null,{dust:1,a:.5})}};var fp={};addEventListener("keydown",i=>{/^(Arrow|Space)/.test(i.code)&&oe!=="title"&&oe!=="lobby"&&i.preventDefault(),!i.repeat&&(fp[i.code]=1,oe==="ride"&&(i.code==="Space"&&(ee[0].want=1),i.code==="KeyF"&&(ee[1].want=1),i.code==="Enter"&&ul(ee[0],!ee[0].stop),i.code==="KeyE"&&ul(ee[1],!ee[1].stop)),i.code==="Escape"&&oe!=="title"&&hu())});addEventListener("keyup",i=>fp[i.code]=0);var Qd=9,Vo=0,ou=0,gr={},gS=_r(0,0,0),hl=i=>gS.set(-Math.sin(i.yaw)*Math.cos(i.pitch),Math.sin(i.pitch),-Math.cos(i.yaw)*Math.cos(i.pitch)),v1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Oo=(i,t)=>{let e=ds(i,t);return e>-4?Math.max(0,e):e<-12?e:(e+4)*1.5};function xS(i){let t=Ad;if(i.idle<90&&!i.auto){let o=1e9;t.forEach((a,l)=>{let c=Math.hypot(a[0]-i.p.x,(a[1]-i.p.y)*2,a[2]-i.p.z);c<o&&(o=c,i.wp=l)}),i.wp=(i.wp+1)%t.length}i.auto=1;let e=t[i.wp];Math.hypot(e[0]-i.p.x,e[2]-i.p.z)<48&&(i.wp=(i.wp+1)%t.length,e=t[i.wp]);let n=e[0]-i.p.x,s=e[2]-i.p.z,r=Math.hypot(n,s);return[Yn(-v1(Math.atan2(-n,-s)-i.yaw)*1.7,-1,1),Yn((e[1]-i.p.y)/Math.max(40,r)*2.4,-1,1)]}function ul(i,t,e){if(t=t?1:0,!(oe!=="ride"&&t)&&i.stop!==t){if(i.stop=t,i.idle=0,!e)for(let n of gs())n.slot===i.i&&(n.h=t,n.rtc.send({k:"hold",v:t}));t&&(Vn.puff(),i.ask=.7)}}function _S(i){if(ke.on||Ri||ms>3)return;let t=hl(i).clone(),e=null,n=1e9;for(let s of ni)if(!(s.near>190))for(let r of s.m){if(!r.g.visible)continue;let o=r.g.position,a=o.distanceTo(i.p),l=((o.x-i.p.x)*t.x+(o.z-i.p.z)*t.z)/Math.max(1,Math.hypot(o.x-i.p.x,o.z-i.p.z)*Math.hypot(t.x,t.z));a<90+r.len*1.5&&l>.8&&o.y>-2.5!=i.sub>0&&a*(1.6-l)<n&&(n=a*(1.6-l),e=s)}e&&x1(e)}function vS(i,t){let e=i.i?["KeyD","KeyA","KeyW","KeyS"]:["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"],n=T=>fp[e[T]]?1:0,s=Yn(i.input+n(0)-n(1),-1,1),r=Yn(i.lift+n(2)-n(3),-1,1);Math.abs(s)+Math.abs(r)>.06&&oe!=="title"?(i.idle=0,i.auto=0):i.idle+=t,(oe==="title"||i.idle>15&&!i.stop)&&([s,r]=xS(i)),i.stop&&i.idle>180&&ul(i,0),i.ask>0&&(i.ask-=t)<=0&&i.stop&&_S(i),oe==="count"&&(s=r=0);let o=i.p,a=-Math.sin(i.yaw),l=-Math.cos(i.yaw),c=0,h=1,u=0,f=(T,w)=>{let g=Math.cos(T),v=Math.sin(T),A=a*g-l*v,M=l*g+a*v;return ds(o.x+A*w,o.z+M*w)},d=f(0,26),p=f(0,52),_=Math.max(d-o.y+5,(p-o.y+5)*.6);if(_>0){let T=Math.max(f(-.6,30),f(-.95,24)),w=Math.max(f(.6,30),f(.95,24)),g=Yn(_/14,0,1);Math.min(T,w)<o.y-3?c=(T<w?-1:1)*g*1.5:(u=g,c=(T<w?-1:1)*g*.7),h=1-g*.5}i.stop&&(c=u=0);let m=Math.hypot(o.x,o.z);if(m>1300){let T=v1(Math.atan2(o.x,o.z)-i.yaw);c+=Yn(-T*1.4,-1,1)*su(1300,1370,m)*1.6}i.steer=Ai(i.steer,s,1-Math.exp(-t*6)),i.climb=Ai(i.climb,r,1-Math.exp(-t*4)),i.turn=Ai(i.turn||0,i.steer*.8+c,1-Math.exp(-t*5)),i.yaw-=i.turn*t;let x=i.climb*(i.climb>0?.62:.55);u&&(x=Math.max(x,u*.8)),i.wood=Ai(i.wood||0,fr(o.x+a*24,o.z+l*24),1-Math.exp(-t*2.2));let y=Math.max(Oo(o.x,o.z),Oo(o.x+a*22,o.z+l*22)-6)+8+i.wood;if(o.y<y&&i.wood>1&&(x=Math.max(x,Yn((y-o.y)/14,0,.5))),o.y<y+14&&x<0&&(x*=Yn((o.y-y)/14,0,1)),o.y>ks-30&&x>0&&(x*=Yn((ks-o.y)/30,0,1)),i.stop){let T=o.y+i.climb*11*t;(i.climb>0&&T<ks-2||i.climb<0&&T>y)&&(o.y=T),x=Yn(i.climb*.3,-.3,.3)-.04}i.pitch=Ai(i.pitch,x,1-Math.exp(-t*2.6)),i.boost=Math.max(0,i.boost-t);let S=oe==="count"?10:(27-Math.sin(i.pitch)*9+(i.boost>0?17:0))*h*(i.sub?.74:1)*(ke.on?.72:1)*(oe==="title"?.8:1);i.speed=Ai(i.speed,i.stop?0:S,1-Math.exp(-t*(i.stop?3:1.8))),i.vel.copy(hl(i)).multiplyScalar(i.speed),o.addScaledVector(i.vel,t);for(let T=0;T<4;T++){let w=Oo(o.x,o.z)+6;if(o.y>=w)break;let g=(ds(o.x+4,o.z)-ds(o.x-4,o.z))/8,v=(ds(o.x,o.z+4)-ds(o.x,o.z-4))/8,A=Math.hypot(g,v);if(A>1.1&&w-o.y>1.5)o.x-=g/A*.8,o.z-=v/A*.8;else{o.y=Ai(o.y,w,1-Math.exp(-t*9)),w-o.y>5&&(o.y=w-5);break}}for(let T of Bs){let w=o.x-T.x,g=(o.y-T.y+T.r*.42)*1.5,v=o.z-T.z,A=Math.hypot(w,g,v),M=T.r*1.08;A<M&&o.addScaledVector(_r(w,g,v),(M-A)/A*Math.min(1,t*8))}{let T=o.y+4.15;Math.abs(T)<2.2&&Oo(o.x,o.z)<-9&&(o.y+=(Math.abs(i.pitch)>.06?Math.sign(i.pitch):i.sub?-1:1)*t*7)}o.y=Yn(o.y,Ao,ks);{let T=o.y<-4.15?1:0;T!==i.sub&&(i.sub=T,oe!=="title"&&Vn.splash(.8),qi(o.x+a*8,.5,o.z+l*8,60,["#e8f6f7","#ffffff","#bfeef2"],9,14,5,i.vel.clone().multiplyScalar(.6)),T&&oe==="ride"&&i.idle<90&&!(Gs-(gr.sub??-999)<90)&&(ke.on||fi(gr.sub===void 0?"\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!":"\uCCA8\uBC99!",2),gr.sub=Gs,ms=Math.min(ms,-3)))}if(i.sub&&Math.random()<t*14&&qi(o.x+a*6+(Math.random()-.5)*9,o.y-1+Math.random()*4,o.z+l*6+(Math.random()-.5)*9,1,["#d8fbff"],.7,2,2.2,null,{rise:1,a:.75,life:2.6}),i.want&&(i.want=0,i.idle=0,i.roar<.25&&oe==="ride")){i.roar=1,i.boost=1.5,Vn.roar();let T=Lg(o);T&&setTimeout(()=>{let w=T.m.find(g=>g.g.visible);w&&mn.cry(T,w,1)},750)}i.roar=Math.max(0,i.roar-t*1.3),i.quake=Math.max(0,(i.quake||0)-t*.4);let b=Td(o);if(b>.12&&i.cloud<=.12&&oe==="ride"&&Vn.puff(),i.cloud=b,b>.1&&Math.random()<t*26){let T=hl(i);qi(o.x+T.x*30+(Math.random()-.5)*26,o.y+T.y*30+(Math.random()-.3)*16,o.z+T.z*30+(Math.random()-.5)*26,1,["#ffffff"],1,1,6,null,{dust:1,a:.8,life:1.5})}if(o.y<13&&o.y>-1&&ds(o.x,o.z)<0&&Math.random()<t*40&&qi(o.x+(Math.random()-.5)*5,.4,o.z,3,["#e8f6f7","#ffffff"],3,6,1.6,i.vel.clone().multiplyScalar(.5)),oe==="ride"){let T=hs(o.x,o.z),w=i.sub?"sub":o.y>262?"top":b>.3?"cloud":T.dr<45&&o.y<88?"can":T.vol>.5?"vol":T.snow>.5?"snow":T.lag>.6?"lag":"";i.zone=w,w&&w!=="sub"&&!gr[w]&&i.idle<90&&(gr[w]=1,ke.on||fi({top:"\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!",cloud:"\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!",can:"\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!",vol:"\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!",snow:"\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!",lag:"\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!"}[w],2))}}function tp(i,t){if(dn.uTime.value=t%3600,ms-=i,Gs+=i,ms<=0&&Re("name").className&&(Re("name").className=""),oe==="count"){let s=3-Math.floor((Xi()-c1)/900);s!==Qd&&(Qd=s,Re("count").textContent=s>0?s:s===0?"\uCD9C\uBC1C!":"",Re("count").classList.remove("pop"),Re("count").offsetWidth,Re("count").classList.add("pop"),s>=0&&(s?Vn.cue():(Vn.roar(),ee.forEach(r=>r.roar=1)))),s<0&&(oe="ride",Re("count").textContent="")}for(let s of ee)s.on&&vS(s,i);let e=ee.find(s=>s.on);if(oe==="ride"){let s={can:2,vol:3,top:1,cloud:1,sub:4}[e.zone]??0;s!==r1&&(r1=s,jh(!0,s)),Hg(e.sub?.02:.03+e.speed*.0022+e.cloud*.05)}if(Vg(ee.every(s=>!s.on||s.sub)),Ig(i,t,ee),mS(i),oe==="ride"&&Xd(i,t,ee),s1.forEach((s,r)=>{let o=(r/s1.length+t*.012)%1,a=1-su(0,.22,o);s.position.set(Ye[0]+o*o*230+Math.sin(r*2.4)*16*o,ep+12+o*260,Ye[1]+Math.cos(r*1.7)*14),s.scale.setScalar(52+o*190),s.material.color.setRGB(.3+a*1.5,.27+a*.4,.28+a*.08),s.material.opacity=Math.min(1,o*9)*(1-o)*.8}),e&&Math.random()<i*20)for(let[s,r]of Zh)Math.hypot(s-e.p.x,r-e.p.z)<320&&qi(s+(Math.random()-.5)*16,1,r+(Math.random()-.5)*10,1,["#f2fafa"],5,5,7,null,{dust:1,a:.7,life:2});e&&Math.hypot(Ye[0]-e.p.x,Ye[1]-e.p.z)<480&&Math.random()<i*16&&qi(Ye[0],ep+6,Ye[1],3,["#ffb04a","#ff7a1f"],13,40,7,null,{glow:5,life:2.6}),uS(i),zg();let n=ee.filter(s=>s.on).map(s=>({x:s.p.x,y:s.p.y,z:s.p.z,fx:-Math.sin(s.yaw),fz:-Math.cos(s.yaw)}));for(let s of ee)s.on&&s.rear>0&&n.push({x:s.p.x,y:s.p.y,z:s.p.z,fx:Math.sin(s.yaw),fz:Math.cos(s.yaw)});Vo--<=0&&(Vo=6,yd(n),Md(n))}var r1=0,ep=150,al={},yS=new Et(.93,.96,1),MS=new Et("#12469c");function bS(i){let t=hs(i.p.x,i.p.z),e=1-su(190,270,i.p.y),n=[0,t.can*.55*e,t.lag*.6*e,t.vol*.6*e,t.flow*.5*e];n[0]=Math.max(0,1-n[1]-n[2]-n[3]-n[4]);for(let r in Fo[0])if(typeof Fo[0][r]=="number")al[r]=Fo.reduce((o,a,l)=>o+a[r]*n[l],0);else{let o=al[r]||=new Et;o.setRGB(0,0,0),Fo.forEach((a,l)=>{o.r+=a[r].r*n[l],o.g+=a[r].g*n[l],o.b+=a[r].b*n[l]})}let s=su(200,380,i.p.y);return al.top.lerp(MS,s*.5),al.cov=Ai(.3,.12,s),al}var o1={...Fo[2],top:new Et(.16,.82,.92),hor:new Et(.033,.431,.544),sun:new Et(1,1.05,.9),si:2.6,gnd:new Et(.34,.5,.42),env:.9,cov:0,fogC:new Et(.035,.46,.58)},Bo=new Le;{let i=new ai(1,1).translate(0,-.5,0),t=new Ne({transparent:!0,depthWrite:!1,blending:ar,side:Be,fog:!1,uniforms:{uTime:dn.uTime},vertexShader:"varying vec2 u;varying float s,d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);s=modelMatrix[3].x*.13+modelMatrix[3].z*.17;w.x-=position.y*-16.;vec4 m=viewMatrix*w;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying float s,d;uniform float uTime;void main(){float a=pow(1.-abs(u.x*2.-1.),1.7)*pow(u.y,1.3)*(.55+.45*sin(uTime*.7+s*9.))*smoothstep(3.,22.,d)*exp(-d*.011);gl_FragColor=vec4(vec3(.6,1.,.9)*a*.2,1.);}"});for(let e=0;e<26;e++){let n=new re(i,t);n.frustumCulled=!1,n.renderOrder=6,Bo.add(n)}Bo.visible=!1,Qe.add(Bo)}function SS(i){let e=Math.round(i.position.x/34),n=Math.round(i.position.z/34),s=0;for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++){let a=Bo.children[s++],l=e+r,c=n+o,h=Math.sin(l*127.1+c*311.7)*43758.5,u=h-Math.floor(h);a.position.set(l*34+u*26,-.2,c*34+u*7%1*26),a.scale.set(5+u*9,48,1),a.rotation.y=Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z)}Bo.updateMatrixWorld(!0)}var y1=0;function M1(i,t){y1=t;let e=ee.filter(n=>n.on).length>1;np.uniforms.two.value=e?1:0,d1.strength=.26,ko.render(i),Jd(ee,oe==="ride"&&!ke.on,i)}var a1=new qe(0,0,0,"YXZ"),Wi=_r(0,0,0),Ei=new Cn(46,1.6,.5,1500);function wS(i,t,e,n,s,r){let o=i.prey,a=o&&o.m[0],l=hl(i),c=a&&a.g.position,h=o&&o.hunt&&o.hunt.t>1.6&&(c.x-i.p.x)*l.x+(c.z-i.p.z)*l.z<8&&!i.sub&&i.cloud<.3;i.rear=h?1:0;let u=Re("rear"+i.i);if(u.className=h?"rear on":"rear",!h)return;let f=u.getBoundingClientRect(),d=s/innerWidth,p=f.width*.035,_=(f.left+p)*d,m=(f.width-2*p)*d,x=(f.height-2*p)*d,y=r-(f.bottom-p)*d;n.scissorTest=!0,n.viewport.set(_,y,m,x),n.scissor.copy(n.viewport),i.rig.visible=!1;let S=_r(c.x,c.y+a.len*.3,c.z),b=S.distanceTo(i.p),T=_r(i.p.x-S.x,0,i.p.z-S.z).normalize();Ei.position.copy(S).addScaledVector(T,Math.min(b,19+Math.max(0,b-24)*.1)),Ei.position.y=Math.max(ds(Ei.position.x,Ei.position.z)+5,S.y+1.5),Ei.aspect=m/x,Ei.fov=34,Ei.lookAt(S),Ei.updateProjectionMatrix(),Ei.updateMatrixWorld(),Wo.position.copy(Ei.position),wn.shadowMap.needsUpdate=!1,wn.setRenderTarget(n),wn.render(Qe,Ei),i.rig.visible=!0}function TS(i){let t=y1,e=ee.filter(o=>o.on),n=i.width,s=i.height,r=e.length>1;for(let o of ee){if(o.rig.visible=o.on,!o.on)continue;let a=Math.sin(t*3.2)*.22;o.rig.position.copy(o.p),o.rig.position.y+=a,o.rig.quaternion.setFromEuler(a1.set(o.pitch,o.yaw,-o.steer*.5-(o.turn||0)*.1)),o.mount.userData.anim(t,o.steer,o.roar,0),o.rig.updateMatrixWorld(!0)}e.forEach((o,a)=>{let l=o.cam,c=o.p.y<-4.15,h=c?o1:bS(o),u=o.cloud*o.cloud*(3-2*o.cloud);f1(h,0),ll.uniforms.white.value=u*.93,dn.uSkyT.value.copy(h.top),dn.uSkyH.value.copy(h.hor),dn.uSunC.value.copy(h.sun),Sd(c),qd(o),Bo.visible=c,c&&(ll.uniforms.white.value=0),eu.color.copy(h.hor),eu.groundColor.copy(h.gnd),eu.intensity=c?2.5:1.15,Zn.color.copy(h.sun),Zn.intensity=h.si,Qe.environment=cS[0],Qe.environmentIntensity=h.env,Qe.fog.color.copy(h.hor).lerp(h.top,.12).lerp(yS,u),Qe.fog.near=Ai(500,2,u),Qe.fog.far=Ai(2700,75,Math.pow(u,.35)),c&&(Qe.fog.color.copy(o1.fogC),Qe.fog.near=-1,Qe.fog.far=1),l.aspect=(r?n/2:n)/s,l.fov=l.aspect<1.1?80:68+(o.boost>0?5:0),l.updateProjectionMatrix(),l.position.set(0,4.15,.45).applyQuaternion(o.rig.quaternion).add(o.rig.position),l.quaternion.setFromEuler(a1.set(o.pitch*.92-.15+o.roar*.03+(o.quake||0)*.009*Math.sin(t*47+o.i),o.yaw-o.steer*.05,-o.steer*.3+(o.quake||0)*.007*Math.sin(t*39))),l.updateMatrixWorld(),c&&SS(l),Wo.position.copy(l.position),dn.uSunV.value.copy(u1).transformDirection(l.matrixWorldInverse);let f=Oo(o.p.x,o.p.z),d=Math.round(Yn(48+(o.p.y-f)*1.05,55,240)/16)*16,p=d*2/2048*8,_=Zn.shadow.camera;Wi.set(o.p.x-Math.sin(o.yaw)*d*.72,0,o.p.z-Math.cos(o.yaw)*d*.72),Wi.y=Ai(Oo(Wi.x,Wi.z),o.p.y,.25),Wi.set(Math.round(Wi.x/p)*p,Math.round(Wi.y/p)*p,Math.round(Wi.z/p)*p),_.left=_.bottom=-d,_.right=_.top=d,_.updateProjectionMatrix(),Zn.shadow.normalBias=d*.0016,Zn.target.position.copy(Wi),Zn.position.copy(Wi).addScaledVector(oS,520),Zn.target.updateMatrixWorld(),(r||ou%3===0)&&wd(l.position),wn.shadowMap.needsUpdate=!0,i.scissorTest=r,i.viewport.set(r?a*n/2:0,0,r?n/2:n,s),i.scissor.copy(i.viewport),wn.setRenderTarget(i),wn.autoClear=!0,wn.render(Qe,l),wS(o,a,r,i,n,s)}),i.scissorTest=!1,i.viewport.set(0,0,n,s)}var l1=0,tu=0;function b1(i){requestAnimationFrame(b1);let t=(i-l1)/1e3;if(l1=i,ps.has("hold"))return;let e=Math.min(.05,t||.016);tp(e,i/1e3),(!ps.has("skip")||ou%90===0)&&M1(e,i/1e3),ou++,!document.hidden&&t<.5&&(tu=tu*.97+(t>.024?1:0)*.03,tu>.6&&vr>.55&&(vr*=.85,rp(),tu=0))}var S1=async()=>{try{await navigator.wakeLock.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&S1());S1();(ps.has("debug")||ps.has("hold"))&&(window.G={get ready(){return h1},riders:ee,phones:Hs,dinos:Cd,packs:ni,met:Ho,H:Yd,enter:ap,kingRoar:Go,get kingT(){return ru},get bow(){return Ri},get phase(){return oe},set phase(i){oe=i},get frames(){return ou},get ratio(){return vr},code:zo,start:hp,title:hu,live:gs,connect:p1,W:Co,step(i,t=.033,e=!0){for(let n=0;n<i;n++)G.T=(G.T||10)+t,tp(t,G.T);e&&(Vo=0,tp(0,G.T),M1(t,G.T))},show:cu,tagTick:i=>Jd(ee,!0,i),info:()=>wn.info.render});document.fonts&&document.fonts.load("40px Jua","\uAC00").catch(()=>{});(async()=>{rg();let i=[...Array.from({length:nl},(t,e)=>()=>md(e)),...Array.from({length:qh},(t,e)=>()=>gd(e)),...dd,()=>Rg(),()=>_d(),()=>vd(),()=>Qe.add(To,bd()),()=>Qe.add(Ed()),()=>{ep=ds(...Ye)},...ig.map(t=>()=>og(t)),()=>Cg(Qe),()=>Gd(Qe,qi,pS,t=>{let e=gs().find(n=>n.slot===t);e&&e.rtc.send({k:"buzz"})}),...ee.map(t=>()=>{t.mount=lg("fly",rS[t.i]),t.rig.add(t.mount),Qe.add(t.rig)})];for(let t=0;t<i.length;t++){let e=performance.now();await i[t](),ps.has("prof")&&(window.PROF||=[]).push([String(i[t]).slice(6,30),Math.round(performance.now()-e)]),Re("load").firstElementChild.style.transform=`scaleX(${(t+1)/i.length})`,t%3===0&&await new Promise(n=>setTimeout(n))}hu(),Re("load").remove(),h1=!0,requestAnimationFrame(b1)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
