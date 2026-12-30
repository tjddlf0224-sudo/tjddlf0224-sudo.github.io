(()=>{var Q1=Object.defineProperty;var $p=(i,t)=>{for(var e in t)Q1(i,e,{get:t[e],enumerable:!0})};var km=0,yf=1,zm=2;var cr=1,Hm=2,ao=3,Ls=0,Sn=1,ke=2,is=0,lo=1,ur=2,Mf=3,bf=4,Gm=5;var hr=100,Vm=101,Wm=102,Xm=103,qm=104,Ym=200,Zm=201,Jm=202,$m=203,Sf=204,wf=205,Km=206,jm=207,Qm=208,t0=209,e0=210,n0=211,i0=212,s0=213,r0=214,sc=0,rc=1,oc=2,Vr=3,ac=4,lc=5,cc=6,uc=7,Tf=0,o0=1,a0=2,ui=0,Ef=1,Af=2,Rf=3,Cf=4,If=5,Pf=6,Lf=7,lf="attached",l0="detached",Df=300,ss=301,Ds=302,Ha=303,Ga=304,Wr=1e3,Fi=1001,hc=1002,Ve=1003,zc=1004;var Nf=1005;var on=1006,c0=1007;var Gi=1008;var Jn=1009,Uf=1010,Ff=1011,co=1012,Hc=1013,Ti=1014,Un=1015,hn=1016,Gc=1017,Vc=1018,fr=1020,Of=35902,Bf=35899,kf=1021,zf=1022,hi=1023,Bi=1026,Vi=1027,uo=1028,Wc=1029,Ns=1030,Xc=1031;var qc=1033,Va=33776,Wa=33777,Xa=33778,qa=33779,Yc=35840,Zc=35841,Jc=35842,$c=35843,Kc=36196,jc=37492,Qc=37496,tu=37488,eu=37489,Ya=37490,nu=37491,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,uu=37815,hu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,xu=36492,_u=36494,vu=36495,yu=36283,Mu=36284,Za=36285,bu=36286;var fa=2300,fc=2301,nc=2302,cf=2303,uf=2400,hf=2401,ff=2402;var u0=3200;var Su=0,h0=1,rs="",bn="srgb",da="srgb-linear",pa="linear",Ae="srgb";var ic=7680;var f0=519,d0=512,p0=513,m0=514,Hf=515,g0=516,x0=517,Gf=518,Vf=519,Wf=35044;var Xf="300 es",ai=2e3,Xr=2001;function tx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ex={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ex.Float16Array=Float16Array);function nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=ma("canvas");return i.style.display="block",i}var Kp={},qr=null;function ga(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function v0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=v0(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=v0(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oi(...i){let t=i.join(" ");t in Kp||(Kp[t]=!0,Wt(...i))}function y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var M0={[sc]:sc,[oc]:cc,[ac]:ac,[Vr]:lc,[rc]:rc,[cc]:oc,[uc]:uc,[lc]:Vr},ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,dc=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function ix(i,t){return(i%t+t)%t}function Lh(i,t,e){return(1-e)*i+e*t}function wu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function S0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kf=class Kf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kf.prototype.isVector2=!0;var nt=Kf,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+_*a}else{l=l*x+f*a,c=c*x+d*a,u=u*x+p*a,h=h*x+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jf=class jf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jf.prototype.isVector3=!0;var U=jf,Dh=new U,jp=new Je,Qf=class Qf{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],b=s[4],S=s[7],R=s[2],w=s[5],g=s[8];return r[0]=o*_+a*y+l*R,r[3]=o*m+a*b+l*w,r[6]=o*x+a*S+l*g,r[1]=c*_+u*y+h*R,r[4]=c*m+u*b+h*w,r[7]=c*x+u*S+h*g,r[2]=f*_+d*y+p*R,r[5]=f*m+d*b+p*w,r[8]=f*x+d*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qf.prototype.isMatrix3=!0;var jt=Qf,Nh=new jt,Qp=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tm=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sx(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:Qp,fromXYZ:tm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Qp,fromXYZ:tm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var me=sx();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,pc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wr===void 0&&(wr=ma("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rx=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uh(s[o].image)):r.push(Uh(s[o]))}else r=Uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var ox=0,Fh=new U,Vn=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=on,o=Gi,a=hi,l=Jn,c=i.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=os(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Df;Vn.DEFAULT_ANISOTROPY=1;var td=class td{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(d+1)/2,R=(x+1)/2,w=(u+f)/4,g=(h+_)/4,v=(p+m)/4;return b>S&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=g/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;var ve=td,mc=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xa=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kc=class kc{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),o=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,_=c*h;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,_=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ax,t,lx)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ys.crossVectors(n,jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ys.crossVectors(n,jn)),ys.normalize(),wl.crossVectors(jn,ys),s[0]=ys.x,s[4]=wl.x,s[8]=jn.x,s[1]=ys.y,s[5]=wl.y,s[9]=jn.y,s[2]=ys.z,s[6]=wl.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],b=n[7],S=n[11],R=n[15],w=s[0],g=s[4],v=s[8],E=s[12],M=s[1],C=s[5],D=s[9],L=s[13],F=s[2],H=s[6],V=s[10],P=s[14],z=s[3],O=s[7],q=s[11],it=s[15];return r[0]=o*w+a*M+l*F+c*z,r[4]=o*g+a*C+l*H+c*O,r[8]=o*v+a*D+l*V+c*q,r[12]=o*E+a*L+l*P+c*it,r[1]=u*w+h*M+f*F+d*z,r[5]=u*g+h*C+f*H+d*O,r[9]=u*v+h*D+f*V+d*q,r[13]=u*E+h*L+f*P+d*it,r[2]=p*w+_*M+m*F+x*z,r[6]=p*g+_*C+m*H+x*O,r[10]=p*v+_*D+m*V+x*q,r[14]=p*E+_*L+m*P+x*it,r[3]=y*w+b*M+S*F+R*z,r[7]=y*g+b*C+S*H+R*O,r[11]=y*v+b*D+S*V+R*q,r[15]=y*E+b*L+S*P+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],x=t[15],y=l*d-c*f,b=a*d-c*h,S=a*f-l*h,R=o*d-c*u,w=o*f-l*u,g=o*h-a*u;return e*(_*y-m*b+x*S)-n*(p*y-m*R+x*w)+s*(p*b-_*R+x*g)-r*(p*S-_*w+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],x=t[15],y=e*a-n*o,b=e*l-s*o,S=e*c-r*o,R=n*l-s*a,w=n*c-r*a,g=s*c-r*l,v=u*_-h*p,E=u*m-f*p,M=u*x-d*p,C=h*m-f*_,D=h*x-d*_,L=f*x-d*m,F=y*L-b*D+S*C+R*M-w*E+g*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(a*L-l*D+c*C)*H,t[1]=(s*D-n*L-r*C)*H,t[2]=(_*g-m*w+x*R)*H,t[3]=(f*w-h*g-d*R)*H,t[4]=(l*M-o*L-c*E)*H,t[5]=(e*L-s*M+r*E)*H,t[6]=(m*S-p*g-x*b)*H,t[7]=(u*g-f*S+d*b)*H,t[8]=(o*D-a*M+c*v)*H,t[9]=(n*M-e*D-r*v)*H,t[10]=(p*w-_*S+x*y)*H,t[11]=(h*S-u*w-d*y)*H,t[12]=(a*E-o*C-l*v)*H,t[13]=(e*C-n*E+s*v)*H,t[14]=(_*b-p*R-m*y)*H,t[15]=(u*R-h*b+f*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,_=o*u,m=o*h,x=a*h,y=l*c,b=l*u,S=l*h,R=n.x,w=n.y,g=n.z;return s[0]=(1-(_+x))*R,s[1]=(d+S)*R,s[2]=(p-b)*R,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+x))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+b)*g,s[9]=(m-y)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,h=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,e.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Xr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kc.prototype.isMatrix4=!0;var Kt=kc,Tr=new U,xi=new Kt,ax=new U(0,0,0),lx=new U(1,1,1),ys=new U,wl=new U,jn=new U,em=new Kt,nm=new Je,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return em.makeRotationFromQuaternion(t),this.setFromRotationMatrix(em,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nm.setFromEuler(this),this.setFromQuaternion(nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cx=0,im=new U,Er=new Je,Ji=new Kt,Tl=new U,jo=new U,ux=new U,hx=new Je,sm=new U(1,0,0),rm=new U(0,1,0),om=new U(0,0,1),am={type:"added"},fx={type:"removed"},Ar={type:"childadded",child:null},Oh={type:"childremoved",child:null},Bh=!0,kh=!0,Dn=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Ze,n=new Je,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(sm,t)}rotateY(t){return this.rotateOnAxis(rm,t)}rotateZ(t){return this.rotateOnAxis(om,t)}translateOnAxis(t,e){return im.copy(t).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sm,t)}translateY(t){return this.translateOnAxis(rm,t)}translateZ(t){return this.translateOnAxis(om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tl.copy(t):Tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(jo,Tl,this.up):Ji.lookAt(Tl,jo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Ji),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(am),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fx),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(am),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,ux),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=t}};Dn.DEFAULT_UP=new U(0,1,0);var De=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},w0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Js={h:0,s:0,l:0};function zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=ix(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zh(o,r,t+1/3),this.g=zh(o,r,t),this.b=zh(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=w0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return me.workingToColorSpace(Pn.copy(this),t),Math.round(ue(Pn.r*255,0,255))*65536+Math.round(ue(Pn.g*255,0,255))*256+Math.round(ue(Pn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=bn){me.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Js),_i.s===0&&(_i.h=Js.h),Js.s===0&&(Js.h=_i.h);let n=Lh(_i.h,Js.h,e),s=Lh(_i.s,Js.s,e),r=Lh(_i.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Et;Et.NAMES=w0;var va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new U,$i=new U,Hh=new U,Ki=new U,Rr=new U,Cr=new U,lm=new U,Gh=new U,Vh=new U,Wh=new U,Xh=new ve,qh=new ve,Yh=new ve,$r=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),$i.subVectors(n,e),Hh.subVectors(t,e);let o=vi.dot(vi),a=vi.dot($i),l=vi.dot(Hh),c=$i.dot($i),u=$i.dot(Hh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,n),Yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector(qh,r.y),o.addScaledVector(Yh,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),$i.subVectors(t,e),vi.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),vi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Cr.subVectors(r,n),Gh.subVectors(t,n);let l=Rr.dot(Gh),c=Cr.dot(Gh);if(l<=0&&c<=0)return e.copy(n);Vh.subVectors(t,s);let u=Rr.dot(Vh),h=Cr.dot(Vh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Rr,o);Wh.subVectors(t,r);let d=Rr.dot(Wh),p=Cr.dot(Wh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Cr,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return lm.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(lm,a);let x=1/(m+_+f);return o=_*x,a=f*x,e.copy(n).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),El.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)),El.applyMatrix4(t.matrixWorld),this.union(El)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qo),Al.subVectors(this.max,Qo),Ir.subVectors(t.a,Qo),Pr.subVectors(t.b,Qo),Lr.subVectors(t.c,Qo),!Zh(px,Ir,Pr,Lr,Al)))return!1;Ms.subVectors(Pr,Ir),bs.subVectors(Lr,Pr),$s.subVectors(Ir,Lr);let e=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-$s.z,$s.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,$s.z,0,-$s.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-$s.y,$s.x,0];return Zh(e,Ir,Pr,Lr,Al)?(Rl.crossVectors(Ms,bs),e=[Rl.x,Rl.y,Rl.z],Zh(e,Ir,Pr,Lr,Al)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],yi=new U,El=new bi,Ir=new U,Pr=new U,Lr=new U,Ms=new U,bs=new U,$s=new U,Qo=new U,Al=new U,Rl=new U,Ks=new U,px=[1,0,0,0,1,0,0,0,1];function Zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),u=n.dot(Ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rn=new U,Cl=new nt,mx=0,Ne=class extends ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cl.fromBufferAttribute(this,e),Cl.applyMatrix3(t),this.setXY(e,Cl.x,Cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):S0(t,this.array)}};var ws=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},gx=new bi,ta=new U,Jh=new U,zi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(Jh)),this.expandByPoint(ta.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xx=0,oi=new Kt,$h=new Dn,Dr=new U,Qn=new bi,ea=new bi,Ni=new U,Il=new U,Pl=new U,Te=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tx(t)?Kr:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return $h.lookAt(t),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Il.addVectors(this.boundingBox.min,Qn.min),Pl.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Il),this.boundingBox.expandByPoint(Pl)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Il.addVectors(Qn.min,ea.min),Pl.addVectors(Qn.max,ea.max),Qn.expandByPoint(Il),Qn.expandByPoint(Pl)):(Qn.expandByPoint(ea.min),Qn.expandByPoint(ea.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ni));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ni.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),Ni.add(Dr)),s=Math.max(s,n.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new U,l[E]=new U;let u=new U,h=new U,f=new U,d=new nt,p=new nt,_=new nt,m=new U,x=new U;function y(E,M,C){c[E]=c[M]=c[C]=1,u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),x.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),a[E].add(m),a[M].add(m),a[C].add(m),l[E].add(x),l[M].add(x),l[C].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,M=b.length;E<M;++E){let C=b[E],D=C.start,L=C.count;for(let F=D,H=Math.min(t.count,D+L);F<H;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new U,R=new U,w=new U,g=new U;function v(E){w.fromBufferAttribute(s,E),g.copy(w);let M=a[E];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,M);let D=R.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,D)}for(let E=0,M=n.count;E<M;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ni.fromBufferAttribute(t,e),Ni.normalize(),t.setXYZ(e,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let x=0;x<u;x++)f[p++]=c[d++]}return new Ne(f,u,h)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=cm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new U,jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Tu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):b0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):S0(t,this.data.array)}},Kh=new U,_x=new U,vx=new jt,Mi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kh.subVectors(n,e).cross(_x.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vx.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yx=0,es=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=os(),this.name="",this.type="Material",this.blending=lo,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=wf,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,na=new U,Ur=new U,Fr=new U,Or=new nt,ia=new nt,T0=new Kt,Ll=new U,sa=new U,Dl=new U,um=new nt,jh=new nt,hm=new nt,er=class extends Dn{constructor(t=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ya(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new jr(n,3,0,!1)),Nr.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),T0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nl(Ll.set(-.5,-.5,0),Fr,o,Ur,s,r),Nl(sa.set(.5,-.5,0),Fr,o,Ur,s,r),Nl(Dl.set(.5,.5,0),Fr,o,Ur,s,r),um.set(0,0),jh.set(1,0),hm.set(1,1);let a=t.ray.intersectTriangle(Ll,sa,Dl,!1,na);if(a===null&&(Nl(sa.set(-.5,.5,0),Fr,o,Ur,s,r),jh.set(0,1),a=t.ray.intersectTriangle(Ll,Dl,sa,!1,na),a===null))return;let l=t.ray.origin.distanceTo(na);l<t.near||l>t.far||e.push({distance:l,point:na.clone(),uv:$r.getInterpolation(na,Ll,sa,Dl,um,jh,hm,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Nl(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*Or.x-s*Or.y,ia.y=s*Or.x+r*Or.y):ia.copy(Or),i.copy(t),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(T0)}var Qi=new U,Qh=new U,Ul=new U,Fl=new U,Ma=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qh.copy(t).add(e).multiplyScalar(.5),Ul.copy(e).sub(t).normalize(),Fl.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ul),a=Fl.dot(this.direction),l=-Fl.dot(Ul),c=Fl.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qh).addScaledVector(Ul,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,S=Math.abs(l),R=Math.abs(c),w=Math.abs(u),g,v,E,M,C,D,L,F,H,V,P,z;if(S>=R&&S>=w?(E=l,D=h,H=p,z=x,l>=0?(g=c,v=u,M=f,C=d,L=_,F=m,V=y,P=b):(g=u,v=c,M=d,C=f,L=m,F=_,V=b,P=y)):R>=w?(E=c,D=f,H=_,z=y,c>=0?(g=u,v=l,M=d,C=h,L=m,F=p,V=b,P=x):(g=l,v=u,M=h,C=d,L=p,F=m,V=x,P=b)):(E=u,D=d,H=m,z=b,u>=0?(g=l,v=c,M=h,C=f,L=p,F=_,V=x,P=y):(g=c,v=l,M=f,C=h,L=_,F=p,V=y,P=x)),E===0)return null;let O=g/E,q=v/E,it=1/E,lt=M-O*D,Tt=C-q*D,J=L-O*H,at=F-q*H,At=V-O*z,Ut=P-q*z,gt=At*at-Ut*J,Ft=lt*Ut-Tt*At,xe=J*Tt-at*lt;if(s){if(gt<0||Ft<0||xe<0)return null}else if((gt<0||Ft<0||xe<0)&&(gt>0||Ft>0||xe>0))return null;let Gt=gt+Ft+xe;if(Gt===0)return null;let Qt=it*(gt*D+Ft*H+xe*z);return(Gt>0?Qt<0:Qt>0)?null:this.at(Qt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fm=new Kt,js=new Ma,Ol=new zi,dm=new U,Bl=new U,kl=new U,zl=new U,pm=new U,mm=new U,gm=new U,Hl=new nt,Gl=new nt,Vl=new nt,tf=new ve,Wl=new ve,xm=new U,Xl=new U,oe=class extends Dn{constructor(t=new Te,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Wl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(tf.fromBufferAttribute(o[c],e),a?Wl.addScaledVector(tf,h):Wl.addScaledVector(tf.sub(n),h))}n.add(Wl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(Ol.containsPoint(js.origin)===!1&&(js.intersectSphere(Ol,dm)===null||js.origin.distanceToSquared(dm)>(t.far-t.near)**2))&&(fm.copy(r).invert(),js.copy(t.ray).applyMatrix4(fm),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=b;S<R;S+=3){let w=a.getX(S),g=a.getX(S+1),v=a.getX(S+2);s=ql(this,x,t,n,c,u,h,w,g,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=ql(this,o,t,n,c,u,h,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,R=b;S<R;S+=3){let w=S,g=S+1,v=S+2;s=ql(this,x,t,n,c,u,h,w,g,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=m,b=m+1,S=m+2;s=ql(this,o,t,n,c,u,h,y,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mx(i,t,e,n,s,r,o,a){let l;if(t.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ls,a),l===null)return null;Xl.copy(a),Xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xl);return c<e.near||c>e.far?null:{distance:c,point:Xl.clone(),object:i}}function ql(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Bl),i.getVertexAttribute("position",l,kl),i.getVertexAttribute("position",c,zl);let u=Mx(i,t,e,n,Bl,kl,zl,xm);if(u){let h=new U;$r.getBarycoord(xm,Bl,kl,zl,h),s&&(i.getVertexAttribute("uv",a,Hl),i.getVertexAttribute("uv",l,Gl),i.getVertexAttribute("uv",c,Vl),u.uv=new nt().addScaledVector(Hl,h.x).addScaledVector(Gl,h.y).addScaledVector(Vl,h.z)),r&&(i.getVertexAttribute("uv1",a,Hl),i.getVertexAttribute("uv1",l,Gl),i.getVertexAttribute("uv1",c,Vl),u.uv1=new nt().addScaledVector(Hl,h.x).addScaledVector(Gl,h.y).addScaledVector(Vl,h.z)),o&&(i.getVertexAttribute("normal",a,pm),i.getVertexAttribute("normal",l,mm),i.getVertexAttribute("normal",c,gm),u.normal=new U().addScaledVector(pm,h.x).addScaledVector(mm,h.y).addScaledVector(gm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};$r.getNormal(Bl,kl,zl,f.normal),u.face=f,u.barycoord=h}return u}var ra=new ve,_m=new ve,vm=new ve,ym=new ve,oa=new ve,Yl=new U,ef=new zi,Mm=new Kt,nf=new Ma,nr=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lf,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yl),this.boundingBox.expandByPoint(Yl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Yl),this.boundingSphere.expandByPoint(Yl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(s),t.ray.intersectsSphere(ef)!==!1&&(Mm.copy(s).invert(),nf.copy(t.ray).applyMatrix4(Mm),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,nf)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,oa),n.x=oa.x,n.y=oa.y,n.z=oa.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===l0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;_m.fromBufferAttribute(s.attributes.skinIndex,t),vm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ra.copy(e),e.set(0,0,0,0)):(ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=vm.getComponent(r);if(o!==0){let a=_m.getComponent(r);ym.copy(ra).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(ym,o)}}return e.isVector4&&(e.w=ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends Dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ve,u=Ve,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bm=new Kt,bx=new Kt,ba=class i{constructor(t=[],e=[]){this.uuid=os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:bx;bm.multiplyMatrices(a,e[r]),bm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new wi(e,t,t,hi,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Wt("Skeleton: No bone found with UUID:",r),o=new Qr),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Zn=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new Kt,Sm=new Kt,Zl=[],wm=new bi,Sx=new Kt,aa=new oe,la=new zi,Ts=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),wm.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(wm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),la.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(la)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),t.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Sm.multiplyMatrices(n,Br),aa.matrixWorld=Sm,aa.raycast(t,Zl);for(let o=0,a=Zl.length;o<a;o++){let l=Zl[o];l.instanceId=r,l.object=this,e.push(l)}Zl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(s*this.count),s,this.count,uo,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qs=new zi,wx=new nt(.5,.5),Jl=new U,Es=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],b=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,d-u,x-p,R-y).normalize(),s[1].setComponents(c+o,d+u,x+p,R+y).normalize(),s[2].setComponents(c+a,d+h,x+_,R+b).normalize(),s[3].setComponents(c-a,d-h,x-_,R-b).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,x-m,R-S).normalize();else if(s[4].setComponents(c-l,d-f,x-m,R-S).normalize(),e===ai)s[5].setComponents(c+l,d+f,x+m,R+S).normalize();else if(e===Xr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=wx.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jl.x=s.normal.x>0?t.max.x:t.min.x,Jl.y=s.normal.y>0?t.max.y:t.min.y,Jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tm=new Kt,xc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Tm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sa=class extends Vn{constructor(t=[],e=ss,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends Vn{constructor(t,e,n=Ti,s,r,o,a=Ve,l=Ve,c,u=Bi,h=1){if(u!==Bi&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends ns{constructor(t,e=Ti,n=ss,s,r,o=Ve,a=Ve,l,c=Bi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},to=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function p(_,m,x,y,b,S,R,w,g,v,E){let M=S/g,C=R/v,D=S/2,L=R/2,F=w/2,H=g+1,V=v+1,P=0,z=0,O=new U;for(let q=0;q<V;q++){let it=q*C-L;for(let lt=0;lt<H;lt++){let Tt=lt*M-D;O[_]=Tt*y,O[m]=it*b,O[x]=F,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[x]=w>0?1:-1,u.push(O.x,O.y,O.z),h.push(lt/g),h.push(1-q/v),P+=1}}for(let q=0;q<v;q++)for(let it=0;it<g;it++){let lt=f+it+H*q,Tt=f+it+H*(q+1),J=f+(it+1)+H*(q+1),at=f+(it+1)+H*q;l.push(lt,Tt,at),l.push(Tt,J,at),z+=6}a.addGroup(d,z,E),d+=z,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){let S=new U,R=new U,w=0,g=(e-t)/n;for(let v=0;v<=r;v++){let E=[],M=v/r,C=M*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,F=L*l+a,H=Math.sin(F),V=Math.cos(F);R.x=C*H,R.y=-M*n+m,R.z=C*V,h.push(R.x,R.y,R.z),S.set(H,g,V).normalize(),f.push(S.x,S.y,S.z),d.push(L,1-M),E.push(p++)}_.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let M=_[E][v],C=_[E+1][v],D=_[E+1][v+1],L=_[E][v+1];(t>0||E!==0)&&(u.push(M,C,L),w+=3),(e>0||E!==r-1)&&(u.push(C,D,L),w+=3)}c.addGroup(x,w,0),x+=w}function b(S){let R=p,w=new nt,g=new U,v=0,E=S===!0?t:e,M=S===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let F=D/s*l+a,H=Math.cos(F),V=Math.sin(F);g.x=E*V,g.y=m*M,g.z=E*H,h.push(g.x,g.y,g.z),f.push(0,M,0),w.x=H*.5+.5,w.y=V*.5*M+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){let L=R+D,F=C+D;S===!0?u.push(F,F+1,L):u.push(F+1,F,L),v+=3}c.addGroup(x,v,S===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _c=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new U,S=new U,R=new U;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],S),d(e[w+2],R),l(b,S,R,y)}function l(y,b,S,R){let w=R+1,g=[];for(let v=0;v<=w;v++){g[v]=[];let E=y.clone().lerp(S,v/w),M=b.clone().lerp(S,v/w),C=w-v;for(let D=0;D<=C;D++)D===0&&v===w?g[v][D]=E:g[v][D]=E.clone().lerp(M,D/C)}for(let v=0;v<w;v++)for(let E=0;E<2*(w-v)-1;E++){let M=Math.floor(E/2);E%2===0?(f(g[v][M+1]),f(g[v+1][M]),f(g[v][M])):(f(g[v][M+1]),f(g[v+1][M+1]),f(g[v+1][M]))}}function c(y){let b=new U;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(y),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let S=m(y)/2/Math.PI+.5,R=x(y)/Math.PI+.5;o.push(S,1-R)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let b=o[y+0],S=o[y+2],R=o[y+4],w=Math.max(b,S,R),g=Math.min(b,S,R);w>.9&&g<.1&&(b<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let S=y*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function p(){let y=new U,b=new U,S=new U,R=new U,w=new nt,g=new nt,v=new nt;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),w.set(o[M+0],o[M+1]),g.set(o[M+2],o[M+3]),v.set(o[M+4],o[M+5]),R.copy(y).add(b).add(S).divideScalar(3);let C=m(R);_(w,M+0,y,C),_(g,M+2,b,C),_(v,M+4,S,C)}}function _(y,b,S,R){R<0&&y.x===1&&(o[b]=y.x-1),S.x===0&&S.z===0&&(o[b]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Em=new U,Am=new U,sf=new qf,rf=new qf,of=new qf,no=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Am.subVectors(s[0],s[1]).add(s[0]),c=Am);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Em.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Em),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),sf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,_,m),rf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,_,m),of.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(sf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),rf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),of.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(sf.calc(l),rf.calc(l),of.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tx(i,t){let e=1-i;return e*e*t}function Ex(i,t){return 2*(1-i)*i*t}function Ax(i,t){return i*i*t}function ua(i,t,e,n){return Tx(i,t)+Ex(i,e)+Ax(i,n)}function Rx(i,t){let e=1-i;return e*e*e*t}function Cx(i,t){let e=1-i;return 3*e*e*i*t}function Ix(i,t){return 3*(1-i)*i*i*t}function Px(i,t){return i*i*i*t}function ha(i,t,e,n,s){return Rx(i,t)+Cx(i,e)+Ix(i,n)+Px(i,s)}var Aa=class extends ti{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends ti{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ha(t,s.x,r.x,o.x,a.x),ha(t,s.y,r.y,o.y,a.y),ha(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends ti{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends ti{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ti{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends ti{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ua(t,s.x,r.x,o.x),ua(t,s.y,r.y,o.y),ua(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Rm(a,l.x,c.x,u.x,h.x),Rm(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},df=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:no,CubicBezierCurve:Aa,CubicBezierCurve3:yc,EllipseCurve:eo,LineCurve:Ra,LineCurve3:Mc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:bc,SplineCurve:Ia}),Sc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new df[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new df[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends Sc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ca(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new eo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Rs=class extends Pa{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pa().fromJSON(s))}return this}};function Lx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=E0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ox(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function E0(i,t,e,n,s){let r;if(s===Zx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Cm(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Cm(o/n|0,i[o],i[o+1],r);return r&&io(r,r.next)&&(Na(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(io(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Nx(i,n,s,r):Dx(i)){t.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ux(ir(i),t),La(i,t,e,n,s,r,2)):o===2&&Fx(i,t,e,n,s,r):La(ir(i),t,e,n,s,r,1);break}}}function Dx(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&ca(s,a,r,l,o,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Nx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),_=Math.max(a,l,c),m=Math.max(u,h,f),x=pf(d,p,t,e,n),y=pf(_,m,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=x&&S&&S.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ca(a,u,l,h,c,f,b.x,b.y)&&Ge(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ca(a,u,l,h,c,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ca(a,u,l,h,c,f,b.x,b.y)&&Ge(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&ca(a,u,l,h,c,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ux(i,t){let e=i;do{let n=e.prev,s=e.next.next;!io(n,s)&&R0(n,e,e.next,s)&&Da(n,s)&&Da(s,n)&&(t.push(n.i,e.i,s.i),Na(e),Na(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function Fx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xx(o,a)){let l=C0(o,a);o=ir(o,o.next),l=ir(l,l.next),La(o,t,e,n,s,r,0),La(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ox(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=E0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wx(c))}s.sort(Bx);for(let r=0;r<s.length;r++)e=kx(s[r],e);return e}function Bx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kx(i,t){let e=zx(i,t);if(!e)return t;let n=C0(e,i);return ir(n,n.next),ir(e,e.next)}function zx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(io(i,e))return e;do{if(io(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&A0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Da(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Hx(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Hx(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Gx(i,t,e,n){let s=i;do s.z===0&&(s.z=pf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function A0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ca(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&A0(i,t,e,n,s,r,o,a)}function Xx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qx(i,t)&&(Da(i,t)&&Da(t,i)&&Yx(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||io(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function io(i,t){return i.x===t.x&&i.y===t.y}function R0(i,t,e,n){let s=Kl(Ge(i,t,e)),r=Kl(Ge(i,t,n)),o=Kl(Ge(e,n,i)),a=Kl(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&$l(i,e,t)||r===0&&$l(i,n,t)||o===0&&$l(e,i,n)||a===0&&$l(e,t,n))}function $l(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Kl(i){return i>0?1:i<0?-1:0}function qx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&R0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Da(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Yx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function C0(i,t){let e=mf(i.i,i.x,i.y),n=mf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cm(i,t,e,n){let s=mf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gf=class{static triangulate(t,e,n=2){return Lx(t,e,n)}},tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Im(t),Pm(n,t);let o=t.length;e.forEach(Im);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Pm(n,e[l]);let a=gf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Im(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sr=class i extends Te{constructor(t=new Rs([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Jx,b,S=!1,R,w,g,v;if(x){b=x.getSpacedPoints(u),S=!0,f=!1;let K=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(u,K),w=new U,g=new U,v=new U}f||(m=0,d=0,p=0,_=0);let E=a.extractPoints(c),M=E.shape,C=E.holes;!tr.isClockWise(M)&&(M=M.reverse());for(let K=0,ut=C.length;K<ut;K++){let ct=C[K];tr.isClockWise(ct)&&(C[K]=ct.reverse())}function L(K){let ct=10000000000000001e-36,Pt=K[0];for(let yt=1;yt<=K.length;yt++){let ee=yt%K.length,zt=K[ee],ae=zt.x-Pt.x,de=zt.y-Pt.y,ye=ae*ae+de*de,k=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),nn=ct*k*k;if(ye<=nn){K.splice(ee,1),yt--;continue}Pt=zt}}L(M),C.forEach(L);let F=C.length,H=M;for(let K=0;K<F;K++){let ut=C[K];M=M.concat(ut)}function V(K,ut,ct){return ut||qt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ut,ct)}let P=M.length;function z(K,ut,ct){let Pt,yt,ee,zt=K.x-ut.x,ae=K.y-ut.y,de=ct.x-K.x,ye=ct.y-K.y,k=zt*zt+ae*ae,nn=zt*ye-ae*de;if(Math.abs(nn)>Number.EPSILON){let le=Math.sqrt(k),Ie=Math.sqrt(de*de+ye*ye),dt=ut.x-ae/le,qe=ut.y+zt/le,Xt=ct.x-ye/Ie,$t=ct.y+de/Ie,I=((Xt-dt)*ye-($t-qe)*de)/(zt*ye-ae*de);Pt=dt+zt*I-K.x,yt=qe+ae*I-K.y;let T=Pt*Pt+yt*yt;if(T<=2)return new nt(Pt,yt);ee=Math.sqrt(T/2)}else{let le=!1;zt>Number.EPSILON?de>Number.EPSILON&&(le=!0):zt<-Number.EPSILON?de<-Number.EPSILON&&(le=!0):Math.sign(ae)===Math.sign(ye)&&(le=!0),le?(Pt=-ae,yt=zt,ee=Math.sqrt(k)):(Pt=zt,yt=ae,ee=Math.sqrt(k/2))}return new nt(Pt/ee,yt/ee)}let O=[];for(let K=0,ut=H.length,ct=ut-1,Pt=K+1;K<ut;K++,ct++,Pt++)ct===ut&&(ct=0),Pt===ut&&(Pt=0),O[K]=z(H[K],H[ct],H[Pt]);let q=[],it,lt=O.concat();for(let K=0,ut=F;K<ut;K++){let ct=C[K];it=[];for(let Pt=0,yt=ct.length,ee=yt-1,zt=Pt+1;Pt<yt;Pt++,ee++,zt++)ee===yt&&(ee=0),zt===yt&&(zt=0),it[Pt]=z(ct[Pt],ct[ee],ct[zt]);q.push(it),lt=lt.concat(it)}let Tt;if(m===0)Tt=tr.triangulateShape(H,C);else{let K=[],ut=[];for(let ct=0;ct<m;ct++){let Pt=ct/m,yt=d*Math.cos(Pt*Math.PI/2),ee=p*Math.sin(Pt*Math.PI/2)+_;for(let zt=0,ae=H.length;zt<ae;zt++){let de=V(H[zt],O[zt],ee);Ft(de.x,de.y,-yt),Pt===0&&K.push(de)}for(let zt=0,ae=F;zt<ae;zt++){let de=C[zt];it=q[zt];let ye=[];for(let k=0,nn=de.length;k<nn;k++){let le=V(de[k],it[k],ee);Ft(le.x,le.y,-yt),Pt===0&&ye.push(le)}Pt===0&&ut.push(ye)}}Tt=tr.triangulateShape(K,ut)}let J=Tt.length,at=p+_;for(let K=0;K<P;K++){let ut=f?V(M[K],lt[K],at):M[K];S?(g.copy(R.normals[0]).multiplyScalar(ut.x),w.copy(R.binormals[0]).multiplyScalar(ut.y),v.copy(b[0]).add(g).add(w),Ft(v.x,v.y,v.z)):Ft(ut.x,ut.y,0)}for(let K=1;K<=u;K++)for(let ut=0;ut<P;ut++){let ct=f?V(M[ut],lt[ut],at):M[ut];S?(g.copy(R.normals[K]).multiplyScalar(ct.x),w.copy(R.binormals[K]).multiplyScalar(ct.y),v.copy(b[K]).add(g).add(w),Ft(v.x,v.y,v.z)):Ft(ct.x,ct.y,h/u*K)}for(let K=m-1;K>=0;K--){let ut=K/m,ct=d*Math.cos(ut*Math.PI/2),Pt=p*Math.sin(ut*Math.PI/2)+_;for(let yt=0,ee=H.length;yt<ee;yt++){let zt=V(H[yt],O[yt],Pt);Ft(zt.x,zt.y,h+ct)}for(let yt=0,ee=C.length;yt<ee;yt++){let zt=C[yt];it=q[yt];for(let ae=0,de=zt.length;ae<de;ae++){let ye=V(zt[ae],it[ae],Pt);S?Ft(ye.x,ye.y+b[u-1].y,b[u-1].x+ct):Ft(ye.x,ye.y,h+ct)}}}At(),Ut();function At(){let K=s.length/3;if(f){let ut=0,ct=P*ut;for(let Pt=0;Pt<J;Pt++){let yt=Tt[Pt];xe(yt[2]+ct,yt[1]+ct,yt[0]+ct)}ut=u+m*2,ct=P*ut;for(let Pt=0;Pt<J;Pt++){let yt=Tt[Pt];xe(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let ut=0;ut<J;ut++){let ct=Tt[ut];xe(ct[2],ct[1],ct[0])}for(let ut=0;ut<J;ut++){let ct=Tt[ut];xe(ct[0]+P*u,ct[1]+P*u,ct[2]+P*u)}}n.addGroup(K,s.length/3-K,0)}function Ut(){let K=s.length/3,ut=0;gt(H,ut),ut+=H.length;for(let ct=0,Pt=C.length;ct<Pt;ct++){let yt=C[ct];gt(yt,ut),ut+=yt.length}n.addGroup(K,s.length/3-K,1)}function gt(K,ut){let ct=K.length;for(;--ct>=0;){let Pt=ct,yt=ct-1;yt<0&&(yt=K.length-1);for(let ee=0,zt=u+m*2;ee<zt;ee++){let ae=P*ee,de=P*(ee+1),ye=ut+Pt+ae,k=ut+yt+ae,nn=ut+yt+de,le=ut+Pt+de;Gt(ye,k,nn,le)}}}function Ft(K,ut,ct){l.push(K),l.push(ut),l.push(ct)}function xe(K,ut,ct){Qt(K),Qt(ut),Qt(ct);let Pt=s.length/3,yt=y.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);fe(yt[0]),fe(yt[1]),fe(yt[2])}function Gt(K,ut,ct,Pt){Qt(K),Qt(ut),Qt(Pt),Qt(ut),Qt(ct),Qt(Pt);let yt=s.length/3,ee=y.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);fe(ee[0]),fe(ee[1]),fe(ee[3]),fe(ee[1]),fe(ee[2]),fe(ee[3])}function Qt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function fe(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $x(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new df[s.type]().fromJSON(s)),new i(n,t.options)}},Jx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-h),new nt(f,1-p),new nt(_,1-x)]:[new nt(a,1-l),new nt(u,1-h),new nt(d,1-p),new nt(m,1-x)]}};function $x(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var so=class i extends _c{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ci=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let b=0;b<c;b++){let S=b*h-r;p.push(S,-y,0),_.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,S=y+c*(x+1),R=y+1+c*(x+1),w=y+1+c*x;d.push(b,S,w),d.push(S,R,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ro=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,f=(e-t)/s,d=new U,p=new nt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*o;d.x=h*Math.cos(x),d.y=h*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let y=x+m,b=y,S=y+n+1,R=y+n+2,w=y+1;a.push(b,S,w),a.push(S,R,w)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nn=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],b=x/n,S=o+b*a,R=t*Math.cos(S),w=Math.sqrt(t*t-R*R),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let E=v/e,M=s+E*r;h.x=-w*Math.cos(M),h.y=R,h.z=w*Math.sin(M),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(E+g,1-b),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let b=u[x][y+1],S=u[x][y],R=u[x+1][y],w=u[x+1][y+1];(x!==0||o>0)&&d.push(b,S,w),(x!==n-1||l<Math.PI)&&d.push(S,R,w)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rr=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new U,d=new U,p=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(x/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(x,y,S),l.push(y,b,S)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lm(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Lm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Ei={clone:dr,merge:Fn},jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},or=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tc=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends Cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uf,endingEnd:uf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hf:r=t,a=2*e-n;break;case ff:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hf:o=t,l=2*n-e;break;case ff:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*_+.5*p,S=d*m-d*_;for(let R=0;R!==a;++R)r[R]=x*o[u+R]+y*o[c+R]+b*o[l+R]+S*o[h+R];return r}},Rc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Cc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ic=class extends Cs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=d*f+p*2,y=h[x],b=h[x+1],S=t*f+p*2,R=u[S],w=u[S+1],g=e_(n,e,y,R,s);r[p]=I0(g,_,b,w,m)}return r}};function I0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function t_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function e_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=I0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=t_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jl(t.settings)&&(n.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case fc:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break;case cf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return cf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jl(this.settings)&&(Dm(this.settings.inTangents,t),Dm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jl(this.settings)&&(Nm(this.settings.inTangents,t),Nm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&nx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=e[h+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=fc;var Is=class extends ei{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=fa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Pc.prototype.ValueTypeName="color";var Lc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="number";var Dc=class extends Cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ua=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ei{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=fa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new Uc,Fc=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oa=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},af=new Kt,Um=new U,Fm=new U,Oc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Um.setFromMatrixPosition(t.matrixWorld),e.position.copy(Um),Fm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){af.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(af,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(af)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ql=new U,tc=new Je,Ui=new U,Ba=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ql,tc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,tc,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ql,tc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,tc,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new U,Om=new nt,Bm=new nt,Ln=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Om,Bm),e.subVectors(Bm,Om)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ph*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ar=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xf=class extends Oc{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var zr=-90,Hr=1,oo=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(zr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(zr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new Ln(zr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new Ln(zr,Hr,t,e);a.layers=this.layers,this.add(a);let l=new Ln(zr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(zr,Hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bc=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},za=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=n_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function n_(){this._document.hidden===!1&&this.reset()}var Zf="\\[\\]\\.:\\/",i_=new RegExp("["+Zf+"]","g"),Jf="[^"+Zf+"]",s_="[^"+Zf.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",Jf),o_=/(WCOD+)?/.source.replace("WCOD",s_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jf),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jf),c_=new RegExp("^"+r_+o_+a_+l_+"$"),u_=["material","materials","bones","map"],ec=["__proto__","constructor","prototype"],_f=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(t){let e=c_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ec.includes(n)||ec.includes(e.objectIndex)||ec.includes(s)||ec.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=_f;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iw=new Float32Array(1);var ed=class ed{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ed.prototype.isMatrix2=!0;var vf=ed;function $f(i,t,e,n){let s=h_(n);switch(e){case kf:return i*t;case uo:return i*t/s.components*s.byteLength;case Wc:return i*t/s.components*s.byteLength;case Ns:return i*t*2/s.components*s.byteLength;case Xc:return i*t*2/s.components*s.byteLength;case zf:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case qc:return i*t*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:case $c:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case jc:case tu:case eu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:case Ya:case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xu:case _u:case vu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yu:case Mu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(i){switch(i){case Jn:case Uf:return{byteLength:1,components:1};case co:case Ff:case hn:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case Ti:case Hc:case Un:return{byteLength:4,components:1};case Of:case Bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Q0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x_(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v_=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E_=`#ifdef USE_BATCHING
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
#endif`,A_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H_=`#define PI 3.141592653589793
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
} // validated`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,V_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ANISOTROPY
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`uniform sampler2D dfgLUT;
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform float backgroundBlurriness;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,Xy=`uniform float size;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:__,alphahash_pars_fragment:v_,alphamap_fragment:y_,alphamap_pars_fragment:M_,alphatest_fragment:b_,alphatest_pars_fragment:S_,aomap_fragment:w_,aomap_pars_fragment:T_,batching_pars_vertex:E_,batching_vertex:A_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:I_,iridescence_fragment:P_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:F_,color_fragment:O_,color_pars_fragment:B_,color_pars_vertex:k_,color_vertex:z_,common:H_,defaultnormal_vertex:G_,displacementmap_pars_vertex:V_,displacementmap_vertex:W_,emissivemap_fragment:X_,emissivemap_pars_fragment:q_,colorspace_fragment:Y_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:$_,envmap_pars_fragment:K_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:cv,envmap_vertex:Q_,fog_vertex:tv,fog_pars_vertex:ev,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:hv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:_v,lightprobes_pars_fragment:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:Tv,map_particle_fragment:Ev,map_particle_pars_fragment:Av,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Iv,morphcolor_vertex:Pv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Nv,normal_fragment_begin:Uv,normal_fragment_maps:Fv,normal_pars_fragment:Ov,normal_pars_vertex:Bv,normal_vertex:kv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Gv,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:Wv,opaque_fragment:Xv,packing:qv,premultiplied_alpha_fragment:Yv,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:$v,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ty,shadowmap_vertex:ey,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:uy,transmission_fragment:hy,transmission_pars_fragment:fy,uv_pars_fragment:dy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:xy,background_frag:_y,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:My,cube_frag:by,depth_vert:Sy,depth_frag:wy,distance_vert:Ty,distance_frag:Ey,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Iy,meshbasic_vert:Py,meshbasic_frag:Ly,meshlambert_vert:Dy,meshlambert_frag:Ny,meshmatcap_vert:Uy,meshmatcap_frag:Fy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Hy,meshphysical_frag:Gy,meshtoon_vert:Vy,meshtoon_frag:Wy,points_vert:Xy,points_frag:qy,shadow_vert:Yy,shadow_frag:Zy,sprite_vert:Jy,sprite_frag:$y},Ka=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new to(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:is});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=on),new oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ru=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oo(1,10,null),this._boxMesh=new oe(new to(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=D0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=D0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(i,t,e){return new Ka(i,{minFilter:Gi,generateMipmaps:t,type:hn,colorSpace:da,depthBuffer:e})}function po(i,t,e){return new Ue({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Sn,blending:is,depthTest:!1,depthWrite:!1})}function L0(i){return po(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function D0(i){return po(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ky=256,N0=256,jy=512,sd=class{constructor(t){this._cubeMapGenerator=new Ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wu(6/r),16),Ky),a=Math.min(2*o,N0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Cu(o,!1,!1),n.texture.minFilter=on);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wu(s),N0),jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qy(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Xi={basic:{uniforms:Fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Fn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Fn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Et(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Fn([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Fn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Fn([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Fn([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Fn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Fn([bt.lights,bt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Xi.physical={uniforms:Fn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Eu={r:0,b:0,g:0},tM=new Kt,tg=new jt;tg.set(-1,0,0,0,1,0,0,0,1);function eM(i,t,e,n,s,r){let o=new Et(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function _(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ss||g===Ds||g===Ha||g===Ga)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,g=d.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(R,g));let v=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==v){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new sd(i)),g.renderTarget=p.fromTexture(w,v,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(R){let w=!1,g=_(R);g===null?b(o,a):g&&g.isColor&&(b(g,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let g=_(w);g&&g.isCubeTexture?(c===void 0&&(c=new oe(new to(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:dr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tM.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tg),c.material.toneMapped=me.getTransfer(g.colorSpace)!==Ae,(u!==g||h!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new oe(new ci(2,2),new Ue({name:"BackgroundMaterial",uniforms:dr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function b(R,w){R.getRGB(Eu,Yf(i)),e.buffers.color.setClear(Eu.r,Eu.g,Eu.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),a=w,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,b(o,a)},render:x,addToRenderList:y,dispose:S}}function nM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,D,L,F,H){let V=!1,P=h(C,F,L,D);r!==P&&(r=P,c(r.object)),V=d(C,F,L,H),V&&p(C,F,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(C,D,L,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,D,L,F){let H=F.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let P=C.isInstancedMesh===!0?C.id:0,z=V[P];z===void 0&&(z={},V[P]=z);let O=z[L.id];O===void 0&&(O={},z[L.id]=O);let q=O[H];return q===void 0&&(q=f(l()),O[H]=q),q}function f(C){let D=[],L=[],F=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,D,L,F){let H=r.attributes,V=D.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let it=H[O],lt=V[O];if(lt===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;P++}return r.attributesNum!==P||r.index!==F}function p(C,D,L,F){let H={},V=D.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let it=V[O];it===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(it=C.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),H[O]=lt,P++}r.attributes=H,r.attributesNum=P,r.index=F}function _(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){x(C,0)}function x(C,D){let L=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function y(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function b(C,D,L,F,H,V,P){P===!0?i.vertexAttribIPointer(C,D,L,H,V):i.vertexAttribPointer(C,D,L,F,H,V)}function S(C,D,L,F){_();let H=F.attributes,V=L.getAttributes(),P=D.defaultAttributeValues;for(let z in V){let O=V[z];if(O.location>=0){let q=H[z];if(q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let it=q.normalized,lt=q.itemSize,Tt=t.get(q);if(Tt===void 0)continue;let J=Tt.buffer,at=Tt.type,At=Tt.bytesPerElement,Ut=at===i.INT||at===i.UNSIGNED_INT||q.gpuType===Hc;if(q.isInterleavedBufferAttribute){let gt=q.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,xe=q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Gt=0;Gt<O.locationSize;Gt++)x(O.location+Gt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)m(O.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Gt=0;Gt<O.locationSize;Gt++)b(O.location+Gt,lt/O.locationSize,at,it,Ft*At,(xe+lt/O.locationSize*Gt)*At,Ut)}else{if(q.isInstancedBufferAttribute){for(let gt=0;gt<O.locationSize;gt++)x(O.location+gt,q.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<O.locationSize;gt++)m(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let gt=0;gt<O.locationSize;gt++)b(O.location+gt,lt/O.locationSize,at,it,lt*At,lt/O.locationSize*gt*At,Ut)}}else if(P!==void 0){let it=P[z];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(O.location,it);break;case 3:i.vertexAttrib3fv(O.location,it);break;case 4:i.vertexAttrib4fv(O.location,it);break;default:i.vertexAttrib1fv(O.location,it)}}}}y()}function R(){E();for(let C in n){let D=n[C];for(let L in D){let F=D[L];for(let H in F){let V=F[H];for(let P in V)u(V[P].object),delete V[P];delete F[H]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let F=D[L];for(let H in F){let V=F[H];for(let P in V)u(V[P].object),delete V[P];delete F[H]}}delete n[C.id]}function g(C){for(let D in n){let L=n[D];for(let F in L){let H=L[F];if(H[C.id]===void 0)continue;let V=H[C.id];for(let P in V)u(V[P].object),delete V[P];delete H[C.id]}}}function v(C){for(let D in n){let L=n[D],F=C.isInstancedMesh===!0?C.id:0,H=L[F];if(H!==void 0){for(let V in H){let P=H[V];for(let z in P)u(P[z].object),delete P[z];delete H[V]}delete L[F],Object.keys(L).length===0&&delete n[D]}}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function iM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==hi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Jn&&g!==Un&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:w}}function rM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mi,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,b=y*4,S=x.clippingState||null;l.value=S,S=u(p,f,b,d);for(let R=0;R!==b;++R)S[R]=e[R];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,S=d;b!==_;++b,S+=4)o.copy(h[b]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var U0=256,oM=3,aM=20,eg=256,ng=16,lM=3,cM=new U,uM=new Et,fo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(uM));let m=new oo(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(U0,wu(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ds?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),n=Math.log2(t)-oM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hM(),this._integrationMaterial=fM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ng);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(eg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function hM(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eg}u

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
	`)}function fM(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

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
	`)}function dM(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aM}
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
	`)}function pM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ha||d===Ga)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ka(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ha||d===Ga,_=d===ss||d===Ds;if(p||_){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new fo(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new fo(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ha?f.mapping=ss:d===Ga&&(f.mapping=Ds),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function mM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function gM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,b=m.count>=65535?Kr:ws,S=new b(Math.ceil(y/3)*6,1),R=S.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,E=0;v<y;v+=3){let M=g[v+0],C=g[v+1],D=g[v+2];R[E++]=M,R[E++]=C,R[E++]=C,R[E++]=D,R[E++]=D,R[E++]=M}}else{x=m.version;for(let g=0,v=0;g<y;g+=3){let E=g+0,M=g+1,C=g+2;R[v++]=E,R[v++]=M,R[v++]=M,R[v++]=C,R[v++]=C,R[v++]=E}}S.version=x;let w=r.get(p);w&&t.remove(w),r.set(p,S)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function xM(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _M(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vM(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let S=a.attributes.position.count*b,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*R*4*h),g=new xa(w,S,R,h);g.type=Un,g.needsUpdate=!0;let v=b*4;for(let M=0;M<h;M++){let C=m[M],D=x[M],L=y[M],F=S*R*4*M;for(let H=0;H<C.count;H++){let V=H*v;d===!0&&(s.fromBufferAttribute(C,H),w[F+V+0]=s.x,w[F+V+1]=s.y,w[F+V+2]=s.z,w[F+V+3]=0),p===!0&&(s.fromBufferAttribute(D,H),w[F+V+4]=s.x,w[F+V+5]=s.y,w[F+V+6]=s.z,w[F+V+7]=0),_===!0&&(s.fromBufferAttribute(L,H),w[F+V+8]=s.x,w[F+V+9]=s.y,w[F+V+10]=s.z,w[F+V+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:g,size:new nt(S,R)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yM(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var MM={[Ef]:"LINEAR_TONE_MAPPING",[Af]:"REINHARD_TONE_MAPPING",[Rf]:"CINEON_TONE_MAPPING",[Cf]:"ACES_FILMIC_TONE_MAPPING",[Pf]:"AGX_TONE_MAPPING",[Lf]:"NEUTRAL_TONE_MAPPING",[If]:"CUSTOM_TONE_MAPPING"};function bM(i,t,e,n,s,r){let o=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Te;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let h=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(u,h),d=new ar(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,b=[],S=!1,R=performance.now();this.setSize=function(w,g){o.setSize(w,g),a!==null&&a.setSize(w,g),l!==null&&l.setSize(w,g);for(let v=0;v<b.length;v++){let E=b[v];E.setSize&&E.setSize(w,g)}},this.setEffects=function(w){b=w,S=b.length>0&&b[0].isRenderPass===!0;let g=o.width,v=o.height;b.length>0&&a===null&&(a=new $e(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(g,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&b.some(M=>M.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ns(g,v),r===!0&&(c.format=Vi,c.type=fr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let M=0;M<b.length;M++){let C=b[M];C.setSize&&C.setSize(g,v),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===ui&&b.length===0)return!1;if(y=g,g!==null){let v=g.width,E=g.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return S===!1&&w.setRenderTarget(o),x=w.toneMapping,w.toneMapping=ui,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=x,m=!0;let g=performance.now(),v=(g-R)/1e3;R=g;let E=o,M=a;for(let C=0;C<b.length;C++){let D=b[C];D.enabled!==!1&&(D.render(w,M,E,v),D.needsSwap!==!1&&(E=M,M=M===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,h.defines={},me.getTransfer(p)===Ae&&(h.defines.SRGB_TRANSFER="");let C=MM[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ig=new Vn,sg=new ns(1,1),rg=new Ta(1),og=new xa,ag=new gc,lg=new Sa,F0=[],O0=[],B0=new Float32Array(16),k0=new Float32Array(9),z0=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=F0[s];if(r===void 0&&(r=new Float32Array(s),F0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pu(i,t){let e=O0[t];e===void 0&&(e=new Int32Array(t),O0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function SM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function AM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),dn(e,n)}}function RM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;k0.set(n),i.uniformMatrix3fv(this.addr,!1,k0),dn(e,n)}}function CM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;B0.set(n),i.uniformMatrix4fv(this.addr,!1,B0),dn(e,n)}}function IM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function DM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function NM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function UM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function FM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function Lu(i){return i.version===0&&(i.compareFunction=Vf,i.needsUpdate=!0),i}function BM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lu(sg):r=ig,e.setTexture2D(t||r,s)}function kM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ag,s)}function zM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lu(rg):r=lg,e.setTextureCube(t||r,s)}function HM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||og,s)}function GM(i){switch(i){case 5126:return SM;case 35664:return wM;case 35665:return TM;case 35666:return EM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}function VM(i,t){i.uniform1fv(this.addr,t)}function WM(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function XM(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function qM(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function YM(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ZM(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function JM(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $M(i,t){i.uniform1iv(this.addr,t)}function KM(i,t){i.uniform2iv(this.addr,t)}function jM(i,t){i.uniform3iv(this.addr,t)}function QM(i,t){i.uniform4iv(this.addr,t)}function t2(i,t){i.uniform1uiv(this.addr,t)}function e2(i,t){i.uniform2uiv(this.addr,t)}function n2(i,t){i.uniform3uiv(this.addr,t)}function i2(i,t){i.uniform4uiv(this.addr,t)}function s2(i,t,e){let n=this.cache,s=t.length,r=Pu(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lu(sg):o=ig;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function r2(i,t,e){let n=this.cache,s=t.length,r=Pu(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ag,r[o])}function o2(i,t,e){let n=this.cache,s=t.length,r=Pu(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Lu(rg):o=lg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function a2(i,t,e){let n=this.cache,s=t.length,r=Pu(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||og,r[o])}function l2(i){switch(i){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return $M;case 35667:case 35671:return KM;case 35668:case 35672:return jM;case 35669:case 35673:return QM;case 5125:return t2;case 36294:return e2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=GM(e.type)}},od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l2(e.type)}},ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function H0(i,t){i.seq.push(t),i.map[t.id]=t}function c2(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){H0(e,c===void 0?new rd(a,i,t):new od(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ad(a),H0(e,h)),e=h}}}var ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);c2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function G0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u2=37297,h2=0;function f2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var V0=new jt;function d2(i){me._getMatrix(V0,me.workingColorSpace,i);let t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function W0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+f2(i.getShaderSource(t),a)}else return r}function p2(i,t){let e=d2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m2={[Ef]:"Linear",[Af]:"Reinhard",[Rf]:"Cineon",[Cf]:"ACESFilmic",[Pf]:"AgX",[Lf]:"Neutral",[If]:"Custom"};function g2(i,t){let e=m2[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Au=new U;function x2(){me.getLuminanceCoefficients(Au);let i=Au.x.toFixed(4),t=Au.y.toFixed(4),e=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function v2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $a(i){return i!==""}function X0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function q0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(M2,b2)}function b2(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y0(i){return i.replace(S2,w2)}function w2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Z0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var T2={[cr]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function E2(i){return T2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A2={[Ds]:"ENVMAP_MODE_REFRACTION"};function R2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C2={[Tf]:"ENVMAP_BLENDING_MULTIPLY",[o0]:"ENVMAP_BLENDING_MIX",[a0]:"ENVMAP_BLENDING_ADD"};function I2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C2[i.combine]||"ENVMAP_BLENDING_NONE"}function P2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=E2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=R2(e),h=I2(e),f=_2(e),d=v2(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($a).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($a).join(`
`),m.length>0&&(m+=`
`)):(_=[Z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),m=[Z0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?se.tonemapping_pars_fragment:"",e.toneMapping!==ui?g2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,p2("linearToOutputTexel",e.outputColorSpace),x2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),o=ld(o),o=X0(o,e),o=q0(o,e),a=ld(a),a=X0(a,e),a=q0(a,e),o=Y0(o),a=Y0(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,b=x+m+a,S=G0(s,s.VERTEX_SHADER,y),R=G0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(M){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(R)||"",F=C.trim(),H=D.trim(),V=L.trim(),P=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let O=W0(s,S,"vertex"),q=W0(s,R,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+O+`
`+q)}else F!==""?Wt("WebGLProgram: Program Info Log:",F):(H===""||V==="")&&(z=!1);z&&(M.diagnostics={runnable:P,programLog:F,vertexShader:{log:H,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(S),s.deleteShader(R),g=new ho(s,p),v=y2(s,p)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,u2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var L2=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ud(t),e.set(t,n)),n}},ud=class{constructor(t){this.id=L2++,this.code=t,this.usedTimes=0}};function D2(i){return i===Ns||i===Ya||i===Za}function N2(i,t,e,n,s,r){let o=new _a,a=new cd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,E,M,C,D){let L=M.fog,F=C.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||H,V),z=f[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&Wt("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=q!==void 0?q.length:0,lt=0;F.morphAttributes.position!==void 0&&(lt=1),F.morphAttributes.normal!==void 0&&(lt=2),F.morphAttributes.color!==void 0&&(lt=3);let Tt,J,at,At;if(z){let wt=Xi[z];Tt=wt.vertexShader,J=wt.fragmentShader}else{Tt=g.vertexShader,J=g.fragmentShader;let wt=a.getVertexShaderStage(g),ie=a.getFragmentShaderStage(g);a.update(g,wt,ie),at=wt.id,At=ie.id}let Ut=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Gt=!!g.map,Qt=!!g.matcap,fe=!!P,K=fe&&P.isPMREMTexture===!0,ut=!!g.aoMap,ct=!!g.lightMap,Pt=!!g.bumpMap&&g.wireframe===!1,yt=!!g.normalMap,ee=!!g.displacementMap,zt=!!g.emissiveMap,ae=!!g.metalnessMap,de=!!g.roughnessMap,ye=g.anisotropy>0,k=g.clearcoat>0,nn=g.diffuseRoughness>0,le=g.dispersion>0,Ie=g.retroreflectivity>0,dt=g.iridescence>0,qe=g.sheen>0,Xt=g.transmission>0,$t=ye&&!!g.anisotropyMap,I=k&&!!g.clearcoatMap,T=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,st=nn&&!!g.diffuseRoughnessMap,et=dt&&!!g.iridescenceMap,pt=dt&&!!g.iridescenceThicknessMap,xt=qe&&!!g.sheenColorMap,Q=qe&&!!g.sheenRoughnessMap,tt=!!g.specularMap,mt=!!g.specularColorMap,Lt=!!g.specularIntensityMap,N=Xt&&!!g.transmissionMap,j=Xt&&!!g.thicknessMap,rt=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,St=!!g.alphaHash,Zt=!!g.extensions,ot=ui;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ne=K?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Bt={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Tt,fragmentShader:J,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:At,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Gt,matcap:Qt,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:K,envMapMaxLod:K?ne.length-1:null,envMapSize:K?ne[0].width:null,aoMap:ut,lightMap:ct,bumpMap:Pt,normalMap:yt,displacementMap:ee,emissiveMap:zt,normalMapObjectSpace:yt&&g.normalMapType===h0,normalMapTangentSpace:yt&&g.normalMapType===Su,packedNormalMap:yt&&g.normalMapType===Su&&D2(g.normalMap.format),metalnessMap:ae,roughnessMap:de,anisotropy:ye,anisotropyMap:$t,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:nn,diffuseRoughnessMap:st,dispersion:le,retroreflection:Ie,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:pt,sheen:qe,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:mt,specularIntensityMap:Lt,transmission:Xt,transmissionMap:N,thicknessMap:j,gradientMap:rt,opaque:g.transparent===!1&&g.blending===lo&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:St,combine:g.combine,mapUv:Gt&&d(g.map.channel),aoMapUv:ut&&d(g.aoMap.channel),lightMapUv:ct&&d(g.lightMap.channel),bumpMapUv:Pt&&d(g.bumpMap.channel),normalMapUv:yt&&d(g.normalMap.channel),displacementMapUv:ee&&d(g.displacementMap.channel),emissiveMapUv:zt&&d(g.emissiveMap.channel),metalnessMapUv:ae&&d(g.metalnessMap.channel),roughnessMapUv:de&&d(g.roughnessMap.channel),anisotropyMapUv:$t&&d(g.anisotropyMap.channel),clearcoatMapUv:I&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(g.sheenRoughnessMap.channel),specularMapUv:tt&&d(g.specularMap.channel),specularColorMapUv:mt&&d(g.specularColorMap.channel),specularIntensityMapUv:Lt&&d(g.specularIntensityMap.channel),transmissionMapUv:N&&d(g.transmissionMap.channel),thicknessMapUv:j&&d(g.thicknessMap.channel),alphaMapUv:ht&&d(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(yt||ye),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Gt||ht),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&yt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ke,flipSided:g.side===Sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)v.push(E),v.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let v=f[g.type],E;if(v){let M=Xi[v];E=Ei.clone(M.uniforms)}else E=g.uniforms;return E}function b(g,v){let E=u.get(v);return E!==void 0?++E.usedTimes:(E=new P2(i,v,g,s),c.push(E),u.set(v,E)),E}function S(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:w}}function U2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function J0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,x){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),t++,y}function l(f,d,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let b=a(f,d,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(f,d,p,_,m,x){let y=a(f,d,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||F2),n.length>1&&n.sort(d||J0),s.length>1&&s.sort(d||J0)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function O2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $0,i.set(n,[o])):s>=r.length?(o=new $0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Et};break;case"SpotLight":e={position:new U,direction:new U,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function k2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z2=0;function H2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G2(i){let t=new B2,e=k2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Kt,o=new Kt;function a(c){let u=0,h=0,f=0,d=0,p=0,_=0,m=0,x=0,y=0,b=0,S=0,R=0,w=0,g=0,v=0,E=0;c.sort(H2);for(let C=0,D=c.length;C<D;C++){let L=c[C],F=L.color,H=L.intensity,V=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ns?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*H,h+=F.g*H,f+=F.b*H;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=P;let it=O.getViewportCount();for(let lt=0;lt<it;lt++)n.sunShadowMatrix[_+lt]=O.getMatrix(lt),n.sunShadowCascade[_+lt]=O._cascadeData[lt];_+=it,p++}n.sun[d]=z,d++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=z,m++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(H),z.distance=V,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[y]=z;let O=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,O.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[y]=O.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=P,g++}y++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=z,b++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let O=L.shadow,q=e.get(L);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=L.shadow.matrix,w++}n.point[x]=z,x++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(H),z.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[S]=z,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let M=n.hash;(M.sunLength!==d||M.directionalLength!==m||M.pointLength!==x||M.spotLength!==y||M.rectAreaLength!==b||M.hemiLength!==S||M.numSunShadows!==p||M.numDirectionalShadows!==R||M.numPointShadows!==w||M.numSpotShadows!==g||M.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,M.sunLength=d,M.directionalLength=m,M.pointLength=x,M.spotLength=y,M.rectAreaLength=b,M.hemiLength=S,M.numSunShadows=p,M.numDirectionalShadows=R,M.numPointShadows=w,M.numSpotShadows=g,M.numSpotMaps=v,n.version=z2++)}function l(c,u){let h=0,f=0,d=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let S=c[y];if(S.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),h++}else if(S.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function K0(i){let t=new G2(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new K0(i),t.set(s,[a])):r>=o.length?(a=new K0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var W2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X2=`uniform sampler2D shadow_pass;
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
}`,q2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Y2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],j0=new Kt,Ja=new U,id=new U;function Z2(i,t,e){let n=new Es,s=new nt,r=new nt,o=new ve,a=new Tc,l=new Ec,c={},u=e.maxTextureSize,h={[Ls]:Sn,[Sn]:Ls,[ke]:ke},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:W2,fragmentShader:X2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let x=this.type;this.render=function(w,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Hm&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let E=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(is),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=w.length;F<H;F++){let V=w[F],P=V.shadow;if(P===void 0){Wt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let z=P.getFrameExtents();s.multiply(z),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,P.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===ao){if(V.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new $e(s.x,s.y,{format:Ns,type:hn,minFilter:on,magFilter:on,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new ns(s.x,s.y,Un),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=Bi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ve,P.map.depthTexture.magFilter=Ve}else V.isPointLight?(P.map=new Ka(s.x),P.map.depthTexture=new Ta(s.x,Ti)):(P.map=new $e(s.x,s.y),P.map.depthTexture=new ns(s.x,s.y,Ti)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=Bi,this.type===cr?(P.map.depthTexture.compareFunction=O?Gf:Hf,P.map.depthTexture.minFilter=on,P.map.depthTexture.magFilter=on):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ve,P.map.depthTexture.magFilter=Ve);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let q=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,v);let it=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:v.layers;for(let lt=0;lt<q;lt++){let Tt=P.getCamera(lt);if(V.isPointLight){let J=P.camera,at=P.matrix,At=V.distance||J.far;At!==J.far&&(J.far=At,J.updateProjectionMatrix()),Ja.setFromMatrixPosition(V.matrixWorld),J.position.copy(Ja),id.copy(J.position),id.add(q2[lt]),J.up.copy(Y2[lt]),J.lookAt(id),J.updateMatrixWorld(),at.makeTranslation(-Ja.x,-Ja.y,-Ja.z),j0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P._frustum.setFromProjectionMatrix(j0,J.coordinateSystem,J.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(P.map),i.clear());let J=P.getViewport(lt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=P.getFrustum(lt),S(g,v,Tt,V,it,this.type)}P.isPointLightShadow!==!0&&this.type===ao&&y(P,v),P.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,C)};function y(w,g){let v=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new $e(s.x,s.y,{format:Ns,type:hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,v,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,v,d,_,null)}function b(w,g,v,E){let M=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=v.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=M.uuid,L=g.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let H=F[L];H===void 0&&(H=M.clone(),F[L]=H,g.addEventListener("dispose",R)),M=H}if(M.visible=g.visible,M.wireframe=g.wireframe,E===ao?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:h[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,v.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=v}return M}function S(w,g,v,E,M,C){if(w.visible===!1)return;if(w.layers.test(M)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===ao)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let F=t.update(w),H=w.material;if(Array.isArray(H)){let V=F.groups;for(let P=0,z=V.length;P<z;P++){let O=V[P],q=H[O.materialIndex];if(q&&q.visible){let it=b(w,q,E,C);w.onBeforeShadow(i,w,g,v,F,it,O),i.renderBufferDirect(v,null,F,it,w,O),w.onAfterShadow(i,w,g,v,F,it,O)}}}else if(H.visible){let V=b(w,H,E,C);w.onBeforeShadow(i,w,g,v,F,V,null),i.renderBufferDirect(v,null,F,V,w,null),w.onAfterShadow(i,w,g,v,F,V,null)}}let L=w.children;for(let F=0,H=L.length;F<H;F++)S(L[F],g,v,E,M,C)}function R(w){w.target.removeEventListener("dispose",R);for(let v in c){let E=c[v],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}function J2(i,t){function e(){let N=!1,j=new ve,rt=null,ht=new ve(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,St,Zt,ot,ne){ne===!0&&(Mt*=ot,St*=ot,Zt*=ot),j.set(Mt,St,Zt,ot),ht.equals(j)===!1&&(i.clearColor(Mt,St,Zt,ot),ht.copy(j))},reset:function(){N=!1,rt=null,ht.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,rt=null,ht=null,Mt=null;return{setReversed:function(St){if(j!==St){let Zt=t.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),j=St;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return j},setTest:function(St){St?gt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(St){rt!==St&&!N&&(i.depthMask(St),rt=St)},setFunc:function(St){if(j&&(St=M0[St]),ht!==St){switch(St){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=St}},setLocked:function(St){N=St},setClear:function(St){Mt!==St&&(Mt=St,j&&(St=1-St),i.clearDepth(St))},reset:function(){N=!1,rt=null,ht=null,Mt=null,j=!1}}}function s(){let N=!1,j=null,rt=null,ht=null,Mt=null,St=null,Zt=null,ot=null,ne=null;return{setTest:function(Bt){N||(Bt?gt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Bt){j!==Bt&&!N&&(i.stencilMask(Bt),j=Bt)},setFunc:function(Bt,wt,ie){(rt!==Bt||ht!==wt||Mt!==ie)&&(i.stencilFunc(Bt,wt,ie),rt=Bt,ht=wt,Mt=ie)},setOp:function(Bt,wt,ie){(St!==Bt||Zt!==wt||ot!==ie)&&(i.stencilOp(Bt,wt,ie),St=Bt,Zt=wt,ot=ie)},setLocked:function(Bt){N=Bt},setClear:function(Bt){ne!==Bt&&(i.clearStencil(Bt),ne=Bt)},reset:function(){N=!1,j=null,rt=null,ht=null,Mt=null,St=null,Zt=null,ot=null,ne=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,S=null,R=null,w=null,g=null,v=new Et(0,0,0),E=0,M=!1,C=null,D=null,L=null,F=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let q=null,it={},lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),J=new ve().fromArray(lt),at=new ve().fromArray(Tt);function At(N,j,rt,ht){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(N,St),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<rt;Zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(j+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let Ut={};Ut[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Vr),yt(!1),ee(yf),gt(i.CULL_FACE),ct(is);function gt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ft(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function xe(N,j){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(i.bindFramebuffer(N,j),f[N]=j,!0)}function Gt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Qt(N,j){let rt=p,ht=!1;if(N){rt=d.get(j),rt===void 0&&(rt=[],d.set(j,rt));let Mt=N.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Zt=Mt.length;St<Zt;St++)rt[St]=i.COLOR_ATTACHMENT0+St;rt.length=Mt.length,ht=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ht=!0);ht&&i.drawBuffers(rt)}function fe(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let K={[hr]:i.FUNC_ADD,[Vm]:i.FUNC_SUBTRACT,[Wm]:i.FUNC_REVERSE_SUBTRACT};K[Xm]=i.MIN,K[qm]=i.MAX;let ut={[Ym]:i.ZERO,[Zm]:i.ONE,[Jm]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[Qm]:i.DST_COLOR,[Km]:i.DST_ALPHA,[$m]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[t0]:i.ONE_MINUS_DST_COLOR,[jm]:i.ONE_MINUS_DST_ALPHA,[n0]:i.CONSTANT_COLOR,[i0]:i.ONE_MINUS_CONSTANT_COLOR,[s0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,j,rt,ht,Mt,St,Zt,ot,ne,Bt){if(N===is){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),N!==Gm){if(N!==x||Bt!==M){if((y!==hr||R!==hr)&&(i.blendEquation(i.FUNC_ADD),y=hr,R=hr),Bt)switch(N){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.ONE,i.ONE);break;case Mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mf:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}b=null,S=null,w=null,g=null,v.set(0,0,0),E=0,x=N,M=Bt}return}Mt=Mt||j,St=St||rt,Zt=Zt||ht,(j!==y||Mt!==R)&&(i.blendEquationSeparate(K[j],K[Mt]),y=j,R=Mt),(rt!==b||ht!==S||St!==w||Zt!==g)&&(i.blendFuncSeparate(ut[rt],ut[ht],ut[St],ut[Zt]),b=rt,S=ht,w=St,g=Zt),(ot.equals(v)===!1||ne!==E)&&(i.blendColor(ot.r,ot.g,ot.b,ne),v.copy(ot),E=ne),x=N,M=!1}function Pt(N,j){N.side===ke?Ft(i.CULL_FACE):gt(i.CULL_FACE);let rt=N.side===Sn;j&&(rt=!rt),yt(rt),N.blending===lo&&N.transparent===!1?ct(is):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;a.setTest(ht),ht&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ee(N){N!==km?(gt(i.CULL_FACE),N!==D&&(N===yf?i.cullFace(i.BACK):N===zm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=N}function zt(N){N!==L&&(P&&i.lineWidth(N),L=N)}function ae(N,j,rt){N?(gt(i.POLYGON_OFFSET_FILL),(F!==j||H!==rt)&&(F=j,H=rt,o.getReversed()&&(j=-j,rt=-rt),i.polygonOffset(j,rt))):Ft(i.POLYGON_OFFSET_FILL)}function de(N){N?gt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function ye(N){N===void 0&&(N=i.TEXTURE0+V-1),q!==N&&(i.activeTexture(N),q=N)}function k(N,j,rt){rt===void 0&&(q===null?rt=i.TEXTURE0+V-1:rt=q);let ht=it[rt];ht===void 0&&(ht={type:void 0,texture:void 0},it[rt]=ht),(ht.type!==N||ht.texture!==j)&&(q!==rt&&(i.activeTexture(rt),q=rt),i.bindTexture(N,j||Ut[N]),ht.type=N,ht.texture=j)}function nn(){let N=it[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function dt(){try{i.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function qe(){try{i.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function st(){try{i.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function et(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function pt(N,j){h[N]!==j&&(i.pixelStorei(N,j),h[N]=j)}function xt(N){J.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function tt(N,j){let rt=c.get(j);rt===void 0&&(rt=new WeakMap,c.set(j,rt));let ht=rt.get(N);ht===void 0&&(ht=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,ht,ht),rt.set(N,ht))}function mt(N,j,rt){let Mt=c.get(j).get(N);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,it={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,b=null,S=null,R=null,w=null,g=null,v=new Et(0,0,0),E=0,M=!1,C=null,D=null,L=null,F=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:xe,getBoundFramebuffer:Gt,drawBuffers:Qt,useProgram:fe,setBlending:ct,setMaterial:Pt,setFlipSided:yt,setCullFace:ee,setLineWidth:zt,setPolygonOffset:ae,setScissorTest:de,activeTexture:ye,bindTexture:k,unbindTexture:nn,compressedTexImage2D:le,compressedTexImage3D:Ie,texImage2D:W,texImage3D:st,pixelStorei:pt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:mt,texStorage2D:I,texStorage3D:T,texSubImage2D:dt,texSubImage3D:qe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:$t,scissor:xt,viewport:Q,reset:Lt}}function $2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return m?new OffscreenCanvas(I,T):ma("canvas")}function y(I,T,W){let st=1,et=$t(I);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(st*et.width),xt=Math.floor(st*et.height);f===void 0&&(f=x(pt,xt));let Q=T?x(pt,xt):f;return Q.width=pt,Q.height=xt,Q.getContext("2d").drawImage(I,0,0,pt,xt),Wt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+pt+"x"+xt+")."),Q}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function b(I){return I.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,T,W,st,et,pt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt;st&&(xt=t.get("EXT_texture_norm16"),xt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),W===i.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),T===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),W===i.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),W===i.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let tt=pt?pa:me.getTransfer(et);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=tt===Ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),W===i.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(I,T){let W;return I?T===null||T===Ti||T===fr?W=i.DEPTH24_STENCIL8:T===Un?W=i.DEPTH32F_STENCIL8:T===co&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===fr?W=i.DEPTH_COMPONENT24:T===Un?W=i.DEPTH_COMPONENT32F:T===co&&(W=i.DEPTH_COMPONENT16),W}function v(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ve&&I.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function E(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),_.register(I,T,T)}function M(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function C(I){L(I.target)}function D(I){F(I.target)}function L(I){I.removeEventListener("dispose",C),M(I),V(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function F(I){I.removeEventListener("dispose",D),M(I),z(I)}function H(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}p.clear(),h.clear()}function V(I){let T=n.get(I);if(T.__webglInit===void 0)return;let W=I.source,st=d.get(W);if(st){let et=st[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(I),Object.keys(st).length===0&&d.delete(W)}n.remove(I)}function P(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let W=I.source,st=d.get(W);delete st[T.__cacheKey],o.memory.textures--}function z(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&L(W),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let pt=0;pt<T.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(T.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)i.deleteFramebuffer(T.__webglFramebuffer[et]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=I.textures;for(let et=0,pt=st.length;et<pt;et++){let xt=n.get(st[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(I)}let O=0;function q(){O=0}function it(){return O}function lt(I){O=I}function Tt(){let I=O;return I>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function at(I,T){let W=n.get(I);if(I.isVideoTexture&&qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let st=I.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,I,T);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function At(I,T){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,T);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Ut(I,T){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ct(W,I,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function gt(I,T){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Pt(W,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let Ft={[Wr]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},xe={[Ve]:i.NEAREST,[zc]:i.NEAREST_MIPMAP_NEAREST,[Nf]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[c0]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Gt={[d0]:i.NEVER,[Vf]:i.ALWAYS,[p0]:i.LESS,[Hf]:i.LEQUAL,[m0]:i.EQUAL,[Gf]:i.GEQUAL,[g0]:i.GREATER,[x0]:i.NOTEQUAL};function Qt(I,T){let W=T.magFilter,st=T.minFilter;if(T.type===Un&&T.format!==Bi&&T.format!==Vi&&t.has("OES_texture_float_linear")===!1&&((W!==Ve||st!==Ve&&st!==zc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ve,st=st!==Ve&&st!==on&&T.mipmaps.length>0?zc:Ve),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xe[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xe[st]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ve||T.minFilter!==Nf&&T.minFilter!==Gi||T.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),E(T));let st=T.source,et=d.get(st);et===void 0&&(et={},d.set(st,et));let pt=J(T);if(pt!==I.__cacheKey){et[pt]===void 0&&(et[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[pt].usedTimes++;let xt=et[I.__cacheKey];xt!==void 0&&(et[I.__cacheKey].usedTimes--,xt.usedTimes===0&&P(T)),I.__cacheKey=pt,I.__webglTexture=et[pt].texture}return W}function K(I,T,W){return Math.floor(Math.floor(I/W)/T)}function ut(I,T,W,st){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,st,T.data);else{pt.sort((Lt,N)=>Lt.start-N.start);let xt=0;for(let Lt=1;Lt<pt.length;Lt++){let N=pt[xt],j=pt[Lt],rt=N.start+N.count,ht=K(j.start,T.width,4),Mt=K(N.start,T.width,4);j.start<=rt+1&&ht===Mt&&K(j.start+j.count-1,T.width,4)===ht?N.count=Math.max(N.count,j.start+j.count-N.start):(++xt,pt[xt]=j)}pt.length=xt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,N=pt.length;Lt<N;Lt++){let j=pt[Lt],rt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),Mt=rt%T.width,St=Math.floor(rt/T.width),Zt=ht,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Zt,ot,W,st,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function ct(I,T,W){let st=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=i.TEXTURE_3D);let et=fe(I,T),pt=T.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+W);let xt=n.get(pt);if(pt.version!==xt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=me.getPrimaries(me.workingColorSpace),ne=T.colorSpace===rs?null:me.getPrimaries(T.colorSpace),Bt=T.colorSpace===rs||ot===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=y(T.image,!1,s.maxTextureSize);tt=Xt(T,tt);let mt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),N=w(T.internalFormat,mt,Lt,T.normalized,T.colorSpace,T.isVideoTexture);Qt(st,T);let j,rt=T.mipmaps,ht=T.isVideoTexture!==!0,Mt=xt.__version===void 0||et===!0,St=pt.dataReady,Zt=v(T,tt);if(T.isDepthTexture)N=g(T.format===Vi,T.type),Mt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Lt,null));else if(T.isDataTexture)if(rt.length>0){ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,rt[0].width,rt[0].height);for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,Lt,j.data):e.texImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,mt,Lt,j.data);T.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,tt.width,tt.height),St&&ut(T,tt,mt,Lt)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,mt,Lt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,rt[0].width,rt[0].height,tt.depth);for(let ot=0,ne=rt.length;ot<ne;ot++)if(j=rt[ot],T.format!==hi)if(mt!==null)if(ht){if(St)if(T.layerUpdates.size>0){let Bt=$f(j.width,j.height,T.format,T.type);for(let wt of T.layerUpdates){let ie=j.data.subarray(wt*Bt/j.data.BYTES_PER_ELEMENT,(wt+1)*Bt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,wt,j.width,j.height,1,mt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,tt.depth,mt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,j.width,j.height,tt.depth,0,j.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,tt.depth,mt,Lt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,j.width,j.height,tt.depth,0,mt,Lt,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,rt[0].width,rt[0].height);for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],T.format!==hi?mt!==null?ht?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,j.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,mt,Lt,j.data):e.texImage2D(i.TEXTURE_2D,ot,N,j.width,j.height,0,mt,Lt,j.data)}else if(T.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,tt.width,tt.height,tt.depth),St)if(T.layerUpdates.size>0){let ot=$f(tt.width,tt.height,T.format,T.type);for(let ne of T.layerUpdates){let Bt=tt.data.subarray(ne*ot/tt.data.BYTES_PER_ELEMENT,(ne+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,tt.width,tt.height,1,mt,Lt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(T.isData3DTexture)ht?(Mt&&e.texStorage3D(i.TEXTURE_3D,Zt,N,tt.width,tt.height,tt.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(T.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(i.TEXTURE_2D,Zt,N,tt.width,tt.height);else{let ot=tt.width,ne=tt.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,N,ot,ne,0,mt,Lt,null),ot>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ot){ot.appendChild(tt),h.add(T),ot.onpaint=ie=>{let sn=ie.changedElements;for(let mi of h)sn.includes(mi.image)&&(mi.needsUpdate=!0)},ot.requestPaint();return}let ne;try{ne=ot.getElementImageDefaultSize(tt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ot.requestPaint();return}let Bt=Math.ceil(ne.width),wt=Math.ceil(ne.height);if(Bt===0||wt===0)return;(Mt||I.__width!==Bt||I.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Bt,I.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Bt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Mt){let ot=$t(rt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,N,ot.width,ot.height)}for(let ot=0,ne=rt.length;ot<ne;ot++)j=rt[ot],ht?St&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,mt,Lt,j):e.texImage2D(i.TEXTURE_2D,ot,N,mt,Lt,j);T.generateMipmaps=!1}else if(ht){if(Mt){let ot=$t(tt);e.texStorage2D(i.TEXTURE_2D,Zt,N,ot.width,ot.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Lt,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Lt,tt);b(T)&&T.mipmapsAutoUpdate===!0&&S(st),xt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Pt(I,T,W){if(T.image.length!==6)return;let st=fe(I,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let pt=n.get(et);if(et.version!==pt.__version||st===!0){e.activeTexture(i.TEXTURE0+W);let xt=me.getPrimaries(me.workingColorSpace),Q=T.colorSpace===rs?null:me.getPrimaries(T.colorSpace),tt=T.colorSpace===rs||xt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!mt&&!Lt?N[wt]=y(T.image[wt],!0,s.maxCubemapSize):N[wt]=Lt?T.image[wt].image:T.image[wt],N[wt]=Xt(T,N[wt]);let j=N[0],rt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),Mt=w(T.internalFormat,rt,ht,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,Zt=pt.__version===void 0||st===!0,ot=et.dataReady,ne=v(T,j);Qt(i.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Mt=g(T.format===Vi,T.type),Zt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,j.width,j.height,0,rt,ht,null)}else if(mt){St&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,j.width,j.height);for(let wt=0;wt<6;wt++){Bt=N[wt].mipmaps;for(let ie=0;ie<Bt.length;ie++){let sn=Bt[ie];T.format!==hi?rt!==null?St?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,sn.width,sn.height,rt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,sn.width,sn.height,0,sn.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,0,0,sn.width,sn.height,rt,ht,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie,Mt,sn.width,sn.height,0,rt,ht,sn.data)}}}else{if(Bt=T.mipmaps,St&&Zt){Bt.length>0&&ne++;let wt=$t(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Lt){St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,rt,ht,N[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,N[wt].width,N[wt].height,0,rt,ht,N[wt].data);for(let ie=0;ie<Bt.length;ie++){let mi=Bt[ie].image[wt].image;St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,mi.width,mi.height,rt,ht,mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,mi.width,mi.height,0,rt,ht,mi.data)}}else{St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,rt,ht,N[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,rt,ht,N[wt]);for(let ie=0;ie<Bt.length;ie++){let sn=Bt[ie];St?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,0,0,rt,ht,sn.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie+1,Mt,rt,ht,sn.image[wt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pt.__version=et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function yt(I,T,W,st,et,pt){let xt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=w(W.internalFormat,xt,Q,W.normalized,W.colorSpace),mt=n.get(T),Lt=n.get(W);if(Lt.__renderTarget=T,!mt.__hasExternalTextures){let N=Math.max(1,T.width>>pt),j=Math.max(1,T.height>>pt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,pt,tt,N,j,T.depth,0,xt,Q,null):e.texImage2D(et,pt,tt,N,j,0,xt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Lt.__webglTexture,0,Ie(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Lt.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(I,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let st=T.depthTexture,et=st&&st.isDepthTexture?st.type:null,pt=g(T.stencilBuffer,et),xt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),pt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,I)}else{let st=T.textures;for(let et=0;et<st.length;et++){let pt=st[et],xt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),tt=w(pt.internalFormat,xt,Q,pt.normalized,pt.colorSpace);dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),tt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,T,W){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(T.depthTexture);et.__renderTarget=T;let pt=st?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),st?gt(T.depthTexture,0):at(T.depthTexture,0);let xt=et.__webglTexture,Q=Ie(T),tt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=T.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else if(T.depthTexture.format===Vi)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,tt,xt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,mt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(I){let T=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=st}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)zt(T.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],I,0):zt(T.__webglFramebuffer,I,0);else if(W){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[st],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,T,W){let st=n.get(I);T!==void 0&&yt(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ae(I)}function ye(I){let T=I.texture,W=n.get(I),st=n.get(T);I.addEventListener("dispose",D),E(I);let et=I.textures,pt=I.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=T.version,o.memory.textures++),pt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<T.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xt)for(let Q=0,tt=et.length;Q<tt;Q++){let mt=n.get(et[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&dt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let mt=r.convert(tt.format,tt.colorSpace),Lt=r.convert(tt.type),N=w(tt.internalFormat,mt,Lt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),j=Ie(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)yt(W.__webglFramebuffer[Q][tt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else yt(W.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,tt=et.length;Q<tt;Q++){let mt=et[Q],Lt=n.get(mt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Lt.__webglTexture),Qt(N,mt),yt(W.__webglFramebuffer,I,mt,i.COLOR_ATTACHMENT0+Q,N,0),b(mt)&&S(N)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),Qt(Q,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)yt(W.__webglFramebuffer[tt],I,T,i.COLOR_ATTACHMENT0,Q,tt);else yt(W.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Q,0);b(T)?S(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ae(I)}function k(I){let T=I.textures;for(let W=0,st=T.length;W<st;W++){let et=T[W];if(b(et)&&et.mipmapsAutoUpdate===!0){let pt=R(I),xt=n.get(et).__webglTexture;e.bindTexture(pt,xt),S(pt),e.unbindTexture()}}}let nn=[];function le(I){if(I.samples>0){if(dt(I)===!1){let T=I.textures,W=I.width,st=I.height,et=i.COLOR_BUFFER_BIT,pt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(I),Q=T.length>1;if(Q)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Lt=n.get(T[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,W,st,0,0,W,st,et,i.NEAREST),l===!0&&(nn.length=0,nn.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Lt=n.get(T[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qe(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Xt(I,T){let W=I.colorSpace,st=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==da&&W!==rs&&(me.getTransfer(W)===Ae?(st!==hi||et!==Jn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),T}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=q,this.getTextureUnits=it,this.setTextureUnits=lt,this.setTexture2D=at,this.setTexture2DArray=At,this.setTexture3D=Ut,this.setTextureCube=gt,this.rebindTextures=de,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=dt,this.dispose=H}function K2(i,t){function e(n,s=rs){let r,o=me.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===zf)return i.RGB;if(n===hi)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===Xa||n===qa)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===jc||n===Qc||n===tu||n===eu||n===Ya||n===nu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===jc)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tu)return r.COMPRESSED_R11_EAC;if(n===eu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu||n===gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===iu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===su)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ru)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===du)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===_u||n===vu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xu)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Mu||n===Za||n===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q2=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:j2,fragmentShader:Q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new hd,x={},y=e.getContextAttributes(),b=null,S=null,R=[],w=[],g=new nt,v=null,E=null,M=new Ln;M.viewport=new ve;let C=new Ln;C.viewport=new ve;let D=[M,C],L=new Bc,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=R[J];return at===void 0&&(at=new Zr,R[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=R[J];return at===void 0&&(at=new Zr,R[J]=at),at.getGripSpace()},this.getHand=function(J){let at=R[J];return at===void 0&&(at=new Zr,R[J]=at),at.getHandSpace()};function V(J){let at=w.indexOf(J.inputSource);if(at===-1)return;let At=R[at];At!==void 0&&(At.update(J.inputSource,J.frame,c||o),At.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let J=0;J<R.length;J++){let at=w[J];at!==null&&(w[J]=null,R[J].disconnect(at))}F=null,H=null,m.reset();for(let J in x)delete x[J];if(t.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Vi:Bi,Ut=y.stencil?fr:Ti);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new $e(f.textureWidth,f.textureHeight,{format:hi,type:Jn,depthTexture:new ns(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new $e(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(J){for(let at=0;at<J.removed.length;at++){let At=J.removed[at],Ut=w.indexOf(At);Ut>=0&&(w[Ut]=null,R[Ut].disconnect(At))}for(let at=0;at<J.added.length;at++){let At=J.added[at],Ut=w.indexOf(At);if(Ut===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=w.length){w.push(At),Ut=Ft;break}else if(w[Ft]===null){w[Ft]=At,Ut=Ft;break}if(Ut===-1)break}let gt=R[Ut];gt&&gt.connect(At)}}function O(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,At=J.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(At=m.depthFar)),L.near=C.near=M.near=at,L.far=C.far=M.far=At,(F!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=J.layers.mask|6,M.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ut=J.parent,gt=L.cameras;O(L,Ut);for(let Ft=0;Ft<gt.length;Ft++)O(gt[Ft],Ut);L.projectionMatrix.copy(M.projectionMatrix),L.projectionMatrixInverse.copy(M.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),q(J,L,Ut)};function q(J,at,At){At===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(At.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let it=null;function lt(J,at){if(u=at.getViewerPose(c||o),p=at,u!==null){let At=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ut=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let Gt=0;Gt<At.length;Gt++){let Qt=At[Gt],fe=null;if(d!==null)fe=d.getViewport(Qt);else{let ut=h.getViewSubImage(f,Qt);fe=ut.viewport,Gt===0&&(t.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(S))}let K=D[Gt];K===void 0&&(K=new Ln,K.layers.enable(Gt),K.viewport=new ve,D[Gt]=K),K.matrix.fromArray(Qt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Qt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(K)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Gt=h.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<At.length;Gt++){let Qt=At[Gt].camera;if(Qt){let fe=x[Qt];fe||(fe=new Ea,x[Qt]=fe);let K=h.getCameraImage(Qt);fe.sourceTexture=K}}}}for(let At=0;At<R.length;At++){let Ut=w[At],gt=R[At];Ut!==null&&gt!==void 0&&gt.update(Ut,at,c||o)}it&&it(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Tt=new Q0;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},tb=new Kt,cg=new jt;cg.set(-1,0,0,0,1,0,0,0,1);function eb(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Yf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,b,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Sn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Sn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,S=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,t,e,n){let s={},r={};function o(y,b){let S=b.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,b){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let b=i.createBuffer(),S=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],S=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,g=S.length;w<g;w++){let v=S[w];if(Array.isArray(v))for(let E=0,M=v.length;E<M;E++)u(v[E],w,E,R);else u(v,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,b,S,R){if(f(y,b,S,R)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let v=0;for(let E=0;E<g.length;E++){let M=g[E],C=_(M,!0);h(M,y.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function h(y,b,S){typeof y=="number"||typeof y=="boolean"?b[S]=y:y.isMatrix3?(b[S]=y.elements[0],b[S+1]=y.elements[1],b[S+2]=y.elements[2],b[S+3]=0,b[S+4]=y.elements[3],b[S+5]=y.elements[4],b[S+6]=y.elements[5],b[S+7]=0,b[S+8]=y.elements[6],b[S+9]=y.elements[7],b[S+10]=y.elements[8],b[S+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-S),S):y.toArray(b,S)}function f(y,b,S,R){let w=y.value,g=b+"_"+S;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let v=R[g],E=!1;for(let M=0;M<w.length;M++)d(w[M],v,M)===!0&&(E=!0);return E}return d(w,R,g)}function d(y,b,S){if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let R=b[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let b=y.uniforms,S=0,R=16;for(let g=0,v=b.length;g<v;g++){let E=Array.isArray(b[g])?b[g]:[b[g]];for(let M=0,C=E.length;M<C;M++){let D=E[M],L=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(b[g])||Array.isArray(D.value),H=S;for(let P=0,z=L.length;P<z;P++){let O=L[P],q=_(O,F),it=S%R,lt=it%q.boundary,Tt=it+lt;S+=lt,Tt!==0&&R-Tt<q.storage&&(S+=R-Tt),P===0&&(H=S),S+=q.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((S-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=S%R;return w>0&&(S+=R-w),y.__size=S,y.__cache={},this}function _(y,b){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function sb(){return Wi===null&&(Wi=new wi(ib,16,16,Ns,hn),Wi.name="DFG_LUT",Wi.minFilter=on,Wi.magFilter=on,Wi.wrapS=Fi,Wi.wrapT=Fi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Iu=class{constructor(t={}){let{canvas:e=_0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Jn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([qc,Xc,Wc]),x=new Set([Jn,Ti,co,fr,Gc,Vc]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1,D=null,L=null,F=null,H=null;this._outputColorSpace=bn;let V=0,P=0,z=null,O=-1,q=null,it=new ve,lt=new ve,Tt=null,J=new Et(0),at=0,At=e.width,Ut=e.height,gt=1,Ft=null,xe=null,Gt=new ve(0,0,At,Ut),Qt=new ve(0,0,At,Ut),fe=!1,K=new Es,ut=new xc,ct=!1,Pt=!1,yt=new Kt,ee=new U,zt=new ve,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ye(){return z===null?gt:1}let k=n;function nn(A,B){return e.getContext(A,B)}let le,Ie,dt,qe,Xt,$t,I,T,W,st,et,pt,xt,Q,tt,mt,Lt,N,j,rt,ht,Mt,St;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),k===null){let B="webgl2";if(k=nn(B,A),k===null)throw nn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(A){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+A.message),A}function Zt(){le=new mM(k),le.init(),ht=new K2(k,le),Ie=new sM(k,le,t,ht),dt=new J2(k,le),Ie.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),qe=new _M(k),Xt=new U2,$t=new $2(k,le,dt,Xt,Ie,ht,qe),I=new pM(M),T=new x_(k),Mt=new nM(k,T),W=new gM(k,T,qe,Mt),st=new yM(k,W,T,Mt,qe),N=new vM(k,Ie,$t),tt=new rM(Xt),et=new N2(M,I,le,Ie,Mt,tt),pt=new eb(M,Xt),xt=new O2,Q=new V2(le),Lt=new eM(M,I,dt,st,p,l),mt=new Z2(M,st,Ie),St=new nb(k,qe,Ie,dt),j=new iM(k,le,qe),rt=new xM(k,le,qe),qe.programs=et.programs,M.capabilities=Ie,M.extensions=le,M.properties=Xt,M.renderLists=xt,M.shadowMap=mt,M.state=dt,M.info=qe}_!==Jn&&(E=new bM(_,e.width,e.height,a,s,r));let ot=new fd(M,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A===void 0||A===gt||(gt=A,this.setSize(At,Ut,!1))},this.getSize=function(A){return A.set(At,Ut)},this.setSize=function(A,B,Z=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Ut=B,e.width=Math.floor(A*gt),e.height=Math.floor(B*gt),Z===!0&&(e.style.width=A+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(At*gt,Ut*gt).floor()},this.setDrawingBufferSize=function(A,B,Z){At=A,Ut=B,gt=Z,e.width=Math.floor(A*Z),e.height=Math.floor(B*Z),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(_===Jn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(Gt)},this.setViewport=function(A,B,Z,X){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,B,Z,X),dt.viewport(it.copy(Gt).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(Qt)},this.setScissor=function(A,B,Z,X){A.isVector4?Qt.set(A.x,A.y,A.z,A.w):Qt.set(A,B,Z,X),dt.scissor(lt.copy(Qt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){dt.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){xe=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Z=!0){let X=0;if(A){let Y=!1;if(z!==null){let _t=z.texture.format;Y=m.has(_t)}if(Y){let _t=z.texture.type,Dt=x.has(_t),vt=Lt.getClearColor(),Rt=Lt.getClearAlpha(),Vt=vt.r,Jt=vt.g,pe=vt.b;Dt?(y[0]=Vt,y[1]=Jt,y[2]=pe,y[3]=Rt,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=Vt,b[1]=Jt,b[2]=pe,b[3]=Rt,k.clearBufferiv(k.COLOR,0,b))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),E!==null&&E.dispose(),Lt.dispose(),xt.dispose(),Q.dispose(),$t.dispose(),Xt.dispose(),I.dispose(),st.dispose(),W.dispose(),Mt.dispose(),St.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",zp),ot.removeEventListener("sessionend",Hp),qs.stop()};function ne(A){A.preventDefault(),ga("WebGLRenderer: Context Lost."),C=!0}function Bt(){ga("WebGLRenderer: Context Restored."),C=!1;let A=qe.autoReset,B=mt.enabled,Z=mt.autoUpdate,X=mt.needsUpdate,Y=mt.type;Zt(),qe.autoReset=A,mt.enabled=B,mt.autoUpdate=Z,mt.needsUpdate=X,mt.type=Y}function wt(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ie(A){let B=A.target;B.removeEventListener("dispose",ie),sn(B)}function sn(A){mi(A),Xt.remove(A)}function mi(A){let B=Xt.get(A).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Z,X,Y,_t){B===null&&(B=ae);let Dt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=$1(A,B,Z,X,Y);dt.setMaterial(X,Dt);let Rt=Z.index,Vt=1;if(X.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;Vt=2}let Jt=Z.drawRange,pe=Z.attributes.position,Ot=Jt.start*Vt,ce=(Jt.start+Jt.count)*Vt;_t!==null&&(Ot=Math.max(Ot,_t.start*Vt),ce=Math.min(ce,(_t.start+_t.count)*Vt)),Rt!==null?(Ot=Math.max(Ot,0),ce=Math.min(ce,Rt.count)):pe!=null&&(Ot=Math.max(Ot,0),ce=Math.min(ce,pe.count));let Ye=ce-Ot;if(Ye<0||Ye===1/0)return;Mt.setup(Y,X,vt,Z,Rt);let Le,Pe=j;if(Rt!==null&&(Le=T.get(Rt),Pe=rt,Pe.setIndex(Le)),Y.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*ye()),Pe.setMode(k.LINES)):Pe.setMode(k.TRIANGLES);else if(Y.isLine){let Rn=X.linewidth;Rn===void 0&&(Rn=1),dt.setLineWidth(Rn*ye()),Y.isLineSegments?Pe.setMode(k.LINES):Y.isLineLoop?Pe.setMode(k.LINE_LOOP):Pe.setMode(k.LINE_STRIP)}else Y.isPoints?Pe.setMode(k.POINTS):Y.isSprite&&Pe.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,Nt=Y._multiDrawCounts,Hn=Y._multiDrawCount,we=Rt?T.get(Rt).bytesPerElement:1,Ys=Xt.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Hn;Cn++)Ys.setValue(k,"_gl_DrawID",Cn),Pe.render(Rn[Cn]/we,Nt[Cn])}else if(Y.isInstancedMesh)Pe.renderInstances(Ot,Ye,Y.count);else if(Z.isInstancedBufferGeometry){let Rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,Rn);Pe.renderInstances(Ot,Ye,Nt)}else Pe.render(Ot,Ye)};function kp(A,B,Z,X){D!==null&&A.isNodeMaterial&&D.setObject(X,A),ct===!0&&tt.setState(A,Z,!1),A.transparent===!0&&A.side===ke&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,Ko(A,B,X),A.side=Ls,A.needsUpdate=!0,Ko(A,B,X),A.side=ke):Ko(A,B,X)}this.compile=function(A,B,Z=null){Z===null&&(Z=A),D!==null&&D.renderStart(A,B,Z),w=Q.get(Z),w.init(B),v.push(w),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Pt=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,Pt),ct===!0&&tt.setGlobalState(this.clippingPlanes,B),D!==null&&mt.render(w.state.shadowsArray,Z,B);let X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let vt=_t[Dt];kp(vt,Z,B,Y),X.add(vt)}else kp(_t,Z,B,Y),X.add(_t)}),w=v.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(A,B,Z=null){let X=this.compile(A,B,Z);return new Promise(Y=>{function _t(){if(X.forEach(function(Dt){let Rt=Xt.get(Dt).currentProgram;(Rt===void 0||Rt.isReady())&&X.delete(Dt)}),X.size===0){Y(A);return}setTimeout(_t,10)}le.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ch=null;function Z1(A){Ch&&Ch(A)}function zp(){qs.stop()}function Hp(){qs.start()}let qs=new Q0;qs.setAnimationLoop(Z1),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(A){Ch=A,ot.setAnimationLoop(A),A===null?qs.stop():qs.start()},ot.addEventListener("sessionstart",zp),ot.addEventListener("sessionend",Hp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(A,B);let Z=ot.enabled===!0&&ot.isPresenting===!0,X=E!==null&&(z===null||Z)&&E.begin(M,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(B),B=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,B,z),w=Q.get(A,v.length),w.init(B),w.state.textureUnits=$t.getTextureUnits(),v.push(w),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ut.setFromArrayCamera(B):K.setFromProjectionMatrix(yt,ai,B.reversedDepth),Pt=this.localClippingEnabled,ct=tt.init(this.clippingPlanes,Pt),R=xt.get(A,g.length),R.init(),g.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Dt=M.xr.getDepthSensingMesh();Dt!==null&&Ih(Dt,B,-1/0,M.sortObjects)}Ih(A,B,0,M.sortObjects),R.finish(),D!==null&&D.updateLights(w.state.lightsArray),M.sortObjects===!0&&R.sort(Ft,xe),de=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,de&&Lt.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&tt.beginShadows();let Y=w.state.shadowsArray;if(mt.render(Y,A,B),ct===!0&&tt.endShadows(),(X&&E.hasRenderPass())===!1){let Dt=R.opaque,vt=R.transmissive;if(w.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(vt.length>0)for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){let pe=Rt[Vt];Vp(Dt,vt,A,pe)}de&&Lt.render(A);for(let Vt=0,Jt=Rt.length;Vt<Jt;Vt++){let pe=Rt[Vt];Gp(R,A,pe,pe.viewport)}}else vt.length>0&&Vp(Dt,vt,A,B),de&&Lt.render(A),Gp(R,A,B)}z!==null&&P===0&&($t.updateMultisampleRenderTarget(z),$t.updateRenderTargetMipmap(z)),X&&E.end(M),A.isScene===!0&&A.onAfterRender(M,A,B),Mt.resetDefaultState(),O=-1,q=null,v.pop(),v.length>0?(w=v[v.length-1],$t.setTextureUnits(w.state.textureUnits),ct===!0&&tt.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,D!==null&&D.renderEnd()};function Ih(A,B,Z,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Dt=B.isArrayCamera?ut:K;if(!A.frustumCulled||A.intersectsFrustum(Dt)){X&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);let vt=st.update(A),Rt=A.material;Rt.visible&&R.push(A,vt,Rt,Z,zt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=B.isArrayCamera?ut:K;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let vt=st.update(A),Rt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),zt.copy(vt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(Rt)){let Vt=vt.groups;for(let Jt=0,pe=Vt.length;Jt<pe;Jt++){let Ot=Vt[Jt],ce=Rt[Ot.materialIndex];ce&&ce.visible&&R.push(A,vt,ce,Z,zt.z,Ot,B)}}else Rt.visible&&R.push(A,vt,Rt,Z,zt.z,null,B)}}}let _t=A.children;for(let Dt=0,vt=_t.length;Dt<vt;Dt++)Ih(_t[Dt],B,Z,X)}function Gp(A,B,Z,X){let{opaque:Y,transmissive:_t,transparent:Dt}=A;w.setupLightsView(Z),ct===!0&&tt.setGlobalState(M.clippingPlanes,Z),X&&dt.viewport(it.copy(X)),Y.length>0&&bl(Y,B,Z),_t.length>0&&bl(_t,B,Z),Dt.length>0&&bl(Dt,B,Z),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Vp(A,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Ot=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new $e(1,1,{generateMipmaps:!0,type:Ot?hn:Jn,minFilter:Gi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let _t=w.state.transmissionRenderTarget[X.id],Dt=X.viewport||it;_t.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);let vt=M.getRenderTarget(),Rt=M.getActiveCubeFace(),Vt=M.getActiveMipmapLevel();M.setRenderTarget(_t),M.getClearColor(J),at=M.getClearAlpha(),at<1&&M.setClearColor(16777215,.5),M.clear(),de&&Lt.render(Z);let Jt=M.toneMapping;M.toneMapping=ui;let pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),ct===!0&&tt.setGlobalState(M.clippingPlanes,X),bl(A,Z,X),$t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ce=0,Ye=B.length;ce<Ye;ce++){let Le=B[ce],{object:Pe,geometry:Rn,material:Nt,group:Hn}=Le;if(Nt.side===ke&&Pe.layers.test(X.layers)){let we=Nt.side;Nt.side=Sn,Nt.needsUpdate=!0,Wp(Pe,Z,X,Rn,Nt,Hn),Nt.side=we,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&($t.updateMultisampleRenderTarget(_t),$t.updateRenderTargetMipmap(_t))}M.setRenderTarget(vt,Rt,Vt),M.setClearColor(J,at),pe!==void 0&&(X.viewport=pe),M.toneMapping=Jt}function bl(A,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,_t=A.length;Y<_t;Y++){let Dt=A[Y],{object:vt,geometry:Rt,group:Vt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&X!==null&&(Jt=X),vt.layers.test(Z.layers)&&Wp(vt,B,Z,Rt,Jt,Vt)}}function Wp(A,B,Z,X,Y,_t){D!==null&&Y.isNodeMaterial&&D.setObject(A,Y),A.onBeforeRender(M,B,Z,X,Y,_t),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(M,B,Z,X,A,_t),Y.transparent===!0&&Y.side===ke&&Y.forceSinglePass===!1?(Y.side=Sn,Y.needsUpdate=!0,M.renderBufferDirect(Z,B,X,Y,A,_t),Y.side=Ls,Y.needsUpdate=!0,M.renderBufferDirect(Z,B,X,Y,A,_t),Y.side=ke):M.renderBufferDirect(Z,B,X,Y,A,_t),A.onAfterRender(M,B,Z,X,Y,_t)}function Xp(A){let B=0;for(let Z of A)Z.texture!==null&&B++;return B}function Ko(A,B,Z){B.isScene!==!0&&(B=ae);let X=Xt.get(A),Y=w.state.lights,_t=w.state.shadowsArray,Dt=Y.state.version,vt=et.getParameters(A,Y.state,_t,B,Z,w.state.lightProbeGridArray),Rt=et.getProgramCacheKey(vt),Vt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=I.get(A.envMap||X.environment,Jt),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",ie),Vt=new Map,X.programs=Vt,X.programVariants=new Map);let pe=Vt.get(Rt);if(pe!==void 0){if(X.currentProgram===pe&&X.lightsStateVersion===Dt)return Yp(A,vt),pe}else vt.uniforms=et.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,Z,vt),A.onBeforeCompile(vt,M),pe=et.acquireProgram(vt,Rt),Vt.set(Rt,pe),X.uniforms=vt.uniforms;let Ot=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),Yp(A,vt),X.needsLights=j1(A),X.lightsStateVersion=Dt,X.needsLights&&(Ot.ambientLightColor.value=Y.state.ambient,Ot.sunLights.value=Y.state.sun,Ot.sunLightShadows.value=Y.state.sunShadow,Ot.directionalLights.value=Y.state.directional,Ot.directionalLightShadows.value=Y.state.directionalShadow,Ot.spotLights.value=Y.state.spot,Ot.spotLightShadows.value=Y.state.spotShadow,Ot.rectAreaLights.value=Y.state.rectArea,Ot.ltc_1.value=Y.state.rectAreaLTC1,Ot.ltc_2.value=Y.state.rectAreaLTC2,Ot.pointLights.value=Y.state.point,Ot.pointLightShadows.value=Y.state.pointShadow,Ot.hemisphereLights.value=Y.state.hemi,Ot.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ot.sunShadowCascade.value=Y.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Y.state.spotLightMatrix,Ot.spotLightMap.value=Y.state.spotLightMap,Ot.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Xp(w.state.lightProbeGridArray),X.currentProgram=pe,X.uniformsList=null,pe}function J1(A,B,Z,X,Y){let _t=Xt.get(A),Dt=_t.currentProgram.id+","+X+","+Y,vt=_t.programVariants.get(Dt);return vt===void 0?(vt=Ko(A,B,Z),_t.programVariants.set(Dt,vt)):(_t.currentProgram=vt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=Y),vt}function qp(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Yp(A,B){let Z=Xt.get(A);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function $1(A,B,Z,X,Y){B.isScene!==!0&&(B=ae),$t.resetTextureUnits();let _t=B.fog,Dt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,vt=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:me.workingColorSpace,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Vt=I.get(X.envMap||Dt,Rt),Jt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pe=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Ye=!!Z.morphAttributes.color,Le=ui;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Le=M.toneMapping);let Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Rn=Pe!==void 0?Pe.length:0,Nt=Xt.get(X),Hn=w.state.lights;if(ct===!0&&(Pt===!0||A!==q)){let Oe=A===q&&X.id===O;tt.setState(X,A,Oe)}let we=!1,Ys=!1;X.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Hn.state.version||Y.isBatchedMesh&&Nt.batching===!1||!Y.isBatchedMesh&&Nt.batching===!0||Y.isBatchedMesh&&Nt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Nt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Nt.instancing===!1||!Y.isInstancedMesh&&Nt.instancing===!0||Y.isSkinnedMesh&&Nt.skinning===!1||!Y.isSkinnedMesh&&Nt.skinning===!0||Y.isInstancedMesh&&Nt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Nt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Nt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Nt.instancingMorph===!1&&Y.morphTexture!==null||Nt.envMap!==Vt||X.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==pe||Nt.morphTargets!==Ot||Nt.morphNormals!==ce||Nt.morphColors!==Ye||Nt.morphTargetsCount!==Rn||Nt.numLightProbeGrids!==Xp(w.state.lightProbeGridArray)?we=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Le)&&(Ys=!0):(we=!0,Nt.__version=X.version);let Cn=Nt.currentProgram;(we===!0||Ys===!0)&&(Cn=Ys===!0?J1(X,B,Y,vt,Le):Ko(X,B,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Cn,Nt));let Sl=!1,vs=!1,Zs=!1,_e=Cn.getUniforms(),_n=Nt.uniforms;if(dt.useProgram(Cn.program)&&(Sl=!0,vs=!0,Zs=!0),X.id!==O&&(O=X.id,vs=!0),Sl||q!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",A.projectionMatrix),_e.setValue(k,"viewMatrix",A.matrixWorldInverse);let un=_e.map.cameraPosition;un!==void 0&&un.setValue(k,ee.setFromMatrixPosition(A.matrixWorld)),Ie.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&_e.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,vs=!0,Zs=!0)}if(Nt.needsLights&&(Hn.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",Hn.state.sunShadowMap,$t),Hn.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",Hn.state.directionalShadowMap,$t),Hn.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",Hn.state.spotShadowMap,$t),Hn.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",Hn.state.pointShadowMap,$t)),Y.isSkinnedMesh){_e.setOptional(k,Y,"bindMatrix"),_e.setOptional(k,Y,"bindMatrixInverse");let Oe=Y.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(k,"boneTexture",Oe.boneTexture,$t))}Y.isBatchedMesh&&(_e.setOptional(k,Y,"batchingTexture"),_e.setValue(k,"batchingTexture",Y._matricesTexture,$t),_e.setOptional(k,Y,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",Y._indirectTexture,$t),_e.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",Y._colorsTexture,$t));let gi=Z.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&N.update(Y,Z,Cn),(vs||Nt.receiveShadow!==Y.receiveShadow)&&(Nt.receiveShadow=Y.receiveShadow,_e.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(_n.envMapIntensity.value=B.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=sb()),vs){if(_e.setValue(k,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&K1(_n,Zs),_t&&X.fog===!0&&pt.refreshFogUniforms(_n,_t),pt.refreshMaterialUniforms(_n,X,gt,Ut,w.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Oe=S,un=0;for(let Di of w.state.lightProbeGridArray)Di.texture!==null&&(Oe.textures[un]=Di.texture,Oe.min[un]=Di.boundingBox.min,Oe.max[un]=Di.boundingBox.max,Oe.resolution[un]=Di.resolution,Oe.intensity[un]=Di.intensity,un++);for(let Di in Oe)Oe[Di].length=un;_n.probesSH.value=Oe.textures,_n.probesMin.value=Oe.min,_n.probesMax.value=Oe.max,_n.probesResolution.value=Oe.resolution,_n.probesIntensity.value=Oe.intensity}ho.upload(k,qp(Nt),_n,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ho.upload(k,qp(Nt),_n,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&_e.setValue(k,"center",Y.center),_e.setValue(k,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(k,"normalMatrix",Y.normalMatrix),_e.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Oe=X.uniformsGroups;for(let un=0,Di=Oe.length;un<Di;un++){let Jp=Oe[un];St.update(Jp,Cn),St.bind(Jp,Cn)}}return Cn}function K1(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function j1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,B,Z){let X=Xt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=B,Xt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Z=Xt.get(A);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Z=0){z=A,V=B,P=Z;let X=null,Y=!1,_t=!1;if(A){let vt=Xt.get(A);if(vt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(k.FRAMEBUFFER,vt.__webglFramebuffer),it.copy(A.viewport),lt.copy(A.scissor),Tt=A.scissorTest,dt.viewport(it),dt.scissor(lt),dt.setScissorTest(Tt),O=-1;return}else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(A);else if(vt.__hasExternalTextures)$t.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(vt.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(_t=!0);let Vt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?X=Vt[B][Z]:X=Vt[B],Y=!0):A.samples>0&&$t.useMultisampledRTT(A)===!1?X=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?X=Vt[Z]:X=Vt,it.copy(A.viewport),lt.copy(A.scissor),Tt=A.scissorTest}else it.copy(Gt).multiplyScalar(gt).round(),lt.copy(Qt).multiplyScalar(gt).round(),Tt=fe;if(Z!==0&&(X=L),dt.bindFramebuffer(k.FRAMEBUFFER,X)&&dt.drawBuffers(A,X),dt.viewport(it),dt.scissor(lt),dt.setScissorTest(Tt),Y){let vt=Xt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,Z)}else if(_t){let vt=B;for(let Rt=0;Rt<A.textures.length;Rt++){let Vt=Xt.get(A.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,Z,vt)}}else if(A!==null&&Z!==0){let vt=Xt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,Z)}O=-1};function Zp(A){let B=Xt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ie.textureFormatReadable(A.format),B.__typeReadable=Ie.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Z,X,Y,_t,Dt,vt=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let Jt=A.textures[vt],pe=Jt.format,Ot=Jt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let ce=Zp(Jt);if(ce.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&Z>=0&&Z<=A.height-Y&&k.readPixels(B,Z,X,Y,ht.convert(pe),ht.convert(Ot),_t)}finally{dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,B,Z,X,Y,_t,Dt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Rt=Rt[Dt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(B>=0&&B<=A.width-X&&Z>=0&&Z<=A.height-Y){let Vt=dt.getBoundFramebuffer(k.READ_FRAMEBUFFER);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let Jt=A.textures[vt],pe=Jt.format,Ot=Jt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let ce=Zp(Jt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ye),k.bufferData(k.PIXEL_PACK_BUFFER,_t.byteLength,k.STREAM_READ),k.readPixels(B,Z,X,Y,ht.convert(pe),ht.convert(Ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);let Le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await y0(k,Le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ye),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,_t),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ye),k.deleteSync(Le),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(A.image.width*X),_t=Math.floor(A.image.height*X),Dt=B!==null?B.x:0,vt=B!==null?B.y:0;$t.setTexture2D(A,0),dt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Dt,vt,Y,_t),dt.unbindTexture()},this.copyTextureToTexture=function(A,B,Z=null,X=null,Y=0,_t=0){let Dt,vt,Rt,Vt,Jt,pe,Ot,ce,Ye,Le=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(Z!==null)Dt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,Jt=Z.min.y,pe=Z.isBox3?Z.min.z:0;else{let _e=Math.pow(2,-Y);Dt=Math.floor(A.width*_e),vt=Math.floor(A.height*_e),A.isDataArrayTexture?Rt=Le.depth:A.isData3DTexture?Rt=Math.floor(Le.depth*_e):Rt=1,Vt=0,Jt=0,pe=0}X!==null?(Ot=X.x,ce=X.y,Ye=X.z):(Ot=0,ce=0,Ye=0);let Pe=ht.convert(B.format),Rn=ht.convert(B.type),Nt;B.isData3DTexture?($t.setTexture3D(B,0),Nt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Nt=k.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Nt=k.TEXTURE_2D),dt.activeTexture(k.TEXTURE0),dt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),dt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),dt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Hn=dt.getParameter(k.UNPACK_ROW_LENGTH),we=dt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ys=dt.getParameter(k.UNPACK_SKIP_PIXELS),Cn=dt.getParameter(k.UNPACK_SKIP_ROWS),Sl=dt.getParameter(k.UNPACK_SKIP_IMAGES);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Le.width),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Le.height),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,pe);let vs=A.isDataArrayTexture||A.isData3DTexture,Zs=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let _e=Xt.get(A),_n=Xt.get(B),gi=Xt.get(_e.__renderTarget),Oe=Xt.get(_n.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,gi.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let un=0;un<Rt;un++)vs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,Y,pe+un),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xt.get(B).__webglTexture,_t,Ye+un)),k.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+vt,Ot,ce,Ot+Dt,ce+vt,k.DEPTH_BUFFER_BIT,k.NEAREST);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Xt.has(A)){let _e=Xt.get(A),_n=Xt.get(B);dt.bindFramebuffer(k.READ_FRAMEBUFFER,F),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let gi=0;gi<Rt;gi++)vs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,Y,pe+gi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,Y),Zs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_n.__webglTexture,_t,Ye+gi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_n.__webglTexture,_t),Y!==0?k.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+vt,Ot,ce,Ot+Dt,ce+vt,k.COLOR_BUFFER_BIT,k.NEAREST):Zs?k.copyTexSubImage3D(Nt,_t,Ot,ce,Ye+gi,Vt,Jt,Dt,vt):k.copyTexSubImage2D(Nt,_t,Ot,ce,Vt,Jt,Dt,vt);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Zs?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Nt,_t,Ot,ce,Ye,Dt,vt,Rt,Pe,Rn,Le.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,_t,Ot,ce,Ye,Le.width,Le.height,Rt,Pe,Le.data):k.texSubImage3D(Nt,_t,Ot,ce,Ye,Dt,vt,Rt,Pe,Rn,Le):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Dt,vt,Pe,Rn,Le.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Le.width,Le.height,Pe,Le.data):k.texSubImage2D(k.TEXTURE_2D,_t,Ot,ce,Dt,vt,Pe,Rn,Le);dt.pixelStorei(k.UNPACK_ROW_LENGTH,Hn),dt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,we),dt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ys),dt.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),dt.pixelStorei(k.UNPACK_SKIP_IMAGES,Sl),_t===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Nt),dt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&$t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$t.setTextureCube(A,0):A.isData3DTexture?$t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$t.setTexture2DArray(A,0):$t.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){V=0,P=0,z=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var go=function(i,t){let s=i,r=ja[t],o=null,a=0,l=null,c=[],u={},h=function(g,v){a=s*4+17,o=(function(E){let M=new Array(E);for(let C=0;C<E;C+=1){M[C]=new Array(E);for(let D=0;D<E;D+=1)M[C][D]=null}return M})(a),f(0,0),f(a-7,0),f(0,a-7),_(),p(),x(g,v),s>=7&&m(g),l==null&&(l=S(s,r,c)),y(l,v)},f=function(g,v){for(let E=-1;E<=7;E+=1)if(!(g+E<=-1||a<=g+E))for(let M=-1;M<=7;M+=1)v+M<=-1||a<=v+M||(0<=E&&E<=6&&(M==0||M==6)||0<=M&&M<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=M&&M<=4?o[g+E][v+M]=!0:o[g+E][v+M]=!1)},d=function(){let g=0,v=0;for(let E=0;E<8;E+=1){h(!0,E);let M=Fs.getLostPoint(u);(E==0||g>M)&&(g=M,v=E)}return v},p=function(){for(let g=8;g<a-8;g+=1)o[g][6]==null&&(o[g][6]=g%2==0);for(let g=8;g<a-8;g+=1)o[6][g]==null&&(o[6][g]=g%2==0)},_=function(){let g=Fs.getPatternPosition(s);for(let v=0;v<g.length;v+=1)for(let E=0;E<g.length;E+=1){let M=g[v],C=g[E];if(o[M][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?o[M+D][C+L]=!0:o[M+D][C+L]=!1}},m=function(g){let v=Fs.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let M=!g&&(v>>E&1)==1;o[Math.floor(E/3)][E%3+a-8-3]=M}for(let E=0;E<18;E+=1){let M=!g&&(v>>E&1)==1;o[E%3+a-8-3][Math.floor(E/3)]=M}},x=function(g,v){let E=r<<3|v,M=Fs.getBCHTypeInfo(E);for(let C=0;C<15;C+=1){let D=!g&&(M>>C&1)==1;C<6?o[C][8]=D:C<8?o[C+1][8]=D:o[a-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!g&&(M>>C&1)==1;C<8?o[8][a-C-1]=D:C<9?o[8][15-C-1+1]=D:o[8][15-C-1]=D}o[a-8][8]=!g},y=function(g,v){let E=-1,M=a-1,C=7,D=0,L=Fs.getMaskFunction(v);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let H=0;H<2;H+=1)if(o[M][F-H]==null){let V=!1;D<g.length&&(V=(g[D]>>>C&1)==1),L(M,F-H)&&(V=!V),o[M][F-H]=V,C-=1,C==-1&&(D+=1,C=7)}if(M+=E,M<0||a<=M){M-=E,E=-E;break}}},b=function(g,v){let E=0,M=0,C=0,D=new Array(v.length),L=new Array(v.length);for(let P=0;P<v.length;P+=1){let z=v[P].dataCount,O=v[P].totalCount-z;M=Math.max(M,z),C=Math.max(C,O),D[P]=new Array(z);for(let Tt=0;Tt<D[P].length;Tt+=1)D[P][Tt]=255&g.getBuffer()[Tt+E];E+=z;let q=Fs.getErrorCorrectPolynomial(O),lt=Qa(D[P],q.getLength()-1).mod(q);L[P]=new Array(q.getLength()-1);for(let Tt=0;Tt<L[P].length;Tt+=1){let J=Tt+lt.getLength()-L[P].length;L[P][Tt]=J>=0?lt.getAt(J):0}}let F=0;for(let P=0;P<v.length;P+=1)F+=v[P].totalCount;let H=new Array(F),V=0;for(let P=0;P<M;P+=1)for(let z=0;z<v.length;z+=1)P<D[z].length&&(H[V]=D[z][P],V+=1);for(let P=0;P<C;P+=1)for(let z=0;z<v.length;z+=1)P<L[z].length&&(H[V]=L[z][P],V+=1);return H},S=function(g,v,E){let M=ug.getRSBlocks(g,v),C=hg();for(let L=0;L<E.length;L+=1){let F=E[L];C.put(F.getMode(),4),C.put(F.getLength(),Fs.getLengthInBits(F.getMode(),g)),F.write(C)}let D=0;for(let L=0;L<M.length;L+=1)D+=M[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return b(C,M)};u.addData=function(g,v){v=v||"Byte";let E=null;switch(v){case"Numeric":E=rb(g);break;case"Alphanumeric":E=ob(g);break;case"Byte":E=ab(g);break;case"Kanji":E=lb(g);break;default:throw"mode:"+v}c.push(E),l=null},u.isDark=function(g,v){if(g<0||a<=g||v<0||a<=v)throw g+","+v;return o[g][v]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let g=1;for(;g<40;g++){let v=ug.getRSBlocks(g,r),E=hg();for(let C=0;C<c.length;C++){let D=c[C];E.put(D.getMode(),4),E.put(D.getLength(),Fs.getLengthInBits(D.getMode(),g)),D.write(E)}let M=0;for(let C=0;C<v.length;C++)M+=v[C].dataCount;if(E.getLengthInBits()<=M*8)break}s=g}h(!1,d())},u.createTableTag=function(g,v){g=g||2,v=typeof v>"u"?g*4:v;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+v+"px;",E+='">',E+="<tbody>";for(let M=0;M<u.getModuleCount();M+=1){E+="<tr>";for(let C=0;C<u.getModuleCount();C+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+g+"px;",E+=" height: "+g+"px;",E+=" background-color: ",E+=u.isDark(M,C)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},u.createSvgTag=function(g,v,E,M){let C={};typeof arguments[0]=="object"&&(C=arguments[0],g=C.cellSize,v=C.margin,E=C.alt,M=C.title),g=g||2,v=typeof v>"u"?g*4:v,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let D=u.getModuleCount()*g+v*2,L,F,H,V,P="",z;for(z="l"+g+",0 0,"+g+" -"+g+",0 0,-"+g+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',P+=' viewBox="0 0 '+D+" "+D+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=M.text||E.text?' role="img" aria-labelledby="'+R([M.id,E.id].join(" ").trim())+'"':"",P+=">",P+=M.text?'<title id="'+R(M.id)+'">'+R(M.text)+"</title>":"",P+=E.text?'<description id="'+R(E.id)+'">'+R(E.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',H=0;H<u.getModuleCount();H+=1)for(V=H*g+v,L=0;L<u.getModuleCount();L+=1)u.isDark(H,L)&&(F=L*g+v,P+="M"+F+","+V+z);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},u.createDataURL=function(g,v){g=g||2,v=typeof v>"u"?g*4:v;let E=u.getModuleCount()*g+v*2,M=v,C=E-v;return fb(E,E,function(D,L){if(M<=D&&D<C&&M<=L&&L<C){let F=Math.floor((D-M)/g),H=Math.floor((L-M)/g);return u.isDark(H,F)?0:1}else return 1})},u.createImgTag=function(g,v,E){g=g||2,v=typeof v>"u"?g*4:v;let M=u.getModuleCount()*g+v*2,C="";return C+="<img",C+=' src="',C+=u.createDataURL(g,v),C+='"',C+=' width="',C+=M,C+='"',C+=' height="',C+=M,C+='"',E&&(C+=' alt="',C+=R(E),C+='"'),C+="/>",C};let R=function(g){let v="";for(let E=0;E<g.length;E+=1){let M=g.charAt(E);switch(M){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=M;break}}return v},w=function(g){g=typeof g>"u"?2:g;let E=u.getModuleCount()*1+g*2,M=g,C=E-g,D,L,F,H,V,P={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},O="";for(D=0;D<E;D+=2){for(F=Math.floor((D-M)/1),H=Math.floor((D+1-M)/1),L=0;L<E;L+=1)V="\u2588",M<=L&&L<C&&M<=D&&D<C&&u.isDark(F,Math.floor((L-M)/1))&&(V=" "),M<=L&&L<C&&M<=D+1&&D+1<C&&u.isDark(H,Math.floor((L-M)/1))?V+=" ":V+="\u2588",O+=g<1&&D+1>=C?z[V]:P[V];O+=`
`}return E%2&&g>0?O.substring(0,O.length-E-1)+Array(E+1).join("\u2580"):O.substring(0,O.length-1)};return u.createASCII=function(g,v){if(g=g||1,g<2)return w(v);g-=1,v=typeof v>"u"?g*2:v;let E=u.getModuleCount()*g+v*2,M=v,C=E-v,D,L,F,H,V=Array(g+1).join("\u2588\u2588"),P=Array(g+1).join("  "),z="",O="";for(D=0;D<E;D+=1){for(F=Math.floor((D-M)/g),O="",L=0;L<E;L+=1)H=1,M<=L&&L<C&&M<=D&&D<C&&u.isDark(F,Math.floor((L-M)/g))&&(H=0),O+=H?V:P;for(F=0;F<g;F+=1)z+=O+`
`}return z.substring(0,z.length-1)},u.renderTo2dContext=function(g,v){v=v||2;let E=u.getModuleCount();for(let M=0;M<E;M++)for(let C=0;C<E;C++)g.fillStyle=u.isDark(M,C)?"black":"white",g.fillRect(C*v,M*v,v,v)},u};go.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};go.createStringToBytes=function(i,t){let e=(function(){let s=ub(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),h=r(),f=String.fromCharCode(l<<8|c),d=u<<8|h;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var On={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ja={L:1,M:0,Q:3,H:2},Us={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Fs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Us.PATTERN000:return function(a,l){return(a+l)%2==0};case Us.PATTERN001:return function(a,l){return a%2==0};case Us.PATTERN010:return function(a,l){return l%3==0};case Us.PATTERN011:return function(a,l){return(a+l)%3==0};case Us.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Us.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Us.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Us.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Qa([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Qa([1,Os.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case On.MODE_NUMBER:return 10;case On.MODE_ALPHA_NUM:return 9;case On.MODE_8BIT_BYTE:return 8;case On.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case On.MODE_NUMBER:return 12;case On.MODE_ALPHA_NUM:return 11;case On.MODE_8BIT_BYTE:return 16;case On.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case On.MODE_NUMBER:return 14;case On.MODE_ALPHA_NUM:return 13;case On.MODE_8BIT_BYTE:return 16;case On.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let d=0,p=o.isDark(h,f);for(let _=-1;_<=1;_+=1)if(!(h+_<0||a<=h+_))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||_==0&&m==0||p==o.isDark(h+_,f+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(h,f)&&(d+=1),o.isDark(h+1,f)&&(d+=1),o.isDark(h,f+1)&&(d+=1),o.isDark(h+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(l+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(l+=40);let c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),Os=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Qa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Os.gexp(Os.glog(n.getAt(o))+Os.glog(s.getAt(a)));return Qa(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Os.glog(n.getAt(0))-Os.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Os.gexp(Os.glog(s.getAt(a))+r);return Qa(o,0).mod(s)},n},ug=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case ja.L:return i[(s-1)*4+0];case ja.M:return i[(s-1)*4+1];case ja.Q:return i[(s-1)*4+2];case ja.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],h=o[c*3+1],f=o[c*3+2];for(let d=0;d<u;d+=1)l.push(t(h,f))}return l},e})(),hg=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},rb=function(i){let t=On.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},ob=function(i){let t=On.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},ab=function(i){let t=On.MODE_8BIT_BYTE,e=i,n=go.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},lb=function(i){let t=On.MODE_KANJI,e=i,n=go.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},fg=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},cb=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},ub=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},hb=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,u,h){s[u*e+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,h=a(u);c.writeByte(u);let f=0;for(;h.length-f>255;)c.writeByte(255),c.writeBytes(h,f,255),f+=255;c.writeByte(h.length-f),c.writeBytes(h,f,h.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,h=0,f=0,d={};return d.write=function(p,_){if(p>>>_)throw"length over";for(;h+_>=8;)u.writeByte(255&(p<<h|f)),_-=8-h,p>>>=8-h,f=0,h=0;f=p<<h|f,h=h+_},d.flush=function(){h>0&&u.writeByte(f)},d},a=function(c){let u=1<<c,h=(1<<c)+1,f=c+1,d=l();for(let y=0;y<u;y+=1)d.add(String.fromCharCode(y));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(h));let p=fg(),_=o(p);_.write(u,f);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let y=String.fromCharCode(s[m]);m+=1,d.contains(x+y)?x=x+y:(_.write(d.indexOf(x),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(x+y)),x=y)}return _.write(d.indexOf(x),f),_.write(h,f),_.flush(),p.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;c[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return c[f]},h.contains=function(f){return typeof c[f]<"u"},h};return r},fb=function(i,t,e){let n=hb(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=fg();n.write(s);let r=cb(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},dg=go,tE=go.stringToBytes;var xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new ar(-1,1,1,-1,0,1),dd=class extends Te{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},pb=new dd,_o=class{constructor(t){this._mesh=new oe(pb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,db)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vo=class extends Ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ei.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _o(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var tl=class extends Ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Du=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Nu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new $e(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vo(xo),this.copyPass.material.blending=is,this.timer=new za}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tl!==void 0&&(o instanceof tl?n=!0:o instanceof Du&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yo=class i extends Ai{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new $e(r,o,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new $e(r,o,{type:hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new $e(r,o,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=pg;this.highPassUniforms=Ei.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ei.clone(xo.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader,premultipliedAlpha:!0,blending:ur,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new _o(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yo.BlurDirectionX=new nt(1,0);yo.BlurDirectionY=new nt(0,1);var Me=(i,t,e)=>i+(t-i)*e,We=(i,t,e)=>Math.max(t,Math.min(e,i)),ft=(i,t,e)=>(e=We((e-i)/(t-i),0,1),e*e*(3-2*e)),an=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ln=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=ft(0,1,i-e),r=ft(0,1,t-n);return Me(Me(an(e,n),an(e+1,n),s),Me(an(e,n+1),an(e+1,n+1),s),r)},Re=(i,t)=>ln(i,t)*.55+ln(i*2.1+7,t*2.1)*.28+ln(i*4.3,t*4.3+3)*.17,Ct=i=>new Et(i);function Fe(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=Ct(t),o=i.attributes.position,a=i.attributes.normal;for(let l=0;l<n;l++){let c=e?e(o.getX(l),o.getY(l),o.getZ(l),a.getY(l)):1;s[l*3]=r.r*c,s[l*3+1]=r.g*c,s[l*3+2]=r.b*c}i.setAttribute("color",new Ne(s,3));for(let l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}var pn={uBend:{value:new nt(0,0)},uCamZ:{value:0},uTime:{value:0},uN:{value:null},uSunV:{value:new U(0,0,-1)},uSunC:{value:new Et},uSkyT:{value:new Et},uSkyH:{value:new Et}};{let t=new Uint8Array(1048576),e=[],n=28,s=(a,l)=>{let c=Array.from({length:a*a},(u,h)=>an(h*1.37+l,l*3.1));return(u,h)=>{let f=Math.floor(u),d=Math.floor(h),p=ft(0,1,u-f),_=ft(0,1,h-d),m=(x,y)=>c[(y%a+a)%a*a+(x%a+a)%a];return Me(Me(m(f,d),m(f+1,d),p),Me(m(f,d+1),m(f+1,d+1),p),_)}},r=[4,8,16,32,64,128,256].map((a,l)=>[a,s(a,l+1)]);for(let a=0;a<n*n;a++)e.push([an(a,1),an(a,2),an(a,3)]);for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=l/512,u=a/512,h=0,f=.5;for(let R=0;R<6;R++)h+=r[R][1](c*r[R][0],u*r[R][0])*f,f*=.52;let d=9,p=9,_=0,m=c*n,x=u*n,y=Math.floor(m),b=Math.floor(x);for(let R=-1;R<=1;R++)for(let w=-1;w<=1;w++){let g=e[(b+R+n)%n*n+(y+w+n)%n],v=Math.hypot(y+w+.15+g[0]*.7-m,b+R+.15+g[1]*.7-x);v<d?(p=d,d=v,_=g[2]):v<p&&(p=v)}let S=(a*512+l)*4;t[S]=We(h*1.02,0,1)*255,t[S+1]=Math.pow(We((p-d)*1.5,0,1),.6)*255,t[S+2]=(r[5][1](c*128,u*128)*.5+r[6][1](c*256,u*256)*.5)*255,t[S+3]=_*255}let o=new wi(t,512,512);o.wrapS=o.wrapT=Wr,o.magFilter=on,o.minFilter=Gi,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,pn.uN.value=o}var mg=`
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`,gg=`
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00042);
    if (fogNear < 0.) ff = 1. - exp(-pow(vFogDepth * .0075, 1.5));
    float sg = fogNear < 0. ? 0. : pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`,mb={SKIN:`vec4 a = tri(vP * uSc), b = tri(vP * uSc * 3.1), c = tri(vP * uSc * .16); float cr = smoothstep(.0, .55, a.g);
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
    if (vMix.w > .02) { float lv = smoothstep(.25, .7, vMix.w + (b.r - .5) * .5); float k = texture2D(uN, vP.xz * .03 + vec2(uTime * .012, vP.y * .02 + uTime * .02)).r; float cr = 1. - smoothstep(.03, .4, texture2D(uN, vP.xz * .06 + k * .1).g); vec3 lc = mix(vec3(.5, .035, .004), vec3(3.4, 1.0, .14), clamp(smoothstep(.4, .66, k) + cr * .7, 0., 1.)); diffuseColor.rgb *= 1. - lv * .9; totalEmissiveRadiance += lc * lv; }`},gb={SKIN:"vec4 a = tri(p * uSc), b = tri(p * uSc * 3.1); return (a.g * .8 + b.g * .25) * .022 / uSc;",HORN:"return tri(p * vec3(1.2, .35, 1.2)).r * .03;",ROCK:"return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;",BARK:"return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;",CLOTH:"return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;",EGG:"return tri(p * 1.7).b * .006;",CARD:"return 0.;",FISH:"return 0.;",GROUND:"vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 2.1 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;"};function ge(i,t={}){let{scale:e=1,sway:n=0,moss:s=0,mossC:r="#5c7a35",bend:o=!0,skyFog:a=!0,...l}=t,c=new or({vertexColors:!0,metalness:0,roughness:.8,...l});return c.onBeforeCompile=u=>{Object.assign(u.uniforms,pn,{uSc:{value:e},uMoss:{value:Ct(r)},uMossK:{value:s}});let h=i==="GROUND";u.vertexShader=`varying vec3 vP, vNo; varying float vSd; uniform vec2 uBend; uniform float uCamZ, uTime;
      ${h?"attribute vec4 aMix; attribute vec3 aRock; varying vec4 vMix; varying vec3 vRock;":""}
      `+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.;
        ${h?"vMix = aMix; vRock = aRock;":""}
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
          }`:""}`).replace("#include <project_vertex>",o?`vec4 mvPosition = vec4(transformed, 1.0); ${mg} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),u.fragmentShader=`#define BFAR ${i==="ROCK"||i==="GROUND"?"170.":"60."}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${h?"varying vec4 vMix; varying vec3 vRock;":""}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      float hgt(vec3 p) { ${gb[i]} }
      `+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${mb[i]} }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(rgh, .04, 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${i==="CARD"||i==="FISH"?"":`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf; }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`).replace("#include <fog_fragment>",gg),n&&(u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;
#include <color_fragment>`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vViewPosition.z < 5. + fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) * 5.) discard;`)),i==="CARD"&&(u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <opaque_fragment>",`{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }
#include <opaque_fragment>`))},c.customProgramCacheKey=()=>["v6",i,n,o].join(),c}function el(i){return new Ue({fog:!0,side:ke,...i,uniforms:{...Ei.clone(bt.fog),...pn,...i.uniforms||{}},vertexShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${mg} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${i.fragmentShader.replace("//FOG",gg.replace("#ifdef USE_FOG","").replace("#endif",""))}`})}function ls(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,i,t);let o=r.getImageData(0,0,i,t),a=o.data,l=Ct(n).convertLinearToSRGB();for(let h=0;h<a.length;h+=4)a[h+3]<12&&(a[h]=l.r*255,a[h+1]=l.g*255,a[h+2]=l.b*255,a[h+3]=0);let c=new Uint8Array(a.length);for(let h=0;h<t;h++)c.set(a.subarray(h*i*4,(h+1)*i*4),(t-1-h)*i*4);let u=new wi(c,i,t);return u.colorSpace=bn,u.magFilter=on,u.minFilter=Gi,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var fi=(i,t,e)=>`hsl(${i} ${t}% ${e}%)`,Ee=(i,t)=>i+Math.random()*(t-i);function Uu(i,t,e,n,s,r,o,a,l){i.save(),i.translate(t,e),i.rotate(r);let c=i.createLinearGradient(0,-s,0,s);c.addColorStop(0,fi(o,a,l*1.18)),c.addColorStop(.49,fi(o,a,l)),c.addColorStop(.51,fi(o,a,l*.72)),c.addColorStop(1,fi(o,a,l*.86)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.35,-s*1.3,n,0),i.quadraticCurveTo(n*.35,s*1.3,0,0),i.fill(),i.strokeStyle=fi(o,a*.7,l*1.35),i.lineWidth=Math.max(.6,s*.08),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.92,0),i.stroke(),i.restore()}var Wn={leaves:ls(512,512,(i,t)=>{for(let e=0;e<230;e++){let n=Ee(0,6.28),s=Math.sqrt(Math.random())*t*.4,r=e/230;Uu(i,t/2+Math.cos(n)*s,t/2+Math.sin(n)*s,Ee(34,62),Ee(9,15),n+Ee(-1,1),Ee(84,112),Ee(45,62),15+r*20+Ee(-3,4))}},"#3c5f22"),frond:ls(256,1024,(i,t,e)=>{i.strokeStyle="#8d8a45",i.lineWidth=7,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,20),i.stroke();for(let n=e-90,s=0;n>12;n-=10.5,s++){let r=1-n/e,o=t*.52*Math.sin(Math.PI*Math.min(1,r*.86+.12));for(let a of[-1,1])Uu(i,t/2,n,o,7.5,a>0?-.72+Ee(-.07,.07):Math.PI+.72+Ee(-.07,.07),Ee(82,104),Ee(44,58),Ee(23,34))}},"#4a6b26"),fern:ls(256,512,(i,t,e)=>{i.strokeStyle="#7c9440",i.lineWidth=4,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,8),i.stroke();for(let n=e-34;n>8;n-=13){let s=1-n/e,r=t*.47*Math.pow(1-s,.7)*Math.min(1,s*7);for(let o of[-1,1])for(let a=0;a<7;a++){let l=a/7,c=o>0?-.35:Math.PI+.35;Uu(i,t/2+Math.cos(c)*r*l,n+Math.sin(c)*r*l,r*.26*(1-l*.5)+4,3.6,c+(a%2?.8:-.8),Ee(86,108),Ee(48,62),Ee(26,37))}}},"#55792c"),grass:ls(512,256,(i,t,e)=>{for(let n=0;n<120;n++){let s=n/120,r=Ee(t*.06,t*.94),o=Ee(.45,.97)*e*(.75+.25*Math.sin(r/t*3.14)),a=Ee(-34,34),l=i.createLinearGradient(0,e,0,e-o),c=Ee(80,98);l.addColorStop(0,fi(c,56,25+s*6)),l.addColorStop(1,fi(c-8,58,34+s*15)),i.fillStyle=l,i.beginPath(),i.moveTo(r-4,e),i.quadraticCurveTo(r-2+a*.2,e-o*.6,r+a,e-o),i.quadraticCurveTo(r+4+a*.25,e-o*.55,r+4.5,e),i.fill()}},"#4c6a24"),flowers:ls(512,512,(i,t,e)=>{let n=[["#fff","#f7d23e"],["#ff86ab","#ffe39a"],["#c79bff","#ffe27a"],["#ffd54a","#e8902a"]];for(let s=0;s<26;s++){let r=Ee(t*.1,t*.9),o=Ee(.4,.92)*e,a=Ee(-24,24),l=r+a,c=e-o;i.strokeStyle=fi(95,45,Ee(22,34)),i.lineWidth=3.5,i.beginPath(),i.moveTo(r,e),i.quadraticCurveTo(r,e-o*.5,l,c),i.stroke(),Uu(i,r,e-o*.35,40,7,-.7,95,50,28);let[u,h]=n[s%4],f=Ee(15,24),d=7;for(let p=0;p<d;p++){i.save(),i.translate(l,c),i.rotate(p/d*6.28),i.scale(1,.5);let _=i.createRadialGradient(f*.7,0,1,f*.7,0,f*.75);_.addColorStop(0,"#fff"),_.addColorStop(.35,u),_.addColorStop(1,u),i.fillStyle=_,i.beginPath(),i.arc(f*.7,0,f*.62,0,7),i.fill(),i.restore()}i.fillStyle=h,i.beginPath(),i.arc(l,c,f*.34,0,7),i.fill()}},"#5b7a34"),kelp:ls(128,512,(i,t,e)=>{for(let[n,s,r,o]of[[64,10,15,58],[36,7,9,48],[94,8,9,70]]){let a=i.createLinearGradient(n-r,0,n+r,0);a.addColorStop(0,fi(0,0,o)),a.addColorStop(.5,fi(0,0,o+26)),a.addColorStop(1,fi(0,0,o-6)),i.fillStyle=a,i.beginPath();for(let l=0;l<=40;l++){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s-r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}for(let l=40;l>=0;l--){let c=l/40;i.lineTo(n+Math.sin(c*13+n)*s+r*Math.sin(Math.min(1,c*1.02)*2.9+.22),e-c*e*(n===64?.98:.8))}i.fill()}},"#b0b0b0"),fan:ls(512,512,(i,t,e)=>{i.lineCap="round";let n=(s,r,o,a,l)=>{if(l<0||a<5)return;let c=s+Math.cos(o)*a,u=r+Math.sin(o)*a;i.strokeStyle=fi(0,0,92-l*5),i.lineWidth=2+l*2.1,i.beginPath(),i.moveTo(s,r),i.lineTo(c,u),i.stroke(),n(c,u,o-Ee(.14,.5),a*Ee(.8,.95),l-1),n(c,u,o+Ee(.14,.5),a*Ee(.8,.95),l-1)};n(t/2,e,-1.57,84,8),n(t/2,e,-1.95,70,7),n(t/2,e,-1.2,70,7)},"#d0d0d0"),soft:ls(128,128,(i,t)=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,t,t)},"#ffffff"),smoke:ls(256,256,(i,t)=>{for(let e=0;e<90;e++){let n=Ee(0,6.28),s=Math.sqrt(Math.random())*74,r=Ee(18,44)*(1-s/130),o=128+Math.cos(n)*s,a=128+Math.sin(n)*s,l=62+(128-a)*.26+Ee(-7,7),c=i.createRadialGradient(o,a,0,o,a,r);c.addColorStop(0,`hsl(0 0% ${l}% / .42)`),c.addColorStop(1,`hsl(0 0% ${l}% / 0)`),i.fillStyle=c,i.fillRect(0,0,t,t)}},"#c0c0c0")};function cs(i){let t=[],e=[],n=[],s=[],r=[],o=new U,a=new Ze,l=new Je;for(let u of i){let h=u.seg||1,f=t.length/3,d=u.c??1;l.setFromEuler(a.set(...u.r,"YXZ"));for(let p=0;p<=h;p++)for(let _ of[-1,0,1]){let m=p/h;o.set(_*u.w/2,u.mid?(m-.5)*u.h:m*u.h*(1-(u.droop||0)*m*.35),(u.droop?-m*m*u.h*u.droop:0)-Math.abs(_)*(u.fold||0)*u.w).applyQuaternion(l),t.push(o.x+u.p[0],o.y+u.p[1],o.z+u.p[2]);let x=u.n?o.set(...u.n):o.set(0,.5,1).applyQuaternion(l);x.normalize(),u.up&&x.lerp(new U(0,1,0),u.up).normalize(),e.push(x.x,x.y,x.z),n.push((_+1)/2,m);let y=d*(u.shade?Me(u.shade,1,m):1);s.push(y,y,y)}for(let p=0;p<h;p++)for(let _ of[0,1]){let m=f+p*3+_;r.push(m,m+1,m+3,m+1,m+4,m+3)}}let c=new Te;return c.setAttribute("position",new Yt(t,3)),c.setAttribute("normal",new Yt(e,3)),c.setAttribute("uv",new Yt(n,2)),c.setAttribute("color",new Yt(s,3)),c.setIndex(r),c}function wn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=xg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let p=xg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function xg(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Un:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ne(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var xb=new Float64Array(1),EE=new Int32Array(xb.buffer);var ku=(i,t,e)=>new U(i,t,e);function _b(i){let t=i.map(s=>{let[r,o,a]=s.a,[l,c,u]=s.b,h=(l-r)/s.w,f=u-a,d=c-o,p=s.flat||1;return d/=p,{...s,F:p,ax:r,ay:o,az:a,dx:h,dy:d,dz:f,l:h*h+d*d+f*f||1e-9,m:Math.min(1,s.w,p)}}),e=(s,r,o,a)=>{let l=(r-s.ax)/s.w,c=(o-s.ay)/s.F,u=a-s.az,h=We((l*s.dx+c*s.dy+u*s.dz)/s.l,0,1),f=l-s.dx*h,d=c-s.dy*h,p=u-s.dz*h;return(Math.sqrt(f*f+d*d+p*p)-(s.ra+(s.rb-s.ra)*h))*s.m};return{f:(s,r,o)=>{let a=1e9;for(let l of t){let c=e(l,s,r,o);if(l.cut){let u=l.k,h=We(.5-.5*(a+c)/u,0,1);a=a*(1-h)+-c*h+u*h*(1-h)}else{let u=l.k,h=We(.5+.5*(a-c)/u,0,1);a=a===1e9?c:a*(1-h)+c*h-u*h*(1-h)}}return a},P:t,one:e}}function je(i,t,e,n){let{f:s,P:r,one:o}=_b(i),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let P of i)if(!P.cut)for(let[z,O]of[[P.a,P.ra],[P.b,P.rb]])for(let q=0;q<3;q++){let it=O*(q?1:Math.max(1,P.w))+t*3;a[q]=Math.min(a[q],z[q]-it),l[q]=Math.max(l[q],z[q]+it)}let c=4,u=a.map((P,z)=>Math.ceil((l[z]-P)/t/c)*c+1),[h,f,d]=u,p=new Float32Array(h*f*d).fill(1),_=(P,z,O)=>(O*f+z)*h+P,m=c/2*t,x=m*1.75+t*1.8;for(let P=0;P<d-1;P+=c)for(let z=0;z<f-1;z+=c)for(let O=0;O<h-1;O+=c){let q=s(a[0]+O*t+m,a[1]+z*t+m,a[2]+P*t+m);if(Math.abs(q)>x*1.35){if(q<0)for(let it=0;it<=c;it++)for(let lt=0;lt<=c;lt++)for(let Tt=0;Tt<=c;Tt++)p[_(O+Tt,z+lt,P+it)]=-1;continue}for(let it=0;it<=c;it++)for(let lt=0;lt<=c;lt++)for(let Tt=0;Tt<=c;Tt++)p[_(O+Tt,z+lt,P+it)]=s(a[0]+(O+Tt)*t,a[1]+(z+lt)*t,a[2]+(P+it)*t)}let y=new Int32Array(h*f*d).fill(-1),b=[],S=[],R=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],w=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],g=new Float32Array(8);for(let P=0;P<d-1;P++)for(let z=0;z<f-1;z++)for(let O=0;O<h-1;O++){let q=0;for(let at=0;at<8;at++)g[at]=p[_(O+R[at][0],z+R[at][1],P+R[at][2])],g[at]<0&&(q|=1<<at);if(q===0||q===255)continue;let it=0,lt=0,Tt=0,J=0;for(let[at,At]of w)if(g[at]<0!=g[At]<0){let Ut=g[at]/(g[at]-g[At]);it+=Me(R[at][0],R[At][0],Ut),lt+=Me(R[at][1],R[At][1],Ut),Tt+=Me(R[at][2],R[At][2],Ut),J++}y[_(O,z,P)]=b.length/3,b.push(a[0]+(O+it/J)*t,a[1]+(z+lt/J)*t,a[2]+(P+Tt/J)*t)}let v=(P,z,O,q,it)=>{P<0||z<0||O<0||q<0||(it?S.push(P,z,O,P,O,q):S.push(P,O,z,P,q,O))};for(let P=1;P<d-1;P++)for(let z=1;z<f-1;z++)for(let O=1;O<h-1;O++){let q=p[_(O,z,P)]<0;q!==p[_(O+1,z,P)]<0&&v(y[_(O,z-1,P-1)],y[_(O,z,P-1)],y[_(O,z,P)],y[_(O,z-1,P)],q),q!==p[_(O,z+1,P)]<0&&v(y[_(O-1,z,P-1)],y[_(O-1,z,P)],y[_(O,z,P)],y[_(O,z,P-1)],q),q!==p[_(O,z,P+1)]<0&&v(y[_(O-1,z-1,P)],y[_(O,z-1,P)],y[_(O,z,P)],y[_(O-1,z,P)],q)}let E=b.length/3,M=new Float32Array(E*3),C=new Float32Array(E*3),D=t*.7,L=[],F=[],H=n&&n.map(P=>P[0]);for(let P=0;P<E;P++){let z=b[P*3],O=b[P*3+1],q=b[P*3+2],it,lt,Tt,J;for(let Ft=0;Ft<2;Ft++)if(it=s(z+D,O,q)-s(z-D,O,q),lt=s(z,O+D,q)-s(z,O-D,q),Tt=s(z,O,q+D)-s(z,O,q-D),J=Math.hypot(it,lt,Tt)||1,it/=J,lt/=J,Tt/=J,Ft===0){let xe=We(s(z,O,q),-t,t)*.8;z-=it*xe,O-=lt*xe,q-=Tt*xe}b[P*3]=z,b[P*3+1]=O,b[P*3+2]=q,M[P*3]=it,M[P*3+1]=lt,M[P*3+2]=Tt;let at=t*7,At=We(s(z+it*at,O+lt*at,q+Tt*at)/at,0,1),Ut=e(z,O,q,it,lt,Tt),gt=.34+.66*At;if(C[P*3]=Ut.r*gt,C[P*3+1]=Ut.g*gt,C[P*3+2]=Ut.b*gt,n){let Ft={},xe=1e9,Gt=r.map(K=>K.cut?1e9:o(K,z,O,q));for(let K of Gt)xe=Math.min(xe,K);r.forEach((K,ut)=>{let ct=Math.exp(-(Gt[ut]-xe)/(K.k*.62));ct>.02&&(Ft[K.bone]=(Ft[K.bone]||0)+ct)});let Qt=Object.entries(Ft).sort((K,ut)=>ut[1]-K[1]).slice(0,4),fe=Qt.reduce((K,ut)=>K+ut[1],0);for(let K=0;K<4;K++)L.push(Qt[K]?H.indexOf(Qt[K][0]):0),F.push(Qt[K]?Qt[K][1]/fe:0)}}let V=new Te;return V.setAttribute("position",new Yt(b,3)),V.setAttribute("normal",new Ne(M,3)),V.setAttribute("color",new Ne(C,3)),V.setIndex(S),n&&(V.setAttribute("skinIndex",new ws(L,4)),V.setAttribute("skinWeight",new Yt(F,4))),V}var $=(i,t,e=.2)=>i.slice(1).map((n,s)=>{let r=i[s];return{a:r.slice(0,3),b:n.slice(0,3),ra:r[3],rb:n[3],w:((r[4]??1)+(n[4]??1))/2,k:e,bone:Array.isArray(t)?t[Math.min(s,t.length-1)]:t}}),Xe=(i,t,e,n,s,r=.12,o=1)=>({a:[i,t,e],b:[i,t,e+.001],ra:n,rb:n,w:o,k:r,bone:s}),Ke=i=>[1,-1].flatMap(i),Mn=(i,t,e,n,s,r,o=0,a=0,l=0,c=0)=>{let u=new li(i*.03,i,t,14,8),h=u.attributes.position;for(let f=0;f<h.count;f++){let d=h.getY(f)/t+.5;h.setZ(f,h.getZ(f)+c*d*d*t),h.setY(f,h.getY(f)+t/2)}return u.computeVertexNormals(),Fe(u,e,(f,d)=>.55+.6*d/t),u.applyMatrix4(new Kt().compose(ku(n,s,r),new Je().setFromEuler(new Ze(o,a,l)),ku(1,1,1)))};function vb(i,t,e,n,s,r,o,a){let l=new Rs;l.moveTo(-i*.45,0),l.bezierCurveTo(-i*1.15,t*.35,-i*.45,t*.8,0,t),l.bezierCurveTo(i*.5,t*.75,i*1.1,t*.35,i*.45,0);let c=new sr(l,{depth:.05,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:3,curveSegments:10});c.translate(0,0,-.025),c.computeVertexNormals();let u=Ct(e),h=Ct(n);Fe(c,"#fff");let f=c.attributes.position,d=c.attributes.color;for(let p=0;p<f.count;p++){let _=u.clone().lerp(h,ft(.1,.9,f.getY(p)/t));d.setXYZ(p,_.r,_.g,_.b)}return c.rotateY(Math.PI/2),c.rotateZ(a),c.translate(s,r,o),c.index?c.toNonIndexed():c}function zu(i,t="#e39a2c"){let e=new Nn(i,36,26),n=e.attributes.position,s=[],r=Ct(t),o=Ct("#0a0604"),a=Ct("#d9c9a4");for(let l=0;l<n.count;l++){let c=Math.acos(We(n.getX(l)/i,-1,1)),u=c<.5?o:c<.56?o.clone().lerp(r,.5):c<.98?r.clone().multiplyScalar(Me(1.5,.55,(c-.56)/.42)):c<1.08?o.clone().lerp(r,.3):a;s.push(u.r,u.g,u.b)}return e.setAttribute("color",new Yt(s,3)),e}var Hu={stripe:(i,t,e)=>ft(.52,.7,Math.sin(i*e+Re(t*1.1,i*.9)*5)*.5+.5),spot:(i,t,e)=>ft(.56,.64,ln(i*e,t*e+9))},yb=i=>(t,e,n,s,r)=>{let o=Re(n*.8+5,e*.8+t*.6),a=Math.max(ft(-.55,.3,r+(o-.5)*.7+(e-i.mid)*i.up),.72*(1-ft(i.mid*.5,i.mid*.85,e))),l=i.bel.clone().lerp(i.top,a);return i.pat&&l.lerp(i.mark,Hu[i.pat](n,e,i.f)*a*.75*ft(-.2,.5,r+(e-i.mid)*i.up+.3)),i.head&&n<i.head[0]&&l.lerp(i.headC,ft(i.head[0],i.head[1],n)*.7*a),l.multiplyScalar(.82+o*.38)},vn=(i,t,e,n,s,r,o,a,l)=>yb({top:Ct(i),bel:Ct(t),mark:Ct(e),mid:n,up:s,pat:r,f:o,head:a,headC:l&&Ct(l)});function yn(i,t,e,n,s,r,o=3){let a=r?-1:1,l=[t*1.04,n*.5,e+a*s*.55],c=[t,n*.2,e-a*s*.28],u=[],h=[],f=[];for(let d of[1,-1]){let p=m=>[m[0]*d,...m.slice(1)],_=i+(d>0?"R":"L");u.push(...$([p([t*.86,n,e,s*1.3]),p([...l,s*.84])],_,s*.5),...$([p([...l,s*.78]),p([...c,s*.56])],_+"2",s*.3),...$([p([...c,s*.55]),p([t,s*.42,e-s*.2,s*.62])],_+"3",s*.25));for(let m=0;m<o;m++){let x=(m-(o-1)/2)*.55,y=t*d+Math.sin(x)*s*.62,b=e-s*.25-Math.cos(x)*s*.55;u.push(Xe(y,s*.2,b,s*.27,_+"3",s*.14)),f.push([_+"3",Mn(s*.17,s*.36,"#cdbb98",y+Math.sin(x)*s*.12,s*.16,b-s*.16,-1.75,x*-.9,0)])}h.push([_,"body",[t*d,n,e]],[_+"2",_,p(l)],[_+"3",_+"2",p(c)])}return{out:u,bones:h,ex:f}}var nl=(i,t,e,n,s,r,o,a,l)=>{let c=new Nn(1,10,8);return c.scale(i*1.5,t/2,i*.3),c.translate(0,t*.46,0),Fe(c,e,(u,h)=>.55+.6*h/t),c.applyMatrix4(new Kt().compose(ku(n,s,r),new Je().setFromEuler(new Ze(o,a,l)),ku(1,1,1)))},Mo=(i,t,e,n,s,r,o,a,l="head",c=0)=>Array.from({length:i*2},(u,h)=>{let f=h%2?1:-1,d=(h>>1)/(i-1);return[l,Mn(a*.2,a*(.75+.35*((h>>1)%2)),"#f3ead2",Me(t,e,d)*f,Me(n,s,d),Me(r,o,d),c?0:Math.PI,0,.06*f)]}),Fu=(i,t=.12)=>({out:i.flatMap(([e,n,s,r,o,a,l])=>Ke(c=>$([[n*c,s,r,a,.9],[(n+o*.5)*c,s-.1,r+l*.45,a*.82],[(n+o)*c,s-.16,r+l,a*.3]],e+(c>0?"R":"L"),t).map(u=>({...u,flat:.3})))),bones:i.flatMap(([e,n,s,r])=>Ke(o=>[[e+(o>0?"R":"L"),"body",[n*o,s,r]]]))}),Ou=(i,t,e,n,s,r)=>Ke(o=>[...$([[i*o,t,e,s*1.5],[(i+n*.16)*o,t-n*.42,e+n*.12,s]],"body",s),...$([[(i+n*.16)*o,t-n*.42,e+n*.12,s*.95],[(i+n*.1)*o,t-n*.62,e-n*.42,s*.6]],"body",s*.5),...[-.5,.5].map(a=>$([[(i+n*.1)*o,t-n*.62,e-n*.42,s*.42],[(i+n*.1+a*s*1.4)*o,t-n*.82,e-n*.6,s*.16]],"body",s*.2)[0])]),_g=(i,t)=>{let e=yn("h",.52,.7,2.3,.4,1,3),n=yn("f",.48,-.95,1.95,.2,0,3);return{res:.062,paint:t,hip:2.3,eat:.62,legs:["h","f"],prims:[...$([[0,2.35,1.5,.5],[0,2.55,.7,.95,.86],[0,2.6,-.3,1,.86],[0,2.75,-1.2,.7,.86]],"body",.35),...$([[0,2.75,-1,.66],[0,3.35,-1.8,.4],[0,3.95,-2.2,.34]],["neck","neck2"],.25),...$([[0,3.98,-2.25,.34],[0,4,-2.8,.32,.85],[0,3.8,-3.35,.2,1],[0,3.72,-3.75,.11,2]],"head",.13),...$([[0,3.72,-2.7,.2],[0,3.6,-3.65,.08,2]],"jaw",.04),...Ke(s=>[Xe(.24*s,4.14,-2.72,.15,"head",.09)]),...i?[...$([[0,4.12,-2.85,.18,.8],[0,4.62,-2.2,.17,.75],[0,4.86,-1.5,.15,.75],[0,4.85,-1,.09,.8]],"head",.1)]:$([[0,4.2,-2.95,.13],[0,4.3,-2.75,.1]],"head",.1),...$([[0,2.4,1.2,.62,.85],[0,2.3,2.5,.38,.8],[0,2.25,3.7,.22,.7],[0,2.3,4.9,.06]],["tail","tail2","tail3"],.25),...e.out,...n.out],bones:[["neck","body",[0,2.75,-1.1]],["neck2","neck",[0,3.35,-1.8]],["head","neck2",[0,3.95,-2.2]],["jaw","head",[0,3.75,-2.6]],["tail","body",[0,2.4,1.3]],["tail2","tail",[0,2.3,2.5]],["tail3","tail2",[0,2.25,3.7]],...e.bones,...n.bones],ex:[...e.ex],eye:["head",.31,4.12,-2.82,.09]}},vg={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:()=>{let i=yn("h",.72,1.05,1.85,.43,1,3),t=yn("f",.78,-1.05,1.6,.37,0,4);return{hip:1.85,eat:.12,res:.062,paint:vn("#8a5230","#d8b684","#54301d",1.7,.5,"spot",1.5,[-2,-3.2],"#a8683a"),legs:["h","f"],prims:[...$([[0,2,1.95,.55],[0,2.2,1.1,1,1.02],[0,2.18,0,1.12,1.08],[0,2.02,-1.05,.98,1],[0,1.95,-1.7,.7]],"body",.35),...$([[0,2,1.5,.68],[0,1.85,2.5,.4],[0,1.45,3.5,.2],[0,1.2,4.2,.07]],["tail","tail2","tail3"],.25),...$([[0,1.95,-1.4,.74],[0,2.02,-2.15,.66,.95]],"neck",.3),...$([[0,2.05,-2.2,.62,.95],[0,1.88,-2.95,.5,.82],[0,1.6,-3.5,.3,.68],[0,1.42,-3.86,.13,.6]],"head",.16),...$([[0,1.55,-2.5,.42,.9],[0,1.32,-3.4,.19,.8]],"jaw",.07),...Ke(e=>[Xe(.42*e,2.32,-2.85,.24,"head",.14),Xe(.5*e,1.75,-2.5,.26,"head",.16)]),...Array.from({length:13},(e,n)=>{let s=-.55+n/12*(Math.PI+1.1);return{a:[0,2.35,-2.05],b:[Math.cos(s)*1.28,2.42+Math.sin(s)*1.12,-1.55+Math.sin(s)*.22],ra:.2,rb:.13,w:1,k:.2,bone:"head"}}),...i.out,...t.out],bones:[["neck","body",[0,1.98,-1.4]],["head","neck",[0,2.05,-2.1]],["jaw","head",[0,1.7,-2.4]],["tail","body",[0,2,1.6]],["tail2","tail",[0,1.85,2.5]],["tail3","tail2",[0,1.45,3.5]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...Ke(e=>[["head",Mn(.15,1.5,"#e9dcc0",.36*e,2.42,-2.95,-1.3,-.12*e,0,.16)]]),["head",Mn(.13,.55,"#e9dcc0",0,1.98,-3.4,-.55)],...Array.from({length:11},(e,n)=>{let s=-.4+n/10*(Math.PI+.8);return["head",Mn(.1,.24,"#d9c39a",Math.cos(s)*1.36,2.42+Math.sin(s)*1.2,-1.53+Math.sin(s)*.2,.1,0,s-Math.PI/2)]})],eye:["head",.55,2.26,-2.98,.125]}},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",1,1.6,3.5,.56,1,3),t=yn("f",1.05,-1.5,4.2,.52,0,4);return{hip:3.5,eat:-.12,res:.105,paint:vn("#5b7078","#c4bda4","#3d4f58",3.6,.3,"stripe",1.1,[-4.4,-5.6],"#8a7a68"),legs:["h","f"],prims:[...$([[0,3.7,2.6,.85],[0,4,1.5,1.5,.98],[0,4.4,0,1.75,1],[0,4.85,-1.5,1.45,.98],[0,5.3,-2.3,1.05]],"body",.6),...$([[0,5.2,-2.1,1.1],[0,6.7,-3.1,.74],[0,8.7,-4,.52],[0,10.5,-4.6,.4]],["neck","neck2","neck3"],.4),...$([[0,10.55,-4.6,.42],[0,10.95,-5.05,.46,.92],[0,10.8,-5.7,.34,1],[0,10.62,-6.2,.24,1.15]],"head",.16),...$([[0,10.6,-5.1,.28,1.1],[0,10.4,-6.05,.15,1.4]],"jaw",.06),...Ke(e=>[Xe(.28*e,11.12,-5.2,.2,"head",.12)]),Xe(0,11.25,-5.2,.24,"head",.16),...$([[0,3.8,2.2,.95],[0,3.4,4.2,.55],[0,2.7,6.2,.28],[0,2.2,8.2,.07]],["tail","tail2","tail3"],.4),...i.out,...t.out],bones:[["neck","body",[0,5.2,-2.1]],["neck2","neck",[0,6.7,-3.1]],["neck3","neck2",[0,8.7,-4]],["head","neck3",[0,10.5,-4.6]],["jaw","head",[0,10.7,-5]],["tail","body",[0,3.8,2.4]],["tail2","tail",[0,3.4,4.2]],["tail3","tail2",[0,2.7,6.2]],...i.bones,...t.bones],ex:[...i.ex,...t.ex],eye:["head",.4,11.08,-5.34,.12]}},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.66,.95,2.15,.4,1,3),t=yn("f",.62,-1.15,1.45,.3,0,4);return{hip:2.15,eat:.2,res:.064,paint:vn("#66713a","#c9b98a","#3c4522",2,.4,"stripe",2.2),legs:["h","f"],prims:[...$([[0,2.25,1.9,.5],[0,2.7,.9,1.02,.9],[0,2.55,-.2,1.08,.92],[0,1.95,-1.4,.76,.92],[0,1.65,-1.95,.42]],"body",.35),...$([[0,1.8,-1.6,.5],[0,1.6,-2.5,.33]],"neck",.25),...$([[0,1.62,-2.5,.33],[0,1.6,-3,.28,.95],[0,1.48,-3.55,.15,1]],"head",.12),...$([[0,1.46,-2.7,.2],[0,1.36,-3.45,.09,1.2]],"jaw",.04),...Ke(e=>[Xe(.2*e,1.75,-2.98,.13,"head",.08)]),...$([[0,2.35,1.5,.62],[0,2.15,2.7,.36],[0,2.1,3.8,.2],[0,2.3,4.7,.07]],["tail","tail2","tail3"],.25),...i.out,...t.out],bones:[["neck","body",[0,1.8,-1.6]],["head","neck",[0,1.62,-2.5]],["jaw","head",[0,1.5,-2.7]],["tail","body",[0,2.35,1.6]],["tail2","tail",[0,2.15,2.7]],["tail3","tail2",[0,2.1,3.8]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...[[-2.2,1.92,.42,"neck"],[-1.65,2.35,.6],[-1.05,2.85,.85],[-.4,3.4,1.12],[.3,3.62,1.3],[1,3.55,1.15],[1.65,3.1,.85],[2.3,2.6,.6,"tail"],[2.9,2.36,.42,"tail2"]].map(([e,n,s,r="body"],o)=>[r,vb(s*.46,s,"#7a4326","#e08a45",o%2?.13:-.13,n-.12,e,o%2?-.13:.13)]),...Ke(e=>[["tail3",Mn(.08,.85,"#e9dcc0",.1*e,2.18,4.1,.5,0,-1.1*e)],["tail3",Mn(.07,.7,"#e9dcc0",.06*e,2.24,4.45,.5,0,-1*e)]])],eye:["head",.27,1.75,-3.05,.08]}},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:()=>_g(1,vn("#9a4a4e","#dcc3a0","#5d2630",2.3,.45,"stripe",2.6,[-2,-3],"#c2703f")),\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:()=>_g(0,vn("#7c6a3c","#e0cda0","#4c3d22",2.3,.45,"spot",2.2,[-2,-3],"#a08a4c")),\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",1,1,1.1,.33,1,3),t=yn("f",.95,-.95,1.05,.3,0,4),e=[];for(let n=-1.2;n<=1.7;n+=.42)for(let s=-3;s<=3;s++){let r=s*.37+(Math.round((n+1.2)/.42)%2?.18:0),o=1-Math.abs(n-.2)/2.6;Math.abs(r)<1.25*o&&e.push(["body",Mn(.15,.22+.08*an(s,n),"#b79a68",r,1.52+Math.sqrt(Math.max(0,1-(r/1.62)**2))*.84*(.72+o*.3)-.06,n,.3,0,-r*.75)])}for(let n=-1.2;n<=1.8;n+=.5)for(let s of[1,-1])e.push(["body",Mn(.16,.62,"#dccba4",1.28*s*(1-Math.abs(n-.2)*.16),1.45,n,0,0,-1.45*s)]);return{hip:1.1,eat:.12,club:1,res:.062,paint:vn("#6b5a40","#bfa87c","#45382a",1.4,.6,"spot",2.2),legs:["h","f"],prims:[...$([[0,1.4,1.9,.5,1.3],[0,1.58,.9,.85,1.5],[0,1.6,-.2,.88,1.6],[0,1.5,-1.3,.68,1.45]],"body",.3),...$([[0,1.45,-1.2,.56,1.2],[0,1.35,-1.9,.46,1.2]],"neck",.2),...$([[0,1.36,-1.95,.46,1.25],[0,1.25,-2.5,.36,1.3],[0,1.1,-2.9,.2,1.4]],"head",.12),...$([[0,1.05,-2.1,.24,1.4],[0,.95,-2.8,.1,2]],"jaw",.04),...Ke(n=>[Xe(.44*n,1.52,-2.35,.16,"head",.1)]),...$([[0,1.45,1.6,.5,1.2],[0,1.35,2.7,.3],[0,1.35,3.8,.2]],["tail","tail2"],.2),...Ke(n=>[Xe(.27*n,1.36,4.1,.36,"tail2",.15)]),Xe(0,1.38,4.35,.3,"tail2",.15),...i.out,...t.out],bones:[["neck","body",[0,1.45,-1.3]],["head","neck",[0,1.35,-1.95]],["jaw","head",[0,1.1,-2.1]],["tail","body",[0,1.45,1.7]],["tail2","tail",[0,1.35,2.7]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e,...Ke(n=>[["head",Mn(.13,.4,"#dccba4",.5*n,1.55,-1.95,.5,0,-1*n)]])],eye:["head",.52,1.5,-2.46,.08]}},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.72,.45,3.35,.62,1,3),t=[];for(let e=0;e<9;e++)for(let n of[1,-1]){let s=e/8,r=-3.15-s*1.62,o=(.46-s*s*.24)*n;t.push(["head",Mn(.055,.24+e%2*.06,"#f3ead2",o,5.32-s*.06,r,Math.PI,0,.08*n)]),e<8&&t.push(["jaw",Mn(.045,.18,"#f3ead2",o*.84,5.06-s*.08,r+.1,0,0,0)])}return{hip:3.35,eat:.3,res:.085,paint:vn("#5a5f3c","#c8b88e","#2f3320",3.6,.32,"stripe",1.7,[-2.6,-4.2],"#6d5a3c"),legs:["h"],prims:[...$([[0,3.6,1.8,.72,.85],[0,3.8,.8,1.15,.84],[0,3.95,-.5,1.25,.84],[0,4.4,-1.6,.92,.86]],"body",.45),...$([[0,4.3,-1.3,.9,.85],[0,5.05,-2,.68,.85],[0,5.55,-2.5,.62,.9]],["neck","neck2"],.35),...$([[0,5.65,-2.5,.64,.92],[0,5.72,-3.1,.56,.95],[0,5.62,-3.9,.4,.88],[0,5.52,-4.65,.28,.92]],"head",.16),...$([[0,5.2,-2.6,.38,1.1],[0,4.95,-3.5,.26,1.45],[0,4.92,-4.5,.16,1.6]],"jaw",.06),...Ke(e=>[Xe(.42*e,6.05,-3.2,.22,"head",.13),Xe(.5*e,5.5,-2.75,.34,"head",.2),Xe(.2*e,5.8,-4.5,.12,"head",.08),...$([[.7*e,3.9,-1.55,.24],[.86*e,3.4,-1.75,.14]],"body",.14),...$([[.86*e,3.4,-1.75,.13],[.74*e,3.32,-2.2,.09]],"body",.06),...$([[.72*e,3.34,-2.2,.06],[.66*e,3.18,-2.38,.035]],"body",.03)]),...$([[0,3.65,1.4,.92,.82],[0,3.6,3,.56,.82],[0,3.6,4.6,.32,.82],[0,3.8,6.4,.08]],["tail","tail2","tail3"],.4),...i.out],bones:[["neck","body",[0,4.35,-1.4]],["neck2","neck",[0,5.05,-2]],["head","neck2",[0,5.6,-2.5]],["jaw","head",[0,5.35,-2.75]],["tail","body",[0,3.65,1.6]],["tail2","tail",[0,3.6,3]],["tail3","tail2",[0,3.6,4.6]],...i.bones],ex:[...i.ex,...t],eye:["head",.53,5.98,-3.36,.125],roar:.55}},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>({swim:1,res:.07,paint:vn("#33505e","#c3ccc0","#1e343f",.4,.9,"spot",1.6),legs:[],prims:[...$([[0,.2,2,.45,1.2],[0,.35,.8,.85,1.45],[0,.4,-.4,.88,1.45],[0,.42,-1.5,.58,1.2]],"body",.35),...$([[0,.45,-1.3,.56],[0,1.4,-2.3,.4],[0,2.8,-2.75,.3],[0,3.85,-3.1,.27]],["neck","neck2","neck3"],.25),...$([[0,3.9,-3.1,.29],[0,3.95,-3.6,.27,1],[0,3.82,-4.35,.12,1.2]],"head",.12),...$([[0,3.76,-3.5,.17,1.2],[0,3.68,-4.3,.07,1.6]],"jaw",.04),...Ke(i=>[Xe(.2*i,4.1,-3.58,.12,"head",.07),...$([[1*i,.2,-.9,.3],[2.4*i,-.1,-.2,.12]],"fl"+(i>0?"R":"L"),.2),...$([[1*i,.2,1.2,.26],[2.1*i,-.1,1.9,.1]],"fl"+(i>0?"R":"L"),.2)]),...$([[0,.2,1.8,.4],[0,.1,3.4,.06]],"tail",.2)],bones:[["neck","body",[0,.45,-1.3]],["neck2","neck",[0,1.4,-2.3]],["neck3","neck2",[0,2.8,-2.75]],["head","neck3",[0,3.9,-3.1]],["jaw","head",[0,3.8,-3.4]],["tail","body",[0,.2,1.8]],["flR","body",[.9,.2,0]],["flL","body",[-.9,.2,0]]],ex:[],eye:["head",.27,4.08,-3.66,.075]}),\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:()=>{let i=yn("h",.36,.25,1.75,.21,1,3),t=["#8a5a34","#5a3a26","#c98a4a"],e=[];for(let n of[1,-1])for(let s=0;s<9;s++){let r=s/8;e.push(["body",nl(.1,.5+.42*Math.sin(r*2.6+.3),t[s%3],(.5-r*.02)*n,1.72-.3*Math.abs(r-.5),-.62-r*.5+.1,1.9+r*.25,.5*n,-.3*n)])}for(let n=0;n<12;n++){let s=n%2?1:-1,r=(n>>1)/5;e.push(["tail3",nl(.12,.95-r*.2,t[n%3],.03*s,2.02+r*.02,3.1+r*.62,1.45,.8*s*(1-r*.8),0)])}for(let n=0;n<7;n++)e.push(["head",nl(.06,.34-n*.02,t[(n+1)%3],n%2?.05:-.05,3.02-n*.1,-1.72+n*.11,.95+n*.1,0,0)]);for(let n of[1,-1])e.push(["h"+(n>0?"R":"L")+"3",Mn(.045,.24,"#2b2420",.28*n,.14,.1,-.9,0,0,-.5)]);return{hip:1.75,eat:.45,res:.046,paint:vn("#9a6236","#ead9b6","#4a2c1c",1.9,.6,"stripe",3.4,[-1.5,-2.6],"#b9824a"),legs:["h"],prims:[...$([[0,1.85,.85,.3,.85],[0,1.95,.2,.5,.84],[0,2.02,-.5,.5,.84],[0,2.2,-.95,.34,.86]],"body",.22),...$([[0,2.2,-.85,.33],[0,2.55,-1.25,.23],[0,2.86,-1.5,.21]],["neck","neck2"],.15),...$([[0,2.9,-1.55,.24,.85],[0,2.88,-1.95,.18,.8],[0,2.78,-2.5,.1,.8]],"head",.08),...$([[0,2.74,-1.65,.13],[0,2.66,-2.42,.055,1.2]],"jaw",.03),...Ou(.42,1.95,-.72,.85,.085),...$([[0,1.9,.65,.36,.85],[0,1.95,1.6,.17],[0,2,2.7,.1],[0,2.02,3.8,.04]],["tail","tail2","tail3"],.15),...i.out],bones:[["neck","body",[0,2.2,-.9]],["neck2","neck",[0,2.55,-1.25]],["head","neck2",[0,2.88,-1.52]],["jaw","head",[0,2.8,-1.65]],["tail","body",[0,1.9,.7]],["tail2","tail",[0,1.95,1.6]],["tail3","tail2",[0,2,2.7]],...i.bones],ex:[...i.ex,...e,...Mo(6,.13,.07,2.75,2.7,-1.95,-2.45,.09)],eye:["head",.175,3,-1.92,.06],roar:.5}},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:()=>{let i=yn("h",.27,.2,1.5,.14,1,3);return{hip:1.5,eat:.7,res:.05,paint:vn("#5f8a3c","#eee2a8","#2f4d24",1.6,.7,"stripe",4,[-1.2,-1.9],"#8bb04a"),legs:["h"],prims:[...$([[0,1.55,.7,.22,.85],[0,1.62,.1,.38,.84],[0,1.72,-.45,.34,.84]],"body",.16),...$([[0,1.75,-.4,.27],[0,2.1,-.75,.15],[0,2.45,-.92,.14]],["neck","neck2"],.1),...$([[0,2.48,-.95,.18,.85],[0,2.44,-1.3,.12,.8],[0,2.36,-1.72,.05]],"head",.06),...$([[0,2.36,-1.02,.09],[0,2.29,-1.64,.035]],"jaw",.02),...Ou(.27,1.65,-.45,.5,.055),...$([[0,1.55,.5,.26,.85],[0,1.6,1.4,.13],[0,1.7,2.4,.075],[0,1.85,3.5,.03]],["tail","tail2","tail3"],.1),...i.out],bones:[["neck","body",[0,1.75,-.45]],["neck2","neck",[0,2.1,-.75]],["head","neck2",[0,2.46,-.93]],["jaw","head",[0,2.4,-1.02]],["tail","body",[0,1.55,.55]],["tail2","tail",[0,1.6,1.4]],["tail3","tail2",[0,1.7,2.4]],...i.bones],ex:[...i.ex],eye:["head",.13,2.55,-1.22,.06]}},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:()=>{let i=yn("h",.4,.3,2.5,.235,1,3),t=[];for(let e of[1,-1])for(let n=0;n<7;n++)t.push(["body",nl(.1,.55+.3*Math.sin(n/6*3.1),n%2?"#7d6a52":"#c9b48c",.46*e,2.3,-.7-n*.07,1.95+n*.08,.5*e,-.3*e)]);for(let e=0;e<10;e++)t.push(["tail2",nl(.12,.8,e%2?"#7d6a52":"#c9b48c",.05*(e%2?1:-1),2.42,1.7+e*.12,1.5,.55*(e%2?1:-1),0)]);return{hip:2.5,eat:.72,res:.056,paint:vn("#b08a58","#f0e4c8","#6d4f30",2.5,.6,"stripe",2.4,[-1.9,-2.7],"#7ea2a8"),legs:["h"],prims:[...$([[0,2.55,1,.34,.85],[0,2.65,.3,.62,.84],[0,2.75,-.45,.6,.84],[0,2.95,-.95,.38,.85]],"body",.25),...$([[0,2.95,-.85,.37],[0,3.6,-1.35,.2],[0,4.35,-1.55,.16],[0,4.75,-1.68,.16]],["neck","neck2","neck3"],.16),...$([[0,4.82,-1.72,.2,.85],[0,4.8,-2.1,.16,.8],[0,4.68,-2.7,.075,1.1]],"head",.08),...$([[0,4.66,-1.8,.1],[0,4.58,-2.62,.045,1.2]],"jaw",.025),...Ou(.48,2.65,-.75,1.05,.09),...$([[0,2.6,.8,.42,.85],[0,2.55,1.8,.22],[0,2.5,2.9,.12],[0,2.5,4,.04]],["tail","tail2","tail3"],.18),...i.out],bones:[["neck","body",[0,2.95,-.9]],["neck2","neck",[0,3.6,-1.35]],["neck3","neck2",[0,4.35,-1.55]],["head","neck3",[0,4.78,-1.7]],["jaw","head",[0,4.7,-1.8]],["tail","body",[0,2.6,.85]],["tail2","tail",[0,2.55,1.8]],["tail3","tail2",[0,2.5,2.9]],...i.bones],ex:[...i.ex,...t],eye:["head",.165,4.92,-2.02,.075]}},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.48,.35,1.95,.34,1,3),t=[];for(let e=0;e<11;e++){let n=-1.9+e/10*3.8;t.push(["head",Mn(.075,.2,"#e2cfa6",Math.sin(n)*.36,2.98,-1.6+Math.cos(n)*.36,1.2*Math.cos(n),0,-1.2*Math.sin(n))])}for(let e=0;e<6;e++)t.push(["head",Mn(.05,.14,"#e2cfa6",e%2?.1:-.1,2.98,-2.22-(e>>1)*.1,-.4)]);return{hip:1.95,eat:.5,res:.054,paint:(e=>(n,s,r,o,a,l)=>{let c=e(n,s,r,o,a,l);return r<-1.2&&s>3?c.lerp(Ct("#d2553a"),ft(3.02,3.2,s)*.85):c})(vn("#5d7a58","#e2d3a4","#33482f",1.95,.6,"spot",2.6)),legs:["h"],prims:[...$([[0,1.95,1,.38,.9],[0,2.05,.3,.68,.88],[0,2.12,-.45,.62,.88],[0,2.35,-.95,.4]],"body",.28),...$([[0,2.3,-.8,.4],[0,2.65,-1.2,.3],[0,2.85,-1.45,.3]],["neck","neck2"],.18),...$([[0,2.95,-1.5,.34,.95],[0,2.86,-1.95,.28,.9],[0,2.72,-2.4,.15,.95]],"head",.1),{a:[0,3.04,-1.52],b:[0,3,-1.86],ra:.37,rb:.33,w:1,k:.16,bone:"head"},...$([[0,2.68,-1.6,.18,1.1],[0,2.58,-2.32,.08,1.3]],"jaw",.04),...Ou(.5,2.05,-.72,.7,.085),...$([[0,1.95,.8,.46,.9],[0,1.95,1.8,.26],[0,1.98,2.8,.14],[0,2.02,3.7,.05]],["tail","tail2","tail3"],.2),...i.out],bones:[["neck","body",[0,2.3,-.85]],["neck2","neck",[0,2.65,-1.2]],["head","neck2",[0,2.88,-1.45]],["jaw","head",[0,2.75,-1.6]],["tail","body",[0,1.95,.85]],["tail2","tail",[0,1.95,1.8]],["tail3","tail2",[0,1.98,2.8]],...i.bones],ex:[...i.ex,...t],eye:["head",.27,2.93,-2,.075]}},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=yn("h",.62,.9,2,.46,1,3),t=Array.from({length:15},(n,s)=>{let r=s/14,o=1.9-r*3.5,a=2.35*Math.pow(Math.sin(Math.PI*(.08+r*.88)),.62);return{a:[0,2.9,o],b:[0,3+a,o+.12],ra:.5,rb:.34,w:.24,k:.22,bone:"body"}}),e=vn("#3f6467","#d8c79c","#22393d",2.4,.5,"stripe",1.5,[-3.4,-5.2],"#5d7f78");return{hip:2,eat:.34,res:.086,paint:(n,s,r,o,a,l)=>{let c=e(n,s,r,o,a,l),u=ft(3.35,3.9,s)*ft(-2.1,-1.7,r)*(Math.abs(n)<.34?1:0);return u?c.lerp(Ct("#c8452e").lerp(Ct("#f0a03c"),ft(.45,.65,Math.sin(r*5.4)*.5+.5)*.9),u):c},legs:["h"],prims:[...$([[0,2.3,2.2,.6,.9],[0,2.45,1,.95,.88],[0,2.5,-.4,1,.88],[0,2.75,-1.6,.72,.88]],"body",.4),...t,...$([[0,2.75,-1.4,.68],[0,3.3,-2.35,.42],[0,3.85,-3,.38]],["neck","neck2"],.28),...$([[0,3.92,-3.05,.42,.85],[0,3.86,-3.7,.32,.75],[0,3.66,-4.5,.19,.85],[0,3.55,-5.3,.19,.95]],"head",.12),...$([[0,3.62,-3.15,.24],[0,3.42,-4.3,.12,1.05],[0,3.32,-5.2,.12,1.15]],"jaw",.05),Xe(0,4.2,-3.75,.14,"head",.12),...Ke(n=>[...$([[.62*n,2.5,-1.5,.26],[.84*n,1.85,-1.35,.17]],"body",.15),...$([[.84*n,1.85,-1.35,.17],[.72*n,1.35,-2,.12]],"body",.08),...[-.5,0,.5].flatMap(s=>$([[.72*n,1.35,-2,.075],[(.7+s*.22)*n,1.08,-2.35,.035]],"body",.04))]),...$([[0,2.35,1.9,.75,.85],[0,2.2,3.4,.46,.8],[0,2.15,5.2,.26,.7],[0,2.2,7.2,.07]],["tail","tail2","tail3"],.35),...Array.from({length:8},(n,s)=>{let r=s/7,o=3.4+r*3.6,a=.95*Math.sin(Math.PI*(.12+r*.82));return{a:[0,2.25,o],b:[0,2.3+a,o+.15],ra:.28,rb:.2,w:.3,k:.2,bone:o<5.2?"tail2":"tail3"}}),...i.out],bones:[["neck","body",[0,2.75,-1.5]],["neck2","neck",[0,3.3,-2.35]],["head","neck2",[0,3.88,-3]],["jaw","head",[0,3.7,-3.2]],["tail","body",[0,2.35,2]],["tail2","tail",[0,2.2,3.4]],["tail3","tail2",[0,2.15,5.2]],...i.bones],ex:[...i.ex,...Mo(11,.2,.16,3.62,3.4,-3.8,-5.35,.2),...Mo(9,.15,.13,3.5,3.4,-3.95,-5.2,.14,"jaw",1)],eye:["head",.29,4.08,-3.62,.085],roar:.45}},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:()=>{let i=yn("h",.8,1.5,2.75,.46,1,3),t=yn("f",.75,-1.35,2.35,.4,0,4),e=[];for(let n=0;n<22;n++){let s=1.6+n*.27;e.push([s<3.4?"tail":s<6?"tail2":"tail3",Mn(.07,.3,"#a08a5e",0,s<3.4?Me(3.95,3.35,(s-1.6)/1.8):Me(3.35,2.6,(s-3.4)/4.2),s,.3)])}return{hip:2.75,eat:.3,whip:1,res:.098,paint:vn("#8c7a52","#dccfa6","#54472e",2.9,.4,"stripe",1.3,[-6,-8.5],"#a08c5c"),legs:["h","f"],prims:[...$([[0,3,2.2,.75],[0,3.2,1.2,1.15,.98],[0,3.15,-.1,1.22,1],[0,3.05,-1.4,.95,.98]],"body",.5),...$([[0,3.15,-1.3,.86],[0,3.6,-3,.5],[0,4.2,-5,.34],[0,4.75,-6.7,.26],[0,4.95,-7.4,.24]],["neck","neck2","neck3","neck4"],.35),...$([[0,4.98,-7.45,.27,.95],[0,4.88,-7.95,.25,.95],[0,4.7,-8.45,.17,1.2]],"head",.12),...$([[0,4.72,-7.7,.15],[0,4.58,-8.4,.08,1.7]],"jaw",.05),...$([[0,3.05,1.9,.82],[0,2.95,3.4,.5],[0,2.4,6,.22],[0,2.1,8.6,.11],[0,2.3,11.4,.1]],["tail","tail2","tail3","tail4"],.35),...i.out,...t.out],bones:[["neck","body",[0,3.15,-1.4]],["neck2","neck",[0,3.6,-3]],["neck3","neck2",[0,4.2,-5]],["neck4","neck3",[0,4.75,-6.7]],["head","neck4",[0,4.96,-7.4]],["jaw","head",[0,4.8,-7.7]],["tail","body",[0,3.05,2]],["tail2","tail",[0,2.95,3.4]],["tail3","tail2",[0,2.4,6]],["tail4","tail3",[0,2.1,8.6]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e],eye:["head",.235,5.02,-7.9,.08]}},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Fu([["fl",.75,.1,-.9,2.1,.36,.9],["hl",.7,.1,1.7,1.7,.32,.9]]);return{swim:1,res:.078,paint:vn("#2f7f86","#e6e2c4","#1d5058",.25,.9,"spot",1.7),legs:[],prims:[...$([[0,.1,2.5,.5,1.1],[0,.22,1.2,.95,1.25],[0,.25,-.2,.98,1.3],[0,.25,-1.4,.62,1.1]],"body",.4),...$([[0,.28,-1.2,.56],[0,.5,-3,.36],[0,.8,-5,.27],[0,1.1,-6.9,.22],[0,1.25,-8,.2]],["neck","neck2","neck3","neck4"],.25),...$([[0,1.27,-8.05,.24],[0,1.24,-8.45,.22,1],[0,1.12,-9.05,.1,1.2]],"head",.1),...$([[0,1.08,-8.3,.13,1.2],[0,1,-8.98,.06,1.6]],"jaw",.04),...i.out,...$([[0,.1,2.3,.42],[0,.05,3.6,.2],[0,.1,4.6,.05]],"tail",.2)],bones:[["neck","body",[0,.28,-1.3]],["neck2","neck",[0,.5,-3]],["neck3","neck2",[0,.8,-5]],["neck4","neck3",[0,1.1,-6.9]],["head","neck4",[0,1.26,-8]],["jaw","head",[0,1.14,-8.25]],["tail","body",[0,.1,2.4]],...i.bones],ex:[...Mo(6,.13,.07,1.09,1.05,-8.5,-9,.13)],eye:["head",.21,1.36,-8.5,.065]}},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Fu([["fl",.8,-.25,-1.9,2,.5,.9],["hl",.55,-.2,1.7,1.5,.4,.8]]);return{swim:1,big:1,res:.094,paint:vn("#1f5c78","#eef0e2","#123a50",.05,1,"stripe",1.5),legs:[],prims:[...$([[0,0,2.2,.55,.9],[0,.05,.9,.95,1],[0,.05,-.8,1.1,1.05],[0,.05,-2.4,.9,1]],"body",.45),...$([[0,.05,-2.2,.85],[0,.08,-3.4,.72,1]],"neck",.3),...$([[0,.14,-3.4,.72,.95],[0,.16,-4.3,.58,.92],[0,.06,-5.4,.32,.95],[0,0,-6.2,.16,1]],"head",.16),...$([[0,-.3,-3.6,.42,1.1],[0,-.42,-5,.22,1.3],[0,-.36,-6.05,.11,1.4]],"jaw",.06),...i.out,...$([[0,0,1.9,.62,.85],[0,-.02,3.6,.42,.75],[0,.05,5.4,.26,.65],[0,-.35,7.4,.07]],["tail","tail2","tail3"],.3),...$([[0,.1,5.6,.24,.4],[0,1,6.7,.1,.4]],"tail3",.25),...Array.from({length:5},(t,e)=>({a:[0,-.05-e*.07,5.5+e*.35],b:[0,-.5-e*.06,5.9+e*.35],ra:.22,rb:.1,w:.35,k:.15,bone:"tail3"}))],bones:[["neck","body",[0,.05,-2.3]],["head","neck",[0,.1,-3.4]],["jaw","head",[0,-.1,-3.7]],["tail","body",[0,0,2]],["tail2","tail",[0,0,3.6]],["tail3","tail2",[0,.05,5.4]],...i.bones],ex:[...Mo(10,.42,.16,-.1,-.08,-4.4,-6.1,.26),...Mo(9,.36,.14,-.22,-.26,-4.5,-5.95,.2,"jaw",1)],eye:["head",.54,.34,-4.25,.12],roar:.5}},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=Fu([["fl",.5,-.25,-1.2,1.35,.34,.8],["hl",.32,-.2,1.1,.7,.2,.5]]);return{swim:1,fish:1,res:.054,paint:vn("#3a6fb0","#f2f1e6","#24487c",.05,1.1,"stripe",1.2),legs:[],prims:[...$([[0,0,2,.28,.85],[0,.05,.9,.6,.9],[0,.08,-.4,.78,.92],[0,.05,-1.5,.6,.95]],"body",.35),...$([[0,.05,-1.4,.58,.95],[0,.04,-2,.42,.92],[0,0,-2.6,.15,.9],[0,-.02,-3.7,.06]],"head",.16),...$([[0,-.2,-2,.22],[0,-.14,-2.7,.085],[0,-.12,-3.6,.035]],"jaw",.03),...Array.from({length:4},(t,e)=>({a:[0,.6,-.45+e*.16],b:[0,1.38-e*.12,.15+e*.16],ra:.2,rb:.07,w:.4,k:.14,bone:"body"})),...i.out,...$([[0,0,1.8,.3,.8],[0,0,2.9,.15,.7]],"tail",.18),...$([[0,0,2.8,.17,.45],[0,.75,3.55,.14,.4],[0,1.2,3.9,.05,.5]],"tail2",.14),...$([[0,0,2.8,.17,.45],[0,-.7,3.5,.14,.4],[0,-1.1,3.85,.05,.5]],"tail2",.14)],bones:[["head","body",[0,.05,-1.5]],["jaw","head",[0,-.1,-2]],["tail","body",[0,0,1.6]],["tail2","tail",[0,0,2.8]],...i.bones],ex:[],eye:["head",.36,.16,-2.05,.15]}},\uC544\uB974\uCF08\uB860:()=>{let i=Fu([["fl",1,0,-1,2.1,.34,.9],["hl",.8,0,1.4,.95,.3,.7]]),t=vn("#4f8a5a","#f0e2b0","#2f5a3c",.1,1,"spot",1.8);return{swim:1,turtle:1,res:.07,paint:(e,n,s,r,o,a)=>{let l=t(e,n,s,r,o,a);if(n>.12&&Math.abs(s)<2.3&&Math.abs(e)<1.5){let c=Math.abs(e)*1.5,u=s*1.25+Math.floor(c)%2*.5,h=Math.min(Math.abs(c-Math.round(c)),Math.abs(u-Math.round(u)));l.copy(Ct("#a8662f")).lerp(Ct("#e2a552"),ft(.05,.32,h)).multiplyScalar(.85+.3*Re(e*3,s*3))}return l},legs:[],prims:[{a:[0,.2,-.95],b:[0,.2,1.05],ra:1.15,rb:.92,w:1.32,flat:.62,k:.25,bone:"body"},...$([[0,.15,-1.6,.46],[0,.22,-2.4,.4]],"neck",.2),...$([[0,.25,-2.45,.44],[0,.2,-2.95,.32,.9],[0,.06,-3.35,.15,.8]],"head",.12),...$([[0,-.02,-2.6,.24],[0,-.1,-3.2,.1]],"jaw",.05),...i.out,...$([[0,.05,1.8,.2],[0,0,2.7,.05]],"tail",.12)],bones:[["neck","body",[0,.15,-1.7]],["head","neck",[0,.22,-2.45]],["jaw","head",[0,.1,-2.6]],["tail","body",[0,.05,1.8]],...i.bones],ex:[],eye:["head",.37,.36,-2.78,.095]}}},Mb={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:[1.5,-4.05,1.63,-2.75,.6],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[10.5,-6.7,10.64,-5.35,.5],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:[1.415,-3.85,1.51,-2.95,.35],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:[3.65,-4.2,3.76,-2.95,.45],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[1.02,-3.3,1.14,-2.35,.7],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[5.17,-5.2,5.33,-2.95,.75],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[3.745,-4.7,3.82,-3.5,.35],\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:[3.65,-4.2,3.76,-2.95,.45],\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:[2.7,-2.75,2.79,-1.85,.3],\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:[2.315,-1.85,2.4,-1.2,.18],\uAC08\uB9AC\uBBF8\uBB34\uC2A4:[4.61,-2.9,4.71,-2,.26],\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[2.64,-2.65,2.74,-1.85,.4],\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[3.43,-5.6,3.68,-3.6,.4],\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:[4.62,-8.75,4.78,-7.95,.4],\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:[1.05,-9.3,1.13,-8.5,.3],\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:[-.17,-6.5,-.14,-4.1,.7],\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[-.085,-3.9,-.1,-2.3,.2],\uC544\uB974\uCF08\uB860:[-.01,-3.6,.06,-2.75,.35]},bb=Object.keys(vg),pd={\uD504\uD14C\uB77C\uB178\uB3C8:()=>je([...$([[0,0,1.2,.12],[0,0,.6,.3],[0,.05,-.35,.42],[0,.2,-1.05,.24],[0,.42,-1.6,.25]],0,.2),...$([[0,.42,-1.65,.24,.85],[0,.38,-2.2,.13,.8],[0,.25,-3.4,.03]],0,.1),...$([[0,.5,-1.6,.13,.5],[0,.95,-1,.1,.5],[0,1.2,-.3,.03,.6]],0,.1),...Ke(i=>[Xe(.16*i,.52,-1.74,.1,0,.06),...$([[.15*i,-.05,.8,.13],[.2*i,-.12,1.6,.05]],0,.08)])],.045,(i,t,e,n,s)=>{let r=Re(e*2,t*2);return e<-2?Ct("#d9a04c").multiplyScalar(.8+r*.4):t>.62?Ct("#2f8f8a").lerp(Ct("#e0733a"),ft(.8,1.2,t)):Ct("#e6cfa4").lerp(Ct("#a8623a"),ft(-.4,.3,s+(r-.5)))}),\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:()=>je([...$([[0,0,1,.1],[0,0,.5,.27],[0,.04,-.35,.36],[0,.16,-.95,.22]],0,.18),...$([[0,.18,-.9,.22],[0,.42,-1.9,.13],[0,.62,-2.8,.13]],0,.12),...$([[0,.66,-2.8,.2,.8],[0,.62,-3.4,.14,.75],[0,.42,-5.1,.025]],0,.1),...$([[0,.78,-2.95,.1,.45],[0,1.12,-2.55,.06,.45]],0,.08),...Ke(i=>[Xe(.13*i,.74,-2.95,.08,0,.05),...$([[.14*i,-.05,.7,.12],[.2*i,-.12,1.9,.045]],0,.08)])],.042,(i,t,e,n,s)=>{let r=Re(e*2,t*2);return e<-3.15?Ct("#e6b45a").lerp(Ct("#c8542e"),ft(-3.6,-4.8,e)*.7).multiplyScalar(.8+r*.4):t>.86?Ct("#d8432f"):Ct("#f4efe0").lerp(Ct("#4c5c78"),ft(-.35,.3,s+(r-.5))).lerp(Ct("#f6f0de"),e<-1&&e>-2.6?.5:0)})},Bu=(i,t,e,n,s,r,o)=>{let a=Math.hypot(t-s,e-r);return Math.abs(i)>n&&a<o?a<o*.55?"#101418":"#ffffff":0},Tn=(i,t,e,n,s=.16)=>({a:i,b:t,ra:e,rb:n,w:s,k:.06,bone:0}),md={\uC5F4\uB300\uC5B4:()=>je([{a:[0,0,-.35],b:[0,0,.3],ra:.62,rb:.5,w:.34,k:.1,bone:0},Tn([0,.5,0],[0,1.05,.62],.2,.06),Tn([0,-.5,0],[0,-1,.62],.2,.06),Tn([0,0,.75],[0,.3,1.15],.14,.12),Tn([0,0,.75],[0,-.3,1.15],.14,.12),{a:[0,-.05,-.85],b:[0,-.06,-1.05],ra:.16,rb:.08,w:.6,k:.15,bone:0}],.05,(i,t,e)=>{let n=Bu(i,t,e,.06,.14,-.68,.13);return n?Ct(n):Math.sin(e*7.2+.4)>.25&&e<.6?Ct("#22252e"):Ct("#ffd21f").lerp(Ct("#fff6d8"),ft(-.3,.5,-e))}),\uD770\uB3D9\uAC00\uB9AC:()=>je([{a:[0,0,-.5],b:[0,0,.45],ra:.42,rb:.3,w:.55,k:.1,bone:0},{a:[0,0,-.6],b:[0,-.02,-.85],ra:.3,rb:.2,w:.7,k:.1,bone:0},Tn([0,.32,-.2],[0,.42,.4],.16,.12),Tn([0,-.3,.15],[0,-.42,.4],.12,.08),Tn([0,0,.8],[0,0,1.15],.16,.26),...Ke(i=>[Tn([.2*i,-.05,-.2],[.5*i,-.1,.05],.12,.14,.8)])],.045,(i,t,e)=>{let n=Bu(i,t,e,.06,.1,-.74,.11);if(n)return Ct(n);let s=[-.45,.12,.68].map(o=>Math.abs(e-o+t*t*.25)),r=Math.min(...s);return r<.1?Ct("#ffffff"):r<.15||e>1.22?Ct("#1c1c22"):Ct("#ff6a1f")}),\uD30C\uB791\uB3D4:()=>je([{a:[0,0,-.4],b:[0,0,.5],ra:.5,rb:.3,w:.36,k:.1,bone:0},{a:[0,-.02,-.7],b:[0,-.05,-.95],ra:.24,rb:.1,w:.6,k:.12,bone:0},Tn([0,.42,-.3],[0,.42,.6],.14,.1),Tn([0,-.4,-.05],[0,-.38,.6],.12,.09),Tn([0,.02,.95],[0,.42,1.35],.12,.06),Tn([0,-.02,.95],[0,-.42,1.35],.12,.06),Tn([0,0,.6],[0,0,1.05],.16,.14,.3)],.045,(i,t,e)=>{let n=Bu(i,t,e,.06,.12,-.68,.11);if(n)return Ct(n);if(e>.85)return Ct("#ffd52a");let s=Math.hypot((e-.12)*.8,t-.14);return s>.26&&s<.42&&e>-.4?Ct("#10163a"):Ct("#1f7bff").lerp(Ct("#58b6ff"),ft(.1,-.5,t))}),\uBD84\uD64D\uCE58:()=>je([{a:[0,0,-.55],b:[0,0,.5],ra:.3,rb:.2,w:.5,k:.1,bone:0},Tn([0,.22,-.1],[0,.5,.35],.14,.05),Tn([0,-.2,.1],[0,-.42,.4],.11,.05),Tn([0,0,.7],[0,.5,1.45],.13,.03),Tn([0,0,.7],[0,-.5,1.45],.13,.03)],.042,(i,t,e)=>{let n=Bu(i,t,e,.05,.07,-.62,.09);return n?Ct(n):Ct("#ff5fb0").lerp(Ct("#a44cff"),ft(-.2,.5,e)).lerp(Ct("#ffd36a"),ft(.9,1.4,e))}),\uC554\uBAA8\uB098\uC774\uD2B8:()=>{let i=[];for(let n=0;n<30;n++){let s=n/29,r=s*12.2+.3,o=.1+s*s*.72,a=.05+s*s*.3;i.push([0,Math.sin(r)*o,Math.cos(r)*o,a,.95])}let t=i[i.length-1],e=Array.from({length:8},(n,s)=>{let r=s/8*6.283;return $([[Math.cos(r)*.13,t[1]+.05+Math.sin(r)*.13,t[2]-.1,.07],[Math.cos(r)*.24,t[1]+.3+Math.sin(r)*.2,t[2]-.75,.02]],0,.06)[0]});return je([...$(i,0,.02),...e],.045,(n,s,r)=>{let o=Math.hypot(s,r),a=Math.atan2(s,r);return o>1.13?Ct("#ffb3a0"):(Math.sin(a*11)>.1?Ct("#e2873c"):Ct("#fff0cf")).multiplyScalar(.9)})}},bo=Object.keys(md),gd=[...bb,...Object.keys(pd)];function yg(i){if(pd[i]||md[i])return{geo:(pd[i]||md[i])()};let t=vg[i]();{let[_,m,x,y,b]=Mb[i],S=t.res*1.05;t.prims.push({a:[0,_,m],b:[0,x,y],ra:S*1.15,rb:S*.8,w:b/S,k:.02,cut:!0,bone:"head"})}t.bones=[["body",null,[0,0,0]],...t.bones];let e={geo:je(t.prims,t.res,t.paint,t.bones),low:je(t.prims,t.res*2.3,t.paint,t.bones)},n=_=>t.bones.findIndex(m=>m[0]===_),s=(_,m)=>{let x=_.index?_.toNonIndexed():_,y=x.attributes.position.count,b=new Float32Array(y*4),S=new Uint16Array(y*4);for(let R=0;R<y;R++)b[R*4]=1,S[R*4]=n(m);for(let R of Object.keys(x.attributes))["position","normal","color"].includes(R)||x.deleteAttribute(R);return x.setAttribute("skinIndex",new Ne(S,4)),x.setAttribute("skinWeight",new Ne(b,4)),x};t.ex.length&&(e.horn=wn(t.ex.map(([_,m])=>s(m,_))));let[r,o,a,l,c]=t.eye;e.eyes=wn([1,-1].map(_=>{let m=zu(c);return m.rotateY(_>0?.28:Math.PI-.28),m.translate(o*_,a,l),s(m,r)}));let{prims:u,paint:h,ex:f,eye:d,...p}=t;return e.meta=p,e}var Mg=i=>{let t={};for(let e in i)if(i[e].a){let n=t[e]=new Te;for(let s in i[e].a)n.setAttribute(s,new Ne(...i[e].a[s]));i[e].i&&n.setIndex(new Ne(i[e].i,1))}else t[e]=i[e];return t};var bg=(i,t,e)=>new U(i,t,e),Sb=ge("SKIN",{scale:.72}),Gu=ge("SKIN",{scale:1.15}),Ag=ge("HORN"),So=ge("CARD",{roughness:.08,envMapIntensity:1.6});So.customProgramCacheKey=()=>"eye";{let i=So.onBeforeCompile;So.onBeforeCompile=t=>{i(t),t.fragmentShader=t.fragmentShader.replace("rgh = .78;","rgh = .06;").replace(/\{ float bk[^}]*\}/,"")}}var wo={},Rg={},xd=[],To=[...gd,...bo],Cg=i=>wo[i].geo;function Ig(){let i=[...gd,...bo].sort((r,o)=>/사우루스|톱스/.test(o)-/사우루스|톱스/.test(r)),t=new Set(i),e={};for(let r of i)Rg[r]=new Promise(o=>e[r]=o);let n=(r,o)=>{t.has(r)&&(t.delete(r),wo[r]=o,e[r]())},s=()=>{for(let r of xd)r.terminate();xd=[],(async()=>{for(let r of[...t])n(r,yg(r)),await new Promise(o=>setTimeout(o))})()};try{let r=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",o=0;for(let a=0;a<We((navigator.hardwareConcurrency||4)-1,1,5);a++){let l=new Worker("grow.js"+(r?"?"+r:""));xd.push(l);let c=()=>{o<i.length?l.postMessage(i[o++]):l.terminate()};l.onmessage=u=>{n(u.data[0],Mg(u.data[1])),c()},l.onerror=u=>{u.preventDefault(),s()},c()}}catch{s()}}var Pg=i=>Rg[i];function Wu(i){let t=wo[i];if(!t.low)return wb(i,t);let e=new De,n={},s=[],r=t.meta,o=m=>r.bones.find(x=>x[0]===m)[2];for(let[m,x,y]of r.bones){let b=new Qr,S=x?o(x):[0,0,0];b.position.set(y[0]-S[0],y[1]-S[1],y[2]-S[2]),n[m]=b,s.push(b),x&&n[x].add(b)}let a=new nr(t.geo,Sb);a.add(n.body),a.updateMatrixWorld(!0);let l=new ba(s),c=[a];t.horn&&c.push(new nr(t.horn,Ag)),c.push(new nr(t.eyes,So));for(let m of c)m.bind(l,a.matrixWorld),m.frustumCulled=!1,e.add(m);let u=c[c.length-1];a.castShadow=a.receiveShadow=!0,t.horn&&(c[1].castShadow=!0),e.userData.lod=m=>{let x=m?t.low:t.geo;a.geometry!==x&&(a.geometry=x),u.visible=!m,a.castShadow=!m};let h=r.legs.flatMap((m,x)=>["R","L"].map((y,b)=>[n[m+y],n[m+y+"2"],n[m+y+"3"],(r.legs.length>1?x*.5:0)*Math.PI+b*Math.PI,m==="h"])),f=["neck","neck2","neck3","neck4"].filter(m=>n[m]),d=["tail","tail2","tail3","tail4"].filter(m=>n[m]),p=r.eat||0,_=f.length||1;return e.userData.hip=r.hip||1,e.userData.meta=r,e.userData.anim=(m,x)=>{let y=x.ph,b=x.k||0,S=x.roar||0,R=x.swing||0;if(r.swim){let g=r.fish?1:r.big?.75:.3,v=y*(r.turtle?.6:1);n.body.rotation.y=r.turtle?0:Math.sin(v)*.06*g,d.forEach((E,M)=>{n[E].rotation.y=Math.sin(v-.8-M*.75)*(.16+M*.1)*g});for(let[E,M,C]of[["fl",1,0],["hl",.8,1.4]])for(let[D,L]of[["R",1],["L",-1]])if(n[E+D]){let F=r.fish||r.big?.16:r.turtle?.6:.42;n[E+D].rotation.z=L*(Math.sin(v-C)*F*M+.05),n[E+D].rotation.x=Math.cos(v-C)*F*.5*M}f.forEach((E,M)=>{n[E].rotation.y=Math.sin(m*.8-M*.6)*.09,n[E].rotation.x=Math.sin(m*.6-M*.5)*.05+S*.08}),n.head.rotation.y=Math.sin(m*.8-2)*.1,n.jaw.rotation.x=-(.03+S*(r.roar||.4)),n.body.position.y=Math.sin(v)*(r.turtle?.12:.04);return}for(let[g,v,E,M,C]of h){let D=Math.sin(y+M)*.46*b,L=Math.max(0,Math.cos(y+M))*.75*b*(C?-1:1);g.rotation.x=D+(C?-L*.3:-L*.35),v.rotation.x=L,E.rotation.x=-(g.rotation.x+L)*.7}n.body.position.y=b*Math.abs(Math.sin(y))*.09,n.body.rotation.z=Math.sin(y)*.025*b,n.body.rotation.x=Math.sin(y*2)*.012*b-(x.dip||0);let w=x.eat||0;f.forEach((g,v)=>{n[g].rotation.x=Math.sin(m*1.3-v*.6)*.045+S*(r.roar?.1:.14)-w*p*(1.6/_)-(x.dip||0)*.1,n[g].rotation.y=Math.sin(m*.7-v*.5)*.1*(1-w*.4)+(x.look||0)/_}),n.head.rotation.x=Math.sin(m*1.3+1)*.05+S*.12-(b?Math.sin(y*2)*.02:0)+w*p*.3,n.head.rotation.y=Math.sin(m*.9)*.1,n.jaw.rotation.x=-(.03+Math.max(0,Math.sin(m*1.1))*.04+w*Math.max(0,Math.sin(m*5))*.12+S*(r.roar||.35)),d.forEach((g,v)=>{n[g].rotation.y=Math.sin(m*1.9-v*.8)*(.12+v*.05)*(r.whip?.6:1)+R*Math.sin(m*7-v*.7)*(.32+v*.1),n[g].rotation.x=Math.sin(m*1.1-v)*.04+(x.dip||0)*.8/d.length})},e.userData.anim(0,{ph:0}),e}function Lg(i){let t=wo[i],e=[];if(t.low)for(let a of[t.low,t.horn].filter(Boolean)){let l=a.attributes.position,c=a.index,u=c?c.count:l.count;for(let h=0;h<u;h++){let f=c?c.getX(h):h;e.push(l.getZ(f),l.getY(f))}}else return null;let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a=0;a<e.length;a+=2)n=Math.min(n,e[a]),s=Math.max(s,e[a]),r=Math.min(r,e[a+1]),o=Math.max(o,e[a+1]);return{T:e,z0:n,z1:s,y0:r,y1:o}}var sl=i=>{let t=wo[i].geo;t.computeBoundingBox();let e=t.boundingBox;return wo[i].low?e.max.z-e.min.z:11.6};function Sg(i,t,e,n,s,r,o){let a=[],l=[],c=[],u=Ct(r),h=Ct(o),f=10;for(let p=0;p<=s;p++){let _=p/s,m=e(_),x=n(_);for(let y=0;y<=f;y++){let b=y/f;a.push(_*t*i,m[1]*(1-b)+x[1]*b-Math.sin(b*Math.PI)*.1*(1-_*.5),Me(m[0],x[0],b));let S=u.clone().lerp(h,ft(.5,1,b)*.8+_*.15).multiplyScalar(.8+.3*ln(_*9,b*5)-(Math.abs(Math.sin(_*t*2.6+b*1.5))<.13?.18:0));l.push(S.r,S.g,S.b)}}for(let p=0;p<s;p++)for(let _=0;_<f;_++){let m=p*(f+1)+_;c.push(m,m+1,m+f+1,m+1,m+f+2,m+f+1)}let d=new Te;return d.setAttribute("position",new Yt(a,3)),d.setAttribute("color",new Yt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var vd=ge("SKIN",{scale:.9,side:ke}),wg;function Vu(i,t=vd){wg||={};let e=wg[i]||=(()=>{let o=()=>Ct("#a8623a");return{mi:Sg(i,2.2,a=>[-.5-.4*Math.sin(a*1.57),.06],a=>[1.05-.3*a-.22*Math.sin(a*Math.PI),0],14,"#b06a40","#e2b078"),mo:Sg(i,3.6,a=>[-.9+a*a*1.35,.04],a=>[.75-.38*Math.sin(a*3)+a*a*-.24,0],18,"#b06a40","#8c4a2c"),bi:je($([[0,.04,-.45,.2],[1.1*i,.1,-.82,.13],[2.2*i,.06,-.9,.12]],0,.1),.035,o),bo:je([...$([[0,0,-.9,.12],[1.3*i,.03,-.74,.07],[3.55*i,.03,.42,.015]],0,.05),...[0,1,2].flatMap(a=>$([[.05*i,0,-.92,.045],[(.05+a*.12)*i,-.06,-1.16+a*.04,.02]],0,.03))],.03,o)}})(),n=new De,s=new De,r=(o,a)=>{let l=new oe(o,a);return l.castShadow=!0,l.frustumCulled=!1,l};return s.position.set(2.2*i,.05,0),s.add(r(e.mo,t),r(e.bo,Gu)),n.add(r(e.mi,t),r(e.bi,Gu),s),{g:n,flap(o,a=1){let l=Math.sin(o);n.rotation.z=i*(l*.4*a+.08),s.rotation.z=i*(Math.sin(o-.9)*.46*a-.12)}}}var Tg=ge("SKIN",{scale:.9,side:ke,color:"#8fa2c4"});function wb(i,t){let e=i==="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",n=new De,s=new oe(t.geo,Gu);s.castShadow=!0,n.add(s),t.eye||=zu(e?.06:.07);for(let l of[1,-1]){let c=new oe(t.eye,So);c.position.set(...e?[.19*l,.75,-2.99]:[.23*l,.53,-1.78]),l<0&&(c.rotation.y=Math.PI),s.add(c)}let r=Vu(-1,e?Tg:vd),o=Vu(1,e?Tg:vd);r.g.position.x=-.25,o.g.position.x=.25,n.add(r.g,o.g);let a=e?2.2:4.4;return n.userData.anim=l=>{let c=.4+.6*ft(-.2,.6,Math.sin(l*.5));r.flap(l*a,c),o.flap(l*a,c),s.position.y=-Math.sin(l*a)*.12*c},n.userData.hip=1,n}var _d={},UE=ge("CLOTH"),Eg=ge("CLOTH",{roughness:.6}),Tb=ge("BARK",{});function Eb(i){let t=i?"f":"r";if(_d[t])return _d[t];let e=0,n=[...$([[0,-.35,1.3,.95,1.05],[0,-.2,.3,.92,1],[0,.1,-.55,.72,.92],[0,.42,-1.3,.5,.92],[0,.78,-2,.4,.95]],0,.3),...$([[0,.86,-2.1,.4,1],[0,.98,-2.6,.42,1.08],[0,.86,-3.2,.32,1.1],[0,.74,-3.85,.2,1.25]],0,.14),...Ke(l=>[Xe(.36*l,1.27,-2.72,.19,0,.1),...$([[.3*l,1.32,-2.55,.1],[.34*l,1.24,-3.05,.05]],0,.07),Xe(.4*l,.82,-2.45,.24,0,.16),Xe(.13*l,.93,-3.8,.09,0,.06),...$([[.75*l,-.35,.2,.55],[.62*l,-.3,-.5,.35]],0,.3)])],s=[...$([[0,-.35,1.2,.8,1.05],[0,-.22,.2,.82,1.05],[0,.06,-.7,.6,.95],[0,.34,-1.5,.36],[0,.58,-2.2,.3]],0,.25),...$([[0,.62,-2.3,.33,.95],[0,.6,-2.85,.26,.95],[0,.42,-3.6,.14,.9],[0,.2,-4.9,.025]],0,.1),...$([[0,.82,-2.5,.16,.5],[0,1.18,-2.1,.13,.45],[0,1.4,-1.6,.04,.6]],0,.1),...Ke(l=>[Xe(.25*l,.78,-2.6,.13,0,.07),Xe(.55*l,-.1,-.6,.34,0,.25)])],r=i?(l,c,u,h,f)=>{let d=Re(u*2+3,l*2);return u<-3?Ct("#d9a04c").multiplyScalar(.75+d*.5):c>.95&&u<-1.4?Ct("#2f8f8a").lerp(Ct("#e0733a"),ft(1.1,1.4,c)):Ct("#e0c795").lerp(Ct("#9c5834"),ft(-.5,.2,f+(d-.5))).lerp(Ct("#5d2f1c"),Hu.stripe(u,l,4)*.5*ft(.2,.8,f))}:(l,c,u,h,f)=>{let d=Re(u*1.8+3,l*1.8);return Ct("#d2bb82").lerp(Ct("#4f7a3f"),ft(-.6,.1,f+(d-.5)*.8)).lerp(Ct("#22401f"),Hu.stripe(u,l,4.4)*.68*ft(.1,.7,f)).lerp(Ct("#b8752f"),ft(-2.9,-3.7,u)*.35).multiplyScalar(.8+d*.42)},o=_d[t]={body:je(i?s:n,.036,r),eye:zu(i?.085:.12)},a=i?[]:[[.86,-.85],[.93,-1.12],[1.03,-1.4],[1.14,-1.67],[1.25,-1.94],[1.36,-2.2],[1.42,-2.46]].map(([l,c],u)=>Mn(.12-u*.009,.36-u*.02,"#c8742e",0,l-.1,c,.55,0,0,.25));return a.length&&(o.spikes=wn(a.map(l=>l.toNonIndexed()))),o}var Ab;function Rb(){return Ab||=(()=>{let i=[...$([[0,.035,.1,.062,1.25],[0,.075,.02,.06,1.35]],0,.05)];for(let e=0;e<4;e++){let n=-.068+e*.045,s=.031-(e===3||e===0?.003:0);i.push(...$([[n,.088,-.005,s],[n,.062,-.075,s],[n,-.004,-.092,s*.95],[n,-.052,-.055,s*.85]],0,.012))}i.push(...$([[-.075,.03,.075,.034],[-.1,.005,-.005,.031],[-.075,-.045,-.05,.026]],0,.02),...$([[0,.015,.14,.066,1.1],[0,-.02,.23,.07,1.05]],0,.05));let t=[...$([[0,-.02,.2,.088,1.05],[0,-.06,.32,.1],[0,-.17,.6,.115],[0,-.36,.98,.14]],0,.05),{a:[0,-.015,.185,0],b:[0,-.022,.215,0],ra:.1,rb:.1,w:1.05,k:.02,bone:0},...[.36,.47,.6,.74].map((e,n)=>({a:[-.05,-.02-(e-.2)*.5,e],b:[.07,-.05-(e-.2)*.42,e+.04],ra:.1,rb:.095,w:1.1,k:.05,bone:0}))];return{hand:je(i,.0085,(e,n,s)=>{let r=Re(e*20,s*20+n*9);return Ct("#b07f4a").multiplyScalar(.6+r*.75)}),sleeve:je(t,.017,(e,n,s)=>{let r=s<.235?.55:1;return new Et(r,r,r)})}})()}var il=(i,t,e,n,s,r,o,a=0,l=0,c=0)=>Fe(new li(i,t,e,18,4),n).applyMatrix4(new Kt().compose(bg(s,r,o),new Je().setFromEuler(new Ze(a,l,c)),bg(1,1,1))).toNonIndexed();function Dg(i,t){let e=i==="fly",n=Eb(e),s=Rb(),r=new De,o=(p,_)=>{let m=new oe(p,_);return m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,m},a=new De;a.position.set(0,1.6,0),a.scale.set(.92,.88,1),a.add(o(n.body,Gu)),n.spikes&&a.add(o(n.spikes,Ag));for(let p of[1,-1]){let _=o(n.eye,So);_.position.set((e?.34:.49)*p,e?.8:1.26,e?-2.66:-2.8),_.rotation.y=p>0?.5:Math.PI-.5,a.add(_)}r.add(a);let l=new De;l.position.set(0,2.72,-1.02);let c=ge("HORN",{metalness:.85,roughness:.3});l.add(o(wn([il(.042,.046,1.42,"#7a4a28",0,0,0,0,0,Math.PI/2),il(.05,.08,.62,"#5c3519",0,-.3,.03,.1)]),Tb),o(wn([il(.056,.056,.07,"#d8a645",.7,0,0,0,0,Math.PI/2),il(.056,.056,.07,"#d8a645",-.7,0,0,0,0,Math.PI/2),il(.062,.062,.1,"#d8a645",0,0,0,0,0,Math.PI/2),Fe(new rr(.13,.02,10,26),"#d8a645").applyMatrix4(new Kt().makeTranslation(0,.16,0)).toNonIndexed()]),c));let u=ge("CLOTH");u.color.set(t);for(let p of[1,-1]){let _=new De;_.add(o(s.hand,Eg),o(s.sleeve,u)),_.scale.set(p*1.35,1.35,1.35),_.position.set(.47*p,.005,.01),_.rotation.set(.12,-.2*p,0),l.add(_)}r.add(l);let h=Fe(new Nn(1,40,24),"#6e3b1f",(p,_)=>.6+.5*_).toNonIndexed();h.scale(.93,.62,1.05),h.translate(0,1.55,.42),r.add(o(h,Eg));let f,d;if(e){f=Vu(-1),d=Vu(1);for(let[p,_]of[[f,-1],[d,1]])p.g.position.set(.62*_,1.3,-1.15),p.g.scale.set(1.25,.9,1.05),r.add(p.g)}return r.userData.anim=(p,_,m,x)=>{if(a.rotation.y=-_*.2,a.rotation.z=-_*.1,a.rotation.x=e?Math.sin(p*2.4)*.03+m*.12:Math.sin(x*2)*.03+m*.16,l.rotation.z=-_*.5,l.rotation.y=-_*.22,e){let y=p*(3.2+m*5);f.flap(y),d.flap(y)}},r}var Uo={};$p(Uo,{CEIL:()=>Hs,CN:()=>ih,DEEP:()=>Do,FLOW:()=>Io,HALF:()=>cn,HOMES:()=>Qu,ISLES:()=>zs,LAG:()=>mn,LOOK:()=>Cb,MIST:()=>Wb,MISTS:()=>ah,N:()=>Xn,RIVER:()=>Ri,SNOW:()=>No,STEP:()=>ks,SZ:()=>Lo,TOUR:()=>Vd,VOLC:()=>He,bakeChunks:()=>Nd,bakePlants:()=>Fd,bakeRows:()=>Dd,biome:()=>fs,canopyAt:()=>mr,clamp:()=>We,clouds:()=>th,eggG:()=>Zg,eggMat:()=>Jg,ground:()=>tn,home:()=>Ud,inCloud:()=>Hd,isles:()=>Ub,lerp:()=>Me,lod:()=>rh,makeClouds:()=>Bd,makeExtras:()=>Gd,makeNest:()=>oh,makePools:()=>Od,refill:()=>sh,river:()=>Gg,rows:()=>al,sortClouds:()=>zd,ss:()=>ft,terrain:()=>Po,under:()=>kd,warm:()=>Pd});var Cb=[{top:"#1f5fb8",hor:"#9cc6e6",sun:"#ffedc9",si:3.6,gnd:"#4d5b2c",env:.75,cov:.4,g:"#5f7d2a",rock:"#7d7566",path:"#a98a5c",fog:330},{top:"#2b62ad",hor:"#eac79a",sun:"#ffe0b4",si:4,gnd:"#8a5a34",env:.7,cov:.33,g:"#a07a48",rock:"#ad6c45",path:"#c2996c",fog:340},{top:"#1c69ae",hor:"#b5e0e2",sun:"#fff0cf",si:3.6,gnd:"#4a6b50",env:.8,cov:.4,g:"#567a30",rock:"#6b7270",path:"#a8966a",fog:330},{top:"#33202c",hor:"#bd6038",sun:"#ffb488",si:3.8,gnd:"#4a2a22",env:.95,cov:.56,g:"#3c3230",rock:"#3a3032",path:"#6f5c52",fog:300},{top:"#2c3a78",hor:"#efb490",sun:"#ffd2a4",si:3.5,gnd:"#54502f",env:.75,cov:.42,g:"#5f8232",rock:"#7c6c60",path:"#b39672",fog:340}].map(i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,typeof e=="string"?Ct(e):e]))),be={ground:ge("GROUND"),rockO:ge("ROCK",{moss:.25,mossC:"#8f7a42"}),rockG:ge("ROCK",{moss:1}),rockD:ge("ROCK"),strata:ge("ROCK",{moss:.8,mossC:"#6f7a38"}),bark:ge("BARK"),plant:ge("CLOTH",{roughness:.7}),egg:ge("EGG"),leaves:ge("CARD",{map:Wn.leaves,alphaTest:.42,side:ke,sway:.012}),frond:ge("CARD",{map:Wn.frond,alphaTest:.4,side:ke,sway:.012}),fern:ge("CARD",{map:Wn.fern,alphaTest:.4,side:ke,sway:.04}),grass:ge("CARD",{map:Wn.grass,alphaTest:.4,side:ke,sway:.09}),flowers:ge("CARD",{map:Wn.flowers,alphaTest:.4,side:ke,sway:.06}),crystal:new or,coral:ge("HORN",{roughness:.55,emissive:"#ffffff",emissiveIntensity:0}),kelp:ge("CARD",{map:Wn.kelp,alphaTest:.35,side:ke,sway:.035}),fan:ge("CARD",{map:Wn.fan,alphaTest:.35,side:ke,sway:.03})};be.crystal=ge("HORN",{emissive:"#ff5a1a",emissiveIntensity:.9,roughness:.2});var Ht=(()=>{let i=7;return(e=0,n=1)=>(i=i*16807%2147483647,e+(n-e)*i/2147483647)})(),Qe=0,Bs=(i,t)=>Fe(je($(i,0,.15),Math.max(.05,i[0][3]*.28)*(Qe?2:1),()=>new Et(1,1,1)),t),yd=i=>{let t=[],e=Qe?1.5:1;for(let[n,s,r,o,a]of i)for(let l=0,c=Math.ceil(a*(Qe?.36:1));l<c;l++){let u=Ht(-.55,1),h=Ht(0,6.283),f=Math.sqrt(1-u*u),d=[f*Math.cos(h),u,f*Math.sin(h)],p=o*Ht(.72,1.02),_=s+d[1]*p*.8;t.push({p:[n+d[0]*p,_,r+d[2]*p],r:[Ht(0,6.28),Ht(-.9,.9),Ht(0,6.28)],w:o*e*Ht(.95,1.35),h:o*e*Ht(.95,1.35),mid:1,n:[d[0],d[1]*.9+.35,d[2]],c:.5+.62*ft(-.6,.9,d[1])*Ht(.85,1.1)})}return cs(t)},Md=(i,t,e,n)=>Bs([[0,-.4,0,t*1.7],[e*.1,i*.12,0,t*1.05],[e*.4,i*.5,.1,t*.8],[e,i,0,t*.5]],n),Ed={tree:()=>[[wn([Md(6.2,.42,.5,"#6b5138"),Bs([[.25,3.6,0,.2],[1.8,5.8,.5,.1]],"#6b5138"),Bs([[.2,4,0,.18],[-1.6,6.2,-.4,.09]],"#6b5138")]),be.bark],[yd([[.4,7.8,0,2.3,46],[2.1,6.7,.6,1.7,30],[-1.7,7,-.5,1.8,32],[.3,6.6,1.9,1.5,24],[.2,6.5,-1.9,1.5,24]]),be.leaves]],tall:()=>[[wn([Md(11,.5,-.6,"#5d4a36"),Bs([[-.4,7.5,0,.2],[1.6,9.8,.4,.1]],"#5d4a36")]),be.bark],[yd([[-.5,13,0,2.6,52],[1.6,11.2,.4,1.9,34],[-2.4,11.4,-.4,1.9,34],[-.4,10.4,1.8,1.6,24]]),be.leaves]],palm:()=>{let i=[],t=[1.1,7.4];for(let e=0;e<17;e++){let n=e*2.399,s=e/17;i.push({p:[t[0],t[1],0],r:[n,-Me(.35,1.45,s)+.2,Ht(-.25,.25)],w:1.35,h:Ht(3.6,4.7),seg:Qe?3:7,droop:Me(.42,.62,s),fold:.1,up:.5,shade:.55,c:Me(1.08,.66,s)})}return[[Bs([[0,-.4,0,.46],[.05,.6,0,.3],[.3,3.6,0,.23],[1.1,7.3,0,.2],[1.1,7.6,0,.28]],"#7d6a4d"),be.bark],[cs(i),be.frond]]},fern:()=>{let i=[];for(let t=0;t<(Qe?7:13);t++)i.push({p:[0,.02,0],r:[t*2.399,Me(-.25,-1,t/(Qe?7:13)),0],w:Qe?.9:.62,h:Ht(1.3,1.9),seg:Qe?2:4,droop:.55,fold:.1,up:.6,shade:.4,c:Ht(.8,1.15)});return[[cs(i),be.fern]]},grass:()=>{let i=[];for(let t=0;t<6;t++)i.push({p:[Ht(-.8,.8),-.06,Ht(-.8,.8)],r:[t*1.05+Ht(-.4,.4),Ht(-.85,-.25),0],w:Ht(1.1,1.6),h:Ht(.6,1.05),n:[0,1,0],shade:.78,c:1});return[[cs(i),be.grass]]},flowers:()=>{let i=[];for(let t=0;t<3;t++)i.push({p:[Ht(-.4,.4),-.05,Ht(-.4,.4)],r:[t*1.05+Ht(-.2,.2),Ht(-.12,.12),0],w:1.5,h:Ht(.95,1.25),n:[0,1,0],shade:.6,c:1});return[[cs(i),be.flowers]]},reed:()=>{let i=[];for(let t=0;t<7;t++)i.push({p:[Ht(-.5,.5),0,Ht(-.5,.5)],r:[Ht(0,6.28),Ht(-.12,.12),0],w:1.1,h:Ht(1.6,2.6),n:[0,1,.2],shade:.5,c:.9});return[[cs(i),be.grass]]},lily:()=>{let i=[];for(let t=0;t<5;t++){let e=new As(Ht(.4,.85),26,.25,5.75);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let s=1;s<n.count;s++)n.setY(s,.05);e.computeVertexNormals(),e.rotateY(Ht(0,6)),e.translate(Ht(-1.7,1.7),.02+t*.006,Ht(-1.7,1.7)),i.push(Fe(e.toNonIndexed(),t%2?"#3f6b2c":"#527c34"))}for(let t=0;t<14;t++){let e=new Nn(.2,10,8);e.scale(.34,.22,1),e.translate(0,0,.17),e.rotateX(t<8?-.35:-.95),e.rotateY(t*(t<8?.785:1.05)),e.translate(.2,.16,.1),i.push(Fe(e.toNonIndexed(),t<8?"#f3a9c4":"#fbe0ea"))}return[[wn(i),be.plant]]},cactus:()=>[[Fe(je([...$([[0,-.3,0,.34],[0,3,0,.32],[0,3.3,0,.2]],0,.1),...$([[0,1.3,0,.2],[.85,1.5,0,.22],[.9,2.6,0,.19]],0,.1),...$([[0,1.7,0,.18],[-.7,1.9,.1,.18],[-.75,2.7,.1,.15]],0,.1)],.07,()=>new Et(1,1,1)),"#5e7d45",(i,t,e)=>.72+.34*Math.abs(Math.sin(Math.atan2(e,i)*7))),be.plant]],dead:()=>[[wn([Md(5.5,.3,.8,"#2c2422"),Bs([[.3,2.6,0,.15],[1.9,4.6,.5,.05]],"#2c2422"),Bs([[.35,3.2,0,.13],[-1.1,4.9,-.6,.05]],"#2c2422"),Bs([[.7,4.8,0,.1],[1,6.4,-.7,.03]],"#2c2422")]),be.bark]],bush:()=>[[yd([[0,.75,0,1,40],[.8,.5,.2,.7,22],[-.75,.5,-.1,.72,22]]),be.leaves],[wn(Array.from({length:Qe?10:22},(i,t)=>{let e=t*2.4,n=new Nn(.09,Qe?5:10,Qe?4:7);return n.translate(Math.cos(e)*Ht(.6,1.25),Ht(.5,1.35),Math.sin(e)*Ht(.6,1)),Fe(n,"#c7262e")})),be.egg]],coralA:()=>{let i=[],t=(e,n,s,r,o,a,l,c)=>{let u=e+r*a,h=n+a*Ht(.75,1),f=s+o*a;if(i.push(...$([[e,n,s,l],[u,h,f,l*.72]],0,.07)),c)for(let d=0;d<(Qe?2:3);d++){let p=Ht(0,6.28);t(u,h,f,Math.cos(p)*.75,Math.sin(p)*.75,a*.74,l*.74,c-1)}else i.push({a:[u,h,f],b:[u,h+.05,f],ra:l*.95,rb:l*.95,w:1,k:.05,bone:0})};for(let e=0;e<3;e++){let n=e*2.1;t(Math.cos(n)*.15,-.2,Math.sin(n)*.15,Math.cos(n)*.4,Math.sin(n)*.4,.85,.17,2)}return[[Fe(je(i,Qe?.13:.065,()=>new Et(1,1,1)),"#ffffff",(e,n)=>.55+.5*ft(0,2,n)),be.coral]]},coralB:()=>{let i=new Nn(1.1,Qe?18:48,Qe?12:32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.055*Math.sin((ln(n*2+4,r*2+s*2)*9+n*3)*3.2)+(ln(n*1.4+9,r*1.4)-.5)*.3;t.setXYZ(e,n*o,Math.max(-.2,s*o*.72),r*o)}return i.computeVertexNormals(),[[Fe(i,"#ffffff",(e,n)=>.55+.5*n),be.coral]]},coralC:()=>[[Fe(je(Array.from({length:6},(i,t)=>{let e=t*1.9,n=t?.55:0,s=1+an(t,9)*1.5;return[...$([[Math.cos(e)*n,-.2,Math.sin(e)*n,.2],[Math.cos(e)*n*1.25,s,Math.sin(e)*n*1.25,.3]],0,.08),{a:[Math.cos(e)*n*1.25,s-.3,Math.sin(e)*n*1.25],b:[Math.cos(e)*n*1.3,s+.5,Math.sin(e)*n*1.3],ra:.17,rb:.22,w:1,k:.05,cut:!0,bone:0}]}).flat(),Qe?.13:.07,()=>new Et(1,1,1)),"#ffffff",(i,t)=>.5+.3*t),be.coral]],fan:()=>[[cs(Array.from({length:3},(i,t)=>({p:[Ht(-.25,.25),-.1,Ht(-.2,.2)],r:[t*1.1+Ht(-.3,.3),Ht(-.15,.15),0],w:Ht(2,2.6),h:Ht(1.9,2.5),shade:.6,c:1}))),be.fan]],kelp:()=>{let i=[];for(let t=0;t<(Qe?3:6);t++)i.push({p:[Ht(-.7,.7),-.1,Ht(-.7,.7)],r:[Ht(0,6.28),Ht(-.1,.1),0],w:Qe?1.1:.8,h:Ht(4.5,8),seg:5,droop:.12,shade:.55,c:Ht(.9,1.2)});return[[cs(i),be.kelp]]},shell:()=>[[wn([0,1,2].map(i=>{let t=i*2.2;new li(.42,.42,.16,5).dispose();let n=new Rs;for(let r=0;r<=40;r++){let o=r/40*6.283,a=.26+.24*Math.pow(Math.abs(Math.cos(o*2.5)),1.4);r?n.lineTo(Math.cos(o)*a*1.4,Math.sin(o)*a*1.4):n.moveTo(a*1.4,0)}let s=new sr(n,{depth:.05,bevelEnabled:!0,bevelSize:.06,bevelThickness:.07,bevelSegments:3,curveSegments:4});return s.rotateX(-Math.PI/2),s.translate(Math.cos(t)*1.3,.1,Math.sin(t)*1.3),Fe(s,["#ff8a3a","#ff5d7a","#ffd04a"][i])})),be.coral]],crystal:()=>[[wn(Array.from({length:7},()=>{let i=Ht(.9,2.4),t=new li(0,Ht(.16,.3),i,6,1);t.translate(0,i/2,0);let e=t.toNonIndexed();return e.computeVertexNormals(),e.rotateX(Ht(-.5,.5)),e.rotateZ(Ht(-.5,.5)),e.translate(Ht(-.6,.6),-.1,Ht(-.6,.6)),Fe(e,"#ff9a52")})),be.crystal]]},bd=(i,t,e,n)=>()=>{let s=new so(1,Qe?3:9),r=s.attributes.position,o=new U;for(let h=0;h<r.count;h++){o.fromBufferAttribute(r,h);let f=.62+Re(o.x*1.3+i,o.y*1.3+o.z*1.7+i)*.8;o.multiplyScalar(f),o.y=Math.max(o.y*t,-.4),r.setXYZ(h,o.x,o.y,o.z)}let a=s;a.computeVertexNormals();let l=new Map,c=a.attributes.normal,u=h=>[r.getX(h),r.getY(h),r.getZ(h)].map(f=>f.toFixed(3)).join();for(let h=0;h<r.count;h++){let f=u(h),d=l.get(f)||[0,0,0];d[0]+=c.getX(h),d[1]+=c.getY(h),d[2]+=c.getZ(h),l.set(f,d)}for(let h=0;h<r.count;h++)o.set(...l.get(u(h))).normalize(),c.setXYZ(h,o.x,o.y,o.z);return[[Fe(a,e),n]]};Object.assign(Ed,{rockO:bd(1,.8,"#b8713f",be.rockO),rockD:bd(4,.9,"#4b3f40",be.rockD),rockG:bd(8,.7,"#85806f",be.rockG),pillar:()=>{let e=[],n=[],s=[],o=["#c98350","#a9572f","#d49b63","#8f4a2b","#bf6f42"].map(Ct);for(let l=0;l<=46;l++){let c=l/46,u=c*24-1,h=Math.floor(c*17+ln(c*6,1)*2),f=(2.5-c*.7+an(h,4)*.75)*(l===46?.02:1);for(let d=0;d<=30;d++){let p=d/30*6.2832,_=f*(.84+ln(Math.cos(p)*1.7+5,Math.sin(p)*1.7+5+u*.05)*.5);e.push(Math.cos(p)*_,u,Math.sin(p)*_);let m=o[(h%5+5)%5];n.push(m.r,m.g,m.b)}}for(let l=0;l<46;l++)for(let c=0;c<30;c++){let u=l*31+c;s.push(u,u+30+1,u+1,u+1,u+30+1,u+30+2)}let a=new Te;return a.setAttribute("position",new Yt(e,3)),a.setAttribute("color",new Yt(n,3)),a.setIndex(s),a.computeVertexNormals(),[[a,be.strata]]}});var Sd={},Ib=["shell","fan","grass","flowers","reed","lily","crystal","pillar"],Ao=i=>{if(Sd[i])return Sd[i];let t=Ed[i]();return Ib.includes(i)||(Qe=1,Ed[i]().forEach(([e],n)=>{t[n][0].userData.low=e}),Qe=0),Sd[i]=t},Ng={},Co=(i,t)=>Ng[i]||(Ng[i]=t()),Pb=["tree","tall","palm","fern","grass","flowers","bush","cactus","dead","rockO","rockG","rockD","pillar","coralA","coralB","coralC","fan","kelp","shell"],Pd=Pb.map(i=>()=>Ao(i)),Lo=2880,cn=Lo/2,ks=3,Xn=Lo/ks+1,Hs=430,Do=-60,nh=new Float32Array(Xn*Xn).fill(Do),kg=(i,t)=>new no(i.map(([n,s])=>new U(n,0,s)),!1,"centripetal").getSpacedPoints(t),Ri=kg([[-1420,-300],[-1080,-470],[-800,-540],[-480,-410],[-200,-560],[80,-430],[330,-600],[640,-540],[880,-740],[1e3,-1060],[1060,-1420]],260),Lb=kg([[0,-130],[-20,-230],[35,-340],[80,-430]],40),hs=241,zg=new Float32Array(hs*hs),Hg=new Float32Array(hs*hs);for(let[i,t]of[[zg,[...Ri,...Lb]],[Hg,Ri]])for(let e=0;e<hs;e++)for(let n=0;n<hs;n++){let s=n*12-cn,r=e*12-cn,o=1e9;for(let a of t){let l=(a.x-s)**2+(a.z-r)**2;l<o&&(o=l)}i[e*hs+n]=Math.sqrt(o)}var Ld=(i,t,e,n,s)=>{let r=We((n+cn)/e,0,t-1.001),o=We((s+cn)/e,0,t-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,u=o-l,h=l*t+a;return(i[h]*(1-c)+i[h+1]*c)*(1-u)+(i[h+t]*(1-c)+i[h+t+1]*c)*u},Gg=(i,t)=>Ld(zg,hs,12,i,t),tn=(i,t)=>Math.abs(i)>=cn||Math.abs(t)>=cn?Do:Ld(nh,Xn,ks,i,t),He=[790,330],mn=[-640,380],No=[-300,880],Io=[330,690],us=(i,t,e)=>Math.hypot(i-e[0],t-e[1]);function fs(i,t){return{dr:Gg(i,t),can:1-ft(165,222,Ld(Hg,hs,12,i,t)+(Re(i*.009+40,t*.009)-.5)*120),vol:1-ft(290,440,us(i,t,He)),snow:1-ft(250,380,us(i,t,No)),flow:1-ft(210,330,us(i,t,Io)),lag:1-ft(230,330,us(i,t,mn))}}function Db(i,t){let e=Math.hypot(i,t),n=fs(i,t),s=Re(i*.0035+30,t*.0035+80),r=e+(s-.5)*520-n.snow*190-n.vol*90,o=1-ft(960,1150,r),a=Re(i*.013+60,t*.013+20),l=Me(-17,Do+6,ft(1090,1330,e+(s-.5)*160))+(a-.5)*26+ft(.62,.72,ln(i*.02+3,t*.02))*11;if(o<=0)return Math.min(-13,l);let c=Re(i*.012+9,t*.012+4),u=6+s*20+c*11+ft(.5,.75,s)*26*c;if(n.vol){let h=us(i,t,He),f=Math.atan2(t-He[1],i-He[0]),d=Re(Math.cos(f)*4+9,Math.sin(f)*4+h*.012),p=Math.max(h,54);u=Me(u,u*.5+262*Math.pow(Math.max(0,1-p/440),1.45)+(d-.5)*52*ft(50,150,h)-46*(1-ft(30,54,h)),n.vol)}if(n.snow){let h=us(i,t,No),f=Math.pow(Math.max(0,1-h/370),.95),d=1-Math.abs(Re(i*.011+5,t*.011)-.5)*4.2;u+=n.snow*f*(70+165*Math.max(0,d)+c*40)}if(n.lag){let h=us(i,t,mn),f=Math.atan2(t-mn[1],i-mn[0]),d=ft(-.15,.35,-Math.cos(f)+(c-.5)*.5);u+=d*62*ft(174,183,h+(c-.5)*14)*(1-ft(230,330,h)),u=Me(u,-13-30*(1-ft(70,160,h+(c-.5)*30))+(Re(i*.03,t*.03)-.5)*13,1-ft(162,176,h+(c-.5)*14))}if(n.can){let h=27+ln(i*.011+3,t*.011)*21,f=n.dr+(Re(i*.035,t*.035)-.5)*26,d=88+Re(i*.008+2,t*.008)*44,p=.46*ft(h,h+8,f)+.16*ft(h+17,h+22,f)+.38*ft(h+33,h+43,f);u=Me(u,Math.max(u,d),n.can),u=Me(-22+(c-.5)*7,u,p)}return Me(Math.min(-13,l),u,o)}var al=32;function Dd(i){for(let t=Math.floor(Xn*i/al);t<Math.floor(Xn*(i+1)/al);t++)for(let e=0;e<Xn;e++)nh[t*Xn+e]=Db(e*ks-cn,t*ks-cn)}var $n=40,ol=$n*ks,ih=Lo/ol,Vg=[],Nb=[1,2,4,8].map(i=>{let t=$n/i,e=[],n=(r,o)=>o*i*($n+1)+r*i,s=($n+1)**2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=n(o,r),l=n(o+1,r),c=n(o,r+1),u=n(o+1,r+1);(o+r)%2?e.push(a,c,l,l,c,u):e.push(a,c,u,a,u,l)}for(let r=0;r<t;r++){let o=(a,l,c,u)=>{let h=s+a*($n+1)+r*i,f=h+i;u?e.push(l,c,h,c,f,h):e.push(l,h,c,c,h,f)};o(0,n(r,0),n(r+1,0),1),o(1,n(r,t),n(r+1,t),0),o(2,n(0,r),n(0,r+1),0),o(3,n(t,r),n(t,r+1),1)}return new Ne(new Uint16Array(e),1)}),Po=new De,Eo=["#5f7d2a","#48631f","#a07a48","#3a302e","#7f9a3c","#eef3f8"].map(Ct),Xu=["#7d7566","#ad6c45","#3a3032","#6f767e"].map(Ct);function Nd(i){let t=new Et,e=new Et,n=$n+1,s=n*n+n*4,r=(o,a)=>nh[We(a,0,Xn-1)*Xn+We(o,0,Xn-1)];for(let o=0;o<ih;o++){let a=-99;for(let y=0;y<=$n;y+=2)for(let b=0;b<=$n;b+=2)a=Math.max(a,r(o*$n+b,i*$n+y));let l=a<-8,c=new Float32Array(s*3),u=new Int8Array(s*4),h=new Uint16Array(s*4),f=new Uint16Array(s*4),d=new Uint8Array(s*4);for(let y=0;y<n;y++)for(let b=0;b<n;b++){let S=o*$n+b,R=i*$n+y,w=y*n+b,g=S*ks-cn,v=R*ks-cn,E=r(S,R),M=(r(S+1,R)-r(S-1,R))/6,C=(r(S,R+1)-r(S,R-1))/6,D=Math.hypot(M,1,C),L=1/D,F=fs(g,v);c.set([g,E,v],w*3),u.set([-M/D*127,L*127,-C/D*127,0],w*4);let H=ft(.42,.6,Re(g*.006+11,v*.006));t.copy(Eo[0]).lerp(Eo[1],H).lerp(Eo[4],F.flow),t.lerp(Eo[2],F.can),t.lerp(Eo[3],ft(.1,.6,F.vol));let V=F.snow*ft(88,120,E+(Re(g*.03,v*.03)-.5)*40);t.lerp(Eo[5],V),t.multiplyScalar(.82+ln(g*.03,v*.03)*.4),e.copy(Xu[0]).lerp(Xu[1],F.can).lerp(Xu[2],F.vol).lerp(Xu[3],F.snow),h.set([Math.min(1,t.r)*65535,Math.min(1,t.g)*65535,Math.min(1,t.b)*65535,65535],w*4),f.set([e.r*65535,e.g*65535,e.b*65535,65535],w*4);let P=0;if(F.vol>.3){let O=us(g,v,He),q=Math.atan2(v-He[1],g-He[0]);P=O<34?1:ft(.8,.97,Math.sin(q*5+(Re(O*.016,3)-.5)*7))*ft(40,60,O)*(1-ft(180,330,O))}let z=(1-ft(1.5,5.5,E))*(1-F.can*.5)*(1-F.vol);d.set([z*255,We((1-L)*2.7+F.vol*.35*(1-ft(380,440,us(g,v,He)))+(F.can>.4?ft(.12,.3,1-L)*.3:0)-V*.32,0,1)*255,F.can*255,P*255],w*4)}for(let y=0;y<4;y++)for(let b=0;b<n;b++){let S=y===0?b:y===1?$n*n+b:y===2?b*n:b*n+$n,R=n*n+y*n+b;c.set([c[S*3],c[S*3+1]-9,c[S*3+2]],R*3);for(let w of[u,h,f,d])for(let g=0;g<4;g++)w[R*4+g]=w[S*4+g]}let p=(y,b=4)=>new Ne(y,b,b===4),_=[p(c,3),p(u),p(h),p(f),p(d)],m=Nb.map(y=>{let b=new Te;return["position","normal","color","aRock","aMix"].forEach((S,R)=>b.setAttribute(S,_[R])),b.setIndex(y),b});m[0].computeBoundingSphere();for(let y of m)y.boundingSphere=m[0].boundingSphere;let x=new oe(m[3],be.ground);x.receiveShadow=!0,x.renderOrder=3,x.matrixAutoUpdate=!1,x.visible=!l,x.userData={deep:l,gs:m,x:o*ol-cn+ol/2,z:i*ol-cn+ol/2,y:a},Po.add(x),Vg.push(x)}}var zs=[[-60,292,60,48],[70,318,-40,30],[-175,306,-45,27],[55,344,160,24],[-640,276,40,34],[420,300,520,32]].map(([i,t,e,n])=>({x:i,y:t,z:e,r:n})),Ub=new De;function Fb(i,t){let e=new Nn(1,72,48),n=e.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=Math.atan2(a,r),c=.82+Re(Math.cos(l)*1.6+t,Math.sin(l)*1.6+7)*.42,u=Re(r*2.6+t,a*2.6+o*3),h=Math.hypot(r,a),f=h>.001?1/h:0;if(o>=0)h=Math.pow(h,.6),o=o*.1+(u-.5)*.05*(1-h);else{let d=-o;h=Math.pow(1-d,.62)*(.94+(u-.5)*.4),o=-Math.pow(d,1.25)*(1+u*.45)}n.setXYZ(s,r*f*h*c*i,o*i,a*f*h*c*i)}return e.computeVertexNormals(),Fe(e,"#8a7d6c")}var Qu=[];function Ud(i,t,e,n={}){let s=1e9,r=i,o=t;for(let a=0;a<90;a++){let l=a*2.39996,c=Math.sqrt(a)*(n.far||9),u=i+Math.cos(l)*c,h=t+Math.sin(l)*c,f=1e9,d=-1e9,p=0;for(let _=0;_<12;_++)for(let m of[.35,1]){let x=_/12*6.283,y=tn(u+Math.cos(x)*e*m,h+Math.sin(x)*e*m);f=Math.min(f,y),d=Math.max(d,y)}p=d-f+(f<3?(3-f)*4:0)+c*.05;for(let _ of Qu){let m=Math.hypot(_[0]-u,_[1]-h);m<_[2]+e+10&&(p+=(_[2]+e+10-m)*.8)}p<s&&(s=p,r=u,o=h)}return Qu.push([r,o,e]),[r,o]}var Wg=(i,t)=>{let e=1;for(let n of Qu){let s=i-n[0],r=t-n[1],o=n[2]+20;s<o&&s>-o&&r<o&&r>-o&&(e=Math.min(e,ft(n[2]+6,n[2]+20,Math.hypot(s,r))+.02))}return e},ll=120,Ad=Lo/ll,Xg={},Yu=[],kt=(()=>{let i=424243;return(t=0,e=1)=>(i=i*48271%2147483647,t+(e-t)*i/2147483647)})(),Ob=new Kt,Bb=new Je,kb=new U(0,1,0),zb=new U,Hb=new U,Zu=(i,t,e,n,s=kt)=>{let r=new Float32Array(19);Ob.compose(zb.set(i,t,e),Bb.setFromAxisAngle(kb,s(0,6.28)),Hb.set(n,n*s(.88,1.15),n)).toArray(r);let o=s(.76,1.16),a=s(-.09,.09);return r[16]=o*(1+a),r[17]=o,r[18]=o*(1-a),r},rl=(i,t,e,n,s,r)=>{let o=Math.floor((t+cn)/ll),a=Math.floor((n+cn)/ll),l=Xg[i]||=new Map,c=a*Ad+o,u=l.get(c);u||l.set(c,u=[]);let h=Zu(t,e,n,s);r&&(h[16]*=r.r,h[17]*=r.g,h[18]*=r.b),u.push(h)},qg=(i,t)=>Math.hypot(tn(i+3,t)-tn(i-3,t),tn(i,t+3)-tn(i,t-3))/6,Ju=(i,t)=>ft(.4,.56,Re(i*.006+11,t*.006)),$u=(i,t,e)=>ft(42,85,i.dr)*(1-ft(.1,.5,i.can))*(1-ft(.05,.3,i.vol))*(1-i.flow*.93)*(1-ft(.35,.75,i.snow))*(Math.hypot(t,e-250)<70?.1:1)*Wg(t,e),mr=(i,t)=>tn(i,t)<4?0:17*ft(.12,.6,Ju(i,t)*$u(fs(i,t),i,t));function Fd(){let i=(n,s,r)=>{for(let o=0;o<s;o++){let a=Math.sqrt(kt())*1240,l=kt(0,6.2832),c=Math.cos(l)*a,u=Math.sin(l)*a,h=tn(c,u);if(h<2.2)continue;let f=r(c,u,h,fs(c,u),qg(c,u));f&&rl(n,c,h-.15*f,u,f)}};i("tree",26e3,(n,s,r,o,a)=>r>4&&a<.55&&kt()<(.1+Ju(n,s)*.9)*$u(o,n,s)&&kt(1,2.1)),i("tall",15e3,(n,s,r,o,a)=>r>6&&a<.5&&kt()<Ju(n,s)*$u(o,n,s)&&kt(1,1.9)),i("palm",26e3,(n,s,r,o,a)=>r<11&&a<.5&&kt()<(1-o.can*.75)*(1-o.vol)*ft(26,60,o.dr)*Wg(n,s)*(.12+ft(7,3,r)*.4)&&kt(1,1.9)),i("bush",9e3,(n,s,r,o,a)=>r>4&&a<.6&&kt()<(.3+Ju(n,s)*.4)*$u(o,n,s)&&kt(.9,2.2)),i("rockG",5e3,(n,s,r,o,a)=>kt()<(.16+ft(.3,.8,a)*.5+o.lag*.4)*(1-o.can)*(1-o.vol)&&Math.pow(kt(),2)*4+.6),i("rockO",9e3,(n,s,r,o,a)=>o.can>.5&&a<.8&&kt()<.45&&Math.pow(kt(),2)*4+.5),i("rockD",8e3,(n,s,r,o,a)=>o.vol>.15&&a<1&&Math.pow(kt(),2)*5+.6),i("cactus",9e3,(n,s,r,o,a)=>o.can>.7&&r>50&&a<.4&&kt(1,2.1)),i("dead",5e3,(n,s,r,o,a)=>(o.vol>.1||o.can>.8&&kt()<.1)&&a<.8&&r<190&&kt(1,2.2)),i("pillar",700,(n,s,r,o,a)=>o.can>.75&&r>70&&a<.3&&o.dr>80&&kt(1,2.3));let t={coralA:["#ff4f7b","#ff8a3c","#ffd23f","#c86bff"],coralB:["#ffb03a","#59d98e","#ff7fa8","#7f8cff"],coralC:["#a45cff","#ff6f91","#35c9d6","#ffc23d"],fan:["#ff5fa0","#a65cff","#ff9a3c"],kelp:["#8fd04a","#4fc07a","#c9c94a"],shell:["#ffffff"]};for(let n in t)t[n]=t[n].map(Ct);let e=(n,s,r,o,a)=>{for(let l=0;l<s;l++){let c,u,h=kt();if(h<.17){let p=kt(0,6.283),_=Math.sqrt(kt())*172;c=mn[0]+Math.cos(p)*_,u=mn[1]+Math.sin(p)*_}else if(h<.24){let p=Ri[Math.floor(kt(0,Ri.length))];c=p.x+kt(-40,40),u=p.z+kt(-40,40)}else{let p=kt(0,6.283),_=kt(920,1400);c=Math.cos(p)*_,u=Math.sin(p)*_}let f=tn(c,u);f>-7||f<-58||ln(c*.045+a,u*.045+a)<.42&&kt()<.88||rl(n,c,f-.1,u,kt(r,o),t[n][Math.floor(ln(c*.03+a*3,u*.03)*1.6*t[n].length+kt())%t[n].length])}};e("coralA",13e3,1.3,3.4,1),e("coralB",8e3,1.1,3,5),e("coralC",8e3,1.2,2.8,9),e("fan",8e3,1.3,2.7,13),e("kelp",8e3,1.2,2.6,17),e("shell",2500,.9,1.8,21);for(let n=0;n<1500;n++){let s=kt(0,6.283),r=kt(900,1400),o=Math.cos(s)*r,a=Math.sin(s)*r,l=tn(o,a);l<-10&&rl("rockG",o,l-1,a,kt(1,7))}for(let n=0;n<90;n++){let s=kt(0,6.283),r=Math.sqrt(kt())*165,o=mn[0]+Math.cos(s)*r,a=mn[1]+Math.sin(s)*r,l=tn(o,a);l<-10&&rl("rockG",o,l-1,a,kt(1,5))}for(let n of zs)for(let s=0;s<n.r*.8;s++){let r=kt(0,6.28),o=Math.sqrt(kt())*n.r*.72;n===zs[0]&&o<17||rl(s%5===0?"bush":s%7===3?"rockG":s%3?"tree":"palm",n.x+Math.cos(r)*o,n.y+n.r*.03,n.z+Math.sin(r)*o,kt(.6,1.05))}}var Ug=(i,t,e,n)=>{let s=new so(1,2),r=s.attributes.position,o=s.attributes.normal;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),f=r.getZ(c),d=.8+ln(u*2.2+5,f*2.2+h*2+5)*.42;r.setXYZ(c,u*d*t,i+h*d*e,f*d*t),o.setXYZ(c,u,h*.8+.35,f)}let a=Fe(s,n,(c,u)=>.45+.6*ft(i-e,i+e,u)),l=Fe(new li(.35,.5,i,5,1),"#4a3826");return l.translate(0,i/2,0),wn([a,l.toNonIndexed()])};function Od(){let i=(e,n,s,r,o,a)=>{let l=n.map(([c,u])=>{let h=new Ts(c,u,o);return h.count=0,h.frustumCulled=!1,h.castShadow=a,h.receiveShadow=!0,h.instanceColor=new Zn(new Float32Array(o*3),3),h.renderOrder=1+s/1e3,Po.add(h),h});Yu.push({key:e,ms:l,a:s,b:r,cap:o})},t=e=>Ao(e).map(([n,s])=>[n.userData.low||n,s]);for(let[e,n,s]of[["tree",85,260],["tall",90,280],["palm",80,420],["bush",60,240],["rockG",60,420],["rockO",60,360],["rockD",60,420],["cactus",90,300],["dead",100,380],["coralA",45,230],["coralB",45,230],["coralC",45,230],["kelp",60,230]])i(e,Ao(e),0,n,700,!0),i(e,t(e),n,s,3600,!0);for(let e of["fan","shell"])i(e,Ao(e),0,170,1200,!1);i("pillar",Ao("pillar"),0,1500,500,!0),i("tree",[[Ug(6.6,3.3,2.7,"#64883a"),be.plant]],260,1500,9e3,!1),i("tall",[[Ug(11.2,3,3,"#5a7d34"),be.plant]],280,1500,7e3,!1);for(let[e,n]of[["grass",15e3],["flowers",2600],["fern",1600]]){let s=Ao(e).map(([r,o])=>{let a=new Ts(e==="fern"?r.userData.low:r,o,n);return a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.instanceColor=new Zn(new Float32Array(n*3),3),a.renderOrder=4,Po.add(a),a});Rd[e]={ms:s,cap:n}}}var Rd={},Ro=new Map,qi=24;function Gb(i,t){let e=i*4096+t,n=Ro.get(e);if(n)return n;n={grass:[],flowers:[],fern:[]},Ro.set(e,n),Ro.size>900&&Ro.delete(Ro.keys().next().value);let s=(r=0,o=1)=>r+Math.random()*(o-r);for(let r=0;r<300;r++){let o=i*qi+s(0,qi),a=t*qi+s(0,qi),l=tn(o,a);if(l<3)continue;let c=fs(o,a);if(qg(o,a)>.7||c.vol>.15||c.snow>.3&&l>80||c.can>.3&&Math.random()<c.can*.93||ln(o*.13+9,a*.13)<.22)continue;let h=Zu(o,l-.06,a,s(.9,1.7),s);c.can>.3&&(h[16]*=1.1,h[17]*=.78,h[18]*=.5),n.grass.push(h),r<(c.flow>.3?110:5)&&n.flowers.push(Zu(o+.4,l-.05,a,s(.9,1.5),s)),r>285&&c.flow<.3&&n.fern.push(Zu(o,l,a+.5,s(1,1.9),s))}return n}function Fg(i,t,e){for(let n of i)n.instanceMatrix.array.set(e.subarray(0,16),t*16),n.instanceColor.array[t*3]=e[16],n.instanceColor.array[t*3+1]=e[17],n.instanceColor.array[t*3+2]=e[18]}var wd=(i,t)=>{for(let e of i){e.count=t,e.visible=t>0;for(let[n,s]of[[e.instanceMatrix,16],[e.instanceColor,3]])n.clearUpdateRanges(),n.addUpdateRange(0,t*s),n.needsUpdate=!0}},Vb=new Set(["coralA","coralB","coralC","fan","kelp","shell"]),Og=0,qu=null,Bg="";function sh(i,t){let e=i.some(c=>c.y<14);qu||=[...new Set(Yu.map(c=>c.key))].map(c=>Yu.filter(u=>u.key===c));let n=qu.length+1,s=[];if(t)s.push(...Yu);else for(let c=0;c<2;c++){let u=Og++%n;u<qu.length&&s.push(...qu[u])}for(let c of s){if(Vb.has(c.key)&&!e){c.ms[0].count&&wd(c.ms,0),c.n=0,c.sig=0;continue}let u=0,h=0,f=Xg[c.key];if(f)for(let[d,p]of f){let _=(d%Ad+.5)*ll-cn,m=(Math.floor(d/Ad)+.5)*ll-cn,x=0;for(let y of i){let b=Math.hypot(_-y.x,m-y.z);b<c.b+85&&(b<200||(_-y.x)*y.fx+(m-y.z)*y.fz>b*.45-110)&&(x=1)}if(x)for(let y of p){let b=1e9;for(let S of i){let R=y[12]-S.x,w=y[13]-S.y,g=y[14]-S.z,v=Math.sqrt(R*R+w*w+g*g);v<b&&(v<70||R*S.fx+g*S.fz>v*.4-60)&&(b=v)}b>=c.a&&b<c.b&&u<c.cap&&(Fg(c.ms,u++,y),h=Math.imul(h,31)+y[12]*97+y[14]*13|0)}}(u!==c.n||h!==c.sig)&&(c.n=u,c.sig=h,wd(c.ms,u))}if(!t&&Og%3)return;let r=new Set,o=[];for(let c of i)if(c.y-tn(c.x,c.z)<88)for(let u=Math.floor((c.x-88)/qi);u<=(c.x+88)/qi;u++)for(let h=Math.floor((c.z-88)/qi);h<=(c.z+88)/qi;h++){let f=(u+.5)*qi-c.x,d=(h+.5)*qi-c.z,p=Math.hypot(f,d);p<100&&(p<40||f*c.fx+d*c.fz>p*.4-22)&&o.push([p,u,h])}o.sort((c,u)=>c[0]-u[0]);let a=0,l="";for(let[,c,u]of o){let h=c*4096+u;!Ro.has(h)&&!t&&a++>=1||(r.add(Gb(c,u)),l+=h+",")}if(l!==Bg){Bg=l;for(let c in Rd){let u=0,h=Rd[c];for(let f of r)for(let d of f[c])u<h.cap&&Fg(h.ms,u++,d);wd(h.ms,u)}}}function rh(i,t){let e=i.some(s=>s.y<14),n=0;for(let s of Vg){let r=s.userData,o=1e9;for(let l of i)o=Math.min(o,Math.hypot(r.x-l.x,r.z-l.z,Math.max(0,l.y-r.y)));let a=o<190?0:o<420?1:o<900?2:3;s.geometry!==r.gs[a]&&(t||(r.seen||={})[a]||n++<1)&&(s.geometry=r.gs[a],(r.seen||={})[a]=1),s.castShadow=a<2,r.deep&&(s.visible=e&&o<420)}}var th=[],Ku,pr,Cd,ju;function Bd(){let i=(s,r,o,a,l)=>th.push({x:s,y:r,z:o,r:a,h:l});for(let s=0;s<150;s++){let r=s*2.39996,o=Math.sqrt((s+.5)/150)*1500;i(Math.cos(r)*o+kt(-50,50),kt(176,226),Math.sin(r)*o+kt(-50,50),kt(34,78),kt(.36,.55))}for(let s of zs)for(let r=0;r<9;r++){let o=r/9*6.28+kt(-.2,.2),a=s.r*kt(1.25,2.2);i(s.x+Math.cos(o)*a,s.y-s.r*kt(.5,.9),s.z+Math.sin(o)*a,kt(26,46),kt(.35,.5))}for(let s=0;s<26;s++){let r=s/26*6.28*2.4,o=60+s*8;i(-60+Math.cos(r)*o,kt(222,252),60+Math.sin(r)*o,kt(40,66),kt(.3,.42))}let t=[];for(let s of th){let r=Math.round(9+s.r*.15);for(let o=0;o<r;o++){let a=kt(0,6.28),l=Math.sqrt(kt())*.82,c=1-l*l,u=kt(0,1)*c*s.h;t.push([s.x+Math.cos(a)*l*s.r,s.y+u*s.r,s.z+Math.sin(a)*l*s.r,s.r*kt(.55,.95)*(.55+c*.5),u/s.h,kt(0,6.28)])}}Ku=t,Cd=new Uint16Array(t.length).map((s,r)=>r),ju=new Float32Array(t.length);let e=new ci(1,1),n=new lr;return n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv,n.instanceCount=t.length,n.setAttribute("iA",new Zn(new Float32Array(t.length*4),4)),n.setAttribute("iB",new Zn(new Float32Array(t.length*2),2)),pr=new oe(n,new Ue({transparent:!0,depthWrite:!1,fog:!0,uniforms:{...Ei.clone(bt.fog),...pn,map:{value:Wn.smoke}},vertexShader:"attribute vec4 iA; attribute vec2 iB; varying vec2 u, q; varying vec3 vViewPosition; varying float vFogDepth, hh, fade; varying vec3 sd; void main(){ vec4 m = viewMatrix * vec4(iA.xyz, 1.); float D = -m.z; fade = smoothstep(iA.w * .25, iA.w * 1.1, length(m.xyz)); float c = cos(iB.y), s = sin(iB.y); q = position.xy * 2.; u = uv; m.xy += mat2(c, s, -s, c) * position.xy * iA.w * vec2(1.5, 1.25); hh = iB.x; vViewPosition = -m.xyz; vFogDepth = D; sd = mat3(viewMatrix) * normalize(vec3(.58, .74, -.34)); sd.xy = mat2(c, -s, s, c) * sd.xy; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 u, q; varying vec3 vViewPosition, sd; varying float vFogDepth, hh, fade; uniform sampler2D map, uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH;
      void main(){ vec4 t = texture2D(map, u); float a = t.a * fade; if (a < .01) discard; float r = min(1., dot(q, q)); vec3 n = normalize(vec3(q + (t.r - .5) * .8, sqrt(1.02 - r) * .8)); float l = clamp(dot(n, sd) * .5 + .5, 0., 1.); l = mix(l, hh, .42); vec3 V = normalize(-vViewPosition); float bk = pow(max(0., dot(V, uSunV)), 6.);
        vec3 c = mix(mix(uSkyH, uSkyT, .5) * .62 + .1, uSunC * .5 + uSkyH * .24, smoothstep(.12, .82, l)); c += uSunC * bk * (1. - t.a * .6) * .5;
        gl_FragColor = vec4(c, a * .92); float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .00034); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); }`})),pr.frustumCulled=!1,pr.renderOrder=8,pr}var kd=i=>{Id.uniforms.uSub.value=i?1:0,pr.visible=!i;for(let t of Yg)t.visible=!i},Yg=[];function zd(i){let t=Ku.length;for(let s=0;s<t;s++){let r=Ku[s];ju[s]=(r[0]-i.x)**2+(r[1]-i.y)**2+(r[2]-i.z)**2}Cd.sort((s,r)=>ju[r]-ju[s]);let e=pr.geometry.attributes.iA,n=pr.geometry.attributes.iB;for(let s=0;s<t;s++){let r=Ku[Cd[s]],o=e.array,a=s*4;o[a]=r[0],o[a+1]=r[1],o[a+2]=r[2],o[a+3]=r[3],n.array[s*2]=r[4],n.array[s*2+1]=r[5]}e.needsUpdate=n.needsUpdate=!0}function Hd(i){let t=0;for(let e of th){let n=(i.x-e.x)/e.r,s=(i.z-e.z)/e.r;if(Math.abs(n)>1.2||Math.abs(s)>1.2)continue;let r=(i.y-e.y-e.h*e.r*.3)/(e.r*e.h*1.05);t+=Math.max(0,1-Math.sqrt(n*n+r*r+s*s))}return Math.min(1,t*1.7)}function oh(){let i=new De,t=new oe(Co("nest",()=>wn(Array.from({length:230},(e,n)=>{let s=n*2.39996,r=3.5+(an(n,1)-.5)*1.7,o=1.6+an(n,2)*1.8,a=new li(.035,.06,o,6,2);return a.rotateZ(Math.PI/2+(an(n,3)-.5)*.7),a.rotateY(-s+Math.PI/2+(an(n,4)-.5)*.8),a.translate(Math.cos(s)*r,.1+an(n,5)*1.25*(1-Math.abs(r-3.6)/1.3),Math.sin(s)*r),Fe(a,["#8a6540","#6b4a2c","#a57d4e"][n%3])}))),be.bark);return t.castShadow=t.receiveShadow=!0,i.add(t),["#f0e4cc","#e9d9ba","#f4ead6"].forEach((e,n)=>{let s=new oe(Zg(),Jg(e)),r=n/3*6.28;s.scale.setScalar(1.7),s.position.set(Math.cos(r)*1.8,1.2,Math.sin(r)*1.8),i.add(s)}),i}function Gd(){let i=new De,t=new Uint8Array(Xn*Xn);for(let u=0;u<t.length;u++)t[u]=We((nh[u]+14)/18,0,1)*255;let e=new wi(t,Xn,Xn,uo);e.magFilter=e.minFilter=on,e.unpackAlignment=1,e.needsUpdate=!0,Id.uniforms.uDepth.value=e;let n=new oe(new ci(9e3,9e3,8,8).rotateX(-Math.PI/2),Id);n.renderOrder=5,i.add(n);let s=new oe(new As(46,40).rotateX(-Math.PI/2),qb);s.position.set(He[0],tn(...He)+5,He[1]),i.add(s);let r=(u,h,f,d,p,_)=>{let m=new oe(Co("fall",()=>new ci(1,1,6,16)),Yb);m.scale.set(p,f-h,1),m.position.set(u,(h+f)/2,d),m.rotation.y=_,m.renderOrder=6,i.add(m)};for(let[u,h]of[[2.5,13],[2.95,24],[3.35,17],[3.75,11]]){let f=158,d,p;for(;f<215&&(d=mn[0]+Math.cos(u)*f,p=mn[1]+Math.sin(u)*f,!(tn(d,p)>30));f+=1);let _=0;for(let m=f;m<f+25;m+=3)_=Math.max(_,tn(mn[0]+Math.cos(u)*m,mn[1]+Math.sin(u)*m));r(d-Math.cos(u)*4,-2,_-1,p-Math.sin(u)*4,h,Math.atan2(-Math.cos(u),-Math.sin(u))),ah.push([d-Math.cos(u)*10,p-Math.sin(u)*10])}zs.forEach((u,h)=>{let f=new oe(Fb(u.r,h*3.7),Zb);if(f.position.set(u.x,u.y,u.z),f.castShadow=f.receiveShadow=!0,f.renderOrder=2,i.add(f),h%2===0){let d=1+h,p=u.r*.93;for(let _ of[0,1.57])r(u.x+Math.cos(d)*p,u.y-u.r*2.3,u.y+u.r*.03,u.z+Math.sin(d)*p,u.r*.13,_+d)}});let o=Co("arch",()=>{let u=["#c98350","#a9572f","#d49b63","#8f4a2b"].map(Ct);return je([...$(Array.from({length:11},(h,f)=>{let d=f/10*Math.PI;return[Math.cos(d)*62,Math.pow(Math.sin(d),.75)*34,Math.sin(f*1.7)*3,8.5+6*Math.abs(Math.cos(d))+an(f,3)*2.5]}),0,5)],1.7,(h,f,d)=>{let p=Re(h*.05,d*.05+f*.02);return u[(Math.floor(f*.3+p*3)%4+4)%4].clone().multiplyScalar(.75+p*.5)})});for(let u of[96,126,146,172]){let h=Ri[u],f=Ri[u+1],d=new oe(o,be.strata);d.position.set(h.x,46+u%5*3,h.z),d.rotation.y=Math.atan2(-(f.x-h.x),-(f.z-h.z)),d.scale.set(1.12,1,1.15),d.castShadow=d.receiveShadow=!0,d.renderOrder=2,i.add(d)}let a=(u,h,f,d,p,_)=>{let m=new oe(_?Co("ring",()=>new ro(62,78,128,1)):Co("bow",()=>new ro(62,78,96,1,0,Math.PI)),_?eh:cl);m.position.set(u,h,f),m.scale.setScalar(d),m.rotation.y=p,m.renderOrder=9,i.add(m)};a(mn[0]-70,-6,mn[1],1.35,1.57),a(Io[0],-10,Io[1]+190,2.2,0),a(-60,330,190,.5,.15,1),a(-120,318,-110,.42,.6,1),a(300,262,380,.55,.8,1);let l=zs[0],c=oh();return c.position.set(l.x,l.y+l.r*.06,l.z),c.scale.setScalar(2.1),i.add(c),i.traverse(u=>{(u.material===cl||u.material===eh)&&Yg.push(u)}),i}var ah=[],Zg=()=>Co("egg",()=>{let i=new Nn(.56,28,20),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getY(e);t.setXYZ(e,t.getX(e)*(1-n*.24),n*1.28,t.getZ(e)*(1-n*.24))}return i.computeVertexNormals(),Fe(i,"#ffffff")}),Vd=[[0,60,210],[0,42,30],[-15,36,-160],[40,34,-320],[100,34,-440],[200,34,-520],[330,36,-590],[500,44,-560],[620,90,-480],[590,170,-250],[540,190,40],[600,215,330],[560,170,540],[420,60,640],[300,45,760],[190,80,700],[230,180,560],[220,262,340],[130,325,210],[30,340,60],[-60,335,-60],[-190,330,70],[-120,325,190],[-300,235,260],[-430,120,300],[-540,30,350],[-610,-8,370],[-680,-20,400],[-700,-18,330],[-620,-14,300],[-560,4,400],[-560,45,480],[-430,46,520],[-330,40,420],[-240,34,330],[-280,30,210],[-170,30,170],[-70,30,190],[50,32,260],[150,34,230],[210,34,150],[140,40,90],[50,60,120]],Td={},Jg=i=>{if(Td[i])return Td[i];let t=Td[i]=ge("EGG",{envMapIntensity:1.3,emissive:i,emissiveIntensity:.04});return t.color.set(i),t};function $g(i){return i.onBeforeCompile=t=>{t.uniforms.uBend=pn.uBend,t.uniforms.uCamZ=pn.uCamZ,t.vertexShader=`uniform vec2 uBend;uniform float uCamZ;
`+t.vertexShader.replace("vec4 mvPosition = modelViewMatrix[ 3 ];","vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;")},i}var Wb=$g(new Si({map:Wn.smoke,transparent:!0,opacity:.34,depthWrite:!1})),HE=$g(new Si({map:Wn.smoke,transparent:!0,opacity:.85,depthWrite:!1,color:new Et(1.7,1.7,1.75)})),Xb="vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }",Id=el({transparent:!0,uniforms:{uDepth:{value:null},uSub:{value:0}},fragmentShader:"uniform sampler2D uDepth;"+Xb+`
  uniform float uSub;
  void main(){ vec2 p = vP.xz; if (uSub > .5) { vec3 V = normalize(vP - cameraPosition); float t = uTime * .03; vec2 q = p * .03; float a = texture2D(uN, q + vec2(t, t * .7)).g * texture2D(uN, q * 1.13 - vec2(t * .8, t)).g, b = texture2D(uN, q * .35 + t * .4).r; float up = smoothstep(.12, .8, V.y), sp = pow(max(0., dot(normalize(V + vec3((b - .5) * .5, 0., (a - .3) * .4)), normalize(vec3(.35, .8, -.4)))), 26.); vec3 c = mix(vec3(.03, .42, .52), vec3(.42, 1.02, 1.0), up * (.55 + b * .7)) + vec3(.75, .95, .85) * pow(1. - a, 6.) * .5 * (.25 + up) + vec3(1.6, 1.6, 1.3) * sp; gl_FragColor = vec4(c, 1.); float ff = 1. - exp(-pow(vFogDepth * .0075, 1.5)); gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, ff); return; }
    float D = vFogDepth, wx = smoothstep(${cn}., ${cn-80}., max(abs(p.x), abs(p.y))); float dep = texture2D(uDepth, (p + ${cn}.) / ${Lo}.).r * wx; dep = max(0., 14. / 18. - dep) * 18.;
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
  }`}),qb=el({fragmentShader:`
  void main(){ vec2 p = vP.xz * vec2(.03, .03) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }`}),Yb=el({transparent:!0,depthWrite:!1,fragmentShader:`
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(clamp(1. - vUv.y, 0., 1.), 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }`}),cl=el({transparent:!0,depthWrite:!1,fog:!1,fragmentShader:`
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }`}),eh=cl.clone();eh.uniforms=cl.uniforms;eh.fragmentShader=cl.fragmentShader.replace(/ \* smoothstep\(-4\., 14\., vP\.y\)/,"");var Zb=ge("ROCK",{moss:1,mossC:"#54752b"});var{ground:ni,clamp:ul,lerp:di,ss:jg}=Uo,he=(i=0,t=1)=>i+Math.random()*(t-i),kn={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:1,say:["\uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.","\uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694."]},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:22,at:"land",food:"leaf",cry:"long",pit:.82,say:["\uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.","\uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694."]},\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4:{m:26,at:"land",food:"leaf",cry:"long",pit:1.12,say:["\uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.","\uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694."]},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:{m:9,at:"land",food:"leaf",cry:"trike",pit:.8,say:["\uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.","\uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:{m:9.5,at:"land",food:"leaf",cry:"horn",pit:.88,say:["\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!","\uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694."]},\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C:{m:9,at:"land",food:"leaf",cry:"horn",pit:1.25,say:["\uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.","\uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694."]},\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:7.5,at:"land",food:"leaf",cry:"trike",pit:1.22,say:["\uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.","\uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694."]},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:12,at:"land",food:"meat",cry:"rex",pit:.95,say:["\uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!","\uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!","\uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694."]},\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974:{m:2,x:1.6,at:"land",food:"meat",cry:"raptor",pit:1,say:["\uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.","\uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694."]},\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4:{m:1.1,x:2,at:"land",food:"meat",cry:"chirp",pit:1.45,say:["\uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.","\uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!"]},\uAC08\uB9AC\uBBF8\uBB34\uC2A4:{m:6,x:1.1,at:"land",food:"leaf",cry:"chirp",pit:.9,say:["\uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!","\uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694."]},\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:{m:4.5,x:1.25,at:"land",food:"leaf",cry:"trike",pit:1.5,say:["\uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!","\uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694."]},\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"land",food:"fish",cry:"rex",pit:1.25,say:["\uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.","\uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694."]},\uD504\uD14C\uB77C\uB178\uB3C8:{m:6.5,x:1.5,at:"sky",food:"fish",cry:"ptero",pit:1.2,say:["\uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.","\uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694."]},\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4:{m:10.5,x:1.5,at:"sky",food:"meat",cry:"ptero",pit:.8,say:["\uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!","\uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694."]},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:3.5,x:1.5,at:"sea",food:"fish",cry:"sea",pit:1.05,say:["\uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.","\uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694."]},\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:{m:11,at:"sea",food:"fish",cry:"sea",pit:.82,say:["\uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.","\uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694."]},\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:{m:14,at:"sea",food:"fish",cry:"mosa",pit:1,say:["\uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!","\uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694."]},\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:{m:2.5,x:1.6,at:"sea",food:"fish",cry:"sea",pit:1.55,say:["\uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.","\uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!"]},\uC544\uB974\uCF08\uB860:{m:4.5,x:1.3,at:"sea",food:"fish",cry:"sea",pit:.62,say:["\uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.","\uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694."]}},ii=[],uh=[],ch,Jb=0,gn={cry(){},splash(){},thud(){},king(){},dare:()=>!1,chase(){},safe(){}},$b=1.8,Kb=i=>kn[i].m*$b*(kn[i].x||1)/sl(i);function Bn(i,t,e,n,s,r,o,a={}){let l={name:i,mode:o,x:e,z:n,r:s,sp:r,a:he(0,6.28),dir:Math.random()<.5?1:-1,y:a.y,v:1,t:he(3,9),go:1,fear:0,said:-999,cry:he(2,9),m:[],near:1e9,...a},c=Kb(i),u=sl(i)*c;for(let h=0;h<t;h++){let f=h>=t-(a.kids||0),d=c*(f?a.kidK||.42:he(.92,1.06)),p=Wu(i);p.scale.setScalar(d),p.visible=!1,p.rotation.order="YXZ",ch.add(p);let _=Math.max(3,u*.62),m=Math.floor((h+1)/2),x=h%2?1:-1,y=h?x*m*_*.55+he(-.15,.15)*_:0,b=m*_*.85+he(-.15,.15)*_;o==="fly"&&(y=x*m*u*.95,b=m*u*.8),o==="tiny"&&(y=he(-6,6),b=he(0,16)),o==="swim"&&(b=m*_*2.1+he(0,3),y=x*m*_*.9),o==="leap"&&(b=m*_*1.15);let S={P:l,i:h,kid:f,name:i,g:p,k:d,len:u*(f?.42:1),side:ul(y,-s*.75,60),back:b,ph:he(0,6.28),v:0,eat:0,roar:0,swing:0,seed:he(0,9),next:he(4,12),top:new U,up:-1};l.m.push(S),uh.push(S)}return ii.push(l),l}var Wd=i=>{let t=900;for(;t<1250&&!(ni(Math.cos(i)*t,Math.sin(i)*t)<-.5);t+=4);return[Math.cos(i)*t,Math.sin(i)*t]},jb=(i,t=-34)=>{let e=1050;for(;e<1270&&!(ni(Math.cos(i)*e,Math.sin(i)*e)<t);e+=6);return[Math.cos(i)*e,Math.sin(i)*e]},Qg=[];function t1(){let i=mn,t=Io,e=He,n=(s,r,o,a,l,c,u,h={})=>{let f=Ud(o,a,l+(h.pad||6),h);Qg.push([s,r,f[0],f[1],l,c,u,h])};n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",9,60,170,62,23,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",6,-70,130,24,2.6,"graze",{kids:2}),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,0,235,13,9,"tiny"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",8,150,260,34,4,"graze",{kids:2}),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,130,40,24,2,"tall",{kids:1}),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",4,70,-70,18,2.2,"graze",{kids:1}),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,-120,30,12,3,"butt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",3,-160,200,16,2,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",4,-230,300,40,2.6,"graze",{kids:1}),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",9,250,180,15,0,"nest",{pad:16,kids:5,kidK:.28}),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,-300,170,34,15,"hunt"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-420,90,30,4.4,"stalk"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",2,e[0]-330,e[1]-40,32,4.4,"stalk",{kids:1,kidK:.5}),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,t[0]-40,t[1]+40,30,4,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,t[0]+90,t[1]-60,52,22,"run"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",4,t[0]-110,t[1]-100,22,2.6,"graze",{kids:1}),n("\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4",3,560,640,38,2.6,"graze"),n("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",3,-330,560,18,2.2,"graze"),n("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,-120,500,24,2,"tall"),n("\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974",5,420,330,30,15,"hunt"),n("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",2,430,470,15,2,"graze"),n("\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",4,90,420,12,3,"butt"),n("\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4",9,300,760,12,9,"tiny"),n("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",5,-900,200,24,2.6,"graze",{kids:1}),n("\uAC08\uB9AC\uBBF8\uBB34\uC2A4",7,-760,-60,50,22,"run"),n("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,-820,560,28,4.4,"stalk"),n("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",6,60,800,30,4,"graze"),n("\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C",7,-620,760,15,0,"nest",{pad:16,kids:4,kidK:.28})}function e1(i){ch=i;for(let r of Qg)Bn(...r);let t=mn;for(let r of[1.9,2.9,.5]){let o=r,a=1e9;for(let u=-12;u<=12;u++){let[h,f]=Wd(r+u*.045),d=0;for(let p=0;p<12;p++)d=Math.max(d,ni(h+Math.cos(p*.524)*34,f+Math.sin(p*.524)*34));d<a&&(a=d,o=r+u*.045)}let[l,c]=Wd(o);Bn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,l,c,34,4,"wade")}Bn("\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1,t[0]+60,t[1]-30,60,5,"wade"),Bn("\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,t[0],t[1],78,17,"leap",{y:-11}),Bn("\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,t[0]-10,t[1]+10,92,7,"swim",{y:-19,kids:1,kidK:.5}),Bn("\uC544\uB974\uCF08\uB860",3,t[0]+20,t[1]-20,56,4,"swim",{y:-15,kids:1}),Bn("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",3,t[0],t[1],45,8,"swim",{y:-24}),[[1.62,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[1.35,"\uC544\uB974\uCF08\uB860",3,-14],[1.95,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",3,-20],[2.35,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[2.7,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-14],[.95,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",7,0],[.45,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",2,-26],[.1,"\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4",2,-20],[3.25,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26],[3.7,"\uC544\uB974\uCF08\uB860",3,-14],[4.4,"\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",4,-15],[5.1,"\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",6,0],[5.8,"\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4",1,-26]].forEach(([r,o,a,l])=>{let c=o==="\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4",[u,h]=jb(r,c?-24:l-10);Bn(o,a,u,h,c?60:55,{\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4:10,\uC544\uB974\uCF08\uB860:4,\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4:7,\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:8,\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4:18}[o],c?"leap":"swim",{y:c?-11:l})});let e="\uD504\uD14C\uB77C\uB178\uB3C8",n="\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4",s=r=>Ri[r];Bn(e,5,s(112).x,s(112).z,40,13,"fly",{y:62}),Bn(e,7,-60,60,130,16,"fly",{y:342}),Bn(e,5,0,60,165,14,"fly",{y:82}),Bn(e,5,t[0],t[1],120,14,"fly",{y:62});{let[r,o]=Wd(1.7);Bn(e,6,r,o,90,14,"fly",{y:40})}Bn(n,3,150,130,210,17,"fly",{y:128}),Bn(n,1,No[0]+120,No[1]-150,170,16,"fly",{y:190}),Bn(n,2,330,-520,120,16,"fly",{y:165});for(let r of ii)if(r.mode==="nest")for(let o=0;o<3;o++){let a=oh(),l=o*2.1+.5,c=r.x+Math.cos(l)*7,u=r.z+Math.sin(l)*7;a.position.set(c,ni(c,u),u),a.visible=!1,ch.add(a),(r.nests||=[]).push(a)}aS()}var Xd={};function Qb(i,t){if(Xd[i])return Xd[i];let e=t.children.find(s=>s.isSkinnedMesh)||t,n=e.geometry;return n.computeBoundingBox(),Xd[i]=n.boundingBox.max.y}var qn={ph:0,k:0,eat:0,roar:0,swing:0,dip:0,look:0};function n1(i,t,e){Jb=t;for(let n of ii){n.near=1e9,n.who=null;for(let r of e)if(r.on){let o=Math.hypot(n.x-r.p.x,n.z-r.p.z,(n.y??10)-r.p.y);o<n.near&&(n.near=o,n.who=r)}if(n.mode==="stalk"&&tS(n,i,e),n.nests)for(let r of n.nests)r.visible=n.near<260;n.t-=i,n.fear=Math.max(0,n.fear-i),n.t<=0&&(n.go=n.go?0:1,n.t=n.mode==="run"?n.go?he(16,30):he(3,5):n.mode==="hunt"?n.go?he(6,11):he(2,4):n.mode==="tiny"?n.go?he(1.5,4):he(1,2.5):n.mode==="tall"?n.go?he(5,8):he(14,20):n.mode==="stalk"?n.go?he(12,18):he(6.5,8):(n.go,he(7,12)),!n.go&&n.mode==="stalk"&&n.near<330&&gn.king(n));let s=n.go||n.fear>0||/swim|leap|fly|wade/.test(n.mode)?1:0;if(n.v=di(n.v,s*(n.fear>0&&!/swim|leap|fly/.test(n.mode)?1.7:1),1-Math.exp(-i*2)),n.a+=n.dir*n.sp*n.v/n.r*i,n.near>640){for(let r of n.m)r.g.visible=!1;continue}for(let r of n.m)eS(n,r,i,t,e)}lS(i,t,e)}var Gs={near:95,high:75,time:15,rate:.86,gap:24};function lh(i,t){return ni(i,t)>1.2&&mr(i,t)<2&&Math.abs(ni(i+5,t)-ni(i-5,t))<7&&Math.abs(ni(i,t+5)-ni(i,t-5))<7}function Kg(i,t,e,n,s){let r=Math.atan2(t-i.x,e-i.z),o=null;for(let c of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){let u=r+c+(c?(i.o||0)*.01:0),h=Math.sin(u),f=Math.cos(u);if(lh(i.x+h*7,i.z+f*7)&&lh(i.x+h*15,i.z+f*15)){o=u;break}}if(o===null)return i.v=di(i.v,0,Math.min(1,s*4)),!1;i.yaw+=ul(Math.atan2(Math.sin(o-i.yaw),Math.cos(o-i.yaw)),-s*2.6,s*2.6),i.v=di(i.v,n*Math.max(.25,Math.cos(o-i.yaw)),1-Math.exp(-s*2.5));let a=i.x+Math.sin(i.yaw)*i.v*s,l=i.z+Math.cos(i.yaw)*i.v*s;return lh(a,l)||!lh(i.x,i.z)?(i.x=a,i.z=l):i.v*=.8,!0}function tS(i,t,e){let n=i.m[0],s=n.g.position;if(i.rest=(i.rest??0)-t,!i.hunt){if(i.rest>0||i.near>260||!(s.x||s.z))return;for(let p of e)if(!(!p.on||p.sub||p.idle>12||Math.hypot(s.x-p.p.x,s.z-p.p.z)>Gs.near||p.p.y-s.y>Gs.high||!gn.dare(i))){i.hunt={r:p,x:s.x,z:s.z,yaw:(n.yaw??0)+Math.PI,v:0,t:0,far:0,stuck:0},p.prey=i,gn.chase(i,p,0);break}return}let r=i.hunt,o=r.r;r.t+=t;let a=o.p.x-r.x,l=o.p.z-r.z,c=Math.hypot(a,l);if(i.near=Math.min(i.near,Math.hypot(c,o.p.y-s.y)),!r.back){let p=Math.hypot(o.vel.x,o.vel.z);if(r.t<1.6){r.v=0;let _=Math.atan2(a,l);r.yaw+=Math.atan2(Math.sin(_-r.yaw),Math.cos(_-r.yaw))*Math.min(1,t*4)}else{let _=Kg(r,o.p.x,o.p.z,c<Gs.gap?0:Math.max(o.stop?7:0,Math.min(25,p*Gs.rate))*jg(Gs.gap,Gs.gap+14,c),t);r.stuck=_?0:r.stuck+t,!r.said&&r.t>3.4&&(r.said=1,gn.chase(i,o,1)),c<42&&n.roar<=0&&Math.random()<t*.8&&(n.roar=.9)}(r.t>Gs.time||c>165||r.stuck>1.2||o.sub||!o.on||o.p.y-s.y>Gs.high+30||o.idle>14||!gn.dare(i,1))&&(r.back=1,r.t=0,o.prey=null,i.rest=22,gn.safe(i,o,c));return}let u=i.a-i.dir*n.back/i.r,h=i.r+n.side,f=i.x+Math.cos(u)*h,d=i.z+Math.sin(u)*h;Kg(r,f,d,9,t),(Math.hypot(f-r.x,d-r.z)<4||r.t>6&&i.near>330||r.t>60&&!n.g.visible)&&(i.hunt=null)}function eS(i,t,e,n,s){let r=t.g,o=r.position,a=i.mode,l=a==="fly",c=a==="swim"||a==="leap",u,h,f,d,p=i.sp*i.v,_=0,m=0,x=0,y=r.userData.hip*t.k;if(a==="butt"){let M=t.i>>1,C=t.i%2?1:-1,D=M*1.7+i.a*0+1,L=i.x+Math.cos(M*3.14)*8,F=i.z+Math.sin(M*3.14+.6)*8,H=(n*.16+M*.5)%1,V=t.len*.52,P=H<.35?di(9,7,H/.35):H<.5?di(7,0,Math.pow((H-.35)/.15,1.5)):H<.56?0:di(0,9,jg(.56,1,H));u=L+Math.cos(D)*C*(V+P),h=F+Math.sin(D)*C*(V+P),d=Math.atan2(Math.cos(D)*C,Math.sin(D)*C),p=H<.35?.8:H<.5?13:H<.56?0:3,t.dip=di(t.dip||0,H>.33&&H<.6?.5:0,1-Math.exp(-e*9)),C>0&&t.c<.5&&H>=.5&&i.near<150&&gn.thud(i,t),t.c=H}else if(a==="nest"&&!t.kid){let M=t.i*1.57+.8;u=i.x+Math.cos(M)*15,h=i.z+Math.sin(M)*15,d=Math.atan2(Math.cos(M),Math.sin(M)),p=0,x=1}else if(a==="nest"){t.a=(t.a??t.seed)+e*(.28+t.seed*.02)*(i.go||i.fear>0?1:.15);let M=4+t.i%3*3.2;u=i.x+Math.cos(t.a)*M,h=i.z+Math.sin(t.a)*M,d=-t.a+Math.PI,p=M*.35}else{let M=i.r+t.side+(a==="tiny"?Math.sin(n*1.3+t.seed*5)*2.4:0),C=i.a-i.dir*(t.back+(a==="tiny"?Math.sin(n*1.7+t.seed*3)*2:0))/i.r;u=i.x+Math.cos(C)*M,h=i.z+Math.sin(C)*M,d=-C+(i.dir>0?Math.PI:0)}let b=!t.i&&i.hunt;b&&(u=b.x,h=b.z,d=b.yaw+Math.PI,p=b.v);let S=ni(u,h);if(l)f=i.y+Math.sin(n*.4+i.a)*6+Math.sin(n*.7+t.seed)*1.6,m=i.dir*.2;else if(a==="leap"){let M=n*1.05+t.back*.09+t.seed*.1,C=Math.sin(M),D=i.y-2,L=7+t.seed*.35;f=C>0?di(D,L,C):D+C*3,f=Math.max(f,S+4),_=Math.cos(M)*(C>0?.75:.2);let F=f>0?1:0;t.up>=0&&F!==t.up&&i.near<260&&gn.splash(u,h,1),t.up=F}else if(a==="swim")f=Math.min(-3,Math.max(i.y+Math.sin(n*.3+t.seed)*3.5+t.i%3*2.2,S+4+t.len*.12)),_=Math.cos(n*.3+t.seed)*.08,m=i.dir*.12;else{if(f=S-.1,a==="wade"){let L=-y*.95;S<L?(f=L,t.float=1):t.float=0,t.dip=di(t.dip||0,Math.sin(n*.35+t.seed)>.82&&S<1?.32:0,1-Math.exp(-e*3))}let M=Math.max(2,t.len*.3),C=Math.sin(d),D=Math.cos(d);t.float||(_=ul((ni(u-C*M,h-D*M)-ni(u+C*M,h+D*M))/(2*M),-.45,.45))}let R=1e9,w=0,g=ul(150+t.len*9,160,520)*(l?1.35:1);for(let M of s)if(M.on){let C=u-M.p.x,D=f-M.p.y,L=h-M.p.z,F=Math.hypot(C,D,L);R=Math.min(R,F),F<g&&(F<t.len+25||b&&!b.back||-C*Math.sin(M.yaw)-L*Math.cos(M.yaw)>F*.42-t.len)&&(!c||f>-4||M.p.y<6)&&(w=1)}if(t.ds=R,r.visible=!!w,o.set(u,f,h),t.roar>0&&(t.roar-=e),t.swing>0&&(t.swing-=e),!w||(t.yaw===void 0&&(t.yaw=d),t.yaw+=Math.atan2(Math.sin(d-t.yaw),Math.cos(d-t.yaw))*Math.min(1,e*5||1),t.pi=di(t.pi??_,_,Math.min(1,e*6)),r.rotation.set(t.pi,t.yaw,m),r.userData.lod&&r.userData.lod(R>45+t.len*1.7),R>300&&!l&&Math.random()<.5))return;if(l){r.userData.anim(n+t.seed),t.top.set(u,f+2.4*t.k,h);return}let v=t.roar>0?Math.sin(Math.min(1,t.roar)*Math.PI*.5):0;if(c){t.ph+=e*(r.userData.meta.turtle?1.6:r.userData.meta.fish?7:2.2)*(1+(i.fear>0?.8:0)),qn.ph=t.ph,qn.roar=v,r.userData.anim(n+t.seed,qn),t.top.set(u,f+t.len*.13,h);return}if(t.v=di(t.v,p,1-Math.exp(-e*4)),t.ph+=e*3.4*t.v/Math.max(.6,y)*(t.kid?.8:b&&t.v>10?.75:1),t.float&&(t.ph+=e*2),i.mode==="stalk"&&!t.kid&&t.v>1){let M=Math.floor(t.ph/Math.PI);M!==t.stp&&(t.stp=M,gn.thud(i,t,b&&!b.back?1.25:.55))}let E=t.v<.6&&a!=="butt";t.eat=di(t.eat,E&&v===0&&kn[i.name].food!=="meat"&&a!=="wade"?.5+.5*Math.sin(n*.5+t.seed*2):0,1-Math.exp(-e*1.6)),t.next-=e,t.next<0&&(t.next=he(6,14),/안킬로|디플로|스테고/.test(i.name)&&(t.swing=2.4)),qn.ph=t.ph,qn.k=t.float?.35:ul(t.v/2.5,0,1)*(t.v>10?1.55:1),qn.eat=t.eat,qn.roar=v,qn.swing=t.swing>0?Math.sin(Math.min(1,t.swing/2.4)*Math.PI):0,qn.dip=t.dip||0,qn.look=a==="hunt"&&!i.go?Math.sin(n*2+t.seed)*.6:0,r.userData.anim(n+t.seed,qn),qn.swing=qn.dip=qn.look=qn.eat=0,t.top.set(u,f+(t.H||=Qb(i.name,r)*t.k)+1.2,h)}function i1(i,t){for(let e of ii)e!==i&&Math.hypot(e.x-i.x,e.z-i.z)<t&&(e.fear=6)}function s1(i){let t=null;for(let e of ii)if(!(e.near>190)){e.fear=3.5;for(let n of e.m)n.g.visible&&!/run|tiny/.test(e.mode)&&(n.roar=he(.9,1.6));(!t||e.near<t.near)&&(t=e)}return t}var Fo={},r1=[],nS=new Kt,iS=new Je,sS=new Ze(0,0,0,"YXZ"),rS=new U,oS=new U,o1=260;function aS(){let i=ge("FISH");bo.forEach(n=>{let s=new Ts(Cg(n),i,o1);s.count=0,s.frustumCulled=!1,s.visible=!1,ch.add(s),Fo[n]=s});let t=mn,e=(n,s,r)=>{let o=ni(n,s);if(o>-9)return;let a=bo[r%5],l=a==="\uC554\uBAA8\uB098\uC774\uD2B8";r1.push({n:a,x:n,z:s,y:Math.max(o+5,Math.min(-4,o*he(.35,.8))),r:he(7,20),sp:l?1.6:he(4,7.5),a:he(0,6.28),dir:Math.random()<.5?1:-1,f:Array.from({length:l?7:24},()=>[he(-4.5,4.5),he(-3,3),he(0,15),l?he(1,2):he(.8,1.6),he(0,6)])})};for(let n=0;n<24;n++){let s=n*2.39996,r=Math.sqrt((n+.5)/24)*140;e(t[0]+Math.cos(s)*r,t[1]+Math.sin(s)*r,n)}for(let n=0;n<190;n++){let s=n*2.39996,r=he(1060,1330);e(Math.cos(s)*r,Math.sin(s)*r,n)}for(let n=8;n<250;n+=7)e(Ri[n].x,Ri[n].z,n)}function lS(i,t,e){let n=e.filter(s=>s.on&&s.p.y<6);for(let s in Fo)Fo[s].count=0;if(n.length)for(let s of r1){let r=1e9;for(let a of n)r=Math.min(r,Math.hypot(s.x-a.p.x,s.z-a.p.z));if(s.a+=s.dir*s.sp/s.r*i*(r<16?2.4:1),r>190)continue;let o=Fo[s.n];for(let[a,l,c,u,h]of s.f){if(o.count>=o1)break;let f=s.a-s.dir*c/s.r,d=s.r+a+Math.sin(t*.9+h)*.8,p=s.x+Math.cos(f)*d,_=s.z+Math.sin(f)*d;nS.compose(rS.set(p,Math.min(-.8,s.y+l+Math.sin(t*.7+h)*.7),_),iS.setFromEuler(sS.set(Math.cos(t*.7+h)*.1,-f+(s.dir>0?Math.PI:0),0)),oS.setScalar(u)).toArray(o.instanceMatrix.array,o.count*16),o.count++}}for(let s in Fo){let r=Fo[s];r.visible=r.count>0,r.count&&(r.instanceMatrix.needsUpdate=!0)}}var _p={};$p(_p,{begin:()=>pp,end:()=>mp,lines:()=>yS,peek:()=>ES,setup:()=>dp,step:()=>gp,study:()=>ze,view:()=>xp,warm:()=>xh});var a1={"\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBFD4\uC774 \uD558\uB098, \uB458, \uC14B! \uD480\uC744 \uBA39\uC5B4\uC694.":"v001","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4! \uBA38\uB9AC\uAC00 \uC544\uC8FC \uD06C\uACE0 \uB2E8\uB2E8\uD574\uC694.":"v002","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBAA9\uC774 \uAE38\uC5B4\uC11C \uB192\uC740 \uB098\uBB47\uC78E\uC744 \uBA39\uC5B4\uC694.":"v003","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uAE30\uB9B0\uBCF4\uB2E4 \uD6E8\uC52C \uCEE4\uB2E4\uB798\uC694.":"v004","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uAF2C\uB9AC\uAC00 \uCC44\uCC0D\uCC98\uB7FC \uAE38\uC5B4\uC694.":"v005","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4! \uBA38\uB9AC\uBD80\uD130 \uAF2C\uB9AC\uAE4C\uC9C0 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694.":"v006","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uB113\uC801\uD55C \uBF08\uD310\uC774 \uC788\uC5B4\uC694.":"v007","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uC5D0 \uBFB0\uC871\uD55C \uAC00\uC2DC\uAC00 \uC788\uC5B4\uC694.":"v008","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694. \uBFCC\uC6B0!":"v009","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4! \uCE5C\uAD6C\uB4E4\uACFC \uB5BC\uB97C \uC9C0\uC5B4 \uB2E4\uB140\uC694.":"v010","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uC544\uAE30\uB97C \uB3CC\uBCF4\uB294 \uC5C4\uB9C8 \uACF5\uB8E1\uC774\uC5D0\uC694.":"v011","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C! \uB465\uC9C0\uC5D0 \uC54C\uC744 \uB0B3\uC544\uC694.":"v012","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC \uBC29\uB9DD\uC774\uB97C \uD719\uD719 \uD718\uB458\uB7EC\uC694.":"v013","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC774 \uAC11\uC637\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694.":"v014","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uD3ED\uAD70 \uB3C4\uB9C8\uBC40\uC774\uB77C\uB294 \uB73B\uC774\uC5D0\uC694. \uACF5\uB8E1\uC758 \uC655\uC774\uC5D0\uC694!":"v015","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uBB34\uB294 \uD798\uC774 \uC544\uC8FC \uC138\uC694!":"v016","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBAB8\uC740 \uD070\uB370 \uD314\uC740 \uC9E7\uC544\uC694.":"v017","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uAE43\uD138\uC774 \uB09C \uC791\uC740 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694.":"v018","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974! \uBC1C\uC5D0 \uAC08\uACE0\uB9AC \uBC1C\uD1B1\uC774 \uC788\uC5B4\uC694.":"v019","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uB2ED\uCC98\uB7FC \uC870\uADF8\uB9C8\uD55C \uACF5\uB8E1\uC774\uC5D0\uC694.":"v020","\uCF64\uD504\uC18C\uADF8\uB098\uD22C\uC2A4! \uC791\uC9C0\uB9CC \uBE68\uB77C\uC694. \uCABC\uB974\uB974!":"v021","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uD0C0\uC870\uCC98\uB7FC \uC544\uC8FC \uBE68\uB9AC \uB2EC\uB824\uC694!":"v022","\uAC08\uB9AC\uBBF8\uBB34\uC2A4! \uC774\uBE68\uC774 \uC5C6\uACE0 \uBD80\uB9AC\uAC00 \uC788\uC5B4\uC694.":"v023","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uAC00 \uB3CC\uCC98\uB7FC \uB2E8\uB2E8\uD574\uC694. \uCFF5!":"v024","\uD30C\uD0A4\uCF00\uD314\uB85C\uC0AC\uC6B0\uB8E8\uC2A4! \uBA38\uB9AC\uBF08\uAC00 \uC544\uC8FC \uB450\uAEBC\uC6CC\uC694.":"v025","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uB4F1\uC5D0 \uCEE4\uB2E4\uB780 \uB3DB\uC774 \uC788\uC5B4\uC694.":"v026","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C\uAC00\uC5D0\uC11C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uBA39\uC5B4\uC694.":"v027","\uD504\uD14C\uB77C\uB178\uB3C8! \uD558\uB298\uC744 \uB098\uB294 \uACF5\uB8E1\uC758 \uCE5C\uCC99\uC774\uC5D0\uC694.":"v028","\uD504\uD14C\uB77C\uB178\uB3C8! \uB0A0\uAC1C\uB97C \uD3B4\uACE0 \uD6E8\uD6E8 \uB0A0\uC544\uC694.":"v029","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uB0A0\uAC1C\uAC00 \uBE44\uD589\uAE30\uCC98\uB7FC \uCEE4\uB2E4\uB798\uC694!":"v030","\uCF00\uCC30\uCF54\uC544\uD2C0\uB8E8\uC2A4! \uD558\uB298\uC744 \uB098\uB294 \uB3D9\uBB3C \uC911\uC5D0 \uAC00\uC7A5 \uCEF8\uC5B4\uC694.":"v031","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uC9C0\uB290\uB7EC\uBBF8 \uB124 \uAC1C\uB85C \uD5E4\uC5C4\uCCD0\uC694.":"v032","\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uACF5\uB8E1\uC774\uB791 \uAC19\uC740 \uB54C \uBC14\uB2E4\uC5D0 \uC0B4\uC558\uC5B4\uC694.":"v033","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC5D0\uC11C \uBAA9\uC774 \uAC00\uC7A5 \uAE38\uC5B4\uC694.":"v034","\uC5D8\uB77C\uC2A4\uBAA8\uC0AC\uC6B0\uB8E8\uC2A4! \uAE34 \uBAA9\uC73C\uB85C \uBB3C\uACE0\uAE30\uB97C \uC7A1\uC544\uC694.":"v035","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uBC14\uB2E4\uC758 \uCEE4\uB2E4\uB780 \uC0AC\uB0E5\uAFBC\uC774\uC5D0\uC694!":"v036","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4! \uAF2C\uB9AC\uB97C \uD754\uB4E4\uBA70 \uBE60\uB974\uAC8C \uD5E4\uC5C4\uCCD0\uC694.":"v037","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uB3CC\uACE0\uB798\uCC98\uB7FC \uC0DD\uACBC\uC5B4\uC694. \uB208\uC774 \uC544\uC8FC \uCEE4\uC694.":"v038","\uC774\uD06C\uD2F0\uC624\uC0AC\uC6B0\uB8E8\uC2A4! \uBB3C \uBC16\uC73C\uB85C \uD3F4\uC9DD \uB6F0\uC5B4\uC62C\uB77C\uC694!":"v039","\uC544\uB974\uCF08\uB860! \uC790\uB3D9\uCC28\uB9CC\uD07C \uD070 \uBC14\uB2E4\uAC70\uBD81\uC774\uC5D0\uC694.":"v040","\uC544\uB974\uCF08\uB860! \uB113\uC740 \uC9C0\uB290\uB7EC\uBBF8\uB85C \uCC9C\uCC9C\uD788 \uD5E4\uC5C4\uCCD0\uC694.":"v041","\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!":"v042","\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!":"v043","\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!":"v044","\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!":"v045","\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!":"v046","\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!":"v047","\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!":"v048","\uCCA8\uBC99!":"v049","\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!":"v050","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!":"v051","\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!":"v052","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694.":"v053","\uAE00\uC790\uB97C \uCC3E\uC544\uC694!":"v054","\uC5B4\uB514 \uC788\uC744\uAE4C?":"v055",\uC774\uAC74:"v056","\uCC3E\uC544\uBCFC\uAE4C?":"v057","\uD2F0\uB77C\uB178!":"v058","\uB098\uBB34!":"v059","\uC2A4\uD14C\uACE0!":"v060","\uBC14\uB2E4!":"v061","\uBE0C\uB77C\uD0A4\uC624!":"v062","\uAD6C\uB984!":"v063","\uD2B8\uB9AC\uCF00\uB77C!":"v064","\uB098\uBE44!":"v065","\uC548\uD0AC\uB85C!":"v066","\uD558\uB298!":"v067","\uB78D\uD1A0\uB974!":"v068","\uD3EC\uB3C4!":"v069","\uC2A4\uD53C\uB178!":"v070","\uACE0\uB798!":"v071","\uBAA8\uC0AC!":"v072","\uD1A0\uB07C!":"v073","\uB514\uD50C\uB85C!":"v074","\uC0AC\uACFC!":"v075","\uAC08\uB9AC\uBBF8!":"v076","\uC6B0\uC720!":"v077","\uB9C8\uC774\uC544!":"v078","\uAE30\uCC28!":"v079","\uC0B0!":"v080","\uBB3C!":"v081","\uAF43!":"v082","\uC0C8!":"v083","\uBCC4!":"v084","\uACF0!":"v085","\uCC28!":"v086","\uB2EC!":"v087","\uC18C!":"v088","\uADE4!":"v089","\uD2F0\uB77C\uB178\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v090","\uB098\uBB34\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v091","\uC2A4\uD14C\uACE0\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v092","\uBC14\uB2E4\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v093","\uBE0C\uB77C\uD0A4\uC624\uB294 \uBE44\uC74D\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v094","\uAD6C\uB984\uC740 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v095","\uD2B8\uB9AC\uCF00\uB77C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v096","\uB098\uBE44\uB294 \uB2C8\uC740\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v097","\uC548\uD0AC\uB85C\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v098","\uD558\uB298\uC740 \uD788\uC757\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v099","\uB78D\uD1A0\uB974\uB294 \uB9AC\uC744\uB85C \uC2DC\uC791\uD574\uC694!":"v100","\uD3EC\uB3C4\uB294 \uD53C\uC756\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v101","\uC2A4\uD53C\uB178\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v102","\uACE0\uB798\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v103","\uBAA8\uC0AC\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v104","\uD1A0\uB07C\uB294 \uD2F0\uC755\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v105","\uB514\uD50C\uB85C\uB294 \uB514\uADFF\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v106","\uC0AC\uACFC\uB294 \uC2DC\uC637\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v107","\uAC08\uB9AC\uBBF8\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v108","\uC6B0\uC720\uB294 \uC774\uC751\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v109","\uB9C8\uC774\uC544\uB294 \uBBF8\uC74C\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v110","\uAE30\uCC28\uB294 \uAE30\uC5ED\uC73C\uB85C \uC2DC\uC791\uD574\uC694!":"v111",\uD2F0:"v112",\uB77C:"v113",\uB178:"v114",\uB098:"v115",\uBB34:"v116",\uC2A4:"v117",\uD14C:"v118",\uACE0:"v119",\uBC14:"v120",\uB2E4:"v121",\uBE0C:"v122",\uD0A4:"v123",\uC624:"v124",\uAD6C:"v125",\uB984:"v126",\uD2B8:"v127",\uB9AC:"v128",\uCF00:"v129",\uBE44:"v130",\uC548:"v131",\uD0AC:"v132",\uB85C:"v133",\uD558:"v134",\uB298:"v135",\uB78D:"v136",\uD1A0:"v137",\uB974:"v138",\uD3EC:"v139",\uB3C4:"v140",\uD53C:"v141",\uB798:"v142",\uBAA8:"v143",\uC0AC:"v144",\uB07C:"v145",\uB514:"v146",\uD50C:"v147",\uACFC:"v148",\uAC08:"v149",\uBBF8:"v150",\uC6B0:"v151",\uC720:"v152",\uB9C8:"v153",\uC774:"v154",\uC544:"v155",\uAE30:"v156",\uCC28:"v157",\uAC00:"v158",\uC790:"v159",\uD30C:"v160",\uBCF4:"v161",\uC218:"v162",\uC8FC:"v163",\uD638:"v164",\uC0B0:"v165",\uBB3C:"v166",\uAF43:"v167",\uC0C8:"v168",\uBCC4:"v169",\uACF0:"v170",\uB2EC:"v171",\uC18C:"v172",\uADE4:"v173"};var It,ds,Oo,En,gr,Jd,$d,fl=0,qd=0,f1=!1,Kd=0;function jd(){if(It){It.resume();return}It=new(window.AudioContext||window.webkitAudioContext),ds=It.createDynamicsCompressor(),Oo=It.createBiquadFilter(),Oo.type="lowpass",Oo.frequency.value=2e4,Oo.Q.value=.4,ds.connect(Oo).connect(It.destination),gS(),fS(),En=It.createGain(),En.gain.value=.5,En.connect(ds),Jd=It.createBuffer(1,It.sampleRate*2,It.sampleRate);let i=Jd.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;let t=Qd(!0),e=It.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=.5,gr=It.createGain(),gr.gain.value=0,t.connect(e).connect(gr).connect(ds),t.start();let n=()=>$d=speechSynthesis.getVoices().filter(s=>s.lang.replace("_","-").startsWith("ko")).sort((s,r)=>/yuna|유나|google/i.test(r.name)-/yuna|유나|google/i.test(s.name))[0];window.speechSynthesis&&(n(),speechSynthesis.onvoiceschanged=n)}var Qd=i=>{let t=It.createBufferSource();return t.buffer=Jd,t.loop=!!i,t};function tp(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function si(i,t,e,n,s,r,o,a=ds){let l=It.createOscillator(),c=It.createGain();l.type=i,l.frequency.setValueAtTime(t,n),l.frequency.exponentialRampToValueAtTime(e,n+s+o),tp(c,n,s,r,o),l.connect(c).connect(a),l.start(n),l.stop(n+s+o+.05)}function Bo(i,t,e,n,s,r,o,a=1,l=ds){let c=Qd(),u=It.createBiquadFilter(),h=It.createGain();u.type=t,u.Q.value=a,u.frequency.setValueAtTime(e,i),u.frequency.exponentialRampToValueAtTime(n,i+r+o),tp(h,i,r,s,o),c.connect(u).connect(h).connect(l),c.start(i,Math.random()),c.stop(i+r+o+.05)}var Yd=0,l1=0,uS=[0,2,4,7,9,12,14,16,19,21,24],Yn={egg(){if(!It)return;let i=It.currentTime;Yd=i-l1<1.4?Math.min(Yd+1,10):0,l1=i;let t=523*2**(uS[Yd]/12);si("triangle",t,t,i,.005,.3,.28),si("sine",t*2,t*2,i+.05,.005,.16,.3)},step(i=1){if(!It)return;let t=It.currentTime;si("sine",95,42,t,.004,.34*i,.13),Bo(t,"lowpass",500,150,.09*i,.003,.07)},splash(i=1){if(!It)return;let t=It.currentTime;Bo(t,"bandpass",2400,500,.4*i,.01,.4,.7)},rustle(){if(!It)return;let i=It.currentTime;for(let t=0;t<4;t++)Bo(i+t*.05,"highpass",2500,3800,.16,.005,.07)},puff(){It&&Bo(It.currentTime,"lowpass",1400,200,.3,.03,.4)},thud(i=1){if(!It||i<.03)return;let t=It.currentTime;si("sine",80,26,t,.005,.8*i,.4),Bo(t,"lowpass",400,80,.5*i,.005,.35)},roar(i=0){if(!It)return;if(!i&&zo.me){Ho("me",1);return}let t=It.currentTime,e=i?1:2.1,n=i?1.5:.7,s=It.createBiquadFilter(),r=It.createGain();s.type="lowpass",s.frequency.setValueAtTime(500*e,t),s.frequency.linearRampToValueAtTime(1500*e,t+n*.35),s.frequency.linearRampToValueAtTime(300*e,t+n),s.Q.value=3,tp(r,t,.08,i?.55:.4,n),s.connect(r).connect(ds);for(let l of[1,1.01,1.5]){let c=It.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(75*e*l,t),c.frequency.linearRampToValueAtTime(135*e*l,t+n*.3),c.frequency.exponentialRampToValueAtTime(48*e*l,t+n);let u=It.createOscillator(),h=It.createGain();u.frequency.value=27,h.gain.value=14*e,u.connect(h).connect(c.frequency),c.connect(s),c.start(t),u.start(t),c.stop(t+n+.2),u.stop(t+n+.2)}let o=Qd(!0),a=It.createGain();a.gain.value=.5,o.connect(a).connect(s),o.start(t),o.stop(t+n+.2)},cue(){if(!It)return;let i=It.currentTime;si("triangle",660,660,i,.005,.25,.12),si("triangle",880,880,i+.12,.005,.25,.2)},join(){if(!It)return;let i=It.currentTime;[0,4,7,12].forEach((t,e)=>{let n=440*2**(t/12);si("triangle",n,n,i+e*.08,.005,.25,.25)})},fanfare(){if(!It)return;let i=It.currentTime;[[0,0],[.18,0],[.36,0],[.54,7],[.9,4],[1.15,7],[1.4,12]].forEach(([t,e])=>{for(let n of[0,4,7]){let s=392*2**((e+n)/12);si("triangle",s,s,i+t,.01,.14,t>1.3?1.6:.3)}})}},hl=0,Vs=null,ko={},ep=a1,hS=()=>document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"",d1=i=>ko[i]||=fetch(`voice/${ep[i]}.mp3?${hS()}`).then(t=>t.ok?t.arrayBuffer():Promise.reject()).then(t=>It.decodeAudioData(t)).then(t=>ko[i]=t).catch(()=>{delete ko[i]});async function fS(){let i=Object.keys(ep);for(let t=0;t<i.length;t+=6)await Promise.all(i.slice(t,t+6).map(d1))}function dS(){if(Vs){for(let i of Vs.L){i.onended=null;try{i.stop()}catch{}}Vs=null}window.speechSynthesis&&speechSynthesis.cancel()}var Zd=0;function ri(i,t=1,e=0){if(!It)return!0;let n=Array.isArray(i)?i:[i];if(!e&&(Zd++,n.every(a=>ep[a])&&!n.every(a=>ko[a]instanceof AudioBuffer))){let a=Zd;return Promise.race([Promise.all(n.map(d1)),new Promise(l=>setTimeout(l,2500))]).then(()=>{a===Zd&&ri(n,t,1)}),!0}if(Vs||window.speechSynthesis&&(speechSynthesis.speaking||speechSynthesis.pending)){if(t<hl)return!1;dS()}let r=()=>{hl===t&&(hl=0),En.gain.setTargetAtTime(.5,It.currentTime,.3)};if(hl=t,n.every(a=>ko[a]instanceof AudioBuffer)){let a=It.currentTime+.03,l=Vs={L:[]};return n.forEach((c,u)=>{let h=It.createBufferSource(),f=It.createGain();h.buffer=ko[c],f.gain.value=1.15,h.connect(f).connect(It.destination),h.start(a),a+=h.buffer.duration+.1,l.L.push(h),u===n.length-1&&(h.onended=()=>{Vs===l&&(Vs=null,r())})}),En.gain.setTargetAtTime(.2,It.currentTime,.08),!0}if(!window.speechSynthesis)return hl=0,!0;let o=new SpeechSynthesisUtterance(n.join(" "));return $d&&(o.voice=$d),o.lang="ko-KR",o.rate=t===1?1.15:.92,o.pitch=1.15,En.gain.setTargetAtTime(.22,It.currentTime,.08),o.onend=r,speechSynthesis.speak(o),ri.last=o,!0}function hh(i,t=0){f1=i,Kd=t,It&&i&&fl<It.currentTime&&(fl=It.currentTime+.1),gr&&gr.gain.setTargetAtTime(i?.05:0,It.currentTime,.6)}var pS=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[5,9,12],[7,11,14],[0,4,7]],mS=[12,-1,16,19,-1,16,12,-1,14,-1,11,14,19,-1,-1,-1,16,-1,12,16,21,-1,19,-1,17,16,14,12,14,-1,-1,-1,12,-1,16,19,24,-1,19,16,17,-1,21,-1,19,17,16,14,11,-1,14,-1,19,-1,17,14,12,-1,7,-1,12,-1,-1,-1];function p1(){if(!It||!f1)return;let i=60/126/2,t=[0,2,0,-3,0][Kd],e=Kd===3;for(;fl<It.currentTime+.15;){let n=qd%64,s=pS[n>>3],r=fl,o=l=>261.6*2**((l+t-(e&&[4,9,11,16,21,23].includes((l%24+24)%24)?1:0))/12);if(n%4===0){si("sine",120,45,r,.004,.4,.16,En);let l=s[0]-24;si("triangle",o(l),o(l),r,.01,.32,.3,En)}if(n%4===2&&Bo(r,"highpass",5e3,7e3,.07,.003,.06,1,En),n%2){let l=s[(n>>1)%3];si("sine",o(l),o(l),r,.004,.1,.16,En)}let a=mS[n];a>=0&&Math.floor(qd/64)%3!==2&&(si("triangle",o(a),o(a),r,.008,.15,.32,En),si("sine",o(a)*3,o(a)*3,r,.003,.03,.09,En)),qd++,fl+=i}}var m1=i=>{gr&&gr.gain.setTargetAtTime(i,It.currentTime,.3)},zo={},c1={king:3,rex:3,trike:3,long:3,horn:3,raptor:3,chirp:3,ptero:3,sea:3,mosa:2,me:2},u1=0,g1=0;async function gS(){let i=document.querySelector('script[src*="tv.js"]').src.split("?")[1]||"";for(let t in c1)for(let e=1;e<=c1[t];e++)fetch(`snd/${t}${e}.mp3${i?"?"+i:""}`).then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>It.decodeAudioData(n)).then(n=>(zo[t]||=[]).push(n)).catch(()=>{})}function Ho(i,t=1,e=1){if(!It||t<.03)return!1;let n=It.currentTime;if(!zo[i])return i==="rex"&&Yn.roar(1),!1;if((n<g1||n-u1<.6)&&t<.9)return!0;u1=n;let s=It.createBufferSource(),r=It.createGain(),o=zo[i];return s.buffer=o[Math.floor(Math.random()*o.length)],s.playbackRate.value=e*(.94+Math.random()*.12),r.gain.value=t,s.connect(r).connect(ds),s.start(),En.gain.setTargetAtTime(.3,n,.05),En.gain.setTargetAtTime(.5,n+s.buffer.duration,.4),!0}var np=()=>!!Vs||!!window.speechSynthesis&&speechSynthesis.speaking;function xr(i=1,t=1){if(!It||!zo.king)return!1;let e=It.currentTime,n=It.createBufferSource(),s=It.createGain(),r=zo.king;xr.n=((xr.n??-1)+1)%r.length,n.buffer=r[xr.n],n.playbackRate.value=t,s.gain.value=i,n.connect(s).connect(ds),n.start();let o=n.buffer.duration/t;return g1=e+o*.75,En.gain.cancelScheduledValues(e),En.gain.setTargetAtTime(.05,e,.12),En.gain.setTargetAtTime(.5,e+o*.8,.9),!0}var h1=0;function x1(i){!It||i===h1||(h1=i,Oo.frequency.setTargetAtTime(i?1100:2e4,It.currentTime,.15))}var fh={top:"\uC6B0\uC640, \uAD6C\uB984 \uC704\uB85C \uC62C\uB77C\uC654\uC5B4\uC694!",cloud:"\uBABD\uC2E4\uBABD\uC2E4 \uAD6C\uB984 \uC18D\uC774\uC5D0\uC694!",can:"\uD611\uACE1 \uC0AC\uC774\uB85C \uB0A0\uC544\uAC00\uC694!",vol:"\uB728\uAC70\uC6B4 \uD654\uC0B0\uC774\uC5D0\uC694!",snow:"\uD558\uC580 \uB208\uC0B0\uC774\uC5D0\uC694!",lag:"\uD3ED\uD3EC\uAC00 \uC3F4\uC544 \uB5A8\uC5B4\uC838\uC694!"},dh=["\uCCA8\uBC99! \uBC14\uB2F7\uC18D \uC138\uC0C1\uC774\uC5D0\uC694!","\uCCA8\uBC99!"],ph=["\uD2F0\uB77C\uB178\uAC00 \uCAD3\uC544\uC640\uC694! \uBE68\uB9AC \uB0A0\uC544\uC694!","\uCFF5\uCFF5\uCFF5! \uD2F0\uB77C\uB178\uAC00 \uB530\uB77C\uC640\uC694!"],mh=["\uD734, \uD2F0\uB77C\uB178\uBCF4\uB2E4 \uBE68\uB790\uC5B4\uC694!","\uC6B0\uB9AC\uAC00 \uC774\uACBC\uC5B4\uC694! \uD2F0\uB77C\uB178\uAC00 \uB3CC\uC544\uAC00\uC694."],ip="\uAE00\uC790\uB97C \uCC3E\uC544\uC694!",sp="\uC5B4\uB514 \uC788\uC744\uAE4C?",rp="\uC774\uAC74",op="\uCC3E\uC544\uBCFC\uAE4C?";var xS=["\uAE30\uC5ED","\uC30D\uAE30\uC5ED","\uB2C8\uC740","\uB514\uADFF","\uC30D\uB514\uADFF","\uB9AC\uC744","\uBBF8\uC74C","\uBE44\uC74D","\uC30D\uBE44\uC74D","\uC2DC\uC637","\uC30D\uC2DC\uC637","\uC774\uC751","\uC9C0\uC752","\uC30D\uC9C0\uC752","\uCE58\uC753","\uD0A4\uC754","\uD2F0\uC755","\uD53C\uC756","\uD788\uC757"],_S="\u3131\u3132\u3134\u3137\u3138\u3139\u3141\u3142\u3143\u3145\u3146\u3147\u3148\u3149\u314A\u314B\u314C\u314D\u314E",cp=i=>Math.floor((i.charCodeAt(0)-44032)/588),vS=i=>(i.charCodeAt(i.length-1)-44032)%28>0,dl=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB098\uBB34","\u{1F333}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBC14\uB2E4","\u{1F30A}"],["\uBE0C\uB77C\uD0A4\uC624","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAD6C\uB984","\u2601\uFE0F"],["\uD2B8\uB9AC\uCF00\uB77C","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD558\uB298","\u{1F308}"],["\uB78D\uD1A0\uB974","\uBCA8\uB85C\uD0A4\uB78D\uD1A0\uB974"],["\uD3EC\uB3C4","\u{1F347}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uACE0\uB798","\u{1F433}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uD1A0\uB07C","\u{1F430}"],["\uB514\uD50C\uB85C","\uB514\uD50C\uB85C\uB3C4\uCFE0\uC2A4"],["\uC0AC\uACFC","\u{1F34E}"],["\uAC08\uB9AC\uBBF8","\uAC08\uB9AC\uBBF8\uBB34\uC2A4"],["\uC6B0\uC720","\u{1F95B}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uAE30\uCC28","\u{1F682}"]],up=[["\uD2F0\uB77C\uB178","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uC0B0","\u26F0\uFE0F"],["\uBB3C","\u{1F4A7}"],["\uBAA8\uC0AC","\uBAA8\uC0AC\uC0AC\uC6B0\uB8E8\uC2A4"],["\uAF43","\u{1F337}"],["\uC0C8","\u{1F424}"],["\uC2A4\uD14C\uACE0","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4"],["\uBCC4","\u2B50"],["\uACF0","\u{1F43B}"],["\uC2A4\uD53C\uB178","\uC2A4\uD53C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"],["\uCC28","\u{1F697}"],["\uB098\uBE44","\u{1F98B}"],["\uC548\uD0AC\uB85C","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4"],["\uB2EC","\u{1F319}"],["\uC18C","\u{1F42E}"],["\uB9C8\uC774\uC544","\uB9C8\uC774\uC544\uC0AC\uC6B0\uB77C"],["\uADE4","\u{1F34A}"],["\uB098\uBB34","\u{1F333}"]],hp=[...new Set((dl.map(i=>i[0]).join("")+"\uAC00\uB2E4\uB9C8\uC790\uCC28\uD30C\uD558\uACE0\uAD6C\uB178\uB3C4\uB85C\uBAA8\uBCF4\uC218\uC720\uC8FC\uD638").split(""))],M1=i=>`${i}${vS(i)?"\uC740":"\uB294"} ${xS[cp(i)]}${cp(i)===5?"\uB85C":"\uC73C\uB85C"} \uC2DC\uC791\uD574\uC694!`;function yS(){let i=new Map,t=(e,n)=>i.has(n)||i.set(n,e);for(let e in kn)for(let n of kn[e].say)t("\uC18C\uAC1C",`${e}! ${n}`);for(let e of Object.values(fh))t("\uAC10\uD0C4",e);for(let e of[...dh,...ph,...mh])t("\uC2E0\uB098\uAC8C",e);for(let e of[ip,sp,rp,op])t("\uBB3C\uC74C",e);for(let[e]of[...dl,...up])t("\uB0B1\uB9D0",`${e}!`);for(let[e]of dl)t("\uC18C\uAC1C",M1(e));for(let e of new Set([...hp,...[...dl,...up].map(n=>n[0]).join("")]))t("\uAE00\uC790",e);return[...i].map(([e,n])=>[n,e])}var b1=["#ff8a3d","#2fb6c9"],ap={};function gh(i,t,e){let n=i+t;if(ap[n])return ap[n];let s=document.createElement("canvas");s.width=s.height=320;let r=s.getContext("2d");if(r.textAlign="center",r.textBaseline="middle",e)r.font='230px "Apple Color Emoji","Noto Color Emoji",sans-serif',r.fillText(i,160,176);else{r.shadowColor="#0a1f1488",r.shadowBlur=18,r.shadowOffsetY=6,r.fillStyle=b1[t],r.beginPath(),r.arc(160,156,138,0,7),r.fill(),r.shadowColor="#0000",r.fillStyle="#fffaf0",r.beginPath(),r.arc(160,156,118,0,7),r.fill(),r.fillStyle="#26302a",r.font='168px Jua,"Apple SD Gothic Neo",sans-serif';let a=r.measureText(i);r.fillText(i,160,156+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2)}let o=new wa(s);return o.colorSpace=bn,o.anisotropy=4,ap[n]=o}var _1=()=>{let i=new er(new Si({transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,color:new Et(1.03,1.03,1.03)}));return i.renderOrder=12,i.visible=!1,i},MS=()=>{let i=new oe(new rr(11.6,.32,10,48),new Hi({color:"#ffe9a0",transparent:!0,opacity:.85,fog:!1,depthTest:!1,depthWrite:!1}));return i.renderOrder=11,i.visible=!1,i},ze={on:!1,level:[1,0]},vr=[0,1].map(i=>({i,w:null,n:0,at:0,L:[],miss:0,wait:0,ask:0,show:0,order:[],g:new De,box:document.getElementById("word"+i)})),v1,fp,S1,w1;function dp(i,t,e,n){v1=i,fp=t,w1=e,S1=n;for(let s of vr){for(let r=0;r<3;r++){let o=_1();s.g.add(o),s.L.push({e:o,t:"",p:new U,a:0,on:0,bye:0})}s.ring=MS(),s.pic=_1(),s.g.add(s.ring,s.pic),s.g.visible=!1,v1.add(s.g)}}function pp(){for(let i of vr){i.order=[],i.w=null,i.show=0,i.wait=1.2;for(let t of i.L)t.on=0;i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=i.ring.visible=!1,i.box.className="word"}}function mp(){ze.on=!1;for(let i of vr)i.g.visible=!1,i.box.className="word"}function bS(i){i.order.length||(i.order=[...ze.level[i.i]?dl:up]),i.w=i.order.shift(),i.n=0,i.miss=0,i.box.innerHTML=[...i.w[0]].map(t=>`<b>${t}</b>`).join(""),i.box.className="word on",T1(i)}function T1(i){[...i.box.children].forEach((t,e)=>t.className=e<i.n?"got":e===i.n?"now":"")}var SS=(i,t)=>{let e=[];for(;e.length<t;){let n=hp[Math.floor(Math.random()*hp.length)];n!==i&&!e.includes(n)&&e.push(n)}return e};function y1(i,t){let e=i.w[0][i.n],n=ze.level[i.i],s=n?2:1,r=[e,...SS(e,s-1)].sort(()=>Math.random()-.5),o=n?125:95,a=36,l=t.p.y+3+Math.max(-14,Math.min(8,Math.sin(t.pitch)*40)),c=(f,d,p)=>{let _=(f-(s-1)/2)*a,m=-Math.sin(t.yaw+p),x=-Math.cos(t.yaw+p),y=t.p.x+m*d-x*_,b=t.p.z+x*d+m*_,S=tn(y,b),R=t.sub?S+11:Math.max(0,S)+15+mr(y,b),w=t.sub?-9:Hs-8;return[y,We(l,Math.min(R,w),w),b,Math.max(0,R-(t.sub?Math.min(w,l+14):l+14))]},u=null,h=1e9;for(let f of[0,.35,-.35,.7,-.7,1.1,-1.1])for(let d of[o,o*.7]){let p=[],_=[...Array(s).keys()].reduce((m,x)=>(p.push(c(x,d,f)),m+p[x][3]),0)+Math.abs(f)*4+(d<o?1:0);_<h&&(h=_,u=p)}i.L.forEach((f,d)=>{f.on=d<s?1:0,f.bye=0,f.on&&(f.t=r[d],f.a=0,f.e.material.map=gh(f.t,i.i),f.e.material.needsUpdate=!0,f.p.set(u[d][0],u[d][1],u[d][2]))}),i.ask=0}function gp(i,t,e,n){for(let s of e){let r=vr[s.i];if(r.g.visible=!1,!ze.on||!s.on){r.box.className="word";continue}if(r.show>0){TS(r,s,i,t);continue}if(r.wait>0){r.wait-=i;continue}r.w||bS(r);let o=r.w[0][r.n],a=r.L.find(d=>d.on&&d.t===o);if(!a){y1(r,s);continue}r.ask-=i,r.ask<=0&&(r.ask=8,ri(ze.level[r.i]?r.miss?[o,sp]:[o,ip,o]:[o],2)===!1&&(r.ask=1.2));let l=-Math.sin(s.yaw),c=-Math.cos(s.yaw),u=(a.p.x-s.p.x)*l+(a.p.z-s.p.z)*c,h=a.p.distanceTo(s.p);if(u<-10||h>210){r.miss++,y1(r,s);continue}for(let d of r.L){if(d.e.visible=d.on>0||d.bye>0,d.bye>0){d.bye-=i,d.e.scale.setScalar(21*(1+(1-d.bye/.35)*.8)),d.e.material.opacity=Math.max(0,d.bye/.35);continue}if(!d.on)continue;d.a=Math.min(1,d.a+i*2.5),d.e.material.opacity=d.a;{let x=d.p.distanceTo(s.p),y=(d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l,b=!ze.level[r.i],S=Math.min(1,i*(.8+3*ft(110,25,x)));d.p.y+=(s.p.y+3-d.p.y)*S;let R=b?Math.min(1,i*(.9+3*ft(95,20,x))):Math.abs(y)<15?Math.min(1,i*2.2*ft(80,20,x)):0;d.p.x+=c*y*R,d.p.z-=l*y*R;let w=Math.max(s.sub?-99:0,tn(d.p.x,d.p.z))+9;d.p.y<w&&(d.p.y=w)}d.e.position.copy(d.p),d.e.position.y+=Math.sin(t*1.8+d.p.x)*.8,d.e.scale.setScalar(21*(.6+d.a*.4));let p=(d.p.x-s.p.x)*l+(d.p.z-s.p.z)*c,_=Math.abs((d.p.x-s.p.x)*-c+(d.p.z-s.p.z)*l);if(!r.L.some(x=>x!==d&&x.on&&Math.abs((x.p.x-s.p.x)*-c+(x.p.z-s.p.z)*l)<_)&&p<11&&p>-9&&_<22&&Math.abs(d.p.y-3-s.p.y)<26&&d.a>.5)if(d.on=0,d.bye=.35,d.t===o){wS(r,s,d,o);break}else ri([rp,d.t,o,op],3),Yn.puff(),r.ask=5,r.miss++}let f=a.on&&(r.miss>0||!ze.level[r.i]);r.ring.visible=!!f,f&&(r.ring.position.copy(a.e.position),r.ring.lookAt(s.p.x,s.p.y,s.p.z),r.ring.scale.setScalar(1+Math.sin(t*4)*.06))}}function wS(i,t,e,n){Yn.egg(),S1(t.i),fp(e.p.x,e.p.y,e.p.z,26,["#ffe680","#ffffff",b1[i.i]],9,9,4,t.vel,{glow:2.2});for(let a of i.L)a.on=0;i.n++,i.miss=0,T1(i);let s=i.w[0];if(i.n<s.length){ri([n],3),i.wait=.9;return}i.show=6.4,i.ring.visible=!1,i.box.className="word on full";let r=cp(s),o=kn[i.w[1]];if(setTimeout(Yn.fanfare,350),ri(ze.level[i.i]?[n,`${s}!`,M1(s)]:[n,`${s}!`],3),o){i.dino=Wu(i.w[1]);let a=sl(i.w[1]);i.dk=Math.min(20/a,26/a),i.dino.rotation.order="YXZ",i.g.add(i.dino),i.king=i.w[1]==="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",i.king&&(i.show=9),i.cried=0}else i.pic.material.map=gh(i.w[1],0,1),i.pic.material.needsUpdate=!0;if(ze.level[i.i]){let a=document.createElement("i");a.textContent=_S[r],i.box.prepend(a)}}var _r=new U,lp={ph:0,k:.5,roar:0};function TS(i,t,e,n){i.show-=e;let s=Math.min(1,((i.dino&&i.king?9:6.4)-i.show)*1.8)*Math.min(1,i.show*2),r=(i.dino&&i.king?9:6.4)-i.show;for(let o of i.L)o.bye>0&&(o.bye-=e,o.e.material.opacity=Math.max(0,o.bye/.35)),o.e.visible=o.bye>0;if(_r.set(0,i.dino?-2.5:3,-34).applyEuler(new Ze(t.pitch*.92-.1,t.yaw,0,"YXZ")).add(t.p),_r.y+=4,i.dino&&!i.cried&&r>(i.king?3.2:2.6)){i.cried=1;let o=kn[i.w[1]];i.king?(xr(1),setTimeout(()=>w1(.8),1050)):Ho(o.cry,.8,o.pit)}i.dino?(i.dino.position.copy(_r),i.dino.scale.setScalar(Math.max(.01,i.dk*s)),i.dino.rotation.y=t.yaw+1.9+Math.sin(r*.9)*.5,lp.ph+=e*5,lp.roar=i.king?ft(4.1,4.5,r)*ft(7.6,6.8,r):r>2.4&&r<4?Math.sin((r-2.4)/1.6*Math.PI):0,i.dino.userData.anim(n,lp)):(i.pic.visible=!0,i.pic.material.opacity=s,i.pic.position.copy(_r),i.pic.position.y+=Math.sin(r*3)*.8,i.pic.scale.setScalar(16*(.4+.6*s))),Math.random()<e*9&&fp(_r.x+(Math.random()-.5)*26,_r.y+Math.random()*12,_r.z+(Math.random()-.5)*8,3,["#ffe680","#ffffff","#ff9ac0"],3,4,3,t.vel,{glow:2.2}),i.show<=0&&(i.dino&&(i.g.remove(i.dino),i.dino=null),i.pic.visible=!1,i.w=null,i.wait=1,i.box.className="word")}function xh(i){let t=vr[0];t.g.visible=!!i,i?(t.L.forEach((e,n)=>{e.e.visible=!0,e.e.material.map=gh("\uAC00",0),e.e.position.set(n*9,50,260),e.e.scale.setScalar(9)}),t.ring.visible=t.pic.visible=!0,t.ring.position.set(0,50,260),t.pic.position.set(0,50,260),t.pic.material.map=gh("\u2B50",0,1)):t.ring.visible=t.pic.visible=!1}var xp=i=>{for(let t of vr)t.g.visible=ze.on&&t.i===i.i&&!!t.w},ES=vr;var AS={leaf:'<path d="M20 4C10 4 4 9 4 15c0 2 .8 3.7 2 5 1-5 4-8 8-10-3 3-5.5 6-6.5 11C14 22 20 16 20 4z"/>',meat:'<path d="M14.5 3.5a6 6 0 0 0-6.2 7.6c.3 1.2 0 2-.8 2.8L5.6 15.8a2.2 2.2 0 1 0-1.5 3 2.2 2.2 0 1 0 3.9 1.1l1.7-1.8c.8-.8 1.7-1.1 2.9-.8a6 6 0 1 0 1.9-13.8z"/>',fish:'<path d="M2 12c3-5 8-6.5 12-4.5 1.5.8 2.8 1.9 3.8 3L22 7v10l-4.2-3.5c-1 1.1-2.3 2.2-3.8 3C10 18.5 5 17 2 12zm5-1.8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>'},RS=document.getElementById("tags"),CS=[0,1].map(()=>Array.from({length:4},()=>{let i=document.createElement("div");return i.className="tag",i.innerHTML="<i></i><b></b>",RS.appendChild(i),{e:i,P:null,a:0}})),ps=new U;function yp(i,t,e){let n=i.filter(r=>r.on),s=n.length>1;i.forEach((r,o)=>{let a=[];if(t&&r.on)for(let _ of ii){if(_.near>320)continue;let m=r.cam,x=m.position.y<0,y=null,b=1e9;for(let R of _.m){if(!R.g.visible||R.kid)continue;let w=R.top.distanceTo(m.position);w<b&&R.top.y>-1!==x&&(ps.copy(R.top).project(m),ps.z<1&&Math.abs(ps.x)<.93&&ps.y<.9&&ps.y>-.9&&(y=R,b=w))}if(!y||b>75+y.len*3.2)continue;let S=0;for(let R=1;R<7;R++){let w=R/7,g=m.position.y+(y.top.y-m.position.y)*w;tn(m.position.x+(y.top.x-m.position.x)*w,m.position.z+(y.top.z-m.position.z)*w)>g&&(S=1)}S||a.push([b,_,y])}a.sort((_,m)=>_[0]-m[0]);let l=new Set,c=a.filter(_=>!l.has(_[1].name)&&l.add(_[1].name)).slice(0,4),u=CS[o];for(let _ of u)_.hit=null;for(let _ of c){let m=u.find(x=>x.P===_[1]);m&&(m.hit=_)}for(let _ of c)if(!u.some(m=>m.hit===_)){let m=u.find(x=>!x.hit&&x.a<.05);if(m){m.hit=_,m.P=_[1],m.D=_[2];let x=kn[_[1].name];m.e.dataset.at=x.at,m.e.firstChild.innerHTML=`<svg viewBox="0 0 24 24">${AS[x.food]}</svg>`,m.e.lastChild.textContent=_[1].name}}let h=n.indexOf(r),f=s?innerWidth/2:innerWidth,d=s?h*f:0,p=Math.min(innerWidth/100,innerHeight*.0178);for(let _ of u){if(_.a+=((_.hit?1:0)-_.a)*Math.min(1,e*(_.hit?6:9)),_.a<.03){_.shown&&(_.e.style.opacity=0,_.shown=0);continue}if(_.hit&&(_.D=_.hit[2]),ps.copy(_.D.top).project(r.cam),ps.z>1){_.a=0;continue}let m=_.D.top.distanceTo(r.cam.position),x=Math.max(.55,Math.min(1.15,34/m+.38)),y=(_.P.name.length*2.7+6)*p*x/2,b=d+Math.max(y,Math.min(f-y,(ps.x*.5+.5)*f)),S=Math.max(7*p*x,(.5-ps.y*.5)*innerHeight);_.shown=1,_.e.style.opacity=_.a.toFixed(2),_.e.style.transform=`translate(${b.toFixed(1)}px,${S.toFixed(1)}px) translate(-50%,-100%) scale(${(x*(.7+_.a*.3)).toFixed(3)})`}})}var vp={},E1={land:"#4f8f45",sea:"#1e88a8",sky:"#5a78c8"};function Mp(i){if(vp[i])return vp[i];let t=kn[i],e=vp[i]=document.createElement("canvas"),n=e.width=640,s=Lg(i),r=s&&t.m*(s.y1-Math.min(0,s.y0))/(s.z1-s.z0)>t.m*.5,o=e.height=r?400:250,a=e.getContext("2d"),l=o-16,c=s?s.z1-s.z0:1,u=s?(s.y1-Math.min(0,s.y0))/c*t.m:t.m*.34,h=Math.min((n-70)/(t.m+1.2),(o-34)/Math.max(1.05,u)),f=1*h,d=(n-(t.m+1.2)*h)/2+1.2*h;if(a.fillStyle=E1[t.at],s){let p=t.m/c*h,_=Math.min(0,s.y0);a.beginPath();for(let m=0;m<s.T.length;m+=6){let x=[0,2,4].map(y=>[d+(s.T[m+y]-s.z0)*p,l-(s.T[m+y+1]-_)*p]);(x[1][0]-x[0][0])*(x[2][1]-x[0][1])-(x[2][0]-x[0][0])*(x[1][1]-x[0][1])<0&&x.reverse(),a.moveTo(...x[0]),a.lineTo(...x[1]),a.lineTo(...x[2]),a.closePath()}a.fill("nonzero"),a.lineWidth=1.6,a.lineJoin="round",a.strokeStyle=E1[t.at],a.stroke()}else{let p=t.m*h,_=d+p/2,m=l-p*.17;a.beginPath(),a.moveTo(_,m-p*.035);for(let x of[1,-1])a.moveTo(_,m-p*.03),a.quadraticCurveTo(_+x*p*.13,m-p*.12,_+x*p*.2,m-p*.1),a.quadraticCurveTo(_+x*p*.36,m-p*.12,_+x*p*.5,m+p*.02),a.quadraticCurveTo(_+x*p*.3,m-p*.02,_+x*p*.2,m+p*.06),a.quadraticCurveTo(_+x*p*.1,m+p*.02,_,m+p*.1),a.closePath();a.fill(),a.beginPath(),a.ellipse(_,m+p*.01,p*.035,p*.09,0,0,7),a.fill(),a.beginPath(),a.moveTo(_-p*.022,m-p*.07),a.lineTo(_,m-p*.17),a.lineTo(_+p*.022,m-p*.07),a.fill()}{let p=f,_=d-.75*h,m=(x,...y)=>{a.lineWidth=p*x,a.beginPath(),y.forEach(([b,S],R)=>R?a.lineTo(_+b*p,l-S*p):a.moveTo(_+b*p,l-S*p)),a.stroke()};a.fillStyle=a.strokeStyle="#ff8a3d",a.lineCap=a.lineJoin="round",a.beginPath(),a.arc(_,l-p*.8,p*.185,0,7),a.fill(),m(.14,[-.055,.55],[.055,.55],[.085,.34],[-.085,.34],[-.055,.55]),m(.105,[-.075,.32],[-.085,.055]),m(.105,[.075,.32],[.085,.055]),m(.08,[-.09,.56],[-.21,.4]),m(.08,[.09,.56],[.25,.69])}return e}var IS="pjagaulfivafamhhiveg.supabase.co",PS="sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI",LS={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function A1(i,t,e){let n="realtime:dino-ride-"+i,s,r=0,o=!1,a,l=500,c=!1,u=(f,d,p=n)=>{s&&s.readyState===1&&s.send(JSON.stringify({topic:p,event:f,payload:d,ref:String(++r),join_ref:"1"}))};function h(){s=new WebSocket(`wss://${IS}/realtime/v1/websocket?apikey=${PS}&vsn=1.0.0`);let f=s;s.onopen=()=>{u("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}}),clearInterval(a),a=setInterval(()=>u("heartbeat",{},"phoenix"),2e4)},s.onmessage=d=>{let p;try{p=JSON.parse(d.data)}catch{return}p.topic===n&&(p.event==="phx_reply"&&!o&&p.payload&&p.payload.status==="ok"?(o=!0,l=500,e(!0)):p.event==="broadcast"&&p.payload&&p.payload.payload?t(p.payload.payload):(p.event==="phx_error"||p.event==="phx_close")&&f.close())},s.onclose=()=>{f===s&&(clearInterval(a),o&&(o=!1),e(!1),c||(setTimeout(h,l),l=Math.min(l*1.7,6e3)))}}return h(),{send(f){o&&u("broadcast",{type:"broadcast",event:"m",payload:f})},get ready(){return o},kick(){s&&s.readyState>1&&(l=300)},close(){c=!0,s&&s.close()}}}function R1(i,t,e){let n,s,r=[];return{async signal(o){if(window.RTCPeerConnection)try{if(o.k==="offer"){try{n&&n.close()}catch{}r=[],s=null;let a=n=new RTCPeerConnection(LS);n.ondatachannel=l=>{s=l.channel,s.onmessage=c=>{try{e(JSON.parse(c.data))}catch{}}},n.onicecandidate=l=>l.candidate&&a===n&&t({k:"ice",to:i,c:l.candidate.toJSON()}),await n.setRemoteDescription({type:"offer",sdp:o.sdp}),await n.setLocalDescription(await n.createAnswer()),t({k:"answer",to:i,sdp:a.localDescription.sdp});for(let l of r)await n.addIceCandidate(l);r=[]}else o.k==="ice"&&(n&&n.remoteDescription?await n.addIceCandidate(o.c):r.push(o.c))}catch(a){console.warn("rtc",a)}},send(o){return s&&s.readyState==="open"?(s.send(JSON.stringify(o)),!0):!1},get open(){return!!s&&s.readyState==="open"},close(){try{n&&n.close()}catch{}n=s=null}}}var{lerp:pi,clamp:zn,ss:Sh,LOOK:Go,ground:ms}=Uo,Ce=i=>document.getElementById(i),gs=new URLSearchParams(location.search),DS=["#ff8a3d","#2fb6c9"],Th="drive",Eh="fly",br=(i,t,e)=>new U(i,t,e),re="title",F1=0,Ap=!1,te=[0,1].map(i=>({i,on:i===0,p:br(0,60,210),vel:br(0,0,0),yaw:0,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:0,idle:0,wp:0,sub:0,cloud:0,rig:new De,mount:null,cam:new Ln(68,16/9,.15,5e3)})),An=new Iu({antialias:!1,powerPreference:"high-performance"}),xn=Math.min(devicePixelRatio||1,gs.has("lo")?1:Math.min(1.5,Math.sqrt(23e5/(innerWidth*innerHeight))));An.shadowMap.enabled=!0;An.shadowMap.type=cr;An.shadowMap.autoUpdate=!1;An.toneMapping=ui;Ce("stage").appendChild(An.domElement);var en=new Jr;en.fog=new va("#fff",500,2700);var vh=new Oa(16777215,8947848,.5),Kn=new ka(16777215,3),O1=new U(.42,.36,-.83).normalize(),NS=new U(.58,.74,-.34).normalize();Kn.castShadow=!0;Kn.shadow.mapSize.set(2048,2048);Object.assign(Kn.shadow.camera,{near:1,far:1100});Kn.shadow.bias=-5e-4;Kn.shadow.radius=3;en.add(vh,Kn,Kn.target);var ml=new Ue({side:Sn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{top:{value:new Et},hor:{value:new Et},sunC:{value:new Et},star:{value:0},cov:{value:.5},white:{value:0},sd:{value:O1},uN:pn.uN,uTime:pn.uTime},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime,white;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(mix(c,vec3(.93,.96,1.),white),1.);}`}),$o=new oe(new Nn(800,48,24),ml);$o.renderOrder=-10;$o.frustumCulled=!1;en.add($o);var B1=(i,t)=>{let e=ml.uniforms;e.top.value.copy(i.top),e.hor.value.copy(i.hor),e.sunC.value.copy(i.sun),e.cov.value=i.cov,e.star.value=t},US=new fo(An),gl=new Jr,FS=new oe($o.geometry,ml);gl.add(FS);{let i=new oe(new As(790,40).rotateX(-Math.PI/2),new Hi);i.position.y=-12,gl.add(i),gl.userData.g=i}var OS=Go.map(i=>(B1(i,0),gl.userData.g.material.color.copy(i.gnd).multiplyScalar(.55),US.fromScene(gl,.02,1,1e3).texture)),C1=Array.from({length:22},()=>{let i=new er(new Si({map:Wn.smoke,transparent:!0,depthWrite:!1,rotation:Math.random()*6}));return i.renderOrder=7,en.add(i),i}),Sp=class extends Ai{constructor(){super(),this.needsSwap=!1}render(t,e,n){QS(n)}},BS=new $e(4,4,{type:hn,samples:gs.has("lo")?0:4}),Xo=new Nu(An,BS),Rp=new yo(new nt(256,256),.3,.7,1),Cp=new vo({uniforms:{tDiffuse:{value:null},uTime:pn.uTime,ex:{value:1.75},two:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`});Cp.material.toneMapped=!1;Xo.addPass(new Sp);Xo.addPass(Rp);Xo.addPass(Cp);var Ml=700,Mr=new lr,Ip=[],bp=0;{let i=new ci(1,1);Mr.index=i.index,Mr.attributes.position=i.attributes.position,Mr.attributes.uv=i.attributes.uv}var yh=new Zn(new Float32Array(Ml*4),4),wp=new Zn(new Float32Array(Ml*4),4);Mr.setAttribute("iA",yh);Mr.setAttribute("iC",wp);Mr.instanceCount=Ml;var Pp=new oe(Mr,new Ue({transparent:!0,depthWrite:!1,uniforms:{t:{value:Wn.soft},s:{value:Wn.smoke},uBend:pn.uBend,uCamZ:pn.uCamZ},vertexShader:"attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}"}));for(let i=0;i<Ml;i++)Ip.push({t:0});Pp.frustumCulled=!1;Pp.renderOrder=5;en.add(Pp);var _h=new Et;function Pi(i,t,e,n,s,r=5,o=5,a=1,l=null,c={}){for(let u=0;u<n;u++){let h=Ip[bp];_h.set(s[u%s.length]).multiplyScalar(c.glow||1),Object.assign(h,{T:(.5+Math.random()*.6)*(c.life||1),x:i+(Math.random()-.5),y:t,z:e,vx:(Math.random()-.5)*r*2,vy:Math.random()*o+(c.dust?.3:1),vz:(Math.random()-.5)*r*2,k:a*(.13+Math.random()*.2)*(c.dust?7:1),g:c.rise?-3:c.dust?1:11,dust:c.dust,r:_h.r,gg:_h.g,b:_h.b,a:c.a||1}),l&&(h.vx+=l.x,h.vy+=l.y,h.vz+=l.z),h.t=h.T,bp=(bp+1)%Ml}}function kS(i){Ip.forEach((t,e)=>{if(t.t>0){t.t-=i,t.vy-=t.g*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i;let n=Math.max(0,t.t/t.T),s=t.k*(t.dust?1.7-n:Math.min(1,n*2.5));yh.setXYZW(e,t.x,t.y,t.z,s),wp.setXYZW(e,t.r,t.gg,t.b,t.dust?1+n*.55*t.a:t.a*Math.min(1,n*3))}else yh.setW(e,0)}),yh.needsUpdate=wp.needsUpdate=!0}function Sr(){An.setPixelRatio(xn),An.setSize(innerWidth,innerHeight),Xo.setPixelRatio(xn),Xo.setSize(innerWidth,innerHeight),Rp.setSize(innerWidth*xn*.5,innerHeight*xn*.5)}addEventListener("resize",()=>{xn=Math.min(xn,Math.sqrt(23e5/(innerWidth*innerHeight))),Sr()});Sr();var qo=gs.get("code")||sessionStorage.dinoCode;/^[A-Z2-9]{5}$/.test(qo||"")||(qo=Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[i%31]).join(""));sessionStorage.dinoCode=qo;var Ws=new Map,Li=null;function k1(){Li||(Li=A1(qo,Mh,i=>{Ce("net").textContent=i?"":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",i&&Li.send({k:"tv"})}))}var Lp=new URL("handle.html",location.href);Lp.search="";Lp.hash=qo;{let i=dg(0,"M");i.addData(Lp.href),i.make();let t=i.getModuleCount(),e="";for(let n=0;n<t;n++)for(let s=0;s<t;s++)i.isDark(n,s)&&(e+=`M${s} ${n}h1v1h-1z`);Ce("qr").innerHTML=`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#1d2a22" d="${e}"/></svg>`}function Mh(i,t){if(!i||typeof i.id!="string"||i.id.length>16)return;let e=Ws.get(i.id);if(i.k==="hello"){if(!e){let n=[...Ws.values()].filter(r=>Zi()-r.seen<6e3).map(r=>r.slot),s=[0,1].find(r=>!n.includes(r));if(s===void 0){Li.send({k:"full",to:i.id});return}for(let[r,o]of Ws)o.slot===s&&(o.rtc.close(),Ws.delete(r));e={id:i.id,slot:s,seen:Zi(),at:-1},e.rtc=R1(i.id,r=>Li.send(r),r=>Mh({...r,id:e.id},!0)),Ws.set(i.id,e),Yn.join()}e.seen=Zi(),Li.send({k:"welcome",to:i.id,slot:e.slot,phase:re,mode:Th,kind:Eh}),Np();return}if(!e){i.k==="s"&&Zi()-(Mh.t||0)>800&&(Mh.t=Zi(),Li.send({k:"who",to:i.id}));return}if(e.seen=Zi(),i.k==="offer"||i.k==="ice"&&i.to==="tv")e.rtc.signal(i);else if(i.k==="s"){let n=+i.v,s=+i.n;if(Number.isFinite(n)&&(s>e.at||s<e.at-200)){e.at=s;let r=te[e.slot];r.input=zn(n,-1,1),r.lift=zn(+i.u||0,-1,1),i.r&&(te[e.slot].want=1);let o=i.h?1:0;o!==e.h&&((e.h!==void 0||o)&&vl(r,o,e),e.h=o)}}else i.k==="go"&&re==="lobby"&&Fp()}var Zi=()=>performance.now(),_s=()=>[...Ws.values()].filter(i=>Zi()-i.seen<6e3),z1=i=>{for(let t of _s())t.rtc.send(i);Li&&Li.send(i)};setInterval(()=>{if(!Li)return;let i=_s();for(let t of Ws.values())Zi()-t.seen>6e3&&(te[t.slot].input=te[t.slot].lift=0);re==="lobby"&&Np(),i.length&&Li.send({k:"st",phase:re,mode:Th,kind:Eh})},2500);var Ah=i=>{for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);document.body.dataset.phase=re,document.activeElement&&document.activeElement.blur()};function zS(){let i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&!gs.has("nofs")&&i.requestFullscreen().catch(()=>{})}var Dp=i=>{ze.on=i,Ce("lobby").classList.toggle("study",i),H1(),jd(),zS(),k1(),re="lobby",Ah("lobby"),Np()},H1=()=>document.querySelectorAll(".lv button").forEach(i=>i.classList.toggle("pick",ze.level[+i.dataset.s]===+i.dataset.v));Ce("bDrive").onclick=()=>Dp(!1);Ce("bStudy").onclick=()=>Dp(!0);for(let i of document.querySelectorAll(".lv button"))i.onclick=()=>{ze.level[+i.dataset.s]=+i.dataset.v,H1()};Ce("bGo").onclick=()=>{jd(),Fp()};Ce("bBack").onclick=()=>Rh();function Np(){let i=_s();[0,1].forEach(t=>{let e=i.find(n=>n.slot===t);Ce("seat"+t).classList.toggle("in",!!e),Ce("seat"+t).querySelector("b").textContent=e?"\uC900\uBE44\uB410\uC5B4\uC694":t?"\uB450 \uBC88\uC9F8 \uD578\uB4DC\uD3F0":"\uCCAB \uBC88\uC9F8 \uD578\uB4DC\uD3F0"}),Ce("bGo").textContent=i.length?"\uCD9C\uBC1C!":"\uD0A4\uBCF4\uB4DC\uB85C \uD574 \uBCF4\uAE30",re==="ride"&&i.some(t=>t.slot===1)&&!te[1].on&&HS(te[1])}function Up(i,t,e,n,s){i.p.set(t,e,n),Object.assign(i,{yaw:s,pitch:0,steer:0,climb:0,input:0,lift:0,roar:0,boost:0,speed:24,idle:0,wp:0,sub:0}),vl(i,0)}function HS(i){let t=te[1-i.i];Up(i,t.p.x+Math.cos(t.yaw)*16,t.p.y+4,t.p.z-Math.sin(t.yaw)*16,t.yaw),i.on=!0,Ce("hud").classList.toggle("two",te[0].on&&te[1].on),Jo=0}function Rh(){mp(),re="title",hh(!1),te[1].on=!1,te[0].on=!0,Up(te[0],20,62,330,0),te[0].idle=99,Jo=0,Ah("title"),z1({k:"st",phase:re,mode:Th,kind:Eh})}function Fp(){let i=_s();te[0].on=!i.length||i.some(e=>e.slot===0),te[1].on=i.some(e=>e.slot===1);let t=te[0].on&&te[1].on;te.forEach(e=>Up(e,t?e.i?11:-11:0,48,300,0));for(let e of ii)e.said=-999;for(let e in Yo)delete Yo[e];pp();for(let e in yr)delete yr[e];re="count",F1=Zi(),Tp=9,Ah("hud"),Ce("hud").classList.toggle("two",t),Ce("name").className="",Jo=0,hh(!0,0),z1({k:"st",phase:"ride",mode:Th,kind:Eh})}var Yo={},xs=-9;function G1(i){let t=kn[i.name],e=Yo[i.name]=(Yo[i.name]||0)+1;for(let n of ii)n.name===i.name&&(n.said=Xs);xs=6.5,i.name===Op&&(Ii={P:i,t:4.6}),Ce("nameT").textContent=i.name,Ce("nameT").style.fontSize=i.name.length>8?"calc(var(--u)*2.6)":"",Ce("name").dataset.at=t.at,Ce("pic").replaceChildren(Mp(i.name)),Ce("name").className="on",ri(`${i.name}! ${t.say[(e-1)%t.say.length]}`,2)}var Xs=0,Ii=null,wh=-99,Op="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4";function GS(i){for(let t of te)t.on&&(t.quake=Math.max(t.quake||0,i));for(let t of _s())t.rtc.send({k:"buzz"})}function Zo(i,t){let e=1-ft(60,380,i.near),n=i.m.find(s=>!s.kid);if(!(re!=="ride"||e<.04||!n)){if(!t&&(Xs-wh<16||Ii||np())){n.roar=1.4,Ho("rex",.3*e,.9);return}xr(e*(ze.on?.45:1)*(te.every(s=>!s.on||s.sub)?.5:1))&&(wh=Xs,setTimeout(()=>{n.roar=3.6,i1(i,210);for(let s of te)s.on&&(s.quake=Math.max(s.quake||0,1-ft(30,230,s.p.distanceTo(n.g.position))));if(i.near<170){for(let r of _s())r.rtc.send({k:"buzz"});let s=n.g.position;Pi(s.x,s.y+1,s.z,34,["#e8d9b4","#cdbb92"],16,5,6,null,{dust:1,a:.5,life:1.6})}},1050))}}function VS(i){if(re!=="ride"){Ii=null;return}if(Ii&&(Ii.t-=i)<0&&(!np()||Ii.t<-5)){let e=Ii.P;Ii=null,Zo(e,1)}let t=ze.on;for(let e of ii){if(e.near>150)continue;if(e.cry-=i,e.cry<0){e.cry=8+Math.random()*12;let o=e.m.find(a=>a.g.visible&&!a.kid);o&&xs<2&&(e.name===Op?Zo(e):(o.roar=Math.max(o.roar,1.1),gn.cry(e,o)))}if(t||xs>-2.5||Xs-e.said<75)continue;let n=e.who,s=_l(n),r=0;for(let o of e.m){if(!o.g.visible||o.ds>72+o.len*1.8)continue;let a=o.g.position;(a.x-n.p.x)*s.x+(a.y-n.p.y)*s.y+(a.z-n.p.z)*s.z>o.ds*.62&&a.y>-2.5!=n.sub>0&&(r=1)}if(r){G1(e);break}}}var V1=i=>1-ft(20,190,i.near);gn.king=i=>Zo(i);gn.dare=(i,t)=>re==="ride"&&!ze.on&&(t||!Ii&&xs<3.5&&Yo[i.name]>0);gn.chase=(i,t,e)=>{e?ri(ph[i.tag=1-(i.tag??1)],3):Xs-wh>6&&Zo(i,1)};gn.safe=(i,t,e)=>{re==="ride"&&!ze.on&&t.on&&ri(mh[i.tag??0],2)};gn.cry=(i,t,e)=>{if(i.name===Op&&e&&!t.kid)return Zo(i,1);re==="ride"&&Ho(kn[i.name].cry,V1(i)*(e?1:.55)*(ze.on?.4:1),kn[i.name].pit*(t.kid?1.5:1))};gn.splash=(i,t,e)=>{if(Pi(i,.4,t,14,["#e8f6f7","#ffffff"],4,9,3),re==="ride"){let n=1e9;for(let s of te)s.on&&(n=Math.min(n,Math.hypot(i-s.p.x,t-s.p.z)));n<130&&Yn.splash(.35*(1-n/130))}};gn.thud=(i,t,e=1)=>{if(!(i.near>190)){if(re==="ride"&&Yn.thud(V1(i)*.7*e),e>1)for(let n of te)n.prey===i&&(n.quake=Math.max(n.quake||0,.3*(1-ft(25,110,i.near))));Pi(t.g.position.x,t.g.position.y+4,t.g.position.z,8,["#e8d9b4"],3,3,3,null,{dust:1,a:.5})}};var Bp={};addEventListener("keydown",i=>{/^(Arrow|Space)/.test(i.code)&&re!=="title"&&re!=="lobby"&&i.preventDefault(),!i.repeat&&(Bp[i.code]=1,re==="ride"&&(i.code==="Space"&&(te[0].want=1),i.code==="KeyF"&&(te[1].want=1),i.code==="Enter"&&vl(te[0],!te[0].stop),i.code==="KeyE"&&vl(te[1],!te[1].stop)),i.code==="Escape"&&re!=="title"&&Rh())});addEventListener("keyup",i=>Bp[i.code]=0);var Tp=9,Jo=0,xl=0,yr={},WS=br(0,0,0),_l=i=>WS.set(-Math.sin(i.yaw)*Math.cos(i.pitch),Math.sin(i.pitch),-Math.cos(i.yaw)*Math.cos(i.pitch)),W1=i=>Math.atan2(Math.sin(i),Math.cos(i)),Vo=(i,t)=>{let e=ms(i,t);return e>-4?Math.max(0,e):e<-12?e:(e+4)*1.5};function XS(i){let t=Vd;if(i.idle<90&&!i.auto){let o=1e9;t.forEach((a,l)=>{let c=Math.hypot(a[0]-i.p.x,(a[1]-i.p.y)*2,a[2]-i.p.z);c<o&&(o=c,i.wp=l)}),i.wp=(i.wp+1)%t.length}i.auto=1;let e=t[i.wp];Math.hypot(e[0]-i.p.x,e[2]-i.p.z)<48&&(i.wp=(i.wp+1)%t.length,e=t[i.wp]);let n=e[0]-i.p.x,s=e[2]-i.p.z,r=Math.hypot(n,s);return[zn(-W1(Math.atan2(-n,-s)-i.yaw)*1.7,-1,1),zn((e[1]-i.p.y)/Math.max(40,r)*2.4,-1,1)]}function vl(i,t,e){if(t=t?1:0,!(re!=="ride"&&t)&&i.stop!==t){if(i.stop=t,i.idle=0,!e)for(let n of _s())n.slot===i.i&&(n.h=t,n.rtc.send({k:"hold",v:t}));t&&(Yn.puff(),i.ask=.7)}}function qS(i){if(ze.on||Ii||xs>3)return;let t=_l(i).clone(),e=null,n=1e9;for(let s of ii)if(!(s.near>190))for(let r of s.m){if(!r.g.visible)continue;let o=r.g.position,a=o.distanceTo(i.p),l=((o.x-i.p.x)*t.x+(o.z-i.p.z)*t.z)/Math.max(1,Math.hypot(o.x-i.p.x,o.z-i.p.z)*Math.hypot(t.x,t.z));a<90+r.len*1.5&&l>.8&&o.y>-2.5!=i.sub>0&&a*(1.6-l)<n&&(n=a*(1.6-l),e=s)}e&&G1(e)}function YS(i,t){let e=i.i?["KeyD","KeyA","KeyW","KeyS"]:["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"],n=w=>Bp[e[w]]?1:0,s=zn(i.input+n(0)-n(1),-1,1),r=zn(i.lift+n(2)-n(3),-1,1);Math.abs(s)+Math.abs(r)>.06&&re!=="title"?(i.idle=0,i.auto=0):i.idle+=t,(re==="title"||i.idle>15&&!i.stop)&&([s,r]=XS(i)),i.stop&&i.idle>180&&vl(i,0),i.ask>0&&(i.ask-=t)<=0&&i.stop&&qS(i),re==="count"&&(s=r=0);let o=i.p,a=-Math.sin(i.yaw),l=-Math.cos(i.yaw),c=0,u=1,h=0,f=(w,g)=>{let v=Math.cos(w),E=Math.sin(w),M=a*v-l*E,C=l*v+a*E;return ms(o.x+M*g,o.z+C*g)},d=f(0,26),p=f(0,52),_=Math.max(d-o.y+5,(p-o.y+5)*.6);if(_>0){let w=Math.max(f(-.6,30),f(-.95,24)),g=Math.max(f(.6,30),f(.95,24)),v=zn(_/14,0,1);Math.min(w,g)<o.y-3?c=(w<g?-1:1)*v*1.5:(h=v,c=(w<g?-1:1)*v*.7),u=1-v*.5}i.stop&&(c=h=0);let m=Math.hypot(o.x,o.z);if(m>1300){let w=W1(Math.atan2(o.x,o.z)-i.yaw);c+=zn(-w*1.4,-1,1)*Sh(1300,1370,m)*1.6}let x=i.auto||re==="title"?1:0;i.steer=pi(i.steer,s,1-Math.exp(-t*(x?6:4))),i.climb=pi(i.climb,r,1-Math.exp(-t*4)),i.turn=pi(i.turn||0,i.steer*(x?.8:.52)+c,1-Math.exp(-t*5)),i.yaw-=i.turn*t;let y=i.climb*(x?i.climb>0?.62:.55:i.climb>0?.42:.38);h&&(y=Math.max(y,h*.8)),i.wood=pi(i.wood||0,mr(o.x+a*24,o.z+l*24),1-Math.exp(-t*2.2));let b=Math.max(Vo(o.x,o.z),Vo(o.x+a*22,o.z+l*22)-6)+8+i.wood;if(o.y<b&&i.wood>1&&(y=Math.max(y,zn((b-o.y)/14,0,.5))),o.y<b+14&&y<0&&(y*=zn((o.y-b)/14,0,1)),o.y>Hs-30&&y>0&&(y*=zn((Hs-o.y)/30,0,1)),i.stop){let w=o.y+i.climb*11*t;(i.climb>0&&w<Hs-2||i.climb<0&&w>b)&&(o.y=w),y=zn(i.climb*.3,-.3,.3)-.04}i.pitch=pi(i.pitch,y,1-Math.exp(-t*2.6)),i.boost=Math.max(0,i.boost-t);let S=re==="count"?10:(27-Math.sin(i.pitch)*9+(i.boost>0?17:0))*u*(i.sub?.74:1)*(ze.on?.72:1)*(re==="title"?.8:1);i.speed=pi(i.speed,i.stop?0:S,1-Math.exp(-t*(i.stop?3:1.8))),i.vel.copy(_l(i)).multiplyScalar(i.speed),o.addScaledVector(i.vel,t);for(let w=0;w<4;w++){let g=Vo(o.x,o.z)+6;if(o.y>=g)break;let v=(ms(o.x+4,o.z)-ms(o.x-4,o.z))/8,E=(ms(o.x,o.z+4)-ms(o.x,o.z-4))/8,M=Math.hypot(v,E);if(M>1.1&&g-o.y>1.5)o.x-=v/M*.8,o.z-=E/M*.8;else{o.y=pi(o.y,g,1-Math.exp(-t*9)),g-o.y>5&&(o.y=g-5);break}}for(let w of zs){let g=o.x-w.x,v=(o.y-w.y+w.r*.42)*1.5,E=o.z-w.z,M=Math.hypot(g,v,E),C=w.r*1.08;M<C&&o.addScaledVector(br(g,v,E),(C-M)/M*Math.min(1,t*8))}{let w=o.y+4.15;Math.abs(w)<2.2&&Vo(o.x,o.z)<-9&&(o.y+=(Math.abs(i.pitch)>.06?Math.sign(i.pitch):i.sub?-1:1)*t*7)}o.y=zn(o.y,Do,Hs);{let w=o.y<-4.15?1:0;w!==i.sub&&(i.sub=w,re!=="title"&&Yn.splash(.8),Pi(o.x+a*8,.5,o.z+l*8,60,["#e8f6f7","#ffffff","#bfeef2"],9,14,5,i.vel.clone().multiplyScalar(.6)),w&&re==="ride"&&i.idle<90&&!(Xs-(yr.sub??-999)<90)&&(ze.on||ri(dh[yr.sub===void 0?0:1],2),yr.sub=Xs,xs=Math.min(xs,-3)))}if(i.sub&&Math.random()<t*14&&Pi(o.x+a*6+(Math.random()-.5)*9,o.y-1+Math.random()*4,o.z+l*6+(Math.random()-.5)*9,1,["#d8fbff"],.7,2,2.2,null,{rise:1,a:.75,life:2.6}),i.want&&(i.want=0,i.idle=0,i.roar<.25&&re==="ride")){i.roar=1,i.boost=1.5,Yn.roar();let w=s1(o);w&&setTimeout(()=>{let g=w.m.find(v=>v.g.visible);g&&gn.cry(w,g,1)},750)}i.roar=Math.max(0,i.roar-t*1.3),i.quake=Math.max(0,(i.quake||0)-t*.4);let R=Hd(o);if(R>.12&&i.cloud<=.12&&re==="ride"&&Yn.puff(),i.cloud=R,R>.1&&Math.random()<t*26){let w=_l(i);Pi(o.x+w.x*30+(Math.random()-.5)*26,o.y+w.y*30+(Math.random()-.3)*16,o.z+w.z*30+(Math.random()-.5)*26,1,["#ffffff"],1,1,6,null,{dust:1,a:.8,life:1.5})}if(o.y<13&&o.y>-1&&ms(o.x,o.z)<0&&Math.random()<t*40&&Pi(o.x+(Math.random()-.5)*5,.4,o.z,3,["#e8f6f7","#ffffff"],3,6,1.6,i.vel.clone().multiplyScalar(.5)),re==="ride"){let w=fs(o.x,o.z),g=i.sub?"sub":o.y>262?"top":R>.3?"cloud":w.dr<45&&o.y<88?"can":w.vol>.5?"vol":w.snow>.5?"snow":w.lag>.6?"lag":"";i.zone=g,g&&g!=="sub"&&!yr[g]&&i.idle<90&&(yr[g]=1,ze.on||ri(fh[g],2))}}function bh(i,t){if(pn.uTime.value=t%3600,xs-=i,Xs+=i,xs<=0&&Ce("name").className&&(Ce("name").className=""),re==="count"){let s=3-Math.floor((Zi()-F1)/900);s!==Tp&&(Tp=s,Ce("count").textContent=s>0?s:s===0?"\uCD9C\uBC1C!":"",Ce("count").classList.remove("pop"),Ce("count").offsetWidth,Ce("count").classList.add("pop"),s>=0&&(s?Yn.cue():(Yn.roar(),te.forEach(r=>r.roar=1)))),s<0&&(re="ride",Ce("count").textContent="")}for(let s of te)s.on&&YS(s,i);let e=te.find(s=>s.on);if(re==="ride"){let s={can:2,vol:3,top:1,cloud:1,sub:4}[e.zone]??0;s!==I1&&(I1=s,hh(!0,s)),m1(e.sub?.02:.03+e.speed*.0022+e.cloud*.05)}if(x1(te.every(s=>!s.on||s.sub)),n1(i,t,te),VS(i),re==="ride"&&gp(i,t,te),C1.forEach((s,r)=>{let o=(r/C1.length+t*.012)%1,a=1-Sh(0,.22,o);s.position.set(He[0]+o*o*230+Math.sin(r*2.4)*16*o,Ep+12+o*260,He[1]+Math.cos(r*1.7)*14),s.scale.setScalar(52+o*190),s.material.color.setRGB(.3+a*1.5,.27+a*.4,.28+a*.08),s.material.opacity=Math.min(1,o*9)*(1-o)*.8}),e&&Math.random()<i*20)for(let[s,r]of ah)Math.hypot(s-e.p.x,r-e.p.z)<320&&Pi(s+(Math.random()-.5)*16,1,r+(Math.random()-.5)*10,1,["#f2fafa"],5,5,7,null,{dust:1,a:.7,life:2});e&&Math.hypot(He[0]-e.p.x,He[1]-e.p.z)<480&&Math.random()<i*16&&Pi(He[0],Ep+6,He[1],3,["#ffb04a","#ff7a1f"],13,40,7,null,{glow:5,life:2.6}),kS(i),p1();let n=te.filter(s=>s.on).map(s=>({x:s.p.x,y:s.p.y,z:s.p.z,fx:-Math.sin(s.yaw),fz:-Math.cos(s.yaw)}));for(let s of te)s.on&&s.rear>0&&n.push({x:s.p.x,y:s.p.y,z:s.p.z,fx:Math.sin(s.yaw),fz:Math.cos(s.yaw)});{let s=Jo<=0;Jo=1,sh(n,s),rh(n,s)}}var I1=0,Ep=150,pl={},ZS=new Et(.93,.96,1),JS=new Et("#12469c");function $S(i){let t=fs(i.p.x,i.p.z),e=1-Sh(190,270,i.p.y),n=[0,t.can*.55*e,t.lag*.6*e,t.vol*.6*e,t.flow*.5*e];n[0]=Math.max(0,1-n[1]-n[2]-n[3]-n[4]);for(let r in Go[0])if(typeof Go[0][r]=="number")pl[r]=Go.reduce((o,a,l)=>o+a[r]*n[l],0);else{let o=pl[r]||=new Et;o.setRGB(0,0,0),Go.forEach((a,l)=>{o.r+=a[r].r*n[l],o.g+=a[r].g*n[l],o.b+=a[r].b*n[l]})}let s=Sh(200,380,i.p.y);return pl.top.lerp(JS,s*.5),pl.cov=pi(.3,.12,s),pl}var P1={...Go[2],top:new Et(.16,.82,.92),hor:new Et(.033,.431,.544),sun:new Et(1,1.05,.9),si:2.6,gnd:new Et(.34,.5,.42),env:.9,cov:0,fogC:new Et(.035,.46,.58)},Wo=new De;{let i=new ci(1,1).translate(0,-.5,0),t=new Ue({transparent:!0,depthWrite:!1,blending:ur,side:ke,fog:!1,uniforms:{uTime:pn.uTime},vertexShader:"varying vec2 u;varying float s,d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);s=modelMatrix[3].x*.13+modelMatrix[3].z*.17;w.x-=position.y*-16.;vec4 m=viewMatrix*w;d=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying float s,d;uniform float uTime;void main(){float a=pow(max(0.,1.-abs(u.x*2.-1.)),1.7)*pow(clamp(u.y,0.,1.),1.3)*(.55+.45*sin(uTime*.7+s*9.))*smoothstep(3.,22.,d)*exp(-d*.011);if(!(a>0.))discard;gl_FragColor=vec4(vec3(.6,1.,.9)*a*.2,1.);}"});for(let e=0;e<26;e++){let n=new oe(i,t);n.frustumCulled=!1,n.renderOrder=6,Wo.add(n)}Wo.visible=!1,en.add(Wo)}function KS(i){let e=Math.round(i.position.x/34),n=Math.round(i.position.z/34),s=0;for(let r=-2;r<=2;r++)for(let o=-2;o<=2;o++){let a=Wo.children[s++],l=e+r,c=n+o,u=Math.sin(l*127.1+c*311.7)*43758.5,h=u-Math.floor(u);a.position.set(l*34+h*26,-.2,c*34+h*7%1*26),a.scale.set(5+h*9,48,1),a.rotation.y=Math.atan2(i.position.x-a.position.x,i.position.z-a.position.z)}Wo.updateMatrixWorld(!0)}var X1=0;function yl(i,t){X1=t;let e=te.filter(n=>n.on).length>1;Cp.uniforms.two.value=e?1:0,Rp.strength=.26,Xo.render(i),yp(te,re==="ride"&&!ze.on,i)}var L1=new Ze(0,0,0,"YXZ"),Yi=br(0,0,0),Ci=new Ln(46,1.6,.5,1500);function jS(i,t,e,n,s,r){let o=i.prey,a=o&&o.m[0],l=_l(i),c=a&&a.g.position,u=o&&o.hunt&&o.hunt.t>1.6&&(c.x-i.p.x)*l.x+(c.z-i.p.z)*l.z<8&&!i.sub&&i.cloud<.3;i.rear=u?1:0;let h=Ce("rear"+i.i);if(h.className=u?"rear on":"rear",!u)return;let f=h.getBoundingClientRect(),d=s/innerWidth,p=f.width*.035,_=(f.left+p)*d,m=(f.width-2*p)*d,x=(f.height-2*p)*d,y=r-(f.bottom-p)*d;n.scissorTest=!0,n.viewport.set(_,y,m,x),n.scissor.copy(n.viewport),i.rig.visible=!1;let b=br(c.x,c.y+a.len*.3,c.z),S=b.distanceTo(i.p),R=br(i.p.x-b.x,0,i.p.z-b.z).normalize();Ci.position.copy(b).addScaledVector(R,Math.min(S,19+Math.max(0,S-24)*.1)),Ci.position.y=Math.max(ms(Ci.position.x,Ci.position.z)+5,b.y+1.5),Ci.aspect=m/x,Ci.fov=34,Ci.lookAt(b),Ci.updateProjectionMatrix(),Ci.updateMatrixWorld(),$o.position.copy(Ci.position),An.shadowMap.needsUpdate=!1,An.setRenderTarget(n),An.render(en,Ci),i.rig.visible=!0}function QS(i){let t=X1,e=te.filter(o=>o.on),n=i.width,s=i.height,r=e.length>1;for(let o of te){if(o.rig.visible=o.on,!o.on)continue;let a=Math.sin(t*3.2)*.22;o.rig.position.copy(o.p),o.rig.position.y+=a,o.rig.quaternion.setFromEuler(L1.set(o.pitch,o.yaw,-o.steer*.5-(o.turn||0)*.1)),o.mount.userData.anim(t,o.steer,o.roar,0),o.rig.updateMatrixWorld(!0)}e.forEach((o,a)=>{let l=o.cam,c=o.p.y<-4.15,u=c?P1:$S(o),h=o.cloud*o.cloud*(3-2*o.cloud);B1(u,0),ml.uniforms.white.value=h*.93,pn.uSkyT.value.copy(u.top),pn.uSkyH.value.copy(u.hor),pn.uSunC.value.copy(u.sun),kd(c),xp(o),Wo.visible=c,c&&(ml.uniforms.white.value=0),vh.color.copy(u.hor),vh.groundColor.copy(u.gnd),vh.intensity=c?2.5:1.15,Kn.color.copy(u.sun),Kn.intensity=u.si,en.environment=OS[0],en.environmentIntensity=u.env,en.fog.color.copy(u.hor).lerp(u.top,.12).lerp(ZS,h),en.fog.near=pi(500,2,h),en.fog.far=pi(2700,75,Math.pow(h,.35)),c&&(en.fog.color.copy(P1.fogC),en.fog.near=-1,en.fog.far=1),l.aspect=(r?n/2:n)/s,l.fov=l.aspect<1.1?80:68+(o.boost>0?5:0),l.updateProjectionMatrix(),l.position.set(0,4.15,.45).applyQuaternion(o.rig.quaternion).add(o.rig.position),l.quaternion.setFromEuler(L1.set(o.pitch*.92-.15+o.roar*.03+(o.quake||0)*.009*Math.sin(t*47+o.i),o.yaw-o.steer*.05,-o.steer*.3+(o.quake||0)*.007*Math.sin(t*39))),l.updateMatrixWorld(),c&&KS(l),$o.position.copy(l.position),pn.uSunV.value.copy(O1).transformDirection(l.matrixWorldInverse);let f=Vo(o.p.x,o.p.z),d=Math.round(zn(48+(o.p.y-f)*1.05,55,240)/16)*16,p=d*2/2048*8,_=Kn.shadow.camera;Yi.set(o.p.x-Math.sin(o.yaw)*d*.72,0,o.p.z-Math.cos(o.yaw)*d*.72),Yi.y=pi(Vo(Yi.x,Yi.z),o.p.y,.25),Yi.set(Math.round(Yi.x/p)*p,Math.round(Yi.y/p)*p,Math.round(Yi.z/p)*p),_.left=_.bottom=-d,_.right=_.top=d,_.updateProjectionMatrix(),Kn.shadow.normalBias=d*.0016,Kn.target.position.copy(Yi),Kn.position.copy(Yi).addScaledVector(NS,520),Kn.target.updateMatrixWorld(),(r||xl%6===0)&&zd(l.position),An.shadowMap.needsUpdate=!0,i.scissorTest=r,i.viewport.set(r?a*n/2:0,0,r?n/2:n,s),i.scissor.copy(i.viewport),An.setRenderTarget(i),An.autoClear=!0,An.render(en,l),jS(o,a,r,i,n,s)}),i.scissorTest=!1,i.viewport.set(0,0,n,s)}var D1=0,N1=1/60,Se={n:0,sum:0,prev:0,from:xn,miss:0,done:0},U1=()=>Math.max(.5,Math.sqrt(82e4/(innerWidth*innerHeight)));try{let i=+localStorage.dinoRatio;i>.4&&i<xn&&(xn=i,Sr())}catch{}function tw(i){if(i>.12){Se.n=Se.sum=0;return}if(Se.n++,Se.sum+=i,Se.n<100)return;let t=Se.sum/Se.n;if(Se.n=Se.sum=0,Se.done){t>Se.ok*1.25&&++Se.bad>2?(Se.done=0,Se.prev=0,Se.miss=0):t<=Se.ok*1.25&&(Se.bad=0);return}let e=()=>{Se.done=1,Se.ok=Math.max(t,.0167),Se.bad=0;try{localStorage.dinoRatio=xn}catch{}};if(t<.0176){Se.good=(Se.good||0)+1,Se.good>3&&e();return}if(Se.good=0,Se.prev||(Se.from=xn),Se.prev&&t>Se.prev*.97){if(++Se.miss>=2){xn=Se.from,Sr(),e();return}}else Se.miss=0;if(Se.prev=t,xn<=U1()){e();return}xn=Math.max(U1(),xn*.88),Sr()}function q1(i){requestAnimationFrame(q1);let t=(i-D1)/1e3;if(D1=i,gs.has("hold"))return;let e=N1=t>.2?Math.min(.05,t):zn(pi(N1,zn(t,.004,.05),.18),.004,.05);bh(e,i/1e3),(!gs.has("skip")||xl%90===0)&&yl(e,i/1e3),xl++,!document.hidden&&Ap&&tw(t)}function ew(){let i=[],t=te[0],e=s=>{let r=xn;xn=.3,Sr();try{s()}finally{xn=r,Sr()}},n=(s,r,o,a=0,l=0)=>{t.p.set(s,r,o),t.yaw=a,t.pitch=l,t.sub=r<-4.15?1:0,t.cloud=0;let c=[{x:s,y:r,z:o,fx:-Math.sin(a),fz:-Math.cos(a)}];sh(c,!0),rh(c,!0),yl(.016,10)};for(let s of[0,1])for(let r=0;r<To.length;r+=5)i.push(()=>e(()=>{let o=To.slice(r,r+5).map(a=>uh.find(l=>l.name===a)).filter(Boolean);t.p.set(0,60,300),o.forEach((a,l)=>{a.g.position.set(l*9-18,50,270),a.g.visible=!0,a.g.userData.lod&&a.g.userData.lod(!!s)}),yl(.016,10),o.forEach(a=>{a.g.visible=!1,a.g.userData.lod&&a.g.userData.lod(!1)})}));for(let[s,r,o,a]of[[0,48,300,0],[60,30,230,2],[-600,-14,460,.4],[0,-14,1190,1.4],[0,300,300,0],[He[0],160,He[1]+300,0],[-300,60,-300,1],[600,70,500,4]])i.push(()=>e(()=>n(s,r,o,a)));i.push(()=>e(()=>{Pi(0,50,280,9,["#fff"],1,1,1,null,{dust:1}),xh(t),n(0,48,300),xh(null),t.sub=0}));for(let s=0;s<To.length;s+=4)i.push(()=>To.slice(s,s+4).forEach(r=>kn[r]&&Mp(r)));return i}var Y1=async()=>{try{await navigator.wakeLock.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&Y1());Y1();(gs.has("debug")||gs.has("hold"))&&(window.G={get ready(){return Ap},riders:te,phones:Ws,dinos:uh,packs:ii,met:Yo,H:_p,enter:Dp,kingRoar:Zo,get kingT(){return wh},get bow(){return Ii},get phase(){return re},set phase(i){re=i},get frames(){return xl},get ratio(){return xn},code:qo,start:Fp,title:Rh,live:_s,connect:k1,W:Uo,step(i,t=.033,e=!0){for(let n=0;n<i;n++)G.T=(G.T||10)+t,bh(t,G.T);e&&(Jo=0,bh(0,G.T),yl(t,G.T))},stepReal(i){G.T=(G.T||10)+i,bh(i,G.T)},drawReal(i){yl(i,G.T),xl++},show:Ah,tagTick:i=>yp(te,!0,i),info:()=>An.info.render});document.fonts&&document.fonts.load("40px Jua","\uAC00").catch(()=>{});(async()=>{Ig();let i=[...Array.from({length:al},(t,e)=>()=>Dd(e)),...Array.from({length:ih},(t,e)=>()=>Nd(e)),...Pd,()=>t1(),()=>Fd(),()=>Od(),()=>en.add(Po,Bd()),()=>en.add(Gd()),()=>{Ep=ms(...He)},...To.map(t=>()=>Pg(t)),()=>e1(en),()=>dp(en,Pi,GS,t=>{let e=_s().find(n=>n.slot===t);e&&e.rtc.send({k:"buzz"})}),...te.map(t=>()=>{t.mount=Dg("fly",DS[t.i]),t.rig.add(t.mount),en.add(t.rig)}),...ew()];for(let t=0;t<i.length;t++){let e=performance.now();await i[t](),gs.has("prof")&&(window.PROF||=[]).push([String(i[t]).slice(6,30),Math.round(performance.now()-e)]),Ce("load").firstElementChild.style.transform=`scaleX(${(t+1)/i.length})`,t%3===0&&await new Promise(n=>setTimeout(n))}Rh(),Ce("load").remove(),Ap=!0,requestAnimationFrame(q1)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
