(()=>{var hd=0,Lu=1,fd=2;var ws=1,dd=2,_r=3,ts=0,rn=1,ze=2,Oi=0,vr=1,Ts=2,Du=3,Nu=4,pd=5;var Es=100,md=101,gd=102,xd=103,_d=104,vd=200,yd=201,Md=202,Sd=203,Uu=204,Fu=205,bd=206,wd=207,Td=208,Ed=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,Xa=0,qa=1,Ya=2,nr=3,Za=4,Ja=5,$a=6,Ka=7,Ou=0,Ld=1,Dd=2,Xn=0,Bu=1,ku=2,zu=3,Hu=4,Gu=5,Vu=6,Wu=7,yu="attached",Nd="detached",Xu=300,Bi=301,es=302,Uo=303,Fo=304,ir=1e3,di=1001,Qa=1002,Fe=1003,Rl=1004;var qu=1005;var nn=1006,Ud=1007;var vi=1008;var Tn=1009,Yu=1010,Zu=1011,yr=1012,Cl=1013,si=1014,hn=1015,Ke=1016,Pl=1017,Il=1018,As=1020,Ju=35902,$u=35899,Ku=1021,Qu=1022,qn=1023,mi=1026,yi=1027,Ll=1028,Dl=1029,ns=1030,Nl=1031;var Ul=1033,Oo=33776,Bo=33777,ko=33778,zo=33779,Fl=35840,Ol=35841,Bl=35842,kl=35843,zl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,Ho=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,Ql=37814,jl=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,uc=36284,Go=36285,hc=36286;var jr=2300,ja=2301,Va=2302,Mu=2303,Su=2400,bu=2401,wu=2402;var Fd=3200;var fc=0,Od=1,ki="",vn="srgb",to="srgb-linear",eo="linear",be="srgb";var Wa=7680;var Bd=519,kd=512,zd=513,Hd=514,ju=515,Gd=516,Vd=517,th=518,eh=519,nh=35044;var ih="300 es",Vn=2e3,sr=2001;function Wm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xm.Float16Array=Float16Array);function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=no("canvas");return i.style.display="block",i}var bf={},rr=null;function io(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function Xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Xd(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Xd(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in bf||(bf[t]=!0,zt(...i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yd={[Xa]:Xa,[Ya]:$a,[Za]:Za,[nr]:Ja,[qa]:qa,[$a]:Ya,[Ka]:Ka,[Ja]:nr},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,tl=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Ym(i,t){return(i%t+t)%t}function Xc(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var nt=ch,Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+f*a,c=c*x+d*a,h=h*x+m*a,u=u*x+v*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+m*a,u=u*x+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var O=uh,qc=new O,wf=new Mn,hh=class hh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],x=s[6],_=s[1],S=s[4],M=s[7],R=s[2],A=s[5],p=s[8];return r[0]=o*v+a*_+l*R,r[3]=o*g+a*S+l*A,r[6]=o*x+a*M+l*p,r[1]=c*v+h*_+u*R,r[4]=c*g+h*S+u*A,r[7]=c*x+h*M+u*p,r[2]=f*v+d*_+m*R,r[5]=f*g+d*S+m*A,r[8]=f*x+d*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hh.prototype.isMatrix3=!0;var Zt=hh,Yc=new Zt,Tf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[to]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Tf,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var me=Zm();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=no("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zc(s[o].image)):r.push(Zc(s[o]))}else r=Zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var $m=0,Jc=new O,bn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=nn,o=vi,a=qn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=zi(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Xu;bn.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,R=(x+1)/2,A=(h+f)/4,p=(u+v)/4,y=(m+g)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=p/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var _e=fh,nl=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Al=class Al{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Qm)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Wi.crossVectors(n,Ln),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Wi.crossVectors(n,Ln)),Wi.normalize(),ha.crossVectors(Ln,Wi),s[0]=Wi.x,s[4]=ha.x,s[8]=Ln.x,s[1]=Wi.y,s[5]=ha.y,s[9]=Ln.y,s[2]=Wi.z,s[6]=ha.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],x=n[14],_=n[3],S=n[7],M=n[11],R=n[15],A=s[0],p=s[4],y=s[8],w=s[12],b=s[1],C=s[5],D=s[9],L=s[13],N=s[2],H=s[6],V=s[10],P=s[14],B=s[3],F=s[7],W=s[11],tt=s[15];return r[0]=o*A+a*b+l*N+c*B,r[4]=o*p+a*C+l*H+c*F,r[8]=o*y+a*D+l*V+c*W,r[12]=o*w+a*L+l*P+c*tt,r[1]=h*A+u*b+f*N+d*B,r[5]=h*p+u*C+f*H+d*F,r[9]=h*y+u*D+f*V+d*W,r[13]=h*w+u*L+f*P+d*tt,r[2]=m*A+v*b+g*N+x*B,r[6]=m*p+v*C+g*H+x*F,r[10]=m*y+v*D+g*V+x*W,r[14]=m*w+v*L+g*P+x*tt,r[3]=_*A+S*b+M*N+R*B,r[7]=_*p+S*C+M*H+R*F,r[11]=_*y+S*D+M*V+R*W,r[15]=_*w+S*L+M*P+R*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],x=t[15],_=l*d-c*f,S=a*d-c*u,M=a*f-l*u,R=o*d-c*h,A=o*f-l*h,p=o*u-a*h;return e*(v*_-g*S+x*M)-n*(m*_-g*R+x*A)+s*(m*S-v*R+x*p)-r*(m*M-v*A+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],x=t[15],_=e*a-n*o,S=e*l-s*o,M=e*c-r*o,R=n*l-s*a,A=n*c-r*a,p=s*c-r*l,y=h*v-u*m,w=h*g-f*m,b=h*x-d*m,C=u*g-f*v,D=u*x-d*v,L=f*x-d*g,N=_*L-S*D+M*C+R*b-A*w+p*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(a*L-l*D+c*C)*H,t[1]=(s*D-n*L-r*C)*H,t[2]=(v*p-g*A+x*R)*H,t[3]=(f*A-u*p-d*R)*H,t[4]=(l*b-o*L-c*w)*H,t[5]=(e*L-s*b+r*w)*H,t[6]=(g*M-m*p-x*S)*H,t[7]=(h*p-f*M+d*S)*H,t[8]=(o*D-a*b+c*y)*H,t[9]=(n*b-e*D-r*y)*H,t[10]=(m*A-v*M+x*_)*H,t[11]=(u*M-h*A-d*_)*H,t[12]=(a*w-o*C-l*y)*H,t[13]=(e*C-n*w+s*y)*H,t[14]=(v*S-m*R-g*_)*H,t[15]=(h*R-u*S+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,g=o*u,x=a*u,_=l*c,S=l*h,M=l*u,R=n.x,A=n.y,p=n.z;return s[0]=(1-(v+x))*R,s[1]=(d+M)*R,s[2]=(m-S)*R,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+x))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+S)*p,s[9]=(g-_)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,h=1/a,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===sr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Vn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===sr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Al.prototype.isMatrix4=!0;var te=Al,Bs=new O,Kn=new te,Km=new O(0,0,0),Qm=new O(1,1,1),Wi=new O,ha=new O,Ln=new O,Af=new te,Rf=new Mn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Af,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rf.setFromEuler(this),this.setFromQuaternion(Rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,Cf=new O,ks=new Mn,Ti=new te,fa=new O,kr=new O,t0=new O,e0=new Mn,Pf=new O(1,0,0),If=new O(0,1,0),Lf=new O(0,0,1),Df={type:"added"},n0={type:"removed"},zs={type:"childadded",child:null},$c={type:"childremoved",child:null},Kc=!0,Qc=!0,sn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new wn,n=new Mn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Lf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fa.copy(t):fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(kr,fa,this.up):Ti.lookAt(fa,kr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ti),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),zs.child=t,this.dispatchEvent(zs),zs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=t}};sn.DEFAULT_UP=new O(0,1,0);var Ce=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Ym(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jc(o,r,t+1/3),this.g=jc(o,r,t),this.b=jc(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=$d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return me.workingToColorSpace(un.copy(this),t),Math.round(ce(un.r*255,0,255))*65536+Math.round(ce(un.g*255,0,255))*256+Math.round(ce(un.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=vn){me.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ps),Qn.s===0&&(Qn.h=ps.h),ps.s===0&&(ps.h=Qn.h);let n=Xc(Qn.h,ps.h,e),s=Xc(Qn.s,ps.s,e),r=Xc(Qn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Rt;Rt.NAMES=$d;var oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new O,Ei=new O,tu=new O,Ai=new O,Hs=new O,Gs=new O,Nf=new O,eu=new O,nu=new O,iu=new O,su=new _e,ru=new _e,ou=new _e,cr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ei.subVectors(n,e),tu.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ei),l=jn.dot(tu),c=Ei.dot(Ei),h=Ei.dot(tu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,n),ou.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Gs.subVectors(r,n),eu.subVectors(t,n);let l=Hs.dot(eu),c=Gs.dot(eu);if(l<=0&&c<=0)return e.copy(n);nu.subVectors(t,s);let h=Hs.dot(nu),u=Gs.dot(nu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Hs,o);iu.subVectors(t,r);let d=Hs.dot(iu),m=Gs.dot(iu);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Gs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Nf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Nf,a);let x=1/(g+v+f);return o=v*x,a=f*x,e.copy(n).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),pa.subVectors(this.max,zr),Vs.subVectors(t.a,zr),Ws.subVectors(t.b,zr),Xs.subVectors(t.c,zr),!au(s0,Vs,Ws,Xs,pa)))return!1;Xi.subVectors(Ws,Vs),qi.subVectors(Xs,Ws),ms.subVectors(Vs,Xs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return au(e,Vs,Ws,Xs,pa)?(ma.crossVectors(Xi,qi),e=[ma.x,ma.y,ma.z],au(e,Vs,Ws,Xs,pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,da=new ni,Vs=new O,Ws=new O,Xs=new O,Xi=new O,qi=new O,ms=new O,zr=new O,pa=new O,ma=new O,gs=new O,s0=[1,0,0,0,1,0,0,0,1];function au(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new O,ga=new nt,r0=0,Ge=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}};var Zi=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},o0=new ni,Hr=new O,lu=new O,xi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(lu)),this.expandByPoint(Hr.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},a0=0,Gn=new te,cu=new sn,qs=new O,Dn=new ni,Gr=new ni,hi=new O,xa=new O,_a=new O,Me=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?ur:Zi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,Dn.min),_a.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(xa.addVectors(Dn.min,Gr.min),_a.addVectors(Dn.max,Gr.max),Dn.expandByPoint(xa),Dn.expandByPoint(_a)):(Dn.expandByPoint(Gr.min),Dn.expandByPoint(Gr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)hi.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),hi.add(qs)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new O,l[w]=new O;let h=new O,u=new O,f=new O,d=new nt,m=new nt,v=new nt,g=new O,x=new O;function _(w,b,C){c[w]=c[b]=c[C]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(D),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(D),a[w].add(g),a[b].add(g),a[C].add(g),l[w].add(x),l[b].add(x),l[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,b=S.length;w<b;++w){let C=S[w],D=C.start,L=C.count;for(let N=D,H=Math.min(t.count,D+L);N<H;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new O,R=new O,A=new O,p=new O;function y(w){A.fromBufferAttribute(s,w),p.copy(A);let b=a[w];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),R.crossVectors(p,b);let D=R.dot(l[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,D)}for(let w=0,b=n.count;w<b;++w)c[w]&&y(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ao=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new O,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.data.array)}},uu=new O,l0=new O,c0=new Zt,ei=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uu.subVectors(n,e).cross(l0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||c0.getNormalMatrix(t),s=this.coplanarPoint(uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},u0=0,Ii=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=vr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Fu,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Vr=new O,Zs=new O,Js=new O,$s=new nt,Wr=new nt,Kd=new te,va=new O,Xr=new O,ya=new O,Ff=new nt,hu=new nt,Of=new nt,Li=class extends sn{constructor(t=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ao(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new hr(n,3,0,!1)),Ys.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ma(va.set(-.5,-.5,0),Js,o,Zs,s,r),Ma(Xr.set(.5,-.5,0),Js,o,Zs,s,r),Ma(ya.set(.5,.5,0),Js,o,Zs,s,r),Ff.set(0,0),hu.set(1,0),Of.set(1,1);let a=t.ray.intersectTriangle(va,Xr,ya,!1,Vr);if(a===null&&(Ma(Xr.set(-.5,.5,0),Js,o,Zs,s,r),hu.set(0,1),a=t.ray.intersectTriangle(va,ya,Xr,!1,Vr),a===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:cr.getInterpolation(Vr,va,Xr,ya,Ff,hu,Of,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ma(i,t,e,n,s,r){$s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*$s.x-s*$s.y,Wr.y=s*$s.x+r*$s.y):Wr.copy($s),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(Kd)}var Ci=new O,fu=new O,Sa=new O,ba=new O,lo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fu.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fu).addScaledVector(Sa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),p,y,w,b,C,D,L,N,H,V,P,B;if(M>=R&&M>=A?(w=l,D=u,H=m,B=x,l>=0?(p=c,y=h,b=f,C=d,L=v,N=g,V=_,P=S):(p=h,y=c,b=d,C=f,L=g,N=v,V=S,P=_)):R>=A?(w=c,D=f,H=v,B=_,c>=0?(p=h,y=l,b=d,C=u,L=g,N=m,V=S,P=x):(p=l,y=h,b=u,C=d,L=m,N=g,V=x,P=S)):(w=h,D=d,H=g,B=S,h>=0?(p=l,y=c,b=u,C=f,L=m,N=v,V=x,P=_):(p=c,y=l,b=f,C=u,L=v,N=m,V=_,P=x)),w===0)return null;let F=p/w,W=y/w,tt=1/w,it=b-F*D,bt=C-W*D,J=L-F*H,at=N-W*H,wt=V-F*B,Lt=P-W*B,pt=wt*at-Lt*J,Dt=it*Lt-bt*wt,ge=J*bt-at*it;if(s){if(pt<0||Dt<0||ge<0)return null}else if((pt<0||Dt<0||ge<0)&&(pt>0||Dt>0||ge>0))return null;let Ot=pt+Dt+ge;if(Ot===0)return null;let Jt=tt*(pt*D+Dt*H+ge*B);return(Ot>0?Jt<0:Jt>0)?null:this.at(Jt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bf=new te,xs=new lo,wa=new xi,kf=new O,Ta=new O,Ea=new O,Aa=new O,zf=new O,Hf=new O,Gf=new O,Ra=new nt,Ca=new nt,Pa=new nt,du=new _e,Ia=new _e,Vf=new O,La=new O,ue=class extends sn{constructor(t=new Me,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ia.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(du.fromBufferAttribute(o[c],e),a?Ia.addScaledVector(du,u):Ia.addScaledVector(du.sub(n),u))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(wa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(wa,kf)===null||xs.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=o[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=S;M<R;M+=3){let A=a.getX(M),p=a.getX(M+1),y=a.getX(M+2);s=Da(this,x,t,n,c,h,u,A,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let _=a.getX(g),S=a.getX(g+1),M=a.getX(g+2);s=Da(this,o,t,n,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=o[g.materialIndex],_=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,R=S;M<R;M+=3){let A=M,p=M+1,y=M+2;s=Da(this,x,t,n,c,h,u,A,p,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let _=g,S=g+1,M=g+2;s=Da(this,o,t,n,c,h,u,_,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function h0(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ta),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,Aa);let h=h0(i,t,e,n,Ta,Ea,Aa,Vf);if(h){let u=new O;cr.getBarycoord(Vf,Ta,Ea,Aa,u),s&&(i.getVertexAttribute("uv",a,Ra),i.getVertexAttribute("uv",l,Ca),i.getVertexAttribute("uv",c,Pa),h.uv=new nt().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Pa,u.z)),r&&(i.getVertexAttribute("uv1",a,Ra),i.getVertexAttribute("uv1",l,Ca),i.getVertexAttribute("uv1",c,Pa),h.uv1=new nt().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Pa,u.z)),o&&(i.getVertexAttribute("normal",a,zf),i.getVertexAttribute("normal",l,Hf),i.getVertexAttribute("normal",c,Gf),h.normal=new O().addScaledVector(zf,u.x).addScaledVector(Hf,u.y).addScaledVector(Gf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};cr.getNormal(Ta,Ea,Aa,f.normal),h.face=f,h.barycoord=u}return h}var qr=new _e,Wf=new _e,Xf=new _e,qf=new _e,Yr=new _e,Na=new O,pu=new xi,Yf=new te,mu=new lo,co=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingBox.expandByPoint(Na)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Na),this.boundingSphere.expandByPoint(Na)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(s),t.ray.intersectsSphere(pu)!==!1&&(Yf.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Yf),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Yr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Yr),n.x=Yr.x,n.y=Yr.y,n.z=Yr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Wf.fromBufferAttribute(s.attributes.skinIndex,t),Xf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(qr.copy(e),e.set(0,0,0,0)):(qr.set(e.x,e.y,e.z,1),e.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xf.getComponent(r);if(o!==0){let a=Wf.getComponent(r);qf.copy(qr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(qf,o)}}return e.isVector4&&(e.w=qr.w),e.applyMatrix4(this.bindMatrixInverse)}},fr=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,h=Fe,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zf=new te,f0=new te,uo=class i{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:f0;Zf.multiplyMatrices(a,e[r]),Zf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Di(e,t,t,qn,hn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(zt("Skeleton: No bone found with UUID:",r),o=new fr),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ni=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new te,Jf=new te,Ua=[],$f=new ni,d0=new te,Zr=new ue,Jr=new xi,ho=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),$f.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union($f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Jr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Jf.multiplyMatrices(n,Ks),Zr.matrixWorld=Jf,Zr.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=r,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Ll,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new xi,p0=new nt(.5,.5),Fa=new O,$i=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],x=r[11],_=r[12],S=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,x-m,R-_).normalize(),s[1].setComponents(c+o,d+h,x+m,R+_).normalize(),s[2].setComponents(c+a,d+u,x+v,R+S).normalize(),s[3].setComponents(c-a,d-u,x-v,R-S).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,d-f,x-g,R-M).normalize();else if(s[4].setComponents(c-l,d-f,x-g,R-M).normalize(),e===Vn)s[5].setComponents(c+l,d+f,x+g,R+M).normalize();else if(e===sr)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=p0.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new te,sl=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fo=class extends bn{constructor(t=[],e=Bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ui=class extends bn{constructor(t,e,n=si,s,r,o,a=Fe,l=Fe,c,h=mi,u=1){if(h!==mi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends Ui{constructor(t,e=si,n=Bi,s,r,o=Fe,a=Fe,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dr=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(v,g,x,_,S,M,R,A,p,y,w){let b=M/p,C=R/y,D=M/2,L=R/2,N=A/2,H=p+1,V=y+1,P=0,B=0,F=new O;for(let W=0;W<V;W++){let tt=W*C-L;for(let it=0;it<H;it++){let bt=it*b-D;F[v]=bt*_,F[g]=tt*S,F[x]=N,c.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[x]=A>0?1:-1,h.push(F.x,F.y,F.z),u.push(it/p),u.push(1-W/y),P+=1}}for(let W=0;W<y;W++)for(let tt=0;tt<p;tt++){let it=f+tt+H*W,bt=f+tt+H*(W+1),J=f+(tt+1)+H*(W+1),at=f+(tt+1)+H*W;l.push(it,bt,at),l.push(bt,J,at),B+=6}a.addGroup(d,B,w),d+=B,f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fi=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,x=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function _(){let M=new O,R=new O,A=0,p=(e-t)/n;for(let y=0;y<=r;y++){let w=[],b=y/r,C=b*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,N=L*l+a,H=Math.sin(N),V=Math.cos(N);R.x=C*H,R.y=-b*n+g,R.z=C*V,u.push(R.x,R.y,R.z),M.set(H,p,V).normalize(),f.push(M.x,M.y,M.z),d.push(L,1-b),w.push(m++)}v.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let b=v[w][y],C=v[w+1][y],D=v[w+1][y+1],L=v[w][y+1];(t>0||w!==0)&&(h.push(b,C,L),A+=3),(e>0||w!==r-1)&&(h.push(C,D,L),A+=3)}c.addGroup(x,A,0),x+=A}function S(M){let R=m,A=new nt,p=new O,y=0,w=M===!0?t:e,b=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let C=m;for(let D=0;D<=s;D++){let N=D/s*l+a,H=Math.cos(N),V=Math.sin(N);p.x=w*V,p.y=g*b,p.z=w*H,u.push(p.x,p.y,p.z),f.push(0,b,0),A.x=H*.5+.5,A.y=V*.5*b+.5,d.push(A.x,A.y),m++}for(let D=0;D<s;D++){let L=R+D,N=C+D;M===!0?h.push(N,N+1,L):h.push(N+1,N,L),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rl=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new O,M=new O,R=new O;for(let A=0;A<e.length;A+=3)d(e[A+0],S),d(e[A+1],M),d(e[A+2],R),l(S,M,R,_)}function l(_,S,M,R){let A=R+1,p=[];for(let y=0;y<=A;y++){p[y]=[];let w=_.clone().lerp(M,y/A),b=S.clone().lerp(M,y/A),C=A-y;for(let D=0;D<=C;D++)D===0&&y===A?p[y][D]=w:p[y][D]=w.clone().lerp(b,D/C)}for(let y=0;y<A;y++)for(let w=0;w<2*(A-y)-1;w++){let b=Math.floor(w/2);w%2===0?(f(p[y][b+1]),f(p[y+1][b]),f(p[y][b])):(f(p[y][b+1]),f(p[y+1][b+1]),f(p[y+1][b]))}}function c(_){let S=new O;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(_),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let _=new O;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let M=g(_)/2/Math.PI+.5,R=x(_)/Math.PI+.5;o.push(M,1-R)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],M=o[_+2],R=o[_+4],A=Math.max(S,M,R),p=Math.min(S,M,R);A>.9&&p<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,S){let M=_*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let _=new O,S=new O,M=new O,R=new O,A=new nt,p=new nt,y=new nt;for(let w=0,b=0;w<r.length;w+=9,b+=6){_.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),A.set(o[b+0],o[b+1]),p.set(o[b+2],o[b+3]),y.set(o[b+4],o[b+5]),R.copy(_).add(S).add(M).divideScalar(3);let C=g(R);v(A,b+0,_,C),v(p,b+2,S,C),v(y,b+4,M,C)}}function v(_,S,M,R){R<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new te;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qf=new O,jf=new O,gu=new sh,xu=new sh,_u=new sh,al=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jf.subVectors(s[0],s[1]).add(s[0]),c=jf);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),gu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),xu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),_u.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_u.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(gu.calc(l),xu.calc(l),_u.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function td(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function m0(i,t){let e=1-i;return e*e*t}function g0(i,t){return 2*(1-i)*i*t}function x0(i,t){return i*i*t}function Kr(i,t,e,n){return m0(i,t)+g0(i,e)+x0(i,n)}function _0(i,t){let e=1-i;return e*e*e*t}function v0(i,t){let e=1-i;return 3*e*e*i*t}function y0(i,t){return 3*(1-i)*i*i*t}function M0(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return _0(i,t)+v0(i,e)+y0(i,n)+M0(i,s)}var go=class extends Nn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Nn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Nn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Nn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Nn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends Nn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,u.x),td(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:go,CubicBezierCurve3:ll,EllipseCurve:pr,LineCurve:xo,LineCurve3:cl,QuadraticBezierCurve:_o,QuadraticBezierCurve3:ul,SplineCurve:vo}),hl=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yo=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _o(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new go(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends yo{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yo().fromJSON(s))}return this}};function S0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=A0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Mo(r,o,e,a,l,c,0),o}function Qd(i,t,e,n,s){let r;if(s===B0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ed(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ed(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(bo(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&L0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?w0(i,n,s,r):b0(i)){t.push(l.i,i.i,c.i),bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=T0(Ms(i),t),Mo(i,t,e,n,s,r,2)):o===2&&E0(i,t,e,n,s,r):Mo(Ms(i),t,e,n,s,r,1);break}}}function b0(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&$r(s,a,r,l,o,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),x=Eu(d,m,t,e,n),_=Eu(v,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&$r(a,h,l,u,c,f,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&$r(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&$r(a,h,l,u,c,f,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&$r(a,h,l,u,c,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function T0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&tp(n,e,e.next,s)&&So(n,s)&&So(s,n)&&(t.push(n.i,e.i,s.i),bo(e),bo(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function E0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&U0(o,a)){let l=ep(o,a);o=Ms(o,o.next),l=Ms(l,l.next),Mo(o,t,e,n,s,r,0),Mo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Qd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(N0(c))}s.sort(R0);for(let r=0;r<s.length;r++)e=C0(s[r],e);return e}function R0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function C0(i,t){let e=P0(i,t);if(!e)return t;let n=ep(e,i);return Ms(n,n.next),Ms(e,e.next)}function P0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);So(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&I0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function I0(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function L0(i,t,e,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function N0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jd(i,t,e,n,s,r,o,a)}function U0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!F0(i,t)&&(So(i,t)&&So(t,i)&&O0(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||gr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function tp(i,t,e,n){let s=Ba(Ue(i,t,e)),r=Ba(Ue(i,t,n)),o=Ba(Ue(e,n,i)),a=Ba(Ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Oa(i,e,t)||r===0&&Oa(i,n,t)||o===0&&Oa(e,i,n)||a===0&&Oa(e,t,n))}function Oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ba(i){return i>0?1:i<0?-1:0}function F0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function So(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function O0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ep(i,t){let e=Au(i.i,i.x,i.y),n=Au(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ed(i,t,e,n){let s=Au(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Au(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ru=class{static triangulate(t,e,n=2){return S0(t,e,n)}},vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nd(t),id(n,t);let o=t.length;e.forEach(nd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,id(n,e[l]);let a=Ru.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wo=class i extends Me{constructor(t=new mr([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:k0,S,M=!1,R,A,p,y;if(x){S=x.getSpacedPoints(h),M=!0,f=!1;let $=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,$),A=new O,p=new O,y=new O}f||(g=0,d=0,m=0,v=0);let w=a.extractPoints(c),b=w.shape,C=w.holes;!vs.isClockWise(b)&&(b=b.reverse());for(let $=0,ct=C.length;$<ct;$++){let lt=C[$];vs.isClockWise(lt)&&(C[$]=lt.reverse())}function L($){let lt=10000000000000001e-36,At=$[0];for(let _t=1;_t<=$.length;_t++){let $t=_t%$.length,Ft=$[$t],oe=Ft.x-At.x,de=Ft.y-At.y,ve=oe*oe+de*de,z=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(At.x),Math.abs(At.y)),Xe=lt*z*z;if(ve<=Xe){$.splice($t,1),_t--;continue}At=Ft}}L(b),C.forEach(L);let N=C.length,H=b;for(let $=0;$<N;$++){let ct=C[$];b=b.concat(ct)}function V($,ct,lt){return ct||Gt("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ct,lt)}let P=b.length;function B($,ct,lt){let At,_t,$t,Ft=$.x-ct.x,oe=$.y-ct.y,de=lt.x-$.x,ve=lt.y-$.y,z=Ft*Ft+oe*oe,Xe=Ft*ve-oe*de;if(Math.abs(Xe)>Number.EPSILON){let ae=Math.sqrt(z),we=Math.sqrt(de*de+ve*ve),ht=ct.x-oe/ae,Be=ct.y+Ft/ae,Ht=lt.x-ve/we,Yt=lt.y+de/we,I=((Ht-ht)*ve-(Yt-Be)*de)/(Ft*ve-oe*de);At=ht+Ft*I-$.x,_t=Be+oe*I-$.y;let T=At*At+_t*_t;if(T<=2)return new nt(At,_t);$t=Math.sqrt(T/2)}else{let ae=!1;Ft>Number.EPSILON?de>Number.EPSILON&&(ae=!0):Ft<-Number.EPSILON?de<-Number.EPSILON&&(ae=!0):Math.sign(oe)===Math.sign(ve)&&(ae=!0),ae?(At=-oe,_t=Ft,$t=Math.sqrt(z)):(At=Ft,_t=oe,$t=Math.sqrt(z/2))}return new nt(At/$t,_t/$t)}let F=[];for(let $=0,ct=H.length,lt=ct-1,At=$+1;$<ct;$++,lt++,At++)lt===ct&&(lt=0),At===ct&&(At=0),F[$]=B(H[$],H[lt],H[At]);let W=[],tt,it=F.concat();for(let $=0,ct=N;$<ct;$++){let lt=C[$];tt=[];for(let At=0,_t=lt.length,$t=_t-1,Ft=At+1;At<_t;At++,$t++,Ft++)$t===_t&&($t=0),Ft===_t&&(Ft=0),tt[At]=B(lt[At],lt[$t],lt[Ft]);W.push(tt),it=it.concat(tt)}let bt;if(g===0)bt=vs.triangulateShape(H,C);else{let $=[],ct=[];for(let lt=0;lt<g;lt++){let At=lt/g,_t=d*Math.cos(At*Math.PI/2),$t=m*Math.sin(At*Math.PI/2)+v;for(let Ft=0,oe=H.length;Ft<oe;Ft++){let de=V(H[Ft],F[Ft],$t);Dt(de.x,de.y,-_t),At===0&&$.push(de)}for(let Ft=0,oe=N;Ft<oe;Ft++){let de=C[Ft];tt=W[Ft];let ve=[];for(let z=0,Xe=de.length;z<Xe;z++){let ae=V(de[z],tt[z],$t);Dt(ae.x,ae.y,-_t),At===0&&ve.push(ae)}At===0&&ct.push(ve)}}bt=vs.triangulateShape($,ct)}let J=bt.length,at=m+v;for(let $=0;$<P;$++){let ct=f?V(b[$],it[$],at):b[$];M?(p.copy(R.normals[0]).multiplyScalar(ct.x),A.copy(R.binormals[0]).multiplyScalar(ct.y),y.copy(S[0]).add(p).add(A),Dt(y.x,y.y,y.z)):Dt(ct.x,ct.y,0)}for(let $=1;$<=h;$++)for(let ct=0;ct<P;ct++){let lt=f?V(b[ct],it[ct],at):b[ct];M?(p.copy(R.normals[$]).multiplyScalar(lt.x),A.copy(R.binormals[$]).multiplyScalar(lt.y),y.copy(S[$]).add(p).add(A),Dt(y.x,y.y,y.z)):Dt(lt.x,lt.y,u/h*$)}for(let $=g-1;$>=0;$--){let ct=$/g,lt=d*Math.cos(ct*Math.PI/2),At=m*Math.sin(ct*Math.PI/2)+v;for(let _t=0,$t=H.length;_t<$t;_t++){let Ft=V(H[_t],F[_t],At);Dt(Ft.x,Ft.y,u+lt)}for(let _t=0,$t=C.length;_t<$t;_t++){let Ft=C[_t];tt=W[_t];for(let oe=0,de=Ft.length;oe<de;oe++){let ve=V(Ft[oe],tt[oe],At);M?Dt(ve.x,ve.y+S[h-1].y,S[h-1].x+lt):Dt(ve.x,ve.y,u+lt)}}}wt(),Lt();function wt(){let $=s.length/3;if(f){let ct=0,lt=P*ct;for(let At=0;At<J;At++){let _t=bt[At];ge(_t[2]+lt,_t[1]+lt,_t[0]+lt)}ct=h+g*2,lt=P*ct;for(let At=0;At<J;At++){let _t=bt[At];ge(_t[0]+lt,_t[1]+lt,_t[2]+lt)}}else{for(let ct=0;ct<J;ct++){let lt=bt[ct];ge(lt[2],lt[1],lt[0])}for(let ct=0;ct<J;ct++){let lt=bt[ct];ge(lt[0]+P*h,lt[1]+P*h,lt[2]+P*h)}}n.addGroup($,s.length/3-$,0)}function Lt(){let $=s.length/3,ct=0;pt(H,ct),ct+=H.length;for(let lt=0,At=C.length;lt<At;lt++){let _t=C[lt];pt(_t,ct),ct+=_t.length}n.addGroup($,s.length/3-$,1)}function pt($,ct){let lt=$.length;for(;--lt>=0;){let At=lt,_t=lt-1;_t<0&&(_t=$.length-1);for(let $t=0,Ft=h+g*2;$t<Ft;$t++){let oe=P*$t,de=P*($t+1),ve=ct+At+oe,z=ct+_t+oe,Xe=ct+_t+de,ae=ct+At+de;Ot(ve,z,Xe,ae)}}}function Dt($,ct,lt){l.push($),l.push(ct),l.push(lt)}function ge($,ct,lt){Jt($),Jt(ct),Jt(lt);let At=s.length/3,_t=_.generateTopUV(n,s,At-3,At-2,At-1);fe(_t[0]),fe(_t[1]),fe(_t[2])}function Ot($,ct,lt,At){Jt($),Jt(ct),Jt(At),Jt(ct),Jt(lt),Jt(At);let _t=s.length/3,$t=_.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);fe($t[0]),fe($t[1]),fe($t[3]),fe($t[1]),fe($t[2]),fe($t[3])}function Jt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function fe($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tu[s.type]().fromJSON(s)),new i(n,t.options)}},k0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(f,1-m),new nt(v,1-x)]:[new nt(a,1-l),new nt(h,1-u),new nt(d,1-m),new nt(g,1-x)]}};function z0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var To=class i extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ii=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],v=[],g=[];for(let x=0;x<h;x++){let _=x*f-o;for(let S=0;S<c;S++){let M=S*u-r;m.push(M,-_,0),v.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,M=_+c*(x+1),R=_+1+c*(x+1),A=_+1+c*x;d.push(S,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Eo=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new O,m=new nt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let x=r+g/n*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let x=0;x<n;x++){let _=x+g,S=_,M=_+n+1,R=_+n+2,A=_+1;a.push(S,M,A),a.push(M,R,A)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Wn=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],S=x/n,M=o+S*a,R=t*Math.cos(M),A=Math.sqrt(t*t-R*R),p=0;x===0&&o===0?p=.5/e:x===n&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let w=y/e,b=s+w*r;u.x=-A*Math.cos(b),u.y=R,u.z=A*Math.sin(b),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+p,1-S),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let S=h[x][_+1],M=h[x][_],R=h[x+1][_],A=h[x+1][_+1];(x!==0||o>0)&&d.push(S,M,A),(x!==n-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ao=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,m=new O;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let x=0;x<=s;x++){let _=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let x=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,S=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(x,_,M),l.push(_,S,M)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(sd(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Hi={clone:Rs,merge:fn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fl=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dl=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-n;break;case wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,l=2*n-e;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,x=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*v+.5*m,M=d*g-d*v;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+_*o[c+R]+S*o[l+R]+M*o[u+R];return r}},gl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},xl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[c+m],g=o[l+m],x=d*f+m*2,_=u[x],S=u[x+1],M=t*f+m*2,R=h[M],A=h[M+1],p=X0(n,e,_,R,s);r[m]=np(p,v,S,A,g)}return r}};function np(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function W0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function X0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=np(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=W0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case Mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(od(this.settings.inTangents,t),od(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ja;var Qi=class extends Un{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=jr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var yl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="number";var Ml=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Un{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=jr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new bl,wl=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Po=class extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vu=new te,ad=new O,ld=new O,Tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ld),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new O,Ha=new Mn,fi=new O,Io=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ha,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,Ha,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new O,cd=new nt,ud=new nt,yn=class extends Io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,cd,ud),e.subVectors(ud,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends Io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cu=class extends Tl{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Do=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var js=-90,tr=1,xr=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new yn(js,tr,t,e);r.layers=this.layers,this.add(r);let o=new yn(js,tr,t,e);o.layers=this.layers,this.add(o);let a=new yn(js,tr,t,e);a.layers=this.layers,this.add(a);let l=new yn(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new yn(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},El=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=q0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function q0(){this._document.hidden===!1&&this.reset()}var oh="\\[\\]\\.:\\/",Y0=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",Z0="[^"+oh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",ah),$0=/(WCOD+)?/.source.replace("WCOD",Z0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),j0=new RegExp("^"+J0+$0+K0+Q0+"$"),tg=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],Pu=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(e.objectIndex)||Ga.includes(s)||Ga.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Pu;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);var dh=class dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dh.prototype.isMatrix2=!0;var Iu=dh;function lh(i,t,e,n){let s=eg(n);switch(e){case Ku:return i*t;case Ll:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case Qu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case kl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case zl:case Hl:case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Ho:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case Tn:case Yu:return{byteLength:1,components:1};case yr:case Zu:case Ke:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case si:case Cl:case hn:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ag(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ox=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,_x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,L_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,N_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:ug,alphamap_pars_fragment:hg,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:vg,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Pg,common:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Dg,displacementmap_vertex:Ng,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Hg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:jg,envmap_vertex:Vg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Kg,lights_pars_begin:Qg,lights_toon_fragment:tx,lights_toon_pars_fragment:ex,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ox,lights_fragment_maps:ax,lights_fragment_end:lx,lightprobes_pars_fragment:cx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:_x,metalnessmap_pars_fragment:vx,morphinstance_vertex:yx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:bx,morphtarget_vertex:wx,normal_fragment_begin:Tx,normal_fragment_maps:Ex,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Nx,opaque_fragment:Ux,packing:Fx,premultiplied_alpha_fragment:Ox,project_vertex:Bx,dithering_fragment:kx,dithering_pars_fragment:zx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:$x,specularmap_fragment:Kx,specularmap_pars_fragment:Qx,tonemapping_fragment:jx,tonemapping_pars_fragment:t_,transmission_fragment:e_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:o_,background_vert:a_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:u_,cube_vert:h_,cube_frag:f_,depth_vert:d_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:x_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:y_,meshbasic_vert:M_,meshbasic_frag:S_,meshlambert_vert:b_,meshlambert_frag:w_,meshmatcap_vert:T_,meshmatcap_frag:E_,meshnormal_vert:A_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:P_,meshphysical_vert:I_,meshphysical_frag:L_,meshtoon_vert:D_,meshtoon_frag:N_,points_vert:U_,points_frag:F_,shadow_vert:O_,shadow_frag:B_,sprite_vert:k_,sprite_frag:z_},Xo=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Oi});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=nn),new xr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ue(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(i,t,e){return new Xo(i,{minFilter:vi,generateMipmaps:t,type:Ke,colorSpace:to,depthBuffer:e})}function br(i,t,e){return new De({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:rn,blending:Oi,depthTest:!1,depthWrite:!1})}function sp(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H_=256,op=256,G_=512,gh=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(dc(6/r),16),H_),a=Math.min(2*o,op),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_c(o,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),op),G_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V_(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Si={basic:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:fn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:fn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:fn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:fn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:fn([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:fn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:fn([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:fn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:fn([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:fn([yt.common,yt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:fn([yt.lights,yt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Si.physical={uniforms:fn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var mc={r:0,b:0,g:0},W_=new te,Ep=new Zt;Ep.set(-1,0,0,0,1,0,0,0,1);function X_(i,t,e,n,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let p=A.mapping;(p===Bi||p===es||p===Uo||p===Fo)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,p=d.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(R,p));let y=R.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==y){let w=A.image;if(!(w&&(A.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new gh(i)),p.renderTarget=m.fromTexture(A,y,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function x(R){let A=!1,p=v(R);p===null?S(o,a):p&&p.isColor&&(S(p,1),A=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,A){let p=v(A);p&&p.isCubeTexture?(c===void 0&&(c=new ue(new dr(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Rs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ep),c.material.toneMapped=me.getTransfer(p.colorSpace)!==be,(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ue(new ii(2,2),new De({name:"BackgroundMaterial",uniforms:Rs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=me.getTransfer(p.colorSpace)!==be,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,A){R.getRGB(mc,rh(i)),e.buffers.color.setClear(mc.r,mc.g,mc.b,A,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),a=A,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,S(o,a)},render:x,addToRenderList:_,dispose:M}}function q_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,D,L,N,H){let V=!1,P=u(C,N,L,D);r!==P&&(r=P,c(r.object)),V=d(C,N,L,H),V&&m(C,N,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(C,D,L,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,D,L,N){let H=N.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let P=C.isInstancedMesh===!0?C.id:0,B=V[P];B===void 0&&(B={},V[P]=B);let F=B[L.id];F===void 0&&(F={},B[L.id]=F);let W=F[H];return W===void 0&&(W=f(l()),F[H]=W),W}function f(C){let D=[],L=[],N=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,D,L,N){let H=r.attributes,V=D.attributes,P=0,B=L.getAttributes();for(let F in B)if(B[F].location>=0){let tt=H[F],it=V[F];if(it===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),tt===void 0||tt.attribute!==it||it&&tt.data!==it.data)return!0;P++}return r.attributesNum!==P||r.index!==N}function m(C,D,L,N){let H={},V=D.attributes,P=0,B=L.getAttributes();for(let F in B)if(B[F].location>=0){let tt=V[F];tt===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor));let it={};it.attribute=tt,tt&&tt.data&&(it.data=tt.data),H[F]=it,P++}r.attributes=H,r.attributesNum=P,r.index=N}function v(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function g(C){x(C,0)}function x(C,D){let L=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function _(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,N=D.length;L<N;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function S(C,D,L,N,H,V,P){P===!0?i.vertexAttribIPointer(C,D,L,H,V):i.vertexAttribPointer(C,D,L,N,H,V)}function M(C,D,L,N){v();let H=N.attributes,V=L.getAttributes(),P=D.defaultAttributeValues;for(let B in V){let F=V[B];if(F.location>=0){let W=H[B];if(W===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){let tt=W.normalized,it=W.itemSize,bt=t.get(W);if(bt===void 0)continue;let J=bt.buffer,at=bt.type,wt=bt.bytesPerElement,Lt=at===i.INT||at===i.UNSIGNED_INT||W.gpuType===Cl;if(W.isInterleavedBufferAttribute){let pt=W.data,Dt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ge=W.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ot=0;Ot<F.locationSize;Ot++)x(F.location+Ot,pt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<F.locationSize;Ot++)g(F.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ot=0;Ot<F.locationSize;Ot++)S(F.location+Ot,it/F.locationSize,at,tt,Dt*wt,(ge+it/F.locationSize*Ot)*wt,Lt)}else{if(W.isInstancedBufferAttribute){for(let pt=0;pt<F.locationSize;pt++)x(F.location+pt,W.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pt=0;pt<F.locationSize;pt++)g(F.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<F.locationSize;pt++)S(F.location+pt,it/F.locationSize,at,tt,it*wt,it/F.locationSize*pt*wt,Lt)}}else if(P!==void 0){let tt=P[B];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(F.location,tt);break;case 3:i.vertexAttrib3fv(F.location,tt);break;case 4:i.vertexAttrib4fv(F.location,tt);break;default:i.vertexAttrib1fv(F.location,tt)}}}}_()}function R(){w();for(let C in n){let D=n[C];for(let L in D){let N=D[L];for(let H in N){let V=N[H];for(let P in V)h(V[P].object),delete V[P];delete N[H]}}delete n[C]}}function A(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let N=D[L];for(let H in N){let V=N[H];for(let P in V)h(V[P].object),delete V[P];delete N[H]}}delete n[C.id]}function p(C){for(let D in n){let L=n[D];for(let N in L){let H=L[N];if(H[C.id]===void 0)continue;let V=H[C.id];for(let P in V)h(V[P].object),delete V[P];delete H[C.id]}}}function y(C){for(let D in n){let L=n[D],N=C.isInstancedMesh===!0?C.id:0,H=L[N];if(H!==void 0){for(let V in H){let P=H[V];for(let B in P)h(P[B].object),delete P[B];delete H[V]}delete L[N],Object.keys(L).length===0&&delete n[D]}}}function w(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==qn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Tn&&p!==hn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function J_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,S=_*4,M=x.clippingState||null;l.value=M,M=h(m,f,S,d);for(let R=0;R!==S;++R)M[R]=e[R];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,M=d;S!==v;++S,M+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ap=256,$_=3,K_=20,Ap=256,Rp=16,Q_=3,j_=new O,tv=new Rt,Sr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=j_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(tv));let g=new xr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,dc(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===es?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),n=Math.log2(t)-$_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=nv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Q_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ap*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ev(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function nv(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rp}},`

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
	`)}function iv(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function sv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Uo||d===Fo)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Xo(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Uo||d===Fo,v=d===Bi||d===es;if(m||v){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Sr(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Sr(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Uo?f.mapping=Bi:d===Fo&&(f.mapping=es),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,S=g.count>=65535?ur:Zi,M=new S(Math.ceil(_/3)*6,1),R=M.array;if(v!==null){let p=v.array;x=v.version;for(let y=0,w=0;y<_;y+=3){let b=p[y+0],C=p[y+1],D=p[y+2];R[w++]=b,R[w++]=C,R[w++]=C,R[w++]=D,R[w++]=D,R[w++]=b}}else{x=g.version;for(let p=0,y=0;p<_;p+=3){let w=p+0,b=p+1,C=p+2;R[y++]=w,R[y++]=b,R[y++]=b,R[y++]=C,R[y++]=C,R[y++]=w}}M.version=x;let A=r.get(m);A&&t.remove(A),r.set(m,M)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function av(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*u),p=new so(A,M,R,u);p.type=hn,p.needsUpdate=!0;let y=S*4;for(let b=0;b<u;b++){let C=g[b],D=x[b],L=_[b],N=M*R*4*b;for(let H=0;H<C.count;H++){let V=H*y;d===!0&&(s.fromBufferAttribute(C,H),A[N+V+0]=s.x,A[N+V+1]=s.y,A[N+V+2]=s.z,A[N+V+3]=0),m===!0&&(s.fromBufferAttribute(D,H),A[N+V+4]=s.x,A[N+V+5]=s.y,A[N+V+6]=s.z,A[N+V+7]=0),v===!0&&(s.fromBufferAttribute(L,H),A[N+V+8]=s.x,A[N+V+9]=s.y,A[N+V+10]=s.z,A[N+V+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new nt(M,R)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function uv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var hv={[Bu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[zu]:"CINEON_TONE_MAPPING",[Hu]:"ACES_FILMIC_TONE_MAPPING",[Vu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[Gu]:"CUSTOM_TONE_MAPPING"};function fv(i,t,e,n,s,r){let o=new Ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,u),d=new bs(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,_=null,S=[],M=!1,R=performance.now();this.setSize=function(A,p){o.setSize(A,p),a!==null&&a.setSize(A,p),l!==null&&l.setSize(A,p);for(let y=0;y<S.length;y++){let w=S[y];w.setSize&&w.setSize(A,p)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let p=o.width,y=o.height;S.length>0&&a===null&&(a=new Ve(p,y,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(p,y,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(b=>b.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ui(p,y),r===!0&&(c.format=yi,c.type=As)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(p,y),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,p){if(g||A.toneMapping===Xn&&S.length===0)return!1;if(_=p,p!==null){let y=p.width,w=p.height;(o.width!==y||o.height!==w)&&this.setSize(y,w)}return M===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=Xn,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=x,g=!0;let p=performance.now(),y=(p-R)/1e3;R=p;let w=o,b=a;for(let C=0;C<S.length;C++){let D=S[C];D.enabled!==!1&&(D.render(A,b,w,y),D.needsSwap!==!1&&(w=b,b=b===a?l:a))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,u.defines={},me.getTransfer(m)===be&&(u.defines.SRGB_TRANSFER="");let C=hv[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,A.setRenderTarget(_),A.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Cp=new bn,Pp=new Ui(1,1),Ip=new po(1),Lp=new so,Dp=new il,Np=new fo,lp=[],cp=[],up=new Float32Array(16),hp=new Float32Array(9),fp=new Float32Array(4);function wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;fp.set(n),i.uniformMatrix2fv(this.addr,!1,fp),je(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;hp.set(n),i.uniformMatrix3fv(this.addr,!1,hp),je(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;up.set(n),i.uniformMatrix4fv(this.addr,!1,up),je(e,n)}}function yv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Pp):r=Cp,e.setTexture2D(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dp,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Ip):r=Np,e.setTextureCube(t||r,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lp,s)}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return wv;case 36294:return Tv;case 36295:return Ev;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Dv(i,t){i.uniform1fv(this.addr,t)}function Nv(i,t){let e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){let e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ov(i,t){let e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bv(i,t){let e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kv(i,t){let e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Wv(i,t){i.uniform1uiv(this.addr,t)}function Xv(i,t){i.uniform2uiv(this.addr,t)}function qv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function Zv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mc(Pp):o=Cp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dp,r[o])}function $v(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mc(Ip):o=Np;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Kv(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function Qv(i){switch(i){case 5126:return Dv;case 35664:return Nv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return kv;case 5124:case 35670:return zv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Kv}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function dp(i,t){i.seq.push(t),i.map[t.id]=t}function jv(i,t,e){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dp(e,c===void 0?new xh(a,i,t):new _h(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vh(a),dp(e,u)),e=u}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);jv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t1=37297,e1=0;function n1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mp=new Zt;function i1(i){me._getMatrix(mp,me.workingColorSpace,i);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n1(i.getShaderSource(t),a)}else return r}function s1(i,t){let e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r1={[Bu]:"Linear",[ku]:"Reinhard",[zu]:"Cineon",[Hu]:"ACESFilmic",[Vu]:"AgX",[Wu]:"Neutral",[Gu]:"Custom"};function o1(i,t){let e=r1[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new O;function a1(){me.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function c1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function u1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wo(i){return i!==""}function xp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _p(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(h1,f1)}function f1(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vp(i){return i.replace(d1,p1)}function p1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m1={[ws]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function g1(i){return m1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[es]:"ENVMAP_MODE_REFRACTION"};function _1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function M1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_1(e),u=y1(e),f=l1(e),d=c1(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wo).join(`
`),g.length>0&&(g+=`
`)):(v=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),g=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Xn?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),o=yh(o),o=xp(o,e),o=_p(o,e),a=yh(a),a=xp(a,e),a=_p(a,e),o=vp(o),a=vp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+o,S=x+g+a,M=pp(s,s.VERTEX_SHADER,_),R=pp(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(R)||"",N=C.trim(),H=D.trim(),V=L.trim(),P=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let F=gp(s,M,"vertex"),W=gp(s,R,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+F+`
`+W)}else N!==""?zt("WebGLProgram: Program Info Log:",N):(H===""||V==="")&&(B=!1);B&&(b.diagnostics={runnable:P,programLog:N,vertexShader:{log:H,prefix:v},fragmentShader:{log:V,prefix:g}})}s.deleteShader(M),s.deleteShader(R),p=new Mr(s,m),y=u1(s,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,t1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var S1=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};function b1(i){return i===ns||i===Ho||i===Go}function w1(i,t,e,n,s,r){let o=new ro,a=new Mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,y,w,b,C,D){let L=b.fog,N=C.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,P=t.get(p.envMap||H,V),B=f[p.type],F=n.precision;p.precision!==null&&(F=n.getMaxPrecision(p.precision),F!==p.precision&&zt("WebGLProgram.getParameters:",p.precision,"not supported, using",F,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=W!==void 0?W.length:0,it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let bt,J,at,wt;if(B){let St=Si[B];bt=St.vertexShader,J=St.fragmentShader}else{bt=p.vertexShader,J=p.fragmentShader;let St=a.getVertexShaderStage(p),ne=a.getFragmentShaderStage(p);a.update(p,St,ne),at=St.id,wt=ne.id}let Lt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Dt=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,Ot=!!p.map,Jt=!!p.matcap,fe=!!P,$=fe&&P.isPMREMTexture===!0,ct=!!p.aoMap,lt=!!p.lightMap,At=!!p.bumpMap&&p.wireframe===!1,_t=!!p.normalMap,$t=!!p.displacementMap,Ft=!!p.emissiveMap,oe=!!p.metalnessMap,de=!!p.roughnessMap,ve=p.anisotropy>0,z=p.clearcoat>0,Xe=p.diffuseRoughness>0,ae=p.dispersion>0,we=p.retroreflectivity>0,ht=p.iridescence>0,Be=p.sheen>0,Ht=p.transmission>0,Yt=ve&&!!p.anisotropyMap,I=z&&!!p.clearcoatMap,T=z&&!!p.clearcoatNormalMap,X=z&&!!p.clearcoatRoughnessMap,st=Xe&&!!p.diffuseRoughnessMap,et=ht&&!!p.iridescenceMap,ft=ht&&!!p.iridescenceThicknessMap,mt=Be&&!!p.sheenColorMap,Q=Be&&!!p.sheenRoughnessMap,j=!!p.specularMap,dt=!!p.specularColorMap,Ct=!!p.specularIntensityMap,U=Ht&&!!p.transmissionMap,K=Ht&&!!p.thicknessMap,rt=!!p.gradientMap,ut=!!p.alphaMap,vt=p.alphaTest>0,Mt=!!p.alphaHash,Wt=!!p.extensions,ot=Xn;p.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let jt=$?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ut={shaderID:B,shaderType:p.type,shaderName:p.name,vertexShader:bt,fragmentShader:J,defines:p.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:F,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&C.instanceColor!==null,instancingMorph:Dt&&C.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ot,matcap:Jt,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:$,envMapMaxLod:$?jt.length-1:null,envMapSize:$?jt[0].width:null,aoMap:ct,lightMap:lt,bumpMap:At,normalMap:_t,displacementMap:$t,emissiveMap:Ft,normalMapObjectSpace:_t&&p.normalMapType===Od,normalMapTangentSpace:_t&&p.normalMapType===fc,packedNormalMap:_t&&p.normalMapType===fc&&b1(p.normalMap.format),metalnessMap:oe,roughnessMap:de,anisotropy:ve,anisotropyMap:Yt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Xe,diffuseRoughnessMap:st,dispersion:ae,retroreflection:we,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:Be,sheenColorMap:mt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:dt,specularIntensityMap:Ct,transmission:Ht,transmissionMap:U,thicknessMap:K,gradientMap:rt,opaque:p.transparent===!1&&p.blending===vr&&p.alphaToCoverage===!1,alphaMap:ut,alphaTest:vt,alphaHash:Mt,combine:p.combine,mapUv:Ot&&d(p.map.channel),aoMapUv:ct&&d(p.aoMap.channel),lightMapUv:lt&&d(p.lightMap.channel),bumpMapUv:At&&d(p.bumpMap.channel),normalMapUv:_t&&d(p.normalMap.channel),displacementMapUv:$t&&d(p.displacementMap.channel),emissiveMapUv:Ft&&d(p.emissiveMap.channel),metalnessMapUv:oe&&d(p.metalnessMap.channel),roughnessMapUv:de&&d(p.roughnessMap.channel),anisotropyMapUv:Yt&&d(p.anisotropyMap.channel),clearcoatMapUv:I&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(p.sheenRoughnessMap.channel),specularMapUv:j&&d(p.specularMap.channel),specularColorMapUv:dt&&d(p.specularColorMap.channel),specularIntensityMapUv:Ct&&d(p.specularIntensityMap.channel),transmissionMapUv:U&&d(p.transmissionMap.channel),thicknessMapUv:K&&d(p.thicknessMap.channel),alphaMapUv:ut&&d(p.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||ve),vertexNormals:!!N.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Ot||ut),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:it,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ot&&p.map.isVideoTexture===!0&&me.getTransfer(p.map.colorSpace)===be,decodeVideoTextureEmissive:Ft&&p.emissiveMap.isVideoTexture===!0&&me.getTransfer(p.emissiveMap.colorSpace)===be,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ze,flipSided:p.side===rn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Wt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&p.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)y.push(w),y.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(y,p),x(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function x(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function _(p){let y=f[p.type],w;if(y){let b=Si[y];w=Hi.clone(b.uniforms)}else w=p.uniforms;return w}function S(p,y){let w=h.get(y);return w!==void 0?++w.usedTimes:(w=new M1(i,y,p,s),c.push(w),h.set(y,w)),w}function M(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function R(p){a.remove(p)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function T1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,g,x){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:x},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=x),t++,_}function l(f,d,m,v,g,x,_){_.reversedDepth===!0&&(g=-g);let S=a(f,d,m,v,g,x);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(f,d,m,v,g,x){let _=a(f,d,m,v,g,x);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||E1),n.length>1&&n.sort(d||Mp),s.length>1&&s.sort(d||Mp)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function A1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sp,i.set(n,[o])):s>=r.length?(o=new Sp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Rt};break;case"SpotLight":e={position:new O,direction:new O,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P1=0;function I1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new R1,e=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new te,o=new te;function a(c){let h=0,u=0,f=0,d=0,m=0,v=0,g=0,x=0,_=0,S=0,M=0,R=0,A=0,p=0,y=0,w=0;c.sort(I1);for(let C=0,D=c.length;C<D;C++){let L=c[C],N=L.color,H=L.intensity,V=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ns?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=N.r*H,u+=N.g*H,f+=N.b*H;else if(L.isSunLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,W=e.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=P;let tt=F.getViewportCount();for(let it=0;it<tt;it++)n.sunShadowMatrix[v+it]=F.getMatrix(it),n.sunShadowCascade[v+it]=F._cascadeData[it];v+=tt,m++}n.sun[d]=B,d++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,W=e.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=L.shadow.matrix,R++}n.directional[g]=B,g++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(N).multiplyScalar(H),B.distance=V,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[_]=B;let F=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,F.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=F.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=P,p++}_++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(N).multiplyScalar(H),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=B,S++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let F=L.shadow,W=e.get(L);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=P,n.pointShadowMatrix[x]=L.shadow.matrix,A++}n.point[x]=B,x++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(H),B.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[M]=B,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==g||b.pointLength!==x||b.spotLength!==_||b.rectAreaLength!==S||b.hemiLength!==M||b.numSunShadows!==m||b.numDirectionalShadows!==R||b.numPointShadows!==A||b.numSpotShadows!==p||b.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,b.sunLength=d,b.directionalLength=g,b.pointLength=x,b.spotLength=_,b.rectAreaLength=S,b.hemiLength=M,b.numSunShadows=m,b.numDirectionalShadows=R,b.numPointShadows=A,b.numSpotShadows=p,b.numSpotMaps=y,n.version=P1++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function bp(i){let t=new L1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function D1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bp(i),t.set(s,[a])):r>=o.length?(a=new bp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`,F1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],O1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],wp=new te,Vo=new O,mh=new O;function B1(i,t,e){let n=new $i,s=new nt,r=new nt,o=new _e,a=new dl,l=new pl,c={},h=e.maxTextureSize,u={[ts]:rn,[rn]:ts,[ze]:ze},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let x=this.type;this.render=function(A,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===dd&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let w=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Oi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&p.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=A.length;N<H;N++){let V=A[N],P=V.shadow;if(P===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let B=P.getFrameExtents();s.multiply(B),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,P.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=F,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===_r){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ve(s.x,s.y,{format:ns,type:Ke,minFilter:nn,magFilter:nn,generateMipmaps:!1}),P.map.texture.name=V.name+".shadowMap",P.map.depthTexture=new Ui(s.x,s.y,hn),P.map.depthTexture.name=V.name+".shadowMapDepth",P.map.depthTexture.format=mi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Fe,P.map.depthTexture.magFilter=Fe}else V.isPointLight?(P.map=new Xo(s.x),P.map.depthTexture=new po(s.x,si)):(P.map=new Ve(s.x,s.y),P.map.depthTexture=new Ui(s.x,s.y,si)),P.map.depthTexture.name=V.name+".shadowMap",P.map.depthTexture.format=mi,this.type===ws?(P.map.depthTexture.compareFunction=F?th:ju,P.map.depthTexture.minFilter=nn,P.map.depthTexture.magFilter=nn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Fe,P.map.depthTexture.magFilter=Fe);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();V.isPointLight!==!0&&P.updateMatrices(V,y);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let it=0;it<W;it++){let bt=P.getCamera(it);if(V.isPointLight){let J=P.camera,at=P.matrix,wt=V.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),Vo.setFromMatrixPosition(V.matrixWorld),J.position.copy(Vo),mh.copy(J.position),mh.add(F1[it]),J.up.copy(O1[it]),J.lookAt(mh),J.updateMatrixWorld(),at.makeTranslation(-Vo.x,-Vo.y,-Vo.z),wp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),P._frustum.setFromProjectionMatrix(wp,J.coordinateSystem,J.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,it),i.clear();else{it===0&&(i.setRenderTarget(P.map),i.clear());let J=P.getViewport(it);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=P.getFrustum(it),M(p,y,bt,V,tt,this.type)}P.isPointLightShadow!==!0&&this.type===_r&&_(P,y),P.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,C)};function _(A,p){let y=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ve(s.x,s.y,{format:ns,type:Ke}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(p,null,y,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(p,null,y,d,v,null)}function S(A,p,y,w){let b=null,C=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)b=C;else if(b=y.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=b.uuid,L=p.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let H=N[L];H===void 0&&(H=b.clone(),N[L]=H,p.addEventListener("dispose",R)),b=H}if(b.visible=p.visible,b.wireframe=p.wireframe,w===_r?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=y}return b}function M(A,p,y,w,b,C){if(A.visible===!1)return;if(A.layers.test(b)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===_r)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let N=t.update(A),H=A.material;if(Array.isArray(H)){let V=N.groups;for(let P=0,B=V.length;P<B;P++){let F=V[P],W=H[F.materialIndex];if(W&&W.visible){let tt=S(A,W,w,C);A.onBeforeShadow(i,A,p,y,N,tt,F),i.renderBufferDirect(y,null,N,tt,A,F),A.onAfterShadow(i,A,p,y,N,tt,F)}}}else if(H.visible){let V=S(A,H,w,C);A.onBeforeShadow(i,A,p,y,N,V,null),i.renderBufferDirect(y,null,N,V,A,null),A.onAfterShadow(i,A,p,y,N,V,null)}}let L=A.children;for(let N=0,H=L.length;N<H;N++)M(L[N],p,y,w,b,C)}function R(A){A.target.removeEventListener("dispose",R);for(let y in c){let w=c[y],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function k1(i,t){function e(){let U=!1,K=new _e,rt=null,ut=new _e(0,0,0,0);return{setMask:function(vt){rt!==vt&&!U&&(i.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){U=vt},setClear:function(vt,Mt,Wt,ot,jt){jt===!0&&(vt*=ot,Mt*=ot,Wt*=ot),K.set(vt,Mt,Wt,ot),ut.equals(K)===!1&&(i.clearColor(vt,Mt,Wt,ot),ut.copy(K))},reset:function(){U=!1,rt=null,ut.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,rt=null,ut=null,vt=null;return{setReversed:function(Mt){if(K!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),K=Mt;let ot=vt;vt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(Mt){Mt?pt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!U&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(K&&(Mt=Yd[Mt]),ut!==Mt){switch(Mt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){vt!==Mt&&(vt=Mt,K&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){U=!1,rt=null,ut=null,vt=null,K=!1}}}function s(){let U=!1,K=null,rt=null,ut=null,vt=null,Mt=null,Wt=null,ot=null,jt=null;return{setTest:function(Ut){U||(Ut?pt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Ut){K!==Ut&&!U&&(i.stencilMask(Ut),K=Ut)},setFunc:function(Ut,St,ne){(rt!==Ut||ut!==St||vt!==ne)&&(i.stencilFunc(Ut,St,ne),rt=Ut,ut=St,vt=ne)},setOp:function(Ut,St,ne){(Mt!==Ut||Wt!==St||ot!==ne)&&(i.stencilOp(Ut,St,ne),Mt=Ut,Wt=St,ot=ne)},setLocked:function(Ut){U=Ut},setClear:function(Ut){jt!==Ut&&(i.clearStencil(Ut),jt=Ut)},reset:function(){U=!1,K=null,rt=null,ut=null,vt=null,Mt=null,Wt=null,ot=null,jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,g=!1,x=null,_=null,S=null,M=null,R=null,A=null,p=null,y=new Rt(0,0,0),w=0,b=!1,C=null,D=null,L=null,N=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=B>=2);let W=null,tt={},it=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),J=new _e().fromArray(it),at=new _e().fromArray(bt);function wt(U,K,rt,ut){let vt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(U,Mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<rt;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(K+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Mt}let Lt={};Lt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(nr),_t(!1),$t(Lu),pt(i.CULL_FACE),lt(Oi);function pt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ge(U,K){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[U]===K?!1:(i.bindFramebuffer(U,K),f[U]=K,!0)}function Ot(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Jt(U,K){let rt=m,ut=!1;if(U){rt=d.get(K),rt===void 0&&(rt=[],d.set(K,rt));let vt=U.textures;if(rt.length!==vt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Wt=vt.length;Mt<Wt;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=vt.length,ut=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(rt)}function fe(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let $={[Es]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};$[xd]=i.MIN,$[_d]=i.MAX;let ct={[vd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[Uu]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[bd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Fu]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(U,K,rt,ut,vt,Mt,Wt,ot,jt,Ut){if(U===Oi){g===!0&&(Dt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),U!==pd){if(U!==x||Ut!==b){if((_!==Es||R!==Es)&&(i.blendEquation(i.FUNC_ADD),_=Es,R=Es),Ut)switch(U){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}S=null,M=null,A=null,p=null,y.set(0,0,0),w=0,x=U,b=Ut}return}vt=vt||K,Mt=Mt||rt,Wt=Wt||ut,(K!==_||vt!==R)&&(i.blendEquationSeparate($[K],$[vt]),_=K,R=vt),(rt!==S||ut!==M||Mt!==A||Wt!==p)&&(i.blendFuncSeparate(ct[rt],ct[ut],ct[Mt],ct[Wt]),S=rt,M=ut,A=Mt,p=Wt),(ot.equals(y)===!1||jt!==w)&&(i.blendColor(ot.r,ot.g,ot.b,jt),y.copy(ot),w=jt),x=U,b=!1}function At(U,K){U.side===ze?Dt(i.CULL_FACE):pt(i.CULL_FACE);let rt=U.side===rn;K&&(rt=!rt),_t(rt),U.blending===vr&&U.transparent===!1?lt(Oi):lt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ut=U.stencilWrite;a.setTest(ut),ut&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function $t(U){U!==hd?(pt(i.CULL_FACE),U!==D&&(U===Lu?i.cullFace(i.BACK):U===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),D=U}function Ft(U){U!==L&&(P&&i.lineWidth(U),L=U)}function oe(U,K,rt){U?(pt(i.POLYGON_OFFSET_FILL),(N!==K||H!==rt)&&(N=K,H=rt,o.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):Dt(i.POLYGON_OFFSET_FILL)}function de(U){U?pt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function ve(U){U===void 0&&(U=i.TEXTURE0+V-1),W!==U&&(i.activeTexture(U),W=U)}function z(U,K,rt){rt===void 0&&(W===null?rt=i.TEXTURE0+V-1:rt=W);let ut=tt[rt];ut===void 0&&(ut={type:void 0,texture:void 0},tt[rt]=ut),(ut.type!==U||ut.texture!==K)&&(W!==rt&&(i.activeTexture(rt),W=rt),i.bindTexture(U,K||Lt[U]),ut.type=U,ut.texture=K)}function Xe(){let U=tt[W];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function ht(){try{i.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Be(){try{i.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function st(){try{i.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function et(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function ft(U,K){u[U]!==K&&(i.pixelStorei(U,K),u[U]=K)}function mt(U){J.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Q(U){at.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),at.copy(U))}function j(U,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ut=rt.get(U);ut===void 0&&(ut=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,ut,ut),rt.set(U,ut))}function dt(U,K,rt){let vt=c.get(K).get(U);l[vt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,rt),l[vt]=rt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,tt={},f={},l={},d=new WeakMap,m=[],v=null,g=!1,x=null,_=null,S=null,M=null,R=null,A=null,p=null,y=new Rt(0,0,0),w=0,b=!1,C=null,D=null,L=null,N=null,H=null,J.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Dt,bindFramebuffer:ge,getBoundFramebuffer:Ot,drawBuffers:Jt,useProgram:fe,setBlending:lt,setMaterial:At,setFlipSided:_t,setCullFace:$t,setLineWidth:Ft,setPolygonOffset:oe,setScissorTest:de,activeTexture:ve,bindTexture:z,unbindTexture:Xe,compressedTexImage2D:ae,compressedTexImage3D:we,texImage2D:X,texImage3D:st,pixelStorei:ft,getParameter:et,updateUBOMapping:j,uniformBlockBinding:dt,texStorage2D:I,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Be,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Yt,scissor:mt,viewport:Q,reset:Ct}}function z1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return g?new OffscreenCanvas(I,T):no("canvas")}function _(I,T,X){let st=1,et=Yt(I);if((et.width>X||et.height>X)&&(st=X/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ft=Math.floor(st*et.width),mt=Math.floor(st*et.height);f===void 0&&(f=x(ft,mt));let Q=T?x(ft,mt):f;return Q.width=ft,Q.height=mt,Q.getContext("2d").drawImage(I,0,0,ft,mt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+mt+")."),Q}else return"data"in I&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function S(I){return I.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,T,X,st,et,ft=!1){if(I!==null){if(i[I]!==void 0)return i[I];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let mt;st&&(mt=t.get("EXT_texture_norm16"),mt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&mt&&(Q=mt.R16_EXT),X===i.SHORT&&mt&&(Q=mt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&mt&&(Q=mt.RG16_EXT),X===i.SHORT&&mt&&(Q=mt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGB16_EXT),X===i.SHORT&&mt&&(Q=mt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let j=ft?eo:me.getTransfer(et);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=j===be?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGBA16_EXT),X===i.SHORT&&mt&&(Q=mt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function p(I,T){let X;return I?T===null||T===si||T===As?X=i.DEPTH24_STENCIL8:T===hn?X=i.DEPTH32F_STENCIL8:T===yr&&(X=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===As?X=i.DEPTH_COMPONENT24:T===hn?X=i.DEPTH_COMPONENT32F:T===yr&&(X=i.DEPTH_COMPONENT16),X}function y(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fe&&I.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),v.register(I,T,T)}function b(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function C(I){L(I.target)}function D(I){N(I.target)}function L(I){I.removeEventListener("dispose",C),b(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",D),b(I),B(I)}function H(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):L(T))}m.clear(),u.clear()}function V(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,st=d.get(X);if(st){let et=st[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(I),Object.keys(st).length===0&&d.delete(X)}n.remove(I)}function P(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let X=I.source,st=d.get(X);delete st[T.__cacheKey],o.memory.textures--}function B(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&L(X),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ft=0;ft<T.__webglFramebuffer[et].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[et][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)i.deleteFramebuffer(T.__webglFramebuffer[et]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=I.textures;for(let et=0,ft=st.length;et<ft;et++){let mt=n.get(st[et]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(I)}let F=0;function W(){F=0}function tt(){return F}function it(I){F=I}function bt(){let I=F;return I>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function J(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function at(I,T){let X=n.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let st=I.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function wt(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){lt(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Lt(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){lt(X,I,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function pt(I,T){let X=n.get(I);if(I.version>0&&X.__version!==I.version){At(X,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Dt={[ir]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ge={[Fe]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[qu]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Ud]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Ot={[kd]:i.NEVER,[eh]:i.ALWAYS,[zd]:i.LESS,[ju]:i.LEQUAL,[Hd]:i.EQUAL,[th]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function Jt(I,T){let X=T.magFilter,st=T.minFilter;if(T.type===hn&&T.format!==mi&&T.format!==yi&&t.has("OES_texture_float_linear")===!1&&((X!==Fe||st!==Fe&&st!==Rl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Fe,st=st!==Fe&&st!==nn&&T.mipmaps.length>0?Rl:Fe),i.texParameteri(I,i.TEXTURE_WRAP_S,Dt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Dt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Dt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ge[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ge[st]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==qu&&T.minFilter!==vi||T.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),w(T));let st=T.source,et=d.get(st);et===void 0&&(et={},d.set(st,et));let ft=J(T);if(ft!==I.__cacheKey){et[ft]===void 0&&(et[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[ft].usedTimes++;let mt=et[I.__cacheKey];mt!==void 0&&(et[I.__cacheKey].usedTimes--,mt.usedTimes===0&&P(T)),I.__cacheKey=ft,I.__webglTexture=et[ft].texture}return X}function $(I,T,X){return Math.floor(Math.floor(I/X)/T)}function ct(I,T,X,st){let ft=I.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,st,T.data);else{ft.sort((Ct,U)=>Ct.start-U.start);let mt=0;for(let Ct=1;Ct<ft.length;Ct++){let U=ft[mt],K=ft[Ct],rt=U.start+U.count,ut=$(K.start,T.width,4),vt=$(U.start,T.width,4);K.start<=rt+1&&ut===vt&&$(K.start+K.count-1,T.width,4)===ut?U.count=Math.max(U.count,K.start+K.count-U.start):(++mt,ft[mt]=K)}ft.length=mt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,U=ft.length;Ct<U;Ct++){let K=ft[Ct],rt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),vt=rt%T.width,Mt=Math.floor(rt/T.width),Wt=ut,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Mt,Wt,ot,X,st,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function lt(I,T,X){let st=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=i.TEXTURE_3D);let et=fe(I,T),ft=T.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+X);let mt=n.get(ft);if(ft.version!==mt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=me.getPrimaries(me.workingColorSpace),jt=T.colorSpace===ki?null:me.getPrimaries(T.colorSpace),Ut=T.colorSpace===ki||ot===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=_(T.image,!1,s.maxTextureSize);j=Ht(T,j);let dt=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),U=A(T.internalFormat,dt,Ct,T.normalized,T.colorSpace,T.isVideoTexture);Jt(st,T);let K,rt=T.mipmaps,ut=T.isVideoTexture!==!0,vt=mt.__version===void 0||et===!0,Mt=ft.dataReady,Wt=y(T,j);if(T.isDepthTexture)U=p(T.format===yi,T.type),vt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,U,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,dt,Ct,null));else if(T.isDataTexture)if(rt.length>0){ut&&vt&&e.texStorage2D(i.TEXTURE_2D,Wt,U,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)K=rt[ot],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,ot,U,K.width,K.height,0,dt,Ct,K.data);T.generateMipmaps=!1}else ut?(vt&&e.texStorage2D(i.TEXTURE_2D,Wt,U,j.width,j.height),Mt&&ct(T,j,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,U,j.width,j.height,0,dt,Ct,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,U,rt[0].width,rt[0].height,j.depth);for(let ot=0,jt=rt.length;ot<jt;ot++)if(K=rt[ot],T.format!==qn)if(dt!==null)if(ut){if(Mt)if(T.layerUpdates.size>0){let Ut=lh(K.width,K.height,T.format,T.type);for(let St of T.layerUpdates){let ne=K.data.subarray(St*Ut/K.data.BYTES_PER_ELEMENT,(St+1)*Ut/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,K.width,K.height,1,dt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,U,K.width,K.height,j.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,j.depth,dt,Ct,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,U,K.width,K.height,j.depth,0,dt,Ct,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&vt&&e.texStorage2D(i.TEXTURE_2D,Wt,U,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)K=rt[ot],T.format!==qn?dt!==null?ut?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,U,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,dt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,ot,U,K.width,K.height,0,dt,Ct,K.data)}else if(T.isDataArrayTexture)if(ut){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,U,j.width,j.height,j.depth),Mt)if(T.layerUpdates.size>0){let ot=lh(j.width,j.height,T.format,T.type);for(let jt of T.layerUpdates){let Ut=j.data.subarray(jt*ot/j.data.BYTES_PER_ELEMENT,(jt+1)*ot/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,j.width,j.height,1,dt,Ct,Ut)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,Ct,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,dt,Ct,j.data);else if(T.isData3DTexture)ut?(vt&&e.texStorage3D(i.TEXTURE_3D,Wt,U,j.width,j.height,j.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,Ct,j.data)):e.texImage3D(i.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,dt,Ct,j.data);else if(T.isFramebufferTexture){if(vt)if(ut)e.texStorage2D(i.TEXTURE_2D,Wt,U,j.width,j.height);else{let ot=j.width,jt=j.height;for(let Ut=0;Ut<Wt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,U,ot,jt,0,dt,Ct,null),ot>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ot){ot.appendChild(j),u.add(T),ot.onpaint=ne=>{let qe=ne.changedElements;for(let Jn of u)qe.includes(Jn.image)&&(Jn.needsUpdate=!0)},ot.requestPaint();return}let jt;try{jt=ot.getElementImageDefaultSize(j)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ot.requestPaint();return}let Ut=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Ut===0||St===0)return;(vt||I.__width!==Ut||I.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,St,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ut,I.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ut,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ut&&vt){let ot=Yt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,U,ot.width,ot.height)}for(let ot=0,jt=rt.length;ot<jt;ot++)K=rt[ot],ut?Mt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,dt,Ct,K):e.texImage2D(i.TEXTURE_2D,ot,U,dt,Ct,K);T.generateMipmaps=!1}else if(ut){if(vt){let ot=Yt(j);e.texStorage2D(i.TEXTURE_2D,Wt,U,ot.width,ot.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,j)}else e.texImage2D(i.TEXTURE_2D,0,U,dt,Ct,j);S(T)&&T.mipmapsAutoUpdate===!0&&M(st),mt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function At(I,T,X){if(T.image.length!==6)return;let st=fe(I,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let ft=n.get(et);if(et.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+X);let mt=me.getPrimaries(me.workingColorSpace),Q=T.colorSpace===ki?null:me.getPrimaries(T.colorSpace),j=T.colorSpace===ki||mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,U=[];for(let St=0;St<6;St++)!dt&&!Ct?U[St]=_(T.image[St],!0,s.maxCubemapSize):U[St]=Ct?T.image[St].image:T.image[St],U[St]=Ht(T,U[St]);let K=U[0],rt=r.convert(T.format,T.colorSpace),ut=r.convert(T.type),vt=A(T.internalFormat,rt,ut,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Wt=ft.__version===void 0||st===!0,ot=et.dataReady,jt=y(T,K);Jt(i.TEXTURE_CUBE_MAP,T);let Ut;if(T.isDepthTexture){if(vt=p(T.format===yi,T.type),Wt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,K.width,K.height,0,rt,ut,null)}else if(dt){Mt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,vt,K.width,K.height);for(let St=0;St<6;St++){Ut=U[St].mipmaps;for(let ne=0;ne<Ut.length;ne++){let qe=Ut[ne];T.format!==qn?rt!==null?Mt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,qe.width,qe.height,rt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,vt,qe.width,qe.height,0,qe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,0,0,qe.width,qe.height,rt,ut,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne,vt,qe.width,qe.height,0,rt,ut,qe.data)}}}else{if(Ut=T.mipmaps,Mt&&Wt){Ut.length>0&&jt++;let St=Yt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,vt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,U[St].width,U[St].height,rt,ut,U[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,U[St].width,U[St].height,0,rt,ut,U[St].data);for(let ne=0;ne<Ut.length;ne++){let Jn=Ut[ne].image[St].image;Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,Jn.width,Jn.height,rt,ut,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,vt,Jn.width,Jn.height,0,rt,ut,Jn.data)}}else{Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ut,U[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,vt,rt,ut,U[St]);for(let ne=0;ne<Ut.length;ne++){let qe=Ut[ne];Mt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,0,0,rt,ut,qe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne+1,vt,rt,ut,qe.image[St])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ft.__version=et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function _t(I,T,X,st,et,ft){let mt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),j=A(X.internalFormat,mt,Q,X.normalized,X.colorSpace),dt=n.get(T),Ct=n.get(X);if(Ct.__renderTarget=T,!dt.__hasExternalTextures){let U=Math.max(1,T.width>>ft),K=Math.max(1,T.height>>ft);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,j,U,K,T.depth,0,mt,Q,null):e.texImage2D(et,ft,j,U,K,0,mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Ct.__webglTexture,0,we(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Ct.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(I,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let st=T.depthTexture,et=st&&st.isDepthTexture?st.type:null,ft=p(T.stencilBuffer,et),mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(T),ft,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,I)}else{let st=T.textures;for(let et=0;et<st.length;et++){let ft=st[et],mt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),j=A(ft.internalFormat,mt,Q,ft.normalized,ft.colorSpace);ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(T),j,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(I,T,X){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(T.depthTexture);et.__renderTarget=T;let ft=st?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),st?pt(T.depthTexture,0):at(T.depthTexture,0);let mt=et.__webglTexture,Q=we(T),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,dt=T.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===mi)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,mt,0);else if(T.depthTexture.format===yi)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,j,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,dt,j,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=st}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)Ft(T.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],I,0):Ft(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=i.createRenderbuffer(),$t(T.__webglDepthbuffer[st],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),$t(T.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,T,X){let st=n.get(I);T!==void 0&&_t(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&oe(I)}function ve(I){let T=I.texture,X=n.get(I),st=n.get(T);I.addEventListener("dispose",D),w(I);let et=I.textures,ft=I.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=T.version,o.memory.textures++),ft){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let j=0;j<T.mipmaps.length;j++)X.__webglFramebuffer[Q][j]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Q=0,j=et.length;Q<j;Q++){let dt=n.get(et[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ht(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let j=et[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let dt=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),U=A(j.internalFormat,dt,Ct,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),K=we(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)_t(X.__webglFramebuffer[Q][j],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else _t(X.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Q=0,j=et.length;Q<j;Q++){let dt=et[Q],Ct=n.get(dt),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ct.__webglTexture),Jt(U,dt),_t(X.__webglFramebuffer,I,dt,i.COLOR_ATTACHMENT0+Q,U,0),S(dt)&&M(U)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),Jt(Q,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)_t(X.__webglFramebuffer[j],I,T,i.COLOR_ATTACHMENT0,Q,j);else _t(X.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Q,0);S(T)?M(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&oe(I)}function z(I){let T=I.textures;for(let X=0,st=T.length;X<st;X++){let et=T[X];if(S(et)&&et.mipmapsAutoUpdate===!0){let ft=R(I),mt=n.get(et).__webglTexture;e.bindTexture(ft,mt),M(ft),e.unbindTexture()}}}let Xe=[];function ae(I){if(I.samples>0){if(ht(I)===!1){let T=I.textures,X=I.width,st=I.height,et=i.COLOR_BUFFER_BIT,ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(I),Q=T.length>1;if(Q)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(T[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,X,st,0,0,X,st,et,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+dt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Xe.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[dt]);let Ct=n.get(T[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function ht(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ht(I,T){let X=I.colorSpace,st=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==to&&X!==ki&&(me.getTransfer(X)===be?(st!==qn||et!==Tn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),T}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=pt,this.rebindTextures=de,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ht,this.dispose=H}function H1(i,t){function e(n,s=ki){let r,o=me.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===Zu)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===Qu)return i.RGB;if(n===qn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Oo||n===Bo||n===ko||n===zo)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===Gl||n===Vl||n===Wl||n===Ho||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Hl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===uc||n===Go||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new bh,x={},_=e.getContextAttributes(),S=null,M=null,R=[],A=[],p=new nt,y=null,w=null,b=new yn;b.viewport=new _e;let C=new yn;C.viewport=new _e;let D=[b,C],L=new El,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=R[J];return at===void 0&&(at=new ar,R[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=R[J];return at===void 0&&(at=new ar,R[J]=at),at.getGripSpace()},this.getHand=function(J){let at=R[J];return at===void 0&&(at=new ar,R[J]=at),at.getHandSpace()};function V(J){let at=A.indexOf(J.inputSource);if(at===-1)return;let wt=R[at];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||o),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let J=0;J<R.length;J++){let at=A[J];at!==null&&(A[J]=null,R[J].disconnect(at))}N=null,H=null,g.reset();for(let J in x)delete x[J];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),w!==null){let J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?yi:mi,Lt=_.stencil?As:si);let Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ve(f.textureWidth,f.textureHeight,{format:qn,type:Tn,depthTexture:new Ui(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ve(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(J){for(let at=0;at<J.removed.length;at++){let wt=J.removed[at],Lt=A.indexOf(wt);Lt>=0&&(A[Lt]=null,R[Lt].disconnect(wt))}for(let at=0;at<J.added.length;at++){let wt=J.added[at],Lt=A.indexOf(wt);if(Lt===-1){for(let Dt=0;Dt<R.length;Dt++)if(Dt>=A.length){A.push(wt),Lt=Dt;break}else if(A[Dt]===null){A[Dt]=wt,Lt=Dt;break}if(Lt===-1)break}let pt=R[Lt];pt&&pt.connect(wt)}}function F(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let at=J.near,wt=J.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),L.near=C.near=b.near=at,L.far=C.far=b.far=wt,(N!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,H=L.far),L.layers.mask=J.layers.mask|6,b.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Lt=J.parent,pt=L.cameras;F(L,Lt);for(let Dt=0;Dt<pt.length;Dt++)F(pt[Dt],Lt);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),W(J,L,Lt)};function W(J,at,wt){wt===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=tl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let tt=null;function it(J,at){if(h=at.getViewerPose(c||o),m=at,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Lt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Ot=0;Ot<wt.length;Ot++){let Jt=wt[Ot],fe=null;if(d!==null)fe=d.getViewport(Jt);else{let ct=u.getViewSubImage(f,Jt);fe=ct.viewport,Ot===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let $=D[Ot];$===void 0&&($=new yn,$.layers.enable(Ot),$.viewport=new _e,D[Ot]=$),$.matrix.fromArray(Jt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Jt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(fe.x,fe.y,fe.width,fe.height),Ot===0&&(L.matrix.copy($.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push($)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let Jt=wt[Ot].camera;if(Jt){let fe=x[Jt];fe||(fe=new mo,x[Jt]=fe);let $=u.getCameraImage(Jt);fe.sourceTexture=$}}}}for(let wt=0;wt<R.length;wt++){let Lt=A[wt],pt=R[wt];Lt!==null&&pt!==void 0&&pt.update(Lt,at,c||o)}tt&&tt(J,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let bt=new Tp;bt.setAnimationLoop(it),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}},W1=new te,Up=new Zt;Up.set(-1,0,0,0,1,0,0,0,1);function X1(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,rh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===rn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===rn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,M=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Up),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q1(i,t,e,n){let s={},r={};function o(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(_,R);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let S=i.createBuffer(),M=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,p=M.length;A<p;A++){let y=M[A];if(Array.isArray(y))for(let w=0,b=y.length;w<b;w++)h(y[w],A,w,R);else h(y,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,M,R){if(f(_,S,M,R)===!0){let A=_.__offset,p=_.value;if(Array.isArray(p)){let y=0;for(let w=0;w<p.length;w++){let b=p[w],C=v(b,!0);u(b,_.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function u(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function f(_,S,M,R){let A=_.value,p=S+"_"+M;if(Array.isArray(A)){R[p]===void 0&&(R[p]=[]);let y=R[p],w=!1;for(let b=0;b<A.length;b++)d(A[b],y,b)===!0&&(w=!0);return w}return d(A,R,p)}function d(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let R=S[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let S=_.uniforms,M=0,R=16;for(let p=0,y=S.length;p<y;p++){let w=Array.isArray(S[p])?S[p]:[S[p]];for(let b=0,C=w.length;b<C;b++){let D=w[b],L=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(S[p])||Array.isArray(D.value),H=M;for(let P=0,B=L.length;P<B;P++){let F=L[P],W=v(F,N),tt=M%R,it=tt%W.boundary,bt=tt+it;M+=it,bt!==0&&R-bt<W.storage&&(M+=R-bt),P===0&&(H=M),M+=W.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let A=M%R;return A>0&&(M+=R-A),_.__size=M,_.__cache={},this}function v(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let S=_.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Z1(){return Mi===null&&(Mi=new Di(Y1,16,16,ns,Ke),Mi.name="DFG_LUT",Mi.minFilter=nn,Mi.magFilter=nn,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var vc=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,g=new Set([Ul,Nl,Dl]),x=new Set([Tn,si,yr,As,Pl,Il]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,p=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,D=null,L=null,N=null,H=null;this._outputColorSpace=vn;let V=0,P=0,B=null,F=-1,W=null,tt=new _e,it=new _e,bt=null,J=new Rt(0),at=0,wt=e.width,Lt=e.height,pt=1,Dt=null,ge=null,Ot=new _e(0,0,wt,Lt),Jt=new _e(0,0,wt,Lt),fe=!1,$=new $i,ct=new sl,lt=!1,At=!1,_t=new te,$t=new O,Ft=new _e,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return B===null?pt:1}let z=n;function Xe(E,k){return e.getContext(E,k)}let ae,we,ht,Be,Ht,Yt,I,T,X,st,et,ft,mt,Q,j,dt,Ct,U,K,rt,ut,vt,Mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let k="webgl2";if(z=Xe(k,E),z===null)throw Xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+E.message),E}function Wt(){ae=new rv(z),ae.init(),ut=new H1(z,ae),we=new Z_(z,ae,t,ut),ht=new k1(z,ae),we.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),L=z.createFramebuffer(),N=z.createFramebuffer(),H=z.createFramebuffer(),Be=new lv(z),Ht=new T1,Yt=new z1(z,ae,ht,Ht,we,ut,Be),I=new sv(b),T=new ag(z),vt=new q_(z,T),X=new ov(z,T,Be,vt),st=new uv(z,X,T,vt,Be),U=new cv(z,we,Yt),j=new J_(Ht),et=new w1(b,I,ae,we,vt,j),ft=new X1(b,Ht),mt=new A1,Q=new D1(ae),Ct=new X_(b,I,ht,st,m,l),dt=new B1(b,st,we),Mt=new q1(z,Be,we,ht),K=new Y_(z,ae,Be),rt=new av(z,ae,Be),Be.programs=et.programs,b.capabilities=we,b.extensions=ae,b.properties=Ht,b.renderLists=mt,b.shadowMap=dt,b.state=ht,b.info=Be}v!==Tn&&(w=new fv(v,e.width,e.height,a,s,r));let ot=new wh(b,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(E){E===void 0||E===pt||(pt=E,this.setSize(wt,Lt,!1))},this.getSize=function(E){return E.set(wt,Lt)},this.setSize=function(E,k,Z=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Lt=k,e.width=Math.floor(E*pt),e.height=Math.floor(k*pt),Z===!0&&(e.style.width=E+"px",e.style.height=k+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(wt*pt,Lt*pt).floor()},this.setDrawingBufferSize=function(E,k,Z){wt=E,Lt=k,pt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(k*Z),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===Tn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,k,Z,q){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,k,Z,q),ht.viewport(tt.copy(Ot).multiplyScalar(ve()).round())},this.getScissor=function(E){return E.copy(Jt)},this.setScissor=function(E,k,Z,q){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,k,Z,q),ht.scissor(it.copy(Jt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){ht.setScissorTest(fe=E)},this.setOpaqueSort=function(E){Dt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Z=!0){let q=0;if(E){let Y=!1;if(B!==null){let gt=B.texture.format;Y=g.has(gt)}if(Y){let gt=B.texture.type,Pt=x.has(gt),xt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),Bt=xt.r,qt=xt.g,pe=xt.b;Pt?(_[0]=Bt,_[1]=qt,_[2]=pe,_[3]=Tt,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=Bt,S[1]=qt,S[2]=pe,S[3]=Tt,z.clearBufferiv(z.COLOR,0,S))}else q|=z.COLOR_BUFFER_BIT}k&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",St,!1),w!==null&&w.dispose(),Ct.dispose(),mt.dispose(),Q.dispose(),Yt.dispose(),Ht.dispose(),I.dispose(),st.dispose(),X.dispose(),vt.dispose(),Mt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",df),ot.removeEventListener("sessionend",pf),hs.stop()};function jt(E){E.preventDefault(),io("WebGLRenderer: Context Lost."),C=!0}function Ut(){io("WebGLRenderer: Context Restored."),C=!1;let E=Be.autoReset,k=dt.enabled,Z=dt.autoUpdate,q=dt.needsUpdate,Y=dt.type;Wt(),Be.autoReset=E,dt.enabled=k,dt.autoUpdate=Z,dt.needsUpdate=q,dt.type=Y}function St(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let k=E.target;k.removeEventListener("dispose",ne),qe(k)}function qe(E){Jn(E),Ht.remove(E)}function Jn(E){let k=Ht.get(E).programs;k!==void 0&&(k.forEach(function(Z){et.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Z,q,Y,gt){k===null&&(k=oe);let Pt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xt=Hm(E,k,Z,q,Y);ht.setMaterial(q,Pt);let Tt=Z.index,Bt=1;if(q.wireframe===!0){if(Tt=X.getWireframeAttribute(Z),Tt===void 0)return;Bt=2}let qt=Z.drawRange,pe=Z.attributes.position,Nt=qt.start*Bt,le=(qt.start+qt.count)*Bt;gt!==null&&(Nt=Math.max(Nt,gt.start*Bt),le=Math.min(le,(gt.start+gt.count)*Bt)),Tt!==null?(Nt=Math.max(Nt,0),le=Math.min(le,Tt.count)):pe!=null&&(Nt=Math.max(Nt,0),le=Math.min(le,pe.count));let ke=le-Nt;if(ke<0||ke===1/0)return;vt.setup(Y,q,xt,Z,Tt);let Re,Te=K;if(Tt!==null&&(Re=T.get(Tt),Te=rt,Te.setIndex(Re)),Y.isMesh)q.wireframe===!0?(ht.setLineWidth(q.wireframeLinewidth*ve()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(Y.isLine){let an=q.linewidth;an===void 0&&(an=1),ht.setLineWidth(an*ve()),Y.isLineSegments?Te.setMode(z.LINES):Y.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else Y.isPoints?Te.setMode(z.POINTS):Y.isSprite&&Te.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Te.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let an=Y._multiDrawStarts,It=Y._multiDrawCounts,xn=Y._multiDrawCount,ye=Tt?T.get(Tt).bytesPerElement:1,fs=Ht.get(q).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)fs.setValue(z,"_gl_DrawID",ln),Te.render(an[ln]/ye,It[ln])}else if(Y.isInstancedMesh)Te.renderInstances(Nt,ke,Y.count);else if(Z.isInstancedBufferGeometry){let an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,an);Te.renderInstances(Nt,ke,It)}else Te.render(Nt,ke)};function ff(E,k,Z,q){D!==null&&E.isNodeMaterial&&D.setObject(q,E),lt===!0&&j.setState(E,Z,!1),E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,Br(E,k,q),E.side=ts,E.needsUpdate=!0,Br(E,k,q),E.side=ze):Br(E,k,q)}this.compile=function(E,k,Z=null){Z===null&&(Z=E),D!==null&&D.renderStart(E,k,Z),A=Q.get(Z),A.init(k),y.push(A),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),D!==null&&D.updateLights(A.state.lightsArray),At=this.localClippingEnabled,lt=j.init(this.clippingPlanes,At),lt===!0&&j.setGlobalState(this.clippingPlanes,k),D!==null&&dt.render(A.state.shadowsArray,Z,k);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Pt=0;Pt<gt.length;Pt++){let xt=gt[Pt];ff(xt,Z,k,Y),q.add(xt)}else ff(gt,Z,k,Y),q.add(gt)}),A=y.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(E,k,Z=null){let q=this.compile(E,k,Z);return new Promise(Y=>{function gt(){if(q.forEach(function(Pt){let Tt=Ht.get(Pt).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(Pt)}),q.size===0){Y(E);return}setTimeout(gt,10)}ae.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Gc=null;function km(E){Gc&&Gc(E)}function df(){hs.stop()}function pf(){hs.start()}let hs=new Tp;hs.setAnimationLoop(km),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(E){Gc=E,ot.setAnimationLoop(E),E===null?hs.stop():hs.start()},ot.addEventListener("sessionstart",df),ot.addEventListener("sessionend",pf),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,k);let Z=ot.enabled===!0&&ot.isPresenting===!0,q=w!==null&&(B===null||Z)&&w.begin(b,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(k),k=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,k,B),A=Q.get(E,y.length),A.init(k),A.state.textureUnits=Yt.getTextureUnits(),y.push(A),_t.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ct.setFromArrayCamera(k):$.setFromProjectionMatrix(_t,Vn,k.reversedDepth),At=this.localClippingEnabled,lt=j.init(this.clippingPlanes,At),R=mt.get(E,p.length),R.init(),p.push(R),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Pt=b.xr.getDepthSensingMesh();Pt!==null&&Vc(Pt,k,-1/0,b.sortObjects)}Vc(E,k,0,b.sortObjects),R.finish(),D!==null&&D.updateLights(A.state.lightsArray),b.sortObjects===!0&&R.sort(Dt,ge),de=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,de&&Ct.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&j.beginShadows();let Y=A.state.shadowsArray;if(dt.render(Y,E,k),lt===!0&&j.endShadows(),(q&&w.hasRenderPass())===!1){let Pt=R.opaque,xt=R.transmissive;if(A.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(xt.length>0)for(let Bt=0,qt=Tt.length;Bt<qt;Bt++){let pe=Tt[Bt];gf(Pt,xt,E,pe)}de&&Ct.render(E);for(let Bt=0,qt=Tt.length;Bt<qt;Bt++){let pe=Tt[Bt];mf(R,E,pe,pe.viewport)}}else xt.length>0&&gf(Pt,xt,E,k),de&&Ct.render(E),mf(R,E,k)}B!==null&&P===0&&(Yt.updateMultisampleRenderTarget(B),Yt.updateRenderTargetMipmap(B)),q&&w.end(b),E.isScene===!0&&E.onAfterRender(b,E,k),vt.resetDefaultState(),F=-1,W=null,y.pop(),y.length>0?(A=y[y.length-1],Yt.setTextureUnits(A.state.textureUnits),lt===!0&&j.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,D!==null&&D.renderEnd()};function Vc(E,k,Z,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Pt=k.isArrayCamera?ct:$;if(!E.frustumCulled||E.intersectsFrustum(Pt)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let xt=st.update(E),Tt=E.material;Tt.visible&&R.push(E,xt,Tt,Z,Ft.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Pt=k.isArrayCamera?ct:$;if(!E.frustumCulled||E.intersectsFrustum(Pt)){let xt=st.update(E),Tt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Tt)){let Bt=xt.groups;for(let qt=0,pe=Bt.length;qt<pe;qt++){let Nt=Bt[qt],le=Tt[Nt.materialIndex];le&&le.visible&&R.push(E,xt,le,Z,Ft.z,Nt,k)}}else Tt.visible&&R.push(E,xt,Tt,Z,Ft.z,null,k)}}}let gt=E.children;for(let Pt=0,xt=gt.length;Pt<xt;Pt++)Vc(gt[Pt],k,Z,q)}function mf(E,k,Z,q){let{opaque:Y,transmissive:gt,transparent:Pt}=E;A.setupLightsView(Z),lt===!0&&j.setGlobalState(b.clippingPlanes,Z),q&&ht.viewport(tt.copy(q)),Y.length>0&&ca(Y,k,Z),gt.length>0&&ca(gt,k,Z),Pt.length>0&&ca(Pt,k,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function gf(E,k,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Nt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Ve(1,1,{generateMipmaps:!0,type:Nt?Ke:Tn,minFilter:vi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let gt=A.state.transmissionRenderTarget[q.id],Pt=q.viewport||tt;gt.setSize(Pt.z*b.transmissionResolutionScale,Pt.w*b.transmissionResolutionScale);let xt=b.getRenderTarget(),Tt=b.getActiveCubeFace(),Bt=b.getActiveMipmapLevel();b.setRenderTarget(gt),b.getClearColor(J),at=b.getClearAlpha(),at<1&&b.setClearColor(16777215,.5),b.clear(),de&&Ct.render(Z);let qt=b.toneMapping;b.toneMapping=Xn;let pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),lt===!0&&j.setGlobalState(b.clippingPlanes,q),ca(E,Z,q),Yt.updateMultisampleRenderTarget(gt),Yt.updateRenderTargetMipmap(gt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let le=0,ke=k.length;le<ke;le++){let Re=k[le],{object:Te,geometry:an,material:It,group:xn}=Re;if(It.side===ze&&Te.layers.test(q.layers)){let ye=It.side;It.side=rn,It.needsUpdate=!0,xf(Te,Z,q,an,It,xn),It.side=ye,It.needsUpdate=!0,Nt=!0}}Nt===!0&&(Yt.updateMultisampleRenderTarget(gt),Yt.updateRenderTargetMipmap(gt))}b.setRenderTarget(xt,Tt,Bt),b.setClearColor(J,at),pe!==void 0&&(q.viewport=pe),b.toneMapping=qt}function ca(E,k,Z){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,gt=E.length;Y<gt;Y++){let Pt=E[Y],{object:xt,geometry:Tt,group:Bt}=Pt,qt=Pt.material;qt.allowOverride===!0&&q!==null&&(qt=q),xt.layers.test(Z.layers)&&xf(xt,k,Z,Tt,qt,Bt)}}function xf(E,k,Z,q,Y,gt){D!==null&&Y.isNodeMaterial&&D.setObject(E,Y),E.onBeforeRender(b,k,Z,q,Y,gt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(b,k,Z,q,E,gt),Y.transparent===!0&&Y.side===ze&&Y.forceSinglePass===!1?(Y.side=rn,Y.needsUpdate=!0,b.renderBufferDirect(Z,k,q,Y,E,gt),Y.side=ts,Y.needsUpdate=!0,b.renderBufferDirect(Z,k,q,Y,E,gt),Y.side=ze):b.renderBufferDirect(Z,k,q,Y,E,gt),E.onAfterRender(b,k,Z,q,Y,gt)}function _f(E){let k=0;for(let Z of E)Z.texture!==null&&k++;return k}function Br(E,k,Z){k.isScene!==!0&&(k=oe);let q=Ht.get(E),Y=A.state.lights,gt=A.state.shadowsArray,Pt=Y.state.version,xt=et.getParameters(E,Y.state,gt,k,Z,A.state.lightProbeGridArray),Tt=et.getProgramCacheKey(xt),Bt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=I.get(E.envMap||q.environment,qt),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",ne),Bt=new Map,q.programs=Bt,q.programVariants=new Map);let pe=Bt.get(Tt);if(pe!==void 0){if(q.currentProgram===pe&&q.lightsStateVersion===Pt)return yf(E,xt),pe}else xt.uniforms=et.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Z,xt),E.onBeforeCompile(xt,b),pe=et.acquireProgram(xt,Tt),Bt.set(Tt,pe),q.uniforms=xt.uniforms;let Nt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=j.uniform),yf(E,xt),q.needsLights=Vm(E),q.lightsStateVersion=Pt,q.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=_f(A.state.lightProbeGridArray),q.currentProgram=pe,q.uniformsList=null,pe}function zm(E,k,Z,q,Y){let gt=Ht.get(E),Pt=gt.currentProgram.id+","+q+","+Y,xt=gt.programVariants.get(Pt);return xt===void 0?(xt=Br(E,k,Z),gt.programVariants.set(Pt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=q,gt.toneMapping=Y),xt}function vf(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function yf(E,k){let Z=Ht.get(E);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Hm(E,k,Z,q,Y){k.isScene!==!0&&(k=oe),Yt.resetTextureUnits();let gt=k.fog,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,xt=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:me.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Bt=I.get(q.envMap||Pt,Tt),qt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pe=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!Z.morphAttributes.position,le=!!Z.morphAttributes.normal,ke=!!Z.morphAttributes.color,Re=Xn;q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Re=b.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=Te!==void 0?Te.length:0,It=Ht.get(q),xn=A.state.lights;if(lt===!0&&(At===!0||E!==W)){let Pe=E===W&&q.id===F;j.setState(q,E,Pe)}let ye=!1,fs=!1;q.version===It.__version?It.needsLights&&It.lightsStateVersion!==xn.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Bt||q.fog===!0&&It.fog!==gt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==pe||It.morphTargets!==Nt||It.morphNormals!==le||It.morphColors!==ke||It.morphTargetsCount!==an||It.numLightProbeGrids!==_f(A.state.lightProbeGridArray)?ye=!0:(It.outputColorSpace!==xt||It.toneMapping!==Re)&&(fs=!0):(ye=!0,It.__version=q.version);let ln=It.currentProgram;(ye===!0||fs===!0)&&(ln=fs===!0?zm(q,k,Y,xt,Re):Br(q,k,Y),D&&q.isNodeMaterial&&D.onUpdateProgram(q,ln,It));let ua=!1,Vi=!1,ds=!1,xe=ln.getUniforms(),en=It.uniforms;if(ht.useProgram(ln.program)&&(ua=!0,Vi=!0,ds=!0),q.id!==F&&(F=q.id,Vi=!0),ua||W!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",E.projectionMatrix),xe.setValue(z,"viewMatrix",E.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(z,$t.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Vi=!0,ds=!0)}if(It.needsLights&&(xn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",xn.state.sunShadowMap,Yt),xn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,Yt),xn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",xn.state.spotShadowMap,Yt),xn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",xn.state.pointShadowMap,Yt)),Y.isSkinnedMesh){xe.setOptional(z,Y,"bindMatrix"),xe.setOptional(z,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(z,"boneTexture",Pe.boneTexture,Yt))}Y.isBatchedMesh&&(xe.setOptional(z,Y,"batchingTexture"),xe.setValue(z,"batchingTexture",Y._matricesTexture,Yt),xe.setOptional(z,Y,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",Y._indirectTexture,Yt),xe.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",Y._colorsTexture,Yt));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&U.update(Y,Z,ln),(Vi||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,xe.setValue(z,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Z1()),Vi){if(xe.setValue(z,"toneMappingExposure",b.toneMappingExposure),It.needsLights&&Gm(en,ds),gt&&q.fog===!0&&ft.refreshFogUniforms(en,gt),ft.refreshMaterialUniforms(en,q,pt,Lt,A.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){let Pe=M,$e=0;for(let ui of A.state.lightProbeGridArray)ui.texture!==null&&(Pe.textures[$e]=ui.texture,Pe.min[$e]=ui.boundingBox.min,Pe.max[$e]=ui.boundingBox.max,Pe.resolution[$e]=ui.resolution,Pe.intensity[$e]=ui.intensity,$e++);for(let ui in Pe)Pe[ui].length=$e;en.probesSH.value=Pe.textures,en.probesMin.value=Pe.min,en.probesMax.value=Pe.max,en.probesResolution.value=Pe.resolution,en.probesIntensity.value=Pe.intensity}Mr.upload(z,vf(It),en,Yt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Mr.upload(z,vf(It),en,Yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xe.setValue(z,"center",Y.center),xe.setValue(z,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(z,"normalMatrix",Y.normalMatrix),xe.setValue(z,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let $e=0,ui=Pe.length;$e<ui;$e++){let Sf=Pe[$e];Mt.update(Sf,ln),Mt.bind(Sf,ln)}}return ln}function Gm(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Vm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,k,Z){let q=Ht.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ht.get(E.texture).__webglTexture=k,Ht.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Z=Ht.get(E);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Z=0){B=E,V=k,P=Z;let q=null,Y=!1,gt=!1;if(E){let xt=Ht.get(E);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(z.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(E.viewport),it.copy(E.scissor),bt=E.scissorTest,ht.viewport(tt),ht.scissor(it),ht.setScissorTest(bt),F=-1;return}else if(xt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(xt.__hasExternalTextures)Yt.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(xt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(gt=!0);let Bt=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?q=Bt[k][Z]:q=Bt[k],Y=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?q=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?q=Bt[Z]:q=Bt,tt.copy(E.viewport),it.copy(E.scissor),bt=E.scissorTest}else tt.copy(Ot).multiplyScalar(pt).round(),it.copy(Jt).multiplyScalar(pt).round(),bt=fe;if(Z!==0&&(q=L),ht.bindFramebuffer(z.FRAMEBUFFER,q)&&ht.drawBuffers(E,q),ht.viewport(tt),ht.scissor(it),ht.setScissorTest(bt),Y){let xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,Z)}else if(gt){let xt=k;for(let Tt=0;Tt<E.textures.length;Tt++){let Bt=Ht.get(E.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Bt.__webglTexture,Z,xt)}}else if(E!==null&&Z!==0){let xt=Ht.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,Z)}F=-1};function Mf(E){let k=Ht.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=we.textureFormatReadable(E.format),k.__typeReadable=we.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Z,q,Y,gt,Pt,xt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Bt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);try{let qt=E.textures[xt],pe=qt.format,Nt=qt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let le=Mf(qt);if(le.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&Z>=0&&Z<=E.height-Y&&z.readPixels(k,Z,q,Y,ut.convert(pe),ut.convert(Nt),gt)}finally{ht.bindFramebuffer(z.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,k,Z,q,Y,gt,Pt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(k>=0&&k<=E.width-q&&Z>=0&&Z<=E.height-Y){let Bt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);let qt=E.textures[xt],pe=qt.format,Nt=qt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+xt);let le=Mf(qt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.bufferData(z.PIXEL_PACK_BUFFER,gt.byteLength,z.STREAM_READ),z.readPixels(k,Z,q,Y,ut.convert(pe),ut.convert(Nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(z.READ_FRAMEBUFFER,Bt);let Re=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await qd(z,Re,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ke),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,gt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ke),z.deleteSync(Re),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(E.image.width*q),gt=Math.floor(E.image.height*q),Pt=k!==null?k.x:0,xt=k!==null?k.y:0;Yt.setTexture2D(E,0),ht.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Pt,xt,Y,gt),ht.unbindTexture()},this.copyTextureToTexture=function(E,k,Z=null,q=null,Y=0,gt=0){let Pt,xt,Tt,Bt,qt,pe,Nt,le,ke,Re=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Z!==null)Pt=Z.max.x-Z.min.x,xt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,qt=Z.min.y,pe=Z.isBox3?Z.min.z:0;else{let xe=Math.pow(2,-Y);Pt=Math.floor(E.width*xe),xt=Math.floor(E.height*xe),E.isDataArrayTexture?Tt=Re.depth:E.isData3DTexture?Tt=Math.floor(Re.depth*xe):Tt=1,Bt=0,qt=0,pe=0}q!==null?(Nt=q.x,le=q.y,ke=q.z):(Nt=0,le=0,ke=0);let Te=ut.convert(k.format),an=ut.convert(k.type),It;k.isData3DTexture?(Yt.setTexture3D(k,0),It=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Yt.setTexture2DArray(k,0),It=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(k,0),It=z.TEXTURE_2D),ht.activeTexture(z.TEXTURE0),ht.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ht.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ht.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let xn=ht.getParameter(z.UNPACK_ROW_LENGTH),ye=ht.getParameter(z.UNPACK_IMAGE_HEIGHT),fs=ht.getParameter(z.UNPACK_SKIP_PIXELS),ln=ht.getParameter(z.UNPACK_SKIP_ROWS),ua=ht.getParameter(z.UNPACK_SKIP_IMAGES);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Re.width),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Re.height),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),ht.pixelStorei(z.UNPACK_SKIP_ROWS,qt),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,pe);let Vi=E.isDataArrayTexture||E.isData3DTexture,ds=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let xe=Ht.get(E),en=Ht.get(k),$n=Ht.get(xe.__renderTarget),Pe=Ht.get(en.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,$n.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Tt;$e++)Vi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,Y,pe+$e),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.get(k).__webglTexture,gt,ke+$e)),z.blitFramebuffer(Bt,qt,Bt+Pt,qt+xt,Nt,le,Nt+Pt,le+xt,z.DEPTH_BUFFER_BIT,z.NEAREST);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ht.has(E)){let xe=Ht.get(E),en=Ht.get(k);ht.bindFramebuffer(z.READ_FRAMEBUFFER,N),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let $n=0;$n<Tt;$n++)Vi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,Y,pe+$n):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,Y),ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,gt,ke+$n):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,gt),Y!==0?z.blitFramebuffer(Bt,qt,Bt+Pt,qt+xt,Nt,le,Nt+Pt,le+xt,z.COLOR_BUFFER_BIT,z.NEAREST):ds?z.copyTexSubImage3D(It,gt,Nt,le,ke+$n,Bt,qt,Pt,xt):z.copyTexSubImage2D(It,gt,Nt,le,Bt,qt,Pt,xt);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ds?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(It,gt,Nt,le,ke,Pt,xt,Tt,Te,an,Re.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(It,gt,Nt,le,ke,Re.width,Re.height,Tt,Te,Re.data):z.texSubImage3D(It,gt,Nt,le,ke,Pt,xt,Tt,Te,an,Re):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,gt,Nt,le,Pt,xt,Te,an,Re.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,gt,Nt,le,Re.width,Re.height,Te,Re.data):z.texSubImage2D(z.TEXTURE_2D,gt,Nt,le,Pt,xt,Te,an,Re);ht.pixelStorei(z.UNPACK_ROW_LENGTH,xn),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,fs),ht.pixelStorei(z.UNPACK_SKIP_ROWS,ln),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,ua),gt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(It),ht.unbindTexture()},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){V=0,P=0,B=null,ht.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Tr=function(i,t){let s=i,r=qo[t],o=null,a=0,l=null,c=[],h={},u=function(p,y){a=s*4+17,o=(function(w){let b=new Array(w);for(let C=0;C<w;C+=1){b[C]=new Array(w);for(let D=0;D<w;D+=1)b[C][D]=null}return b})(a),f(0,0),f(a-7,0),f(0,a-7),v(),m(),x(p,y),s>=7&&g(p),l==null&&(l=M(s,r,c)),_(l,y)},f=function(p,y){for(let w=-1;w<=7;w+=1)if(!(p+w<=-1||a<=p+w))for(let b=-1;b<=7;b+=1)y+b<=-1||a<=y+b||(0<=w&&w<=6&&(b==0||b==6)||0<=b&&b<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=b&&b<=4?o[p+w][y+b]=!0:o[p+w][y+b]=!1)},d=function(){let p=0,y=0;for(let w=0;w<8;w+=1){u(!0,w);let b=ss.getLostPoint(h);(w==0||p>b)&&(p=b,y=w)}return y},m=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},v=function(){let p=ss.getPatternPosition(s);for(let y=0;y<p.length;y+=1)for(let w=0;w<p.length;w+=1){let b=p[y],C=p[w];if(o[b][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?o[b+D][C+L]=!0:o[b+D][C+L]=!1}},g=function(p){let y=ss.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let b=!p&&(y>>w&1)==1;o[Math.floor(w/3)][w%3+a-8-3]=b}for(let w=0;w<18;w+=1){let b=!p&&(y>>w&1)==1;o[w%3+a-8-3][Math.floor(w/3)]=b}},x=function(p,y){let w=r<<3|y,b=ss.getBCHTypeInfo(w);for(let C=0;C<15;C+=1){let D=!p&&(b>>C&1)==1;C<6?o[C][8]=D:C<8?o[C+1][8]=D:o[a-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!p&&(b>>C&1)==1;C<8?o[8][a-C-1]=D:C<9?o[8][15-C-1+1]=D:o[8][15-C-1]=D}o[a-8][8]=!p},_=function(p,y){let w=-1,b=a-1,C=7,D=0,L=ss.getMaskFunction(y);for(let N=a-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let H=0;H<2;H+=1)if(o[b][N-H]==null){let V=!1;D<p.length&&(V=(p[D]>>>C&1)==1),L(b,N-H)&&(V=!V),o[b][N-H]=V,C-=1,C==-1&&(D+=1,C=7)}if(b+=w,b<0||a<=b){b-=w,w=-w;break}}},S=function(p,y){let w=0,b=0,C=0,D=new Array(y.length),L=new Array(y.length);for(let P=0;P<y.length;P+=1){let B=y[P].dataCount,F=y[P].totalCount-B;b=Math.max(b,B),C=Math.max(C,F),D[P]=new Array(B);for(let bt=0;bt<D[P].length;bt+=1)D[P][bt]=255&p.getBuffer()[bt+w];w+=B;let W=ss.getErrorCorrectPolynomial(F),it=Yo(D[P],W.getLength()-1).mod(W);L[P]=new Array(W.getLength()-1);for(let bt=0;bt<L[P].length;bt+=1){let J=bt+it.getLength()-L[P].length;L[P][bt]=J>=0?it.getAt(J):0}}let N=0;for(let P=0;P<y.length;P+=1)N+=y[P].totalCount;let H=new Array(N),V=0;for(let P=0;P<b;P+=1)for(let B=0;B<y.length;B+=1)P<D[B].length&&(H[V]=D[B][P],V+=1);for(let P=0;P<C;P+=1)for(let B=0;B<y.length;B+=1)P<L[B].length&&(H[V]=L[B][P],V+=1);return H},M=function(p,y,w){let b=Fp.getRSBlocks(p,y),C=Op();for(let L=0;L<w.length;L+=1){let N=w[L];C.put(N.getMode(),4),C.put(N.getLength(),ss.getLengthInBits(N.getMode(),p)),N.write(C)}let D=0;for(let L=0;L<b.length;L+=1)D+=b[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return S(C,b)};h.addData=function(p,y){y=y||"Byte";let w=null;switch(y){case"Numeric":w=J1(p);break;case"Alphanumeric":w=$1(p);break;case"Byte":w=K1(p);break;case"Kanji":w=Q1(p);break;default:throw"mode:"+y}c.push(w),l=null},h.isDark=function(p,y){if(p<0||a<=p||y<0||a<=y)throw p+","+y;return o[p][y]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let y=Fp.getRSBlocks(p,r),w=Op();for(let C=0;C<c.length;C++){let D=c[C];w.put(D.getMode(),4),w.put(D.getLength(),ss.getLengthInBits(D.getMode(),p)),D.write(w)}let b=0;for(let C=0;C<y.length;C++)b+=y[C].dataCount;if(w.getLengthInBits()<=b*8)break}s=p}u(!1,d())},h.createTableTag=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+y+"px;",w+='">',w+="<tbody>";for(let b=0;b<h.getModuleCount();b+=1){w+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+p+"px;",w+=" height: "+p+"px;",w+=" background-color: ",w+=h.isDark(b,C)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},h.createSvgTag=function(p,y,w,b){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,y=C.margin,w=C.alt,b=C.title),p=p||2,y=typeof y>"u"?p*4:y,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let D=h.getModuleCount()*p+y*2,L,N,H,V,P="",B;for(B="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',P+=' viewBox="0 0 '+D+" "+D+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=b.text||w.text?' role="img" aria-labelledby="'+R([b.id,w.id].join(" ").trim())+'"':"",P+=">",P+=b.text?'<title id="'+R(b.id)+'">'+R(b.text)+"</title>":"",P+=w.text?'<description id="'+R(w.id)+'">'+R(w.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',H=0;H<h.getModuleCount();H+=1)for(V=H*p+y,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(N=L*p+y,P+="M"+N+","+V+B);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},h.createDataURL=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let w=h.getModuleCount()*p+y*2,b=y,C=w-y;return ny(w,w,function(D,L){if(b<=D&&D<C&&b<=L&&L<C){let N=Math.floor((D-b)/p),H=Math.floor((L-b)/p);return h.isDark(H,N)?0:1}else return 1})},h.createImgTag=function(p,y,w){p=p||2,y=typeof y>"u"?p*4:y;let b=h.getModuleCount()*p+y*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,y),C+='"',C+=' width="',C+=b,C+='"',C+=' height="',C+=b,C+='"',w&&(C+=' alt="',C+=R(w),C+='"'),C+="/>",C};let R=function(p){let y="";for(let w=0;w<p.length;w+=1){let b=p.charAt(w);switch(b){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=b;break}}return y},A=function(p){p=typeof p>"u"?2:p;let w=h.getModuleCount()*1+p*2,b=p,C=w-p,D,L,N,H,V,P={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},B={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},F="";for(D=0;D<w;D+=2){for(N=Math.floor((D-b)/1),H=Math.floor((D+1-b)/1),L=0;L<w;L+=1)V="\u2588",b<=L&&L<C&&b<=D&&D<C&&h.isDark(N,Math.floor((L-b)/1))&&(V=" "),b<=L&&L<C&&b<=D+1&&D+1<C&&h.isDark(H,Math.floor((L-b)/1))?V+=" ":V+="\u2588",F+=p<1&&D+1>=C?B[V]:P[V];F+=`
`}return w%2&&p>0?F.substring(0,F.length-w-1)+Array(w+1).join("\u2580"):F.substring(0,F.length-1)};return h.createASCII=function(p,y){if(p=p||1,p<2)return A(y);p-=1,y=typeof y>"u"?p*2:y;let w=h.getModuleCount()*p+y*2,b=y,C=w-y,D,L,N,H,V=Array(p+1).join("\u2588\u2588"),P=Array(p+1).join("  "),B="",F="";for(D=0;D<w;D+=1){for(N=Math.floor((D-b)/p),F="",L=0;L<w;L+=1)H=1,b<=L&&L<C&&b<=D&&D<C&&h.isDark(N,Math.floor((L-b)/p))&&(H=0),F+=H?V:P;for(N=0;N<p;N+=1)B+=F+`
`}return B.substring(0,B.length-1)},h.renderTo2dContext=function(p,y){y=y||2;let w=h.getModuleCount();for(let b=0;b<w;b++)for(let C=0;C<w;C++)p.fillStyle=h.isDark(b,C)?"black":"white",p.fillRect(C*y,b*y,y,y)},h};Tr.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Tr.createStringToBytes=function(i,t){let e=(function(){let s=ty(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var dn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},qo={L:1,M:0,Q:3,H:2},is={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},ss=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case is.PATTERN000:return function(a,l){return(a+l)%2==0};case is.PATTERN001:return function(a,l){return a%2==0};case is.PATTERN010:return function(a,l){return l%3==0};case is.PATTERN011:return function(a,l){return(a+l)%3==0};case is.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case is.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case is.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case is.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Yo([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Yo([1,rs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case dn.MODE_NUMBER:return 10;case dn.MODE_ALPHA_NUM:return 9;case dn.MODE_8BIT_BYTE:return 8;case dn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case dn.MODE_NUMBER:return 12;case dn.MODE_ALPHA_NUM:return 11;case dn.MODE_8BIT_BYTE:return 16;case dn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case dn.MODE_NUMBER:return 14;case dn.MODE_ALPHA_NUM:return 13;case dn.MODE_8BIT_BYTE:return 16;case dn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,m=o.isDark(u,f);for(let v=-1;v<=1;v+=1)if(!(u+v<0||a<=u+v))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||v==0&&g==0||m==o.isDark(u+v,f+g)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),rs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Yo=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=rs.gexp(rs.glog(n.getAt(o))+rs.glog(s.getAt(a)));return Yo(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=rs.glog(n.getAt(0))-rs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=rs.gexp(rs.glog(s.getAt(a))+r);return Yo(o,0).mod(s)},n},Fp=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case qo.L:return i[(s-1)*4+0];case qo.M:return i[(s-1)*4+1];case qo.Q:return i[(s-1)*4+2];case qo.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),Op=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},J1=function(i){let t=dn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},$1=function(i){let t=dn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},K1=function(i){let t=dn.MODE_8BIT_BYTE,e=i,n=Tr.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},Q1=function(i){let t=dn.MODE_KANJI,e=i,n=Tr.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Bp=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},j1=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},ty=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},ey=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(m,v){if(m>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(m<<u|f)),v-=8-u,m>>>=8-u,f=0,u=0;f=m<<u|f,u=u+v},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let _=0;_<h;_+=1)d.add(String.fromCharCode(_));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let m=Bp(),v=o(m);v.write(h,f);let g=0,x=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let _=String.fromCharCode(s[g]);g+=1,d.contains(x+_)?x=x+_:(v.write(d.indexOf(x),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(x+_)),x=_)}return v.write(d.indexOf(x),f),v.write(u,f),v.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return r},ny=function(i,t,e){let n=ey(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=Bp();n.write(s);let r=j1(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},kp=Tr,tw=Tr.stringToBytes;var Er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iy=new bs(-1,1,1,-1,0,1),Th=class extends Me{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},sy=new Th,Ar=class{constructor(t){this._mesh=new ue(sy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,iy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Rr=class extends ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ar(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zo=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bc=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var wc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rr(Er),this.copyPass.material.blending=Oi,this.timer=new No}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zo!==void 0&&(o instanceof Zo?n=!0:o instanceof bc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Cr=class i extends ri{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(r,o,{type:Ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ve(r,o,{type:Ke,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ve(r,o,{type:Ke,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=zp;this.highPassUniforms=Hi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(Er.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:Er.vertexShader,fragmentShader:Er.fragmentShader,premultipliedAlpha:!0,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new Ji,this._fsQuad=new Ar(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new De({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Cr.BlurDirectionX=new nt(1,0);Cr.BlurDirectionY=new nt(0,1);var Ne={uBend:{value:new nt(0,-2e-4)},uCamZ:{value:0},uTime:{value:0},uN:{value:null},uSunV:{value:new O(0,0,-1)},uSunC:{value:new Rt},uSkyT:{value:new Rt},uSkyH:{value:new Rt}},Se=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e)=>Math.max(t,Math.min(e,i)),Xt=(i,t,e)=>(e=Ze((e-i)/(t-i),0,1),e*e*(3-2*e)),on=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},En=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=Xt(0,1,i-e),r=Xt(0,1,t-n);return Se(Se(on(e,n),on(e+1,n),s),Se(on(e,n+1),on(e+1,n+1),s),r)},Fn=(i,t)=>En(i,t)*.55+En(i*2.1+7,t*2.1)*.28+En(i*4.3,t*4.3+3)*.17,he=i=>new Rt(i);{let t=new Uint8Array(1048576),e=[],n=28,s=(a,l)=>{let c=Array.from({length:a*a},(h,u)=>on(u*1.37+l,l*3.1));return(h,u)=>{let f=Math.floor(h),d=Math.floor(u),m=Xt(0,1,h-f),v=Xt(0,1,u-d),g=(x,_)=>c[(_%a+a)%a*a+(x%a+a)%a];return Se(Se(g(f,d),g(f+1,d),m),Se(g(f,d+1),g(f+1,d+1),m),v)}},r=[4,8,16,32,64,128,256].map((a,l)=>[a,s(a,l+1)]);for(let a=0;a<n*n;a++)e.push([on(a,1),on(a,2),on(a,3)]);for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=l/512,h=a/512,u=0,f=.5;for(let R=0;R<6;R++)u+=r[R][1](c*r[R][0],h*r[R][0])*f,f*=.52;let d=9,m=9,v=0,g=c*n,x=h*n,_=Math.floor(g),S=Math.floor(x);for(let R=-1;R<=1;R++)for(let A=-1;A<=1;A++){let p=e[(S+R+n)%n*n+(_+A+n)%n],y=Math.hypot(_+A+.15+p[0]*.7-g,S+R+.15+p[1]*.7-x);y<d?(m=d,d=y,v=p[2]):y<m&&(m=y)}let M=(a*512+l)*4;t[M]=Ze(u*1.02,0,1)*255,t[M+1]=Math.pow(Ze((m-d)*1.5,0,1),.6)*255,t[M+2]=(r[5][1](c*128,h*128)*.5+r[6][1](c*256,h*256)*.5)*255,t[M+3]=v*255}let o=new Di(t,512,512);o.wrapS=o.wrapT=ir,o.magFilter=nn,o.minFilter=vi,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,Ne.uN.value=o}var Hp=`
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
  #endif
  vec4 bwp = modelMatrix * mvPosition; float bd = max(0.0, uCamZ - bwp.z); bwp.xy += uBend * bd * bd;`,Gp=`
  #ifdef USE_FOG
    float ff = smoothstep(fogNear, fogFar, vFogDepth); ff = 1. - (1. - ff) * exp(-vFogDepth * .0010);
    float sg = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 5.);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uSunC * sg * .32, ff);
  #endif`,ry={SKIN:`vec4 a = tri(vP * uSc), b = tri(vP * uSc * 3.1), c = tri(vP * uSc * .16); float cr = smoothstep(.0, .55, a.g);
    diffuseColor.rgb *= mix(.5, 1.12, cr) * (.82 + a.a * .3) * (.72 + c.r * .62); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .98, .8), b.r * .5);
    H = a.g * .75 + b.g * .22 + c.r * .9; bumpK = .036 / uSc; rgh = mix(.86, .52, cr) + (b.b - .5) * .2;`,HORN:"vec4 a = tri(vP * vec3(1.2, .35, 1.2)), b = tri(vP * 2.7); diffuseColor.rgb *= .62 + a.r * .75; H = a.r * .6 + b.b * .2; bumpK = .03; rgh = .5;",ROCK:`vec4 a = tri(vP * .055), b = tri(vP * .23), c = tri(vP * .9); float r = a.r * .5 + b.r * .35 + c.r * .15;
    diffuseColor.rgb *= .42 + r * 1.1 + (b.g - .5) * .12; H = a.r * 2.4 + b.r * .9 + b.g * .35 + c.r * .2; bumpK = .5; rgh = .92;
    diffuseColor.rgb = mix(diffuseColor.rgb, uMoss * (.5 + c.r), smoothstep(.55, .85, vNo.y + (b.r - .5) * .7) * uMossK);`,BARK:"vec4 a = tri(vP * vec3(.55, .1, .55)), b = tri(vP * vec3(1.6, .4, 1.6)); diffuseColor.rgb *= .38 + a.r * .85 + b.g * .25; H = a.r * 1.1 + b.g * .4; bumpK = .13; rgh = .95;",CLOTH:"vec4 a = tri(vP * 5.), b = tri(vP * 1.1); diffuseColor.rgb *= .74 + a.b * .3 + b.r * .22; H = a.b * .16 + b.r * .8; bumpK = .045; rgh = .82;",EGG:"vec4 a = tri(vP * .55 + vSd), b = tri(vP * 1.7); float sp = smoothstep(.6, .68, a.r + (b.r - .5) * .35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .96, .86), sp * .8); diffuseColor.rgb *= .92 + b.b * .14; H = b.b * .12 - sp * .1; bumpK = .03; rgh = .28 + sp * .2;",CARD:"rgh = .78;",GROUND:`vec4 a = tri(vP * .045), b = tri(vP * .21), c = tri(vP * .8); float ax = abs(vP.x);
    float path = vMix.x * (1. - smoothstep(-.9, 1.1, ax - 9.6 + (a.r - .5) * 5. + (b.r - .5) * 3.));
    float rk = clamp(vMix.y + (b.r - .5) * .7, 0., 1.); rk = smoothstep(.3, .62, rk);
    vec3 gr = diffuseColor.rgb * (.5 + a.r * .55 + b.r * .5) * (.8 + c.b * .4);
    float yy = vP.y * .42 + (a.r - .5) * 2.6 + (b.r - .5) * .5; float st = fract(yy); float bi = floor(yy);
    vec3 rc = vRock * (.5 + a.r * .5 + b.r * .42 + c.r * .16);
    vec3 sc = mix(vRock * vec3(1.12, 1.02, .86), vRock * vec3(.78, .6, .52), fract(sin(bi * 7.3) * 91.7)); rc = mix(rc, sc * (.55 + b.r * .7) * (.72 + .28 * smoothstep(.0, .16, st)), vMix.z);
    vec3 pc = vPath * (.62 + b.r * .42 + c.r * .28) * (.86 + smoothstep(0., .4, c.g) * .16);
    float tr = smoothstep(.55, .95, sin(ax * 2.4 + a.r * 3.) * .5 + .5) * .13; pc *= 1. - tr;
    diffuseColor.rgb = mix(mix(gr, rc, rk), pc, path);
    H = mix(b.r * .5 + c.r * .2, a.r * 2.2 + b.r * 1.1 + c.r * .3 + smoothstep(.0, .2, st) * .5 * vMix.z, rk); H = mix(H, b.r * .3 + smoothstep(0., .5, c.g) * .1 + c.r * .14, path); bumpK = .38;
    rgh = mix(.95, .88, rk); rgh = mix(rgh, .45, path * vWet); diffuseColor.rgb *= 1. - .35 * path * vWet;`},oy={SKIN:"vec4 a = tri(p * uSc), b = tri(p * uSc * 3.1); return (a.g * .8 + b.g * .25) * .022 / uSc;",HORN:"return tri(p * vec3(1.2, .35, 1.2)).r * .03;",ROCK:"return tri(p * .055).r * 1.5 + tri(p * .23).r * .5 + tri(p * .9).r * .1;",BARK:"return tri(p * vec3(.55, .1, .55)).r * .2 + tri(p * vec3(1.6, .4, 1.6)).g * .04;",CLOTH:"return tri(p * 5.).b * .0035 + tri(p * 1.1).r * .02;",EGG:"return tri(p * 1.7).b * .006;",CARD:"return 0.;",GROUND:"vec2 q = p.xz * .8; vec4 e = textureGrad(uN, q, dFdx(q), dFdy(q)); float a = e.r, g = e.g; vec4 b = tri(p * .21); float k = smoothstep(.3, .62, vMix.y); return mix(b.r * .15 + a * .02, (k > 0. ? tri(p * .045).r * 1.9 : 0.) + b.r * .55, k) + (1. - k) * smoothstep(0., .5, g) * .01;"};function Ae(i,t={}){let{scale:e=1,sway:n=0,moss:s=0,mossC:r="#5c7a35",bend:o=!0,skyFog:a=!0,...l}=t,c=new Ss({vertexColors:!0,metalness:0,roughness:.8,...l});return c.onBeforeCompile=h=>{Object.assign(h.uniforms,Ne,{uSc:{value:e},uMoss:{value:he(r)},uMossK:{value:s}});let u=i==="GROUND";h.vertexShader=`varying vec3 vP, vNo; varying float vSd; uniform vec2 uBend; uniform float uCamZ, uTime;
      ${u?"attribute vec3 aMix, aRock, aPath; attribute float aWet; varying vec3 vMix, vRock, vPath; varying float vWet;":""}
      `+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vP = position; vNo = normal; vSd = 0.;
        ${u?"vMix = aMix; vRock = aRock; vPath = aPath; vWet = aWet;":""}
        ${i==="EGG"?"vSd = modelMatrix[3].z * .137;":""}
        ${n?`{ float ph = 0.; 
          #ifdef USE_INSTANCING
            ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;
          #endif
          float k = ${n.toFixed(3)} * max(0., position.y); transformed.x += (sin(uTime * 1.6 + ph) + .5 * sin(uTime * 3.7 + ph * 2.3 + position.x)) * k; transformed.z += cos(uTime * 1.3 + ph) * k * .6; }`:""}`).replace("#include <project_vertex>",o?`vec4 mvPosition = vec4(transformed, 1.0); ${Hp} mvPosition = viewMatrix * bwp; gl_Position = projectionMatrix * mvPosition;`:"#include <project_vertex>"),h.fragmentShader=`#define BFAR ${i==="ROCK"||i==="GROUND"?"110.":"60."}
      varying vec3 vP, vNo; varying float vSd; uniform sampler2D uN; uniform float uSc, uMossK, uTime; uniform vec3 uMoss, uSunV, uSunC;
      ${u?"varying vec3 vMix, vRock, vPath; varying float vWet;":""}
      vec3 tw;
      vec4 tri(vec3 p) { vec3 dx = dFdx(p), dy = dFdy(p); vec4 r = vec4(0.);
        if (tw.x > 0.) r += textureGrad(uN, p.zy, dx.zy, dy.zy) * tw.x; if (tw.y > 0.) r += textureGrad(uN, p.xz, dx.xz, dy.xz) * tw.y; if (tw.z > 0.) r += textureGrad(uN, p.xy, dx.xy, dy.xy) * tw.z; return r; }
      float hgt(vec3 p) { ${oy[i]} }
      `+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float H = 0., bumpK = 0., rgh = roughness; { tw = pow(abs(normalize(vNo)), vec3(4.)); tw /= tw.x + tw.y + tw.z; tw = max(tw - .07, 0.); tw /= tw.x + tw.y + tw.z; } { ${ry[i]} }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(rgh, .04, 1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${i==="CARD"?"":`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 px = dFdx(vP), py = dFdy(vP); float bf = 1. - smoothstep(BFAR * .6, BFAR, vViewPosition.z), hx = 0., hy = 0.; if (bf > 0.) { float h0 = hgt(vP); hx = (hgt(vP + px) - h0) * bf; hy = (hgt(vP + py) - h0) * bf; }
          vec3 gd = sign(dt) * (hx * r1 + hy * r2); normal = normalize(abs(dt) * normal - gd); }`}`).replace("#include <fog_fragment>",Gp),i==="CARD"&&(h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <opaque_fragment>",`{ float bk = pow(max(0., dot(normalize(-vViewPosition), uSunV)), 3.); outgoingLight += diffuseColor.rgb * uSunC * bk * .28; }
#include <opaque_fragment>`))},c.customProgramCacheKey=()=>["v3",i,n,o].join(),c}function Pr(i){return new De({fog:!0,side:ze,...i,uniforms:{...Hi.clone(yt.fog),...Ne,...i.uniforms||{}},vertexShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform vec2 uBend; uniform float uCamZ, uTime; void main(){ vUv = uv; vNo = normal; vec4 mvPosition = vec4(position, 1.); ${Hp} vP = (modelMatrix * vec4(position, 1.)).xyz; mvPosition = viewMatrix * bwp; vViewPosition = -mvPosition.xyz; vFogDepth = -mvPosition.z; gl_Position = projectionMatrix * mvPosition; }`,fragmentShader:`varying vec3 vP, vNo, vViewPosition; varying vec2 vUv; varying float vFogDepth; uniform sampler2D uN; uniform float uTime, fogNear, fogFar; uniform vec3 fogColor, uSunV, uSunC, uSkyT, uSkyH; ${i.fragmentShader.replace("//FOG",Gp.replace("#ifdef USE_FOG","").replace("#endif",""))}`})}function Cs(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d",{willReadFrequently:!0});e(r,i,t);let o=r.getImageData(0,0,i,t),a=o.data,l=he(n).convertLinearToSRGB();for(let u=0;u<a.length;u+=4)a[u+3]<12&&(a[u]=l.r*255,a[u+1]=l.g*255,a[u+2]=l.b*255,a[u+3]=0);let c=new Uint8Array(a.length);for(let u=0;u<t;u++)c.set(a.subarray(u*i*4,(u+1)*i*4),(t-1-u)*i*4);let h=new Di(c,i,t);return h.colorSpace=vn,h.magFilter=nn,h.minFilter=vi,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0,h}var os=(i,t,e)=>`hsl(${i} ${t}% ${e}%)`,Ee=(i,t)=>i+Math.random()*(t-i);function Tc(i,t,e,n,s,r,o,a,l){i.save(),i.translate(t,e),i.rotate(r);let c=i.createLinearGradient(0,-s,0,s);c.addColorStop(0,os(o,a,l*1.18)),c.addColorStop(.49,os(o,a,l)),c.addColorStop(.51,os(o,a,l*.72)),c.addColorStop(1,os(o,a,l*.86)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.35,-s*1.3,n,0),i.quadraticCurveTo(n*.35,s*1.3,0,0),i.fill(),i.strokeStyle=os(o,a*.7,l*1.35),i.lineWidth=Math.max(.6,s*.08),i.beginPath(),i.moveTo(0,0),i.lineTo(n*.92,0),i.stroke(),i.restore()}var On={leaves:Cs(512,512,(i,t)=>{for(let e=0;e<230;e++){let n=Ee(0,6.28),s=Math.sqrt(Math.random())*t*.4,r=e/230;Tc(i,t/2+Math.cos(n)*s,t/2+Math.sin(n)*s,Ee(34,62),Ee(9,15),n+Ee(-1,1),Ee(84,112),Ee(45,62),15+r*20+Ee(-3,4))}},"#3c5f22"),frond:Cs(256,1024,(i,t,e)=>{i.strokeStyle="#8d8a45",i.lineWidth=7,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,20),i.stroke();for(let n=e-90,s=0;n>12;n-=10.5,s++){let r=1-n/e,o=t*.52*Math.sin(Math.PI*Math.min(1,r*.86+.12));for(let a of[-1,1])Tc(i,t/2,n,o,7.5,a>0?-.72+Ee(-.07,.07):Math.PI+.72+Ee(-.07,.07),Ee(82,104),Ee(44,58),Ee(23,34))}},"#4a6b26"),fern:Cs(256,512,(i,t,e)=>{i.strokeStyle="#7c9440",i.lineWidth=4,i.beginPath(),i.moveTo(t/2,e),i.lineTo(t/2,8),i.stroke();for(let n=e-34;n>8;n-=13){let s=1-n/e,r=t*.47*Math.pow(1-s,.7)*Math.min(1,s*7);for(let o of[-1,1])for(let a=0;a<7;a++){let l=a/7,c=o>0?-.35:Math.PI+.35;Tc(i,t/2+Math.cos(c)*r*l,n+Math.sin(c)*r*l,r*.26*(1-l*.5)+4,3.6,c+(a%2?.8:-.8),Ee(86,108),Ee(48,62),Ee(26,37))}}},"#55792c"),grass:Cs(512,256,(i,t,e)=>{for(let n=0;n<120;n++){let s=n/120,r=Ee(t*.06,t*.94),o=Ee(.45,.97)*e*(.75+.25*Math.sin(r/t*3.14)),a=Ee(-34,34),l=i.createLinearGradient(0,e,0,e-o),c=Ee(72,100);l.addColorStop(0,os(c,45,11+s*6)),l.addColorStop(1,os(c-10,52,28+s*17)),i.fillStyle=l,i.beginPath(),i.moveTo(r-4,e),i.quadraticCurveTo(r-2+a*.2,e-o*.6,r+a,e-o),i.quadraticCurveTo(r+4+a*.25,e-o*.55,r+4.5,e),i.fill()}},"#4c6a24"),flowers:Cs(512,512,(i,t,e)=>{let n=[["#fff","#f7d23e"],["#ff86ab","#ffe39a"],["#c79bff","#ffe27a"],["#ffd54a","#e8902a"]];for(let s=0;s<26;s++){let r=Ee(t*.1,t*.9),o=Ee(.4,.92)*e,a=Ee(-24,24),l=r+a,c=e-o;i.strokeStyle=os(95,45,Ee(22,34)),i.lineWidth=3.5,i.beginPath(),i.moveTo(r,e),i.quadraticCurveTo(r,e-o*.5,l,c),i.stroke(),Tc(i,r,e-o*.35,40,7,-.7,95,50,28);let[h,u]=n[s%4],f=Ee(15,24),d=7;for(let m=0;m<d;m++){i.save(),i.translate(l,c),i.rotate(m/d*6.28),i.scale(1,.5);let v=i.createRadialGradient(f*.7,0,1,f*.7,0,f*.75);v.addColorStop(0,"#fff"),v.addColorStop(.35,h),v.addColorStop(1,h),i.fillStyle=v,i.beginPath(),i.arc(f*.7,0,f*.62,0,7),i.fill(),i.restore()}i.fillStyle=u,i.beginPath(),i.arc(l,c,f*.34,0,7),i.fill()}},"#5b7a34"),soft:Cs(128,128,(i,t)=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#fff"),e.addColorStop(.35,"#ffffffb0"),e.addColorStop(1,"#fff0"),i.fillStyle=e,i.fillRect(0,0,t,t)},"#ffffff"),smoke:Cs(256,256,(i,t)=>{for(let e=0;e<90;e++){let n=Ee(0,6.28),s=Math.sqrt(Math.random())*74,r=Ee(18,44)*(1-s/130),o=128+Math.cos(n)*s,a=128+Math.sin(n)*s,l=62+(128-a)*.26+Ee(-7,7),c=i.createRadialGradient(o,a,0,o,a,r);c.addColorStop(0,`hsl(0 0% ${l}% / .42)`),c.addColorStop(1,`hsl(0 0% ${l}% / 0)`),i.fillStyle=c,i.fillRect(0,0,t,t)}},"#c0c0c0")};function Ps(i){let t=[],e=[],n=[],s=[],r=[],o=new O,a=new wn,l=new Mn;for(let h of i){let u=h.seg||1,f=t.length/3,d=h.c??1;l.setFromEuler(a.set(...h.r,"YXZ"));for(let m=0;m<=u;m++)for(let v of[-1,0,1]){let g=m/u;o.set(v*h.w/2,h.mid?(g-.5)*h.h:g*h.h*(1-(h.droop||0)*g*.35),(h.droop?-g*g*h.h*h.droop:0)-Math.abs(v)*(h.fold||0)*h.w).applyQuaternion(l),t.push(o.x+h.p[0],o.y+h.p[1],o.z+h.p[2]);let x=h.n?o.set(...h.n):o.set(0,.5,1).applyQuaternion(l);x.normalize(),h.up&&x.lerp(new O(0,1,0),h.up).normalize(),e.push(x.x,x.y,x.z),n.push((v+1)/2,g);let _=d*(h.shade?Se(h.shade,1,g):1);s.push(_,_,_)}for(let m=0;m<u;m++)for(let v of[0,1]){let g=f+m*3+v;r.push(g,g+1,g+3,g+1,g+4,g+3)}}let c=new Me;return c.setAttribute("position",new kt(t,3)),c.setAttribute("normal",new kt(e,3)),c.setAttribute("uv",new kt(n,2)),c.setAttribute("color",new kt(s,3)),c.setIndex(r),c}function pn(i,t,e){let n=i.attributes.position.count,s=new Float32Array(n*3),r=he(t),o=i.attributes.position,a=i.attributes.normal;for(let l=0;l<n;l++){let c=e?e(o.getX(l),o.getY(l),o.getZ(l),a.getY(l)):1;s[l*3]=r.r*c,s[l*3+1]=r.g*c,s[l*3+2]=r.b*c}i.setAttribute("color",new Ge(s,3));for(let l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}function Bn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=Vp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Vp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ay=new Float64Array(1),ww=new Int32Array(ay.buffer);var Ec=(i,t,e)=>new O(i,t,e);function ly(i){let t=i.map(s=>{let[r,o,a]=s.a,[l,c,h]=s.b,u=(l-r)/s.w,f=c-o,d=h-a;return{...s,ax:r,ay:o,az:a,dx:u,dy:f,dz:d,l:u*u+f*f+d*d||1e-9,m:Math.min(1,s.w)}}),e=(s,r,o,a)=>{let l=(r-s.ax)/s.w,c=o-s.ay,h=a-s.az,u=Ze((l*s.dx+c*s.dy+h*s.dz)/s.l,0,1),f=l-s.dx*u,d=c-s.dy*u,m=h-s.dz*u;return(Math.sqrt(f*f+d*d+m*m)-(s.ra+(s.rb-s.ra)*u))*s.m};return{f:(s,r,o)=>{let a=1e9;for(let l of t){let c=e(l,s,r,o);if(l.cut){let h=l.k,u=Ze(.5-.5*(a+c)/h,0,1);a=a*(1-u)+-c*u+h*u*(1-u)}else{let h=l.k,u=Ze(.5+.5*(a-c)/h,0,1);a=a===1e9?c:a*(1-u)+c*u-h*u*(1-u)}}return a},P:t,one:e}}function bi(i,t,e,n){let{f:s,P:r,one:o}=ly(i),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let P of i)if(!P.cut)for(let[B,F]of[[P.a,P.ra],[P.b,P.rb]])for(let W=0;W<3;W++){let tt=F*(W?1:Math.max(1,P.w))+t*3;a[W]=Math.min(a[W],B[W]-tt),l[W]=Math.max(l[W],B[W]+tt)}let c=4,h=a.map((P,B)=>Math.ceil((l[B]-P)/t/c)*c+1),[u,f,d]=h,m=new Float32Array(u*f*d).fill(1),v=(P,B,F)=>(F*f+B)*u+P,g=c/2*t,x=g*1.75+t*1.8;for(let P=0;P<d-1;P+=c)for(let B=0;B<f-1;B+=c)for(let F=0;F<u-1;F+=c){let W=s(a[0]+F*t+g,a[1]+B*t+g,a[2]+P*t+g);if(Math.abs(W)>x*1.35){if(W<0)for(let tt=0;tt<=c;tt++)for(let it=0;it<=c;it++)for(let bt=0;bt<=c;bt++)m[v(F+bt,B+it,P+tt)]=-1;continue}for(let tt=0;tt<=c;tt++)for(let it=0;it<=c;it++)for(let bt=0;bt<=c;bt++)m[v(F+bt,B+it,P+tt)]=s(a[0]+(F+bt)*t,a[1]+(B+it)*t,a[2]+(P+tt)*t)}let _=new Int32Array(u*f*d).fill(-1),S=[],M=[],R=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],A=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],p=new Float32Array(8);for(let P=0;P<d-1;P++)for(let B=0;B<f-1;B++)for(let F=0;F<u-1;F++){let W=0;for(let at=0;at<8;at++)p[at]=m[v(F+R[at][0],B+R[at][1],P+R[at][2])],p[at]<0&&(W|=1<<at);if(W===0||W===255)continue;let tt=0,it=0,bt=0,J=0;for(let[at,wt]of A)if(p[at]<0!=p[wt]<0){let Lt=p[at]/(p[at]-p[wt]);tt+=Se(R[at][0],R[wt][0],Lt),it+=Se(R[at][1],R[wt][1],Lt),bt+=Se(R[at][2],R[wt][2],Lt),J++}_[v(F,B,P)]=S.length/3,S.push(a[0]+(F+tt/J)*t,a[1]+(B+it/J)*t,a[2]+(P+bt/J)*t)}let y=(P,B,F,W,tt)=>{P<0||B<0||F<0||W<0||(tt?M.push(P,B,F,P,F,W):M.push(P,F,B,P,W,F))};for(let P=1;P<d-1;P++)for(let B=1;B<f-1;B++)for(let F=1;F<u-1;F++){let W=m[v(F,B,P)]<0;W!==m[v(F+1,B,P)]<0&&y(_[v(F,B-1,P-1)],_[v(F,B,P-1)],_[v(F,B,P)],_[v(F,B-1,P)],W),W!==m[v(F,B+1,P)]<0&&y(_[v(F-1,B,P-1)],_[v(F-1,B,P)],_[v(F,B,P)],_[v(F,B,P-1)],W),W!==m[v(F,B,P+1)]<0&&y(_[v(F-1,B-1,P)],_[v(F,B-1,P)],_[v(F,B,P)],_[v(F-1,B,P)],W)}let w=S.length/3,b=new Float32Array(w*3),C=new Float32Array(w*3),D=t*.7,L=[],N=[],H=n&&n.map(P=>P[0]);for(let P=0;P<w;P++){let B=S[P*3],F=S[P*3+1],W=S[P*3+2],tt,it,bt,J;for(let Dt=0;Dt<2;Dt++)if(tt=s(B+D,F,W)-s(B-D,F,W),it=s(B,F+D,W)-s(B,F-D,W),bt=s(B,F,W+D)-s(B,F,W-D),J=Math.hypot(tt,it,bt)||1,tt/=J,it/=J,bt/=J,Dt===0){let ge=Ze(s(B,F,W),-t,t)*.8;B-=tt*ge,F-=it*ge,W-=bt*ge}S[P*3]=B,S[P*3+1]=F,S[P*3+2]=W,b[P*3]=tt,b[P*3+1]=it,b[P*3+2]=bt;let at=t*7,wt=Ze(s(B+tt*at,F+it*at,W+bt*at)/at,0,1),Lt=e(B,F,W,tt,it,bt),pt=.34+.66*wt;if(C[P*3]=Lt.r*pt,C[P*3+1]=Lt.g*pt,C[P*3+2]=Lt.b*pt,n){let Dt={},ge=1e9,Ot=r.map($=>$.cut?1e9:o($,B,F,W));for(let $ of Ot)ge=Math.min(ge,$);r.forEach(($,ct)=>{let lt=Math.exp(-(Ot[ct]-ge)/($.k*.62));lt>.02&&(Dt[$.bone]=(Dt[$.bone]||0)+lt)});let Jt=Object.entries(Dt).sort(($,ct)=>ct[1]-$[1]).slice(0,4),fe=Jt.reduce(($,ct)=>$+ct[1],0);for(let $=0;$<4;$++)L.push(Jt[$]?H.indexOf(Jt[$][0]):0),N.push(Jt[$]?Jt[$][1]/fe:0)}}let V=new Me;return V.setAttribute("position",new kt(S,3)),V.setAttribute("normal",new Ge(b,3)),V.setAttribute("color",new Ge(C,3)),V.setIndex(M),n&&(V.setAttribute("skinIndex",new Zi(L,4)),V.setAttribute("skinWeight",new kt(N,4))),V}var Et=(i,t,e=.2)=>i.slice(1).map((n,s)=>{let r=i[s];return{a:r.slice(0,3),b:n.slice(0,3),ra:r[3],rb:n[3],w:((r[4]??1)+(n[4]??1))/2,k:e,bone:Array.isArray(t)?t[Math.min(s,t.length-1)]:t}}),Je=(i,t,e,n,s,r=.12,o=1)=>({a:[i,t,e],b:[i,t,e+.001],ra:n,rb:n,w:o,k:r,bone:s}),An=i=>[1,-1].flatMap(i),Wp=Ae("SKIN",{scale:.72}),Ac=Ae("SKIN",{scale:1.15}),Jp=Ae("HORN"),Ir=Ae("CARD",{roughness:.08,envMapIntensity:1.6});Ir.customProgramCacheKey=()=>"eye";{let i=Ir.onBeforeCompile;Ir.onBeforeCompile=t=>{i(t),t.fragmentShader=t.fragmentShader.replace("rgh = .78;","rgh = .06;").replace(/\{ float bk[^}]*\}/,"")}}var Yn=(i,t,e,n,s,r,o=0,a=0,l=0,c=0)=>{let h=new Fi(i*.03,i,t,14,8),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=u.getY(f)/t+.5;u.setZ(f,u.getZ(f)+c*d*d*t),u.setY(f,u.getY(f)+t/2)}return h.computeVertexNormals(),pn(h,e,(f,d)=>.55+.6*d/t),h.applyMatrix4(new te().compose(Ec(n,s,r),new Mn().setFromEuler(new wn(o,a,l)),Ec(1,1,1)))};function cy(i,t,e,n,s,r,o,a){let l=new mr;l.moveTo(-i*.45,0),l.bezierCurveTo(-i*1.15,t*.35,-i*.45,t*.8,0,t),l.bezierCurveTo(i*.5,t*.75,i*1.1,t*.35,i*.45,0);let c=new wo(l,{depth:.05,bevelEnabled:!0,bevelThickness:.05,bevelSize:.06,bevelSegments:3,curveSegments:10});c.translate(0,0,-.025),c.computeVertexNormals();let h=he(e),u=he(n);pn(c,"#fff");let f=c.attributes.position,d=c.attributes.color;for(let m=0;m<f.count;m++){let v=h.clone().lerp(u,Xt(.1,.9,f.getY(m)/t));d.setXYZ(m,v.r,v.g,v.b)}return c.rotateY(Math.PI/2),c.rotateZ(a),c.translate(s,r,o),c.index?c.toNonIndexed():c}function Ch(i,t="#e39a2c"){let e=new Wn(i,36,26),n=e.attributes.position,s=[],r=he(t),o=he("#0a0604"),a=he("#d9c9a4");for(let l=0;l<n.count;l++){let c=Math.acos(Ze(n.getX(l)/i,-1,1)),h=c<.5?o:c<.56?o.clone().lerp(r,.5):c<.98?r.clone().multiplyScalar(Se(1.5,.55,(c-.56)/.42)):c<1.08?o.clone().lerp(r,.3):a;s.push(h.r,h.g,h.b)}return e.setAttribute("color",new kt(s,3)),e}var Rh={stripe:(i,t,e)=>Xt(.52,.7,Math.sin(i*e+Fn(t*1.1,i*.9)*5)*.5+.5),spot:(i,t,e)=>Xt(.56,.64,En(i*e,t*e+9))},uy=i=>(t,e,n,s,r)=>{let o=Fn(n*.8+5,e*.8+t*.6),a=Math.max(Xt(-.55,.3,r+(o-.5)*.7+(e-i.mid)*i.up),.72*(1-Xt(i.mid*.5,i.mid*.85,e))),l=i.bel.clone().lerp(i.top,a);return i.pat&&l.lerp(i.mark,Rh[i.pat](n,e,i.f)*a*.75*Xt(-.2,.5,r+(e-i.mid)*i.up+.3)),i.head&&n<i.head[0]&&l.lerp(i.headC,Xt(i.head[0],i.head[1],n)*.7*a),l.multiplyScalar(.82+o*.38)},Is=(i,t,e,n,s,r,o,a,l)=>uy({top:he(i),bel:he(t),mark:he(e),mid:n,up:s,pat:r,f:o,head:a,headC:l&&he(l)});function oi(i,t,e,n,s,r,o=3){let a=r?-1:1,l=[t*1.04,n*.5,e+a*s*.55],c=[t,n*.2,e-a*s*.28],h=[],u=[],f=[];for(let d of[1,-1]){let m=g=>[g[0]*d,...g.slice(1)],v=i+(d>0?"R":"L");h.push(...Et([m([t*.86,n,e,s*1.3]),m([...l,s*.84])],v,s*.5),...Et([m([...l,s*.78]),m([...c,s*.56])],v+"2",s*.3),...Et([m([...c,s*.55]),m([t,s*.42,e-s*.2,s*.62])],v+"3",s*.25));for(let g=0;g<o;g++){let x=(g-(o-1)/2)*.55,_=t*d+Math.sin(x)*s*.62,S=e-s*.25-Math.cos(x)*s*.55;h.push(Je(_,s*.2,S,s*.27,v+"3",s*.14)),f.push([v+"3",Yn(s*.17,s*.36,"#cdbb98",_+Math.sin(x)*s*.12,s*.16,S-s*.16,-1.75,x*-.9,0)])}u.push([v,"body",[t*d,n,e]],[v+"2",v,m(l)],[v+"3",v+"2",m(c)])}return{out:h,bones:u,ex:f}}var $p={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:()=>{let i=oi("h",.72,1.05,1.85,.43,1,3),t=oi("f",.78,-1.05,1.6,.37,0,4);return{res:.062,paint:Is("#8a5230","#d8b684","#54301d",1.7,.5,"spot",1.5,[-2,-3.2],"#a8683a"),legs:["h","f"],prims:[...Et([[0,2,1.95,.55],[0,2.2,1.1,1,1.02],[0,2.18,0,1.12,1.08],[0,2.02,-1.05,.98,1],[0,1.95,-1.7,.7]],"body",.35),...Et([[0,2,1.5,.68],[0,1.85,2.5,.4],[0,1.45,3.5,.2],[0,1.2,4.2,.07]],["tail","tail2","tail3"],.25),...Et([[0,1.95,-1.4,.74],[0,2.02,-2.15,.66,.95]],"neck",.3),...Et([[0,2.05,-2.2,.62,.95],[0,1.88,-2.95,.5,.82],[0,1.6,-3.5,.3,.68],[0,1.42,-3.86,.13,.6]],"head",.16),...Et([[0,1.55,-2.5,.42,.9],[0,1.32,-3.4,.19,.8]],"jaw",.07),...An(e=>[Je(.42*e,2.32,-2.85,.24,"head",.14),Je(.5*e,1.75,-2.5,.26,"head",.16)]),...Array.from({length:13},(e,n)=>{let s=-.55+n/12*(Math.PI+1.1);return{a:[0,2.35,-2.05],b:[Math.cos(s)*1.28,2.42+Math.sin(s)*1.12,-1.55+Math.sin(s)*.22],ra:.2,rb:.13,w:1,k:.2,bone:"head"}}),...i.out,...t.out],bones:[["neck","body",[0,1.98,-1.4]],["head","neck",[0,2.05,-2.1]],["jaw","head",[0,1.7,-2.4]],["tail","body",[0,2,1.6]],["tail2","tail",[0,1.85,2.5]],["tail3","tail2",[0,1.45,3.5]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...An(e=>[["head",Yn(.15,1.5,"#e9dcc0",.36*e,2.42,-2.95,-1.3,-.12*e,0,.16)]]),["head",Yn(.13,.55,"#e9dcc0",0,1.98,-3.4,-.55)],...Array.from({length:11},(e,n)=>{let s=-.4+n/10*(Math.PI+.8);return["head",Yn(.1,.24,"#d9c39a",Math.cos(s)*1.36,2.42+Math.sin(s)*1.2,-1.53+Math.sin(s)*.2,.1,0,s-Math.PI/2)]})],eye:["head",.55,2.26,-2.98,.125]}},\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=oi("h",1,1.6,3.5,.56,1,3),t=oi("f",1.05,-1.5,4.2,.52,0,4);return{res:.105,paint:Is("#5b7078","#c4bda4","#3d4f58",3.6,.3,"stripe",1.1,[-4.4,-5.6],"#8a7a68"),legs:["h","f"],prims:[...Et([[0,3.7,2.6,.85],[0,4,1.5,1.5,.98],[0,4.4,0,1.75,1],[0,4.85,-1.5,1.45,.98],[0,5.3,-2.3,1.05]],"body",.6),...Et([[0,5.2,-2.1,1.1],[0,6.7,-3.1,.74],[0,8.7,-4,.52],[0,10.5,-4.6,.4]],["neck","neck2","neck3"],.4),...Et([[0,10.55,-4.6,.42],[0,10.95,-5.05,.46,.92],[0,10.8,-5.7,.34,1],[0,10.62,-6.2,.24,1.15]],"head",.16),...Et([[0,10.6,-5.1,.28,1.1],[0,10.4,-6.05,.15,1.4]],"jaw",.06),...An(e=>[Je(.28*e,11.12,-5.2,.2,"head",.12)]),Je(0,11.25,-5.2,.24,"head",.16),...Et([[0,3.8,2.2,.95],[0,3.4,4.2,.55],[0,2.7,6.2,.28],[0,2.2,8.2,.07]],["tail","tail2","tail3"],.4),...i.out,...t.out],bones:[["neck","body",[0,5.2,-2.1]],["neck2","neck",[0,6.7,-3.1]],["neck3","neck2",[0,8.7,-4]],["head","neck3",[0,10.5,-4.6]],["jaw","head",[0,10.7,-5]],["tail","body",[0,3.8,2.4]],["tail2","tail",[0,3.4,4.2]],["tail3","tail2",[0,2.7,6.2]],...i.bones,...t.bones],ex:[...i.ex,...t.ex],eye:["head",.4,11.08,-5.34,.12]}},\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=oi("h",.66,.95,2.15,.4,1,3),t=oi("f",.62,-1.15,1.45,.3,0,4);return{res:.064,paint:Is("#66713a","#c9b98a","#3c4522",2,.4,"stripe",2.2),legs:["h","f"],prims:[...Et([[0,2.25,1.9,.5],[0,2.7,.9,1.02,.9],[0,2.55,-.2,1.08,.92],[0,1.95,-1.4,.76,.92],[0,1.65,-1.95,.42]],"body",.35),...Et([[0,1.8,-1.6,.5],[0,1.6,-2.5,.33]],"neck",.25),...Et([[0,1.62,-2.5,.33],[0,1.6,-3,.28,.95],[0,1.48,-3.55,.15,1]],"head",.12),...Et([[0,1.46,-2.7,.2],[0,1.36,-3.45,.09,1.2]],"jaw",.04),...An(e=>[Je(.2*e,1.75,-2.98,.13,"head",.08)]),...Et([[0,2.35,1.5,.62],[0,2.15,2.7,.36],[0,2.1,3.8,.2],[0,2.3,4.7,.07]],["tail","tail2","tail3"],.25),...i.out,...t.out],bones:[["neck","body",[0,1.8,-1.6]],["head","neck",[0,1.62,-2.5]],["jaw","head",[0,1.5,-2.7]],["tail","body",[0,2.35,1.6]],["tail2","tail",[0,2.15,2.7]],["tail3","tail2",[0,2.1,3.8]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...[[-2.2,1.92,.42,"neck"],[-1.65,2.35,.6],[-1.05,2.85,.85],[-.4,3.4,1.12],[.3,3.62,1.3],[1,3.55,1.15],[1.65,3.1,.85],[2.3,2.6,.6,"tail"],[2.9,2.36,.42,"tail2"]].map(([e,n,s,r="body"],o)=>[r,cy(s*.46,s,"#7a4326","#e08a45",o%2?.13:-.13,n-.12,e,o%2?-.13:.13)]),...An(e=>[["tail3",Yn(.08,.85,"#e9dcc0",.1*e,2.18,4.1,.5,0,-1.1*e)],["tail3",Yn(.07,.7,"#e9dcc0",.06*e,2.24,4.45,.5,0,-1*e)]])],eye:["head",.27,1.75,-3.05,.08]}},\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:()=>{let i=oi("h",.52,.7,2.3,.4,1,3),t=oi("f",.48,-.95,1.95,.2,0,3);return{res:.062,paint:Is("#9a4a4e","#dcc3a0","#5d2630",2.3,.45,"stripe",2.6,[-2,-3],"#c2703f"),legs:["h","f"],prims:[...Et([[0,2.35,1.5,.5],[0,2.55,.7,.95,.86],[0,2.6,-.3,1,.86],[0,2.75,-1.2,.7,.86]],"body",.35),...Et([[0,2.75,-1,.66],[0,3.35,-1.8,.4],[0,3.95,-2.2,.34]],["neck","neck2"],.25),...Et([[0,3.98,-2.25,.34],[0,4,-2.8,.32,.85],[0,3.8,-3.35,.2,1],[0,3.72,-3.75,.11,2]],"head",.13),...Et([[0,3.72,-2.7,.2],[0,3.6,-3.65,.08,2]],"jaw",.04),...An(e=>[Je(.24*e,4.14,-2.72,.15,"head",.09)]),...Et([[0,4.12,-2.85,.18,.8],[0,4.62,-2.2,.17,.75],[0,4.86,-1.5,.15,.75],[0,4.85,-1,.09,.8]],"head",.1),...Et([[0,2.4,1.2,.62,.85],[0,2.3,2.5,.38,.8],[0,2.25,3.7,.22,.7],[0,2.3,4.9,.06]],["tail","tail2","tail3"],.25),...i.out,...t.out],bones:[["neck","body",[0,2.75,-1.1]],["neck2","neck",[0,3.35,-1.8]],["head","neck2",[0,3.95,-2.2]],["jaw","head",[0,3.75,-2.6]],["tail","body",[0,2.4,1.3]],["tail2","tail",[0,2.3,2.5]],["tail3","tail2",[0,2.25,3.7]],...i.bones,...t.bones],ex:[...i.ex],eye:["head",.31,4.12,-2.82,.09]}},\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=oi("h",1,1,1.1,.33,1,3),t=oi("f",.95,-.95,1.05,.3,0,4),e=[];for(let n=-1.2;n<=1.7;n+=.42)for(let s=-3;s<=3;s++){let r=s*.37+(Math.round((n+1.2)/.42)%2?.18:0),o=1-Math.abs(n-.2)/2.6;Math.abs(r)<1.25*o&&e.push(["body",Yn(.15,.22+.08*on(s,n),"#b79a68",r,1.52+Math.sqrt(Math.max(0,1-(r/1.62)**2))*.84*(.72+o*.3)-.06,n,.3,0,-r*.75)])}for(let n=-1.2;n<=1.8;n+=.5)for(let s of[1,-1])e.push(["body",Yn(.16,.62,"#dccba4",1.28*s*(1-Math.abs(n-.2)*.16),1.45,n,0,0,-1.45*s)]);return{res:.062,paint:Is("#6b5a40","#bfa87c","#45382a",1.4,.6,"spot",2.2),legs:["h","f"],prims:[...Et([[0,1.4,1.9,.5,1.3],[0,1.58,.9,.85,1.5],[0,1.6,-.2,.88,1.6],[0,1.5,-1.3,.68,1.45]],"body",.3),...Et([[0,1.45,-1.2,.56,1.2],[0,1.35,-1.9,.46,1.2]],"neck",.2),...Et([[0,1.36,-1.95,.46,1.25],[0,1.25,-2.5,.36,1.3],[0,1.1,-2.9,.2,1.4]],"head",.12),...Et([[0,1.05,-2.1,.24,1.4],[0,.95,-2.8,.1,2]],"jaw",.04),...An(n=>[Je(.44*n,1.52,-2.35,.16,"head",.1)]),...Et([[0,1.45,1.6,.5,1.2],[0,1.35,2.7,.3],[0,1.35,3.8,.2]],["tail","tail2"],.2),...An(n=>[Je(.27*n,1.36,4.1,.36,"tail2",.15)]),Je(0,1.38,4.35,.3,"tail2",.15),...i.out,...t.out],bones:[["neck","body",[0,1.45,-1.3]],["head","neck",[0,1.35,-1.95]],["jaw","head",[0,1.1,-2.1]],["tail","body",[0,1.45,1.7]],["tail2","tail",[0,1.35,2.7]],...i.bones,...t.bones],ex:[...i.ex,...t.ex,...e,...An(n=>[["head",Yn(.13,.4,"#dccba4",.5*n,1.55,-1.95,.5,0,-1*n)]])],eye:["head",.52,1.5,-2.46,.08]}},\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:()=>{let i=oi("h",.72,.45,3.35,.62,1,3),t=[];for(let e=0;e<9;e++)for(let n of[1,-1]){let s=e/8,r=-3.15-s*1.62,o=(.46-s*s*.24)*n;t.push(["head",Yn(.055,.24+e%2*.06,"#f3ead2",o,5.32-s*.06,r,Math.PI,0,.08*n)]),e<8&&t.push(["jaw",Yn(.045,.18,"#f3ead2",o*.84,5.06-s*.08,r+.1,0,0,0)])}return{res:.085,paint:Is("#5a5f3c","#c8b88e","#2f3320",3.6,.32,"stripe",1.7,[-2.6,-4.2],"#6d5a3c"),legs:["h"],prims:[...Et([[0,3.6,1.8,.72,.85],[0,3.8,.8,1.15,.84],[0,3.95,-.5,1.25,.84],[0,4.4,-1.6,.92,.86]],"body",.45),...Et([[0,4.3,-1.3,.9,.85],[0,5.05,-2,.68,.85],[0,5.55,-2.5,.62,.9]],["neck","neck2"],.35),...Et([[0,5.65,-2.5,.64,.92],[0,5.72,-3.1,.56,.95],[0,5.62,-3.9,.4,.88],[0,5.52,-4.65,.28,.92]],"head",.16),...Et([[0,5.2,-2.6,.38,1.1],[0,4.95,-3.5,.26,1.45],[0,4.92,-4.5,.16,1.6]],"jaw",.06),...An(e=>[Je(.42*e,6.05,-3.2,.22,"head",.13),Je(.5*e,5.5,-2.75,.34,"head",.2),Je(.2*e,5.8,-4.5,.12,"head",.08),...Et([[.7*e,3.9,-1.55,.24],[.86*e,3.4,-1.75,.14]],"body",.14),...Et([[.86*e,3.4,-1.75,.13],[.74*e,3.32,-2.2,.09]],"body",.06),...Et([[.72*e,3.34,-2.2,.06],[.66*e,3.18,-2.38,.035]],"body",.03)]),...Et([[0,3.65,1.4,.92,.82],[0,3.6,3,.56,.82],[0,3.6,4.6,.32,.82],[0,3.8,6.4,.08]],["tail","tail2","tail3"],.4),...i.out],bones:[["neck","body",[0,4.35,-1.4]],["neck2","neck",[0,5.05,-2]],["head","neck2",[0,5.6,-2.5]],["jaw","head",[0,5.35,-2.75]],["tail","body",[0,3.65,1.6]],["tail2","tail",[0,3.6,3]],["tail3","tail2",[0,3.6,4.6]],...i.bones],ex:[...i.ex,...t],eye:["head",.53,5.98,-3.36,.125],roar:.55}},\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:()=>({res:.07,paint:Is("#33505e","#c3ccc0","#1e343f",.4,.9,"spot",1.6),legs:[],prims:[...Et([[0,.2,2,.45,1.2],[0,.35,.8,.85,1.45],[0,.4,-.4,.88,1.45],[0,.42,-1.5,.58,1.2]],"body",.35),...Et([[0,.45,-1.3,.56],[0,1.4,-2.3,.4],[0,2.8,-2.75,.3],[0,3.85,-3.1,.27]],["neck","neck2","neck3"],.25),...Et([[0,3.9,-3.1,.29],[0,3.95,-3.6,.27,1],[0,3.82,-4.35,.12,1.2]],"head",.12),...Et([[0,3.76,-3.5,.17,1.2],[0,3.68,-4.3,.07,1.6]],"jaw",.04),...An(i=>[Je(.2*i,4.1,-3.58,.12,"head",.07),...Et([[1*i,.2,-.9,.3],[2.4*i,-.1,-.2,.12]],"fl"+(i>0?"R":"L"),.2),...Et([[1*i,.2,1.2,.26],[2.1*i,-.1,1.9,.1]],"fl"+(i>0?"R":"L"),.2)]),...Et([[0,.2,1.8,.4],[0,.1,3.4,.06]],"tail",.2)],bones:[["neck","body",[0,.45,-1.3]],["neck2","neck",[0,1.4,-2.3]],["neck3","neck2",[0,2.8,-2.75]],["head","neck3",[0,3.9,-3.1]],["jaw","head",[0,3.8,-3.4]],["tail","body",[0,.2,1.8]],["flR","body",[.9,.2,0]],["flL","body",[-.9,.2,0]]],ex:[],eye:["head",.27,4.08,-3.66,.075]})},hy={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:[1.5,-4.05,1.63,-2.75,.6],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[10.5,-6.7,10.64,-5.35,.5],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:[1.415,-3.85,1.51,-2.95,.35],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:[3.65,-4.2,3.76,-2.95,.45],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:[1.02,-3.3,1.14,-2.35,.7],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:[5.17,-5.2,5.33,-2.95,.75],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:[3.745,-4.7,3.82,-3.5,.35]},Eh={};function Kp(i){if(Eh[i])return Eh[i];let t=$p[i]();{let[e,n,s,r,o]=hy[i],a=t.res*1.05;t.prims.push({a:[0,e,n],b:[0,s,r],ra:a*1.15,rb:a*.8,w:o/a,k:.02,cut:!0,bone:"head"})}t.bones=[["body",null,[0,0,0]],...t.bones],t.geo=bi(t.prims,t.res,t.paint,t.bones),t.rigid={};for(let[e,n]of t.ex)(t.rigid[e]||=[]).push(n.index?n.toNonIndexed():n);for(let e in t.rigid)t.rigid[e]=Bn(t.rigid[e]);return t.eyeG=Ch(t.eye[4]),Eh[i]=t}var Qp=[...Object.keys($p),"\uD504\uD14C\uB77C\uB178\uB3C8"],jp=i=>i==="\uD504\uD14C\uB77C\uB178\uB3C8"?em():Kp(i);function tm(i){if(i==="\uD504\uD14C\uB77C\uB178\uB3C8")return dy();let t=Kp(i),e=new Ce,n={},s=[];for(let[l,c,h]of t.bones){let u=new fr,f=c?t.bones.find(d=>d[0]===c)[2]:[0,0,0];u.position.set(h[0]-f[0],h[1]-f[1],h[2]-f[2]),n[l]=u,s.push(u),c&&n[c].add(u)}let r=new co(t.geo,Wp);r.add(n.body),r.updateMatrixWorld(!0),r.bind(new uo(s)),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r);let o=l=>t.bones.find(c=>c[0]===l)[2];for(let l in t.rigid){let c=o(l),h=new ue(t.rigid[l],Jp);h.position.set(-c[0],-c[1],-c[2]),h.castShadow=!0,n[l].add(h)}{let[l,c,h,u]=t.eye,f=o(l);for(let d of[1,-1]){let m=new ue(t.eyeG,Ir);m.position.set(c*d-f[0],h-f[1],u-f[2]),m.rotation.y=d>0?.28:Math.PI-.28,n[l].add(m)}}let a=t.legs.flatMap((l,c)=>["R","L"].map((h,u)=>[n[l+h],n[l+h+"2"],n[l+h+"3"],(t.legs.length>1?c*.5:0)*Math.PI+u*Math.PI,l==="h"]));return e.userData.anim=(l,c=1,h=0)=>{let u=l*4.6*c,f=c?Math.min(1,.55+c*.25):0;for(let[m,v,g,x,_]of a){let S=Math.sin(u+x)*.46*f,M=Math.max(0,Math.cos(u+x))*.75*f*(_?-1:1);m.rotation.x=S+(_?-M*.3:-M*.35),v.rotation.x=M,g.rotation.x=-(m.rotation.x+M)*.7}n.body.position.y=f*Math.abs(Math.sin(u))*.09,n.body.rotation.z=Math.sin(u)*.025*f,n.body.rotation.x=Math.sin(u*2)*.012*f,["neck","neck2","neck3"].filter(m=>n[m]).forEach((m,v)=>{n[m].rotation.x=Math.sin(l*1.3-v*.6)*.045+h*(t.roar?.1:.14),n[m].rotation.y=Math.sin(l*.7-v*.5)*.1}),n.head.rotation.x=Math.sin(l*1.3+1)*.05+h*.12-(f?Math.sin(u*2)*.02:0),n.head.rotation.y=Math.sin(l*.9)*.1,n.jaw.rotation.x=-(.03+Math.max(0,Math.sin(l*1.1))*.04+h*(t.roar||.35)),["tail","tail2","tail3"].forEach((m,v)=>{n[m]&&(n[m].rotation.y=Math.sin(l*1.9-v*.8)*(.12+v*.05),n[m].rotation.x=Math.sin(l*1.1-v)*.04)}),n.flR&&(n.flR.rotation.z=Math.sin(l*2)*.2,n.flL.rotation.z=-Math.sin(l*2)*.2)},e.userData.anim(0),e}function Xp(i,t,e,n,s,r,o){let a=[],l=[],c=[],h=he(r),u=he(o),f=10;for(let m=0;m<=s;m++){let v=m/s,g=e(v),x=n(v);for(let _=0;_<=f;_++){let S=_/f;a.push(v*t*i,g[1]*(1-S)+x[1]*S-Math.sin(S*Math.PI)*.1*(1-v*.5),Se(g[0],x[0],S));let M=h.clone().lerp(u,Xt(.5,1,S)*.8+v*.15).multiplyScalar(.8+.3*En(v*9,S*5)-(Math.abs(Math.sin(v*t*2.6+S*1.5))<.13?.18:0));l.push(M.r,M.g,M.b)}}for(let m=0;m<s;m++)for(let v=0;v<f;v++){let g=m*(f+1)+v;c.push(g,g+1,g+f+1,g+1,g+f+2,g+f+1)}let d=new Me;return d.setAttribute("position",new kt(a,3)),d.setAttribute("color",new kt(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var qp=Ae("SKIN",{scale:.9,side:ze}),Yp;function Rc(i){Yp||={};let t=Yp[i]||=(()=>{let r=()=>he("#a8623a");return{mi:Xp(i,2.2,o=>[-.5-.4*Math.sin(o*1.57),.06],o=>[1.05-.3*o-.22*Math.sin(o*Math.PI),0],14,"#b06a40","#e2b078"),mo:Xp(i,3.6,o=>[-.9+o*o*1.35,.04],o=>[.75-.38*Math.sin(o*3)+o*o*-.24,0],18,"#b06a40","#8c4a2c"),bi:bi(Et([[0,.04,-.45,.2],[1.1*i,.1,-.82,.13],[2.2*i,.06,-.9,.12]],0,.1),.035,r),bo:bi([...Et([[0,0,-.9,.12],[1.3*i,.03,-.74,.07],[3.55*i,.03,.42,.015]],0,.05),...[0,1,2].flatMap(o=>Et([[.05*i,0,-.92,.045],[(.05+o*.12)*i,-.06,-1.16+o*.04,.02]],0,.03))],.03,r)}})(),e=new Ce,n=new Ce,s=(r,o)=>{let a=new ue(r,o);return a.castShadow=!0,a.frustumCulled=!1,a};return n.position.set(2.2*i,.05,0),n.add(s(t.mo,qp),s(t.bo,Ac)),e.add(s(t.mi,qp),s(t.bi,Ac),n),{g:e,flap(r,o=1){let a=Math.sin(r);e.rotation.z=i*(a*.4*o+.08),n.rotation.z=i*(Math.sin(r-.9)*.46*o-.12)}}}var fy;function em(){return fy||={body:bi([...Et([[0,0,1.2,.12],[0,0,.6,.3],[0,.05,-.35,.42],[0,.2,-1.05,.24],[0,.42,-1.6,.25]],0,.2),...Et([[0,.42,-1.65,.24,.85],[0,.38,-2.2,.13,.8],[0,.25,-3.4,.03]],0,.1),...Et([[0,.5,-1.6,.13,.5],[0,.95,-1,.1,.5],[0,1.2,-.3,.03,.6]],0,.1),...An(i=>[Je(.16*i,.52,-1.74,.1,0,.06),...Et([[.15*i,-.05,.8,.13],[.2*i,-.12,1.6,.05]],0,.08)])],.045,(i,t,e,n,s)=>{let r=Fn(e*2,t*2);return e<-2?he("#d9a04c").multiplyScalar(.8+r*.4):t>.62?he("#2f8f8a").lerp(he("#e0733a"),Xt(.8,1.2,t)):he("#e6cfa4").lerp(he("#a8623a"),Xt(-.4,.3,s+(r-.5)))}),eye:Ch(.07)}}function dy(){let i=em(),t=new Ce,e=new ue(i.body,Ac);e.castShadow=!0,t.add(e);for(let r of[1,-1]){let o=new ue(i.eye,Ir);o.position.set(.23*r,.53,-1.78),r<0&&(o.rotation.y=Math.PI),e.add(o)}let n=Rc(-1),s=Rc(1);return n.g.position.x=-.25,s.g.position.x=.25,t.add(n.g,s.g),t.userData.anim=r=>{let o=.4+.6*Xt(-.2,.6,Math.sin(r*.5));n.flap(r*4.4,o),s.flap(r*4.4,o),e.position.y=-Math.sin(r*4.4)*.12*o},t}var Ah={},Rw=Ae("CLOTH"),Zp=Ae("CLOTH",{roughness:.6}),py=Ae("BARK",{});function my(i){let t=i?"f":"r";if(Ah[t])return Ah[t];let e=0,n=[...Et([[0,-.35,1.3,.95,1.05],[0,-.2,.3,.92,1],[0,.1,-.55,.72,.92],[0,.42,-1.3,.5,.92],[0,.78,-2,.4,.95]],0,.3),...Et([[0,.86,-2.1,.4,1],[0,.98,-2.6,.42,1.08],[0,.86,-3.2,.32,1.1],[0,.74,-3.85,.2,1.25]],0,.14),...An(l=>[Je(.36*l,1.27,-2.72,.19,0,.1),...Et([[.3*l,1.32,-2.55,.1],[.34*l,1.24,-3.05,.05]],0,.07),Je(.4*l,.82,-2.45,.24,0,.16),Je(.13*l,.93,-3.8,.09,0,.06),...Et([[.75*l,-.35,.2,.55],[.62*l,-.3,-.5,.35]],0,.3)])],s=[...Et([[0,-.35,1.2,.8,1.05],[0,-.22,.2,.82,1.05],[0,.06,-.7,.6,.95],[0,.34,-1.5,.36],[0,.58,-2.2,.3]],0,.25),...Et([[0,.62,-2.3,.33,.95],[0,.6,-2.85,.26,.95],[0,.42,-3.6,.14,.9],[0,.2,-4.9,.025]],0,.1),...Et([[0,.82,-2.5,.16,.5],[0,1.18,-2.1,.13,.45],[0,1.4,-1.6,.04,.6]],0,.1),...An(l=>[Je(.25*l,.78,-2.6,.13,0,.07),Je(.55*l,-.1,-.6,.34,0,.25)])],r=i?(l,c,h,u,f)=>{let d=Fn(h*2+3,l*2);return h<-3?he("#d9a04c").multiplyScalar(.75+d*.5):c>.95&&h<-1.4?he("#2f8f8a").lerp(he("#e0733a"),Xt(1.1,1.4,c)):he("#e0c795").lerp(he("#9c5834"),Xt(-.5,.2,f+(d-.5))).lerp(he("#5d2f1c"),Rh.stripe(h,l,4)*.5*Xt(.2,.8,f))}:(l,c,h,u,f)=>{let d=Fn(h*1.8+3,l*1.8);return he("#d2bb82").lerp(he("#4f7a3f"),Xt(-.6,.1,f+(d-.5)*.8)).lerp(he("#22401f"),Rh.stripe(h,l,4.4)*.68*Xt(.1,.7,f)).lerp(he("#b8752f"),Xt(-2.9,-3.7,h)*.35).multiplyScalar(.8+d*.42)},o=Ah[t]={body:bi(i?s:n,.036,r),eye:Ch(i?.085:.12)},a=i?[]:[[.86,-.85],[.93,-1.12],[1.03,-1.4],[1.14,-1.67],[1.25,-1.94],[1.36,-2.2],[1.42,-2.46]].map(([l,c],h)=>Yn(.12-h*.009,.36-h*.02,"#c8742e",0,l-.1,c,.55,0,0,.25));return a.length&&(o.spikes=Bn(a.map(l=>l.toNonIndexed()))),o}var gy;function xy(){return gy||=(()=>{let i=[...Et([[0,.035,.1,.062,1.25],[0,.075,.02,.06,1.35]],0,.05)];for(let e=0;e<4;e++){let n=-.068+e*.045,s=.031-(e===3||e===0?.003:0);i.push(...Et([[n,.088,-.005,s],[n,.062,-.075,s],[n,-.004,-.092,s*.95],[n,-.052,-.055,s*.85]],0,.012))}i.push(...Et([[-.075,.03,.075,.034],[-.1,.005,-.005,.031],[-.075,-.045,-.05,.026]],0,.02),...Et([[0,.015,.14,.066,1.1],[0,-.02,.23,.07,1.05]],0,.05));let t=[...Et([[0,-.02,.2,.088,1.05],[0,-.06,.32,.1],[0,-.17,.6,.115],[0,-.36,.98,.14]],0,.05),{a:[0,-.015,.185,0],b:[0,-.022,.215,0],ra:.1,rb:.1,w:1.05,k:.02,bone:0},...[.36,.47,.6,.74].map((e,n)=>({a:[-.05,-.02-(e-.2)*.5,e],b:[.07,-.05-(e-.2)*.42,e+.04],ra:.1,rb:.095,w:1.1,k:.05,bone:0}))];return{hand:bi(i,.0085,(e,n,s)=>{let r=Fn(e*20,s*20+n*9);return he("#b07f4a").multiplyScalar(.6+r*.75)}),sleeve:bi(t,.017,(e,n,s)=>{let r=s<.235?.55:1;return new Rt(r,r,r)})}})()}var Jo=(i,t,e,n,s,r,o,a=0,l=0,c=0)=>pn(new Fi(i,t,e,18,4),n).applyMatrix4(new te().compose(Ec(s,r,o),new Mn().setFromEuler(new wn(a,l,c)),Ec(1,1,1))).toNonIndexed();function Cc(i,t){let e=i==="fly",n=my(e),s=xy(),r=new Ce,o=(m,v)=>{let g=new ue(m,v);return g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,g},a=new Ce;a.position.set(0,1.6,0),a.scale.set(.92,.88,1),a.add(o(n.body,Ac)),n.spikes&&a.add(o(n.spikes,Jp));for(let m of[1,-1]){let v=o(n.eye,Ir);v.position.set((e?.34:.49)*m,e?.8:1.26,e?-2.66:-2.8),v.rotation.y=m>0?.5:Math.PI-.5,a.add(v)}r.add(a);let l=new Ce;l.position.set(0,2.72,-1.02);let c=Ae("HORN",{metalness:.85,roughness:.3});l.add(o(Bn([Jo(.042,.046,1.42,"#7a4a28",0,0,0,0,0,Math.PI/2),Jo(.05,.08,.62,"#5c3519",0,-.3,.03,.1)]),py),o(Bn([Jo(.056,.056,.07,"#d8a645",.7,0,0,0,0,Math.PI/2),Jo(.056,.056,.07,"#d8a645",-.7,0,0,0,0,Math.PI/2),Jo(.062,.062,.1,"#d8a645",0,0,0,0,0,Math.PI/2),pn(new Ao(.13,.02,10,26),"#d8a645").applyMatrix4(new te().makeTranslation(0,.16,0)).toNonIndexed()]),c));let h=Ae("CLOTH");h.color.set(t);for(let m of[1,-1]){let v=new Ce;v.add(o(s.hand,Zp),o(s.sleeve,h)),v.scale.set(m*1.35,1.35,1.35),v.position.set(.47*m,.005,.01),v.rotation.set(.12,-.2*m,0),l.add(v)}r.add(l);let u=pn(new Wn(1,40,24),"#6e3b1f",(m,v)=>.6+.5*v).toNonIndexed();u.scale(.93,.62,1.05),u.translate(0,1.55,.42),r.add(o(u,Zp));let f,d;if(e){f=Rc(-1),d=Rc(1);for(let[m,v]of[[f,-1],[d,1]])m.g.position.set(.62*v,1.62,-1),m.g.scale.set(1.3,1,1.35),r.add(m.g)}return r.userData.anim=(m,v,g,x)=>{if(a.rotation.y=-v*.2,a.rotation.z=-v*.1,a.rotation.x=e?Math.sin(m*2.4)*.03+g*.12:Math.sin(x*2)*.03+g*.16,l.rotation.z=-v*.5,l.rotation.y=-v*.22,e){let _=m*(3.2+g*5);f.flap(_),d.flap(_)}},r}var kn=2640,rm=14,ai=[0,540,1090,1650,2220],Pc=[{top:"#1f5fb8",hor:"#9cc6e6",sun:"#ffedc9",si:3.6,gnd:"#4d5b2c",env:.75,cov:.4,g:"#5f7d2a",rock:"#7d7566",path:"#a98a5c",fog:330},{top:"#2b62ad",hor:"#eac79a",sun:"#ffe0b4",si:4,gnd:"#8a5a34",env:.7,cov:.33,g:"#a07a48",rock:"#ad6c45",path:"#c2996c",fog:340},{top:"#1c69ae",hor:"#b5e0e2",sun:"#fff0cf",si:3.6,gnd:"#4a6b50",env:.8,cov:.4,g:"#567a30",rock:"#6b7270",path:"#a8966a",fog:330},{top:"#33202c",hor:"#bd6038",sun:"#ffb488",si:3.8,gnd:"#4a2a22",env:.95,cov:.56,g:"#3c3230",rock:"#3a3032",path:"#6f5c52",fog:300},{top:"#2c3a78",hor:"#efb490",sun:"#ffd2a4",si:3.5,gnd:"#54502f",env:.75,cov:.42,g:"#5f8232",rock:"#7c6c60",path:"#b39672",fog:340}].map(i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,typeof e=="string"?he(e):e])));function ls(i){let t=[0,0,0,0,0],e=0;for(;e<4&&i>=ai[e+1];)e++;let n=e<4?Xt(ai[e+1]-60,ai[e+1],i):0;return t[e]=1-n,e<4&&(t[e+1]=n),t}function Ko(i){let t=ls(i),e={};for(let n in Pc[0])typeof Pc[0][n]=="number"?e[n]=Pc.reduce((s,r,o)=>s+r[n]*t[o],0):(e[n]=new Rt(0,0,0),Pc.forEach((s,r)=>{e[n].r+=s[n].r*t[r],e[n].g+=s[n].g*t[r],e[n].b+=s[n].b*t[r]}));return e}function Qo(i,t){let e=Math.abs(i),n=ls(t),s=i>0?7:0,r=En(e*.06+s,t*.045),o=En(e*.2+s,t*.16),a=Xt(9.5,14,e),l=0;if(n[0]&&(l+=n[0]*(Xt(18,60,e)*9*r+Xt(45,95,e)*26*(.5+r)+o*.9*a)),n[1]){let c=14+En(t*.03,s)*9,h=Math.floor(r*3+Xt(0,26,e-c)*4)/4;l+=n[1]*(Xt(c,c+3.5,e)*15+Xt(c+9,c+13,e)*14*(.4+r)+h*6*Xt(c,c+3,e)+o*1.2*a)}if(n[2]&&(l+=n[2]*(-.75+Xt(24,34,e)*3.2+Xt(40,50,e)*(15+14*r)+o*.6*Xt(24,30,e))),n[3]){let c=Xt(13,15,e)*(1-Xt(21,24,e));l+=n[3]*(Xt(24,42,e)*12*(.3+r)+Xt(50,90,e)*26*r+o*2.4*Xt(23,27,e)+o*.5*a-c*1.9)}return n[4]&&(l+=n[4]*(Xt(16,80,e)*12*(.25+r)+o*.5*a)),l+=(Fn(i*.33+40,t*.33)-.5)*1.5*a*(n[2]?1-n[2]*.6:1),l}var Oe={ground:Ae("GROUND"),rockO:Ae("ROCK",{moss:.25,mossC:"#8f7a42"}),rockG:Ae("ROCK",{moss:1}),rockD:Ae("ROCK"),strata:Ae("ROCK",{moss:.8,mossC:"#6f7a38"}),bark:Ae("BARK"),plant:Ae("CLOTH",{roughness:.7}),egg:Ae("EGG"),leaves:Ae("CARD",{map:On.leaves,alphaTest:.42,side:ze,sway:.012}),frond:Ae("CARD",{map:On.frond,alphaTest:.4,side:ze,sway:.012}),fern:Ae("CARD",{map:On.fern,alphaTest:.4,side:ze,sway:.04}),grass:Ae("CARD",{map:On.grass,alphaTest:.4,side:ze,sway:.09}),flowers:Ae("CARD",{map:On.flowers,alphaTest:.4,side:ze,sway:.06}),crystal:new Ss};Oe.crystal=Ae("HORN",{emissive:"#ff5a1a",emissiveIntensity:.9,roughness:.2});function _y(i,t){let e=[0,1.6,3.2,4.8,6.4,7.8,9,10,11,12,13,14,15,16,17.2,18.4,19.6,21,22.5,24,25.5,27,29,31,33.5,36,39,42,45,48.5,52,56,61,67,74,82,92,104,120],n=[...e.slice(1).reverse().map(w=>-w),...e],s=n.length,r=Math.round((t-i)/2),o=s*(r+1),a=w=>new Float32Array(o*w),l=a(3),c=a(3),h=a(3),u=a(3),f=a(3),d=a(3),m=a(1),v=[],g=new Float32Array((s+2)*(r+3)),x=w=>w<0?n[0]-4:w>=s?n[s-1]+4:n[w],_=w=>i+(t-i)*w/r;for(let w=-1;w<=r+1;w++)for(let b=-1;b<=s;b++)g[(w+1)*(s+2)+b+1]=Qo(x(b),_(w));let S=(w,b)=>g[(b+1)*(s+2)+w+1],M=new O,R=new Rt;for(let w=0;w<=r;w++){let b=_(w),C=ls(b),D=Ko(b);for(let L=0;L<s;L++){let N=w*s+L,H=n[L],V=S(L,w);l.set([H,V,-b],N*3),M.set(-(S(L+1,w)-S(L-1,w))/(x(L+1)-x(L-1)),1,(S(L,w+1)-S(L,w-1))/(_(1)-_(0))/2).normalize(),c.set([M.x,M.y,M.z],N*3),R.copy(D.g).multiplyScalar(.8+En(H*.05,b*.05)*.45),h.set([R.r,R.g,R.b],N*3),f.set([D.rock.r,D.rock.g,D.rock.b],N*3),d.set([D.path.r,D.path.g,D.path.b],N*3),u.set([1-C[2]*Xt(ai[2],ai[2]+1,b)*0,Ze((1-M.y)*1.9+C[1]*.18+C[3]*.55*Xt(10,13,Math.abs(H)),0,1),C[1]],N*3),m[N]=C[2]}}for(let w=0;w<r;w++)for(let b=0;b<s-1;b++){let C=w*s+b;v.push(C,C+1,C+s,C+1,C+s+1,C+s)}let A=new Me,p=(w,b,C)=>A.setAttribute(w,new Ge(b,C));p("position",l,3),p("normal",c,3),p("color",h,3),p("aMix",u,3),p("aRock",f,3),p("aPath",d,3),p("aWet",m,1),A.setIndex(v);let y=new ue(A,Oe.ground);return y.receiveShadow=!0,y.frustumCulled=!1,y.userData.own=!0,y}var Qt=(()=>{let i=7;return(e=0,n=1)=>(i=i*16807%2147483647,e+(n-e)*i/2147483647)})(),Rn=0,as=(i,t)=>pn(bi(Et(i,0,.15),Math.max(.05,i[0][3]*.28)*(Rn?2:1),()=>new Rt(1,1,1)),t),Ph=i=>{let t=[],e=Rn?1.5:1;for(let[n,s,r,o,a]of i)for(let l=0,c=Math.ceil(a*(Rn?.36:1));l<c;l++){let h=Qt(-.55,1),u=Qt(0,6.283),f=Math.sqrt(1-h*h),d=[f*Math.cos(u),h,f*Math.sin(u)],m=o*Qt(.72,1.02),v=s+d[1]*m*.8;t.push({p:[n+d[0]*m,v,r+d[2]*m],r:[Qt(0,6.28),Qt(-.9,.9),Qt(0,6.28)],w:o*e*Qt(.95,1.35),h:o*e*Qt(.95,1.35),mid:1,n:[d[0],d[1]*.9+.35,d[2]],c:.5+.62*Xt(-.6,.9,d[1])*Qt(.85,1.1)})}return Ps(t)},Ih=(i,t,e,n)=>as([[0,-.4,0,t*1.7],[e*.1,i*.12,0,t*1.05],[e*.4,i*.5,.1,t*.8],[e,i,0,t*.5]],n),Lc={tree:()=>[[Bn([Ih(6.2,.42,.5,"#6b5138"),as([[.25,3.6,0,.2],[1.8,5.8,.5,.1]],"#6b5138"),as([[.2,4,0,.18],[-1.6,6.2,-.4,.09]],"#6b5138")]),Oe.bark],[Ph([[.4,7.8,0,2.3,46],[2.1,6.7,.6,1.7,30],[-1.7,7,-.5,1.8,32],[.3,6.6,1.9,1.5,24],[.2,6.5,-1.9,1.5,24]]),Oe.leaves]],tall:()=>[[Bn([Ih(11,.5,-.6,"#5d4a36"),as([[-.4,7.5,0,.2],[1.6,9.8,.4,.1]],"#5d4a36")]),Oe.bark],[Ph([[-.5,13,0,2.6,52],[1.6,11.2,.4,1.9,34],[-2.4,11.4,-.4,1.9,34],[-.4,10.4,1.8,1.6,24]]),Oe.leaves]],palm:()=>{let i=[],t=[1.1,7.4];for(let e=0;e<17;e++){let n=e*2.399,s=e/17;i.push({p:[t[0],t[1],0],r:[n,-Se(.35,1.45,s)+.2,Qt(-.25,.25)],w:1.35,h:Qt(3.6,4.7),seg:Rn?3:7,droop:Se(.42,.62,s),fold:.1,up:.5,shade:.55,c:Se(1.08,.66,s)})}return[[as([[0,-.4,0,.46],[.05,.6,0,.3],[.3,3.6,0,.23],[1.1,7.3,0,.2],[1.1,7.6,0,.28]],"#7d6a4d"),Oe.bark],[Ps(i),Oe.frond]]},fern:()=>{let i=[];for(let t=0;t<(Rn?7:13);t++)i.push({p:[0,.02,0],r:[t*2.399,Se(-.25,-1,t/(Rn?7:13)),0],w:Rn?.9:.62,h:Qt(1.3,1.9),seg:Rn?2:4,droop:.55,fold:.1,up:.6,shade:.4,c:Qt(.8,1.15)});return[[Ps(i),Oe.fern]]},grass:()=>{let i=[];for(let t=0;t<5;t++)i.push({p:[Qt(-.7,.7),-.06,Qt(-.7,.7)],r:[Qt(0,6.28),Qt(-.18,.18),0],w:Qt(1.5,2.1),h:Qt(.55,.95),n:[0,1,0],shade:.5,c:1});return[[Ps(i),Oe.grass]]},flowers:()=>{let i=[];for(let t=0;t<3;t++)i.push({p:[Qt(-.4,.4),-.05,Qt(-.4,.4)],r:[t*1.05+Qt(-.2,.2),Qt(-.12,.12),0],w:1.5,h:Qt(.95,1.25),n:[0,1,0],shade:.6,c:1});return[[Ps(i),Oe.flowers]]},reed:()=>{let i=[];for(let t=0;t<7;t++)i.push({p:[Qt(-.5,.5),0,Qt(-.5,.5)],r:[Qt(0,6.28),Qt(-.12,.12),0],w:1.1,h:Qt(1.6,2.6),n:[0,1,.2],shade:.5,c:.9});return[[Ps(i),Oe.grass]]},lily:()=>{let i=[];for(let t=0;t<5;t++){let e=new ys(Qt(.4,.85),26,.25,5.75);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let s=1;s<n.count;s++)n.setY(s,.05);e.computeVertexNormals(),e.rotateY(Qt(0,6)),e.translate(Qt(-1.7,1.7),.02+t*.006,Qt(-1.7,1.7)),i.push(pn(e.toNonIndexed(),t%2?"#3f6b2c":"#527c34"))}for(let t=0;t<14;t++){let e=new Wn(.2,10,8);e.scale(.34,.22,1),e.translate(0,0,.17),e.rotateX(t<8?-.35:-.95),e.rotateY(t*(t<8?.785:1.05)),e.translate(.2,.16,.1),i.push(pn(e.toNonIndexed(),t<8?"#f3a9c4":"#fbe0ea"))}return[[Bn(i),Oe.plant]]},cactus:()=>[[pn(bi([...Et([[0,-.3,0,.34],[0,3,0,.32],[0,3.3,0,.2]],0,.1),...Et([[0,1.3,0,.2],[.85,1.5,0,.22],[.9,2.6,0,.19]],0,.1),...Et([[0,1.7,0,.18],[-.7,1.9,.1,.18],[-.75,2.7,.1,.15]],0,.1)],.07,()=>new Rt(1,1,1)),"#5e7d45",(i,t,e)=>.72+.34*Math.abs(Math.sin(Math.atan2(e,i)*7))),Oe.plant]],dead:()=>[[Bn([Ih(5.5,.3,.8,"#2c2422"),as([[.3,2.6,0,.15],[1.9,4.6,.5,.05]],"#2c2422"),as([[.35,3.2,0,.13],[-1.1,4.9,-.6,.05]],"#2c2422"),as([[.7,4.8,0,.1],[1,6.4,-.7,.03]],"#2c2422")]),Oe.bark]],bush:()=>[[Ph([[0,.75,0,1,40],[.8,.5,.2,.7,22],[-.75,.5,-.1,.72,22]]),Oe.leaves],[Bn(Array.from({length:Rn?10:22},(i,t)=>{let e=t*2.4,n=new Wn(.09,Rn?5:10,Rn?4:7);return n.translate(Math.cos(e)*Qt(.6,1.25),Qt(.5,1.35),Math.sin(e)*Qt(.6,1)),pn(n,"#c7262e")})),Oe.egg]],crystal:()=>[[Bn(Array.from({length:7},()=>{let i=Qt(.9,2.4),t=new Fi(0,Qt(.16,.3),i,6,1);t.translate(0,i/2,0);let e=t.toNonIndexed();return e.computeVertexNormals(),e.rotateX(Qt(-.5,.5)),e.rotateZ(Qt(-.5,.5)),e.translate(Qt(-.6,.6),-.1,Qt(-.6,.6)),pn(e,"#ff9a52")})),Oe.crystal]]},Lh=(i,t,e,n)=>()=>{let s=new To(1,Rn?3:9),r=s.attributes.position,o=new O;for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);let f=.62+Fn(o.x*1.3+i,o.y*1.3+o.z*1.7+i)*.8;o.multiplyScalar(f),o.y=Math.max(o.y*t,-.4),r.setXYZ(u,o.x,o.y,o.z)}let a=s;a.computeVertexNormals();let l=new Map,c=a.attributes.normal,h=u=>[r.getX(u),r.getY(u),r.getZ(u)].map(f=>f.toFixed(3)).join();for(let u=0;u<r.count;u++){let f=h(u),d=l.get(f)||[0,0,0];d[0]+=c.getX(u),d[1]+=c.getY(u),d[2]+=c.getZ(u),l.set(f,d)}for(let u=0;u<r.count;u++)o.set(...l.get(h(u))).normalize(),c.setXYZ(u,o.x,o.y,o.z);return[[pn(a,e),n]]};Object.assign(Lc,{rockO:Lh(1,.8,"#b8713f",Oe.rockO),rockD:Lh(4,.9,"#4b3f40",Oe.rockD),rockG:Lh(8,.7,"#85806f",Oe.rockG),pillar:()=>{let e=[],n=[],s=[],o=["#c98350","#a9572f","#d49b63","#8f4a2b","#bf6f42"].map(he);for(let l=0;l<=46;l++){let c=l/46,h=c*24-1,u=Math.floor(c*17+En(c*6,1)*2),f=(2.5-c*.7+on(u,4)*.75)*(l===46?.02:1);for(let d=0;d<=30;d++){let m=d/30*6.2832,v=f*(.84+En(Math.cos(m)*1.7+5,Math.sin(m)*1.7+5+h*.05)*.5);e.push(Math.cos(m)*v,h,Math.sin(m)*v);let g=o[(u%5+5)%5];n.push(g.r,g.g,g.b)}}for(let l=0;l<46;l++)for(let c=0;c<30;c++){let h=l*31+c;s.push(h,h+30+1,h+1,h+1,h+30+1,h+30+2)}let a=new Me;return a.setAttribute("position",new kt(e,3)),a.setAttribute("color",new kt(n,3)),a.setIndex(s),a.computeVertexNormals(),[[a,Oe.strata]]}});var Dh={},vy=["grass","flowers","reed","lily","crystal","pillar"],Uh=i=>{if(Dh[i])return Dh[i];let t=Lc[i]();return vy.includes(i)||(Rn=1,Lc[i]().forEach(([e],n)=>{t[n][0].userData.low=e}),Rn=0),Dh[i]=t},nm={},Lr=(i,t)=>nm[i]||(nm[i]=t()),om=Object.keys(Lc).map(i=>()=>Uh(i)),yy=[[130,15],[300,-24],[440,13],[446,-14],[335,27],[1380,27],[660,-12],[960,13],[1230,-17]],My=i=>yy.some(([t,e])=>Math.sign(i.x)===Math.sign(e)&&Math.abs(i.x)<Math.abs(e)+8&&i.s>t-62&&i.s<t+14),Sy=["grass","flowers","lily","reed"],by=["tree","tall","palm"];function Le(i,t,e,n,s,r){let o=[];s*=(e-t)/120,s=Math.floor(s+Math.random());for(let h=0;h<s;h++){let u=r();u&&u.s>=t&&u.s<e&&!(by.includes(n)&&My(u))&&o.push(u)}if(!o.length)return;let a=new sn,l=new Rt,c=Uh(n).map(([h,u])=>{let f=new ho(h,u,o.length);return f.frustumCulled=!1,f.castShadow=!Sy.includes(n),f.receiveShadow=!0,f.userData.inst=!0,f.userData.hi=h,f.userData.cast=f.castShadow,f.renderOrder=t/40+2,f.userData.near=n==="grass"?95:n==="flowers"||n==="fern"?130:0,i.add(f),f});o.forEach((h,u)=>{a.position.set(h.x,h.y??Qo(h.x,h.s)-.06,-h.s),a.rotation.set(0,Math.random()*6.3,0);let f=h.k??1;a.scale.set(f,f*(h.ky??1),f),a.updateMatrix();let d=.78+Math.random()*.4,m=(Math.random()-.5)*.16;for(let v of c)v.setMatrixAt(u,a.matrix),v.setColorAt(u,h.c?l.copy(h.c).multiplyScalar(d):l.setRGB(d*(1+m),d,d*(1-m)))})}var re=(i,t)=>i+Math.random()*(t-i),$o=()=>Math.random()<.5?-1:1;function wy(){let i=[],t=70,e="",n=[250,455,735,1e3,1190,1420,1745,1900,2085];for(;t<kn-150;){if(n.find(l=>Math.abs(l-t)<38)!==void 0&&e!=="S"){i.push({s:t,len:34,t:"S"}),e="S",t+=52;continue}let r=["L","R","L","R","U","D"].filter(l=>l!==e&&!(e==="U"&&l!=="D")),o=r[Math.floor(Math.random()*r.length)],a=o==="L"||o==="R"?re(58,80):re(46,58);i.push({s:t,len:a,t:o}),e=o,t+=a+re(14,26)}return i}function am(i,t){let e=0,n=0,s=0,r=null;for(let o of i){if(t<o.s-30||t>o.s+o.len+4)continue;let a=Xt(o.s-6,o.s+14,t)*(1-Xt(o.s+o.len-16,o.s+o.len,t));o.t==="L"&&(e-=a),o.t==="R"&&(e+=a),o.t==="U"&&(n+=a),o.t==="D"&&(n-=a),o.t==="S"&&(s+=a),t>o.s-22&&t<o.s+o.len-8&&(r=o)}return{x:e,y:n,sh:s,cur:r}}var Dc=i=>Math.sin(i*.021)*4.2+Math.sin(i*.0083+1)*2.2;function lm(i,t){let e=new Ce,n=[],s=[],r=[],o=[],a=i==="fly",l=wy(),c=40;for(let _=-40;_<kn+320;_+=c){let S=new Ce,M=_+c,R=(_+M)/2,A=ls(R),p=()=>re(_,M);S.userData={s0:_,s1:M};let y=_y(_,M);y.renderOrder=_/40+2.5,S.add(y);let w=(V,P)=>$o()*re(V,P),b=V=>Math.round(A[V]*100)/100,C=V=>Math.abs(V-kn)>24,D={0:"#ffffff",1:"#e8c58a",2:"#f4ffe0",4:"#fff3c4"},L=(V,P,B,F,W=1)=>Le(S,_,M,"grass",P*b(V),()=>{let tt=p(),it=w(0,1)*0+$o()*(B+(F-B)*Math.pow(Math.random(),1.5));return C(tt)&&En(it*.13+9,tt*.13)>.28&&{x:it,s:tt,k:re(.75,1.35)*W,c:he(D[V])}}),N=innerWidth<700?.5:1;A[0]&&(L(0,4600*N,9.4,46,1.12),Le(S,_,M,"tree",36*b(0),()=>({x:w(18,80),s:p(),k:re(.9,1.6)})),Le(S,_,M,"tall",26*b(0),()=>({x:w(24,95),s:p(),k:re(.9,1.5)})),Le(S,_,M,"palm",20*b(0),()=>({x:w(13.5,40),s:p(),k:re(.85,1.3)})),Le(S,_,M,"fern",130*b(0),()=>({x:w(10.6,34),s:p(),k:re(.7,1.4)})),Le(S,_,M,"flowers",60*b(0),()=>({x:w(10,20),s:p(),k:re(.6,.95)})),Le(S,_,M,"rockG",16*b(0),()=>({x:w(11.5,40),s:p(),k:re(.35,1.7)})),Le(S,_,M,"bush",16*b(0),()=>({x:w(12.5,30),s:p(),k:re(.8,1.5)}))),A[1]&&(L(1,520*N,9.8,17,.8),Le(S,_,M,"pillar",8*b(1),()=>({x:w(40,90),s:p(),k:re(1.1,2.1)})),Le(S,_,M,"rockO",60*b(1),()=>({x:w(10.8,19),s:p(),k:Math.pow(Math.random(),2)*1.6+.18})),Le(S,_,M,"cactus",13*b(1),()=>({x:w(11,15),s:p(),k:re(.7,1.3)})),Le(S,_,M,"dead",3*b(1),()=>({x:w(12,15),s:p(),k:re(.7,1)}))),A[2]&&(L(2,900*N,28,42,1.3),Le(S,_,M,"palm",32*b(2),()=>({x:w(29,42),s:p(),k:re(.9,1.5)})),Le(S,_,M,"fern",60*b(2),()=>({x:w(28,40),s:p(),k:re(1,1.8)})),Le(S,_,M,"reed",90*b(2),()=>({x:w(13,27),s:p(),y:-.7,k:re(.8,1.3)})),Le(S,_,M,"lily",20*b(2),()=>({x:w(11,23),s:p(),y:-.1,k:re(.8,1.3)})),Le(S,_,M,"rockG",26*b(2),()=>({x:w(23,40),s:p(),k:re(.4,2)})),Le(S,_,M,"tree",20*b(2),()=>({x:w(62,92),s:p(),k:re(1,1.7)}))),A[3]&&(Le(S,_,M,"rockD",90*b(3),()=>({x:w(23.5,62),s:p(),k:Math.pow(Math.random(),2)*3.6+.4})),Le(S,_,M,"rockD",60*b(3),()=>({x:w(10.4,13.2),s:p(),k:re(.12,.5)})),Le(S,_,M,"dead",18*b(3),()=>({x:w(25,45),s:p(),k:re(.9,1.8)})),Le(S,_,M,"crystal",12*b(3),()=>({x:w(10.8,12.8),s:p(),k:re(.3,.6)}))),A[4]&&(L(4,4600*N,9.4,50,1.1),Le(S,_,M,"flowers",520*b(4)*N,()=>{let V=p();return C(V)&&{x:w(10,44),s:V,k:re(.6,1.05)}}),Le(S,_,M,"tree",16*b(4),()=>{let V=p();return C(V)&&{x:w(28,85),s:V,k:re(1,1.7)}}),Le(S,_,M,"rockG",8*b(4),()=>({x:w(13,40),s:p(),k:re(.3,1.1)})));let H=(V,P,B,F)=>{let W=Math.max(_,B),tt=Math.min(M,F);if(tt<=W)return;let it=new ue(Lr("plane",()=>new ii(240,1,6,24).rotateX(-Math.PI/2)),V);it.scale.z=tt-W,it.position.set(0,P,-(W+tt)/2),S.add(it)};if(H(Ry,-.12,ai[2]-60,ai[3]-22),H(Cy,-1,ai[3]-22,ai[4]),A[2]>.9)for(let V=0;V<2;V++){if(((_+40)/40+V)%3)continue;let P=V?1:-1,B=re(_+15,M-15),F=Qo(P*56,B),W=new ue(Lr("fall",()=>new ii(1,1,6,16)),Py);W.scale.set(10,F+2.5,1),W.position.set(P*42.5,F/2-.6,-B),W.rotation.y=-P*1.2,S.add(W);for(let tt=0;tt<7;tt++){let it=new Li(Ey);it.scale.setScalar(re(4,9)),it.position.set(P*re(36,42),re(.4,3.5),-B+re(-5,5)),S.add(it)}}e.add(S),n.push(S)}let h=Lr("egg",()=>{let _=new Wn(.56,40,28),S=_.attributes.position;for(let M=0;M<S.count;M++){let R=S.getY(M);S.setXYZ(M,S.getX(M)*(1-R*.24),R*1.28,S.getZ(M)*(1-R*.24))}return _.computeVertexNormals(),pn(_,"#ffffff")}),u=Object.values(Ic).map(_=>_.c),f=[],d=(_,S,M,R=1,A={})=>{let p=new Ce,y=new ue(h,im(M)),w=new Li(Ty(M));w.scale.setScalar(2.9),y.castShadow=!0,p.add(y,w),p.scale.setScalar(R),p.position.set(S,0,-_),e.add(p);let b={s:_,x:S,g:p,c:M,k:R,got:[0,0],...A};return s.push(b),b},m=(_,S,M)=>{for(let R=0;R<S;R++)d(_+R*11,Ze(Dc(_+R*11),-7,7),u[M%u.length])};if(t==="chair")for(let _=60,S=0;_<kn-120;S++,_+=71)m(_,5,S);else{m(60,5,0),m(130,5,2),m(205,5,3),m(280,5,1),m(355,5,4),m(430,5,0);let _=Object.keys(Ic),S=L=>L.map(N=>[Math.random(),N]).sort((N,H)=>N[0]-H[0]).map(N=>N[1]),M=$o(),R=()=>M=Math.random()<.3?M:-M,A=4.6,p=[],y=L=>{p.length||(p=S(_));let N=p.pop(),H=S(_.filter(B=>B!==N))[0],V=R(),P=f.length;f.push({s:L,id:P,t:"color",c:Ic[N].c,text:N+" \uC54C",say:N+" \uC54C\uC740 \uC5B4\uB514 \uC788\uC744\uAE4C?"});for(let[B,F]of[[N,V],[H,-V]])for(let W=0;W<2;W++)d(L+W*5,F*A,Ic[B].c,1.25,{ask:P,ok:B===N,say:B===N?`\uB9DE\uC544\uC694, ${B} \uC54C!`:`${B} \uC54C\uC774\uB124!`})},w=(L,N)=>{let H=R(),V=u[f.length%u.length],P=f.length;f.push({s:L,id:P,t:N?"big":"small",c:V,text:N?"\uD070 \uC54C":"\uC791\uC740 \uC54C",say:N?"\uD070 \uC54C\uC740 \uC5B4\uB514 \uC788\uC744\uAE4C?":"\uC791\uC740 \uC54C\uC740 \uC5B4\uB514 \uC788\uC744\uAE4C?"}),d(L,H*A,V,N?2.1:.72,{ask:P,ok:!0,say:N?"\uB9DE\uC544\uC694, \uD070 \uC54C!":"\uB9DE\uC544\uC694, \uC791\uC740 \uC54C!"}),d(L,-H*A,V,N?.72:2.1,{ask:P,ok:!1,say:N?"\uC791\uC740 \uC54C\uC774\uB124!":"\uD070 \uC54C\uC774\uB124!"})},b=["","\uD55C","\uB450","\uC138","\uB124"],C=["","\uD558\uB098","\uB458","\uC14B","\uB137"],D=(L,N,H)=>{let V=R(),P=u[f.length%u.length],B=f.length;f.push({s:L,id:B,t:"count",n:N,c:P,text:b[N]+" \uAC1C",say:`\uC54C\uC774 ${b[N]} \uAC1C \uC788\uB294 \uCABD\uC740?`});for(let[F,W]of[[N,V],[H,-V]])for(let tt=0;tt<F;tt++)d(L+(tt>1?2.2:0),W*A+(F===1||F===3&&tt===2?0:tt%2?.95:-.95),P,.85,{ask:B,ok:F===N,one:tt===0,say:F===N?`\uB9DE\uC544\uC694! ${C.slice(1,N+1).join(", ")}!`:`${C[F]}!`})};y(565),m(605,3,1),y(705),y(775),m(815,3,0),y(895),m(925,2,2),y(1015),y(1080),w(1130,!0),m(1160,3,3),w(1285,!1),w(1350,!0),m(1440,3,4),w(1530,!1),w(1600,!0),D(1670,2,1),D(1735,1,3),m(1840,5,0),D(1965,3,1),D(2035,2,4),m(2065,2,1),D(2165,3,2),m(2230,5,2),m(2305,5,3),m(2380,5,4),m(2455,5,0)}let v=(_,S,M,R={})=>{let A=tm(_);A.scale.setScalar(R.k??1),A.position.set(M,0,-S),A.rotation.y=R.r??0,e.add(A);let p={name:_,s:S,x:M,g:A,walk:R.walk??0,gait:R.gait??(R.walk?1:0),label:R.label!==!1,y:R.y,act:R.act,said:!1};return r.push(p),p};v("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",130,15,{r:.7,walk:2.5}),v("\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4",146,20,{r:.5,k:.6,walk:2.5,label:!1}),v("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",300,-24,{r:-1,k:1.25}),v("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",335,27,{r:1.4,k:1.05,label:!1}),v("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",385,-30,{r:-2,k:.8,label:!1}),v("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",440,13.5,{r:0,walk:12,gait:2}),v("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",446,-14,{r:0,walk:12.6,gait:2.1,label:!1}),v("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",462,17,{walk:11.5,gait:2,k:.8,label:!1}),v("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",660,-12.5,{r:-.6,walk:1.5}),v("\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4",676,-13.5,{r:-.4,k:.55,walk:1.5,label:!1});for(let _=0;_<6;_++)v("\uD504\uD14C\uB77C\uB178\uB3C8",830+_*9,(_-2.5)*6,{r:.2,walk:9,y:11+_%3*3,k:1.1,label:_===0});v("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",960,13,{r:.9,walk:1.2,k:1.1}),v("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",1230,-17,{r:-.5,walk:3,y:-.5,k:1.2,gait:0}),v("\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4",1256,19,{r:.6,walk:3,y:-.5,k:.8,gait:0,label:!1}),v("\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4",1380,26,{r:1.2,k:1.2,y:-.9}),v("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",1500,-14,{r:.2,walk:5,gait:1.4,y:-.6,label:!1}),v("\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4",1512,-17,{r:0,walk:5,gait:1.4,y:-.6,k:.7,label:!1}),v("\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4",1790,30,{act:"rex",k:1.15}),v("\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4",2010,-27,{r:-1,label:!1,y:1});for(let _=0;_<4;_++)v("\uD504\uD14C\uB77C\uB178\uB3C8",2110+_*10,(_-1.5)*9,{walk:8,y:13+_%2*3,k:1.1,label:!1});["\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4"].forEach((_,S)=>v(_,2330+S*34,(S%2?1:-1)*(15+S%3*3),{r:(S%2?1:-1)*.9,k:S%3===2?.7:1,label:!1})),["\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4","\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4","\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4","\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4","\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4","\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4","\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"].forEach((_,S)=>{let M=-1.25+S*.417;v(_,kn+14+Math.cos(M)*16,Math.sin(M)*19,{r:Math.PI-M,k:_==="\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4"||_==="\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4"?.5:.62,act:"party",label:!1})});let g=new Ce;g.position.set(0,0,-kn-16);let x=new ue(Lr("nest",()=>Bn(Array.from({length:230},(_,S)=>{let M=S*2.39996,R=3.5+(on(S,1)-.5)*1.7,A=1.6+on(S,2)*1.8,p=new Fi(.035,.06,A,6,2);return p.rotateZ(Math.PI/2+(on(S,3)-.5)*.7),p.rotateY(-M+Math.PI/2+(on(S,4)-.5)*.8),p.translate(Math.cos(M)*R,.1+on(S,5)*1.25*(1-Math.abs(R-3.6)/1.3),Math.sin(M)*R),pn(p,["#8a6540","#6b4a2c","#a57d4e"][S%3])}))),Oe.bark);x.castShadow=x.receiveShadow=!0,g.add(x),u.concat(u.slice(0,3)).forEach((_,S)=>{let M=new ue(h,im(_)),R=S/7*6.28;M.scale.setScalar(1.7),M.position.set(S===7?0:Math.cos(R)*1.9,S===7?2.2:1.2,S===7?0:Math.sin(R)*1.9),g.add(M)}),e.add(g);{let _=new ue(Lr("bow",()=>new Eo(62,78,96,1,0,Math.PI)),Ly);_.position.set(0,-6,-kn-120),e.add(_)}for(let _ of l.filter(S=>S.t==="S")){let S=ai.findIndex((M,R)=>_.s<(ai[R+1]??1e9));for(let M=0;M<4;M++)o.push({s:_.s+6+M*7,x:0,t:a?"cloud":["puddle","boulder","splash","burst","puddle"][S]})}for(let _=95;_<kn-100;_+=re(38,60)){let S=ls(_),M=Ze(Dc(_)+$o()*re(4,7),-8,8);a?o.push({s:_,x:M,t:"cloud"}):o.push({s:_,x:M,t:S[2]>.5?"splash":S[3]>.5?"rockhit":"bush"})}for(let _ of o){let S,M=(R,A)=>{let p=new Ce;for(let[y,w]of Uh(R)){let b=new ue(y,w);b.castShadow=b.receiveShadow=!0,p.add(b)}return p.scale.setScalar(A),p};if(_.t==="puddle"&&(S=new ue(Lr("puddle",()=>new ii(2,2,1,1).rotateX(-Math.PI/2)),Iy),S.scale.set(7.5,1,2.6),S.position.set(0,.07,-_.s),S.renderOrder=1),_.t==="bush"&&(S=M("bush",.95),S.position.set(_.x,-.1,-_.s)),_.t==="rockhit"&&(S=M("crystal",.75),S.position.set(_.x,0,-_.s)),_.t==="cloud"){S=new Ce;for(let R=0;R<6;R++){let A=new Li(Ay);A.scale.setScalar(re(3,4.6)),A.position.set((R-2.5)*.8+re(-.3,.3),re(-.5,.6),re(-.6,.6)),S.add(A)}S.position.set(_.x,5.4,-_.s)}_.t==="boulder"&&(S=M("rockO",1.5),_.d=$o(),S.position.set(_.d*14,18,-_.s-5)),S&&(_.m=S,e.add(S))}return{root:e,secs:n,eggs:s,asks:f,dinos:r,things:o,track:l,kind:i,dispose(){e.traverse(_=>{_.userData.own&&_.geometry.dispose(),_.userData.inst&&_.dispose()})}}}var Ic={\uB178\uB780:{c:"#ffd22e"},\uBE68\uAC04:{c:"#ff4f4f"},\uD30C\uB780:{c:"#3f8cff"},\uCD08\uB85D:{c:"#3fcf6b"},\uBCF4\uB77C:{c:"#a66bff"}},Nh={},im=i=>{if(Nh[i])return Nh[i];let t=Nh[i]=Ae("EGG",{envMapIntensity:1.3,emissive:i,emissiveIntensity:.16});return t.color.set(i),t},sm={},Ty=i=>sm[i]||(sm[i]=Fh(new _i({map:On.soft,color:he(i).lerp(he("#fff3c0"),.5),transparent:!0,opacity:.3,blending:Ts,depthWrite:!1,fog:!1})));function Fh(i){return i.onBeforeCompile=t=>{t.uniforms.uBend=Ne.uBend,t.uniforms.uCamZ=Ne.uCamZ,t.vertexShader=`uniform vec2 uBend;uniform float uCamZ;
`+t.vertexShader.replace("vec4 mvPosition = modelViewMatrix[ 3 ];","vec4 bwp = modelMatrix[3]; float bd = max(0., uCamZ - bwp.z); bwp.xy += uBend * bd * bd; vec4 mvPosition = viewMatrix * bwp;")},i}var Ey=Fh(new _i({map:On.smoke,transparent:!0,opacity:.34,depthWrite:!1})),Ay=Fh(new _i({map:On.smoke,transparent:!0,opacity:.85,depthWrite:!1,color:new Rt(1.7,1.7,1.75)}));var cm="vec3 skyc(vec3 d) { return mix(uSkyH, uSkyT, pow(smoothstep(0., .6, max(0., d.y)), .7)); }",Ry=Pr({transparent:!0,fragmentShader:cm+`
  void main(){ vec2 p = vP.xz; float ax = abs(p.x); vec2 q = p * .035, e = vec2(.004, 0.); float t = uTime * .02;
    #define W(o) (texture2D(uN, (q + o) * 1. + vec2(t, t * 1.7)).r * .6 + texture2D(uN, (q + o).yx * 2.7 + vec2(-t * 2.1, t * 1.3)).r * .3 + texture2D(uN, (q + o) * 7. + vec2(t * 3., -t * 4.)).r * .1)
    float w0 = W(vec2(0.)); vec3 n = normalize(vec3((w0 - W(e.xy)) * 5.5, 1., (w0 - W(e.yx)) * 5.5));
    vec3 v = normalize(cameraPosition - vP), r = reflect(-v, n); r.y = abs(r.y); float F = .03 + .97 * pow(1. - max(0., dot(n, v)), 5.); F = min(F, .8);
    float bank = smoothstep(19., 26., ax + (w0 - .5) * 9.);
    float ca = texture2D(uN, p * .075 + n.xz * .6 + t).g * texture2D(uN, p * .083 - n.xz * .5 - t * 1.4).g; ca = pow(1. - ca, 7.) * 1.7;
    vec3 deep = mix(vec3(.012, .16, .19), vec3(.05, .30, .28), bank) * (.6 + dot(uSunC, vec3(.3)) * .55); vec3 c = deep + vec3(.5, .75, .6) * ca * .2;
    c = mix(c, skyc(r) * .95, F); vec3 sd = normalize(vec3(.42, .36, -.83)); c += uSunC * (pow(max(0., dot(r, sd)), 700.) * 3.2 + pow(max(0., dot(r, sd)), 60.) * .05);
    float fo = smoothstep(.62, .74, texture2D(uN, p * .12 + vec2(t * 2., 0.)).r + bank * .24 + (w0 - .5) * .5) * smoothstep(.3, .8, bank + .25); c = mix(c, vec3(.92, .97, .96) * (.5 + uSunC.g * .5), fo * .7);
    gl_FragColor = vec4(c, mix(.86, .7, bank) + F * .2 + fo * .3); //FOG
  }`}),Cy=Pr({fragmentShader:`
  void main(){ vec2 p = vP.xz * vec2(.05, .032) + vec2(0., uTime * .006); vec4 a = texture2D(uN, p), b = texture2D(uN, p * 2.6 + a.rg * .06 - vec2(0., uTime * .01)); float k = a.r * .62 + b.r * .38; float cr = 1. - smoothstep(.02, .42, texture2D(uN, p * .9 + (b.rg - .5) * .07).g);
    float h = smoothstep(.40, .66, k) * .8 + cr * .9; vec3 c = mix(vec3(.035, .012, .01), vec3(1.7, .20, .02), smoothstep(.05, .6, h)); c = mix(c, vec3(3.6, 1.25, .2), smoothstep(.6, 1.25, h)); gl_FragColor = vec4(c, 1.); //FOG
  }`}),Py=Pr({transparent:!0,depthWrite:!1,fragmentShader:`
  void main(){ float y = vP.y * .02 + uTime * .32 - pow(1. - vUv.y, 2.) * .1; float a = texture2D(uN, vec2(vUv.x * .42, y * .5)).r, b = texture2D(uN, vec2(vUv.x * 1.3 + .3, y * 1.4)).r; float k = a * .6 + b * .4; float ed = smoothstep(0., .16, vUv.x + (a - .5) * .2) * smoothstep(0., .16, 1. - vUv.x + (b - .5) * .2);
    vec3 c = mix(vec3(.26, .48, .54), vec3(1.05, 1.1, 1.1), smoothstep(.3, .66, k)) * (.55 + uSunC.g * .5); gl_FragColor = vec4(c, ed * smoothstep(.2, .5, k + .18)); //FOG
  }`}),Iy=Pr({transparent:!0,depthWrite:!1,fragmentShader:cm+`
  void main(){ vec2 u = vUv * 2. - 1.; float n = texture2D(uN, vP.xz * .06).r; float m = smoothstep(1., .72, length(u) + (n - .5) * 1.1); vec3 v = normalize(cameraPosition - vP); vec3 r = reflect(-v, normalize(vec3((texture2D(uN, vP.xz * .2 + uTime * .02).r - .5) * .12, 1., 0.))); float F = .08 + .9 * pow(1. - max(0., v.y), 4.); vec3 c = mix(vec3(.13, .095, .06), skyc(abs(r)) * .8 + .08, F * .75); gl_FragColor = vec4(c, m * .92); //FOG
  }`}),Ly=Pr({transparent:!0,depthWrite:!1,fog:!1,fragmentShader:`
  vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }
  void main(){ float r = (length(vUv * 2. - 1.) * 78. - 62.) / 16.; vec3 c = pow(hue((1. - r) * .8), vec3(1.3)); float a = smoothstep(0., .18, r) * smoothstep(1., .82, r); gl_FragColor = vec4(c * 1.15, a * .5 * smoothstep(-4., 14., vP.y)); }`});var Vt,Ls,li,jo,kh,zh,ta=0,Oh=0,hm=!1,Hh=0;function ea(){if(Vt){Vt.resume();return}Vt=new(window.AudioContext||window.webkitAudioContext),Ls=Vt.createDynamicsCompressor(),Ls.connect(Vt.destination),li=Vt.createGain(),li.gain.value=.5,li.connect(Ls),kh=Vt.createBuffer(1,Vt.sampleRate*2,Vt.sampleRate);let i=kh.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;let t=Gh(!0),e=Vt.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=.5,jo=Vt.createGain(),jo.gain.value=0,t.connect(e).connect(jo).connect(Ls),t.start();let n=()=>zh=speechSynthesis.getVoices().filter(s=>s.lang.replace("_","-").startsWith("ko")).sort((s,r)=>/yuna|유나|google/i.test(r.name)-/yuna|유나|google/i.test(s.name))[0];window.speechSynthesis&&(n(),speechSynthesis.onvoiceschanged=n)}var Gh=i=>{let t=Vt.createBufferSource();return t.buffer=kh,t.loop=!!i,t};function Vh(i,t,e,n,s){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function zn(i,t,e,n,s,r,o,a=Ls){let l=Vt.createOscillator(),c=Vt.createGain();l.type=i,l.frequency.setValueAtTime(t,n),l.frequency.exponentialRampToValueAtTime(e,n+s+o),Vh(c,n,s,r,o),l.connect(c).connect(a),l.start(n),l.stop(n+s+o+.05)}function Dr(i,t,e,n,s,r,o,a=1,l=Ls){let c=Gh(),h=Vt.createBiquadFilter(),u=Vt.createGain();h.type=t,h.Q.value=a,h.frequency.setValueAtTime(e,i),h.frequency.exponentialRampToValueAtTime(n,i+r+o),Vh(u,i,r,s,o),c.connect(h).connect(u).connect(l),c.start(i,Math.random()),c.stop(i+r+o+.05)}var Bh=0,um=0,Dy=[0,2,4,7,9,12,14,16,19,21,24],He={egg(){if(!Vt)return;let i=Vt.currentTime;Bh=i-um<1.4?Math.min(Bh+1,10):0,um=i;let t=523*2**(Dy[Bh]/12);zn("triangle",t,t,i,.005,.3,.28),zn("sine",t*2,t*2,i+.05,.005,.16,.3)},step(i=1){if(!Vt)return;let t=Vt.currentTime;zn("sine",95,42,t,.004,.34*i,.13),Dr(t,"lowpass",500,150,.09*i,.003,.07)},splash(i=1){if(!Vt)return;let t=Vt.currentTime;Dr(t,"bandpass",2400,500,.4*i,.01,.4,.7)},rustle(){if(!Vt)return;let i=Vt.currentTime;for(let t=0;t<4;t++)Dr(i+t*.05,"highpass",2500,3800,.16,.005,.07)},puff(){Vt&&Dr(Vt.currentTime,"lowpass",1400,200,.3,.03,.4)},thud(){if(!Vt)return;let i=Vt.currentTime;zn("sine",80,26,i,.005,.8,.4),Dr(i,"lowpass",400,80,.5,.005,.35)},roar(i=0){if(!Vt)return;let t=Vt.currentTime,e=i?1:2.1,n=i?1.5:.7,s=Vt.createBiquadFilter(),r=Vt.createGain();s.type="lowpass",s.frequency.setValueAtTime(500*e,t),s.frequency.linearRampToValueAtTime(1500*e,t+n*.35),s.frequency.linearRampToValueAtTime(300*e,t+n),s.Q.value=3,Vh(r,t,.08,i?.55:.4,n),s.connect(r).connect(Ls);for(let l of[1,1.01,1.5]){let c=Vt.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(75*e*l,t),c.frequency.linearRampToValueAtTime(135*e*l,t+n*.3),c.frequency.exponentialRampToValueAtTime(48*e*l,t+n);let h=Vt.createOscillator(),u=Vt.createGain();h.frequency.value=27,u.gain.value=14*e,h.connect(u).connect(c.frequency),c.connect(s),c.start(t),h.start(t),c.stop(t+n+.2),h.stop(t+n+.2)}let o=Gh(!0),a=Vt.createGain();a.gain.value=.5,o.connect(a).connect(s),o.start(t),o.stop(t+n+.2)},cue(){if(!Vt)return;let i=Vt.currentTime;zn("triangle",660,660,i,.005,.25,.12),zn("triangle",880,880,i+.12,.005,.25,.2)},join(){if(!Vt)return;let i=Vt.currentTime;[0,4,7,12].forEach((t,e)=>{let n=440*2**(t/12);zn("triangle",n,n,i+e*.08,.005,.25,.25)})},fanfare(){if(!Vt)return;let i=Vt.currentTime;[[0,0],[.18,0],[.36,0],[.54,7],[.9,4],[1.15,7],[1.4,12]].forEach(([t,e])=>{for(let n of[0,4,7]){let s=392*2**((e+n)/12);zn("triangle",s,s,i+t,.01,.14,t>1.3?1.6:.3)}})}},Nc=0;function cs(i,t=1){if(!Vt||!window.speechSynthesis)return;if(speechSynthesis.speaking||speechSynthesis.pending){if(t<Nc)return;speechSynthesis.cancel()}let e=new SpeechSynthesisUtterance(i);zh&&(e.voice=zh),e.lang="ko-KR",e.rate=t===1?1.15:.92,e.pitch=1.15,Nc=t,li.gain.setTargetAtTime(.22,Vt.currentTime,.08),e.onend=()=>{Nc===t&&(Nc=0),li.gain.setTargetAtTime(.5,Vt.currentTime,.3)},speechSynthesis.speak(e),cs.last=e}function na(i,t=0){hm=i,Hh=t,Vt&&i&&ta<Vt.currentTime&&(ta=Vt.currentTime+.1),jo&&jo.gain.setTargetAtTime(i?.05:0,Vt.currentTime,.6)}var Ny=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[5,9,12],[7,11,14],[0,4,7]],Uy=[12,-1,16,19,-1,16,12,-1,14,-1,11,14,19,-1,-1,-1,16,-1,12,16,21,-1,19,-1,17,16,14,12,14,-1,-1,-1,12,-1,16,19,24,-1,19,16,17,-1,21,-1,19,17,16,14,11,-1,14,-1,19,-1,17,14,12,-1,7,-1,12,-1,-1,-1];function fm(){if(!Vt||!hm)return;let i=60/126/2,t=[0,2,0,-3,0][Hh],e=Hh===3;for(;ta<Vt.currentTime+.15;){let n=Oh%64,s=Ny[n>>3],r=ta,o=l=>261.6*2**((l+t-(e&&[4,9,11,16,21,23].includes((l%24+24)%24)?1:0))/12);if(n%4===0){zn("sine",120,45,r,.004,.4,.16,li);let l=s[0]-24;zn("triangle",o(l),o(l),r,.01,.32,.3,li)}if(n%4===2&&Dr(r,"highpass",5e3,7e3,.07,.003,.06,1,li),n%2){let l=s[(n>>1)%3];zn("sine",o(l),o(l),r,.004,.1,.16,li)}let a=Uy[n];a>=0&&Math.floor(Oh/64)%3!==2&&(zn("triangle",o(a),o(a),r,.008,.15,.32,li),zn("sine",o(a)*3,o(a)*3,r,.003,.03,.09,li)),Oh++,ta+=i}}var Fy="pjagaulfivafamhhiveg.supabase.co",Oy="sb_publishable_yck2tAKApEjVSJOJMVSXuQ_AGaNatuI",By={iceServers:[{urls:"stun:stun.l.google.com:19302"}]};function dm(i,t,e){let n="realtime:dino-ride-"+i,s,r=0,o=!1,a,l=500,c=!1,h=(f,d,m=n)=>{s&&s.readyState===1&&s.send(JSON.stringify({topic:m,event:f,payload:d,ref:String(++r),join_ref:"1"}))};function u(){s=new WebSocket(`wss://${Fy}/realtime/v1/websocket?apikey=${Oy}&vsn=1.0.0`);let f=s;s.onopen=()=>{h("phx_join",{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}}),clearInterval(a),a=setInterval(()=>h("heartbeat",{},"phoenix"),2e4)},s.onmessage=d=>{let m;try{m=JSON.parse(d.data)}catch{return}m.topic===n&&(m.event==="phx_reply"&&!o&&m.payload&&m.payload.status==="ok"?(o=!0,l=500,e(!0)):m.event==="broadcast"&&m.payload&&m.payload.payload?t(m.payload.payload):(m.event==="phx_error"||m.event==="phx_close")&&f.close())},s.onclose=()=>{f===s&&(clearInterval(a),o&&(o=!1),e(!1),c||(setTimeout(u,l),l=Math.min(l*1.7,6e3)))}}return u(),{send(f){o&&h("broadcast",{type:"broadcast",event:"m",payload:f})},get ready(){return o},kick(){s&&s.readyState>1&&(l=300)},close(){c=!0,s&&s.close()}}}function pm(i,t,e){let n,s,r=[];return{async signal(o){if(window.RTCPeerConnection)try{if(o.k==="offer"){try{n&&n.close()}catch{}r=[],s=null;let a=n=new RTCPeerConnection(By);n.ondatachannel=l=>{s=l.channel,s.onmessage=c=>{try{e(JSON.parse(c.data))}catch{}}},n.onicecandidate=l=>l.candidate&&a===n&&t({k:"ice",to:i,c:l.candidate.toJSON()}),await n.setRemoteDescription({type:"offer",sdp:o.sdp}),await n.setLocalDescription(await n.createAnswer()),t({k:"answer",to:i,sdp:a.localDescription.sdp});for(let l of r)await n.addIceCandidate(l);r=[]}else o.k==="ice"&&(n&&n.remoteDescription?await n.addIceCandidate(o.c):r.push(o.c))}catch(a){console.warn("rtc",a)}},send(o){return s&&s.readyState==="open"?(s.send(JSON.stringify(o)),!0):!1},get open(){return!!s&&s.readyState==="open"},close(){try{n&&n.close()}catch{}n=s=null}}}var Kt=i=>document.getElementById(i),Ns=new URLSearchParams(location.search),ky=["#ff8a3d","#2fb6c9"],se="title",In="drive",gn="run",mn=null,ee=0,tn=0,Mm=0,Zn=0;var We=[0,1].map(i=>({i,on:i===0,x:0,v:0,steer:0,input:0,roar:0,eggs:0,hop:0,slow:0,phone:null,mount:null,cam:new yn(68,16/9,.1,900)})),Pn=new vc({antialias:!1,powerPreference:"high-performance"}),Us=Math.min(devicePixelRatio||1,Ns.has("lo")?1:Math.min(1.5,Math.sqrt(23e5/(innerWidth*innerHeight))));Pn.shadowMap.enabled=!0;Pn.shadowMap.type=ws;Pn.shadowMap.autoUpdate=!1;Pn.toneMapping=Xn;Kt("stage").appendChild(Pn.domElement);var Sn=new lr;Sn.fog=new oo("#fff",40,320);var Oc=new Po(16777215,8947848,.5),Cn=new Lo(16777215,3),Sm=new O(.42,.36,-.83).normalize(),zy=new O(.58,.74,-.34).normalize();Cn.castShadow=!0;Cn.shadow.mapSize.set(2048,2048);Object.assign(Cn.shadow.camera,{left:-34,right:34,top:46,bottom:-40,near:1,far:210});Cn.shadow.bias=-4e-4;Cn.shadow.normalBias=.05;Cn.shadow.radius=3;Sn.add(Oc,Cn,Cn.target);var nf=new De({side:rn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{top:{value:new Rt},hor:{value:new Rt},sunC:{value:new Rt},star:{value:0},cov:{value:.5},sd:{value:Sm},uN:Ne.uN,uTime:Ne.uTime},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 top,hor,sunC,sd;uniform float star,cov,uTime;uniform sampler2D uN;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   float cl(vec2 p){return texture2D(uN,p*.045+uTime*.0006).r*.62+texture2D(uN,p*.13+vec2(uTime*.0011,0.)).r*.26+texture2D(uN,p*.5).r*.12;}
   void main(){vec3 d=normalize(v);float y=max(0.,d.y);float k=max(0.,dot(d,sd));vec3 c=mix(hor,top,pow(smoothstep(0.,.6,y),.7));c=mix(c,hor*1.12,exp(-y*11.)*.55);
   c+=sunC*(pow(k,6.)*.07+pow(k,40.)*.18+pow(k,420.)*1.1);c+=sunC*smoothstep(.99935,.99965,k)*9.;
   vec2 g=vec2(atan(d.x,-d.z)*70.,d.y*80.);vec2 i=floor(g);float r=h(i);c+=step(.97,r)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.2,.55,d.y)*star*1.4;
   vec2 p=d.xz/(y+.16);float n=cl(p),n2=cl(p+normalize(sd.xz+.001)*.28);float a=smoothstep(1.-cov-.02,1.-cov+.2,n+.06)*smoothstep(.03,.2,y);
   float lit=clamp(.62+(n-n2)*4.2,0.,1.);vec3 cc=mix(mix(hor,top,.55)*.62+.05,hor*.45+sunC*.27,lit);cc+=sunC*pow(k,9.)*(1.-a*.7)*.5;c=mix(c,cc,a*.94);
   gl_FragColor=vec4(c,1.);}`}),sa=new ue(new Wn(800,48,24),nf);sa.renderOrder=-10;sa.frustumCulled=!1;Sn.add(sa);var bm=(i,t)=>{let e=nf.uniforms;e.top.value.copy(i.top),e.hor.value.copy(i.hor),e.sunC.value.copy(i.sun),e.cov.value=i.cov,e.star.value=t},Hy=new Sr(Pn),ia=new lr,Gy=new ue(sa.geometry,nf);ia.add(Gy);{let i=new ue(new ys(790,40).rotateX(-Math.PI/2),new Ji);i.position.y=-12,ia.add(i),ia.userData.g=i}var Vy=[100,800,1300,1900,2500].map((i,t)=>{let e=Ko(i);return bm(e,0),ia.userData.g.material.color.copy(e.gnd).multiplyScalar(.55),Hy.fromScene(ia,.02,1,1e3).texture}),sf=new Ce;Sn.add(sf);var Ur=new Ce,Yh=[];{let e=[],n=[],s=[],r=new Rt("#54393a"),o=new Rt("#2a1c20"),a=new Rt(5,1.25,.14);for(let h=0;h<=60;h++)for(let u=0;u<=90;u++){let f=u/90*6.28318,d=h/60,m=24+d*d*120+d*90,v=Fn(Math.cos(f)*3+9+d,Math.sin(f)*3+9),g=Math.pow(Math.abs(Math.sin(f*9+v*6)),.7),x=150*Math.pow(1-d,1.25)+(v-.5)*34*d*(1.2-d)*2-g*9*d*(1.4-d)-(h===0?9:0);e.push(Math.cos(f)*m,x-12,Math.sin(f)*m);let _=r.clone().lerp(o,v*.8+g*.3),S=Xt(.8,.97,Math.sin(f*5+Fn(d*7,3)*3.4+1.2))*(1-Xt(.3,.85,d+v*.25));(S>.02||h<2)&&_.lerp(a,h<2?1:S),n.push(_.r,_.g,_.b)}for(let h=0;h<60;h++)for(let u=0;u<90;u++){let f=h*91+u;s.push(f,f+1,f+90+1,f+1,f+90+2,f+90+1)}let l=new Me;l.setAttribute("position",new kt(e,3)),l.setAttribute("color",new kt(n,3)),l.setIndex(s),l.computeVertexNormals();let c=new De({vertexColors:!0,side:ze,uniforms:{h:Ne.uSkyH},vertexShader:"varying vec3 c;varying float y;void main(){c=color;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;varying float y;uniform vec3 h;void main(){float g=max(0.,c.r-1.);gl_FragColor=vec4(mix(h,c,min(1.,.12+.8*smoothstep(-6.,75.,y)+g*.2)),1.);}"});{let h=l.attributes.color,u=l.attributes.normal;for(let f=0;f<h.count;f++)if(h.getX(f)<.5){let d=.3+Math.max(0,u.getX(f)*.55+u.getY(f)*.5+u.getZ(f)*.35)*1.15;h.setXYZ(f,h.getX(f)*d*1.5+.1,h.getY(f)*d*1.2+.035,h.getZ(f)*d*1.2+.025)}}Ur.add(new ue(l,c));for(let h=0;h<26;h++){let u=new Li(new _i({map:On.smoke,transparent:!0,depthWrite:!1,fog:!1,rotation:Math.random()*6}));Yh.push(u),Ur.add(u)}}sf.add(Ur);var Zh=class extends ri{constructor(){super(),this.needsSwap=!1}render(t,e,n){jy(n)}},Wy=new Ve(4,4,{type:Ke,samples:Ns.has("lo")?0:4}),Fr=new wc(Pn,Wy),wm=new Cr(new nt(256,256),.3,.7,1),rf=new Rr({uniforms:{tDiffuse:{value:null},uTime:Ne.uTime,ex:{value:1.75},two:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uTime,ex,two;
  vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=aces(c*ex);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.32);
  vec2 q=vUv;if(two>.5)q.x=fract(q.x*2.);q=q*2.-1.;c*=1.-dot(q,q)*.11;
  c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+uTime,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`});rf.material.toneMapped=!1;Fr.addPass(new Zh);Fr.addPass(wm);Fr.addPass(rf);var ra=700,Ds=new Do,of=[],Wh=0;{let i=new ii(1,1);Ds.index=i.index,Ds.attributes.position=i.attributes.position,Ds.attributes.uv=i.attributes.uv}var Bc=new Ni(new Float32Array(ra*4),4),Jh=new Ni(new Float32Array(ra*4),4);Ds.setAttribute("iA",Bc);Ds.setAttribute("iC",Jh);Ds.instanceCount=ra;var af=new ue(Ds,new De({transparent:!0,depthWrite:!1,uniforms:{t:{value:On.soft},s:{value:On.smoke},uBend:Ne.uBend,uCamZ:Ne.uCamZ},vertexShader:"attribute vec4 iA,iC;varying vec2 u;varying vec4 c;uniform vec2 uBend;uniform float uCamZ;void main(){u=uv;c=iC;vec3 w=iA.xyz;float d=max(0.,uCamZ-w.z);w.xy+=uBend*d*d;vec4 m=viewMatrix*vec4(w,1.);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 u;varying vec4 c;uniform sampler2D t,s;void main(){float k=c.a>1.?texture2D(s,u).a*(c.a-1.):pow(texture2D(t,u).a,1.4)*c.a;gl_FragColor=vec4(c.rgb,min(1.,k));}"}));for(let i=0;i<ra;i++)of.push({t:0});af.frustumCulled=!1;af.renderOrder=5;Sn.add(af);var Uc=new Rt;function Hn(i,t,e,n,s,r=5,o=5,a=1,l=0,c={}){for(let h=0;h<n;h++){let u=of[Wh];Uc.set(s[h%s.length]).multiplyScalar(c.glow||1),Object.assign(u,{T:(.5+Math.random()*.6)*(c.life||1),x:i+(Math.random()-.5),y:t,z:e,vx:(Math.random()-.5)*r*2,vy:Math.random()*o+(c.dust?.3:1),vz:(Math.random()-.5)*r-l,k:a*(.13+Math.random()*.2)*(c.dust?7:1),g:c.dust?1:11,dust:c.dust,r:Uc.r,gg:Uc.g,b:Uc.b,a:c.a||1}),u.t=u.T,Wh=(Wh+1)%ra}}function Xy(i){of.forEach((t,e)=>{if(t.t>0){t.t-=i,t.vy-=t.g*i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i;let n=Math.max(0,t.t/t.T),s=t.k*(t.dust?1.7-n:Math.min(1,n*2.5));Bc.setXYZW(e,t.x,t.y,t.z,s),Jh.setXYZW(e,t.r,t.gg,t.b,t.dust?1+n*.55*t.a:t.a*Math.min(1,n*3))}else Bc.setW(e,0)}),Bc.needsUpdate=Jh.needsUpdate=!0}var Xh=(i,t,e,n=0)=>{Hn(i,.15,t,e,["#e8f6f7","#bfe3e8","#ffffff"],4,8,.75,n),Hn(i,.2,t,Math.ceil(e/5),["#dcecee"],2.4,3,1.1,n,{dust:1,a:.8})};function lf(){Pn.setPixelRatio(Us),Pn.setSize(innerWidth,innerHeight),Fr.setPixelRatio(Us),Fr.setSize(innerWidth,innerHeight)}addEventListener("resize",()=>{Us=Math.min(Us,Math.sqrt(23e5/(innerWidth*innerHeight))),lf()});lf();var Or=Ns.get("code")||sessionStorage.dinoCode;/^[A-Z2-9]{5}$/.test(Or||"")||(Or=Array.from(crypto.getRandomValues(new Uint8Array(5)),i=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[i%31]).join(""));sessionStorage.dinoCode=Or;var us=new Map,ci=null;function Tm(){ci||(ci=dm(Or,kc,i=>{Kt("net").textContent=i?"":"\uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694",i&&ci.send({k:"tv"})}))}var cf=new URL("handle.html",location.href);cf.search="";cf.hash=Or;{let i=kp(0,"M");i.addData(cf.href),i.make();let t=i.getModuleCount(),e="";for(let n=0;n<t;n++)for(let s=0;s<t;s++)i.isDark(n,s)&&(e+=`M${s} ${n}h1v1h-1z`);Kt("qr").innerHTML=`<svg viewBox="-2 -2 ${t+4} ${t+4}" shape-rendering="crispEdges"><path fill="#fff" d="M-2-2h${t+4}v${t+4}h-${t+4}z"/><path fill="#1d2a22" d="${e}"/></svg>`}function kc(i,t){if(!i||typeof i.id!="string"||i.id.length>16)return;let e=us.get(i.id);if(i.k==="hello"){if(!e){let n=[...us.values()].filter(r=>wi()-r.seen<6e3).map(r=>r.slot),s=[0,1].find(r=>!n.includes(r));if(s===void 0){ci.send({k:"full",to:i.id});return}for(let[r,o]of us)o.slot===s&&(o.rtc.close(),us.delete(r));e={id:i.id,slot:s,seen:wi(),at:-1},e.rtc=pm(i.id,r=>ci.send(r),r=>kc({...r,id:e.id},!0)),us.set(i.id,e),He.join()}e.seen=wi(),ci.send({k:"welcome",to:i.id,slot:e.slot,phase:se,mode:In,kind:gn}),hf();return}if(!e){i.k==="s"&&wi()-(kc.t||0)>800&&(kc.t=wi(),ci.send({k:"who",to:i.id}));return}if(e.seen=wi(),i.k==="offer"||i.k==="ice"&&i.to==="tv")e.rtc.signal(i);else if(i.k==="s"){let n=+i.v,s=+i.n;Number.isFinite(n)&&(s>e.at||s<e.at-200)&&(e.at=s,We[e.slot].input=Ze(n,-1,1),i.r&&(We[e.slot].want=1))}else i.k==="go"&&(se==="lobby"||se==="end")&&((i.kind==="run"||i.kind==="fly")&&(gn=i.kind),Em(gn),la())}var wi=()=>performance.now(),Fs=()=>[...us.values()].filter(i=>wi()-i.seen<6e3),uf=i=>{for(let t of Fs())t.rtc.send(i);ci&&ci.send(i)};setInterval(()=>{if(!ci)return;let i=Fs();for(let t of us.values())wi()-t.seen>6e3&&(We[t.slot].input=0);se==="lobby"&&hf(),i.length&&ci.send({k:"st",phase:se,mode:In,kind:gn})},2500);var oa=i=>{for(let t of document.querySelectorAll(".screen"))t.classList.toggle("on",t.id===i);document.body.dataset.phase=se,document.activeElement&&document.activeElement.blur()};function Em(i){gn=i;for(let t of document.querySelectorAll("[data-kind]"))t.setAttribute("aria-pressed",t.dataset.kind===i)}document.querySelectorAll("[data-kind]").forEach(i=>i.onclick=()=>{ea(),Em(i.dataset.kind)});function Am(){let i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&!Ns.has("nofs")&&i.requestFullscreen().catch(()=>{})}Kt("bDrive").onclick=()=>{ea(),Am(),Tm(),In="drive",se="lobby",oa("lobby"),hf()};Kt("bChair").onclick=()=>{ea(),Am(),In="chair",la()};Kt("bGo").onclick=()=>{ea(),la()};Kt("bBack").onclick=()=>aa();Kt("bAgain").onclick=()=>la();Kt("bHome").onclick=()=>aa();function hf(){let i=Fs();[0,1].forEach(t=>{let e=i.find(n=>n.slot===t);Kt("seat"+t).classList.toggle("in",!!e),Kt("seat"+t).querySelector("b").textContent=e?"\uC900\uBE44\uB410\uC5B4\uC694":t?"\uB450 \uBC88\uC9F8 \uD578\uB4DC\uD3F0":"\uCCAB \uBC88\uC9F8 \uD578\uB4DC\uD3F0"}),Kt("bGo").textContent=i.length?"\uCD9C\uBC1C!":"\uD0A4\uBCF4\uB4DC\uB85C \uD574 \uBCF4\uAE30"}function aa(){se="title",na(!1),Rm("run"),ee=24,oa("title"),uf({k:"st",phase:se,mode:In,kind:gn})}function Rm(i){mn&&(Sn.remove(mn.root),mn.dispose()),mn=lm(i,In),Sn.add(mn.root),We.forEach(t=>{t.mount&&Sn.remove(t.mount),t.mount=Cc(i,ky[t.i]),Sn.add(t.mount),Object.assign(t,{x:0,v:0,steer:0,eggs:0,roar:0,hop:0,slow:0})})}function la(){let i=Fs();We[0].on=In==="chair"||!i.length||i.some(t=>t.slot===0),We[1].on=In==="drive"&&i.some(t=>t.slot===1),Rm(gn),ee=0,tn=0,Zn=0,se="count",Mm=wi(),Hc=9,Qh="",oa("hud"),Kt("hud").classList.toggle("two",We[0].on&&We[1].on),Gi=0,Cm(),Kt("ask").className="",$h=0,Kh={},Yy=0,Kt("cue").className="",Kt("name").className="",na(!0,0),uf({k:"st",phase:"ride",mode:In,kind:gn})}function qy(){se="end",He.fanfare(),Kt("endN").textContent=Gi,Kt("ask").className="",oa("end"),cs(Gi?`\uB3C4\uCC29! \uC54C\uC744 \uBAA8\uB450 ${Gi}\uAC1C \uBAA8\uC558\uC5B4\uC694. \uC815\uB9D0 \uC798\uD588\uC5B4\uC694!`:"\uB3C4\uCC29! \uC815\uB9D0 \uC798\uD588\uC5B4\uC694!",3),setTimeout(()=>se==="end"&&na(!1),6e3),uf({k:"st",phase:se,mode:In,kind:gn})}var Gi=0,$h=0,Kh={},Yy=0,Zy=["\uD558\uB098","\uB458","\uC14B","\uB137","\uB2E4\uC12F","\uC5EC\uC12F","\uC77C\uACF1","\uC5EC\uB35F","\uC544\uD649","\uC5F4"],zc=(i,t=1)=>`<svg viewBox="0 0 40 50" style="--k:${t}"><path fill="${i}" stroke="#1d2a22" stroke-width="2.5" d="M20 3c9 0 16 14 16 26a16 17 0 0 1-32 0C4 17 11 3 20 3z"/></svg>`;Kt("tray").innerHTML="<i></i>".repeat(10);function Cm(i){let t=Gi===0?0:(Gi-1)%10+1,e=Kt("tray").children;if(t<=1)for(let s of e)s.innerHTML="";i&&(e[t-1].innerHTML=zc(i)),Kt("num").textContent=t||"",Kt("num").classList.remove("bump"),Kt("num").offsetWidth,Kt("num").classList.add("bump");let n=Math.floor(Gi/10);Kt("baskets").innerHTML='<svg viewBox="0 0 50 40"><path d="M9 18a16 15 0 0 1 32 0" fill="none" stroke="#fff6df" stroke-width="4"/><path d="M3 17h44l-6 21H9z" fill="#d08a45" stroke="#fff6df" stroke-width="3"/><text x="25" y="33" text-anchor="middle" font-size="15" fill="#fff6df">10</text></svg>'.repeat(n)}function Jy(i,t){Gi++,Cm(i.c);let e=(Gi-1)%10;if(i.ask!==void 0){let n=i.ask+"/"+t.i;Kh[n]||(Kh[n]=1,cs(i.say,3),Kt("ask").className="",i.ok&&(He.join(),Hn(i.x,3.5+Im(),-i.s-2,40,["#ffe066","#fff",i.c],7,7,1.7,tn),t.roar=Math.max(t.roar,.6)))}else cs(e===9?"\uC5F4! \uC5F4 \uAC1C \uBAA8\uC558\uC5B4\uC694!":Zy[e],1);e===9&&He.fanfare()}function $y(){let i=mn.asks[$h];if(i){if(ee>i.s-46&&i.on!==1){i.on=1;let t=i.t==="count"?zc(i.c).repeat(i.n):i.t==="color"?zc(i.c):zc(i.c,i.t==="big"?1.25:.55);Kt("askP").innerHTML=t,Kt("askT").textContent=i.text,Kt("ask").className="on",cs(i.say,3)}ee>i.s+4&&(Kt("ask").className="",$h++)}}var Nr={};addEventListener("keydown",i=>{i.repeat||(Nr[i.code]=1,i.code==="Space"&&se==="ride"&&(We[0].want=1,i.preventDefault()),i.code==="KeyS"&&se==="ride"&&(We[1].want=1),i.code==="Escape"&&se!=="title"&&aa())});addEventListener("keyup",i=>Nr[i.code]=0);var Hc=9,Qh="",jh=0,qh=0,mm=0,gm={L:["\uC67C\uCABD\uC73C\uB85C \uAE30\uC6B8\uC5EC\uC694","\uC67C\uCABD\uC73C\uB85C!"],R:["\uC624\uB978\uCABD\uC73C\uB85C \uAE30\uC6B8\uC5EC\uC694","\uC624\uB978\uCABD\uC73C\uB85C!"],U:["\uB4A4\uB85C \uC816\uD600\uC694","\uC62C\uB77C\uAC04\uB2E4!"],D:["\uC55E\uC73C\uB85C \uC219\uC5EC\uC694","\uB0B4\uB824\uAC04\uB2E4!"],S:["\uD754\uB4E4\uD754\uB4E4","\uD754\uB4E4\uD754\uB4E4!"]};function Pm(i,t){if(Ne.uTime.value=t,se==="count"){let u=3-Math.floor((wi()-Mm)/900);u!==Hc&&(Hc=u,Kt("count").textContent=u>0?u:u===0?"\uCD9C\uBC1C!":"",Kt("count").classList.remove("pop"),Kt("count").offsetWidth,Kt("count").classList.add("pop"),u>=0&&(u?He.cue():(He.roar(),We.forEach(f=>f.roar=1)))),u<0&&(se="ride",Kt("count").textContent="")}let e=se==="ride"||se==="count"&&Hc<=0,n=am(mn.track,ee+8),s=We.some(u=>u.on&&u.slow>0),r=e?rm*(s?.72:1)*(1+n.y*-.14)*(gn==="fly"?1.06:1):se==="title"?5:0;tn=Se(tn,r,1-Math.exp(-i*1.4)),ee>kn-26&&se!=="title"&&(tn=Math.min(tn,Math.max(0,(kn-3-ee)*.7))),ee+=tn*i,se==="title"&&ee>200&&(ee=24),se==="ride"&&ee>kn-4.5&&qy();let o=Ne.uBend.value,a=1-Math.exp(-i*1.8),l=n.x*.0011+Math.sin(ee*.006)*12e-5,c=n.y*65e-5-16e-5;if(o.x=Se(o.x,l,a),o.y=Se(o.y,c,a),Zn=Math.max(Zn*Math.exp(-i*4),n.sh*.3*(se==="ride"?1:0)),se==="ride"&&$y(),In==="chair"&&se==="ride"){let u=n.cur,f=u?u.t+u.s:"";f!==Qh&&(Qh=f,u?(Kt("cueT").textContent=gm[u.t][0],Kt("cue").className="on "+u.t,He.cue(),cs(gm[u.t][1],2)):Kt("cue").className="")}let h=ls(ee);if(qh+=i*tn*.62,gn!=="fly"&&qh>Math.PI&&(qh-=Math.PI,se==="ride"&&(h[2]>.5?He.splash(.3):He.step(.8)),tn>6&&We.forEach(u=>{if(!u.on)return;let f=u.x+(Math.random()<.5?-.8:.8);h[2]>.5?Xh(f,-ee-1.8,12,tn):Hn(f,.15,-ee-1.2,3,[Ko(ee).path.clone().multiplyScalar(1.5)],1.6,.8,.9,tn*.75,{dust:1,a:.55})})),se==="ride"){let u=h.indexOf(Math.max(...h));u!==mm&&(mm=u,na(!0,u))}for(let u of We){if(!u.on)continue;let f=u.input;if(u.i===0?f+=(Nr.ArrowRight?1:0)-(Nr.ArrowLeft?1:0):f+=(Nr.KeyD?1:0)-(Nr.KeyA?1:0),f=Ze(f,-1,1),se!=="ride")u.steer=Se(u.steer,f,1-Math.exp(-i*9)),u.x=Se(u.x,0,1-Math.exp(-i));else if(In==="chair"){let d=Ze(Dc(ee+2),-7,7),m=(d-u.x)*2.5;u.steer=Se(u.steer,Ze(m/9+n.x*.7,-1,1),1-Math.exp(-i*4)),u.x+=m*i}else u.steer=Se(u.steer,f,1-Math.exp(-i*11)),u.v=Se(u.v,u.steer*11.5,1-Math.exp(-i*7)),u.x=Ze(u.x+u.v*i,-8.2,8.2),Math.abs(u.x)>8.1&&(u.v=0);if(u.want&&(u.want=0,u.roar<.25&&se==="ride")){u.roar=1,u.hop<=0&&(u.hop=1),He.roar();for(let d of mn.dinos)Math.abs(d.s-ee-25)<45&&(d.wow=1.4)}if(u.roar=Math.max(0,u.roar-i*1.3),u.hop=Math.max(0,u.hop-i*1.7),u.slow=Math.max(0,u.slow-i),se==="ride"){for(let d of mn.eggs)if(!(d.got[u.i]||d.s>ee+4.2||d.s<ee-1)&&Math.abs(d.x-u.x)<2.7){d.got[u.i]=1,u.eggs++,He.egg(),Jy(d,u),Hn(d.x,xm(d.s,u),-d.s,10,["#ffe680","#ffffff",d.c],4,4,.7,tn,{glow:2.4});let m=Fs().find(v=>v.slot===u.i);m&&m.rtc.send({k:"egg",n:u.eggs})}}}if(se==="ride")for(let u of mn.things){let f=u.s-ee;if(u.t==="boulder"&&!u.go&&f<48&&(u.go=1,u.v=0),u.t==="boulder"&&u.go&&u.m&&(u.v-=24*i,u.m.position.y+=u.v*i,u.m.position.x-=u.d*(u.m.position.y>1.3?1.5:7)*i,u.m.rotation.z+=u.d*3*i,u.m.position.y<1.2&&(u.m.position.y=1.2,u.v<-8?(Zn=1,He.thud(),Hn(u.m.position.x,.5,u.m.position.z,12,["#c99a6c","#b0794e"],4,2,2.2,0,{dust:1}),u.v=-u.v*.3):u.v=0)),u.t==="burst"&&!u.done&&f<34){u.done=1,Zn=1,He.thud();let d=(u.s*7|0)%2?17.5:-17.5;Hn(d,0,-u.s,60,["#ffc04a","#ff6a1a","#ff3a10"],4,15,2.6,0,{glow:5,life:1.5})}if(!(u.done||f>2.4||f<-3)){if(u.t==="puddle"||u.t==="splash"&&u.x===0){if(u.done=1,gn!=="fly"){Zn=.8,He.splash();for(let d of We)if(d.on)for(let m of[-1,1])Xh(d.x+m*1.6,-ee-3.4,34,tn)}continue}if(u.x===0&&u.t==="cloud"){u.done=1,Zn=.5,He.puff();continue}for(let d of We)if(d.on&&!u["h"+d.i]&&Math.abs(d.x-u.x)<1.9){u["h"+d.i]=1,In==="drive"&&(d.slow=.8);let m=Fs().find(v=>v.slot===d.i);m&&m.rtc.send({k:"bump"}),u.t==="bush"?(He.rustle(),Zn=.5,Hn(u.x,1,-u.s-1,26,["#4f7a2c","#6d9438","#38591f"],5,6,1.1,tn)):u.t==="splash"?(He.splash(.8),Xh(u.x,-u.s-1,50,tn)):u.t==="rockhit"?(He.egg(),Hn(u.x,1,-u.s-1,30,["#ff8a4a","#ffd08a"],5,6,1,tn,{glow:3})):(He.puff(),Hn(u.x,5,-u.s-1,10,["#fff"],3,2,2,tn,{dust:1})),u.m&&u.t!=="cloud"&&(u.m.visible=!1)}}}for(let u of mn.dinos){let f=-u.g.position.z,d=f-ee,m=d>-14&&d<230;if(u.g.visible=m,!m)continue;if(u.act==="rex"){Qy(u,d,i,t);continue}let v=0;if(u.wow>0&&(u.wow-=i,v=Math.sin(Math.min(1,u.wow)*Math.PI)),u.walk&&se!=="title"&&d<130){let g=u.g.rotation.y;u.g.position.x=u.x>0?Math.max(11.5*Math.max(.7,u.g.scale.x),u.g.position.x-Math.sin(g)*u.walk*i):Math.min(-11.5*Math.max(.7,u.g.scale.x),u.g.position.x-Math.sin(g)*u.walk*i),u.name==="\uD504\uD14C\uB77C\uB178\uB3C8"&&(u.g.position.x=u.x),u.g.position.z-=Math.cos(g)*u.walk*i}u.g.position.y=u.act==="party"?Math.abs(Math.sin(t*4+u.x))*(se==="end"?.9:.15):(u.y??tf(u))+v*.5+(u.name==="\uD504\uD14C\uB77C\uB178\uB3C8"?Math.sin(t+u.s)*.8:0),u.g.userData.anim(t+u.s,u.gait,v),u.label&&!u.said&&d<52&&se==="ride"&&(u.said=1,Lm(u.name))}jh>0&&(jh-=i)<=0&&(Kt("name").className=""),mn.eggs.forEach(u=>{Math.abs(u.s-ee)<140&&(u.g.position.y=xm(u.s,We[0])+Math.sin(t*3+u.s)*.15,u.g.rotation.y=t*1.5+u.s)});for(let u of mn.secs){if(u.visible=u.userData.s1>ee-12&&u.userData.s0<ee+330,!u.visible)continue;let f=u.userData.s0-ee;for(let d of u.children){let m=d.userData;if(!m.inst)continue;m.near&&(d.visible=f<m.near),d.castShadow=m.cast&&f<78;let v=f>62&&m.hi.userData.low||m.hi;d.geometry!==v&&(d.geometry=v)}}se==="end"&&Math.random()<i*5&&Hn((Math.random()-.5)*16,5+Math.random()*4,-kn-12,18,["#ff6b6b","#ffe066","#4dabf7","#69db7c","#fff"],6,6,1.6),h[3]>.4&&Math.random()<i*14&&Hn((Math.random()-.5)*40,.5,-ee-10-Math.random()*40,1,["#ffb04a","#ff7a1f"],1,9,.5,0,{glow:5,life:2}),Xy(i),fm()}var tf=i=>Math.abs(i.g.position.x)>12?Math.min(3,Ky(i)):0,Ky=i=>Qo(i.g.position.x,-i.g.position.z),Im=()=>gn==="fly"?3.9:0,xm=(i,t)=>gn==="fly"?5.6:1.7,_m={\uD2B8\uB9AC\uCF00\uB77C\uD1B1\uC2A4:["\uBFD4\uC774 \uC138 \uAC1C","\uBFD4\uC774 \uD558\uB098, \uB458, \uC14B!"],\uBE0C\uB77C\uD0A4\uC624\uC0AC\uC6B0\uB8E8\uC2A4:["\uBAA9\uC774 \uAE38\uC5B4\uC694","\uBAA9\uC774 \uC544\uC8FC\uC544\uC8FC \uAE38\uC5B4\uC694."],\uD30C\uB77C\uC0AC\uC6B0\uB864\uB85C\uD478\uC2A4:["\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF","\uBA38\uB9AC\uC5D0 \uAE34 \uBCCF\uC774 \uC788\uC5B4\uC694."],\uC2A4\uD14C\uACE0\uC0AC\uC6B0\uB8E8\uC2A4:["\uB4F1\uC5D0 \uBF08\uD310","\uB4F1\uC5D0 \uBFB0\uC871\uBFB0\uC871 \uBF08\uD310\uC774 \uC788\uC5B4\uC694."],\uD504\uD14C\uB77C\uB178\uB3C8:["\uD558\uB298\uC744 \uB0A0\uC544\uC694","\uD558\uB298\uC744 \uD6E8\uD6E8 \uB0A0\uC544\uC694."],\uC548\uD0AC\uB85C\uC0AC\uC6B0\uB8E8\uC2A4:["\uAF2C\uB9AC \uBC29\uB9DD\uC774","\uAF2C\uB9AC\uC5D0 \uB2E8\uB2E8\uD55C \uBC29\uB9DD\uC774\uAC00 \uC788\uC5B4\uC694."],\uD50C\uB808\uC2DC\uC624\uC0AC\uC6B0\uB8E8\uC2A4:["\uBB3C\uC5D0\uC11C \uD5E4\uC5C4\uCCD0\uC694","\uBB3C\uC5D0\uC11C \uCCA8\uBC99\uCCA8\uBC99 \uD5E4\uC5C4\uCCD0\uC694."],\uD2F0\uB77C\uB178\uC0AC\uC6B0\uB8E8\uC2A4:["\uC774\uBE68\uC774 \uCEE4\uC694","\uC774\uBE68\uC774 \uCEE4\uB2E4\uB798\uC694. \uC6B0\uB9AC\uB3C4 \uD06C\uC544\uC559!"]};function Lm(i){Kt("nameT").textContent=i,Kt("factT").textContent=_m[i][0],Kt("name").className="on",jh=5,cs(`${i}! ${_m[i][1]}`,2)}function Qy(i,t,e,n){if(se==="title"){i.g.visible=!1;return}if(i.t??=0,t<75&&!i.go&&(i.go=1,Lm(i.name)),!i.go){i.g.rotation.y=1.1,i.g.position.y=tf(i),i.g.userData.anim(n,0);return}i.t+=e;let s=i.t,r=i.g.position,o=i.ld=Se(i.ld??t,s<11?25:95,1-Math.exp(-e*(s<11?1.1:.35)));r.z=-(ee+o),r.x=Se(r.x,s<11?11.8:34,1-Math.exp(-e*.7)),r.y=tf(i)*.5;let a=s>2&&s<3.6||s>7&&s<8.4?1:0;i.r=Se(i.r||0,a,1-Math.exp(-e*7)),a&&!i.was&&(He.roar(1),Zn=1.1),i.was=a,i.g.rotation.y=Se(i.g.rotation.y,s<11?a?2.1:.25:-.5,1-Math.exp(-e*3)),i.g.userData.anim(n,1.7,i.r);let l=Math.floor(n*5*1.7/Math.PI);l!==i.st&&s<11&&(i.st=l,He.thud(),Zn=Math.max(Zn,.35),Hn(r.x,.4,r.z,4,["#7a625c"],2.5,1,2.2,0,{dust:1}))}var ef=0,vm=-1;function Dm(i,t){let e=Ko(ee),n=ls(ee);bm(e,n[4]),Ne.uSkyT.value.copy(e.top),Ne.uSkyH.value.copy(e.hor),Ne.uSunC.value.copy(e.sun),Oc.color.copy(e.hor),Oc.groundColor.copy(e.gnd),Oc.intensity=.8,Cn.color.copy(e.sun),Cn.intensity=e.si,Sn.fog.color.copy(e.hor).lerp(e.top,.12),Sn.fog.far=e.fog,Sn.fog.near=e.fog*.1;let s=n.indexOf(Math.max(...n));s!==vm&&(vm=s,Sn.environment=Vy[s]),Sn.environmentIntensity=e.env,Cn.target.position.set(0,0,-ee-32),Cn.position.copy(Cn.target.position).addScaledVector(zy,95),Cn.target.updateMatrixWorld(),sf.position.z=-ee,Ur.visible=n[3]>.01||ee>1590&&ee<1700,Ur.position.set(-60-tM(),6,-480),Ur.visible&&Yh.forEach((o,a)=>{let l=(a/Yh.length+t*.012)%1,c=1-Xt(0,.28,l);o.position.set(l*l*150+Math.sin(a*2.4)*12*l,140+l*210,Math.cos(a*1.7)*10),o.scale.setScalar(46+l*150),o.material.color.setRGB(.2+c*1.5,.15+c*.42,.15+c*.1),o.material.opacity=Math.min(1,l*9)*(1-l)*.95}),Ne.uCamZ.value=-ee,ef+=i*tn*.62;for(let o of mn.eggs)o.near=Math.abs(o.s-ee-60)<75;Nm=t;let r=We.filter(o=>o.on).length>1;rf.uniforms.two.value=r?1:0,wm.strength=.26+n[3]*.22,Fr.render(i)}var Nm=0;function jy(i){let t=Nm,e=We.filter(o=>o.on),n=i.width,s=i.height,r=e.length>1;for(let o of We)o.mount.visible=!1;e.forEach((o,a)=>{let l=gn==="fly",c=l?Math.sin(t*3.2)*.16:Math.abs(Math.sin(ef))*.15*Math.min(1,tn/8),h=Math.sin(Math.min(1,o.hop)*Math.PI)*1.7,u=Im()+c+h,f=o.mount;f.visible=!0,f.position.set(o.x,u,-ee),f.rotation.set(0,-o.steer*.1,-o.steer*(l?.2:.06)),f.userData.anim(t,o.steer,o.roar,ef);let d=o.cam,m=Zn*.13;d.aspect=(r?n/2:n)/s,d.fov=d.aspect<1.1?80:64,d.near=.12,d.far=1e3,d.updateProjectionMatrix(),d.position.set(o.x+Math.sin(t*47)*m,u+3.86+Math.sin(t*53+1)*m-c*.5,-ee+.42),d.rotation.order="YXZ",d.rotation.set(-.15+Ne.uBend.value.y*120+o.roar*.04,-o.steer*.07-Ne.uBend.value.x*70,-o.steer*(l?.13:.05)-Ne.uBend.value.x*105+Math.sin(t*31)*m*.22),d.updateMatrixWorld(),sa.position.copy(d.position),Ne.uSunV.value.copy(Sm).transformDirection(d.matrixWorldInverse);for(let v of mn.eggs)v.g.visible=v.near&&!v.got[o.i];Pn.shadowMap.needsUpdate=a===0,i.scissorTest=r,i.viewport.set(r?a*n/2:0,0,r?n/2:n,s),i.scissor.copy(i.viewport),Pn.setRenderTarget(i),Pn.autoClear=!0,Pn.render(Sn,d),f.visible=!1}),i.scissorTest=!1,i.viewport.set(0,0,n,s)}var tM=()=>Ne.uBend.value.x*6e4,ym=0,Fc=0,Um=0;function Fm(i){requestAnimationFrame(Fm);let t=(i-ym)/1e3;if(ym=i,Ns.has("hold"))return;let e=Math.min(.05,t||.016);Pm(e,i/1e3),Dm(e,i/1e3),Um++,!document.hidden&&t<.5&&(Fc=Fc*.97+(t>.024?1:0)*.03,Fc>.6&&Us>.55&&(Us*=.82,lf(),Fc=0))}var eM,Om=async()=>{try{eM=await navigator.wakeLock.request("screen")}catch{}};document.addEventListener("visibilitychange",()=>document.visibilityState==="visible"&&Om());Om();(Ns.has("debug")||Ns.has("hold"))&&(window.G={get ready(){return Bm},riders:We,phones:us,get s(){return ee},set s(i){ee=i},get phase(){return se},set phase(i){se=i},get course(){return mn},get frames(){return Um},get ratio(){return Us},code:Or,start:la,title:aa,live:Fs,connect:Tm,set mode(i){In=i},set kind(i){gn=i},step(i,t=.033,e=!0){for(let n=0;n<i;n++)G.T=(G.T||10)+t,Pm(t,G.T);e&&Dm(t,G.T)},show:oa,info:()=>Pn.info.render});document.fonts&&document.fonts.load("40px Jua","\uAC00").catch(()=>{});(async()=>{let i=[...Qp.map(t=>()=>jp(t)),...om,()=>Cc("run","#fff"),()=>Cc("fly","#fff")];for(let t=0;t<i.length;t++)i[t](),Kt("load").firstElementChild.style.transform=`scaleX(${(t+1)/i.length})`,await new Promise(e=>setTimeout(e));aa(),Kt("load").remove(),Bm=!0,requestAnimationFrame(Fm)})();var Bm=!1;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
