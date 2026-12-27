var fx=0,Zp=1,dx=2;var wa=1,px=2,Vo=3,Ps=0,Xn=1,Gt=2,nr=0,Wo=1,ir=2,Kp=3,Jp=4,mx=5;var Ea=100,gx=101,xx=102,vx=103,_x=104,yx=200,Mx=201,bx=202,Sx=203,jp=204,Qp=205,wx=206,Ex=207,Tx=208,Ax=209,Rx=210,Cx=211,Ix=212,Px=213,zx=214,hu=0,uu=1,fu=2,bo=3,du=4,pu=5,mu=6,gu=7,Gu=0,Lx=1,Dx=2,Xi=0,Sc=1,wc=2,Ec=3,Ta=4,Tc=5,Ac=6,Rc=7,Bp="attached",Nx="detached",em=300,sr=301,Nr=302,Cc=303,Ic=304,ls=1e3,Gi=1001,xu=1002,on=1003,Vu=1004;var tm=1005;var yn=1006,Fx=1007;var Ci=1008;var On=1009,nm=1010,im=1011,qo=1012,Wu=1013,fs=1014,Hn=1015,Cn=1016,qu=1017,Xu=1018,Aa=1020,sm=35902,rm=35899,am=1021,om=1022,Gn=1023,As=1026,zs=1027,rr=1028,Yu=1029,Fr=1030,$u=1031;var Zu=1033,Pc=33776,zc=33777,Lc=33778,Dc=33779,Ku=35840,Ju=35841,ju=35842,Qu=35843,ef=36196,tf=37492,nf=37496,sf=37488,rf=37489,Nc=37490,af=37491,of=37808,lf=37809,cf=37810,hf=37811,uf=37812,ff=37813,df=37814,pf=37815,mf=37816,gf=37817,xf=37818,vf=37819,_f=37820,yf=37821,Mf=36492,bf=36494,Sf=36495,wf=36283,Ef=36284,Fc=36285,Tf=36286,Ux=2200,Bx=2201,kx=2202,Hl=2300,vu=2301,lu=2302,kp=2303,ha=2400,ua=2401,Gl=2402,Af=2500,Ox=2501;var Hx=3200;var Uc=0,Gx=1,ar="",hn="srgb",Vl="srgb-linear",Wl="linear",Ht="srgb";var cu=7680;var Vx=519,Wx=512,qx=513,Xx=514,lm=515,Yx=516,$x=517,cm=518,hm=519,um=35044,Bc=35048;var fm="300 es",Vi=2e3,Ir=2001;function zy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ly={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ly.Float16Array=Float16Array);function Dy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zx(){let n=So("canvas");return n.style.display="block",n}var gg={},wo=null;function ql(...n){let e="THREE."+n.shift();wo?wo("log",e,...n):console.log(e,...n)}function Kx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Kx(n);let e="THREE."+n.shift();if(wo)wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=Kx(n);let e="THREE."+n.shift();if(wo)wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wi(...n){let e=n.join(" ");e in gg||(gg[e]=!0,je(...n))}function Jx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jx={[hu]:hu,[fu]:mu,[du]:du,[bo]:pu,[uu]:uu,[mu]:fu,[gu]:gu,[pu]:bo},cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ap=Math.PI/180,Xl=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function Ny(n,e){return(n%e+e)%e}function op(n,e,t){return(1-t)*n+t*e}function Rf(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function e1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||o!==u||c!==d||h!==p){let m=o*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,l=Math.sin(l*b)/E,o=o*g+u*l,c=c*g+d*l,h=h*g+p*l,f=f*g+v*l}else{o=o*g+u*l,c=c*g+d*l,h=h*g+p*l,f=f*g+v*l;let b=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=b,c*=b,h*=b,f*=b}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=l*p+h*f+o*d-c*u,e[t+1]=o*p+h*u+c*f-l*d,e[t+2]=c*p+h*d+l*u-o*f,e[t+3]=h*p-l*f-o*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),u=o(i/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],f=t[10],u=i+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),h=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+o*c+a*f-l*h,this.y=i+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lp.copy(this).projectOnVector(e),this.sub(lp)}reflect(e){return this.sub(lp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lp=new I,xg=new Bt,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],b=s[1],E=s[4],S=s[7],y=s[2],_=s[5],x=s[8];return r[0]=a*v+l*b+o*y,r[3]=a*m+l*E+o*_,r[6]=a*g+l*S+o*x,r[1]=c*v+h*b+f*y,r[4]=c*m+h*E+f*_,r[7]=c*g+h*S+f*x,r[2]=u*v+d*b+p*y,r[5]=u*m+d*E+p*_,r[8]=u*g+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(l*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*o)*v,e[5]=(s*r-l*t)*v,e[6]=d*v,e[7]=(i*o-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cp.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cp.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cp=new dt,vg=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fy(){let n={enabled:!0,workingColorSpace:Vl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ht&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(s.r=Mo(s.r),s.g=Mo(s.g),s.b=Mo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ar?Wl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vl]:{primaries:e,whitePoint:i,transfer:Wl,toXYZ:vg,fromXYZ:_g,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Ht,toXYZ:vg,fromXYZ:_g,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Ct=Fy();function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var no,_u=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{no===void 0&&(no=So("canvas")),no.width=e.width,no.height=e.height;let s=no.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=no}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ks(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ks(t[i]/255)*255):t[i]=Ks(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uy=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(hp(s[a].image)):r.push(hp(s[a]))}else r=hp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var By=0,up=new I,Un=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=yn,a=Ci,l=Gn,o=On,c=n.DEFAULT_ANISOTROPY,h=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=Ls(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(up).x}get height(){return this.source.getSize(up).y}get depth(){return this.source.getSize(up).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case xu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case xu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=em;Un.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],p=o[9],v=o[2],m=o[6],g=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(d+1)/2,y=(g+1)/2,_=(h+u)/4,x=(f+v)/4,w=(p+m)/4;return E>S&&E>y?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=_/i,r=x/i):S>y?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=w/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=x/r,s=w/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yu=class extends cs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends yu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Js=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mu=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,o,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,h,f,u,d,p,v,m)}set(e,t,i,s,r,a,l,o,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),a=1/io.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=l*h,v=l*f;t[0]=o*h,t[4]=-o*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-l*o,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,d=o*f,p=c*h,v=c*f;t[0]=u+v*l,t[4]=p*l-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=d*l-p,t[6]=v+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,d=o*f,p=c*h,v=c*f;t[0]=u-v*l,t[4]=-a*f,t[8]=p+d*l,t[1]=d+p*l,t[5]=a*h,t[9]=v-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=l*h,v=l*f;t[0]=o*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=o*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,d=a*c,p=l*o,v=l*c;t[0]=o*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*o,d=a*c,p=l*o,v=l*c;t[0]=o*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=l*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ky,e,Oy)}lookAt(e,t,i){let s=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),wr.crossVectors(i,wi),wr.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),wr.crossVectors(i,wi)),wr.normalize(),Ah.crossVectors(wi,wr),s[0]=wr.x,s[4]=Ah.x,s[8]=wi.x,s[1]=wr.y,s[5]=Ah.y,s[9]=wi.y,s[2]=wr.z,s[6]=Ah.z,s[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],b=i[3],E=i[7],S=i[11],y=i[15],_=s[0],x=s[4],w=s[8],R=s[12],C=s[1],P=s[5],D=s[9],z=s[13],N=s[2],U=s[6],G=s[10],H=s[14],K=s[3],O=s[7],Y=s[11],ie=s[15];return r[0]=a*_+l*C+o*N+c*K,r[4]=a*x+l*P+o*U+c*O,r[8]=a*w+l*D+o*G+c*Y,r[12]=a*R+l*z+o*H+c*ie,r[1]=h*_+f*C+u*N+d*K,r[5]=h*x+f*P+u*U+d*O,r[9]=h*w+f*D+u*G+d*Y,r[13]=h*R+f*z+u*H+d*ie,r[2]=p*_+v*C+m*N+g*K,r[6]=p*x+v*P+m*U+g*O,r[10]=p*w+v*D+m*G+g*Y,r[14]=p*R+v*z+m*H+g*ie,r[3]=b*_+E*C+S*N+y*K,r[7]=b*x+E*P+S*U+y*O,r[11]=b*w+E*D+S*G+y*Y,r[15]=b*R+E*z+S*H+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],b=o*d-c*u,E=l*d-c*f,S=l*u-o*f,y=a*d-c*h,_=a*u-o*h,x=a*f-l*h;return t*(v*b-m*E+g*S)-i*(p*b-m*y+g*_)+s*(p*E-v*y+g*x)-r*(p*S-v*_+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],b=t*l-i*a,E=t*o-s*a,S=t*c-r*a,y=i*o-s*l,_=i*c-r*l,x=s*c-r*o,w=h*v-f*p,R=h*m-u*p,C=h*g-d*p,P=f*m-u*v,D=f*g-d*v,z=u*g-d*m,N=b*z-E*D+S*P+y*C-_*R+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(l*z-o*D+c*P)*U,e[1]=(s*D-i*z-r*P)*U,e[2]=(v*x-m*_+g*y)*U,e[3]=(u*_-f*x-d*y)*U,e[4]=(o*C-a*z-c*R)*U,e[5]=(t*z-s*C+r*R)*U,e[6]=(m*S-p*x-g*E)*U,e[7]=(h*x-u*S+d*E)*U,e[8]=(a*D-l*C+c*w)*U,e[9]=(i*C-t*D-r*w)*U,e[10]=(p*_-v*S+g*b)*U,e[11]=(f*S-h*_-d*b)*U,e[12]=(l*R-a*P-o*w)*U,e[13]=(t*P-i*R+s*w)*U,e[14]=(v*E-p*y-m*b)*U,e[15]=(h*y-f*E+u*b)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=l*f,b=o*c,E=o*h,S=o*f,y=i.x,_=i.y,x=i.z;return s[0]=(1-(v+g))*y,s[1]=(d+S)*y,s[2]=(p-E)*y,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(u+g))*_,s[6]=(m+b)*_,s[7]=0,s[8]=(p+E)*x,s[9]=(m-b)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=io.set(s[0],s[1],s[2]).length(),l=io.set(s[4],s[5],s[6]).length(),o=io.set(s[8],s[9],s[10]).length();r<0&&(a=-a),is.copy(this);let c=1/a,h=1/l,f=1/o;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=h,is.elements[5]*=h,is.elements[6]*=h,is.elements[8]*=f,is.elements[9]*=f,is.elements[10]*=f,t.setFromRotationMatrix(is),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Vi,o=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,v;if(o)p=r/(a-r),v=a*r/(a-r);else if(l===Vi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Ir)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Vi,o=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,v;if(o)p=1/(a-r),v=a/(a-r);else if(l===Vi)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===Ir)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},io=new I,is=new Xe,ky=new I(0,0,0),Oy=new I(1,1,1),wr=new I,Ah=new I,wi=new I,yg=new Xe,Mg=new Bt,Mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Yl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hy=0,bg=new I,so=new Bt,qs=new Xe,Rh=new I,El=new I,Gy=new I,Vy=new Bt,Sg=new I(1,0,0),wg=new I(0,1,0),Eg=new I(0,0,1),Tg={type:"added"},Wy={type:"removed"},ro={type:"childadded",child:null},fp={type:"childremoved",child:null},dp=!0,pp=!0,Rn=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Mn,i=new Bt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new dt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=dp,this.matrixWorldAutoUpdate=pp,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Sg,e)}rotateY(e){return this.rotateOnAxis(wg,e)}rotateZ(e){return this.rotateOnAxis(Eg,e)}translateOnAxis(e,t){return bg.copy(e).applyQuaternion(this.quaternion),this.position.add(bg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sg,e)}translateY(e){return this.translateOnAxis(wg,e)}translateZ(e){return this.translateOnAxis(Eg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rh.copy(e):Rh.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(El,Rh,this.up):qs.lookAt(Rh,El,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),so.setFromRotationMatrix(qs),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tg),ro.child=e,this.dispatchEvent(ro),ro.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wy),fp.child=e,this.dispatchEvent(fp),fp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qs.multiply(e.parent.matrixWorld)),e.applyMatrix4(qs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tg),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,Gy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,Vy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pp=e}};Rn.DEFAULT_UP=new I(0,1,0);var qt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qy={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qy)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},t1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ra={h:0,s:0,l:0};function mp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ct.workingColorSpace){if(e=Ny(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=mp(a,r,e+1/3),this.g=mp(a,r,e),this.b=mp(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=t1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Ct.workingToColorSpace(jn.copy(this),e),Math.round(Et(jn.r*255,0,255))*65536+Math.round(Et(jn.g*255,0,255))*256+Math.round(Et(jn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=hn){Ct.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(ra),ss.s===0&&(ss.h=ra.h),ra.s===0&&(ra.h=ss.h);let i=op(ss.h,ra.h,t),s=op(ss.s,ra.s,t),r=op(ss.l,ra.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Pe;Pe.NAMES=t1;var $l=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=new I,Xs=new I,gp=new I,Ys=new I,ao=new I,oo=new I,Ag=new I,xp=new I,vp=new I,_p=new I,yp=new Pt,Mp=new Pt,bp=new Pt,Ao=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),rs.subVectors(e,t),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){rs.subVectors(s,t),Xs.subVectors(i,t),gp.subVectors(e,t);let a=rs.dot(rs),l=rs.dot(Xs),o=rs.dot(gp),c=Xs.dot(Xs),h=Xs.dot(gp),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ys)===null?!1:Ys.x>=0&&Ys.y>=0&&Ys.x+Ys.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Ys)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ys.x),o.addScaledVector(a,Ys.y),o.addScaledVector(l,Ys.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return yp.setScalar(0),Mp.setScalar(0),bp.setScalar(0),yp.fromBufferAttribute(e,t),Mp.fromBufferAttribute(e,i),bp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yp,r.x),a.addScaledVector(Mp,r.y),a.addScaledVector(bp,r.z),a}static isFrontFacing(e,t,i,s){return rs.subVectors(i,t),Xs.subVectors(e,t),rs.cross(Xs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rs.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),rs.cross(Xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;ao.subVectors(s,i),oo.subVectors(r,i),xp.subVectors(e,i);let o=ao.dot(xp),c=oo.dot(xp);if(o<=0&&c<=0)return t.copy(i);vp.subVectors(e,s);let h=ao.dot(vp),f=oo.dot(vp);if(h>=0&&f<=h)return t.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(i).addScaledVector(ao,a);_p.subVectors(e,r);let d=ao.dot(_p),p=oo.dot(_p);if(p>=0&&d<=p)return t.copy(r);let v=d*c-o*p;if(v<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(i).addScaledVector(oo,l);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ag.subVectors(r,s),l=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Ag,l);let g=1/(m+v+u);return a=v*g,l=u*g,t.copy(i).addScaledVector(ao,a).addScaledVector(oo,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hs=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,as):as.fromBufferAttribute(r,a),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ch.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ch.copy(i.boundingBox)),Ch.applyMatrix4(e.matrixWorld),this.union(Ch)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tl),Ih.subVectors(this.max,Tl),lo.subVectors(e.a,Tl),co.subVectors(e.b,Tl),ho.subVectors(e.c,Tl),!Sp(Xy,lo,co,ho,Ih)))return!1;Er.subVectors(co,lo),Tr.subVectors(ho,co),aa.subVectors(lo,ho);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-aa.z,aa.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,aa.z,0,-aa.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-aa.y,aa.x,0];return Sp(t,lo,co,ho,Ih)?(Ph.crossVectors(Er,Tr),t=[Ph.x,Ph.y,Ph.z],Sp(t,lo,co,ho,Ih)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$s=[new I,new I,new I,new I,new I,new I,new I,new I],as=new I,Ch=new hs,lo=new I,co=new I,ho=new I,Er=new I,Tr=new I,aa=new I,Tl=new I,Ih=new I,Ph=new I,oa=new I,Xy=[1,0,0,0,1,0,0,0,1];function Sp(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){oa.fromArray(n,r);let l=s.x*Math.abs(oa.x)+s.y*Math.abs(oa.y)+s.z*Math.abs(oa.z),o=e.dot(oa),c=t.dot(oa),h=i.dot(oa);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var An=new I,zh=new se,Yy=0,vt=class extends cs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=um,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Cf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zh.fromBufferAttribute(this,t),zh.applyMatrix3(e),this.setXY(t,zh.x,zh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e1(e,this.array)}};var Pr=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ro=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},$y=new hs,Al=new I,wp=new I,Bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$y.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Al.subVectors(e,this.center);let t=Al.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Al,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Al.copy(e.center).add(wp)),this.expandByPoint(Al.copy(e.center).sub(wp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zy=0,Hi=new Xe,Ep=new Rn,uo=new I,Ei=new hs,Rl=new hs,Es=new I,Lh=new I,Dh=new I,ht=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zy(e)?Ro:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return Ep.lookAt(e),Ep.updateMatrix(),this.applyMatrix4(Ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Lh.addVectors(this.boundingBox.min,Ei.min),Dh.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Lh),this.boundingBox.expandByPoint(Dh)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Rl.setFromBufferAttribute(l),this.morphTargetsRelative?(Lh.addVectors(Ei.min,Rl.min),Dh.addVectors(Ei.max,Rl.max),Ei.expandByPoint(Lh),Ei.expandByPoint(Dh)):(Ei.expandByPoint(Rl.min),Ei.expandByPoint(Rl.max))}Ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Es.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Es));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Es.fromBufferAttribute(l,c),o&&(uo.fromBufferAttribute(e,c),Es.add(uo)),s=Math.max(s,i.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)l[R]=new I,o[R]=new I;let h=new I,f=new I,u=new I,d=new se,p=new se,v=new se,m=new I,g=new I;function b(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,P),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),l[R].add(m),l[C].add(m),l[P].add(m),o[R].add(g),o[C].add(g),o[P].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,C=E.length;R<C;++R){let P=E[R],D=P.start,z=P.count;for(let N=D,U=Math.min(e.count,D+z);N<U;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new I,y=new I,_=new I,x=new I;function w(R){_.fromBufferAttribute(s,R),x.copy(_);let C=l[R];S.copy(C),S.sub(_.multiplyScalar(_.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),y.crossVectors(x,C);let D=y.dot(o[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,D)}for(let R=0,C=i.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,l=new I,o=new I,c=new I,h=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Es.fromBufferAttribute(e,t),Es.normalize(),e.setXYZ(t,Es.x,Es.y,Es.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),d=0,p=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?d=o[v]*l.data.stride+l.offset:d=o[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new vt(u,h,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=um,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ri=new I,Co=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Cf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ql("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ql("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):e1(e,this.data.array)}},Tp=new I,Ky=new I,Jy=new dt,os=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tp.subVectors(i,t).cross(Ky.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Tp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jy.getNormalMatrix(e),s=this.coplanarPoint(Tp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jy=0,qi=class extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Wo,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jp,this.blendDst=Qp,this.blendEquation=Ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cu,this.stencilZFail=cu,this.stencilZPass=cu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new os().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Io=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fo,Cl=new I,po=new I,mo=new I,go=new se,Il=new se,n1=new Xe,Nh=new I,Pl=new I,Fh=new I,Cg=new se,Ap=new se,Ig=new se,Kl=class extends Rn{constructor(e=new Io){if(super(),this.isSprite=!0,this.type="Sprite",fo===void 0){fo=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zl(t,5);fo.setIndex([0,1,2,0,2,3]),fo.setAttribute("position",new Co(i,3,0,!1)),fo.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=fo,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),n1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Uh(Nh.set(-.5,-.5,0),mo,a,po,s,r),Uh(Pl.set(.5,-.5,0),mo,a,po,s,r),Uh(Fh.set(.5,.5,0),mo,a,po,s,r),Cg.set(0,0),Ap.set(1,0),Ig.set(1,1);let l=e.ray.intersectTriangle(Nh,Pl,Fh,!1,Cl);if(l===null&&(Uh(Pl.set(-.5,.5,0),mo,a,po,s,r),Ap.set(0,1),l=e.ray.intersectTriangle(Nh,Fh,Pl,!1,Cl),l===null))return;let o=e.ray.origin.distanceTo(Cl);o<e.near||o>e.far||t.push({distance:o,point:Cl.clone(),uv:Ao.getInterpolation(Cl,Nh,Pl,Fh,Cg,Ap,Ig,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Uh(n,e,t,i,s,r){go.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Il.x=r*go.x-s*go.y,Il.y=s*go.x+r*go.y):Il.copy(go),n.copy(e),n.x+=Il.x,n.y+=Il.y,n.applyMatrix4(n1)}var Zs=new I,Rp=new I,Bh=new I,kh=new I,da=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zs.copy(this.origin).addScaledVector(this.direction,t),Zs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rp.copy(e).add(t).multiplyScalar(.5),Bh.copy(t).sub(e).normalize(),kh.copy(this.origin).sub(Rp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bh),l=kh.dot(this.direction),o=-kh.dot(Bh),c=kh.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*o-l,u=a*l-o,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-p?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rp).addScaledVector(Bh,u),d}intersectSphere(e,t){if(e.radius<0)return null;Zs.subVectors(e.center,this.origin);let i=Zs.dot(this.direction),s=Zs.dot(Zs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-u.z)*f,o=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,o=(e.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,E=i.z-a.z,S=Math.abs(o),y=Math.abs(c),_=Math.abs(h),x,w,R,C,P,D,z,N,U,G,H,K;if(S>=y&&S>=_?(R=o,D=f,U=p,K=g,o>=0?(x=c,w=h,C=u,P=d,z=v,N=m,G=b,H=E):(x=h,w=c,C=d,P=u,z=m,N=v,G=E,H=b)):y>=_?(R=c,D=u,U=v,K=b,c>=0?(x=h,w=o,C=d,P=f,z=m,N=p,G=E,H=g):(x=o,w=h,C=f,P=d,z=p,N=m,G=g,H=E)):(R=h,D=d,U=m,K=E,h>=0?(x=o,w=c,C=f,P=u,z=p,N=v,G=g,H=b):(x=c,w=o,C=u,P=f,z=v,N=p,G=b,H=g)),R===0)return null;let O=x/R,Y=w/R,ie=1/R,xe=C-O*D,He=P-Y*D,Z=z-O*U,_e=N-Y*U,Fe=G-O*K,$e=H-Y*K,Q=Fe*_e-$e*Z,fe=xe*$e-He*Fe,Ze=Z*He-_e*xe;if(s){if(Q<0||fe<0||Ze<0)return null}else if((Q<0||fe<0||Ze<0)&&(Q>0||fe>0||Ze>0))return null;let be=Q+fe+Ze;if(be===0)return null;let me=ie*(Q*D+fe*U+Ze*K);return(be>0?me<0:me>0)?null:this.at(me/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pg=new Xe,la=new da,Oh=new Bn,zg=new I,Hh=new I,Gh=new I,Vh=new I,Lg=new I,Dg=new I,Ng=new I,Wh=new se,qh=new se,Xh=new se,Cp=new Pt,Yh=new Pt,Fg=new I,$h=new I,et=class extends Rn{constructor(e=new ht,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Yh.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(Cp.fromBufferAttribute(a[c],t),l?Yh.addScaledVector(Cp,f):Yh.addScaledVector(Cp.sub(i),f))}i.add(Yh)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oh.copy(i.boundingSphere),Oh.applyMatrix4(r),la.copy(e.ray).recast(e.near),!(Oh.containsPoint(la.origin)===!1&&(la.intersectSphere(Oh,zg)===null||la.origin.distanceToSquared(zg)>(e.far-e.near)**2))&&(Pg.copy(r).invert(),la.copy(e.ray).applyMatrix4(Pg),!(i.boundingBox!==null&&la.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,y=E;S<y;S+=3){let _=l.getX(S),x=l.getX(S+1),w=l.getX(S+2);s=Zh(this,g,e,i,c,h,f,_,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=l.getX(m),E=l.getX(m+1),S=l.getX(m+2);s=Zh(this,a,e,i,c,h,f,b,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=b,y=E;S<y;S+=3){let _=S,x=S+1,w=S+2;s=Zh(this,g,e,i,c,h,f,_,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=m,E=m+1,S=m+2;s=Zh(this,a,e,i,c,h,f,b,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qy(n,e,t,i,s,r,a,l){let o;if(e.side===Xn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===Ps,l),o===null)return null;$h.copy(l),$h.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($h);return c<t.near||c>t.far?null:{distance:c,point:$h.clone(),object:n}}function Zh(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Hh),n.getVertexAttribute("position",o,Gh),n.getVertexAttribute("position",c,Vh);let h=Qy(n,e,t,i,Hh,Gh,Vh,Fg);if(h){let f=new I;Ao.getBarycoord(Fg,Hh,Gh,Vh,f),s&&(n.getVertexAttribute("uv",l,Wh),n.getVertexAttribute("uv",o,qh),n.getVertexAttribute("uv",c,Xh),h.uv=new se().addScaledVector(Wh,f.x).addScaledVector(qh,f.y).addScaledVector(Xh,f.z)),r&&(n.getVertexAttribute("uv1",l,Wh),n.getVertexAttribute("uv1",o,qh),n.getVertexAttribute("uv1",c,Xh),h.uv1=new se().addScaledVector(Wh,f.x).addScaledVector(qh,f.y).addScaledVector(Xh,f.z)),a&&(n.getVertexAttribute("normal",l,Lg),n.getVertexAttribute("normal",o,Dg),n.getVertexAttribute("normal",c,Ng),h.normal=new I().addScaledVector(Lg,f.x).addScaledVector(Dg,f.y).addScaledVector(Ng,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new I,materialIndex:0};Ao.getNormal(Hh,Gh,Vh,u.normal),h.face=u,h.barycoord=f}return h}var zl=new Pt,Ug=new Pt,Bg=new Pt,kg=new Pt,Ll=new Pt,Kh=new I,Ip=new Bn,Og=new Xe,Pp=new da,Po=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bp,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hs),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kh),this.boundingBox.expandByPoint(Kh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kh),this.boundingSphere.expandByPoint(Kh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ip.copy(this.boundingSphere),Ip.applyMatrix4(s),e.ray.intersectsSphere(Ip)!==!1&&(Og.copy(s).invert(),Pp.copy(e.ray).applyMatrix4(Og),!(this.boundingBox!==null&&Pp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pp)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ll.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ll),i.x=Ll.x,i.y=Ll.y,i.z=Ll.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nx?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Ug.fromBufferAttribute(s.attributes.skinIndex,e),Bg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(zl.copy(t),t.set(0,0,0,0)):(zl.set(t.x,t.y,t.z,1),t.set(0,0,0)),zl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bg.getComponent(r);if(a!==0){let l=Ug.getComponent(r);kg.copy(zl).applyMatrix4(i.boneInverses[l]).applyMatrix4(i.bones[l].matrixWorld),t.addScaledVector(kg,a)}}return t.isVector4&&(t.w=zl.w),t.applyMatrix4(this.bindMatrixInverse)}},zo=class extends Rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ti=class extends Un{constructor(e=null,t=1,i=1,s,r,a,l,o,c=on,h=on,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hg=new Xe,eM=new Xe,Jl=class n{constructor(e=[],t=[]){this.uuid=Ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:eM;Hg.multiplyMatrices(l,t[r]),Hg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ti(t,e,e,Gn,Hn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(je("Skeleton: No bone found with UUID:",r),a=new zo),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},Ai=class extends vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xo=new Xe,Gg=new Xe,Jh=[],Vg=new hs,tM=new Xe,Dl=new et,Nl=new Bn,nn=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),Vg.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(Vg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xo),Nl.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(Nl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Dl.geometry=this.geometry,Dl.material=this.material,Dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(i),e.ray.intersectsSphere(Nl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xo),Gg.multiplyMatrices(i,xo),Dl.matrixWorld=Gg,Dl.raycast(e,Jh);for(let a=0,l=Jh.length;a<l;a++){let o=Jh[a];o.instanceId=r,o.object=this,t.push(o)}Jh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,rr,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ca=new Bn,nM=new se(.5,.5),jh=new I,Cs=class{constructor(e=new os,t=new os,i=new os,s=new os,r=new os,a=new os){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],b=r[12],E=r[13],S=r[14],y=r[15];if(s[0].setComponents(c-a,d-h,g-p,y-b).normalize(),s[1].setComponents(c+a,d+h,g+p,y+b).normalize(),s[2].setComponents(c+l,d+f,g+v,y+E).normalize(),s[3].setComponents(c-l,d-f,g-v,y-E).normalize(),i)s[4].setComponents(o,u,m,S).normalize(),s[5].setComponents(c-o,d-u,g-m,y-S).normalize();else if(s[4].setComponents(c-o,d-u,g-m,y-S).normalize(),t===Vi)s[5].setComponents(c+o,d+u,g+m,y+S).normalize();else if(t===Ir)s[5].setComponents(o,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){ca.center.set(0,0,0);let t=nM.distanceTo(e.center);return ca.radius=.7071067811865476+t,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(jh.x=s.normal.x>0?e.max.x:e.min.x,jh.y=s.normal.y>0?e.max.y:e.min.y,jh.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wg=new Xe,bu=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(Wg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var zr=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Su=new I,wu=new I,qg=new Xe,Fl=new da,Qh=new Bn,zp=new I,Xg=new I,Lo=class extends Rn{constructor(e=new ht,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Su.fromBufferAttribute(t,s-1),wu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Su.distanceTo(wu);e.setAttribute("lineDistance",new Qe(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qh.copy(i.boundingSphere),Qh.applyMatrix4(s),Qh.radius+=r,e.ray.intersectsSphere(Qh)===!1)return;qg.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(qg);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),b=h.getX(v+1),E=eu(this,e,Fl,o,g,b,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=eu(this,e,Fl,o,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=eu(this,e,Fl,o,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=eu(this,e,Fl,o,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function eu(n,e,t,i,s,r,a){let l=n.geometry.attributes.position;if(Su.fromBufferAttribute(l,s),wu.fromBufferAttribute(l,r),t.distanceSqToSegment(Su,wu,zp,Xg)>i)return;zp.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zp);if(!(c<e.near||c>e.far))return{distance:c,point:Xg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Yg=new I,$g=new I,pa=class extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Yg.fromBufferAttribute(t,s),$g.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yg.distanceTo($g);e.setAttribute("lineDistance",new Qe(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Do=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zg=new Xe,Op=new da,tu=new Bn,nu=new I,ma=class extends Rn{constructor(e=new ht,t=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tu.copy(i.boundingSphere),tu.applyMatrix4(s),tu.radius+=r,e.ray.intersectsSphere(tu)===!1)return;Zg.copy(s).invert(),Op.copy(e.ray).applyMatrix4(Zg);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);nu.fromBufferAttribute(f,m),Kg(nu,m,o,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)nu.fromBufferAttribute(f,p),Kg(nu,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Kg(n,e,t,i,s,r,a){let l=Op.distanceSqToPoint(n);if(l<t){let o=new I;Op.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var jl=class extends Un{constructor(e=[],t=sr,i,s,r,a,l,o,c,h){super(e,t,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends Un{constructor(e,t,i,s,r,a,l,o,c){super(e,t,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var js=class extends Un{constructor(e,t,i=fs,s,r,a,l=on,o=on,c,h=As,f=1){if(h!==As&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ec=class extends js{constructor(e,t=fs,i=sr,s,r,a=on,l=on,o,c=As){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tc=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sn=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2));function p(v,m,g,b,E,S,y,_,x,w,R){let C=S/x,P=y/w,D=S/2,z=y/2,N=_/2,U=x+1,G=w+1,H=0,K=0,O=new I;for(let Y=0;Y<G;Y++){let ie=Y*P-z;for(let xe=0;xe<U;xe++){let He=xe*C-D;O[v]=He*b,O[m]=ie*E,O[g]=N,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[g]=_>0?1:-1,h.push(O.x,O.y,O.z),f.push(xe/x),f.push(1-Y/w),H+=1}}for(let Y=0;Y<w;Y++)for(let ie=0;ie<x;ie++){let xe=u+ie+U*Y,He=u+ie+U*(Y+1),Z=u+(ie+1)+U*(Y+1),_e=u+(ie+1)+U*Y;o.push(xe,He,_e),o.push(He,Z,_e),K+=6}l.addGroup(d,K,R),d+=K,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ln=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=i/2,g=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function b(){let S=new I,y=new I,_=0,x=(t-e)/i;for(let w=0;w<=r;w++){let R=[],C=w/r,P=C*(t-e)+e;for(let D=0;D<=s;D++){let z=D/s,N=z*o+l,U=Math.sin(N),G=Math.cos(N);y.x=P*U,y.y=-C*i+m,y.z=P*G,f.push(y.x,y.y,y.z),S.set(U,x,G).normalize(),u.push(S.x,S.y,S.z),d.push(z,1-C),R.push(p++)}v.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let C=v[R][w],P=v[R+1][w],D=v[R+1][w+1],z=v[R][w+1];(e>0||R!==0)&&(h.push(C,P,z),_+=3),(t>0||R!==r-1)&&(h.push(P,D,z),_+=3)}c.addGroup(g,_,0),g+=_}function E(S){let y=p,_=new se,x=new I,w=0,R=S===!0?e:t,C=S===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),p++;let P=p;for(let D=0;D<=s;D++){let N=D/s*o+l,U=Math.cos(N),G=Math.sin(N);x.x=R*G,x.y=m*C,x.z=R*U,f.push(x.x,x.y,x.z),u.push(0,C,0),_.x=U*.5+.5,_.y=G*.5*C+.5,d.push(_.x,_.y),p++}for(let D=0;D<s;D++){let z=y+D,N=P+D;S===!0?h.push(N,N+1,z):h.push(N+1,N,z),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new se:new I);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],l=new I,o=new Xe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},No=class extends Ri{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=c-this.aY;o=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eu=class extends No{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dm(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var Jg=new I,jg=new I,Lp=new dm,Dp=new dm,Np=new dm,Tu=class extends Ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(jg.subVectors(s[0],s[1]).add(s[0]),c=jg);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Jg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Lp.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Dp.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Np.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Lp.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Dp.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Np.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Lp.calc(o),Dp.calc(o),Np.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qg(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function iM(n,e){let t=1-n;return t*t*e}function sM(n,e){return 2*(1-n)*n*e}function rM(n,e){return n*n*e}function kl(n,e,t,i){return iM(n,e)+sM(n,t)+rM(n,i)}function aM(n,e){let t=1-n;return t*t*t*e}function oM(n,e){let t=1-n;return 3*t*t*n*e}function lM(n,e){return 3*(1-n)*n*n*e}function cM(n,e){return n*n*n*e}function Ol(n,e,t,i,s){return aM(n,e)+oM(n,t)+lM(n,i)+cM(n,s)}var nc=class extends Ri{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Ol(e,s.x,r.x,a.x,l.x),Ol(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Au=class extends Ri{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Ol(e,s.x,r.x,a.x,l.x),Ol(e,s.y,r.y,a.y,l.y),Ol(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Ri{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ru=class extends Ri{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Ri{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(kl(e,s.x,r.x,a.x),kl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends Ri{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(kl(e,s.x,r.x,a.x),kl(e,s.y,r.y,a.y),kl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Qg(l,o.x,c.x,h.x,f.x),Qg(l,o.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Hp=Object.freeze({__proto__:null,ArcCurve:Eu,CatmullRomCurve3:Tu,CubicBezierCurve:nc,CubicBezierCurve3:Au,EllipseCurve:No,LineCurve:ic,LineCurve3:Ru,QuadraticBezierCurve:sc,QuadraticBezierCurve3:Cu,SplineCurve:rc}),Iu=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hp[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Hp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ac=class extends Iu{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ic(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new sc(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let l=new nc(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new rc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,l,o),this}absellipse(e,t,i,s,r,a,l,o){let c=new No(e,t,i,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fo=class extends ac{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ac().fromJSON(s))}return this}};function hM(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=i1(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i&&(r=mM(n,e,r,t)),n.length>80*t){l=n[0],o=n[1];let h=l,f=o;for(let u=t;u<s;u+=t){let d=n[u],p=n[u+1];d<l&&(l=d),p<o&&(o=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return oc(r,a,t,l,o,c,0),a}function i1(n,e,t,i,s){let r;if(s===TM(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ex(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ex(a/i|0,n[a],n[a+1],r);return r&&Uo(r,r.next)&&(cc(r),r=r.next),r}function ga(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Uo(t,t.next)||un(t.prev,t,t.next)===0)){if(cc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oc(n,e,t,i,s,r,a){if(!n)return;!a&&r&&yM(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(r?fM(n,i,s,r):uM(n)){e.push(o.i,n.i,c.i),cc(n),n=c.next,l=c.next;continue}if(n=c,n===l){a?a===1?(n=dM(ga(n),e),oc(n,e,t,i,s,r,2)):a===2&&pM(n,e,t,i,s,r):oc(ga(n),e,t,i,s,r,1);break}}}function uM(n){let e=n.prev,t=n,i=n.next;if(un(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,l=e.y,o=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),d=Math.max(l,o,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ul(s,l,r,o,a,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fM(n,e,t,i){let s=n.prev,r=n,a=n.next;if(un(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(l,o,c),p=Math.min(h,f,u),v=Math.max(l,o,c),m=Math.max(h,f,u),g=Gp(d,p,e,t,i),b=Gp(v,m,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=g&&S&&S.z<=b;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Ul(l,h,o,f,c,u,E.x,E.y)&&un(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ul(l,h,o,f,c,u,S.x,S.y)&&un(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Ul(l,h,o,f,c,u,E.x,E.y)&&un(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=b;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Ul(l,h,o,f,c,u,S.x,S.y)&&un(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function dM(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Uo(i,s)&&r1(i,t,t.next,s)&&lc(i,s)&&lc(s,i)&&(e.push(i.i,t.i,s.i),cc(t),cc(t.next),t=n=s),t=t.next}while(t!==n);return ga(t)}function pM(n,e,t,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&SM(a,l)){let o=a1(a,l);a=ga(a,a.next),o=ga(o,o.next),oc(a,e,t,i,s,r,0),oc(o,e,t,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function mM(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*i,o=r<a-1?e[r+1]*i:n.length,c=i1(n,l,o,i,!1);c===c.next&&(c.steiner=!0),s.push(bM(c))}s.sort(gM);for(let r=0;r<s.length;r++)t=xM(s[r],t);return t}function gM(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function xM(n,e){let t=vM(n,e);if(!t)return e;let i=a1(t,n);return ga(i,i.next),ga(t,t.next)}function vM(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Uo(n,t))return t;do{if(Uo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=o&&i!==t.x&&s1(s<c?i:r,s,o,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);lc(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&_M(a,t)))&&(a=t,h=f)}t=t.next}while(t!==l);return a}function _M(n,e){return un(n.prev,n,e.prev)<0&&un(e.next,n,n.next)<0}function yM(n,e,t,i){let s=n;do s.z===0&&(s.z=Gp(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,MM(s)}function MM(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Gp(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function s1(n,e,t,i,s,r,a,l){return(s-a)*(e-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(i-l)}function Ul(n,e,t,i,s,r,a,l){return!(n===a&&e===l)&&s1(n,e,t,i,s,r,a,l)}function SM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!wM(n,e)&&(lc(n,e)&&lc(e,n)&&EM(n,e)&&(un(n.prev,n,e.prev)||un(n,e.prev,e))||Uo(n,e)&&un(n.prev,n,n.next)>0&&un(e.prev,e,e.next)>0)}function un(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Uo(n,e){return n.x===e.x&&n.y===e.y}function r1(n,e,t,i){let s=su(un(n,e,t)),r=su(un(n,e,i)),a=su(un(t,i,n)),l=su(un(t,i,e));return!!(s!==r&&a!==l||s===0&&iu(n,t,e)||r===0&&iu(n,i,e)||a===0&&iu(t,n,i)||l===0&&iu(t,e,i))}function iu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function su(n){return n>0?1:n<0?-1:0}function wM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&r1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lc(n,e){return un(n.prev,n,n.next)<0?un(n,e,n.next)>=0&&un(n,n.prev,e)>=0:un(n,e,n.prev)<0||un(n,n.next,e)<0}function EM(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function a1(n,e){let t=Vp(n.i,n.x,n.y),i=Vp(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ex(n,e,t,i){let s=Vp(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vp(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function TM(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Wp=class{static triangulate(e,t,i=2){return hM(e,t,i)}},fa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];tx(e),nx(i,e);let a=e.length;t.forEach(tx);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,nx(i,t[o]);let l=Wp.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function tx(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hc=class n extends ht{constructor(e=new Fo([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:AM,E,S=!1,y,_,x,w;if(g){E=g.getSpacedPoints(h),S=!0,u=!1;let q=g.isCatmullRomCurve3?g.closed:!1;y=g.computeFrenetFrames(h,q),_=new I,x=new I,w=new I}u||(m=0,d=0,p=0,v=0);let R=l.extractPoints(c),C=R.shape,P=R.holes;!fa.isClockWise(C)&&(C=C.reverse());for(let q=0,re=P.length;q<re;q++){let oe=P[q];fa.isClockWise(oe)&&(P[q]=oe.reverse())}function z(q){let oe=10000000000000001e-36,ge=q[0];for(let de=1;de<=q.length;de++){let Be=de%q.length,Te=q[Be],St=Te.x-ge.x,xt=Te.y-ge.y,Ut=St*St+xt*xt,B=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ge.x),Math.abs(ge.y)),cn=oe*B*B;if(Ut<=cn){q.splice(Be,1),de--;continue}ge=Te}}z(C),P.forEach(z);let N=P.length,U=C;for(let q=0;q<N;q++){let re=P[q];C=C.concat(re)}function G(q,re,oe){return re||ot("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(re,oe)}let H=C.length;function K(q,re,oe){let ge,de,Be,Te=q.x-re.x,St=q.y-re.y,xt=oe.x-q.x,Ut=oe.y-q.y,B=Te*Te+St*St,cn=Te*Ut-St*xt;if(Math.abs(cn)>Number.EPSILON){let Mt=Math.sqrt(B),$t=Math.sqrt(xt*xt+Ut*Ut),Me=re.x-St/Mt,Qt=re.y+Te/Mt,nt=oe.x-Ut/$t,at=oe.y+xt/$t,L=((nt-Me)*Ut-(at-Qt)*xt)/(Te*Ut-St*xt);ge=Me+Te*L-q.x,de=Qt+St*L-q.y;let T=ge*ge+de*de;if(T<=2)return new se(ge,de);Be=Math.sqrt(T/2)}else{let Mt=!1;Te>Number.EPSILON?xt>Number.EPSILON&&(Mt=!0):Te<-Number.EPSILON?xt<-Number.EPSILON&&(Mt=!0):Math.sign(St)===Math.sign(Ut)&&(Mt=!0),Mt?(ge=-St,de=Te,Be=Math.sqrt(B)):(ge=Te,de=St,Be=Math.sqrt(B/2))}return new se(ge/Be,de/Be)}let O=[];for(let q=0,re=U.length,oe=re-1,ge=q+1;q<re;q++,oe++,ge++)oe===re&&(oe=0),ge===re&&(ge=0),O[q]=K(U[q],U[oe],U[ge]);let Y=[],ie,xe=O.concat();for(let q=0,re=N;q<re;q++){let oe=P[q];ie=[];for(let ge=0,de=oe.length,Be=de-1,Te=ge+1;ge<de;ge++,Be++,Te++)Be===de&&(Be=0),Te===de&&(Te=0),ie[ge]=K(oe[ge],oe[Be],oe[Te]);Y.push(ie),xe=xe.concat(ie)}let He;if(m===0)He=fa.triangulateShape(U,P);else{let q=[],re=[];for(let oe=0;oe<m;oe++){let ge=oe/m,de=d*Math.cos(ge*Math.PI/2),Be=p*Math.sin(ge*Math.PI/2)+v;for(let Te=0,St=U.length;Te<St;Te++){let xt=G(U[Te],O[Te],Be);fe(xt.x,xt.y,-de),ge===0&&q.push(xt)}for(let Te=0,St=N;Te<St;Te++){let xt=P[Te];ie=Y[Te];let Ut=[];for(let B=0,cn=xt.length;B<cn;B++){let Mt=G(xt[B],ie[B],Be);fe(Mt.x,Mt.y,-de),ge===0&&Ut.push(Mt)}ge===0&&re.push(Ut)}}He=fa.triangulateShape(q,re)}let Z=He.length,_e=p+v;for(let q=0;q<H;q++){let re=u?G(C[q],xe[q],_e):C[q];S?(x.copy(y.normals[0]).multiplyScalar(re.x),_.copy(y.binormals[0]).multiplyScalar(re.y),w.copy(E[0]).add(x).add(_),fe(w.x,w.y,w.z)):fe(re.x,re.y,0)}for(let q=1;q<=h;q++)for(let re=0;re<H;re++){let oe=u?G(C[re],xe[re],_e):C[re];S?(x.copy(y.normals[q]).multiplyScalar(oe.x),_.copy(y.binormals[q]).multiplyScalar(oe.y),w.copy(E[q]).add(x).add(_),fe(w.x,w.y,w.z)):fe(oe.x,oe.y,f/h*q)}for(let q=m-1;q>=0;q--){let re=q/m,oe=d*Math.cos(re*Math.PI/2),ge=p*Math.sin(re*Math.PI/2)+v;for(let de=0,Be=U.length;de<Be;de++){let Te=G(U[de],O[de],ge);fe(Te.x,Te.y,f+oe)}for(let de=0,Be=P.length;de<Be;de++){let Te=P[de];ie=Y[de];for(let St=0,xt=Te.length;St<xt;St++){let Ut=G(Te[St],ie[St],ge);S?fe(Ut.x,Ut.y+E[h-1].y,E[h-1].x+oe):fe(Ut.x,Ut.y,f+oe)}}}Fe(),$e();function Fe(){let q=s.length/3;if(u){let re=0,oe=H*re;for(let ge=0;ge<Z;ge++){let de=He[ge];Ze(de[2]+oe,de[1]+oe,de[0]+oe)}re=h+m*2,oe=H*re;for(let ge=0;ge<Z;ge++){let de=He[ge];Ze(de[0]+oe,de[1]+oe,de[2]+oe)}}else{for(let re=0;re<Z;re++){let oe=He[re];Ze(oe[2],oe[1],oe[0])}for(let re=0;re<Z;re++){let oe=He[re];Ze(oe[0]+H*h,oe[1]+H*h,oe[2]+H*h)}}i.addGroup(q,s.length/3-q,0)}function $e(){let q=s.length/3,re=0;Q(U,re),re+=U.length;for(let oe=0,ge=P.length;oe<ge;oe++){let de=P[oe];Q(de,re),re+=de.length}i.addGroup(q,s.length/3-q,1)}function Q(q,re){let oe=q.length;for(;--oe>=0;){let ge=oe,de=oe-1;de<0&&(de=q.length-1);for(let Be=0,Te=h+m*2;Be<Te;Be++){let St=H*Be,xt=H*(Be+1),Ut=re+ge+St,B=re+de+St,cn=re+de+xt,Mt=re+ge+xt;be(Ut,B,cn,Mt)}}}function fe(q,re,oe){o.push(q),o.push(re),o.push(oe)}function Ze(q,re,oe){me(q),me(re),me(oe);let ge=s.length/3,de=b.generateTopUV(i,s,ge-3,ge-2,ge-1);Oe(de[0]),Oe(de[1]),Oe(de[2])}function be(q,re,oe,ge){me(q),me(re),me(ge),me(re),me(oe),me(ge);let de=s.length/3,Be=b.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);Oe(Be[0]),Oe(Be[1]),Oe(Be[3]),Oe(Be[1]),Oe(Be[2]),Oe(Be[3])}function me(q){s.push(o[q*3+0]),s.push(o[q*3+1]),s.push(o[q*3+2])}function Oe(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return RM(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hp[s.type]().fromJSON(s)),new n(i,e.options)}},AM={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],l=e[i*3],o=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new se(r,a),new se(l,o),new se(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new se(a,1-o),new se(c,1-f),new se(u,1-p),new se(v,1-g)]:[new se(l,1-o),new se(h,1-f),new se(d,1-p),new se(m,1-g)]}};function RM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xa=class n extends ht{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Et(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,f=new I,u=new se,d=new I,p=new I,v=new I,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),o.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=t;b++){let E=i+b*h*s,S=Math.sin(E),y=Math.cos(E);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*S,f.y=e[_].y,f.z=e[_].x*y,a.push(f.x,f.y,f.z),u.x=b/t,u.y=_/(e.length-1),l.push(u.x,u.y);let x=o[3*_+0]*S,w=o[3*_+1],R=o[3*_+0]*y;c.push(x,w,R)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let S=E+b*e.length,y=S,_=S+e.length,x=S+e.length+1,w=S+1;r.push(y,_,w),r.push(x,w,_)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,f=e/l,u=t/o,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let E=0;E<c;E++){let S=E*f-r;p.push(S,-b,0),v.push(0,0,1),m.push(E/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let b=0;b<l;b++){let E=b+c*g,S=b+c*(g+1),y=b+1+c*(g+1),_=b+1+c*g;d.push(E,S,_),d.push(S,y,_)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},uc=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],o=[],c=[],h=[],f=e,u=(t-e)/s,d=new I,p=new se;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),o.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let b=g+m,E=b,S=b+i+1,y=b+i+2,_=b+1;l.push(E,S,_),l.push(S,y,_)}}this.setIndex(l),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var va=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new I,u=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let b=[],E=g/i,S=a+E*l,y=e*Math.cos(S),_=Math.sqrt(e*e-y*y),x=0;g===0&&a===0?x=.5/t:g===i&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let R=w/t,C=s+R*r;f.x=-_*Math.cos(C),f.y=y,f.z=_*Math.sin(C),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+x,1-E),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let E=h[g][b+1],S=h[g][b],y=h[g+1][b],_=h[g+1][b+1];(g!==0||a>0)&&d.push(E,S,_),(g!==i-1||o<Math.PI)&&d.push(S,y,_)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bo=class n extends ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new I,d=new I,p=new I;for(let v=0;v<=i;v++){let m=a+v/i*l;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,S=(s+1)*v+m;o.push(g,b,S),o.push(b,E,S)}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ra(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ix(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ix(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Qn(n){let e={};for(let t=0;t<n.length;t++){let i=Ra(n[t]);for(let s in i)e[s]=i[s]}return e}function ix(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function CM(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var or={clone:Ra,merge:Qn},IM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IM,this.fragmentShader=PM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=CM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ko=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oo=class extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Gu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pu=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zu=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function zM(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function sx(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=n[l+o]}return s}function LM(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ha,endingEnd:ha}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ua:r=e,l=2*t-i;break;case Gl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ua:a=e,o=2*i-t;break;case Gl:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,S=d*m-d*v;for(let y=0;y!==l;++y)r[y]=g*a[h+y]+b*a[c+y]+E*a[o+y]+S*a[f+y];return r}},dc=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Du=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nu=class extends Lr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),v=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*v+a[o+m]*p;return r}let u=l*2,d=e-1;for(let p=0;p!==l;++p){let v=a[c+p],m=a[o+p],g=d*u+p*2,b=f[g],E=f[g+1],S=e*u+p*2,y=h[S],_=h[S+1],x=NM(i,t,b,y,s);r[p]=o1(x,v,E,_,m)}return r}};function o1(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function DM(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function NM(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=o1(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=DM(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Bl(e.settings)&&(i.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hl:t=this.InterpolantFactoryMethodDiscrete;break;case vu:t=this.InterpolantFactoryMethodLinear;break;case lu:t=this.InterpolantFactoryMethodSmooth;break;case kp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hl;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return lu;case this.InterpolantFactoryMethodBezier:return kp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Bl(this.settings)&&(rx(this.settings.inTangents,e),rx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Bl(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){ot("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){ot("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Dy(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lu,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=vu;var Qs=class extends vi{constructor(e,t,i){super(e,t,i)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Hl;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="color";var Ho=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="number";var Fu=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Bt.slerpFlat(r,0,a,c-l,a,c,o);return r}},Dr=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends vi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Hl;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};_a.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,i=[],s=Af){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ls(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,l=i.length;a!==l;++a)t.push(UM(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(vi.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=zM(o);o=sx(o,1,h),c=sx(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new Ho(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function FM(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ho;case"vector":case"vector2":case"vector3":case"vector4":return _a;case"color":return pc;case"quaternion":return Dr;case"bool":case"boolean":return Qs;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function UM(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=FM(n.type);if(n.times===void 0){let i=[],s=[];LM(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Bl(n.settings)&&(t.settings={inTangents:Rr(n.settings.inTangents,Float32Array),outTangents:Rr(n.settings.outTangents,Float32Array)}),t}var Cr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ox(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ox(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ox(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Uu=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},l1=new Uu,Ma=class{constructor(e){this.manager=e!==void 0?e:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=new WeakMap,Bu=class extends Ma{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Cr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=vo.get(a);f===void 0&&(f=[],vo.set(a,f)),f.push({onLoad:t,onError:s})}return a}let l=So("img");function o(){h(),t&&t(this);let f=vo.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}vo.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Cr.remove(`image:${e}`);let u=vo.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}vo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Cr.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var mc=class extends Ma{constructor(e){super(e)}load(e,t,i,s){let r=new Un,a=new Bu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tr=class extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ba=class extends tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fp=new Xe,lx=new I,cx=new I,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lx.setFromMatrixPosition(e.matrixWorld),t.position.copy(lx),cx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ru=new I,au=new Bt,Ts=new I,gc=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ru,au,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,au,Ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ru,au,Ts),Ts.x===1&&Ts.y===1&&Ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ru,au,Ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ar=new I,hx=new se,ux=new se,qn=class extends gc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ap*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(ap*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,hx,ux),t.subVectors(ux,hx)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ap*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qp=class extends Sa{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Xl*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xc=class extends tr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Xp=class extends Sa{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},Is=class extends tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends gc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vc=class extends tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var _c=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Up=new WeakMap,yc=class extends Ma{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Cr.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Up.has(a)===!0?(s&&s(Up.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Cr.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Up.set(o,c),Cr.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Cr.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _o=-90,yo=1,Go=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(_o,yo,e,t);s.layers=this.layers,this.add(s);let r=new qn(_o,yo,e,t);r.layers=this.layers,this.add(r);let a=new qn(_o,yo,e,t);a.layers=this.layers,this.add(a);let l=new qn(_o,yo,e,t);l.layers=this.layers,this.add(l);let o=new qn(_o,yo,e,t);o.layers=this.layers,this.add(o);let c=new qn(_o,yo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ku=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Mc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=BM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function BM(){this._document.hidden===!1&&this.reset()}var Ou=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)i[r+l]=i[l];a=t}else{a+=t;let l=t/a;this._mixBufferRegion(i,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=t*this._origIndex;this._mixBufferRegion(i,s,o,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(i[o]!==i[o+t]){l.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Bt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,i),Bt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=t+l;e[o]=e[o]*a+e[i+l]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]+e[i+a]*s}}},mm="\\[\\]\\.:\\/",kM=new RegExp("["+mm+"]","g"),gm="[^"+mm+"]",OM="[^"+mm.replace("\\.","")+"]",HM=/((?:WC+[\/:])*)/.source.replace("WC",gm),GM=/(WCOD+)?/.source.replace("WCOD",OM),VM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gm),WM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gm),qM=new RegExp("^"+HM+GM+VM+WM+"$"),XM=["material","materials","bones","map"],ou=["__proto__","constructor","prototype"],Yp=class{constructor(e,t,i){let s=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kM,"")}static parseTrackName(e){let t=qM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);XM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ou.includes(i)||ou.includes(t.objectIndex)||ou.includes(s)||ou.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Yp;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hu=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,l=new Array(a),o={endingStart:ha,endingEnd:ha};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);l[c]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bx,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,l=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let o=(e-r)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let a=this._updateTime(t),l=this._updateWeight(e);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ox:for(let h=0,f=o.length;h!==f;++h)o[h].evaluate(a),c[h].accumulateAdditive(l);break;case Af:default:for(let h=0,f=o.length;h!==f;++h)o[h].evaluate(a),c[h].accumulate(s,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===kx;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Ux){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let l=Math.floor(s/t);s-=t*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(i?(s.endingStart=ua,s.endingEnd=ua):(e?s.endingStart=this.zeroSlopeAtStart?ua:ha:s.endingStart=Gl,t?s.endingEnd=this.zeroSlopeAtEnd?ua:ha:s.endingEnd=Gl),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=t,l[1]=r+e,o[1]=i,this}},YM=new Float32Array(1),bc=class extends cs{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,l=e._interpolants,o=i.uuid,c=this._bindingsByRootAndName,h=c.get(o);h===void 0&&(h=new Map,c.set(o,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;p=new Ou(tn.create(i,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),a[f]=p}l[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let l=a.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,o[h]=c,o.pop(),e._byClipCacheIndex=null;let f=l.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,l=a.get(s),o=t[t.length-1],c=e._cacheIndex;o._cacheIndex=c,t[c]=o,t.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new dc(new Float32Array(2),new Float32Array(2),1,YM),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ya.findByName(s,e):e,l=a!==null?a.uuid:e,o=this._actionsByClip.get(l),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Af),o!==void 0){let f=o.actionByRoot.get(r);if(f!==void 0&&f.blendMode===i)return f;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Hu(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,l,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?ya.findByName(i,e):e,a=r?r.uuid:e,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let l=a.actionByRoot.get(t);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var $p=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function xm(n,e,t,i){let s=$M(i);switch(t){case am:return n*e;case rr:return n*e/s.components*s.byteLength;case Yu:return n*e/s.components*s.byteLength;case Fr:return n*e*2/s.components*s.byteLength;case $u:return n*e*2/s.components*s.byteLength;case om:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case Zu:return n*e*4/s.components*s.byteLength;case Pc:case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:case Qu:return Math.max(n,16)*Math.max(e,8)/4;case Ku:case ju:return Math.max(n,8)*Math.max(e,8)/2;case ef:case tf:case sf:case rf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nf:case Nc:case af:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case of:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ff:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case df:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _f:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yf:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mf:case bf:case Sf:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wf:case Ef:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fc:case Tf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $M(n){switch(n){case On:case nm:return{byteLength:1,components:1};case qo:case im:case Cn:return{byteLength:2,components:1};case qu:case Xu:return{byteLength:2,components:4};case fs:case Wu:case Hn:return{byteLength:4,components:1};case sm:case rm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function I1(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function eb(n){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nb=`#ifdef USE_ALPHAHASH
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
#endif`,ib=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ab=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ob=`#ifdef USE_AOMAP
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
#endif`,lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cb=`#ifdef USE_BATCHING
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
#endif`,hb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pb=`#ifdef USE_IRIDESCENCE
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
#endif`,mb=`#ifdef USE_BUMPMAP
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wb=`#define PI 3.141592653589793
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
} // validated`,Eb=`vec3 transformedNormal = objectNormal;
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
#endif`,Tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zb=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Nb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hb=`#ifdef USE_GRADIENTMAP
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
}`,Gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xb=`#ifdef USE_ANISOTROPY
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
#endif`,Yb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jb=`PhysicalMaterial material;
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
#endif`,jb=`uniform sampler2D dfgLUT;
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
}`,Qb=`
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
#endif`,eS=`#if defined( RE_IndirectDiffuse )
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
#endif`,tS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hS=`#if defined( USE_POINTS_UV )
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
#endif`,uS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pS=`#if defined( USE_MORPHCOLORS )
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
#endif`,mS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`#ifdef USE_MORPHTARGETS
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
#endif`,xS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SS=`#ifdef USE_NORMALMAP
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
#endif`,wS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ES=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kS=`float getShadowMask() {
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
}`,OS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,GS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,WS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$S=`#ifdef USE_TRANSMISSION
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
#endif`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform float backgroundBlurriness;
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`#include <common>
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
}`,o2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,c2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,v2=`#define MATCAP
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
}`,_2=`#define MATCAP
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
}`,y2=`#define NORMAL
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
}`,M2=`#define NORMAL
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
}`,b2=`#define PHONG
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
}`,S2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,E2=`#define STANDARD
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
}`,T2=`#define TOON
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
}`,A2=`#define TOON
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
}`,R2=`uniform float size;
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
}`,C2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,L2=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:tb,alphahash_pars_fragment:nb,alphamap_fragment:ib,alphamap_pars_fragment:sb,alphatest_fragment:rb,alphatest_pars_fragment:ab,aomap_fragment:ob,aomap_pars_fragment:lb,batching_pars_vertex:cb,batching_vertex:hb,begin_vertex:ub,beginnormal_vertex:fb,bsdfs:db,iridescence_fragment:pb,bumpmap_pars_fragment:mb,clipping_planes_fragment:gb,clipping_planes_pars_fragment:xb,clipping_planes_pars_vertex:vb,clipping_planes_vertex:_b,color_fragment:yb,color_pars_fragment:Mb,color_pars_vertex:bb,color_vertex:Sb,common:wb,defaultnormal_vertex:Eb,displacementmap_pars_vertex:Tb,displacementmap_vertex:Ab,emissivemap_fragment:Rb,emissivemap_pars_fragment:Cb,colorspace_fragment:Ib,colorspace_pars_fragment:Pb,envmap_fragment:zb,envmap_common_pars_fragment:Lb,envmap_pars_fragment:Db,envmap_pars_vertex:Nb,envmap_physical_pars_fragment:Xb,envmap_vertex:Fb,fog_vertex:Ub,fog_pars_vertex:Bb,fog_fragment:kb,fog_pars_fragment:Ob,gradientmap_pars_fragment:Hb,lightmap_pars_fragment:Gb,lights_lambert_fragment:Vb,lights_lambert_pars_fragment:Wb,lights_pars_begin:qb,lights_toon_fragment:Yb,lights_toon_pars_fragment:$b,lights_phong_fragment:Zb,lights_phong_pars_fragment:Kb,lights_physical_fragment:Jb,lights_physical_pars_fragment:jb,lights_fragment_begin:Qb,lights_fragment_maps:eS,lights_fragment_end:tS,lightprobes_pars_fragment:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:sS,logdepthbuf_pars_vertex:rS,logdepthbuf_vertex:aS,map_fragment:oS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:hS,metalnessmap_fragment:uS,metalnessmap_pars_fragment:fS,morphinstance_vertex:dS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:gS,morphtarget_vertex:xS,normal_fragment_begin:vS,normal_fragment_maps:_S,normal_pars_fragment:yS,normal_pars_vertex:MS,normal_vertex:bS,normalmap_pars_fragment:SS,clearcoat_normal_fragment_begin:wS,clearcoat_normal_fragment_maps:ES,clearcoat_pars_fragment:TS,iridescence_pars_fragment:AS,opaque_fragment:RS,packing:CS,premultiplied_alpha_fragment:IS,project_vertex:PS,dithering_fragment:zS,dithering_pars_fragment:LS,roughnessmap_fragment:DS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:FS,shadowmap_pars_vertex:US,shadowmap_vertex:BS,shadowmask_pars_fragment:kS,skinbase_vertex:OS,skinning_pars_vertex:HS,skinning_vertex:GS,skinnormal_vertex:VS,specularmap_fragment:WS,specularmap_pars_fragment:qS,tonemapping_fragment:XS,tonemapping_pars_fragment:YS,transmission_fragment:$S,transmission_pars_fragment:ZS,uv_pars_fragment:KS,uv_pars_vertex:JS,uv_vertex:jS,worldpos_vertex:QS,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:s2,cube_frag:r2,depth_vert:a2,depth_frag:o2,distance_vert:l2,distance_frag:c2,equirect_vert:h2,equirect_frag:u2,linedashed_vert:f2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:x2,meshmatcap_vert:v2,meshmatcap_frag:_2,meshnormal_vert:y2,meshnormal_frag:M2,meshphong_vert:b2,meshphong_frag:S2,meshphysical_vert:w2,meshphysical_frag:E2,meshtoon_vert:T2,meshtoon_frag:A2,points_vert:R2,points_frag:C2,shadow_vert:I2,shadow_frag:P2,sprite_vert:z2,sprite_frag:L2},Hc=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:nr});r.uniforms.tEquirect.value=t;let a=new et(s,r),l=t.minFilter;return t.minFilter===Ci&&(t.minFilter=yn),new Go(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Go(1,10,null),this._boxMesh=new et(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===sr||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lf(n,e,t){return new Hc(n,{minFilter:Ci,generateMipmaps:e,type:Cn,colorSpace:Vl,depthBuffer:t})}function $o(n,e,t){return new pn({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Xn,blending:nr,depthTest:!1,depthWrite:!1})}function c1(n){return $o(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function h1(n){return $o(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D2=256,u1=256,N2=512,ym=class{constructor(e){this._cubeMapGenerator=new zf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rf(6/r),16),D2),l=Math.min(2*a,u1),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Lf(a,!1,!1),i.texture.minFilter=yn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F2());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===sr||e.mapping===Nr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Rf(s),u1),N2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F2(){return $o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ns={basic:{uniforms:Qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Qn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Qn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Qn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Qn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Qn([De.points,De.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Qn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Qn([De.common,De.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Qn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Qn([De.sprite,De.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Qn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Qn([De.lights,De.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Ns.physical={uniforms:Qn([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var If={r:0,b:0,g:0},U2=new Xe,P1=new dt;P1.set(-1,0,0,0,1,0,0,0,1);function B2(n,e,t,i,s,r){let a=new Pe(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let x=_.mapping;(x===sr||x===Nr||x===Cc||x===Ic)&&y.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(y):_=e.get(_)}return _}function m(y){let _=y.background,x=d.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(y,x));let w=y.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==w){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ym(n)),x.renderTarget=p.fromTexture(_,w,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(y){let _=!1,x=v(y);x===null?E(a,l):x&&x.isColor&&(E(x,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new et(new sn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ra(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U2.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P1),c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Ht,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new et(new dn(2,2),new pn({name:"BackgroundMaterial",uniforms:Ra(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null))}function E(y,_){y.getRGB(If,pm(n)),t.buffers.color.setClear(If.r,If.g,If.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,E(a,l)},render:g,addToRenderList:b,dispose:S}}function k2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(P,D,z,N,U){let G=!1,H=f(P,N,z,D);r!==H&&(r=H,c(r.object)),G=d(P,N,z,U),G&&p(P,N,z,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(P,D,z,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,D,z,N){let U=N.wireframe===!0,G=i[D.id];G===void 0&&(G={},i[D.id]=G);let H=P.isInstancedMesh===!0?P.id:0,K=G[H];K===void 0&&(K={},G[H]=K);let O=K[z.id];O===void 0&&(O={},K[z.id]=O);let Y=O[U];return Y===void 0&&(Y=u(o()),O[U]=Y),Y}function u(P){let D=[],z=[],N=[];for(let U=0;U<t;U++)D[U]=0,z[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,D,z,N){let U=r.attributes,G=D.attributes,H=0,K=z.getAttributes();for(let O in K)if(K[O].location>=0){let ie=U[O],xe=G[O];if(xe===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),ie===void 0||ie.attribute!==xe||xe&&ie.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function p(P,D,z,N){let U={},G=D.attributes,H=0,K=z.getAttributes();for(let O in K)if(K[O].location>=0){let ie=G[O];ie===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let xe={};xe.attribute=ie,ie&&ie.data&&(xe.data=ie.data),U[O]=xe,H++}r.attributes=U,r.attributesNum=H,r.index=N}function v(){let P=r.newAttributes;for(let D=0,z=P.length;D<z;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let z=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;z[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),U[P]!==D&&(n.vertexAttribDivisor(P,D),U[P]=D)}function b(){let P=r.newAttributes,D=r.enabledAttributes;for(let z=0,N=D.length;z<N;z++)D[z]!==P[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function E(P,D,z,N,U,G,H){H===!0?n.vertexAttribIPointer(P,D,z,U,G):n.vertexAttribPointer(P,D,z,N,U,G)}function S(P,D,z,N){v();let U=N.attributes,G=z.getAttributes(),H=D.defaultAttributeValues;for(let K in G){let O=G[K];if(O.location>=0){let Y=U[K];if(Y===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let ie=Y.normalized,xe=Y.itemSize,He=e.get(Y);if(He===void 0)continue;let Z=He.buffer,_e=He.type,Fe=He.bytesPerElement,$e=_e===n.INT||_e===n.UNSIGNED_INT||Y.gpuType===Wu;if(Y.isInterleavedBufferAttribute){let Q=Y.data,fe=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ze=Y.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let be=0;be<O.locationSize;be++)g(O.location+be,Q.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<O.locationSize;be++)m(O.location+be);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let be=0;be<O.locationSize;be++)E(O.location+be,xe/O.locationSize,_e,ie,fe*Fe,(Ze+xe/O.locationSize*be)*Fe,$e)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)g(O.location+Q,Y.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Q=0;Q<O.locationSize;Q++)E(O.location+Q,xe/O.locationSize,_e,ie,xe*Fe,xe/O.locationSize*Q*Fe,$e)}}else if(H!==void 0){let ie=H[K];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(O.location,ie);break;case 3:n.vertexAttrib3fv(O.location,ie);break;case 4:n.vertexAttrib4fv(O.location,ie);break;default:n.vertexAttrib1fv(O.location,ie)}}}}b()}function y(){R();for(let P in i){let D=i[P];for(let z in D){let N=D[z];for(let U in N){let G=N[U];for(let H in G)h(G[H].object),delete G[H];delete N[U]}}delete i[P]}}function _(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let z in D){let N=D[z];for(let U in N){let G=N[U];for(let H in G)h(G[H].object),delete G[H];delete N[U]}}delete i[P.id]}function x(P){for(let D in i){let z=i[D];for(let N in z){let U=z[N];if(U[P.id]===void 0)continue;let G=U[P.id];for(let H in G)h(G[H].object),delete G[H];delete U[P.id]}}}function w(P){for(let D in i){let z=i[D],N=P.isInstancedMesh===!0?P.id:0,U=z[N];if(U!==void 0){for(let G in U){let H=U[G];for(let K in H)h(H[K].object),delete H[K];delete U[G]}delete z[N],Object.keys(z).length===0&&delete i[D]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function O2(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function H2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==Hn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:y,samples:_}}function G2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new os,l=new dt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,E=b*4,S=g.clippingState||null;o.value=S,S=h(p,u,E,d);for(let y=0;y!==E;++y)S[y]=t[y];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=o.value,p!==!0||m===null){let g=d+v*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,S=d;E!==v;++E,S+=4)a.copy(f[E]).applyMatrix4(b,l),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var f1=256,V2=3,W2=20,z1=256,L1=16,q2=3,X2=new I,Y2=new Pe,Yo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=X2}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(Y2));let m=new Go(i,s,h);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f1,Rf(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===Nr?this._setSize(e.image.length===0?f1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Lf(e,!1,!1),i=Math.log2(e)-V2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$2(),this._integrationMaterial=Z2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/L1);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-q2)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(z1*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function $2(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z1}u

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
	`)}function Z2(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L1}},`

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
	`)}function K2(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W2}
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
	`)}function J2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Cc||d===Ic)if(e.has(u)){let p=e.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Hc(p.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),l(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Cc||d===Ic,v=d===sr||d===Nr;if(p||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Yo(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||v&&b&&o(b)?(i===null&&(i=new Yo(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,d){return d===Cc?u.mapping=sr:d===Ic&&(u.mapping=Nr),u}function o(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function j2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function Q2(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,E=m.count>=65535?Ro:Pr,S=new E(Math.ceil(b/3)*6,1),y=S.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<b;w+=3){let C=x[w+0],P=x[w+1],D=x[w+2];y[R++]=C,y[R++]=P,y[R++]=P,y[R++]=D,y[R++]=D,y[R++]=C}}else{g=m.version;for(let x=0,w=0;x<b;x+=3){let R=x+0,C=x+1,P=x+2;y[w++]=R,y[w++]=C,y[w++]=C,y[w++]=P,y[w++]=P,y[w++]=R}}S.version=g;let _=r.get(p);_&&e.remove(_),r.set(p,S)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ew(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function tw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nw(n,e,t){let i=new WeakMap,s=new Pt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==f){let R=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let S=l.attributes.position.count*E,y=1;S>e.maxTextureSize&&(y=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*y*4*f),x=new Js(_,S,y,f);x.type=Hn,x.needsUpdate=!0;let w=E*4;for(let C=0;C<f;C++){let P=m[C],D=g[C],z=b[C],N=S*y*4*C;for(let U=0;U<P.count;U++){let G=U*w;d===!0&&(s.fromBufferAttribute(P,U),_[N+G+0]=s.x,_[N+G+1]=s.y,_[N+G+2]=s.z,_[N+G+3]=0),p===!0&&(s.fromBufferAttribute(D,U),_[N+G+4]=s.x,_[N+G+5]=s.y,_[N+G+6]=s.z,_[N+G+7]=0),v===!0&&(s.fromBufferAttribute(z,U),_[N+G+8]=s.x,_[N+G+9]=s.y,_[N+G+10]=s.z,_[N+G+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new se(S,y)},i.set(l,u),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function iw(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var sw={[Sc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Tc]:"CUSTOM_TONE_MAPPING"};function rw(n,e,t,i,s,r){let a=new fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ht;h.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let f=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new et(h,f),d=new us(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,b=null,E=[],S=!1,y=performance.now();this.setSize=function(_,x){a.setSize(_,x),l!==null&&l.setSize(_,x),o!==null&&o.setSize(_,x);for(let w=0;w<E.length;w++){let R=E[w];R.setSize&&R.setSize(_,x)}},this.setEffects=function(_){E=_,S=E.length>0&&E[0].isRenderPass===!0;let x=a.width,w=a.height;E.length>0&&l===null&&(l=new fn(x,w,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),o=new fn(x,w,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new js(x,w),r===!0&&(c.format=zs,c.type=Aa)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<E.length;C++){let P=E[C];P.setSize&&P.setSize(x,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===Xi&&E.length===0)return!1;if(b=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return S===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Xi,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),w=(x-y)/1e3;y=x;let R=a,C=l;for(let P=0;P<E.length;P++){let D=E[P];D.enabled!==!1&&(D.render(_,C,R,w),D.needsSwap!==!1&&(R=C,C=C===l?o:l))}if(p!==_.outputColorSpace||v!==_.toneMapping){p=_.outputColorSpace,v=_.toneMapping,f.defines={},Ct.getTransfer(p)===Ht&&(f.defines.SRGB_TRANSFER="");let P=sw[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(b),_.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var D1=new Un,N1=new js(1,1),F1=new ec(1),U1=new Js,B1=new Mu,k1=new jl,d1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),x1=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=d1[s];if(r===void 0&&(r=new Float32Array(s),d1[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nf(n,e){let t=p1[e];t===void 0&&(t=new Int32Array(e),p1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function hw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;x1.set(i),n.uniformMatrix2fv(this.addr,!1,x1),Dn(t,i)}}function uw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;g1.set(i),n.uniformMatrix3fv(this.addr,!1,g1),Dn(t,i)}}function fw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;m1.set(i),n.uniformMatrix4fv(this.addr,!1,m1),Dn(t,i)}}function dw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function xw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function Ff(n){return n.version===0&&(n.compareFunction=hm,n.needsUpdate=!0),n}function Mw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ff(N1):r=D1,t.setTexture2D(e||r,s)}function bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||B1,s)}function Sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ff(F1):r=k1,t.setTextureCube(e||r,s)}function ww(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||U1,s)}function Ew(n){switch(n){case 5126:return aw;case 35664:return ow;case 35665:return lw;case 35666:return cw;case 35674:return hw;case 35675:return uw;case 35676:return fw;case 5124:case 35670:return dw;case 35667:case 35671:return pw;case 35668:case 35672:return mw;case 35669:case 35673:return gw;case 5125:return xw;case 36294:return vw;case 36295:return _w;case 36296:return yw;case 35678:case 36198:case 36298:case 36306:case 35682:return Mw;case 35679:case 36299:case 36307:return bw;case 35680:case 36300:case 36308:case 36293:return Sw;case 36289:case 36303:case 36311:case 36292:return ww}}function Tw(n,e){n.uniform1fv(this.addr,e)}function Aw(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function Rw(n,e){let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function Cw(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function Iw(n,e){let t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pw(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zw(n,e){let t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lw(n,e){n.uniform1iv(this.addr,e)}function Dw(n,e){n.uniform2iv(this.addr,e)}function Nw(n,e){n.uniform3iv(this.addr,e)}function Fw(n,e){n.uniform4iv(this.addr,e)}function Uw(n,e){n.uniform1uiv(this.addr,e)}function Bw(n,e){n.uniform2uiv(this.addr,e)}function kw(n,e){n.uniform3uiv(this.addr,e)}function Ow(n,e){n.uniform4uiv(this.addr,e)}function Hw(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ff(N1):a=D1;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Gw(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||B1,r[a])}function Vw(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ff(F1):a=k1;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Ww(n,e,t){let i=this.cache,s=e.length,r=Nf(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||U1,r[a])}function qw(n){switch(n){case 5126:return Tw;case 35664:return Aw;case 35665:return Rw;case 35666:return Cw;case 35674:return Iw;case 35675:return Pw;case 35676:return zw;case 5124:case 35670:return Lw;case 35667:case 35671:return Dw;case 35668:case 35672:return Nw;case 35669:case 35673:return Fw;case 5125:return Uw;case 36294:return Bw;case 36295:return kw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Ww}}var Mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ew(t.type)}},bm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qw(t.type)}},Sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},vm=/(\w+)(\])?(\[|\.)?/g;function v1(n,e){n.seq.push(e),n.map[e.id]=e}function Xw(n,e,t){let i=n.name,s=i.length;for(vm.lastIndex=0;;){let r=vm.exec(i),a=vm.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){v1(t,c===void 0?new Mm(l,n,e):new bm(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new Sm(l),v1(t,f)),t=f}}}var Xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Xw(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yw=37297,$w=0;function Zw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var y1=new dt;function Kw(n){Ct._getMatrix(y1,Ct.workingColorSpace,n);let e=`mat3( ${y1.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Wl:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function M1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zw(n.getShaderSource(e),l)}else return r}function Jw(n,e){let t=Kw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jw={[Sc]:"Linear",[wc]:"Reinhard",[Ec]:"Cineon",[Ta]:"ACESFilmic",[Ac]:"AgX",[Rc]:"Neutral",[Tc]:"Custom"};function Qw(n,e){let t=jw[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pf=new I;function eE(){Ct.getLuminanceCoefficients(Pf);let n=Pf.x.toFixed(4),e=Pf.y.toFixed(4),t=Pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oc).join(`
`)}function nE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Oc(n){return n!==""}function b1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sE=/^[ \t]*#include +<([\w\d./]+)>/gm;function wm(n){return n.replace(sE,rE)}function rE(n,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wm(t)}var aE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w1(n){return n.replace(aE,oE)}function oE(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E1(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lE={[wa]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function cE(n){return lE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hE={[Nr]:"ENVMAP_MODE_REFRACTION"};function uE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fE={[Gu]:"ENVMAP_BLENDING_MULTIPLY",[Lx]:"ENVMAP_BLENDING_MIX",[Dx]:"ENVMAP_BLENDING_ADD"};function dE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fE[n.combine]||"ENVMAP_BLENDING_NONE"}function pE(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=cE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uE(t),f=dE(t),u=tE(t),d=nE(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Oc).join(`
`),m.length>0&&(m+=`
`)):(v=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oc).join(`
`),m=[E1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?Qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Jw("linearToOutputTexel",t.outputColorSpace),eE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oc).join(`
`)),a=wm(a),a=b1(a,t),a=S1(a,t),l=wm(l),l=b1(l,t),l=S1(l,t),a=w1(a),l=w1(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,E=g+m+l,S=_1(s,s.VERTEX_SHADER,b),y=_1(s,s.FRAGMENT_SHADER,E);s.attachShader(p,S),s.attachShader(p,y),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(C){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(y)||"",N=P.trim(),U=D.trim(),G=z.trim(),H=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,y);else{let O=M1(s,S,"vertex"),Y=M1(s,y,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+O+`
`+Y)}else N!==""?je("WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(K=!1);K&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(y),x=new Xo(s,p),w=iE(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Yw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$w++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}var mE=0,Em=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tm(e),t.set(e,i)),i}},Tm=class{constructor(e){this.id=mE++,this.code=e,this.usedTimes=0}};function gE(n){return n===Fr||n===Nc||n===Fc}function xE(n,e,t,i,s,r){let a=new Yl,l=new Em,o=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,C,P,D){let z=C.fog,N=P.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||U,G),K=u[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=Y!==void 0?Y.length:0,xe=0;N.morphAttributes.position!==void 0&&(xe=1),N.morphAttributes.normal!==void 0&&(xe=2),N.morphAttributes.color!==void 0&&(xe=3);let He,Z,_e,Fe;if(K){let Le=Ns[K];He=Le.vertexShader,Z=Le.fragmentShader}else{He=x.vertexShader,Z=x.fragmentShader;let Le=l.getVertexShaderStage(x),wt=l.getFragmentShaderStage(x);l.update(x,Le,wt),_e=Le.id,Fe=wt.id}let $e=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),fe=P.isInstancedMesh===!0,Ze=P.isBatchedMesh===!0,be=!!x.map,me=!!x.matcap,Oe=!!H,q=Oe&&H.isPMREMTexture===!0,re=!!x.aoMap,oe=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Be=!!x.displacementMap,Te=!!x.emissiveMap,St=!!x.metalnessMap,xt=!!x.roughnessMap,Ut=x.anisotropy>0,B=x.clearcoat>0,cn=x.diffuseRoughness>0,Mt=x.dispersion>0,$t=x.retroreflectivity>0,Me=x.iridescence>0,Qt=x.sheen>0,nt=x.transmission>0,at=Ut&&!!x.anisotropyMap,L=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,V=B&&!!x.clearcoatRoughnessMap,ce=cn&&!!x.diffuseRoughnessMap,ne=Me&&!!x.iridescenceMap,Se=Me&&!!x.iridescenceThicknessMap,Ae=Qt&&!!x.sheenColorMap,ee=Qt&&!!x.sheenRoughnessMap,te=!!x.specularMap,we=!!x.specularColorMap,Ge=!!x.specularIntensityMap,F=nt&&!!x.transmissionMap,j=nt&&!!x.thicknessMap,he=!!x.gradientMap,ye=!!x.alphaMap,Ie=x.alphaTest>0,ze=!!x.alphaHash,lt=!!x.extensions,ue=Xi;x.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(ue=n.toneMapping);let bt=q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Je={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:Z,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Ze,batchingColor:Ze&&P._colorsTexture!==null,instancing:fe,instancingColor:fe&&P.instanceColor!==null,instancingMorph:fe&&P.morphTexture!==null,outputColorSpace:$e===null?n.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:me,envMap:Oe,envMapMode:Oe&&H.mapping,envMapPMREM:q,envMapMaxLod:q?bt.length-1:null,envMapSize:q?bt[0].width:null,aoMap:re,lightMap:oe,bumpMap:ge,normalMap:de,displacementMap:Be,emissiveMap:Te,normalMapObjectSpace:de&&x.normalMapType===Gx,normalMapTangentSpace:de&&x.normalMapType===Uc,packedNormalMap:de&&x.normalMapType===Uc&&gE(x.normalMap.format),metalnessMap:St,roughnessMap:xt,anisotropy:Ut,anisotropyMap:at,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:cn,diffuseRoughnessMap:ce,dispersion:Mt,retroreflection:$t,iridescence:Me,iridescenceMap:ne,iridescenceThicknessMap:Se,sheen:Qt,sheenColorMap:Ae,sheenRoughnessMap:ee,specularMap:te,specularColorMap:we,specularIntensityMap:Ge,transmission:nt,transmissionMap:F,thicknessMap:j,gradientMap:he,opaque:x.transparent===!1&&x.blending===Wo&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ie,alphaHash:ze,combine:x.combine,mapUv:be&&d(x.map.channel),aoMapUv:re&&d(x.aoMap.channel),lightMapUv:oe&&d(x.lightMap.channel),bumpMapUv:ge&&d(x.bumpMap.channel),normalMapUv:de&&d(x.normalMap.channel),displacementMapUv:Be&&d(x.displacementMap.channel),emissiveMapUv:Te&&d(x.emissiveMap.channel),metalnessMapUv:St&&d(x.metalnessMap.channel),roughnessMapUv:xt&&d(x.roughnessMap.channel),anisotropyMapUv:at&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:we&&d(x.specularColorMap.channel),specularIntensityMapUv:Ge&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:ye&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(de||Ut),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(be||ye),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===Ht,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(x.emissiveMap.colorSpace)===Ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gt,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=o.has(1),Je.vertexUv2s=o.has(2),Je.vertexUv3s=o.has(3),o.clear(),Je}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let w=u[x.type],R;if(w){let C=Ns[w];R=or.clone(C.uniforms)}else R=x.uniforms;return R}function E(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new pE(n,w,x,s),c.push(R),h.set(w,R)),R}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){l.remove(x)}function _(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:_}}function vE(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _E(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function T1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function A1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,v,m,g){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[e]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=g),e++,b}function o(u,d,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);let E=l(u,d,p,v,m,g);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):t.push(E)}function c(u,d,p,v,m,g){let b=l(u,d,p,v,m,g);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,d){t.length>1&&t.sort(u||_E),i.length>1&&i.sort(d||T1),s.length>1&&s.sort(d||T1)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function yE(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new A1,n.set(i,[a])):s>=r.length?(a=new A1,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ME(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function bE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var SE=0;function wE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function EE(n){let e=new ME,t=bE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Xe,a=new Xe;function l(c){let h=0,f=0,u=0,d=0,p=0,v=0,m=0,g=0,b=0,E=0,S=0,y=0,_=0,x=0,w=0,R=0;c.sort(wE);for(let P=0,D=c.length;P<D;P++){let z=c[P],N=z.color,U=z.intensity,G=z.distance,H=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Fr?H=z.shadow.map.texture:H=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(z.isSunLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let O=z.shadow,Y=t.get(z);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=H;let ie=O.getViewportCount();for(let xe=0;xe<ie;xe++)i.sunShadowMatrix[v+xe]=O.getMatrix(xe),i.sunShadowCascade[v+xe]=O._cascadeData[xe];v+=ie,p++}i.sun[d]=K,d++}else if(z.isDirectionalLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let O=z.shadow,Y=t.get(z);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=z.shadow.matrix,y++}i.directional[m]=K,m++}else if(z.isSpotLight){let K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(N).multiplyScalar(U),K.distance=G,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,i.spot[b]=K;let O=z.shadow;if(z.map&&(i.spotLightMap[w]=z.map,w++,O.updateMatrices(z),z.castShadow&&R++),i.spotLightMatrix[b]=O.matrix,z.castShadow){let Y=t.get(z);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=H,x++}b++}else if(z.isRectAreaLight){let K=e.get(z);K.color.copy(N).multiplyScalar(U),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),i.rectArea[E]=K,E++}else if(z.isPointLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity),K.distance=z.distance,K.decay=z.decay,z.castShadow){let O=z.shadow,Y=t.get(z);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=z.shadow.matrix,_++}i.point[g]=K,g++}else if(z.isHemisphereLight){let K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(U),K.groundColor.copy(z.groundColor).multiplyScalar(U),i.hemi[S]=K,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=b,i.rectArea.length=E,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=b,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=w,i.version=SE++)}function o(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let S=c[b];if(S.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:i}}function R1(n){let e=new EE(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function o(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function TE(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new R1(n),e.set(s,[l])):r>=a.length?(l=new R1(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var AE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RE=`uniform sampler2D shadow_pass;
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
}`,CE=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],IE=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],C1=new Xe,kc=new I,_m=new I;function PE(n,e,t){let i=new Cs,s=new se,r=new se,a=new Pt,l=new Pu,o=new zu,c={},h=t.maxTextureSize,f={[Ps]:Xn,[Xn]:Ps,[Gt]:Gt},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:AE,fragmentShader:RE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(_,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===px&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),D=n.state;D.setBlending(nr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=g!==this.type;z&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=_.length;N<U;N++){let G=_[N],H=G.shadow;if(H===void 0){je("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=O,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Vo){if(G.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:Fr,type:Cn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new js(s.x,s.y,Hn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=As,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else G.isPointLight?(H.map=new Hc(s.x),H.map.depthTexture=new ec(s.x,fs)):(H.map=new fn(s.x,s.y),H.map.depthTexture=new js(s.x,s.y,fs)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=As,this.type===wa?(H.map.depthTexture.compareFunction=O?cm:lm,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,w);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let xe=0;xe<Y;xe++){let He=H.getCamera(xe);if(G.isPointLight){let Z=H.camera,_e=H.matrix,Fe=G.distance||Z.far;Fe!==Z.far&&(Z.far=Fe,Z.updateProjectionMatrix()),kc.setFromMatrixPosition(G.matrixWorld),Z.position.copy(kc),_m.copy(Z.position),_m.add(CE[xe]),Z.up.copy(IE[xe]),Z.lookAt(_m),Z.updateMatrixWorld(),_e.makeTranslation(-kc.x,-kc.y,-kc.z),C1.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(C1,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(H.map),n.clear());let Z=H.getViewport(xe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=H.getFrustum(xe),S(x,w,He,G,ie,this.type)}H.isPointLightShadow!==!0&&this.type===Vo&&b(H,w),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,C,P)};function b(_,x){let w=e.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new fn(s.x,s.y,{format:Fr,type:Cn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function E(_,x,w,R){let C=null,P=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?o:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=C.uuid,z=x.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[z];U===void 0&&(U=C.clone(),N[z]=U,x.addEventListener("dispose",y)),C=U}if(C.visible=x.visible,C.wireframe=x.wireframe,R===Vo?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:f[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=w}return C}function S(_,x,w,R,C,P){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Vo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let N=e.update(_),U=_.material;if(Array.isArray(U)){let G=N.groups;for(let H=0,K=G.length;H<K;H++){let O=G[H],Y=U[O.materialIndex];if(Y&&Y.visible){let ie=E(_,Y,R,P);_.onBeforeShadow(n,_,x,w,N,ie,O),n.renderBufferDirect(w,null,N,ie,_,O),_.onAfterShadow(n,_,x,w,N,ie,O)}}}else if(U.visible){let G=E(_,U,R,P);_.onBeforeShadow(n,_,x,w,N,G,null),n.renderBufferDirect(w,null,N,G,_,null),_.onAfterShadow(n,_,x,w,N,G,null)}}let z=_.children;for(let N=0,U=z.length;N<U;N++)S(z[N],x,w,R,C,P)}function y(_){_.target.removeEventListener("dispose",y);for(let w in c){let R=c[w],C=_.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function zE(n,e){function t(){let F=!1,j=new Pt,he=null,ye=new Pt(0,0,0,0);return{setMask:function(Ie){he!==Ie&&!F&&(n.colorMask(Ie,Ie,Ie,Ie),he=Ie)},setLocked:function(Ie){F=Ie},setClear:function(Ie,ze,lt,ue,bt){bt===!0&&(Ie*=ue,ze*=ue,lt*=ue),j.set(Ie,ze,lt,ue),ye.equals(j)===!1&&(n.clearColor(Ie,ze,lt,ue),ye.copy(j))},reset:function(){F=!1,he=null,ye.set(-1,0,0,0)}}}function i(){let F=!1,j=!1,he=null,ye=null,Ie=null;return{setReversed:function(ze){if(j!==ze){let lt=e.get("EXT_clip_control");ze?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),j=ze;let ue=Ie;Ie=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(ze){ze?Q(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(ze){he!==ze&&!F&&(n.depthMask(ze),he=ze)},setFunc:function(ze){if(j&&(ze=jx[ze]),ye!==ze){switch(ze){case hu:n.depthFunc(n.NEVER);break;case uu:n.depthFunc(n.ALWAYS);break;case fu:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case du:n.depthFunc(n.EQUAL);break;case pu:n.depthFunc(n.GEQUAL);break;case mu:n.depthFunc(n.GREATER);break;case gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=ze}},setLocked:function(ze){F=ze},setClear:function(ze){Ie!==ze&&(Ie=ze,j&&(ze=1-ze),n.clearDepth(ze))},reset:function(){F=!1,he=null,ye=null,Ie=null,j=!1}}}function s(){let F=!1,j=null,he=null,ye=null,Ie=null,ze=null,lt=null,ue=null,bt=null;return{setTest:function(Je){F||(Je?Q(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(Je){j!==Je&&!F&&(n.stencilMask(Je),j=Je)},setFunc:function(Je,Le,wt){(he!==Je||ye!==Le||Ie!==wt)&&(n.stencilFunc(Je,Le,wt),he=Je,ye=Le,Ie=wt)},setOp:function(Je,Le,wt){(ze!==Je||lt!==Le||ue!==wt)&&(n.stencilOp(Je,Le,wt),ze=Je,lt=Le,ue=wt)},setLocked:function(Je){F=Je},setClear:function(Je){bt!==Je&&(n.clearStencil(Je),bt=Je)},reset:function(){F=!1,j=null,he=null,ye=null,Ie=null,ze=null,lt=null,ue=null,bt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,S=null,y=null,_=null,x=null,w=new Pe(0,0,0),R=0,C=!1,P=null,D=null,z=null,N=null,U=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=K>=2);let Y=null,ie={},xe=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Z=new Pt().fromArray(xe),_e=new Pt().fromArray(He);function Fe(F,j,he,ye){let Ie=new Uint8Array(4),ze=n.createTexture();n.bindTexture(F,ze),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<he;lt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(j+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return ze}let $e={};$e[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Q(n.DEPTH_TEST),a.setFunc(bo),de(!1),Be(Zp),Q(n.CULL_FACE),oe(nr);function Q(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function fe(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ze(F,j){return F===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[F]===j?!1:(n.bindFramebuffer(F,j),u[F]=j,!0)}function be(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),u[F]||null}function me(F,j){let he=p,ye=!1;if(F){he=d.get(j),he===void 0&&(he=[],d.set(j,he));let Ie=F.textures;if(he.length!==Ie.length||he[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,lt=Ie.length;ze<lt;ze++)he[ze]=n.COLOR_ATTACHMENT0+ze;he.length=Ie.length,ye=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ye=!0);ye&&n.drawBuffers(he)}function Oe(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let q={[Ea]:n.FUNC_ADD,[gx]:n.FUNC_SUBTRACT,[xx]:n.FUNC_REVERSE_SUBTRACT};q[vx]=n.MIN,q[_x]=n.MAX;let re={[yx]:n.ZERO,[Mx]:n.ONE,[bx]:n.SRC_COLOR,[jp]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Tx]:n.DST_COLOR,[wx]:n.DST_ALPHA,[Sx]:n.ONE_MINUS_SRC_COLOR,[Qp]:n.ONE_MINUS_SRC_ALPHA,[Ax]:n.ONE_MINUS_DST_COLOR,[Ex]:n.ONE_MINUS_DST_ALPHA,[Cx]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Px]:n.CONSTANT_ALPHA,[zx]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(F,j,he,ye,Ie,ze,lt,ue,bt,Je){if(F===nr){m===!0&&(fe(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),F!==mx){if(F!==g||Je!==C){if((b!==Ea||y!==Ea)&&(n.blendEquation(n.FUNC_ADD),b=Ea,y=Ea),Je)switch(F){case Wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.ONE,n.ONE);break;case Kp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",F);break}else switch(F){case Wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kp:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jp:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",F);break}E=null,S=null,_=null,x=null,w.set(0,0,0),R=0,g=F,C=Je}return}Ie=Ie||j,ze=ze||he,lt=lt||ye,(j!==b||Ie!==y)&&(n.blendEquationSeparate(q[j],q[Ie]),b=j,y=Ie),(he!==E||ye!==S||ze!==_||lt!==x)&&(n.blendFuncSeparate(re[he],re[ye],re[ze],re[lt]),E=he,S=ye,_=ze,x=lt),(ue.equals(w)===!1||bt!==R)&&(n.blendColor(ue.r,ue.g,ue.b,bt),w.copy(ue),R=bt),g=F,C=!1}function ge(F,j){F.side===Gt?fe(n.CULL_FACE):Q(n.CULL_FACE);let he=F.side===Xn;j&&(he=!he),de(he),F.blending===Wo&&F.transparent===!1?oe(nr):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ye=F.stencilWrite;l.setTest(ye),ye&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(F){P!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),P=F)}function Be(F){F!==fx?(Q(n.CULL_FACE),F!==D&&(F===Zp?n.cullFace(n.BACK):F===dx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),D=F}function Te(F){F!==z&&(H&&n.lineWidth(F),z=F)}function St(F,j,he){F?(Q(n.POLYGON_OFFSET_FILL),(N!==j||U!==he)&&(N=j,U=he,a.getReversed()&&(j=-j,he=-he),n.polygonOffset(j,he))):fe(n.POLYGON_OFFSET_FILL)}function xt(F){F?Q(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function Ut(F){F===void 0&&(F=n.TEXTURE0+G-1),Y!==F&&(n.activeTexture(F),Y=F)}function B(F,j,he){he===void 0&&(Y===null?he=n.TEXTURE0+G-1:he=Y);let ye=ie[he];ye===void 0&&(ye={type:void 0,texture:void 0},ie[he]=ye),(ye.type!==F||ye.texture!==j)&&(Y!==he&&(n.activeTexture(he),Y=he),n.bindTexture(F,j||$e[F]),ye.type=F,ye.texture=j)}function cn(){let F=ie[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function Me(){try{n.texSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function Qt(){try{n.texSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function at(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function V(){try{n.texImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function ne(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function Se(F,j){f[F]!==j&&(n.pixelStorei(F,j),f[F]=j)}function Ae(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function ee(F){_e.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),_e.copy(F))}function te(F,j){let he=c.get(j);he===void 0&&(he=new WeakMap,c.set(j,he));let ye=he.get(F);ye===void 0&&(ye=n.getUniformBlockIndex(j,F.name),n.uniformBlockBinding(j,ye,ye),he.set(F,ye))}function we(F,j,he){let Ie=c.get(j).get(F);o[Ie]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ie,he),o[Ie]=he)}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,ie={},u={},o={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,S=null,y=null,_=null,x=null,w=new Pe(0,0,0),R=0,C=!1,P=null,D=null,z=null,N=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Q,disable:fe,bindFramebuffer:Ze,getBoundFramebuffer:be,drawBuffers:me,useProgram:Oe,setBlending:oe,setMaterial:ge,setFlipSided:de,setCullFace:Be,setLineWidth:Te,setPolygonOffset:St,setScissorTest:xt,activeTexture:Ut,bindTexture:B,unbindTexture:cn,compressedTexImage2D:Mt,compressedTexImage3D:$t,texImage2D:V,texImage3D:ce,pixelStorei:Se,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:we,texStorage2D:L,texStorage3D:T,texSubImage2D:Me,texSubImage3D:Qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:at,scissor:Ae,viewport:ee,reset:Ge}}function LE(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):So("canvas")}function b(L,T,V){let ce=1,ne=at(L);if((ne.width>V||ne.height>V)&&(ce=V/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Se=Math.floor(ce*ne.width),Ae=Math.floor(ce*ne.height);u===void 0&&(u=g(Se,Ae));let ee=T?g(Se,Ae):u;return ee.width=Se,ee.height=Ae,ee.getContext("2d").drawImage(L,0,0,Se,Ae),je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Se+"x"+Ae+")."),ee}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function E(L){return L.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,T,V,ce,ne,Se=!1){if(L!==null){if(n[L]!==void 0)return n[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ae;ce&&(Ae=e.get("EXT_texture_norm16"),Ae||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===n.RED&&(V===n.FLOAT&&(ee=n.R32F),V===n.HALF_FLOAT&&(ee=n.R16F),V===n.UNSIGNED_BYTE&&(ee=n.R8),V===n.UNSIGNED_SHORT&&Ae&&(ee=Ae.R16_EXT),V===n.SHORT&&Ae&&(ee=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.R8UI),V===n.UNSIGNED_SHORT&&(ee=n.R16UI),V===n.UNSIGNED_INT&&(ee=n.R32UI),V===n.BYTE&&(ee=n.R8I),V===n.SHORT&&(ee=n.R16I),V===n.INT&&(ee=n.R32I)),T===n.RG&&(V===n.FLOAT&&(ee=n.RG32F),V===n.HALF_FLOAT&&(ee=n.RG16F),V===n.UNSIGNED_BYTE&&(ee=n.RG8),V===n.UNSIGNED_SHORT&&Ae&&(ee=Ae.RG16_EXT),V===n.SHORT&&Ae&&(ee=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RG8UI),V===n.UNSIGNED_SHORT&&(ee=n.RG16UI),V===n.UNSIGNED_INT&&(ee=n.RG32UI),V===n.BYTE&&(ee=n.RG8I),V===n.SHORT&&(ee=n.RG16I),V===n.INT&&(ee=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),V===n.UNSIGNED_INT&&(ee=n.RGB32UI),V===n.BYTE&&(ee=n.RGB8I),V===n.SHORT&&(ee=n.RGB16I),V===n.INT&&(ee=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),V===n.UNSIGNED_INT&&(ee=n.RGBA32UI),V===n.BYTE&&(ee=n.RGBA8I),V===n.SHORT&&(ee=n.RGBA16I),V===n.INT&&(ee=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&Ae&&(ee=Ae.RGB16_EXT),V===n.SHORT&&Ae&&(ee=Ae.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),T===n.RGBA){let te=Se?Wl:Ct.getTransfer(ne);V===n.FLOAT&&(ee=n.RGBA32F),V===n.HALF_FLOAT&&(ee=n.RGBA16F),V===n.UNSIGNED_BYTE&&(ee=te===Ht?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&Ae&&(ee=Ae.RGBA16_EXT),V===n.SHORT&&Ae&&(ee=Ae.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(L,T){let V;return L?T===null||T===fs||T===Aa?V=n.DEPTH24_STENCIL8:T===Hn?V=n.DEPTH32F_STENCIL8:T===qo&&(V=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fs||T===Aa?V=n.DEPTH_COMPONENT24:T===Hn?V=n.DEPTH_COMPONENT32F:T===qo&&(V=n.DEPTH_COMPONENT16),V}function w(L,T){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){let T=new WeakRef(L);i.get(L).__ref=T,p.add(T),v.register(L,T,T)}function C(L){let T=i.get(L).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function P(L){z(L.target)}function D(L){N(L.target)}function z(L){L.removeEventListener("dispose",P),C(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",D),C(L),K(L)}function U(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):z(T))}p.clear(),f.clear()}function G(L){let T=i.get(L);if(T.__webglInit===void 0)return;let V=L.source,ce=d.get(V);if(ce){let ne=ce[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(L),Object.keys(ce).length===0&&d.delete(V)}i.remove(L)}function H(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let V=L.source,ce=d.get(V);delete ce[T.__cacheKey],a.memory.textures--}function K(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&z(V),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let Se=0;Se<T.__webglFramebuffer[ne].length;Se++)n.deleteFramebuffer(T.__webglFramebuffer[ne][Se]);else n.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[ne]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=L.textures;for(let ne=0,Se=ce.length;ne<Se;ne++){let Ae=i.get(ce[ne]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(ce[ne])}i.remove(L)}let O=0;function Y(){O=0}function ie(){return O}function xe(L){O=L}function He(){let L=O;return L>=s.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,L}function Z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function _e(L,T){let V=i.get(L);if(L.isVideoTexture&&Qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let ce=L.image;if(ce===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function Fe(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){oe(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function $e(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){oe(V,L,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function Q(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){ge(V,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let fe={[ls]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[xu]:n.MIRRORED_REPEAT},Ze={[on]:n.NEAREST,[Vu]:n.NEAREST_MIPMAP_NEAREST,[tm]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Fx]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},be={[Wx]:n.NEVER,[hm]:n.ALWAYS,[qx]:n.LESS,[lm]:n.LEQUAL,[Xx]:n.EQUAL,[cm]:n.GEQUAL,[Yx]:n.GREATER,[$x]:n.NOTEQUAL};function me(L,T){let V=T.magFilter,ce=T.minFilter;if(T.type===Hn&&T.format!==As&&T.format!==zs&&e.has("OES_texture_float_linear")===!1&&((V!==on||ce!==on&&ce!==Vu)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=on,ce=ce!==on&&ce!==yn&&T.mipmaps.length>0?Vu:on),n.texParameteri(L,n.TEXTURE_WRAP_S,fe[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,fe[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,fe[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ze[V]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ze[ce]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==tm&&T.minFilter!==Ci||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));let ce=T.source,ne=d.get(ce);ne===void 0&&(ne={},d.set(ce,ne));let Se=Z(T);if(Se!==L.__cacheKey){ne[Se]===void 0&&(ne[Se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[Se].usedTimes++;let Ae=ne[L.__cacheKey];Ae!==void 0&&(ne[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&H(T)),L.__cacheKey=Se,L.__webglTexture=ne[Se].texture}return V}function q(L,T,V){return Math.floor(Math.floor(L/V)/T)}function re(L,T,V,ce){let Se=L.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,ce,T.data);else{Se.sort((Ge,F)=>Ge.start-F.start);let Ae=0;for(let Ge=1;Ge<Se.length;Ge++){let F=Se[Ae],j=Se[Ge],he=F.start+F.count,ye=q(j.start,T.width,4),Ie=q(F.start,T.width,4);j.start<=he+1&&ye===Ie&&q(j.start+j.count-1,T.width,4)===ye?F.count=Math.max(F.count,j.start+j.count-F.start):(++Ae,Se[Ae]=j)}Se.length=Ae+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ge=0,F=Se.length;Ge<F;Ge++){let j=Se[Ge],he=Math.floor(j.start/4),ye=Math.ceil(j.count/4),Ie=he%T.width,ze=Math.floor(he/T.width),lt=ye,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,Ie,ze,lt,ue,V,ce,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function oe(L,T,V){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);let ne=Oe(L,T),Se=T.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+V);let Ae=i.get(Se);if(Se.version!==Ae.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ue=Ct.getPrimaries(Ct.workingColorSpace),bt=T.colorSpace===ar?null:Ct.getPrimaries(T.colorSpace),Je=T.colorSpace===ar||ue===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let te=b(T.image,!1,s.maxTextureSize);te=nt(T,te);let we=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),F=_(T.internalFormat,we,Ge,T.normalized,T.colorSpace,T.isVideoTexture);me(ce,T);let j,he=T.mipmaps,ye=T.isVideoTexture!==!0,Ie=Ae.__version===void 0||ne===!0,ze=Se.dataReady,lt=w(T,te);if(T.isDepthTexture)F=x(T.format===zs,T.type),Ie&&(ye?t.texStorage2D(n.TEXTURE_2D,1,F,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,F,te.width,te.height,0,we,Ge,null));else if(T.isDataTexture)if(he.length>0){ye&&Ie&&t.texStorage2D(n.TEXTURE_2D,lt,F,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)j=he[ue],ye?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,we,Ge,j.data):t.texImage2D(n.TEXTURE_2D,ue,F,j.width,j.height,0,we,Ge,j.data);T.generateMipmaps=!1}else ye?(Ie&&t.texStorage2D(n.TEXTURE_2D,lt,F,te.width,te.height),ze&&re(T,te,we,Ge)):t.texImage2D(n.TEXTURE_2D,0,F,te.width,te.height,0,we,Ge,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,F,he[0].width,he[0].height,te.depth);for(let ue=0,bt=he.length;ue<bt;ue++)if(j=he[ue],T.format!==Gn)if(we!==null)if(ye){if(ze)if(T.layerUpdates.size>0){let Je=xm(j.width,j.height,T.format,T.type);for(let Le of T.layerUpdates){let wt=j.data.subarray(Le*Je/j.data.BYTES_PER_ELEMENT,(Le+1)*Je/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Le,j.width,j.height,1,we,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,we,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,F,j.width,j.height,te.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,we,Ge,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,F,j.width,j.height,te.depth,0,we,Ge,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&Ie&&t.texStorage2D(n.TEXTURE_2D,lt,F,he[0].width,he[0].height);for(let ue=0,bt=he.length;ue<bt;ue++)j=he[ue],T.format!==Gn?we!==null?ye?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,we,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,F,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,we,Ge,j.data):t.texImage2D(n.TEXTURE_2D,ue,F,j.width,j.height,0,we,Ge,j.data)}else if(T.isDataArrayTexture)if(ye){if(Ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,F,te.width,te.height,te.depth),ze)if(T.layerUpdates.size>0){let ue=xm(te.width,te.height,T.format,T.type);for(let bt of T.layerUpdates){let Je=te.data.subarray(bt*ue/te.data.BYTES_PER_ELEMENT,(bt+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,te.width,te.height,1,we,Ge,Je)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,we,Ge,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,te.width,te.height,te.depth,0,we,Ge,te.data);else if(T.isData3DTexture)ye?(Ie&&t.texStorage3D(n.TEXTURE_3D,lt,F,te.width,te.height,te.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,we,Ge,te.data)):t.texImage3D(n.TEXTURE_3D,0,F,te.width,te.height,te.depth,0,we,Ge,te.data);else if(T.isFramebufferTexture){if(Ie)if(ye)t.texStorage2D(n.TEXTURE_2D,lt,F,te.width,te.height);else{let ue=te.width,bt=te.height;for(let Je=0;Je<lt;Je++)t.texImage2D(n.TEXTURE_2D,Je,F,ue,bt,0,we,Ge,null),ue>>=1,bt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),f.add(T),ue.onpaint=wt=>{let Tn=wt.changedElements;for(let ts of f)Tn.includes(ts.image)&&(ts.needsUpdate=!0)},ue.requestPaint();return}let bt;try{bt=ue.getElementImageDefaultSize(te)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;ue.requestPaint();return}let Je=Math.ceil(bt.width),Le=Math.ceil(bt.height);if(Je===0||Le===0)return;(Ie||L.__width!==Je||L.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Je,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Je,L.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Je,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ye&&Ie){let ue=at(he[0]);t.texStorage2D(n.TEXTURE_2D,lt,F,ue.width,ue.height)}for(let ue=0,bt=he.length;ue<bt;ue++)j=he[ue],ye?ze&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,we,Ge,j):t.texImage2D(n.TEXTURE_2D,ue,F,we,Ge,j);T.generateMipmaps=!1}else if(ye){if(Ie){let ue=at(te);t.texStorage2D(n.TEXTURE_2D,lt,F,ue.width,ue.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ge,te)}else t.texImage2D(n.TEXTURE_2D,0,F,we,Ge,te);E(T)&&T.mipmapsAutoUpdate===!0&&S(ce),Ae.__version=Se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ge(L,T,V){if(T.image.length!==6)return;let ce=Oe(L,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);let Se=i.get(ne);if(ne.version!==Se.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);let Ae=Ct.getPrimaries(Ct.workingColorSpace),ee=T.colorSpace===ar?null:Ct.getPrimaries(T.colorSpace),te=T.colorSpace===ar||Ae===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,Ge=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Le=0;Le<6;Le++)!we&&!Ge?F[Le]=b(T.image[Le],!0,s.maxCubemapSize):F[Le]=Ge?T.image[Le].image:T.image[Le],F[Le]=nt(T,F[Le]);let j=F[0],he=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),Ie=_(T.internalFormat,he,ye,T.normalized,T.colorSpace),ze=T.isVideoTexture!==!0,lt=Se.__version===void 0||ce===!0,ue=ne.dataReady,bt=w(T,j);me(n.TEXTURE_CUBE_MAP,T);let Je;if(T.isDepthTexture){if(Ie=x(T.format===zs,T.type),lt)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ie,j.width,j.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ie,j.width,j.height,0,he,ye,null)}else if(we){ze&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ie,j.width,j.height);for(let Le=0;Le<6;Le++){Je=F[Le].mipmaps;for(let wt=0;wt<Je.length;wt++){let Tn=Je[wt];T.format!==Gn?he!==null?ze?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,0,0,Tn.width,Tn.height,he,Tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,Ie,Tn.width,Tn.height,0,Tn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,0,0,Tn.width,Tn.height,he,ye,Tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt,Ie,Tn.width,Tn.height,0,he,ye,Tn.data)}}}else{if(Je=T.mipmaps,ze&&lt){Je.length>0&&bt++;let Le=at(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Ie,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Ge){ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,F[Le].width,F[Le].height,he,ye,F[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ie,F[Le].width,F[Le].height,0,he,ye,F[Le].data);for(let wt=0;wt<Je.length;wt++){let ts=Je[wt].image[Le].image;ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,0,0,ts.width,ts.height,he,ye,ts.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,Ie,ts.width,ts.height,0,he,ye,ts.data)}}else{ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,he,ye,F[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ie,he,ye,F[Le]);for(let wt=0;wt<Je.length;wt++){let Tn=Je[wt];ze?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,0,0,he,ye,Tn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,wt+1,Ie,he,ye,Tn.image[Le])}}}E(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Se.__version=ne.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function de(L,T,V,ce,ne,Se){let Ae=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),te=_(V.internalFormat,Ae,ee,V.normalized,V.colorSpace),we=i.get(T),Ge=i.get(V);if(Ge.__renderTarget=T,!we.__hasExternalTextures){let F=Math.max(1,T.width>>Se),j=Math.max(1,T.height>>Se);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Se,te,F,j,T.depth,0,Ae,ee,null):t.texImage2D(ne,Se,te,F,j,0,Ae,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Me(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ne,Ge.__webglTexture,0,$t(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ne,Ge.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(L,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let ce=T.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,Se=x(T.stencilBuffer,ne),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(T),Se,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(T),Se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Se,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,L)}else{let ce=T.textures;for(let ne=0;ne<ce.length;ne++){let Se=ce[ne],Ae=r.convert(Se.format,Se.colorSpace),ee=r.convert(Se.type),te=_(Se.internalFormat,Ae,ee,Se.normalized,Se.colorSpace);Me(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(T),te,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(T),te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(L,T,V){let ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(T.depthTexture);ne.__renderTarget=T;let Se=ce?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),ce?Q(T.depthTexture,0):_e(T.depthTexture,0);let Ae=ne.__webglTexture,ee=$t(T),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,we=T.depthTexture.format===zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===As)Me(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,te,Ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,we,te,Ae,0);else if(T.depthTexture.format===zs)Me(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,te,Ae,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,we,te,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(L){let T=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ce=0;ce<6;ce++)Te(T.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Te(T.__webglFramebuffer[0],L,0):Te(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),Be(T.__webglDepthbuffer[ce],L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Se)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Be(T.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(L,T,V){let ce=i.get(L);T!==void 0&&de(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&St(L)}function Ut(L){let T=L.texture,V=i.get(L),ce=i.get(T);L.addEventListener("dispose",D),R(L);let ne=L.textures,Se=L.isWebGLCubeRenderTarget===!0,Ae=ne.length>1;if(Ae||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,a.memory.textures++),Se){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let te=0;te<T.mipmaps.length;te++)V.__webglFramebuffer[ee][te]=n.createFramebuffer()}else V.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)V.__webglFramebuffer[ee]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ee=0,te=ne.length;ee<te;ee++){let we=i.get(ne[ee]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Me(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];V.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let we=r.convert(te.format,te.colorSpace),Ge=r.convert(te.type),F=_(te.internalFormat,we,Ge,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),j=$t(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),me(n.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)de(V.__webglFramebuffer[ee][te],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else de(V.__webglFramebuffer[ee],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ee=0,te=ne.length;ee<te;ee++){let we=ne[ee],Ge=i.get(we),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ge.__webglTexture),me(F,we),de(V.__webglFramebuffer,L,we,n.COLOR_ATTACHMENT0+ee,F,0),E(we)&&S(F)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),me(ee,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)de(V.__webglFramebuffer[te],L,T,n.COLOR_ATTACHMENT0,ee,te);else de(V.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ee,0);E(T)?S(ee):T.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&St(L)}function B(L){let T=L.textures;for(let V=0,ce=T.length;V<ce;V++){let ne=T[V];if(E(ne)&&ne.mipmapsAutoUpdate===!0){let Se=y(L),Ae=i.get(ne).__webglTexture;t.bindTexture(Se,Ae),S(Se),t.unbindTexture()}}}let cn=[];function Mt(L){if(L.samples>0){if(Me(L)===!1){let T=L.textures,V=L.width,ce=L.height,ne=n.COLOR_BUFFER_BIT,Se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(L),ee=T.length>1;if(ee)for(let we=0;we<T.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let we=0;we<T.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Ge=i.get(T[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,V,ce,0,0,V,ce,ne,n.NEAREST),o===!0&&(cn.length=0,cn.push(n.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&cn.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let we=0;we<T.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[we]);let Ge=i.get(T[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function $t(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Qt(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function nt(L,T){let V=L.colorSpace,ce=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Vl&&V!==ar&&(Ct.getTransfer(V)===Ht?(ce!==Gn||ne!==On)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",V)),T}function at(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=Y,this.getTextureUnits=ie,this.setTextureUnits=xe,this.setTexture2D=_e,this.setTexture2DArray=Fe,this.setTexture3D=$e,this.setTextureCube=Q,this.rebindTextures=xt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Me,this.dispose=U}function DE(n,e){function t(i,s=ar){let r,a=Ct.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===qu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nm)return n.BYTE;if(i===im)return n.SHORT;if(i===qo)return n.UNSIGNED_SHORT;if(i===Wu)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===am)return n.ALPHA;if(i===om)return n.RGB;if(i===Gn)return n.RGBA;if(i===As)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===rr)return n.RED;if(i===Yu)return n.RED_INTEGER;if(i===Fr)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===Zu)return n.RGBA_INTEGER;if(i===Pc||i===zc||i===Lc||i===Dc)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ku||i===Ju||i===ju||i===Qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ku)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ef||i===tf||i===nf||i===sf||i===rf||i===Nc||i===af)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ef||i===tf)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sf)return r.COMPRESSED_R11_EAC;if(i===rf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nc)return r.COMPRESSED_RG11_EAC;if(i===af)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===of||i===lf||i===cf||i===hf||i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===xf||i===vf||i===_f||i===yf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===of)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ff)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===df)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_f)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yf)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mf||i===bf||i===Sf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mf)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wf||i===Ef||i===Fc||i===Tf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ef)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FE=`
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

}`,Am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pn({vertexShader:NE,fragmentShader:FE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rm=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Am,g={},b=t.getContextAttributes(),E=null,S=null,y=[],_=[],x=new se,w=null,R=null,C=new qn;C.viewport=new Pt;let P=new qn;P.viewport=new Pt;let D=[C,P],z=new ku,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _e=y[Z];return _e===void 0&&(_e=new To,y[Z]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Z){let _e=y[Z];return _e===void 0&&(_e=new To,y[Z]=_e),_e.getGripSpace()},this.getHand=function(Z){let _e=y[Z];return _e===void 0&&(_e=new To,y[Z]=_e),_e.getHandSpace()};function G(Z){let _e=_.indexOf(Z.inputSource);if(_e===-1)return;let Fe=y[_e];Fe!==void 0&&(Fe.update(Z.inputSource,Z.frame,c||a),Fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<y.length;Z++){let _e=_[Z];_e!==null&&(_[Z]=null,y[Z].disconnect(_e))}N=null,U=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,S=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,$e=null,Q=null;b.depth&&(Q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=b.stencil?zs:As,$e=b.stencil?Aa:fs);let fe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new fn(u.textureWidth,u.textureHeight,{format:Gn,type:On,depthTexture:new js(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new fn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let _e=0;_e<Z.removed.length;_e++){let Fe=Z.removed[_e],$e=_.indexOf(Fe);$e>=0&&(_[$e]=null,y[$e].disconnect(Fe))}for(let _e=0;_e<Z.added.length;_e++){let Fe=Z.added[_e],$e=_.indexOf(Fe);if($e===-1){for(let fe=0;fe<y.length;fe++)if(fe>=_.length){_.push(Fe),$e=fe;break}else if(_[fe]===null){_[fe]=Fe,$e=fe;break}if($e===-1)break}let Q=y[$e];Q&&Q.connect(Fe)}}function O(Z,_e){_e===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_e.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _e=Z.near,Fe=Z.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Fe=m.depthFar)),z.near=P.near=C.near=_e,z.far=P.far=C.far=Fe,(N!==z.near||U!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,U=z.far),z.layers.mask=Z.layers.mask|6,C.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let $e=Z.parent,Q=z.cameras;O(z,$e);for(let fe=0;fe<Q.length;fe++)O(Q[fe],$e);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,z,$e)};function Y(Z,_e,Fe){Fe===null?Z.matrix.copy(_e.matrixWorld):(Z.matrix.copy(Fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_e.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_e.projectionMatrix),Z.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Xl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Z){o=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Z){return g[Z]};let ie=null;function xe(Z,_e){if(h=_e.getViewerPose(c||a),p=_e,h!==null){let Fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let $e=!1;Fe.length!==z.cameras.length&&(z.cameras.length=0,$e=!0);for(let be=0;be<Fe.length;be++){let me=Fe[be],Oe=null;if(d!==null)Oe=d.getViewport(me);else{let re=f.getViewSubImage(u,me);Oe=re.viewport,be===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let q=D[be];q===void 0&&(q=new qn,q.layers.enable(be),q.viewport=new Pt,D[be]=q),q.matrix.fromArray(me.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(me.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(z.matrix.copy(q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),$e===!0&&z.cameras.push(q)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let be=f.getDepthInformation(Fe[0]);be&&be.isValid&&be.texture&&m.init(be,s.renderState)}if(Q&&Q.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let be=0;be<Fe.length;be++){let me=Fe[be].camera;if(me){let Oe=g[me];Oe||(Oe=new tc,g[me]=Oe);let q=f.getCameraImage(me);Oe.sourceTexture=q}}}}for(let Fe=0;Fe<y.length;Fe++){let $e=_[Fe],Q=y[Fe];$e!==null&&Q!==void 0&&Q.update($e,_e,c||a)}ie&&ie(Z,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),p=null}let He=new I1;He.setAnimationLoop(xe),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},UE=new Xe,O1=new dt;O1.set(-1,0,0,0,1,0,0,0,1);function BE(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),E=b.envMap,S=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(UE.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(O1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kE(n,e,t,i){let s={},r={};function a(b,E){let S=E.program;i.uniformBlockBinding(b,S,s[b.id])}function l(b,E){let S=s[b.id];S===void 0&&(p(b),S=o(b),s[b.id]=S,b.addEventListener("dispose",m));let y=E.program;i.updateUBOMapping(b,y);let _=e.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function o(b){let E=n.createBuffer(),S=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],S=b.uniforms,y=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,x=S.length;_<x;_++){let w=S[_];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],_,R,y);else h(w,_,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,E,S,y){if(u(b,E,S,y)===!0){let _=b.__offset,x=b.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let C=x[R],P=v(C,!0);f(C,b.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function f(b,E,S){typeof b=="number"||typeof b=="boolean"?E[S]=b:b.isMatrix3?(E[S]=b.elements[0],E[S+1]=b.elements[1],E[S+2]=b.elements[2],E[S+3]=0,E[S+4]=b.elements[3],E[S+5]=b.elements[4],E[S+6]=b.elements[5],E[S+7]=0,E[S+8]=b.elements[6],E[S+9]=b.elements[7],E[S+10]=b.elements[8],E[S+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-S),S):b.toArray(E,S)}function u(b,E,S,y){let _=b.value,x=E+"_"+S;if(Array.isArray(_)){y[x]===void 0&&(y[x]=[]);let w=y[x],R=!1;for(let C=0;C<_.length;C++)d(_[C],w,C)===!0&&(R=!0);return R}return d(_,y,x)}function d(b,E,S){if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:ArrayBuffer.isView(b)?E[S]=b.slice():E[S]=b.clone(),!0;{let y=E[S];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return E[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(y.equals(b)===!1)return y.copy(b),!0}}return!1}function p(b){let E=b.uniforms,S=0,y=16;for(let x=0,w=E.length;x<w;x++){let R=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,P=R.length;C<P;C++){let D=R[C],z=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(E[x])||Array.isArray(D.value),U=S;for(let H=0,K=z.length;H<K;H++){let O=z[H],Y=v(O,N),ie=S%y,xe=ie%Y.boundary,He=ie+xe;S+=xe,He!==0&&y-He<Y.storage&&(S+=y-He),H===0&&(U=S),S+=Y.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((S-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let _=S%y;return _>0&&(S+=y-_),b.__size=S,b.__cache={},this}function v(b,E){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):je("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let E=b.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:g}}var OE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function HE(){return Ds===null&&(Ds=new Ti(OE,16,16,Fr,Cn),Ds.name="DFG_LUT",Ds.minFilter=yn,Ds.magFilter=yn,Ds.wrapS=Gi,Ds.wrapT=Gi,Ds.generateMipmaps=!1,Ds.needsUpdate=!0),Ds}var Df=class{constructor(e={}){let{canvas:t=Zx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=On}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Zu,$u,Yu]),g=new Set([On,fs,qo,Aa,qu,Xu]),b=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,D=null,z=null,N=null,U=null;this._outputColorSpace=hn;let G=0,H=0,K=null,O=-1,Y=null,ie=new Pt,xe=new Pt,He=null,Z=new Pe(0),_e=0,Fe=t.width,$e=t.height,Q=1,fe=null,Ze=null,be=new Pt(0,0,Fe,$e),me=new Pt(0,0,Fe,$e),Oe=!1,q=new Cs,re=new bu,oe=!1,ge=!1,de=new Xe,Be=new I,Te=new Pt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ut(){return K===null?Q:1}let B=i;function cn(A,k){return t.getContext(A,k)}let Mt,$t,Me,Qt,nt,at,L,T,V,ce,ne,Se,Ae,ee,te,we,Ge,F,j,he,ye,Ie,ze;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let k="webgl2";if(B=cn(k,A),B===null)throw cn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(A){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ot("WebGLRenderer: "+A.message),A}function lt(){Mt=new j2(B),Mt.init(),ye=new DE(B,Mt),$t=new H2(B,Mt,e,ye),Me=new zE(B,Mt),$t.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),z=B.createFramebuffer(),N=B.createFramebuffer(),U=B.createFramebuffer(),Qt=new tw(B),nt=new vE,at=new LE(B,Mt,Me,nt,$t,ye,Qt),L=new J2(C),T=new eb(B),Ie=new k2(B,T),V=new Q2(B,T,Qt,Ie),ce=new iw(B,V,T,Ie,Qt),F=new nw(B,$t,at),te=new G2(nt),ne=new xE(C,L,Mt,$t,Ie,te),Se=new BE(C,nt),Ae=new yE,ee=new TE(Mt),Ge=new B2(C,L,Me,ce,p,o),we=new PE(C,ce,$t),ze=new kE(B,Qt,$t,Me),j=new O2(B,Mt,Qt),he=new ew(B,Mt,Qt),Qt.programs=ne.programs,C.capabilities=$t,C.extensions=Mt,C.properties=nt,C.renderLists=Ae,C.shadowMap=we,C.state=Me,C.info=Qt}v!==On&&(R=new rw(v,t.width,t.height,l,s,r));let ue=new Rm(C,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A===void 0||A===Q||(Q=A,this.setSize(Fe,$e,!1))},this.getSize=function(A){return A.set(Fe,$e)},this.setSize=function(A,k,$=!0){if(ue.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,$e=k,t.width=Math.floor(A*Q),t.height=Math.floor(k*Q),$===!0&&(t.style.width=A+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Fe*Q,$e*Q).floor()},this.setDrawingBufferSize=function(A,k,$){Fe=A,$e=k,Q=$,t.width=Math.floor(A*$),t.height=Math.floor(k*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(v===On){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,k,$,W){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,k,$,W),Me.viewport(ie.copy(be).multiplyScalar(Ut()).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,k,$,W){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,k,$,W),Me.scissor(xe.copy(me).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){Me.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){Ze=A},this.getClearColor=function(A){return A.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,$=!0){let W=0;if(A){let X=!1;if(K!==null){let Re=K.texture.format;X=m.has(Re)}if(X){let Re=K.texture.type,We=g.has(Re),Ce=Ge.getClearColor(),Ne=Ge.getClearAlpha(),it=Ce.r,ct=Ce.g,It=Ce.b;We?(b[0]=it,b[1]=ct,b[2]=It,b[3]=Ne,B.clearBufferuiv(B.COLOR,0,b)):(E[0]=it,E[1]=ct,E[2]=It,E[3]=Ne,B.clearBufferiv(B.COLOR,0,E))}else W|=B.COLOR_BUFFER_BIT}k&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),R!==null&&R.dispose(),Ge.dispose(),Ae.dispose(),ee.dispose(),at.dispose(),nt.dispose(),L.dispose(),ce.dispose(),V.dispose(),Ie.dispose(),ze.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ag),ue.removeEventListener("sessionend",og),na.stop()};function bt(A){A.preventDefault(),ql("WebGLRenderer: Context Lost."),P=!0}function Je(){ql("WebGLRenderer: Context Restored."),P=!1;let A=Qt.autoReset,k=we.enabled,$=we.autoUpdate,W=we.needsUpdate,X=we.type;lt(),Qt.autoReset=A,we.enabled=k,we.autoUpdate=$,we.needsUpdate=W,we.type=X}function Le(A){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function wt(A){let k=A.target;k.removeEventListener("dispose",wt),Tn(k)}function Tn(A){ts(A),nt.remove(A)}function ts(A){let k=nt.get(A).programs;k!==void 0&&(k.forEach(function($){ne.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,$,W,X,Re){k===null&&(k=St);let We=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=Cy(A,k,$,W,X);Me.setMaterial(W,We);let Ne=$.index,it=1;if(W.wireframe===!0){if(Ne=V.getWireframeAttribute($),Ne===void 0)return;it=2}let ct=$.drawRange,It=$.attributes.position,Ke=ct.start*it,Rt=(ct.start+ct.count)*it;Re!==null&&(Ke=Math.max(Ke,Re.start*it),Rt=Math.min(Rt,(Re.start+Re.count)*it)),Ne!==null?(Ke=Math.max(Ke,0),Rt=Math.min(Rt,Ne.count)):It!=null&&(Ke=Math.max(Ke,0),Rt=Math.min(Rt,It.count));let gn=Rt-Ke;if(gn<0||gn===1/0)return;Ie.setup(X,W,Ce,$,Ne);let en,Jt=j;if(Ne!==null&&(en=T.get(Ne),Jt=he,Jt.setIndex(en)),X.isMesh)W.wireframe===!0?(Me.setLineWidth(W.wireframeLinewidth*Ut()),Jt.setMode(B.LINES)):Jt.setMode(B.TRIANGLES);else if(X.isLine){let Zn=W.linewidth;Zn===void 0&&(Zn=1),Me.setLineWidth(Zn*Ut()),X.isLineSegments?Jt.setMode(B.LINES):X.isLineLoop?Jt.setMode(B.LINE_LOOP):Jt.setMode(B.LINE_STRIP)}else X.isPoints?Jt.setMode(B.POINTS):X.isSprite&&Jt.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Zn=X._multiDrawStarts,qe=X._multiDrawCounts,si=X._multiDrawCount,Wt=Ne?T.get(Ne).bytesPerElement:1,ia=nt.get(W).currentProgram.getUniforms();for(let Kn=0;Kn<si;Kn++)ia.setValue(B,"_gl_DrawID",Kn),Jt.render(Zn[Kn]/Wt,qe[Kn])}else if(X.isInstancedMesh)Jt.renderInstances(Ke,gn,X.count);else if($.isInstancedBufferGeometry){let Zn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,qe=Math.min($.instanceCount,Zn);Jt.renderInstances(Ke,gn,qe)}else Jt.render(Ke,gn)};function rg(A,k,$,W){D!==null&&A.isNodeMaterial&&D.setObject(W,A),oe===!0&&te.setState(A,$,!1),A.transparent===!0&&A.side===Gt&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,wl(A,k,W),A.side=Ps,A.needsUpdate=!0,wl(A,k,W),A.side=Gt):wl(A,k,W)}this.compile=function(A,k,$=null){$===null&&($=A),D!==null&&D.renderStart(A,k,$),_=ee.get($),_.init(k),w.push(_),$.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),A!==$&&A.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),ge=this.localClippingEnabled,oe=te.init(this.clippingPlanes,ge),oe===!0&&te.setGlobalState(this.clippingPlanes,k),D!==null&&we.render(_.state.shadowsArray,$,k);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Re=X.material;if(Re)if(Array.isArray(Re))for(let We=0;We<Re.length;We++){let Ce=Re[We];rg(Ce,$,k,X),W.add(Ce)}else rg(Re,$,k,X),W.add(Re)}),_=w.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(A,k,$=null){let W=this.compile(A,k,$);return new Promise(X=>{function Re(){if(W.forEach(function(We){let Ne=nt.get(We).currentProgram;(Ne===void 0||Ne.isReady())&&W.delete(We)}),W.size===0){X(A);return}setTimeout(Re,10)}Mt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let sp=null;function Ay(A){sp&&sp(A)}function ag(){na.stop()}function og(){na.start()}let na=new I1;na.setAnimationLoop(Ay),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(A){sp=A,ue.setAnimationLoop(A),A===null?na.stop():na.start()},ue.addEventListener("sessionstart",ag),ue.addEventListener("sessionend",og),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,k);let $=ue.enabled===!0&&ue.isPresenting===!0,W=R!==null&&(K===null||$)&&R.begin(C,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(k),k=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,k,K),_=ee.get(A,w.length),_.init(k),_.state.textureUnits=at.getTextureUnits(),w.push(_),de.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?re.setFromArrayCamera(k):q.setFromProjectionMatrix(de,Vi,k.reversedDepth),ge=this.localClippingEnabled,oe=te.init(this.clippingPlanes,ge),y=Ae.get(A,x.length),y.init(),x.push(y),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let We=C.xr.getDepthSensingMesh();We!==null&&rp(We,k,-1/0,C.sortObjects)}rp(A,k,0,C.sortObjects),y.finish(),D!==null&&D.updateLights(_.state.lightsArray),C.sortObjects===!0&&y.sort(fe,Ze),xt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,xt&&Ge.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),oe===!0&&te.beginShadows();let X=_.state.shadowsArray;if(we.render(X,A,k),oe===!0&&te.endShadows(),(W&&R.hasRenderPass())===!1){let We=y.opaque,Ce=y.transmissive;if(_.setupLights(),k.isArrayCamera){let Ne=k.cameras;if(Ce.length>0)for(let it=0,ct=Ne.length;it<ct;it++){let It=Ne[it];cg(We,Ce,A,It)}xt&&Ge.render(A);for(let it=0,ct=Ne.length;it<ct;it++){let It=Ne[it];lg(y,A,It,It.viewport)}}else Ce.length>0&&cg(We,Ce,A,k),xt&&Ge.render(A),lg(y,A,k)}K!==null&&H===0&&(at.updateMultisampleRenderTarget(K),at.updateRenderTargetMipmap(K)),W&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,k),Ie.resetDefaultState(),O=-1,Y=null,w.pop(),w.length>0?(_=w[w.length-1],at.setTextureUnits(_.state.textureUnits),oe===!0&&te.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,D!==null&&D.renderEnd()};function rp(A,k,$,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let We=k.isArrayCamera?re:q;if(!A.frustumCulled||A.intersectsFrustum(We)){W&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let Ce=ce.update(A),Ne=A.material;Ne.visible&&y.push(A,Ce,Ne,$,Te.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let We=k.isArrayCamera?re:q;if(!A.frustumCulled||A.intersectsFrustum(We)){let Ce=ce.update(A),Ne=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Te.copy(Ce.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ne)){let it=Ce.groups;for(let ct=0,It=it.length;ct<It;ct++){let Ke=it[ct],Rt=Ne[Ke.materialIndex];Rt&&Rt.visible&&y.push(A,Ce,Rt,$,Te.z,Ke,k)}}else Ne.visible&&y.push(A,Ce,Ne,$,Te.z,null,k)}}}let Re=A.children;for(let We=0,Ce=Re.length;We<Ce;We++)rp(Re[We],k,$,W)}function lg(A,k,$,W){let{opaque:X,transmissive:Re,transparent:We}=A;_.setupLightsView($),oe===!0&&te.setGlobalState(C.clippingPlanes,$),W&&Me.viewport(ie.copy(W)),X.length>0&&Eh(X,k,$),Re.length>0&&Eh(Re,k,$),We.length>0&&Eh(We,k,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function cg(A,k,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Ke=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:Ke?Cn:On,minFilter:Ci,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Re=_.state.transmissionRenderTarget[W.id],We=W.viewport||ie;Re.setSize(We.z*C.transmissionResolutionScale,We.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),Ne=C.getActiveCubeFace(),it=C.getActiveMipmapLevel();C.setRenderTarget(Re),C.getClearColor(Z),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),xt&&Ge.render($);let ct=C.toneMapping;C.toneMapping=Xi;let It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),oe===!0&&te.setGlobalState(C.clippingPlanes,W),Eh(A,$,W),at.updateMultisampleRenderTarget(Re),at.updateRenderTargetMipmap(Re),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Rt=0,gn=k.length;Rt<gn;Rt++){let en=k[Rt],{object:Jt,geometry:Zn,material:qe,group:si}=en;if(qe.side===Gt&&Jt.layers.test(W.layers)){let Wt=qe.side;qe.side=Xn,qe.needsUpdate=!0,hg(Jt,$,W,Zn,qe,si),qe.side=Wt,qe.needsUpdate=!0,Ke=!0}}Ke===!0&&(at.updateMultisampleRenderTarget(Re),at.updateRenderTargetMipmap(Re))}C.setRenderTarget(Ce,Ne,it),C.setClearColor(Z,_e),It!==void 0&&(W.viewport=It),C.toneMapping=ct}function Eh(A,k,$){let W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Re=A.length;X<Re;X++){let We=A[X],{object:Ce,geometry:Ne,group:it}=We,ct=We.material;ct.allowOverride===!0&&W!==null&&(ct=W),Ce.layers.test($.layers)&&hg(Ce,k,$,Ne,ct,it)}}function hg(A,k,$,W,X,Re){D!==null&&X.isNodeMaterial&&D.setObject(A,X),A.onBeforeRender(C,k,$,W,X,Re),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,k,$,W,A,Re),X.transparent===!0&&X.side===Gt&&X.forceSinglePass===!1?(X.side=Xn,X.needsUpdate=!0,C.renderBufferDirect($,k,W,X,A,Re),X.side=Ps,X.needsUpdate=!0,C.renderBufferDirect($,k,W,X,A,Re),X.side=Gt):C.renderBufferDirect($,k,W,X,A,Re),A.onAfterRender(C,k,$,W,X,Re)}function ug(A){let k=0;for(let $ of A)$.texture!==null&&k++;return k}function wl(A,k,$){k.isScene!==!0&&(k=St);let W=nt.get(A),X=_.state.lights,Re=_.state.shadowsArray,We=X.state.version,Ce=ne.getParameters(A,X.state,Re,k,$,_.state.lightProbeGridArray),Ne=ne.getProgramCacheKey(Ce),it=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,ct),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,it===void 0&&(A.addEventListener("dispose",wt),it=new Map,W.programs=it,W.programVariants=new Map);let It=it.get(Ne);if(It!==void 0){if(W.currentProgram===It&&W.lightsStateVersion===We)return dg(A,Ce),It}else Ce.uniforms=ne.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,$,Ce),A.onBeforeCompile(Ce,C),It=ne.acquireProgram(Ce,Ne),it.set(Ne,It),W.uniforms=Ce.uniforms;let Ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=te.uniform),dg(A,Ce),W.needsLights=Py(A),W.lightsStateVersion=We,W.needsLights&&(Ke.ambientLightColor.value=X.state.ambient,Ke.sunLights.value=X.state.sun,Ke.sunLightShadows.value=X.state.sunShadow,Ke.directionalLights.value=X.state.directional,Ke.directionalLightShadows.value=X.state.directionalShadow,Ke.spotLights.value=X.state.spot,Ke.spotLightShadows.value=X.state.spotShadow,Ke.rectAreaLights.value=X.state.rectArea,Ke.ltc_1.value=X.state.rectAreaLTC1,Ke.ltc_2.value=X.state.rectAreaLTC2,Ke.pointLights.value=X.state.point,Ke.pointLightShadows.value=X.state.pointShadow,Ke.hemisphereLights.value=X.state.hemi,Ke.sunShadowMatrix.value=X.state.sunShadowMatrix,Ke.sunShadowCascade.value=X.state.sunShadowCascade,Ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ke.spotLightMatrix.value=X.state.spotLightMatrix,Ke.spotLightMap.value=X.state.spotLightMap,Ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ug(_.state.lightProbeGridArray),W.currentProgram=It,W.uniformsList=null,It}function Ry(A,k,$,W,X){let Re=nt.get(A),We=Re.currentProgram.id+","+W+","+X,Ce=Re.programVariants.get(We);return Ce===void 0?(Ce=wl(A,k,$),Re.programVariants.set(We,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=W,Re.toneMapping=X),Ce}function fg(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Xo.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function dg(A,k){let $=nt.get(A);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Cy(A,k,$,W,X){k.isScene!==!0&&(k=St),at.resetTextureUnits();let Re=k.fog,We=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Ce=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ct.workingColorSpace,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,it=L.get(W.envMap||We,Ne),ct=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,It=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ke=!!$.morphAttributes.position,Rt=!!$.morphAttributes.normal,gn=!!$.morphAttributes.color,en=Xi;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(en=C.toneMapping);let Jt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Zn=Jt!==void 0?Jt.length:0,qe=nt.get(W),si=_.state.lights;if(oe===!0&&(ge===!0||A!==Y)){let an=A===Y&&W.id===O;te.setState(W,A,an)}let Wt=!1,ia=!1;W.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==si.state.version||X.isBatchedMesh&&qe.batching===!1||!X.isBatchedMesh&&qe.batching===!0||X.isBatchedMesh&&qe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&qe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&qe.instancing===!1||!X.isInstancedMesh&&qe.instancing===!0||X.isSkinnedMesh&&qe.skinning===!1||!X.isSkinnedMesh&&qe.skinning===!0||X.isInstancedMesh&&qe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qe.instancingMorph===!1&&X.morphTexture!==null||qe.envMap!==it||W.fog===!0&&qe.fog!==Re||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==te.numPlanes||qe.numIntersection!==te.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==It||qe.morphTargets!==Ke||qe.morphNormals!==Rt||qe.morphColors!==gn||qe.morphTargetsCount!==Zn||qe.numLightProbeGrids!==ug(_.state.lightProbeGridArray)?Wt=!0:(qe.outputColorSpace!==Ce||qe.toneMapping!==en)&&(ia=!0):(Wt=!0,qe.__version=W.version);let Kn=qe.currentProgram;(Wt===!0||ia===!0)&&(Kn=ia===!0?Ry(W,k,X,Ce,en):wl(W,k,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Kn,qe));let Th=!1,Sr=!1,sa=!1,Ot=Kn.getUniforms(),Fn=qe.uniforms;if(Me.useProgram(Kn.program)&&(Th=!0,Sr=!0,sa=!0),W.id!==O&&(O=W.id,Sr=!0),Th||Y!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ot.setValue(B,"projectionMatrix",A.projectionMatrix),Ot.setValue(B,"viewMatrix",A.matrixWorldInverse);let zn=Ot.map.cameraPosition;zn!==void 0&&zn.setValue(B,Be.setFromMatrixPosition(A.matrixWorld)),$t.logarithmicDepthBuffer&&Ot.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ot.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Sr=!0,sa=!0)}if(qe.needsLights&&(si.state.sunShadowMap.length>0&&Ot.setValue(B,"sunShadowMap",si.state.sunShadowMap,at),si.state.directionalShadowMap.length>0&&Ot.setValue(B,"directionalShadowMap",si.state.directionalShadowMap,at),si.state.spotShadowMap.length>0&&Ot.setValue(B,"spotShadowMap",si.state.spotShadowMap,at),si.state.pointShadowMap.length>0&&Ot.setValue(B,"pointShadowMap",si.state.pointShadowMap,at)),X.isSkinnedMesh){Ot.setOptional(B,X,"bindMatrix"),Ot.setOptional(B,X,"bindMatrixInverse");let an=X.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ot.setValue(B,"boneTexture",an.boneTexture,at))}X.isBatchedMesh&&(Ot.setOptional(B,X,"batchingTexture"),Ot.setValue(B,"batchingTexture",X._matricesTexture,at),Ot.setOptional(B,X,"batchingIdTexture"),Ot.setValue(B,"batchingIdTexture",X._indirectTexture,at),Ot.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(B,"batchingColorTexture",X._colorsTexture,at));let ns=$.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&F.update(X,$,Kn),(Sr||qe.receiveShadow!==X.receiveShadow)&&(qe.receiveShadow=X.receiveShadow,Ot.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Fn.envMapIntensity.value=k.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=HE()),Sr){if(Ot.setValue(B,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&Iy(Fn,sa),Re&&W.fog===!0&&Se.refreshFogUniforms(Fn,Re),Se.refreshMaterialUniforms(Fn,W,Q,$e,_.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){let an=S,zn=0;for(let ws of _.state.lightProbeGridArray)ws.texture!==null&&(an.textures[zn]=ws.texture,an.min[zn]=ws.boundingBox.min,an.max[zn]=ws.boundingBox.max,an.resolution[zn]=ws.resolution,an.intensity[zn]=ws.intensity,zn++);for(let ws in an)an[ws].length=zn;Fn.probesSH.value=an.textures,Fn.probesMin.value=an.min,Fn.probesMax.value=an.max,Fn.probesResolution.value=an.resolution,Fn.probesIntensity.value=an.intensity}Xo.upload(B,fg(qe),Fn,at)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xo.upload(B,fg(qe),Fn,at),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ot.setValue(B,"center",X.center),Ot.setValue(B,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(B,"normalMatrix",X.normalMatrix),Ot.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let an=W.uniformsGroups;for(let zn=0,ws=an.length;zn<ws;zn++){let mg=an[zn];ze.update(mg,Kn),ze.bind(mg,Kn)}}return Kn}function Iy(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Py(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,k,$){let W=nt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),nt.get(A.texture).__webglTexture=k,nt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let $=nt.get(A);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,$=0){K=A,G=k,H=$;let W=null,X=!1,Re=!1;if(A){let Ce=nt.get(A);if(Ce.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(B.FRAMEBUFFER,Ce.__webglFramebuffer),ie.copy(A.viewport),xe.copy(A.scissor),He=A.scissorTest,Me.viewport(ie),Me.scissor(xe),Me.setScissorTest(He),O=-1;return}else if(Ce.__webglFramebuffer===void 0)at.setupRenderTarget(A);else if(Ce.__hasExternalTextures)at.rebindTextures(A,nt.get(A.texture).__webglTexture,nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Ce.__boundDepthTexture!==ct){if(ct!==null&&nt.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Re=!0);let it=nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(it[k])?W=it[k][$]:W=it[k],X=!0):A.samples>0&&at.useMultisampledRTT(A)===!1?W=nt.get(A).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[$]:W=it,ie.copy(A.viewport),xe.copy(A.scissor),He=A.scissorTest}else ie.copy(be).multiplyScalar(Q).round(),xe.copy(me).multiplyScalar(Q).round(),He=Oe;if($!==0&&(W=z),Me.bindFramebuffer(B.FRAMEBUFFER,W)&&Me.drawBuffers(A,W),Me.viewport(ie),Me.scissor(xe),Me.setScissorTest(He),X){let Ce=nt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,$)}else if(Re){let Ce=k;for(let Ne=0;Ne<A.textures.length;Ne++){let it=nt.get(A.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,it.__webglTexture,$,Ce)}}else if(A!==null&&$!==0){let Ce=nt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,$)}O=-1};function pg(A){let k=nt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=$t.textureFormatReadable(A.format),k.__typeReadable=$t.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,$,W,X,Re,We,Ce=0){if(!(A&&A.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ne=Ne[We]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let it=Me.getBoundFramebuffer(B.READ_FRAMEBUFFER);Me.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);try{let ct=A.textures[Ce],It=ct.format,Ke=ct.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let Rt=pg(ct);if(Rt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&$>=0&&$<=A.height-X&&B.readPixels(k,$,W,X,ye.convert(It),ye.convert(Ke),Re)}finally{Me.bindFramebuffer(B.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(A,k,$,W,X,Re,We,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Ne=Ne[We]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(k>=0&&k<=A.width-W&&$>=0&&$<=A.height-X){let it=Me.getBoundFramebuffer(B.READ_FRAMEBUFFER);Me.bindFramebuffer(B.READ_FRAMEBUFFER,Ne);let ct=A.textures[Ce],It=ct.format,Ke=ct.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ce);let Rt=pg(ct);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,gn),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(k,$,W,X,ye.convert(It),ye.convert(Ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(B.READ_FRAMEBUFFER,it);let en=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Jx(B,en,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,gn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(gn),B.deleteSync(en),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,$=0){let W=Math.pow(2,-$),X=Math.floor(A.image.width*W),Re=Math.floor(A.image.height*W),We=k!==null?k.x:0,Ce=k!==null?k.y:0;at.setTexture2D(A,0),Me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,We,Ce,X,Re),Me.unbindTexture()},this.copyTextureToTexture=function(A,k,$=null,W=null,X=0,Re=0){let We,Ce,Ne,it,ct,It,Ke,Rt,gn,en=A.isCompressedTexture?A.mipmaps[Re]:A.image;if($!==null)We=$.max.x-$.min.x,Ce=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,it=$.min.x,ct=$.min.y,It=$.isBox3?$.min.z:0;else{let Ot=Math.pow(2,-X);We=Math.floor(A.width*Ot),Ce=Math.floor(A.height*Ot),A.isDataArrayTexture?Ne=en.depth:A.isData3DTexture?Ne=Math.floor(en.depth*Ot):Ne=1,it=0,ct=0,It=0}W!==null?(Ke=W.x,Rt=W.y,gn=W.z):(Ke=0,Rt=0,gn=0);let Jt=ye.convert(k.format),Zn=ye.convert(k.type),qe;k.isData3DTexture?(at.setTexture3D(k,0),qe=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(at.setTexture2DArray(k,0),qe=B.TEXTURE_2D_ARRAY):(at.setTexture2D(k,0),qe=B.TEXTURE_2D),Me.activeTexture(B.TEXTURE0),Me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),Me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Me.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let si=Me.getParameter(B.UNPACK_ROW_LENGTH),Wt=Me.getParameter(B.UNPACK_IMAGE_HEIGHT),ia=Me.getParameter(B.UNPACK_SKIP_PIXELS),Kn=Me.getParameter(B.UNPACK_SKIP_ROWS),Th=Me.getParameter(B.UNPACK_SKIP_IMAGES);Me.pixelStorei(B.UNPACK_ROW_LENGTH,en.width),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,en.height),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,it),Me.pixelStorei(B.UNPACK_SKIP_ROWS,ct),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,It);let Sr=A.isDataArrayTexture||A.isData3DTexture,sa=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Ot=nt.get(A),Fn=nt.get(k),ns=nt.get(Ot.__renderTarget),an=nt.get(Fn.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,ns.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let zn=0;zn<Ne;zn++)Sr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(A).__webglTexture,X,It+zn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(k).__webglTexture,Re,gn+zn)),B.blitFramebuffer(it,ct,it+We,ct+Ce,Ke,Rt,Ke+We,Rt+Ce,B.DEPTH_BUFFER_BIT,B.NEAREST);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||nt.has(A)){let Ot=nt.get(A),Fn=nt.get(k);Me.bindFramebuffer(B.READ_FRAMEBUFFER,N),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let ns=0;ns<Ne;ns++)Sr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,X,It+ns):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,X),sa?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fn.__webglTexture,Re,gn+ns):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fn.__webglTexture,Re),X!==0?B.blitFramebuffer(it,ct,it+We,ct+Ce,Ke,Rt,Ke+We,Rt+Ce,B.COLOR_BUFFER_BIT,B.NEAREST):sa?B.copyTexSubImage3D(qe,Re,Ke,Rt,gn+ns,it,ct,We,Ce):B.copyTexSubImage2D(qe,Re,Ke,Rt,it,ct,We,Ce);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else sa?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(qe,Re,Ke,Rt,gn,We,Ce,Ne,Jt,Zn,en.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(qe,Re,Ke,Rt,gn,en.width,en.height,Ne,Jt,en.data):B.texSubImage3D(qe,Re,Ke,Rt,gn,We,Ce,Ne,Jt,Zn,en):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ke,Rt,We,Ce,Jt,Zn,en.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ke,Rt,en.width,en.height,Jt,en.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ke,Rt,We,Ce,Jt,Zn,en);Me.pixelStorei(B.UNPACK_ROW_LENGTH,si),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Wt),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,ia),Me.pixelStorei(B.UNPACK_SKIP_ROWS,Kn),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,Th),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(A){nt.get(A).__webglFramebuffer===void 0&&at.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?at.setTextureCube(A,0):A.isData3DTexture?at.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?at.setTexture2DArray(A,0):at.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){G=0,H=0,K=null,Me.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var ei=matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),H1={tief:{name:"tief",pixel:.75,sicht:380,haus:560,luft:130,nah:0,schatten:1024,schattenWeit:60,bloom:0,gras:0,nahbaum:0,busch:60,verkehr:8,leute:7,aniso:2,nebel:.0016,msaa:0,tex:512},mittel:{name:"mittel",pixel:1.5,sicht:800,haus:1e3,luft:280,nah:90,schatten:2048,schattenWeit:110,bloom:1,gras:14e3,nahbaum:55,busch:120,verkehr:15,leute:14,aniso:4,nebel:6e-4,msaa:2,tex:512},hoch:{name:"hoch",pixel:2.3,sicht:1200,haus:1600,luft:420,nah:130,schatten:2048,schattenWeit:150,bloom:1,gras:36e3,nahbaum:85,busch:180,verkehr:24,leute:22,aniso:8,nebel:26e-5,msaa:4,tex:1024},ultra:{name:"ultra",pixel:4.2,sicht:1900,haus:4e3,luft:520,nah:170,schatten:4096,schattenWeit:220,bloom:1,gras:6e4,nahbaum:120,busch:260,verkehr:32,leute:30,aniso:16,nebel:2e-4,msaa:4,tex:1024}},G1=new URLSearchParams(location.search),GE=G1.get("q")||localStorage.getItem("aw_q")||(ei?"tief":"hoch"),pe={...H1[GE]||H1.hoch};ei&&(pe.verkehr=Math.min(pe.verkehr,10),pe.leute=Math.min(pe.leute,9));var J={zeit:15.4,tempo:1,pause:!1,geld:500,leben:100,innen:null,regen:0,frame:0,t:0,param:G1},At={zeit:{value:0},nacht:{value:0},nass:{value:0},wind:{value:1},cam:{value:new I},fokus:{value:new I},nahbaum:{value:pe.nahbaum},sonne:{value:new I(.4,.8,.3)}},le=(n,e,t)=>n<e?e:n>t?t:n,Ve=(n,e,t)=>n+(e-n)*t,Xt=n=>(n=(n+Math.PI)%(2*Math.PI),n<0?n+Math.PI:n-Math.PI),_t=(n,e,t,i)=>Ve(n,e,1-Math.exp(-t*i)),ds=(n,e,t)=>(t=le((t-n)/(e-n),0,1),t*t*(3-2*t));function lr(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ti=n=>n[Math.random()*n.length|0];async function Yi(n,e="buf"){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw Error(i.status+" "+n);if(e==="json")return await i.json();let s=await i.arrayBuffer(),r=new Uint8Array(s,0,2);return r[0]===31&&r[1]===139&&(s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s}catch(i){if(t>2)throw i;await new Promise(s=>setTimeout(s,500*(t+1)))}}function xn(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function vn(n,e=!0){let t=new Ql(n);return e&&(t.colorSpace=hn),t.anisotropy=pe.aniso,t}var Uf=(n,e,t,i,s)=>{let r=parseInt(n.font.match(/(\d+)px/)[1]),a=n.font;for(;n.measureText(e).width>s&&r>8;)r-=2,n.font=a.replace(/\d+px/,r+"px");n.fillText(e,t,i)},Ur=[];function Bf(n,e=1){let t={g:n,p:e},i=Ur.findIndex(s=>s.p>e);return i<0?Ur.push(t):Ur.splice(i,0,t),t}function kf(n){let e=performance.now(),t=0;for(;Ur.length&&(t===0||performance.now()-e<n);){let i=Ur[0];if(t++,i.weg||i.g.next().done){let s=Ur.indexOf(i);s>=0&&Ur.splice(s,1)}}return Ur.length}var Gc={r:null},VE=new yc().setOptions({premultiplyAlpha:"none",colorSpaceConversion:"none"});function Fs(n,e,t={}){VE.load(n,i=>{let s=new Un(i);s.flipY=!1,t.roh?(s.minFilter=s.magFilter=on,s.generateMipmaps=!1):(t.srgb!==!1&&(s.colorSpace=hn),s.anisotropy=t.aniso??pe.aniso),t.wrap&&(s.wrapS=s.wrapT=ls),s.needsUpdate=!0;let r=()=>{t.noetig&&!t.noetig()?(i.close?.(),e(null)):(Gc.r.initTexture(s),i.close?.(),e(s))};t.sofort?r():Bf((function*(){r()})(),0)},void 0,()=>e(null))}async function Ko(n,e,t){let i=pe.tex,s=await new Promise((h,f)=>{let u=new Image;u.onload=()=>h(u),u.onerror=()=>f(Error("Bild "+n)),u.src=n}),r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(i*i*4*e),o=s.width;for(let h=0;h<e;h++)a.drawImage(s,0,h*o,o,o,0,0,i,i),l.set(a.getImageData(0,0,i,i).data,h*i*i*4);let c=new Js(l,i,i,e);return c.format=Gn,t&&(c.colorSpace=hn),c.wrapS=c.wrapT=ls,c.minFilter=Ci,c.magFilter=yn,c.generateMipmaps=!0,c.anisotropy=pe.aniso,c.needsUpdate=!0,c}var Vn=pe.name==="tief"?256:512,ut={},Ia=[];function Yt(n,e){ut[n]=Ia.length,Ia.push(e)}var Us=512;function Yn(n,e,t,i,s,r,a={}){let l=a.rahmen||"#f2f0ea";e.tief(t,i,s,r),n.fillStyle=l,n.fillRect(t,i,s,r),e.r(t,i,s,r,0);let o=a.teile||2,c=a.kaempfer||0,h=a.dicke||11;for(let f=0;f<o;f++){let u=t+h+f*(s-h)/o,d=(s-h)/o-h;for(let[p,v]of c?[[i+h,r*c-h],[i+r*c+h/2,r*(1-c)-h*1.5]]:[[i+h,r-2*h]]){let m=n.createLinearGradient(0,p,0,p+v);if(m.addColorStop(0,"#2a3238"),m.addColorStop(.5,"#4a555c"),m.addColorStop(1,"#333b40"),n.fillStyle=m,n.fillRect(u,p,d,v),e.glas(u,p,d,v),a.vorhang&&(n.fillStyle="rgba(235,230,220,.55)",n.fillRect(u,p,d*.3,v),n.fillRect(u+d*.72,p,d*.28,v)),a.sprossen){n.fillStyle=l;for(let g=1;g<a.sprossen;g++)n.fillRect(u,p+v*g/a.sprossen-3,d,6),e.r(u,p+v*g/a.sprossen-3,d,6,0)}}}a.sims!==0&&(n.fillStyle="#cfcac0",n.fillRect(t-12,i+r,s+24,13),e.r(t-12,i+r,s+24,13,0),n.fillStyle="rgba(0,0,0,.3)",n.fillRect(t-10,i+r+13,s+20,7))}function Hf(n,e,t,i,s,r){for(let a of[t-s*.5-8,t+s+8]){n.fillStyle="#d8d8d8",n.fillRect(a,i-2,s*.5,r+6),e.akzent(a,i-2,s*.5,r+6);for(let l=0;l<17;l++)n.fillStyle="rgba(0,0,0,.33)",n.fillRect(a+9,i+9+l*(r-14)/17,s*.5-18,4),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(a+9,i+14+l*(r-14)/17,s*.5-18,3);n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=3,n.strokeRect(a,i-2,s*.5,r+6)}}function Im(n,e,t,i,s,r){n.fillStyle="#d9d6cf",n.fillRect(t+8,i+8,s-16,r),e.r(t+8,i+8,s-16,r,0),n.fillStyle="rgba(0,0,0,.18)";for(let a=0;a<r;a+=9)n.fillRect(t+8,i+8+a,s-16,2)}function Gf(n,e,t){for(let[i,s,r,a,l]of t){for(let[o,c]of[["rgba(0,0,0,.35)",5],["#fff",0]])n.strokeStyle=c?o:"#dedede",n.lineWidth=l,n.beginPath(),n.moveTo(i+c,s+c),n.lineTo(r+c,a+c),n.stroke();e.akzentL(i,s,r,a,l),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=2;for(let o of[-.25,.1,.3])n.beginPath(),n.moveTo(i+l*o,s+l*o),n.lineTo(r+l*o,a+l*o),n.stroke()}}function Pm(n,e,t,i,s={}){let r=s.y||130;e.tief(t,r,i,494-r),n.fillStyle=s.f||"#5b4636",n.fillRect(t,r,i,512-r),e.r(t,r,i,512-r,0),s.akz&&e.akzent(t,r,i,512-r),s.glas?(n.fillStyle="#39444b",n.fillRect(t+i*.2,r+40,i*.6,s.glas),e.glas(t+i*.2,r+40,i*.6,s.glas)):(n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=5,n.strokeRect(t+i*.18,r+30,i*.64,120),n.strokeRect(t+i*.18,r+185,i*.64,150)),n.fillStyle="#c9c9c9",n.fillRect(t+i*.84,r+175,10,50),n.fillStyle="#8c8a86",n.fillRect(t-22,494,i+44,18),e.r(t-22,494,i+44,18,0),s.dach&&(n.fillStyle="#6e6e6e",n.fillRect(t-40,r-40,i+80,16),e.r(t-40,r-40,i+80,16,0),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(t-40,r-24,i+80,22))}Yt("putz",()=>{});Yt("efh",(n,e)=>{Yn(n,e,146,150,220,232,{vorhang:1}),Im(n,e,146,150,220,34)});Yt("efhGross",(n,e)=>{Yn(n,e,70,120,372,380,{teile:3,sims:0}),Im(n,e,70,120,372,40)});Yt("efhKlein",(n,e)=>Yn(n,e,196,170,120,130,{teile:1}));Yt("alt",(n,e)=>{Yn(n,e,186,120,140,270,{sprossen:3,vorhang:1}),Hf(n,e,186,120,140,270)});Yt("altEG",(n,e)=>{Yn(n,e,180,130,152,262,{kaempfer:.32,vorhang:1}),Hf(n,e,180,130,152,262)});var Vf=[[0,14,512,14,30],[0,498,512,498,30],[12,0,12,512,28],[500,0,500,512,28]];Yt("riegel1",(n,e)=>{Gf(n,e,[...Vf,[150,14,150,498,24],[362,14,362,498,24],[24,480,140,40,20],[488,480,372,40,20],[150,385,362,385,22],[150,112,362,112,22]]),Yn(n,e,168,128,176,242,{sprossen:3,sims:0,vorhang:1})});Yt("riegel2",(n,e)=>{Gf(n,e,[...Vf,[256,14,256,498,24],[24,480,246,30,20],[266,30,490,480,20],[14,256,498,256,20]])});Yt("riegel3",(n,e)=>{Gf(n,e,[...Vf,[170,14,170,498,22],[342,14,342,498,22],[14,330,498,330,22]]),Yn(n,e,188,90,136,226,{sprossen:3,sims:0}),Hf(n,e,188,96,136,210)});Yt("block",(n,e)=>{Yn(n,e,96,150,320,230,{teile:3}),Im(n,e,96,150,320,60)});var V1=(n,e,t)=>{if(e.r(0,60,512,452,0),n.fillStyle="#cfcac0",n.fillRect(0,60,512,452),Yn(n,e,40,80,432,400,{teile:3,sims:0}),e.loggia(0,60,512,232),t){n.fillStyle="rgba(170,190,195,.55)",n.fillRect(0,300,512,170),e.glas(0,300,512,170),n.fillStyle="#9aa0a2",n.fillRect(0,292,512,10);for(let i of[2,168,338,504])n.fillRect(i,292,7,190)}else n.fillStyle="#e4e1da",n.fillRect(0,300,512,180),e.putz(0,300,512,180),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,300,512,8);n.fillStyle="#bdbab3",n.fillRect(0,478,512,34)};Yt("balkon",(n,e)=>V1(n,e,0));Yt("balkonGlas",(n,e)=>V1(n,e,1));Yt("modern",(n,e)=>{Yn(n,e,60,70,210,420,{teile:1,rahmen:"#3b3e40",sims:0}),Yn(n,e,320,70,130,420,{teile:1,rahmen:"#3b3e40",sims:0})});Yt("buero",(n,e)=>{n.fillStyle="#7d8488",n.fillRect(0,0,512,512),e.r(0,0,512,512,0);for(let t=0;t<3;t++){let i=n.createLinearGradient(0,90,0,420);i.addColorStop(0,"#2c3940"),i.addColorStop(1,"#4d5d66"),n.fillStyle=i,n.fillRect(8+t*170,95,158,330),e.glas(8+t*170,95,158,330)}n.fillStyle="rgba(255,255,255,.12)",n.fillRect(0,440,512,8),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,88,512,8)});Yt("blech",(n,e)=>{for(let t=0;t<32;t++){let i=n.createLinearGradient(t*16,0,t*16+16,0);i.addColorStop(0,"#fff"),i.addColorStop(.5,"#d6d6d6"),i.addColorStop(1,"#a9a9a9"),n.fillStyle=i,n.fillRect(t*16,0,16,512)}});Yt("blechFenster",(n,e)=>{Ia[ut.blech](n,e),Yn(n,e,20,60,472,120,{teile:5,rahmen:"#8b8f92",sims:0})});Yt("tor",(n,e)=>{n.fillStyle="rgba(0,0,0,.4)",n.fillRect(48,90,416,422),n.fillStyle="#c9ccce",n.fillRect(58,100,396,412),e.r(58,100,396,412,0),e.akzent(58,100,396,412);for(let t=0;t<10;t++)n.fillStyle="rgba(0,0,0,.22)",n.fillRect(58,100+t*41,396,4),n.fillStyle="rgba(255,255,255,.3)",n.fillRect(58,104+t*41,396,3)});Yt("holz",(n,e)=>{e.r(0,0,512,512,0);let t=lr(5);for(let i=0;i<20;i++){let s=70+t()*45;n.fillStyle=`rgb(${s*1.25|0},${s|0},${s*.72|0})`,n.fillRect(i*25.6,0,25,512),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(i*25.6,0,2.5,512);for(let r=0;r<14;r++)n.fillStyle=`rgba(0,0,0,${t()*.13})`,n.fillRect(i*25.6+t()*20,t()*512,2,60+t()*200)}});Yt("scheune",(n,e)=>{Ia[ut.holz](n,e),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(66,80,380,432),n.fillStyle="#6d4f35",n.fillRect(76,90,175,422),n.fillRect(261,90,175,422),n.strokeStyle="rgba(30,18,8,.6)",n.lineWidth=12;for(let t of[76,261])n.strokeRect(t+8,98,159,400),n.beginPath(),n.moveTo(t+10,490),n.lineTo(t+165,105),n.stroke()});Yt("kirche",(n,e)=>{n.fillStyle="rgba(0,0,0,.3)";let t=(i,s,r,a)=>{n.beginPath(),n.moveTo(i,s+a),n.lineTo(i,s+r/2),n.arc(i+r/2,s+r/2,r/2,Math.PI,0),n.lineTo(i+r,s+a),n.fill()};n.fillStyle="#b99c86",t(176,90,160,340),e.r(176,120,160,310,0),n.fillStyle="#2f3a44",t(196,112,120,300),e.glas(200,140,112,270),n.strokeStyle="#1c2126",n.lineWidth=4;for(let i=1;i<7;i++)n.beginPath(),n.moveTo(196,130+i*40),n.lineTo(316,130+i*40),n.stroke();n.fillRect(253,112,5,300)});Yt("schule",(n,e)=>{Yn(n,e,24,90,464,300,{teile:4,kaempfer:.28,rahmen:"#e9e9e6"})});Yt("tuerEFH",(n,e)=>{Pm(n,e,176,150,{glas:130,dach:1,akz:1,f:"#bdbdbd"}),Yn(n,e,372,170,80,190,{teile:1,sims:0})});Yt("tuerAlt",(n,e)=>Pm(n,e,170,170,{akz:1,f:"#c4c4c4"}));Yt("tuerRiegel",(n,e)=>{Gf(n,e,[...Vf,[130,14,130,498,26],[382,14,382,498,26],[130,110,382,110,26]]),Pm(n,e,170,172,{akz:1,f:"#b9b9b9"})});Yt("tuerBlock",(n,e)=>{n.fillStyle="#4c5256",n.fillRect(90,80,332,432),e.r(90,80,332,432,0);for(let t of[102,262])n.fillStyle="#39454c",n.fillRect(t,92,148,408),e.glas(t,92,148,408);n.fillStyle="#d5d5d5",n.fillRect(246,250,8,90),n.fillStyle="#77797a",n.fillRect(50,40,412,24),e.r(50,40,412,24,0),n.fillStyle="#c9c9c9",n.fillRect(434,220,34,80)});Yt("laden",(n,e)=>{e.tief(10,108,492,350),n.fillStyle="#3a3d40",n.fillRect(0,96,512,416),e.r(0,0,512,512,0),n.fillStyle="#e8e5de",n.fillRect(0,0,512,96),e.akzent(0,6,512,84);let t=n.createLinearGradient(0,110,0,450);t.addColorStop(0,"#8b8371"),t.addColorStop(.6,"#5e5a50"),t.addColorStop(1,"#3a3833"),n.fillStyle=t,n.fillRect(10,108,492,350);let i=lr(9);for(let r=0;r<3;r++){n.fillStyle="rgba(20,18,15,.6)",n.fillRect(20,216+r*84,472,5);for(let a=0;a<15;a++){let l=16+i()*34,o=16+i()*14;n.fillStyle=`hsla(${20+i()*40},${12+i()*26}%,${34+i()*26}%,.75)`,n.fillRect(26+a*31,216+r*84-l,o,l)}}for(let r of[46,330])n.fillStyle=`hsl(${r},30%,62%)`,n.fillRect(r,150,118,150),n.fillStyle="rgba(255,255,255,.75)",n.fillRect(r+14,166,90,14),n.fillRect(r+14,188,62,8),n.fillRect(r+14,202,74,8);let s=n.createLinearGradient(0,108,512,458);s.addColorStop(0,"rgba(190,215,230,.34)"),s.addColorStop(.32,"rgba(190,215,230,.05)"),s.addColorStop(.5,"rgba(190,215,230,.24)"),s.addColorStop(.56,"rgba(190,215,230,.02)"),n.fillStyle=s,n.fillRect(10,108,492,350),e.schau(10,108,492,350),n.fillStyle="#54585b",n.fillRect(0,458,512,54)});Yt("ladenTuer",(n,e)=>{Ia[ut.laden](n,e),n.fillStyle="#2c2f31",n.fillRect(140,100,232,412);for(let t of[150,260])n.fillStyle="#6f6a5e",n.fillRect(t,112,102,388);e.schau(150,112,212,388),e.tief(140,100,232,412),n.fillStyle="#dcdcdc",n.fillRect(246,270,7,100),n.fillRect(260,270,7,100)});var Ca=(n,e,t,i,s,r)=>{n.fillStyle="#e4dccf",n.fillRect(t,i,s,r),e.akzent(t,i,s,r),n.fillStyle="rgba(255,255,255,.35)",n.fillRect(t,i,s,4),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(t,i+r-4,s,5)},W1=(n,e,t)=>{Ca(n,e,0,t,512,20),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(0,t+20,512,14)};Yt("gruender",(n,e)=>{W1(n,e,484),Ca(n,e,150,84,212,346),Ca(n,e,132,60,248,28),Yn(n,e,178,112,156,296,{kaempfer:.3,vorhang:1,sims:0,dicke:10}),Ca(n,e,136,408,240,22)});Yt("gruenderLaden",(n,e)=>{W1(n,e,484),Hf(n,e,182,104,148,304),Ca(n,e,168,74,176,26),Yn(n,e,182,104,148,304,{sprossen:3,vorhang:1,sims:0}),Ca(n,e,162,408,188,20)});Yt("gruenderEG",(n,e)=>{for(let t=0;t<6;t++)n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,84*t+60,512,5);Ca(n,e,146,86,220,330),Yn(n,e,172,112,168,296,{kaempfer:.3,sims:0,vorhang:1})});Yt("band",(n,e)=>{n.fillStyle="#e9ebec",n.fillRect(0,0,512,512),e.r(0,0,512,512),e.tief(0,110,512,260);for(let t=0;t<2;t++){let i=n.createLinearGradient(0,110,0,370);i.addColorStop(0,"#26323a"),i.addColorStop(1,"#46565f"),n.fillStyle=i,n.fillRect(5+t*256,110,246,260),e.glas(5+t*256,110,246,260)}n.fillStyle="rgba(0,0,0,.12)",n.fillRect(254,0,4,512),n.fillRect(0,440,512,4)});function WE(){let n=Ia.length,e=new Uint8Array(Vn*Vn*4*n),t=new Uint8Array(Vn*Vn*4*n),i=()=>{let h=document.createElement("canvas");return h.width=h.height=Us,h.getContext("2d",{willReadFrequently:!0})},s=i(),r=i(),a=i(),l=i(),o=i(),c=i();return Ia.forEach((h,f)=>{s.globalAlpha=1,s.fillStyle="#fff",s.fillRect(0,0,Us,Us),r.fillStyle="#fff",r.fillRect(0,0,Us,Us);for(let S of[a,l,o])S.fillStyle="#000",S.fillRect(0,0,Us,Us);let u=(S,y,..._)=>{S.fillStyle=y,S.fillRect(..._)};h(s,{r:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#000",S,y,_,x),u(l,"#000",S,y,_,x)},putz:(S,y,_,x)=>{u(r,"#fff",S,y,_,x),u(a,"#000",S,y,_,x)},glas:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#fff",S,y,_,x)},schau:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(l,"#000",S,y,_,x),u(a,"#808080",S,y,_,x)},akzent:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#000",S,y,_,x),u(l,"#fff",S,y,_,x)},tief:(S,y,_,x)=>u(o,"#fff",S,y,_,x),loggia:(S,y,_,x)=>u(o,"#808080",S,y,_,x),akzentL:(S,y,_,x,w)=>{for(let[R,C]of[[r,"#000"],[l,"#fff"]])R.strokeStyle=C,R.lineWidth=w,R.beginPath(),R.moveTo(S,y),R.lineTo(_,x),R.stroke()}});let p=S=>Vn===Us?S.getImageData(0,0,Us,Us).data:(c.drawImage(S.canvas,0,0,Vn,Vn),c.getImageData(0,0,Vn,Vn).data),v=p(s).slice(),m=p(r).slice(),g=p(a).slice(),b=p(l).slice(),E=p(o);for(let S=0;S<Vn;S++)for(let y=0;y<Vn;y++){let _=(S*Vn+y)*4,x=(f*Vn*Vn+(Vn-1-S)*Vn+y)*4;e[x]=v[_],e[x+1]=v[_+1],e[x+2]=v[_+2],e[x+3]=m[_],t[x]=g[_],t[x+1]=b[_],t[x+2]=E[_],t[x+3]=255}}),[e,t].map((h,f)=>{let u=new Js(h,Vn,Vn,n);return u.format=Gn,f||(u.colorSpace=hn),u.minFilter=Ci,u.magFilter=yn,u.generateMipmaps=!0,u.anisotropy=pe.aniso,u.wrapS=u.wrapT=Gi,u.needsUpdate=!0,u})}var Cm,Of,q1=pe.nah>0,qE=["#e6dcc8","#efe9dc","#d9c9a8","#cfc8bb","#e8d3a4","#dbb98c","#c9b79f","#dedbd2","#b9c0bf","#d7a98c","#ece7df","#cdb27c","#b9c2a8","#dcc4ae","#b7a48c","#c98f74"],XE=["#5b3a26","#3f5a45","#6b2f2a","#37506b","#7a5a3c","#4a4a48","#2f4a3a","#8a8d8c"],YE=["#b9907a","#c9bda6","#a9766a","#d2c6b0","#bdb2a2"];async function X1(){Cm=WE();let n=e=>({value:e.map(t=>new Pe(t))});if(Of={fA:{value:Cm[0]},fB:{value:Cm[1]},pal:n(qE),akz:n(XE),stein:n(YE)},q1){let[e,t]=await Promise.all([Ko("data/m/wand_c.webp",6,!0),Ko("data/m/wand_n.webp",6,!1)]);Of.wC={value:e},Of.wN={value:t}}}function Y1(n){let e=new st({roughness:.9,metalness:0,side:Gt,envMapIntensity:.9});return e.userData.o={value:n},q1&&(e.defines={...e.defines,FEIN:1}),e.onBeforeCompile=t=>{Object.assign(t.uniforms,Of,{ortho:e.userData.o,nacht:At.nacht,sonneW:At.sonne}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aUV; attribute vec4 aI1; attribute vec4 aI2; varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo; varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU=aUV/256.; vI1=aI1; vI2=aI2; vL=position*.01; vNo=normal; vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray fA,fB; uniform vec3 pal[16]; uniform vec3 akz[8]; uniform vec3 stein[5]; uniform sampler2D ortho; uniform float nacht; uniform vec3 sonneW;
      #ifdef FEIN
      uniform sampler2DArray wC,wN;
      #endif
      varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo; varying vec3 vW; float glasF=0.,rauhF=.9; vec3 lichtF=vec3(0.), normW=vec3(0.);
      float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`
      { float kind=vI1.x; int st=int(vI1.y+.5); float tint=vI1.z, seed=vI1.w; float d=length(vViewPosition);
      if(kind>.5&&kind<1.5){
        vec2 ou=(vL.xz+102.4)/204.8; vec3 o=texture2D(ortho,ou).rgb; o=mix(vec3(dot(o,vec3(.33))),o,1.2)*.72; bool ton=o.r>o.b*1.22;
        if(st==0&&abs(vNo.y)<.985){ vec2 dn=normalize(vNo.xz+1e-4); vec2 q=vec2(dot(vL.xz,vec2(-dn.y,dn.x)),dot(vL.xz,dn)/max(.25,vNo.y));
          #ifdef FEIN
          float fade=1.-smoothstep(60.,170.,d); vec2 tq=vec2(q.x,-q.y)*.42; float ly=ton?3.:4.; vec2 qx=dFdx(tq), qy=dFdy(tq); vec3 a=textureGrad(wC,vec3(tq,ly),qx,qy).rgb, av=textureLod(wC,vec3(.5,.5,ly),9.).rgb; vec4 n=textureGrad(wN,vec3(tq,ly),qx,qy); vec3 base=mix(o,ton?vec3(.21,.095,.055):vec3(.075,.07,.072),.35); o=mix(o,base*mix(vec3(dot(a,vec3(.33))/dot(av,vec3(.33))),a/max(av,vec3(.01)),.4),fade); vec3 T=vec3(-dn.y,0.,dn.x), Bn=normalize(cross(T,vNo)); normW=(T*(n.x*2.-1.)-Bn*(n.y*2.-1.))*.9*fade; rauhF=mix(.85,n.b,fade);
          #else
          float rw=q.y/.34; o*=.86+.2*fract(rw);
          #endif
        } else { o*=.94+.12*ns(vL.xz*9.)*(1.-smoothstep(15.,60.,d)); }
        diffuseColor.rgb=o;
      } else {
        vec2 cell=floor(vU), f=fract(vU); float fl=vI2.x,bays=vI2.y,door=vI2.z; float r=h1(cell+seed*7.13), rc=h1(vec2(cell.x,seed*3.7)), hz=h1(vec2(seed,tint));
        bool blank=cell.y<0.||cell.y>=fl||bays<.5||cell.x<0.||cell.x>=bays; int l=${ut.putz}; bool eg=cell.y<.5&&cell.y>-.5; int wl=0;
        vec3 P=pal[int(mod(tint,16.))], A=akz[int(mod(tint*5.+seed,8.))], SF=stein[int(mod(seed,5.))];
        if(st==2){ P=mix(vec3(.93,.9,.82),P,.3); float q=mod(tint*3.+seed,5.); A=q<2.?vec3(.13,.065,.035):q<3.5?vec3(.2,.1,.05):q<4.3?vec3(.24,.06,.04):vec3(.09,.075,.065); }
        if(!blank){
          if(st==0) l= r<.16?${ut.efhKlein}:(eg&&rc>.5?${ut.efhGross}:${ut.efh});
          else if(st==1) l= eg?${ut.altEG}:${ut.alt};
          else if(st==2) l= rc<.42?${ut.riegel1}:(rc<.62?${ut.riegel2}:${ut.riegel3});
          else if(st==3) l= mod(cell.x+seed,3.)<1.?${ut.balkon}:(r<.1?${ut.efhKlein}:${ut.block});
          else if(st==4) l= mod(cell.x+seed,3.)<1.&&cell.y>.5?${ut.balkonGlas}:(rc<.25?${ut.efhGross}:${ut.modern});
          else if(st==5) l=${ut.buero}; else if(st==6) l= cell.y>=fl-1.?${ut.blechFenster}:${ut.blech};
          else if(st==7) l= seed>150.?${ut.holz}:${ut.putz}; else if(st==8) l=${ut.kirche}; else if(st==9) l=${ut.holz}; else if(st==11) l=${ut.schule};
          else if(st==10){ l= eg?${ut.gruenderEG}:(hz<.45?${ut.gruenderLaden}:${ut.gruender}); A=(hz<.45&&!eg)?A:SF; } else if(st==12) l=${ut.band};
          if(eg&&abs(cell.x-door)<.5) l= st==0?${ut.tuerEFH}:st==1||st==10?${ut.tuerAlt}:st==2?${ut.tuerRiegel}:st==6||st==7?${ut.tor}:st==9?${ut.scheune}:st==8?${ut.tuerAlt}:${ut.tuerBlock};
        } else if(st==2&&cell.y>=fl) l=${ut.riegel2}; else if(st==6) l=${ut.blech}; else if(st==9||(st==7&&seed>150.)) l=${ut.holz}; else if(st==12&&cell.y>=0.&&bays>.5) l=${ut.band};
        if(kind>1.5&&eg&&!blank){ float q=abs(cell.x-door); bool lad=kind>2.5; if(q<.5&&!lad) l=${ut.ladenTuer}; else if(q<1.5&&!lad||lad&&(q>.5)) l= lad&&mod(cell.x+seed,5.)<1.?${ut.ladenTuer}:${ut.laden}; if(l==${ut.laden}||l==${ut.ladenTuer}) A=mix(akz[int(mod(seed+tint+(lad?floor(cell.x/4.):0.),8.))],vec3(.2),.25); }
        vec2 dx=dFdx(vU),dy=dFdy(vU); vec3 Tn=vec3(vNo.z,0.,-vNo.x); vec3 V=normalize(cameraPosition-vW); vec2 f2=f; float laib=0., schat=0.; vec3 vt=vec3(dot(V,Tn),V.y,dot(V,vNo));
        #ifdef FEIN
        vec3 wx=dFdx(vW), wy=dFdy(vW); vec2 ku=vec2(length(vec2(dx.x,dy.x))/max(1e-5,length(vec2(dot(wx,Tn),dot(wy,Tn)))),length(vec2(dx.y,dy.y))/max(1e-5,length(vec2(wx.y,wy.y)))); float ndh=1.-smoothstep(70.,130.,d);
        if(ndh>0.&&vt.z>.04){ float rec=textureGrad(fB,vec3(f,float(l)),dx,dy).b; if(rec>.25){ float dep=(rec>.75?.17:.95)*ndh; vec2 of=vt.xy/vt.z*dep*ku; f2=clamp(f-of,vec2(.002),vec2(.998)); vec2 fc=f-of; float r2=textureGrad(fB,vec3(f2,float(l)),dx,dy).b; if(r2<.25||rec<.75&&(fc.y>.88)||rec>.75&&(fc.x<0.||fc.x>1.)){ laib=1.; f2=f; } else { vec3 so=vec3(dot(sonneW,Tn),sonneW.y,dot(sonneW,vNo)); if(so.z>.03){ vec2 fs=f2+so.xy/so.z*dep*ku; float r3=textureGrad(fB,vec3(clamp(fs,vec2(.002),vec2(.998)),float(l)),dx,dy).b; schat=1.-smoothstep(.15,.35,r3); if(rec<.75&&fs.y>.88) schat=1.; } } } }
        #endif
        vec4 a=textureGrad(fA,vec3(f2,float(l)),dx,dy), b=textureGrad(fB,vec3(f2,float(l)),dx,dy); vec2 wq=vec2(dot(vW,Tn),vW.y);
        float n=ns(wq*1.3)*.5+ns(wq*.31)*.5; float putz=.8+.14*n; vec3 rel=vec3(1.); if(st==8){ P= tint>254.?vec3(.4,.17,.115):vec3(.72,.66,.55); } if(st==6) P=mix(vec3(.6,.63,.66),P,.3); if(st==10&&eg&&hz>.5) P=mix(P,SF,.7);
        #ifdef FEIN
        float nw=1.-smoothstep(25.,75.,d); if(nw>0.&&a.a>.1||b.g>.5){ float ly= st==8?1.:(st==3||st==5||st==11)&&hz<.4?2.:0.; vec2 tq=wq*(ly>.5?.45:.6), qx=dFdx(tq), qy=dFdy(tq); vec3 tc=textureGrad(wC,vec3(tq,ly),qx,qy).rgb, av=textureLod(wC,vec3(.5,.5,ly),9.).rgb; vec4 tn=textureGrad(wN,vec3(tq,ly),qx,qy); rel=mix(vec3(1.),tc/max(av,vec3(.01)),nw*(ly>.5?1.:.7)); normW=(Tn*(tn.x*2.-1.)+vec3(0.,tn.y*2.-1.,0.))*nw*(ly>.5?.9:.55)*max(a.a,b.g*.4); }
        #endif
        vec3 wand=P*putz*rel; vec3 c=a.rgb*mix(vec3(1.),wand,a.a); c=mix(c,a.rgb*A*rel,b.g); if(laib>.5) c=wand*.62;
        float yb=vU.y*(fl>.5?1.:1.); c*=1.-.22*(1.-smoothstep(0.,.25,yb))*a.a; float str=ns(vec2(wq.x*2.6,wq.y*.22)); c*=1.-.13*smoothstep(.55,.9,str)*a.a; if(cell.y<0.) c=vec3(.3,.29,.275)*putz*rel;
        float gl=b.r*(1.-laib); glasF=gl>.75?1.:0.; float schau=gl>.3&&gl<.75?1.:0.; float an=step(.52,h1(cell*1.7+seed*2.3)); vec3 wl2=mix(vec3(1.,.66,.36),vec3(1.,.84,.62),r);
        #ifdef FEIN
        if(gl>.3&&d<85.&&vt.z>.03){ vec2 rm=1./max(ku,vec2(.05)); float tr=schau>.5?5.:3.6; vec3 ro=vec3(f2*rm,0.), rd=vec3(-vt.xy,vt.z)/max(length(vt),.01); vec3 t3=vec3((rd.x>0.?rm.x-ro.x:-ro.x)/(abs(rd.x)<1e-3?(rd.x>0.?1e-3:-1e-3):rd.x),(rd.y>0.?rm.y-ro.y:-ro.y)/(abs(rd.y)<1e-3?(rd.y>0.?1e-3:-1e-3):rd.y),tr/max(rd.z,1e-3)); float t=min(t3.x,min(t3.y,t3.z)); vec3 h=ro+rd*t; vec3 rw=pal[int(mod(seed+cell.x*3.+cell.y*7.,16.))]; vec3 ic= t==t3.z?rw*.8:t==t3.y?(rd.y>0.?vec3(.8):vec3(.28,.2,.13)):rw*.6; if(t==t3.z){ vec2 bq=h.xy/rm; if(bq.y<.38&&h1(floor(vec2(bq.x*3.,1.))+cell)>.4) ic=vec3(.2,.16,.13)*(1.+h1(floor(bq*vec2(18.,9.))+cell)); if(schau>.5) ic=mix(ic,vec3(h1(floor(h.xy*vec2(5.,3.))),h1(floor(h.xy*vec2(5.,3.))+7.),h1(floor(h.xy*vec2(5.,3.))+3.))*.6+.1,.75); } float li=(1.-h.z/tr*.55); vec3 tagI=ic*li*(schau>.5?.42:.16); float vh=schau>.5?0.:step(f2.x*2.<1.?f2.x:1.-f2.x,.36+.05*r)*step(.35,rc); vec3 vorh=vec3(.62,.59,.53)*(.75+.25*sin(f2.x*260.)); tagI=mix(tagI,vorh*.42,vh*.85); float ndn=1.-smoothstep(55.,85.,d); c=mix(c,tagI,ndn); lichtF+=nacht*ndn*(schau>.5?1.3:an)*mix(ic*li,vorh*.6,vh*.8)*wl2*1.5; c*=mix(1.,.5,schat*.6); }
        lichtF+=nacht*smoothstep(55.,85.,d)*(glasF*an*wl2*(.3+.4*r)*(st==5||st==12?.6:.8)+schau*a.rgb*1.4);
        #else
        lichtF=nacht*(glasF*an*wl2*(.45+.5*r)*.7+schau*a.rgb*vec3(1.5,1.35,1.1));
        #endif
        c*=mix(1.,.58,schat*(1.-nacht)*(1.-gl)); diffuseColor.rgb=c; rauhF=mix(.92,.5,b.g*.3); glasF=max(glasF,schau*.8);
      } }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(rauhF,.04,glasF);").replace("#include <normal_fragment_maps>","normal=normalize(normal+faceDirection*(viewMatrix*vec4(normW,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lichtF;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.specularColor=mix(material.specularColor,vec3(.11),glasF);`)},e.customProgramCacheKey=()=>"haus2",e}function oi(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new ht;o.morphTargetsRelative=l;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=$1(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let p=$1(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function $1(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Hn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new vt(a,t,i),o=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=o/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let v=h.getComponent(u,p);l.setComponent(u+f,p,v)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var $E=new Float64Array(1),rC=new Int32Array($E.buffer);function Z1(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=s.getX(y),a[3*y+1]=s.getY(y),a[3*y+2]=s.getZ(y)}let l=Math.cos(e),o=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let y=0;y<c;y++){let _=9*y,x=a[_+0],w=a[_+1],R=a[_+2],C=a[_+3],P=a[_+4],D=a[_+5],z=a[_+6],N=a[_+7],U=a[_+8],G=z-C,H=N-P,K=U-D,O=x-C,Y=w-P,ie=R-D,xe=H*ie-K*Y,He=K*O-G*ie,Z=G*Y-H*O,_e=1/(Math.sqrt(xe*xe+He*He+Z*Z)||1);h[3*y+0]=xe*_e,h[3*y+1]=He*_e,h[3*y+2]=Z*_e}let f=new Int32Array(r),u=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let p=d-1,v=new Int32Array(d),m=0;for(let y=0;y<r;y++){let _=3*y,x=Math.trunc(a[_+0]*o),w=Math.trunc(a[_+1]*o),R=Math.trunc(a[_+2]*o),C=(Math.imul(x,73856093)^Math.imul(w,19349663)^Math.imul(R,83492791))&p;for(;;){let P=v[C];if(P===0){let z=3*m;u[z+0]=x,u[z+1]=w,u[z+2]=R,v[C]=m+1,f[y]=m++;break}let D=3*(P-1);if(u[D+0]===x&&u[D+1]===w&&u[D+2]===R){f[y]=P-1;break}C=C+1&p}}let g=new Int32Array(m+1);for(let y=0;y<r;y++)g[f[y]+1]++;for(let y=0;y<m;y++)g[y+1]+=g[y];let b=new Int32Array(r),E=g.slice(0,m);for(let y=0;y<c;y++){let _=3*y;b[E[f[_+0]]++]=y,b[E[f[_+1]]++]=y,b[E[f[_+2]]++]=y}let S=new Float32Array(r*3);for(let y=0;y<c;y++){let _=3*y,x=h[_+0],w=h[_+1],R=h[_+2];for(let C=0;C<3;C++){let P=_+C,D=f[P],z=0,N=0,U=0;for(let H=g[D],K=g[D+1];H<K;H++){let O=3*b[H],Y=h[O+0],ie=h[O+1],xe=h[O+2];x*Y+w*ie+R*xe>l&&(z+=Y,N+=ie,U+=xe)}let G=1/(Math.sqrt(z*z+N*N+U*U)||1);S[3*P+0]=z*G,S[3*P+1]=N*G,S[3*P+2]=U*G}}return i.setAttribute("normal",new vt(S,3,!1)),i}var Wc={typen:[]},qf,Xf,zm,Q1,ev={eiche:[0,0],ahorn:[.5,0],tanne:[0,.5],dicht:[.5,.5]},ZE="float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; float wk=uw*smoothstep(.2,1.,position.y); transformed.xz+=vec2(sin(uz*1.1+ph+position.y*2.),cos(uz*.9+ph))*.014*wk; transformed.x+=sin(uz*3.6+position.x*9.+ph)*.005*wk;";function Wf(n,e,t){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uz:At.zeit,uw:At.wind,fok:At.fokus,nb:At.nahbaum,kam:At.cam,sonne:At.sonne}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uz,uw,nb; uniform vec3 fok,kam; varying float vDu;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDu=1.;
`+ZE+e),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 sonne; varying float vDu;`).replace("#include <map_fragment>",`#include <map_fragment>
 if(vDu<.99&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>vDu) discard;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(t==="stamm"?"":"float dl=pow(max(0.,dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(sonne,0.)).xyz))),3.); reflectedLight.directDiffuse*=1.+dl*1.3*vec3(1.,1.1,.4);"))},n.customProgramCacheKey=()=>t,n}function KE(n,e,t){let i=[],s=[],r=[],a=[],l=[],o=new I,c=new I,h=new I,f=new I,[u,d]=ev[e],p=(m,g,b,E,S,y,_,x)=>{c.set(t()-.5,t()-.5,t()-.5).cross(o).normalize();let w=i.length/3;for(let[R,C]of[[-1,0],[1,0],[1,1],[-1,1]]){f.copy(o).multiplyScalar(C*E*1.9).addScaledVector(c,R*E),i.push(m+f.x,g+f.y*.27,b+f.z),h.set(y,_,x).addScaledVector(o,.5).normalize(),s.push(h.x,h.y,h.z),r.push(u+(R+1)*.25*.98+.005,d+(1-C)*.49+.005);let P=S*(.72+.28*C);a.push(P,P,P)}l.push(w,w+1,w+2,w,w+2,w+3)};if(n==="nadel")for(let m=0;m<190;m++){let g=Math.pow(t(),.85),b=.1+g*.86,E=(1-g)*.8+.03,S=m*2.399+t()*.5;o.set(Math.cos(S),-.35+g*.6,Math.sin(S)).normalize();let y=t()*.35;p(Math.cos(S)*E*y,b,Math.sin(S)*E*y,E*.36+.07,le(.5+g*.35+t()*.25,.4,1.1),Math.cos(S),.5,Math.sin(S))}else{let m=[];for(let b=0;b<15;b++){let E=1-2*(b+.5)/15,S=Math.sqrt(1-E*E),y=b*2.399+t()*.8,_=.62+t()*.14;m.push([Math.cos(y)*S*_,E*.66,Math.sin(y)*S*_,.3+t()*.14])}for(let[b,E,S,y]of m)for(let _=0;_<13;_++){o.randomDirection.call(o),o.set(o.x+b*.8,o.y+E*.7+.25,o.z+S*.8).normalize();let x=b+o.x*y*.35,w=E+o.y*y*.35,R=S+o.z*y*.35,C=le(Math.hypot(x,w*1.2,R),0,1);p(x,.6+w*.36,R,.2+t()*.1,le(.32+.55*C+.32*w+t()*.16,.3,1.12),x*1.1,w*.9+.35,R*1.1)}}let v=new ht;return v.setAttribute("position",new Qe(i,3)),v.setAttribute("normal",new Qe(s,3)),v.setAttribute("uv",new Qe(r,2)),v.setAttribute("color",new Qe(a,3)),v.setIndex(l),v}function JE(n,e){let t=n==="nadel",i=[new ln(t?.012:.035,t?.07:.085,t?.94:.6,9,4,!0).translate(0,t?.47:.3,0)];if(!t)for(let s=0;s<9;s++){let r=.3+e()*.12,a=new ln(.008,.034,r,5,1,!0).translate(0,r/2,0);a.rotateZ(.5+e()*.5),a.scale(2.1,1,2.1),a.rotateY(s*2.4+e()),a.translate(0,.26+e()*.28,0),i.push(a)}return oi(i)}function jE(n,e,t,i){let s=new Rs,r=new us(-1.3,1.3,1.04,-.02,.1,10);r.position.set(0,0,5),s.add(new vc(16777215,Math.PI)),s.add(new et(e,new Oo({map:qf,alphaTest:.4,side:Gt,vertexColors:!0})),new et(t,new Oo({map:Xf,color:10130314})));let a=new fn(512,512,{generateMipmaps:!0,minFilter:Ci,colorSpace:hn}),l=n.toneMapping;return n.toneMapping=Xi,n.setClearColor(i?2371615:3951142,0),n.setRenderTarget(a),n.clear(),n.render(s,r),n.setRenderTarget(null),n.toneMapping=l,a.texture.anisotropy=4,a.texture}async function tv(n,e){[qf,Xf]=await Promise.all(["data/m/laub.webp","data/m/rinde.webp"].map((a,l)=>new Promise(o=>Fs(a,o,{sofort:!0,wrap:!!l})))),Xf.repeat.set(1,3);for(let[a,l]of[["laub","eiche"],["nadel","tanne"],["laub","ahorn"],["laub","dicht"]]){let o=a==="nadel",c=lr(l.length*7+3),h=KE(a,l,c),f=JE(a,c),u=pe.nahbaum?o?350:450:1,p=Wf(new st({map:qf,alphaTest:.42,side:Gt,vertexColors:!0,roughness:.8,envMapIntensity:.55}),"vec3 kr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),0.); vec3 kd=(kam-instanceMatrix[3].xyz-vec3(0.,kr.y*.6,0.))/vec3(kr.x,kr.y*.5,kr.x); vDu=smoothstep(.75,1.5,length(kd));","krone"),v=Wf(new st({map:Xf,color:9275004,roughness:1}),"","stamm"),m=new nn(h,p,u),g=new nn(f,v,u);m.count=g.count=0,m.castShadow=g.castShadow=m.receiveShadow=g.receiveShadow=!0,m.frustumCulled=g.frustumCulled=!1,m.instanceColor=new Ai(new Float32Array(u*3),3),e.add(m,g);let b=jE(n,h,f,o),E=new ht,S=[],y=[],_=[],x=[];for(let R=0;R<2;R++){let C=R?0:1,P=R?1:0,D=R*4;for(let[z,N]of[[-1,0],[1,0],[1,1],[-1,1]])S.push(z*1.3*C,N*1.06-.02,z*1.3*P),y.push((z+1)/2,N),_.push(z*C*.7,.35+N*.7,z*P*.7);x.push(D,D+1,D+2,D,D+2,D+3)}E.setAttribute("position",new Qe(S,3)),E.setAttribute("uv",new Qe(y,2)),E.setAttribute("normal",new Qe(_,3)),E.setIndex(x),E.userData.fest=!0;let w=Wf(new st({map:b,alphaTest:.35,side:Gt,roughness:.85,envMapIntensity:.55}),"vec3 ip=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(distance(ip.xz,fok.xz)<nb) transformed*=0.;","fern");Wc.typen.push({krone:m,stamm:g,imp:E,impMat:w,N:u})}let t=[],i=lr(6),[s,r]=ev.dicht;for(let a=0;a<9;a++){let l=1.15+i()*.3,o=new dn(l,l).translate(0,l*.42,0);o.rotateX((i()-.5)*1.1),o.rotateY(a*2.4),o.translate((i()-.5)*.7,i()*.12-.1,(i()-.5)*.7);let c=o.attributes.uv,h=o.attributes.position,f=o.attributes.normal,u=new Float32Array(h.count*3);for(let d=0;d<h.count;d++){c.setXY(d,s+c.getX(d)*.49+.005,r+(1-c.getY(d))*.49+.005);let p=le(.42+h.getY(d)*.62,.35,1.05);u.set([p,p,p],d*3);let v=new I(h.getX(d),h.getY(d)+.2,h.getZ(d)).normalize();f.setXYZ(d,v.x,v.y,v.z)}o.setAttribute("color",new vt(u,3)),t.push(o)}zm=oi(t),zm.userData.fest=!0,Q1=Wf(new st({map:qf,alphaTest:.4,side:Gt,vertexColors:!0,roughness:.8,envMapIntensity:.5}),"","busch")}var Yf=new Xe,$f=new Bt,nv=new Mn,iv=new I,sv=new I,QE=new Pe;function Lm(n,e,t,i){let s=(n+e+t)/3||60,r=le(.72+s/330,.8,1.22)*(.92+i*.16);return QE.setRGB(r*le(n/s,.8,1.12),r*le(e/s,.95,1.14),r*le(t/s,.6,1))}function rv(n,e,t){let i=[];for(let s=0;s<e;s++){let r=n.subarray(s*8,s*8+8),a=r[0]/100,l=r[2]/100,o=r[5],c=r[3]/100,h=t.x+a,f=t.z+l,u=Math.abs(Math.sin(Math.floor(h/45)*12.98+Math.floor(f/45)*78.2)*43758.5)%1;i.push({x:a,y:r[1]/100+240,z:l,h:c,r:Math.max(r[4]/100,c*(o?.15:.24)),n:o?1:u<.4?0:u<.72?2:3,c:[r[6]&255,r[6]>>8&255,r[7]],w:s*137.5%6.28,f:s*7919%100/100})}return i}function av(n,e,t){return $f.setFromEuler(nv.set((n.f-.5)*.06,n.w,0)),Yf.compose(iv.set(n.x+e,n.y-.15,n.z+t),$f,sv.set(n.r,n.h,n.r))}function ov(n,e){let t=[];return Wc.typen.forEach((i,s)=>{let r=n.filter(l=>l.n===s);if(!r.length)return;let a=new nn(i.imp,i.impMat,r.length);r.forEach((l,o)=>{a.setMatrixAt(o,av(l,0,0)),a.setColorAt(o,Lm(...l.c,l.f))}),a.boundingSphere=e,t.push(a)}),t}function lv(n,e,t){let i=pe.name==="tief"?2:1,s=Math.floor(e/i),r=new nn(zm,Q1,s);for(let a=0;a<s;a++){let l=n.subarray(a*i*6,a*i*6+6),o=le(l[3]/100,.5,3),c=.95+a*7%10*.05;$f.setFromEuler(nv.set(0,a*2.4,0)),Yf.compose(iv.set(l[0]/100,l[1]/100+239.95,l[2]/100),$f,sv.set(c*(i>1?1.4:1),o*.85,c*(i>1?1.4:1))),r.setMatrixAt(a,Yf),r.setColorAt(a,Lm(l[4]&255,l[4]>>8&255,l[5],a*31%100/100))}return r.boundingSphere=t,r.receiveShadow=!0,r}var K1=1e9,J1=1e9,j1=-1;function cv(n,e,t){let i=pe.nahbaum+9,s=0;for(let a of t.values())a.d<i&&a.baeume&&s++;if(Math.hypot(n-K1,e-J1)<8&&s===j1)return;K1=n,J1=e,j1=s;let r=[0,0,0,0];for(let a of t.values())if(!(a.d>i||!a.baeume))for(let l of a.baeume){let o=a.x+l.x-n,c=a.z+l.z-e;if(o*o+c*c>i*i)continue;let h=Wc.typen[l.n],f=r[l.n];f>=h.N||(av(l,a.x,a.z).toArray(h.krone.instanceMatrix.array,f*16),Yf.toArray(h.stamm.instanceMatrix.array,f*16),Lm(...l.c,l.f).toArray(h.krone.instanceColor.array,f*3),r[l.n]++)}Wc.typen.forEach((a,l)=>{a.krone.count=a.stamm.count=r[l];for(let o of[a.krone.instanceMatrix,a.stamm.instanceMatrix,a.krone.instanceColor]){let c=o.itemSize;o.clearUpdateRanges(),o.addUpdateRange(0,Math.max(1,r[l])*c),o.needsUpdate=!0}})}var Vc,Qo,Jo=240,jo=600;function hv(n,e,t,i){let s=Math.floor((n+2800)/200),r=Math.floor((e+5300)/200),a=Vc.image.data,l=Qo.image.data;for(let o=-1;o<2;o++)for(let c=-1;c<2;c++){let h=s+o,f=r+c,u=(g,b)=>(g%b+b)%b,d=u(h,3),p=u(f,3);if(h<0||f<0||h>52||f>42)continue;for(let g=0;g<80;g++)for(let b=0;b<80;b++)a[(p*80+g)*Jo+d*80+b]=t[(f*80+g)*4241+h*80+b]*.01+200;let v=i(h*200-2700,f*200-5200),m=v&&v.maske;for(let g=0;g<200;g++){let b=(p*200+g)*jo+d*200;m?l.set(m.subarray(g*200,g*200+200),b):l.fill(0,b,b+200)}}Vc.needsUpdate=Qo.needsUpdate=!0}function uv(n){Vc=new Ti(new Float32Array(Jo*Jo),Jo,Jo,rr,Hn),Qo=new Ti(new Uint8Array(jo*jo),jo,jo,rr,On),Qo.unpackAlignment=1,Vc.needsUpdate=Qo.needsUpdate=!0;let e=pe.name==="mittel"?20:pe.name==="hoch"?30:38,t=[],i=[],s=[],r=[],a=lr(9);for(let u=0;u<7;u++){let d=u*2.399+a(),p=.02+a()*.11,v=Math.cos(d)*p,m=Math.sin(d)*p,g=a()*6.28,b=Math.cos(g)*.0055,E=Math.sin(g)*.0055,S=.65+a()*.5,y=(a()-.5)*.09,_=(a()-.5)*.09,x=i.length/3;i.push(v-b,0,m-E,v+b,0,m+E,v-b*.7+y*.35,S*.6,m-E*.7+_*.35,v+b*.7+y*.35,S*.6,m+E*.7+_*.35,v+y,S,m+_);for(let w=0;w<5;w++)s.push(-E*40,1,b*40);r.push(x,x+1,x+2,x+1,x+3,x+2,x+2,x+3,x+4)}let l=new _c;l.setAttribute("position",new Qe(i,3)),l.setAttribute("normal",new Qe(s,3)),l.setIndex(r);let o=pe.gras,c=new Float32Array(o*3);for(let u=0;u<o;u++)c[u*3]=Math.random()*2*e,c[u*3+1]=Math.random()*2*e,c[u*3+2]=Math.random();l.setAttribute("off",new Ai(c,3)),l.instanceCount=o;let h=new st({side:Gt,roughness:.75,envMapIntensity:.5});h.onBeforeCompile=u=>{Object.assign(u.uniforms,{hx:{value:Vc},mx:{value:Qo},uz:At.zeit,fok:At.fokus}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 off; uniform sampler2D hx,mx; uniform vec3 fok; uniform float uz; varying vec3 vGc; float hh(ivec2 i){i=ivec2(mod(vec2(i),${Jo}.)); return texelFetch(hx,i,0).r;}`).replace("#include <begin_vertex>",`float RR=${e}.; vec2 b=mod(off.xy-fok.xz,2.*RR)-RR+fok.xz; vec2 u=b-vec2(-2800.,-5300.); float ms=floor(texelFetch(mx,ivec2(mod(floor(u),${jo}.)),0).r*255.+.5); vec2 q=u/2.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); float h=f.x+f.y<=1.?hh(i)+(hh(i+ivec2(1,0))-hh(i))*f.x+(hh(i+ivec2(0,1))-hh(i))*f.y:hh(i+1)+(hh(i+ivec2(0,1))-hh(i+1))*(1.-f.x)+(hh(i+ivec2(1,0))-hh(i+1))*(1.-f.y);
      bool wiese=ms>3.5&&ms<4.5, wald=ms>4.5&&ms<5.5; float ok=(ms>2.5&&ms<5.5)?1.:0.; if(wald&&off.z>.35) ok=0.; float d=length(b-fok.xz); float gn=sin(b.x*.37+sin(b.y*.21)*2.)*.5+.5; float hg=ok*(wiese?.2+.22*gn:wald?.22:.075)*(.6+.8*off.z)*(1.-smoothstep(RR*.6,RR,d)); if(wiese) hg*=.8;
      float an=off.z*43.; mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); float br=ok>0.?(wiese?1.5:1.15):0.; vec3 transformed=vec3(ro*position.xz*br,0.).xzy; transformed.y=position.y*hg; transformed.xz+=position.y*position.y*hg*vec2(sin(uz*1.7+b.x*.6),cos(uz*1.3+b.y*.7))*.35; transformed+=vec3(b.x,h-.01,b.y); vec3 gk=wiese?mix(vec3(.12,.17,.035),vec3(.24,.23,.08),off.z*off.z):vec3(.075,.15,.028); vGc=gk*(.35+.85*position.y)*(.8+.4*fract(off.z*7.));`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc;`).replace("#include <map_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;")};let f=new et(l,h);f.frustumCulled=!1,f.receiveShadow=!0,n.add(f),Wc.gras=f}var Ue={gruppe:new qt,kacheln:new Map,netz:null,laeden:[],moebel:null,tram:null,grenze:null},hr=-2800,ur=-5300,li=53,Pa=43,Kf=2.5,Bs=li*80+1,Xc=Pa*80+1,cr,el=new Array(li*Pa),Da={strasse:1,trottoir:2,garten:3,feld:4,wald:5,wasser:6,haus:7,kies:8,pool:9,platz:10,pflaster:11,platten:12,gleis:13,acker:14},Br=(n,e)=>{let t=Math.floor((n-hr)/200),i=Math.floor((e-ur)/200);return t<0||i<0||t>=li||i>=Pa?void 0:el[i*li+t]},gv=n=>cr[n]*.01+200;function Qf(n,e){let t=le((n-hr)/Kf,0,Bs-1.001),i=le((e-ur)/Kf,0,Xc-1.001),s=t|0,r=i|0,a=t-s,l=i-r,o=r*Bs+s,c=cr[o],h=cr[o+1],f=cr[o+Bs],u=cr[o+Bs+1];return(a+l<=1?c+(h-c)*a+(f-c)*l:u+(f-u)*(1-a)+(h-u)*(1-l))*.01+200}function Gm(n,e){let t=Br(n,e);if(!t||!t.dr)return NaN;let i=le(n-t.x+100,0,199.999),s=le(e-t.z+100,0,199.999),r=i|0,a=s|0,l=i-r,o=s-a,c=t.dr,h=a*201+r,f=0,u=0,d=(p,v)=>{let m=c[p];m!==-32768&&(f+=m*v,u+=v)};return d(h,(1-l)*(1-o)),d(h+1,l*(1-o)),d(h+201,(1-l)*o),d(h+202,l*o),u>.3?f/u*.01+240:NaN}function pt(n,e,t){let i=Qf(n,e),s=Gm(n,e);return s===s&&s>i-.4&&(t===void 0?ed(n,e)===6:t>s-1.7)&&s>i?s:i}var ed=(n,e)=>{let t=Br(n,e);return!t||!t.maske?0:t.maske[(le(e-t.z+100,0,199.9)|0)*200+(le(n-t.x+100,0,199.9)|0)]};function ks(n,e,t){let i=ed(n,e);if(t!==void 0&&i!==1){let s=Gm(n,e);if(s===s&&t>s-1.7)return 1}return i}function Vm(n,e){let t=Br(n,e);if(!t||!t.wl)return-1e9;let i=le((n-t.x+100)/10,0,19.999),s=le((e-t.z+100)/10,0,19.999),r=i|0,a=s|0,l=i-r,o=s-a,c=t.wl,h=a*21+r;return(c[h]*(1-l)+c[h+1]*l)*(1-o)+(c[h+21]*(1-l)+c[h+22]*l)*o}function Wm(n,e,t){if(ed(n,e)!==6)return 0;let i=Vm(n,e);if(i<0)return 0;let s=Gm(n,e);return s===s&&t!==void 0&&t>s-1.7?0:Math.max(0,i-Qf(n,e))}function $c(n,e,t=new I,i){return t.set(pt(n-1.5,e,i)-pt(n+1.5,e,i),2*1.5,pt(n,e-1.5,i)-pt(n,e+1.5,i)).normalize()}var ci=12,La=new Map,Zc=(n,e)=>(n+512)*4096+e+512;function eT(n,e){let t=Math.floor(Math.min(n[0],n[2])/ci),i=Math.floor(Math.max(n[0],n[2])/ci),s=Math.floor(Math.min(n[1],n[3])/ci),r=Math.floor(Math.max(n[1],n[3])/ci);for(let a=t;a<=i;a++)for(let l=s;l<=r;l++){let o=Zc(a,l),c=La.get(o);c||La.set(o,c=[]),c.push(n),e.add(o)}}var Jf=new Map,xv=(n,e)=>Zc(Math.floor(n/ci),Math.floor(e/ci));function tl(n){let e=xv(n.x,n.z),t=Jf.get(e);return t||Jf.set(e,t=[]),t.push(n),n}function tT(n){let e=Jf.get(xv(n.x,n.z));if(e){let t=e.indexOf(n);t>=0&&e.splice(t,1)}}function td(n,e,t){let i=Math.floor(n/ci),s=Math.floor(e/ci);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++){let l=Jf.get(Zc(i+r,s+a));if(l)for(let o of l)o.weg||t(o)}}function nd(n,e,t,i,s,r=.35){let a=0;for(let l=0;l<4;l++){let o=1e-4,c=0,h=0,f=Math.floor((n.x-e)/ci),u=Math.floor((n.x+e)/ci),d=Math.floor((n.z-e)/ci),p=Math.floor((n.z+e)/ci);for(let v=f;v<=u;v++)for(let m=d;m<=p;m++){let g=La.get(Zc(v,m));if(g)for(let b of g){if(b[4]>t+i||b[5]<t+r)continue;let E=b[2]-b[0],S=b[3]-b[1],y=le(((n.x-b[0])*E+(n.z-b[1])*S)/(E*E+S*S||1e-9),0,1),_=n.x-b[0]-E*y,x=n.z-b[1]-S*y,w=Math.sqrt(_*_+x*x);if(w<e&&e-w>o)if(o=e-w,w>1e-4)c=_/w,h=x/w;else{let R=Math.hypot(E,S)||1;c=-S/R,h=E/R}}}if(!c&&!h)break;n.x+=c*o,n.z+=h*o,s&&s(c,h,o),a++}return a}var Dm=0,Zf=new Map,Nm={d:0,wand:null};function Na(n,e,t,i,s,r,a){let l=a,o=null,c=Math.hypot(i,r),h=ci*.5;Dm++;for(let u=0;u<l+h;u+=h){let d=Math.floor((n+i*u)/ci),p=Math.floor((t+r*u)/ci);for(let v=-1;v<2;v++)for(let m=-1;m<2;m++){let g=Zc(d+v,p+m);if(Zf.get(g)===Dm)continue;Zf.set(g,Dm);let b=La.get(g);if(b)for(let E of b){let S=E[2]-E[0],y=E[3]-E[1],_=i*y-r*S;if(Math.abs(_)<1e-9)continue;let x=((E[0]-n)*y-(E[1]-t)*S)/_,w=((E[0]-n)*r-(E[1]-t)*i)/_;if(x>.02&&x<l&&w>=0&&w<=1){let R=e+s*x;R>E[4]&&R<E[5]&&(l=x,o=E)}}}if(c<.05)break}Zf.size>4e3&&Zf.clear();let f=0;for(let u=.5;u<l;u+=Math.max(.6,u*.05)){let d=e+s*u;if(d<pt(n+i*u,t+r*u,d+1)){let p=f,v=u;for(let m=0;m<7;m++){let g=(p+v)/2,b=e+s*g;b<pt(n+i*g,t+r*g,b+1)?v=g:p=g}l=v,o="boden";break}f=u}return Nm.d=l,Nm.wand=o,Nm}var fv,jf=()=>Ue.leer,nl={c:{value:null},n:{value:null}},nT=`precision highp sampler2DArray; uniform sampler2DArray bC,bN; uniform sampler2D det; uniform float hatDet,nahR,nass; varying vec3 vWp;
  const float KO[16]=float[16](.6,.42,.38,1.,1.,1.,.8,.5,.9,.5,.42,1.,1.,.9,1.,.4);
  const float SK[16]=float[16](.4,.95,.85,.55,.4,.45,.6,.3,.6,.5,.8,1.1,.5,.5,.4,.8);
  const vec3 BF[16]=vec3[16](vec3(.2),vec3(.115,.114,.112),vec3(.235,.225,.205),vec3(.085,.135,.035),vec3(.13,.16,.05),vec3(.11,.09,.05),vec3(.1,.11,.08),vec3(.2),vec3(.27,.245,.2),vec3(.25),vec3(.19,.187,.18),vec3(.2,.185,.165),vec3(.3,.285,.26),vec3(.2,.18,.16),vec3(.2,.145,.09),vec3(.29,.285,.27));
  const float TI[16]=float[16](.5,.12,.2,.42,.6,.6,.5,.3,.45,.3,.35,.2,.3,.4,.6,.05);
  float hb(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  vec3 bodN=vec3(0.); float bodR=.95;`,iT=`
  { vec3 luft=diffuseColor.rgb; float dist=length(vViewPosition); luft=mix(vec3(dot(luft,vec3(.33))),luft,1.08)*.82; diffuseColor.rgb=luft;
  #ifdef NAH
  float nah=hatDet*(1.-smoothstep(nahR*.45,nahR,dist)); vec2 wx=dFdx(vWp.xz), wy=dFdy(vWp.xz);
  if(nah>.004){ vec3 tint=max(textureLod(map,vMapUv,3.5).rgb,vec3(.02)); float tl=dot(tint,vec3(.33)); vec2 p=vMapUv*2048.; ivec2 i=ivec2(floor(p)); vec2 fr=fract(p)-.5; vec3 wx3=.5*vec3((.5-fr.x)*(.5-fr.x),1.5-2.*fr.x*fr.x,(.5+fr.x)*(.5+fr.x)), wy3=.5*vec3((.5-fr.y)*(.5-fr.y),1.5-2.*fr.y*fr.y,(.5+fr.y)*(.5+fr.y));
    float wk[16]; for(int q=0;q<16;q++) wk[q]=0.; vec2 ma=vec2(0.); float ao=0.; vec3 col=vec3(0.), nn=vec3(0.); float su=0.;
    for(int y=0;y<3;y++) for(int x=0;x<3;x++){ float g=wx3[x]*wy3[y]; vec3 t=texelFetch(det,clamp(i+ivec2(x-1,y-1),ivec2(0),ivec2(2047)),0).rgb; float r=floor(t.r*255.+.5); wk[int(mod(r,16.))]+=g; ao+=floor(r/16.)*g; ma+=t.gb*g; }
    for(int c=0;c<16;c++){ float w=wk[c]; if(w<.12) continue; w=w*w*w; su+=w; int lay=c==15?9:c; float sc=SK[c];
      vec3 a=textureGrad(bC,vec3(vWp.xz*sc,float(lay)),wx*sc,wy*sc).rgb; vec4 n=textureGrad(bN,vec3(vWp.xz*sc,float(lay)),wx*sc,wy*sc);
      vec2 r2=mat2(.8,-.6,.6,.8)*vWp.xz*sc*.23; vec3 b=textureGrad(bC,vec3(r2,float(lay)),mat2(.8,-.6,.6,.8)*wx*sc*.23,mat2(.8,-.6,.6,.8)*wy*sc*.23).rgb; float lb=dot(b,vec3(.33));
      vec3 av=textureLod(bC,vec3(.5,.5,float(lay)),9.).rgb; vec3 rel=mix(vec3(1.),a/max(av,vec3(.01)),KO[c])*mix(1.,lb/max(dot(av,vec3(.33)),.01),KO[c]*.6); vec3 ba=BF[c]; ba=mix(ba,mix(ba*tl/max(dot(ba,vec3(.33)),.01),tint,.65)*.82,TI[c]);
      col+=ba*rel*w; nn+=vec3((n.xy*2.-1.)*(c==1||c==2||c==10?.35:.9),n.b)*w; } col/=max(su,1e-4); nn/=max(su,1e-4); ma=smoothstep(.25,.75,ma);
    col*=1.-.55*pow(ao/14.,1.2); float abn=.62+.38*smoothstep(.25,.6,hb(floor(vWp.xz*9.))*.5+col.g*2.); float bl=min(ma.x,ma.y), wt=ma.x-bl, ye=ma.y-bl; float sh=.75+.25*nn.z;
    col=mix(col,vec3(.62,.62,.6)*sh,wt*abn); col=mix(col,vec3(.62,.38,.03)*sh,ye*abn); col=mix(col,vec3(.07,.17,.42)*sh,bl*abn);
    diffuseColor.rgb=mix(luft,col,nah); bodN=vec3(nn.xy*nah*(1.-smoothstep(25.,90.,dist)),0.); bodR=mix(.95,clamp(nn.z,.3,1.),nah); }
  #endif
  float pf=nass*smoothstep(.35,.62,sin(vWp.x*.31+sin(vWp.z*.23)*1.7)*.25+sin(vWp.z*.41+vWp.x*.17)*.25+.5); diffuseColor.rgb*=1.-.3*nass; bodR=mix(bodR,mix(.45,.06,pf),nass); bodN*=1.-pf; }`,Yc={b:[],h:[]};function sT(){if(Yc.b.length)return Yc.b.pop();let n=new st({map:jf(),roughness:.95,metalness:0,envMapIntensity:.75});return n.userData.u={det:{value:Ue.schwarz},hatDet:{value:0}},pe.nah&&(n.defines={...n.defines,NAH:1}),n.onBeforeCompile=e=>{Object.assign(e.uniforms,n.userData.u,{bC:nl.c,bN:nl.n,nass:At.nass,nahR:{value:pe.nah||1}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+(pe.nah?nT:"uniform float nass; varying vec3 vWp; vec3 bodN=vec3(0.); float bodR=.95;")).replace("#include <map_fragment>",`#include <map_fragment>
`+iT).replace("#include <roughnessmap_fragment>","float roughnessFactor=bodR;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(bodN.x,0.,-bodN.y,0.)).xyz);")},n.customProgramCacheKey=()=>"boden2",n}var rT=()=>Yc.h.pop()||Y1(jf());function dv(n){let e=new st({roughness:.92,side:Gt,envMapIntensity:.8});return pe.nah?(e.onBeforeCompile=t=>{Object.assign(t.uniforms,{bC:nl.c,bN:nl.n}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vNo; varying float vA;`+(n?"attribute float aArt;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz; vNo=normal; vA=`+(n?"aArt":"1.")+";"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray bC,bN; varying vec3 vWp,vNo; varying float vA;`).replace("#include <map_fragment>",`vec3 an=abs(vNo); bool ob=an.y>.6; vec2 q=ob?vWp.xz:(an.x>an.z?vWp.zy:vWp.xy); float ly=vA<.5?1.:9.; vec3 a=texture(bC,vec3(q*(vA<.5?.33:.4),ly)).rgb, av=textureLod(bC,vec3(.5,.5,ly),9.).rgb; float g=texture(bC,vec3(q*.07,9.)).g/max(av.g,.01); diffuseColor.rgb=(vA<.5?vec3(.12,.119,.117):${n?"vec3(.3,.275,.24)":"vec3(.31,.29,.255)"})*a/max(av,vec3(.01))*(vA<.5?1.:mix(1.,g,.5));`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;")},e.customProgramCacheKey=()=>"stein"+n,e):(e.color.set(n?9276036:10196362),e)}var vv,_v,yv,Mv,Um,bv=[];function aT(n){for(let[e,t,i,s]of[[3360319,.05,.93,.35],[3122884,.05,.72,.3],[2775634,.1,.97,.62]]){let r=new st({color:e,roughness:t,metalness:0,transparent:!0,opacity:i,side:Gt,envMapIntensity:1.25});r.onBeforeCompile=a=>{a.uniforms.uz=At.zeit,a.uniforms.wn={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uz; uniform sampler2D wn; varying vec3 vWp;`).replace("#include <normal_fragment_maps>",`vec2 q=vWp.xz; float wd=length(vViewPosition); vec3 w1=texture2D(wn,q*.045+vec2(uz*.012,-uz*.022)).xyz*2.-1., w2=texture2D(wn,q*.13+vec2(-uz*.03,-uz*.018)).xyz*2.-1., w3=texture2D(wn,q*.011+vec2(uz*.004)).xyz*2.-1.; vec2 ws=(w1.xy*.5+w2.xy*.4+w3.xy*.5)*${s.toFixed(2)}*mix(.42,.07,smoothstep(20.,320.,wd)); normal=normalize((viewMatrix*vec4(ws.x,1.,ws.y,0.)).xyz);`)},r.customProgramCacheKey=()=>"wasser"+s,bv.push(r)}}var Fm={};function oT(n){if(Fm[n])return Fm[n];let e=[],t=n+1;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let l=r*t+a;e.push(l,l+t,l+1,l+t,l+t+1,l+1)}let i=t*t,s=[];for(let r=0;r<=n;r++)s.push(r);for(let r=1;r<=n;r++)s.push(r*t+n);for(let r=n-1;r>=0;r--)s.push(n*t+r);for(let r=n-1;r>0;r--)s.push(r*t);return s.forEach((r,a)=>{let l=s[(a+1)%s.length],o=i+a,c=i+(a+1)%s.length;e.push(r,l,o,l,c,o)}),Fm[n]={I:new vt(new Uint16Array(e),1),rand:s}}function lT(n,e,t){let i=80/t,{I:s,rand:r}=oT(t),a=t+1,l=a*a+r.length,o=new Float32Array(l*3),c=new Int8Array(l*4),h=new Float32Array(l*2),f=n*80,u=e*80,d=1e9,p=-1e9,v=(g,b)=>gv((b<0?0:b>=Xc?Xc-1:b)*Bs+(g<0?0:g>=Bs?Bs-1:g));for(let g=0;g<=t;g++)for(let b=0;b<=t;b++){let E=g*a+b,S=f+b*i,y=u+g*i,_=v(S,y);o[E*3]=b*i*Kf-100,o[E*3+1]=_,o[E*3+2]=g*i*Kf-100;let x=v(S-1,y)-v(S+1,y),w=v(S,y-1)-v(S,y+1),R=127/Math.sqrt(x*x+25+w*w);c[E*4]=x*R,c[E*4+1]=5*R,c[E*4+2]=w*R,h[E*2]=(o[E*3]+102.4)/204.8,h[E*2+1]=(o[E*3+2]+102.4)/204.8,_<d&&(d=_),_>p&&(p=_)}r.forEach((g,b)=>{let E=a*a+b;for(let S=0;S<3;S++)o[E*3+S]=o[g*3+S]-(S===1?5:0);for(let S=0;S<4;S++)c[E*4+S]=c[g*4+S];h[E*2]=h[g*2],h[E*2+1]=h[g*2+1]});let m=new ht;return m.setAttribute("position",new vt(o,3)),m.setAttribute("normal",new vt(c,4,!0)),m.setAttribute("uv",new vt(h,2)),m.setIndex(s),m.boundingSphere=new Bn(new I(0,(d+p)/2,0),Math.hypot(142,(p-d)/2+5)),m}var _i=(n,e,t)=>new vt(n,e,t),Bm=new Xe,qc=new Bt,km=new I,Om=new I,Sv=new I(0,1,0),cT=new ln(.075,.11,6.6,8).translate(0,3.3,0),hT=new sn(.05,.05,1).translate(0,5.6,.5),Hm=class{constructor(e,t){this.cx=e,this.cz=t,this.x=hr+e*200+100,this.z=ur+t*200+100,this.g=new qt,this.g.position.set(this.x,0,this.z),this.lod=0,this.da=!1,this.d=0,Ue.gruppe.add(this.g),this.bm=sT(),this.hm=rT(),this.keys=new Set,this.pf=[],this.y=240,el[t*li+e]=this,Fs(`data/g/${e}_${t}s.webp`,i=>{if(i){if(this.tot)return i.dispose();this.klein=i,this.luftT||this.setTex(i)}},{sofort:!1}),Yi(`data/c/${e}_${t}.bin`).then(i=>{this.tot||(this.job=Bf(this.fuelle(i),1))}).catch(i=>console.error("Kachel",e,t,i.message))}setTex(e){this.bm.map=e,this.hm.userData.o.value=e}setLod(e){if(this.lod===e)return!1;this.lod=e;let t=lT(this.cx,this.cz,80/e);return this.t?(this.t.geometry.dispose(),this.t.geometry=t):(this.t=new et(t,this.bm),this.t.receiveShadow=!0,this.g.add(this.t)),!0}luft(e){if(e&&!this.luftT&&!this.lL)this.lL=!0,Fs(`data/g/${this.cx}_${this.cz}.webp`,t=>{if(this.lL=!1,!!t){if(this.tot)return t.dispose();this.luftT=t,this.setTex(t)}},{noetig:()=>!this.tot&&this.d<pe.luft+120});else if(!e&&this.luftT){let t=this.luftT;this.luftT=null,this.setTex(this.klein||jf()),t.dispose()}}nah(e){let t=this.bm.userData.u;e&&!this.detT&&!this.lD?(this.lD=!0,Fs(`data/g/${this.cx}_${this.cz}d.webp`,i=>{if(this.lD=!1,!!i){if(this.tot)return i.dispose();this.detT=i,t.det.value=i,t.hatDet.value=1}},{roh:!0,noetig:()=>!this.tot&&this.d<pe.nah+120})):!e&&this.detT&&(t.det.value=Ue.schwarz,t.hatDet.value=0,this.detT.dispose(),this.detT=null)}*fuelle(e){let t=new Uint32Array(e,0,16),[i,s,r,a,l,o,c,h,f,u]=t,d=64,p=(O,Y)=>{let ie=new O(e.slice(d,d+Y*O.BYTES_PER_ELEMENT));return d+=Y*O.BYTES_PER_ELEMENT,ie},v=this.y=Qf(this.x,this.z),m=(O,Y)=>new Bn(new I(0,O,0),Y),g=O=>(O.scale.setScalar(.01),O.position.y=240,O.receiveShadow=!0,O.matrixAutoUpdate=!1,O.updateMatrix(),this.g.add(O),O),b=p(Int16Array,i*4),E=p(Int8Array,i*4),S=p(Int16Array,i*2),y=p(Uint8Array,i*4),_=p(Uint8Array,i*4),x=p(Float32Array,s*6),w=p(Int16Array,r*4),R=p(Int8Array,r*4),C=p(Float32Array,a*4),P=p(Int16Array,l*8),D=p(Int16Array,o*6),z=p(Int16Array,c*4),N=p(Int8Array,c*4),U=p(Int16Array,h*4),G=p(Uint8Array,4e4),H=f?p(Int16Array,40401):null,K=u?p(Float32Array,441):null;yield,this.maske=G,this.dr=H,this.wl=K;for(let O=0;O<s;O++)eT(x.subarray(O*6,O*6+6),this.keys),O%900===899&&(yield);if(this.sg=x,yield,i){let O=0;for(let He=1;He<i*4;He+=4)b[He]>O&&(O=b[He]);let Y=new ht;Y.setAttribute("position",_i(b,4)),Y.setAttribute("normal",_i(E,4,!0)),Y.setAttribute("aUV",_i(S,2)),Y.setAttribute("aI1",_i(y,4)),Y.setAttribute("aI2",_i(_,4));let ie=(v-246)*100;Y.boundingSphere=m((ie+O)/2,Math.hypot(16500,(O-ie)/2));let xe=this.haus=g(new et(Y,this.hm));xe.castShadow=!0,yield}if(r){let O=new ht;O.setAttribute("position",_i(w,4)),O.setAttribute("normal",_i(R,4,!0)),O.boundingSphere=m((v-240)*100,17e3),this.mauer=g(new et(O,vv)),this.mauer.castShadow=pe.name!=="tief"}if(c){let O=new ht,Y=new Float32Array(c);for(let ie=0;ie<c;ie++)Y[ie]=N[ie*4+3]>60?1:0;O.setAttribute("position",_i(z,4)),O.setAttribute("normal",_i(N,4,!0)),O.setAttribute("aArt",_i(Y,1)),O.boundingSphere=m((v-236)*100,17e3),this.deckM=g(new et(O,_v)),this.deckM.castShadow=!0}for(let O of[0,1,2]){let Y=[];for(let ie=0;ie<a;ie++)C[ie*4+3]===O&&Y.push(C[ie*4],C[ie*4+1],C[ie*4+2]);if(Y.length){let ie=new ht;ie.setAttribute("position",new Qe(Y,3));let xe=new Float32Array(Y.length);for(let Z=1;Z<xe.length;Z+=3)xe[Z]=1;ie.setAttribute("normal",_i(xe,3));let He=new et(ie,bv[O]);He.receiveShadow=O!==1,this.g.add(He)}}yield,h&&(this.schienen(U,h),yield),this.baeume=rv(P,l,this);for(let O of this.baeume)this.pf.push(tl({x:this.x+O.x,z:this.z+O.z,r:le(O.h*.016,.12,.42),fest:!0}));yield;for(let O of ov(this.baeume,m(v+10,160)))this.g.add(O),(this.wald||=[]).push(O),yield;o&&pe.busch&&(this.busch=lv(D,o,m(v+5,160)),this.g.add(this.busch),yield),this.da=!0,Ue.neu=(Ue.neu||0)+1,pv(this.cx,this.cz,255)}schienen(e,t){let i=[],s=[],r=[],a=[],l=[],o=0,c=null,h=1,f=12;for(let p=0;p<t;p++){let v=e[p*4+3],m=e[p*4]/100,g=e[p*4+1]/100+240,b=e[p*4+2]/100;v&&(h=v,c=null);let E=p+1<t&&!e[p*4+7]?[e[p*4+4]/100,e[p*4+6]/100]:null,S=c||[m,b],y=E||[m,b],_=y[0]-S[0],x=y[1]-S[1],w=Math.hypot(_,x)||1;_/=w,x/=w;let R=h===1?.5:.74,C=h===1?.034:.04,P=h===1?.035:.2,D=i.length/3;for(let z of[-1,1])for(let[N,U,G,H]of[[-C,0,-1,.2],[-C,P,-.3,1],[C,P,.3,1],[C,0,1,.2]])i.push(m-x*(z*R+N),g+U,b+_*(z*R+N)),s.push(-x*G,H,_*G);if(c)for(let z of[0,4])for(let N=0;N<3;N++){let U=D+z+N;r.push(U-8,U-7,U,U,U-7,U+1)}if(c&&(o+=Math.hypot(m-c[0],b-c[1]),h===1&&a.push(c[0],c[2]+5.4,c[1],m,g+5.4,b),h===1&&o-f>34))for(let z of[3.1,-3.1,4.6,-4.6,6.2]){let N=m-x*z,U=b+_*z,G=ed(this.x+N,this.z+U);if(G===2||G===3||G===12||G===10){l.push([N,U,Math.atan2(m-N,b-U),Math.abs(z)]),f=o;break}}c=[m,b,g]}let u=new ht;u.setAttribute("position",new Qe(i,3)),u.setAttribute("normal",new Qe(s,3)),u.setIndex(r),u.boundingSphere=new Bn(new I(0,this.y,0),160);let d=this.gl=new et(u,yv);if(d.receiveShadow=!0,this.g.add(d),a.length){let p=new ht;p.setAttribute("position",new Qe(a,3)),p.boundingSphere=u.boundingSphere,this.dr_=new pa(p,Mv),this.g.add(this.dr_)}if(l.length){let p=new nn(cT,Um,l.length),v=new nn(hT,Um,l.length);l.forEach((m,g)=>{let b=pt(this.x+m[0],this.z+m[1]);qc.setFromAxisAngle(Sv,m[2]),p.setMatrixAt(g,Bm.compose(km.set(m[0],b,m[1]),qc,Om.set(1,1,1))),v.setMatrixAt(g,Bm.compose(km,qc,Om.set(1,1,m[3]))),this.pf.push(tl({x:this.x+m[0],z:this.z+m[1],r:.13,fest:!0}))}),p.castShadow=!0,p.boundingSphere=v.boundingSphere=u.boundingSphere,this.ma=[p,v],this.g.add(p,v)}}sicht(e){let t=pe.name!=="tief",i=(s,r)=>{s&&(s.visible=r)};if(i(this.haus,e<pe.haus),i(this.mauer,e<260),i(this.busch,e<pe.busch),i(this.gl,e<260),i(this.dr_,e<220),this.ma)for(let s of this.ma)s.visible=e<380;if(this.wald)for(let s of this.wald)s.castShadow=t&&e<pe.schattenWeit*.7;this.haus&&(this.haus.castShadow=e<pe.schattenWeit*1.3),this.busch&&(this.busch.castShadow=t&&e<40)}weg(){this.tot=!0,this.job&&(this.job.weg=!0);let e=this.cz*li+this.cx;el[e]===this&&(el[e]=void 0),pv(this.cx,this.cz,0);let t=this;Bf((function*(){if(Ue.gruppe.remove(t.g),t.sg){let i=t.sg.buffer,s=0;for(let r of t.keys){let a=La.get(r);if(a){let l=a.filter(o=>o.buffer!==i);l.length?La.set(r,l):La.delete(r)}++s%60===0&&(yield)}}t.pf.forEach(tT),yield,t.g.traverse(i=>{i.isInstancedMesh?i.dispose():i.geometry&&!i.geometry.userData.fest&&i.geometry.dispose()}),t.luft(!1),t.nah(!1),t.setTex(jf()),t.klein?.dispose(),Yc.b.push(t.bm),Yc.h.push(t.hm)})(),3)}},qm,uT=new Set;async function wv(n,e){Gc.r=n;let t=v=>Yi(`data/${v}.json`,"json"),[i,s,r,a,l,o,c]=await Promise.all([Yi("data/hoehe.bin"),t("kacheln"),t("netz"),t("laeden"),t("moebel"),t("tram"),t("m/info")]);fv=c,t("adressen").then(v=>{Ue.adr=v}),Object.assign(Ue,{netz:r,laeden:a,moebel:l,tram:o,info:fv}),Ue.adr={s:[],o:[],a:[]},Ue.grenze=l.grenze,e(.3,"Gel\xE4nde wird aufgebaut"),await new Promise(v=>setTimeout(v,10));let h=new Uint8Array(i),f=Bs*Xc;cr=new Uint16Array(f);for(let v=0,m=0;v<Xc;v++){let g=0;for(let b=0;b<Bs;b++){let E=v*Bs+b,S=h[E]|h[E+f]<<8,y=S>>1^-(S&1);b?g=g+y&65535:(m=m+y&65535,g=m),cr[E]=g}}Ue.H=cr,Ue.hr=gv,Ue.leer=vn(xn(4,4,(v,m)=>{v.fillStyle="#6d7560",v.fillRect(0,0,m,m)})),Ue.schwarz=vn(xn(2,2,(v,m)=>{v.fillStyle="#000",v.fillRect(0,0,m,m)}),!1),e(.42,"Materialien werden geladen");let[u,d]=pe.nah?await Promise.all([Ko("data/m/boden_c.webp",15,!0),Ko("data/m/boden_n.webp",15,!1)]):[];nl.c.value=u,nl.n.value=d,await X1(),vv=dv(!1),_v=dv(!0),yv=new st({color:10130574,roughness:.32,metalness:.85,side:Gt}),Mv=new zr({color:2764080}),Um=new st({color:6252394,roughness:.55,metalness:.5});let p=await new Promise(v=>Fs("data/m/wasser.jpg",v,{sofort:!0,srgb:!1,wrap:!0}));aT(p),e(.55,"B\xE4ume wachsen"),await tv(n,Ue.gruppe),pe.gras&&uv(Ue.gruppe),qm=s;for(let v of s)uT.add(v[1]*li+v[0]);await fT(),e(.65,"Die Stadt wird geladen")}var za;function pv(n,e,t){za&&(za.image.data[e*li+n]=t,za.needsUpdate=!0)}async function fT(){let[n,e]=await Promise.all([Yi("data/fern.bin"),Yi("data/kulisse.bin")]),t=new Float32Array(n),i=201,s=-7200,r=-10900,a=new Float32Array(i*i*3),l=new Float32Array(i*i*2),o=[];for(let w=0;w<i;w++)for(let R=0;R<i;R++){let C=w*i+R,P=s+R*100,D=r+w*100;a[C*3]=P,a[C*3+1]=P>hr&&P<hr+li*200&&D>ur&&D<ur+Pa*200?Qf(P,D)-.5:t[C],a[C*3+2]=D,l[C*2]=R/200,l[C*2+1]=w/200,R<200&&w<200&&o.push(C,C+i,C+1,C+1,C+i,C+i+1)}za=new Ti(new Uint8Array(li*Pa),li,Pa,rr,On),za.unpackAlignment=1,za.needsUpdate=!0;let c={value:za},h=w=>`ivec2 ki=ivec2(floor((${w}-vec2(${hr}.,${ur}.))/200.)); float gel=(ki.x>=0&&ki.y>=0&&ki.x<${li}&&ki.y<${Pa})?texelFetch(fm,ki,0).r:0.;`,f=new ht;f.setAttribute("position",_i(a,3)),f.setAttribute("uv",_i(l,2)),f.setIndex(o),f.computeVertexNormals();let u=await new Promise(w=>Fs("data/fern.webp",w,{sofort:!0})),d=new st({map:u,roughness:1,envMapIntensity:.75});d.onBeforeCompile=w=>{w.uniforms.fm=c,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWx=position.xz;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D fm; varying vec2 vWx;`).replace("#include <map_fragment>",h("vWx")+` if(gel>.5) discard;
#include <map_fragment>
diffuseColor.rgb*=.82;`)};let p=new et(f,d);p.frustumCulled=!1,Ue.gruppe.add(p);let v=new Float32Array(e),m=v.length/8,g=pe.name==="tief"?Math.min(m,9e3):m,b=new sn(1,1,1).translate(0,.5,0);b.deleteAttribute("uv");let E=new Float32Array(24).fill(1);for(let w=8;w<12;w++)E[w]=0;b.setAttribute("dach",_i(E,1));let S=new st({roughness:.85});S.onBeforeCompile=w=>{w.uniforms.fm=c,w.uniforms.nacht=At.nacht,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D fm; attribute float dach; varying float vD; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=dach; vec3 ip=instanceMatrix[3].xyz; ${h("ip.xz")} if(gel>.5) transformed*=0.; vec3 gr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vB=vec3(abs(normal.x)>.5?position.z*gr.z:position.x*gr.x,position.y*gr.y,ip.x);`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float nacht; varying float vD; varying vec3 vB;`).replace("#include <color_fragment>",`#include <color_fragment>
 vec2 fe=fract(vB.xy/vec2(2.8,3.)); float fw=step(.28,fe.x)*step(fe.x,.72)*step(.3,fe.y)*step(fe.y,.78); float fa=1.-smoothstep(.15,.6,fwidth(vB.x/2.8)); fw=mix(.22,fw,fa); diffuseColor.rgb=mix(mix(vec3(.17,.1,.075),vec3(.14,.14,.145),step(.5,fract(vB.z*.37))),mix(diffuseColor.rgb,vec3(.05,.06,.07),fw*.75),vD); float an=step(.55,fract(sin(dot(floor(vB.xy/vec2(2.8,3.)),vec2(12.98,78.2))+vB.z)*4375.5)); lichtK=vD*fw*mix(.4,an,fa)*nacht;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.68,.36)*lichtK*.55;").replace("void main() {",`float lichtK=0.;
void main() {`)};let y=new nn(b,S,g),_=new Pe,x=0;for(let w=0;w<m&&x<g;w++){let R=v.subarray(w*8,w*8+8);if(pe.name==="tief"&&R[7]<.5&&w%3)continue;qc.setFromAxisAngle(Sv,R[4]),y.setMatrixAt(x,Bm.compose(km.set(R[0],R[5]-1,R[1]),qc,Om.set(R[2],Math.max(3,R[6]-R[5]+1),R[3])));let C=.3+w*37%100/420;y.setColorAt(x++,_.setRGB(C,C*.95,C*.86))}y.count=x,y.frustumCulled=!1,Ue.gruppe.add(y)}var mv=-1;function id(n,e,t,i){At.fokus.value.set(n,0,e);let s=[],r=i?99:1;for(let[l,o]of qm){let c=Math.max(0,Math.abs(n-hr-l*200-100)-100),h=Math.max(0,Math.abs(e-ur-o*200-100)-100),f=o*li+l,u=el[f];if(!u&&(c>pe.sicht||h>pe.sicht))continue;let d=Math.sqrt(c*c+h*h);if(!u){d<pe.sicht&&s.push([d,l,o,f]);continue}if(d>pe.sicht+240){u.weg(),Ue.kacheln.delete(f);continue}u.d=d;let p=d<130?1:d<420?2:4;p!==u.lod&&r>0&&(!u.lod||p<u.lod||d>(u.lod===1?170:480))&&(u.setLod(p),r--),u.da&&u.sicht(d),u.luft(d<pe.luft||u.luftT&&d<pe.luft+60),pe.nah&&u.nah(d<pe.nah||u.detT&&d<pe.nah+40)}if(s.length){s.sort((c,h)=>c[0]-h[0]);let l=0;for(let c of Ue.kacheln.values())c.da||l++;let o=i?30:Math.max(0,5-l);for(let[c,h,f,u]of s){if(o--<=0)break;let d=new Hm(h,f);if(d.d=c,Ue.kacheln.set(u,d),d.setLod(c<130?1:c<420?2:4),!i)break}}pe.nahbaum&&cv(n,e,Ue.kacheln);let a=Math.floor((e-ur)/200)*li+Math.floor((n-hr)/200)+(Ue.neu||0)*1e5;pe.gras&&a!==mv&&(mv=a,hv(n,e,cr,Br))}function Ev(n,e,t){for(let[i,s]of qm)if(Math.hypot(Math.max(0,Math.abs(n-hr-i*200-100)-100),Math.max(0,Math.abs(e-ur-s*200-100)-100))<t&&!el[s*li+i]?.da)return!1;return!0}function Tv(n,e){for(let[t,i]of Object.entries(Ue.grenze)){let s=0;for(let r=0,a=i.length-1;r<i.length;a=r++)i[r][1]>e!=i[a][1]>e&&n<(i[a][0]-i[r][0])*(e-i[r][1])/(i[a][1]-i[r][1])+i[r][0]&&(s=!s);if(s)return t}return null}var sd=new Xe,kr=new Bt,SC=new Mn,Iv=new I,Pv=new I(1,1,1),Av=new I,zv=new I(0,1,0);var kt=(n,e,t,i=0,s=0,r=0)=>new sn(n,e,t).translate(i,s,r),ps=(n,e,t=0,i=0,s=0,r=n,a=10)=>new ln(r,n,e,a).translate(t,i,s),dT=(n,e)=>{let t=new Pe(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new vt(s,3)),n.index?n.toNonIndexed():n},Ii=n=>oi(n.map(([e,t])=>dT(e,t))),il={},Xm=new Map,rd=100,Ym,ms,Or,$m=1e9,Rv=1e9,Cv=-1,Kc=[],pT=n=>n==="laterne"?pe.name==="tief"?110:230:n==="spiel"||n==="ampel"||n==="bus"?140:90;function Lv(){let n=Ue.moebel;Ym=new st({vertexColors:!0,roughness:.6,metalness:.25});let e={laterne:Ii([[ps(.07,6.4,0,3.2,0,.045),"#7c8184"],[kt(.09,.06,1.3,0,6.35,.6),"#7c8184"],[kt(.22,.1,.62,0,6.33,1.25),"#4a4d50"]]),bank:Ii([[kt(1.7,.05,.42,0,.45,0),"#8a5f3a"],[kt(1.7,.34,.05,0,.72,-.2),"#8a5f3a"],[kt(.06,.45,.4,-.65,.22,0),"#444"],[kt(.06,.45,.4,.65,.22,0),"#444"]]),abfall:Ii([[ps(.21,.85,0,.45,0),"#3d5146"],[ps(.23,.05,0,.9,0),"#222"]]),poller:Ii([[ps(.08,.9,0,.45,0),"#b33"],[ps(.082,.15,0,.7,0),"#eee"]]),post:Ii([[kt(.5,.75,.4,0,1.1,0),"#f5c400"],[ps(.05,.8,0,.4,0),"#555"]]),brunnen:Ii([[kt(2.4,.62,1.1,0,.31,0),"#a39d92"],[kt(2.1,.02,.82,0,.6,0),"#4c7f8c"],[ps(.16,1.7,-.95,.85,0,.12),"#948e83"],[kt(.5,.05,.05,-.65,1.25,0),"#444"]]),tisch:Ii([[kt(1.7,.06,.75,0,.74,0),"#8a5f3a"],[kt(1.7,.05,.28,0,.45,.68),"#8a5f3a"],[kt(1.7,.05,.28,0,.45,-.68),"#8a5f3a"],[kt(.08,.72,1.2,.55,.36,0),"#6b4a2d"],[kt(.08,.72,1.2,-.55,.36,0),"#6b4a2d"]]),recycling:Ii([[kt(1.4,1.6,1.2,0,.8,0),"#3b6b4c"],[kt(1.4,1.6,1.2,1.6,.8,0),"#4b5e73"],[kt(.5,.3,.02,0,1.2,.61),"#111"],[kt(.5,.3,.02,1.6,1.2,.61),"#111"]]),spiel:Ii([[kt(.12,2.4,.12,-1.6,1.2,0),"#c33"],[kt(.12,2.4,.12,1.6,1.2,0),"#c33"],[kt(3.4,.12,.12,0,2.4,0),"#c33"],[kt(.45,.05,.2,-.6,.5,0),"#222"],[kt(.45,.05,.2,.6,.5,0),"#222"],[kt(1.2,.1,1.2,4,1.4,0),"#e2b23c"],[kt(.6,.06,2.4,4,.75,1.7).rotateX(0),"#3b7bbf"]]),laden:Ii([[kt(.5,1.7,.35,0,.85,0),"#e9ecec"],[kt(.36,.3,.02,0,1.35,.18),"#1a6"],[kt(.08,.5,.1,.28,.9,0),"#111"]]),ampel:Ii([[ps(.06,3.4,0,1.7,0),"#555"],[kt(.28,.85,.24,0,3,.1),"#161616"],[kt(.16,.16,.02,0,2.75,.23),"#28d06a"],[kt(.16,.16,.02,0,3.25,.23),"#511"]]),bus:Ii([[ps(.04,2.7,0,1.35,0),"#888"],[kt(.6,.5,.05,0,2.5,0),"#18824a"],[kt(.45,.6,.04,0,1.45,0),"#f3f3f0"]]),uhr:Ii([[ps(.07,3.2,0,1.6,0),"#444"],[ps(.4,.16,0,3.4,0).translate(0,-3.4,0).rotateX(1.57).translate(0,3.4,0),"#eee"]])};for(let[s,r]of Object.entries(e)){let a=n[s]||[];if(!a.length)continue;let l=Math.min(a.length,s==="laterne"?900:260),o=new nn(r,Ym,l);o.count=0,o.castShadow=pe.name!=="tief",o.receiveShadow=!0,o.frustumCulled=!1,Ue.gruppe.add(o),il[s]={m:o,n:l,g:r},a.forEach(c=>{let h={x:c[0],z:c[1],a:c,art:s,r:s==="laterne"||s==="poller"||s==="bus"||s==="ampel"?.1:s==="brunnen"||s==="recycling"?.95:.34,fest:s==="brunnen"||s==="recycling",hoch:0};s!=="spiel"&&tl(h);let f=Math.floor(c[0]/rd)+":"+Math.floor(c[1]/rd),u=Xm.get(f);u||Xm.set(f,u=[]),u.push(h)})}let t=new dn(17,17).rotateX(-Math.PI/2),i=vn(xn(128,128,s=>{let r=s.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,"rgba(255,214,150,.9)"),r.addColorStop(.35,"rgba(255,196,120,.38)"),r.addColorStop(1,"rgba(255,180,90,0)"),s.fillStyle=r,s.fillRect(0,0,128,128)}));ms=new nn(t,new kn({map:i,transparent:!0,depthWrite:!1,blending:ir,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),900),Or=new nn(new sn(.18,.03,.5),new kn({color:2236962}),900),ms.frustumCulled=Or.frustumCulled=!1,ms.renderOrder=2,ms.count=Or.count=0,Ue.gruppe.add(ms,Or)}var Dv=n=>((n.y===void 0||!n.da)&&(n.y=pt(n.x,n.z),n.da=!!Br(n.x,n.z)?.da),kr.setFromAxisAngle(zv,n.a[2]),sd.compose(Iv.set(n.x,n.y,n.z),kr,Pv.set(1,1,1))),ad=[];function Zm(n,e){if(Math.abs(e.x-$m)+Math.abs(e.z-Rv)>18||Ue.neu!==Cv){$m=e.x,Rv=e.z,Cv=Ue.neu;let i={};for(let o in il)i[o]=0;let s=0;ad.length=0;let r=3,a=Math.floor(e.x/rd),l=Math.floor(e.z/rd);for(let o=-r;o<=r;o++)for(let c=-r;c<=r;c++){let h=Xm.get(a+o+":"+(l+c));if(h)for(let f of h){if(f.weg)continue;let u=Math.hypot(f.x-e.x,f.z-e.z);if(u>pT(f.art))continue;let d=il[f.art];if(!(i[f.art]>=d.n)&&(d.m.setMatrixAt(i[f.art]++,Dv(f)),f.art==="laterne")){let p=f.x+Math.sin(f.a[2])*1.25,v=f.z+Math.cos(f.a[2])*1.25;u<75&&ad.push(f),sd.setPosition(p,f.y+6.27,v),Or.setMatrixAt(s,sd),$c(p,v,Av,f.y+1),kr.setFromUnitVectors(zv,Av),ms.setMatrixAt(s++,sd.compose(Iv.set(p,pt(p,v,f.y+1)+.07,v),kr,Pv))}}}for(let o in il){let c=il[o].m;c.count=i[o],c.visible=i[o]>0,c.instanceMatrix.needsUpdate=!0}ms.count=Or.count=s,ms.instanceMatrix.needsUpdate=Or.instanceMatrix.needsUpdate=!0}for(let i=Kc.length-1;i>=0;i--){let s=Kc[i];s.t<1?(s.t=Math.min(1,s.t+n*1.6),kr.setFromAxisAngle(s.ax,s.t*s.t*1.5).multiply(s.q0),s.m.quaternion.copy(kr)):((s.w=(s.w||0)+n)>60||Kc.length>25)&&(Ue.gruppe.remove(s.m),Kc.splice(i,1))}let t=At.nacht.value;ms.material.opacity=t*.55,ms.visible=t>.02&&ms.count>0,Or.material.color.setRGB(.15+t*4,.15+t*3.2,.15+t*2.1)}function Nv(n,e,t){if(n.fest||!n.art)return;n.weg=!0,$m=1e9;let i=new et(il[n.art].g,Ym);Dv(n),i.position.set(n.x,n.y+.04,n.z),i.quaternion.copy(kr),i.castShadow=!0,Ue.gruppe.add(i),Kc.push({m:i,t:0,q0:kr.clone(),ax:new I(t,0,-e).normalize()})}var mT={lack:["#ffffff",1,.28,.35,0],glas:["#0b0e11",0,.04,.1,0],schwarz:["#101113",0,.55,.1,0],grau:["#3a3d40",0,.5,.3,0],chrom:["#c9ccd0",0,.18,1,0],schein:["#e8eef2",0,.1,.2,1],rueck:["#8d0f12",0,.15,.1,2],dunkel:["#050505",0,.9,0,0],schild:["#f4f4f2",0,.5,0,5],weiss:["#f2f4f5",0,.3,.1,0],orange:["#f26a1b",0,.35,.1,0],blauL:["#1c4fff",0,.1,.1,3],blauR:["#1c4fff",0,.1,.1,4],gelb:["#f7c600",0,.35,.1,0],gruen:["#0f8a4a",0,.3,.15,0],anzeige:["#ffb02e",0,.4,0,6],polster:["#27434f",0,.9,0,0],boden:["#5b5e60",0,.8,0,0],innen:["#d9dbd8",0,.6,0,0],stange:["#e0b400",0,.3,.5,0],klar:["#9fb4b8",0,.05,0,0]};function Pi(n,e){n=n.index?n.toNonIndexed():n;let[t,i,s,r,a]=mT[e],l=n.attributes.position.count,o=new Pe(t),c=new Float32Array(l*3),h=new Float32Array(l*4);for(let f=0;f<l;f++)c.set([o.r,o.g,o.b],f*3),h.set([i,s,r,a],f*4);return n.setAttribute("color",new vt(c,3)),n.setAttribute("aMat",new vt(h,4)),n.deleteAttribute("uv"),n.attributes.normal||n.computeVertexNormals(),n}var ve=(n,e,t,i,s,r,a,l=0,o=0)=>{let c=new sn(n,e,t);return o&&c.rotateX(o),l&&c.rotateY(l),Pi(c.translate(i,s,r),a)},od=n=>e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return Ve(n[t-1][1],n[t][1],i)}return n[n.length-1][1]};function gT(n){let e=od(n.top),t=od(n.rw),i=od(n.belt),s=od(n.plan),r=n.unten,a=n.L/2,l={lack:[],glas:[],schwarz:[],grau:[],dunkel:[]},o=new Set,c=y=>o.add(+le(y,-a,a).toFixed(3));for(let y=-a;y<a;y+=.2)c(y);for(let y of[n.top,n.rw,n.belt,n.plan])for(let _ of y)c(_[0]);for(let y of n.achsen)for(let _=-10;_<=10;_++)c(y+n.ra*Math.sin(_/10*Math.PI/2));for(let y of n.saeulen||[])c(y[0]-y[1]/2),c(y[0]+y[1]/2);c(n.fenster[0]),c(n.fenster[1]),c(a);let h=[...o].sort((y,_)=>y-_).filter((y,_,x)=>!_||y-x[_-1]>.006),f=y=>{let _=r+(n.keil?.1*Math.max(0,Math.abs(y)-a+.5):0);for(let G of n.achsen){let H=Math.abs(y-G);H<n.ra&&(_=Math.max(_,n.r+Math.sqrt(n.ra*n.ra-H*H)))}let x=s(y),w=i(y),R=Math.max(e(y),w+.012),C=Math.min(t(y),x-.02),P=Ve(r,w,.5),D=Math.max(_,Ve(r,w,.24)),z=Math.max(_,P),N=Math.max(_,Ve(r,w,.84)),U=le((R-w)/.25,0,1);return[[x-.035,_],[x-.006,D],[x,z],[x-.008,N],[x-.035,Math.max(_,w)],[Ve(x-.1,C,U),Ve(w+(R-w)*.55,R-.055,U)],[Ve(x-.2,C-.085,U),R-.012*U],[C*.45,R+n.woelb*.75],[0,R+n.woelb]]},u=(y,_,x,w,R)=>{let C=l[y];for(let P of[_,x,w,_,w,R])C.push(...P)},d=(y,_,x,w)=>[y[_][0]*w,y[_][1],x],p=y=>(n.saeulen||[]).some(_=>Math.abs(y-_[0])<_[1]/2-.001);for(let y=0;y<h.length-1;y++){let _=f(h[y]),x=f(h[y+1]),w=(h[y]+h[y+1])/2,R=e(w)-i(w)>.13;for(let C=0;C<8;C++){let P="lack";C===0&&n.planke&&(P="grau"),C===4&&R&&(P=w>n.fenster[0]&&w<n.fenster[1]?p(w)?n.saeule||"schwarz":"glas":n.csaeule||"lack"),C>=5&&R&&(w>n.front[0]&&w<n.front[1]||w>n.heck[0]&&w<n.heck[1]?P="glas":n.dach&&C>=6&&(P=n.dach));for(let D of[1,-1]){let z=[d(_,C,h[y],D),d(x,C,h[y+1],D),d(x,C+1,h[y+1],D),d(_,C+1,h[y],D)];Math.abs(z[0][1]-z[3][1])+Math.abs(z[0][0]-z[3][0])+Math.abs(z[1][1]-z[2][1])+Math.abs(z[1][0]-z[2][0])<1e-4||(D>0?u(P,z[1],z[0],z[3],z[2]):u(P,...z))}}u("dunkel",[-_[0][0],_[0][1],h[y]],[_[0][0],_[0][1],h[y]],[x[0][0],x[0][1],h[y+1]],[-x[0][0],x[0][1],h[y+1]])}for(let y of[0,1]){let _=y?a:-a,x=f(_);for(let w=0;w<8;w++){let R=w===0?n.planke?"grau":"schwarz":"lack";!y&&w===4&&n.heckGlas&&(R="glas"),y&&w===4&&n.frontGlas&&(R="glas");let C=[[-x[w][0],x[w][1],_],[x[w][0],x[w][1],_],[x[w+1][0],x[w+1][1],_],[-x[w+1][0],x[w+1][1],_]];y?u(R,...C):u(R,C[1],C[0],C[3],C[2])}}let v=[];for(let[y,_]of Object.entries(l))if(_.length){let x=new ht;x.setAttribute("position",new Qe(_,3)),v.push([x,y])}let m=oi(v.map(y=>y[0])),g=Z1(m,.5),b=0,E=[];for(let[y,_]of v){let x=y.attributes.position.count,w=new ht;w.setAttribute("position",new vt(g.attributes.position.array.slice(b*3,(b+x)*3),3)),w.setAttribute("normal",new vt(g.attributes.normal.array.slice(b*3,(b+x)*3),3)),b+=x,E.push(Pi(w,_))}for(let y of n.achsen)for(let _ of[1,-1]){let x=new uc(n.ra-.01,n.ra+(n.planke?.075:.025),22,1,0,Math.PI);x.rotateY(_>0?Math.PI/2:-Math.PI/2),x.translate(_*(s(y)+.004),n.r,y);let w=s(y);E.push(Pi(x,n.planke||"lack"));let R=new ln(n.ra,n.ra,.34,16,1,!0,0,Math.PI).rotateZ(Math.PI/2);E.push(Pi(new ln(n.ra*.98,n.ra*.98,.05,16).rotateZ(Math.PI/2).translate(_*(w-.36),n.r,y),"dunkel")),R.dispose()}let S=(y,_=1,x=4)=>{let w=f(y),R=[];for(let P of[1,-1])for(let D=_;D<x;D++){let z=w[D],N=w[D+1],U=.004,G=.005,H=[[(z[0]+U)*P,z[1],y-G],[(z[0]+U)*P,z[1],y+G],[(N[0]+U)*P,N[1],y+G],[(N[0]+U)*P,N[1],y-G]];for(let K of P>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])R.push(...H[K])}let C=new ht;C.setAttribute("position",new Qe(R,3)),C.computeVertexNormals(),E.push(Pi(C,"dunkel"))};(n.fugen||[]).forEach(y=>S(y));for(let y of n.griffe||[])for(let _ of[1,-1])E.push(ve(.014,.028,.2,_*(s(y)+.001),Ve(r,i(y),.83),y,n.griff||"lack"));for(let y of[1,-1]){let _=n.spiegel;E.push(ve(.2,.13,.11,y*(s(_)+.08),i(_)+.1,_,"lack")),E.push(ve(.17,.1,.01,y*(s(_)+.08),i(_)+.1,_-.06,"chrom"))}for(let y of[1,-1])E.push(ve(.5,.11,.012,0,y>0?n.schildV:n.schildH,y*(a+.008),"schild"));return{aus:E,pl:s,belt:i,top:e,ring:f}}var xT={ev9:{L:5.01,r:.39,ra:.445,achsen:[-1.52,1.58],unten:.27,woelb:.025,planke:"schwarz",keil:1,plan:[[-2.505,.8],[-2.46,.9],[-2.3,.965],[-1.9,.985],[1.9,.985],[2.3,.965],[2.44,.9],[2.505,.79]],belt:[[-2.505,1.02],[-1.9,1.13],[-.4,1.1],[.9,1.09],[1.35,1.1],[2.3,1.03],[2.44,.97],[2.505,.9]],top:[[-2.505,1.2],[-2.47,1.36],[-2.36,1.68],[-2.2,1.715],[-1.2,1.76],[-.1,1.76],[.32,1.715],[1.24,1.205],[1.9,1.18],[2.3,1.12],[2.43,1.05],[2.505,.94]],rw:[[-2.505,.74],[-2.3,.75],[-1,.77],[.2,.755],[.34,.74],[1.24,.85],[2.3,.84],[2.505,.74]],fenster:[-2.3,.98],saeulen:[[-1.74,.1],[-.55,.13],[.5,.07]],front:[.32,1.24],heck:[-2.48,-2.35],dach:null,fugen:[-1.02,-.5,.62],griffe:[-.78,.28],spiegel:.86,schildV:.5,schildH:.72},hatch:{L:4.05,r:.315,ra:.36,achsen:[-1.22,1.32],unten:.21,woelb:.03,keil:1,plan:[[-2.025,.68],[-1.9,.82],[-1.4,.87],[1.3,.87],[1.8,.8],[2.025,.6]],belt:[[-2.025,.82],[-1.4,.95],[.6,.9],[1,.86],[1.8,.74],[2.025,.62]],top:[[-2.025,.92],[-1.86,1.12],[-1.55,1.38],[-.8,1.45],[.05,1.44],[.95,.97],[1.5,.87],[1.9,.75],[2.025,.64]],rw:[[-2.025,.55],[-1.5,.6],[0,.6],[.95,.72],[2.025,.55]],fenster:[-1.45,.72],saeulen:[[-.95,.12],[-.12,.09]],saeule:"schwarz",front:[.05,.95],heck:[-1.98,-1.55],fugen:[-.95,-.1,.78],griffe:[-.75,.12],spiegel:.62,schildV:.42,schildH:.62},kombi:{L:4.72,r:.33,ra:.375,achsen:[-1.4,1.42],unten:.2,woelb:.03,keil:1,plan:[[-2.36,.7],[-2.2,.86],[-1.6,.91],[1.5,.91],[2.1,.83],[2.36,.6]],belt:[[-2.36,.86],[-1.6,.96],[.7,.9],[1.2,.86],[2.1,.73],[2.36,.6]],top:[[-2.36,.95],[-2.22,1.15],[-1.95,1.4],[-.8,1.475],[.15,1.45],[1.15,.97],[1.8,.87],[2.2,.74],[2.36,.62]],rw:[[-2.36,.58],[-1.8,.62],[0,.63],[1.15,.76],[2.36,.55]],fenster:[-2,.9],saeulen:[[-1.35,.1],[-.25,.09]],front:[.15,1.15],heck:[-2.32,-1.95],fugen:[-1.2,-.22,.88],griffe:[-.95,0],spiegel:.76,schildV:.42,schildH:.75},a4:{L:4.76,r:.34,ra:.385,achsen:[-1.37,1.45],unten:.19,woelb:.028,keil:1,plan:[[-2.38,.72],[-2.24,.86],[-1.7,.92],[1.5,.92],[2.12,.85],[2.38,.63]],belt:[[-2.38,.9],[-1.8,.985],[-.6,.955],[.7,.915],[1.2,.885],[2.1,.77],[2.38,.64]],top:[[-2.38,.97],[-2.3,1.05],[-1.78,1.095],[-1.02,1.385],[-.45,1.43],[.15,1.415],[1.18,.985],[1.8,.9],[2.22,.78],[2.38,.66]],rw:[[-2.38,.62],[-1.85,.72],[-1.02,.585],[.15,.61],[1.18,.77],[2.38,.57]],fenster:[-1.55,.92],saeulen:[[-.27,.09],[-1.16,.07]],front:[.15,1.18],heck:[-1.76,-1.03],fugen:[-1.13,-.22,.9],griffe:[-.86,.05],griff:"chrom",spiegel:.78,schildV:.37,schildH:.72},suv:{L:4.5,r:.36,ra:.41,achsen:[-1.32,1.36],unten:.26,woelb:.03,planke:"schwarz",keil:1,plan:[[-2.25,.72],[-2.1,.88],[-1.5,.925],[1.5,.925],[2.05,.86],[2.25,.66]],belt:[[-2.25,.95],[-1.5,1.06],[.6,1],[1.1,.97],[2,.87],[2.25,.72]],top:[[-2.25,1.05],[-2.12,1.28],[-1.85,1.6],[-.8,1.67],[.1,1.65],[1,1.1],[1.7,1.01],[2.12,.9],[2.25,.75]],rw:[[-2.25,.6],[-1.7,.64],[0,.65],[1,.78],[2.25,.58]],fenster:[-1.85,.8],saeulen:[[-1.2,.12],[-.2,.09]],front:[.1,1],heck:[-2.21,-1.85],fugen:[-1.08,-.16,.82],griffe:[-.85,.06],spiegel:.68,schildV:.5,schildH:.8},van:{L:5.3,r:.345,ra:.39,achsen:[-1.6,1.72],unten:.24,woelb:.03,plan:[[-2.65,.92],[-2.58,.95],[2.1,.95],[2.5,.86],[2.65,.66]],belt:[[-2.65,1.12],[1.4,1.08],[2.2,.95],[2.65,.72]],top:[[-2.65,1.93],[-2.55,1.97],[.9,1.97],[1.25,1.88],[2.05,1.12],[2.45,.98],[2.65,.75]],rw:[[-2.65,.83],[1.2,.82],[2.05,.82],[2.65,.6]],fenster:[.72,1.72],saeulen:[],front:[1.25,2.05],heck:[9,9],heckGlas:1,fugen:[-1,.55,1.62],griffe:[.75,-.8],spiegel:1.5,schildV:.45,schildH:.6}};function vT(n,e,t){let i=e.aus,s=t.L/2;if(n==="ev9"){for(let l of[1,-1]){i.push(ve(.075,.34,.06,l*.8,.78,2.462,"schwarz",l*.45));for(let o=0;o<4;o++)i.push(ve(.05,.055,.02,l*.803,.67+o*.075,2.494,"schein",l*.45));i.push(ve(.018,.42,.02,l*.725,.8,2.503,"schein",l*.25)),i.push(ve(.22,.016,.02,l*.61,.9,2.51,"schein",l*.06));for(let o=0;o<5;o++)i.push(ve(.02,.02,.008,l*(.12+o*.1),.835+o%2*.03,2.512,"schein"));i.push(ve(.045,.62,.05,l*.865,1.02,-2.472,"rueck",-l*.4)),i.push(ve(.16,.03,.03,l*.77,.78,-2.5,"rueck",-l*.12)),i.push(ve(.03,.03,2.1,l*.7,1.77,-.95,"schwarz"));for(let o of[.08,-.95,-1.95])i.push(ve(.028,.05,.12,l*.7,1.745,o,"schwarz"));i.push(ve(.012,.02,3.3,l*.986,.64,-.1,"lack")),i.push(ve(.012,.03,3.1,l*.952,1.115,-.75,"chrom"))}i.push(ve(1.3,.2,.03,0,.42,2.5,"schwarz")),i.push(ve(1.05,.035,.02,0,.335,2.518,"chrom")),i.push(ve(1.4,.16,.03,0,.42,-2.5,"schwarz")),i.push(ve(1.36,.035,.2,0,1.715,-2.38,"schwarz")),i.push(ve(.7,.018,.02,0,1.7,-2.485,"rueck"));for(let l of[1,-1])i.push(ve(.05,.07,2.05,l*.975,.335,.03,"schwarz"));return}if(n==="a4"){let a=(o,c,h)=>{for(let f=0;f<4;f++)i.push(Pi(new Bo(h,h*.13,8,24).translate((f-1.5)*h*1.42,c,o),"chrom"))},l=s+.004;i.push(ve(.78,.3,.03,0,.515,l-.006,"schwarz"));for(let o of[1,-1])i.push(ve(.022,.31,.036,o*.395,.515,l,"chrom"));for(let o of[.36,.67])i.push(ve(.81,.02,.036,0,o,l,"chrom"));for(let o=0;o<6;o++)i.push(ve(.75,.008,.036,0,.4+o*.046,l,"grau"));a(l+.022,.6,.043),i.push(ve(1.3,.09,.03,0,.25,s-.02,"schwarz"));for(let o of[1,-1]){i.push(ve(.34,.1,.16,o*.6,.645,s-.115,"schwarz",o*.42)),i.push(ve(.33,.022,.02,o*.6,.68,s-.032,"schein",o*.42));for(let c=0;c<3;c++)i.push(ve(.045,.045,.02,o*(.5+c*.085),.635,s-.02-c*.034,"schein",o*.42));i.push(ve(.2,.11,.05,o*.62,.33,s-.06,"schwarz",o*.4)),i.push(ve(.36,.115,.07,o*.6,.87,-s+.035,"rueck",-o*.2)),i.push(ve(.16,.055,.03,o*.52,.27,-s-.004,"chrom")),i.push(ve(.012,.016,2.45,o*.845,.965,-.3,"chrom"))}i.push(ve(1,.02,.02,0,.905,-s-.012,"rueck")),i.push(ve(1.2,.15,.03,0,.29,-s+.006,"schwarz")),a(-s-.02,.85,.038);return}let r=e.belt(s-.25)-.06;for(let a of[1,-1]){let l=e.pl(s-.12);i.push(ve(.3,.12,.2,a*(l-.17),r,s-.13,"schein",a*.5)),i.push(ve(.22,.16,.16,a*(e.pl(-s+.1)-.1),e.belt(-s)-.04,-s+.075,"rueck",-a*.3))}i.push(ve(.9,.14,.03,0,r-.16,s-0,"schwarz")),i.push(ve(1.1,.1,.03,0,.3,s-.01,"schwarz")),i.push(ve(.13,.1,.02,0,r+0,s+.003,"chrom")),i.push(ve(1.1,.14,.03,0,.33,-s+.005,"schwarz")),n==="van"&&i.push(ve(.02,1.3,.02,0,1.2,-s-.005,"dunkel"))}var fr={};function Fv(n,e){let t=[];for(let[r,a]of[[-.5,.72],[-.5,.93],[-.38,1],[.38,1],[.5,.93],[.5,.72]])t.push(new se(a*n,r*.245));let s=[Pi(new xa(t,28).rotateZ(Math.PI/2),"schwarz")];s[0].attributes.aMat.array.forEach((r,a,l)=>{a%4===1&&(l[a]=.95)}),s.push(Pi(new ln(n*.72,n*.72,.02,24).rotateZ(Math.PI/2).translate(-.02,0,0),"dunkel"));for(let r of[1,-1]){s.push(Pi(new Bo(n*.7,.012,6,28).rotateY(Math.PI/2).translate(r*.115,0,0),"chrom"));let a=e?4:5;for(let l=0;l<a;l++)if(e){let o=new Fo;o.moveTo(-.05*n,.1*n),o.lineTo(-.34*n,.68*n),o.lineTo(.34*n,.68*n),o.lineTo(.05*n,.1*n);let c=new hc(o,{depth:.02,bevelEnabled:!1}).rotateY(Math.PI/2*r).rotateX(l*Math.PI*2/a);s.push(Pi(c.translate(r*.095,0,0),l%2?"grau":"chrom"))}else for(let o of[-.16,.16])s.push(Pi(new sn(.02,n*.66,n*.11).translate(0,n*.36,0).rotateX(l*Math.PI*2/a+o).translate(r*.1,0,0),"chrom"));s.push(Pi(new ln(n*.16,n*.16,.03,12).rotateZ(Math.PI/2).translate(r*.1,0,0),"grau"))}return oi(s)}function _T(){let n=[];n.push(ve(2.5,.5,12,0,.62,0,"gruen"),ve(2.5,1.25,12-.02,0,1.55,0,"glas"),ve(2.52,.55,12,0,2.42,0,"gruen"),ve(2.3,.25,11,0,2.8,0,"weiss"),ve(2.4,.3,12-.3,0,.4,0,"dunkel"));for(let t of[1,-1]){for(let i=0;i<8;i++)n.push(ve(.02,1.25,.1,t*1.25,1.55,-5.3+i*1.5,"schwarz"));n.push(ve(.3,.16,.04,t*.95,.75,6.01,"schein"),ve(.16,.4,.04,t*1.05,1,-6.01,"rueck"),ve(.2,.4,.12,t*1.42,2,5.9,"schwarz"));for(let i of[-3.2,3.6])n.push(Pi(new ln(.56,.56,.02,20).rotateZ(1.5708).translate(t*1.252,.56,i),"dunkel"))}for(let t of[4.7,.2,-4.6])n.push(ve(.02,2,1.2,-1.262,1.4,t,"glas"),ve(.02,2,.04,-1.27,1.4,t,"schwarz"));return n.push(ve(1.7,.32,.03,0,2.45,6.01,"anzeige"),ve(.5,.11,.02,0,.5,6.02,"schild")),oi(n)}var ld=()=>{let n=new(pe.name==="tief"?st:fc)({vertexColors:!0,roughness:.4,metalness:.2,envMapIntensity:1.15});return n.isMeshPhysicalMaterial&&(n.clearcoat=1,n.clearcoatRoughness=.04),n.onBeforeCompile=e=>{e.uniforms.uz=At.zeit,e.uniforms.nacht=At.nacht,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; attribute vec4 aLicht; varying vec4 vM; varying vec4 vLi; varying vec3 vLo;`).replace("#include <color_vertex>",`#include <color_vertex>
      vM=aMat; vLi=aLicht; vLo=position; vColor.rgb=color.rgb;
      #ifdef USE_INSTANCING_COLOR
      vColor.rgb=mix(vColor.rgb,instanceColor.xyz,aMat.x);
      #endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vM; varying vec4 vLi; varying vec3 vLo; uniform float uz,nacht;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=1.-.86*vLi.w;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vM.y,.95,vLi.w);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z*(1.-vLi.w);").replace("#include <emissivemap_fragment>","float le=floor(vM.w+.5); if(le==1.) totalEmissiveRadiance+=vec3(1.,.97,.9)*vLi.x*3.2; else if(le==2.) totalEmissiveRadiance+=vec3(1.,.03,.02)*(vLi.x*.7+vLi.y*2.6); else if(le==3.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(.5,fract(uz*2.6)); else if(le==4.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(fract(uz*2.6),.5); else if(le==6.) totalEmissiveRadiance+=vec3(1.,.55,.1)*1.4*step(.45,fract(vLo.x*9.))*step(.3,fract(vLo.y*14.)); else if(le==5.){ if(abs(vLo.x)>.18) {} diffuseColor.rgb*=.75+.25*step(.25,fract(vLo.x*14.)); }"),n.isMeshPhysicalMaterial&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat*=vM.x*(1.-vLi.w);`))},n.customProgramCacheKey=()=>"auto"+n.type,n},Jc=(n,e)=>{let t=new Ai(new Float32Array(e*4),4);return t.setUsage(Bc),n.setAttribute("aLicht",t),t};function Uv(){for(let[t,i]of Object.entries(xT)){let s=gT(i);vT(t,s,i),fr[t]={t,L:i.L,B:Math.max(...i.plan.map(r=>r[1]))*2,H:Math.max(...i.top.map(r=>r[1])),r:i.r,achsen:i.achsen,spur:Math.max(...i.plan.map(r=>r[1]))-.135,geo:oi(s.aus),rad:t==="ev9"?"ev":"std",kraft:{ev9:9.5,hatch:5,kombi:6.2,a4:8.6,suv:5.8,van:4.2}[t],vmax:{ev9:56,hatch:46,kombi:55,a4:60,suv:50,van:42}[t]}}let n=fr.kombi,e=[n.geo.clone()];e[0].attributes.aMat.array.forEach((t,i,s)=>{});for(let t of[1,-1])e.push(ve(.012,.17,3.1,t*.918,.72,0,"orange"),ve(.42,.09,.2,t*.3,1.545,-.35,t>0?"blauL":"blauR"));e.push(ve(1.1,.04,.26,0,1.49,-.35,"schwarz")),fr.polizei={...n,t:"polizei",geo:oi(e),kraft:8.5,vmax:58},fr.taxi={...n,t:"taxi",geo:oi([n.geo.clone(),ve(.5,.14,.18,0,1.55,-.3,"gelb")])},fr.bus={t:"bus",L:12,B:2.5,H:2.95,r:.5,achsen:[-3.2,3.6],spur:1.08,geo:_T(),rad:"std",kraft:2.6,vmax:24}}var Bv=()=>({std:Fv(.33),ev:Fv(.39,1)});function kv(n){return vn(xn(512,112,(e,t,i)=>{e.fillStyle="#fff",e.fillRect(0,0,t,i),e.strokeStyle="#111",e.lineWidth=6,e.strokeRect(3,3,t-6,i-6),e.fillStyle="#111",e.font="bold 84px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+5),e.fillStyle="#d8232a",e.fillRect(20,30,46,52),e.fillStyle="#fff",e.fillRect(38,36,10,40),e.fillRect(23,51,40,10)}))}var Ye,zi;var bn;var sl,dr,cd,jc,Qc=0,eh=0,Km=0,hd,Ov,ud,th;async function yT(){let n=Ye.sampleRate*2.4|0,e=Ye.createBuffer(2,n,Ye.sampleRate);for(let i=0;i<2;i++){let s=e.getChannelData(i),r=0;for(let a=0;a<n;a++){let l=a/Ye.sampleRate;r+=(Math.random()*2-1-r)*(.55*Math.exp(-l*1.9)+.04),s[a]=r*Math.exp(-l*3.1)*(l<.018?0:1)}for(let[a,l]of[[.055,.5],[.092,.42],[.151,.36],[.236,.28],[.37,.2]]){let o=(a+i*.009)*Ye.sampleRate|0;for(let c=0;c<220;c++)s[o+c]+=(Math.random()*2-1)*l*Math.exp(-c/60)}}th=Ye.createConvolver(),th.buffer=e;let t=Ye.createGain();t.gain.value=.55,th.connect(t).connect(zi);try{let[i,s]=await Promise.all([fetch("data/t/knall.flac").then(r=>r.arrayBuffer()),fetch("data/t/knall.json").then(r=>r.json())]);Ov=await Ye.decodeAudioData(i),ud=s}catch(i){console.error("Ton",i.message)}}var Hr=[["blockparty","Block-Party Klybeck",.62],["rheinknie","Rheinknie Sessions",.66],["hooptie","HoliznaCC0: Hooptie With The Windows Down",1],["hafencypher","Hafen-Cypher",.66]],Os=-1,ni,rl,al=!1,Ee={probe(n,e,t,i={}){if(!Ye||!ud)return!1;let[s,r]=this.ort(e,t,i.weit||260),a=(i.laut??1)*s;if(a<.004)return!0;let l=e===void 0?0:Math.hypot(e-Qc,t-eh),o=ud[n],[c,h]=o[Math.random()*o.length|0],f=Ye.createBufferSource(),u=Ye.createBiquadFilter(),d=Ye.createGain(),p=Ye.createStereoPanner(),v=Ye.currentTime+l/343+(i.nach||0);if(f.buffer=Ov,f.playbackRate.value=(i.rate||1)*(.965+Math.random()*.07),u.type="lowpass",u.frequency.value=le(2e4*Math.exp(-l/75),700,2e4),d.gain.value=a,p.pan.value=r,f.connect(u).connect(d).connect(p).connect(zi),th&&!J.innen){let m=Ye.createGain();m.gain.value=(i.hall??.5)*(l>30?1.5:1),p.connect(m).connect(th)}return f.start(v,c,h),!0},radio(n){if(!(n===al||!Ye))if(al=n,n){if(!ni){ni=new Audio,ni.preload="auto";let e=Ye.createMediaElementSource(ni),t=Ye.createBiquadFilter();t.type="lowshelf",t.frequency.value=110,t.gain.value=3.5,rl=Ye.createGain(),rl.gain.value=0,e.connect(t).connect(rl).connect(this.master),ni.onended=()=>this.weiter(),ni.onerror=()=>{(this.fehl=(this.fehl||0)+1)<5&&this.weiter()}}Os<0?(Os=Math.random()*Hr.length|0,this.weiter(0)):(ni.play().catch(()=>{}),this.liedText?.(Hr[Os][1]),rl.gain.setTargetAtTime(Hr[Os][2]*.62,Ye.currentTime,.15))}else rl.gain.setTargetAtTime(0,Ye.currentTime,.12),setTimeout(()=>{al||ni.pause()},500)},weiter(n=1){ni&&(Os=(Os+n)%Hr.length,ni.src=`data/t/${Hr[Os][0]}.mp3`,rl.gain.setTargetAtTime(Hr[Os][2]*.62,Ye.currentTime,.15),al&&(ni.play().catch(()=>{}),this.liedText?.(Hr[Os][1])))},halt(n){Ye&&(n?(ni?.pause(),Ye.suspend()):(Ye.resume(),al&&ni?.play().catch(()=>{})))},get musik(){return{an:al,laeuft:!!ni&&!ni.paused,t:ni?.currentTime,lied:Hr[Os]?.[0]}},start(){if(Ye){Ye.resume(),this.takt_=0;return}Ye=new(window.AudioContext||window.webkitAudioContext),zi=Ye.createDynamicsCompressor();let n=this.master=Ye.createGain();n.gain.value=+(localStorage.getItem("aw_ton")??.8),zi.connect(n).connect(Ye.destination),this.ctx=Ye,yT(),hd=Ye.createBuffer(1,Ye.sampleRate*2,Ye.sampleRate);let e=hd.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let t=(l,o)=>{let c=Ye.createOscillator();return c.type=l,c.frequency.value=o,c.start(),c},i=()=>{let l=Ye.createGain();return l.gain.value=0,l},s=(l,o,c=1)=>{let h=Ye.createBufferSource();h.buffer=hd,h.loop=!0,h.start();let f=Ye.createBiquadFilter();return f.type=l,f.frequency.value=o,f.Q.value=c,h.connect(f),f};bn={a:t("sine",110),b:t("triangle",220),c:t("sine",440),g:i(),r:s("lowpass",300),rg:i(),q:s("bandpass",900,3),qg:i()};let r=Ye.createGain();r.gain.value=.3,bn.a.connect(bn.g),bn.b.connect(r).connect(bn.g),bn.c.connect(r),bn.g.connect(zi),bn.r.connect(bn.rg).connect(zi),bn.q.connect(bn.qg).connect(zi),sl={o:t("triangle",435),g:i()},sl.o.connect(sl.g).connect(zi),dr={n:s("lowpass",420),o:t("sawtooth",70),g:i()},dr.n.connect(dr.g);let a=Ye.createGain();a.gain.value=.12,dr.o.connect(a).connect(dr.g),dr.g.connect(zi),cd={n:s("highpass",2500,.4),g:i()},cd.n.connect(cd.g).connect(zi),jc={n:s("lowpass",500,.3),g:i()},jc.n.connect(jc.g).connect(zi),jc.g.gain.value=.018},hoerer(n,e,t){Qc=n,eh=e,Km=t},ort(n,e,t=90){if(n===void 0)return[1,0];let i=n-Qc,s=e-eh,r=Math.hypot(i,s);return[le(1-r/t,0,1)**1.7,le(-(i*Math.cos(Km)-s*Math.sin(Km))/Math.max(r,6),-1,1)]},geraeusch(n,e,t,i,s,r,a="lowpass",l){if(!Ye)return;let[o,c]=this.ort(s,r,l);if(o*i<.004)return;let h=Ye.createBufferSource();h.buffer=hd;let f=Ye.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(e,Ye.currentTime),f.frequency.exponentialRampToValueAtTime(t,Ye.currentTime+n);let u=Ye.createGain();u.gain.setValueAtTime(i*o,Ye.currentTime),u.gain.exponentialRampToValueAtTime(8e-4,Ye.currentTime+n);let d=Ye.createStereoPanner();d.pan.value=c,h.connect(f).connect(u).connect(d).connect(zi),h.start(0,Math.random()),h.stop(Ye.currentTime+n)},piep(n,e,t,i="sine",s,r,a,l){if(!Ye)return;let[o,c]=this.ort(s,r,l);if(o*t<.003)return;let h=Ye.createOscillator();h.type=i,h.frequency.setValueAtTime(n,Ye.currentTime),a&&h.frequency.exponentialRampToValueAtTime(a,Ye.currentTime+e);let f=Ye.createGain();f.gain.setValueAtTime(0,Ye.currentTime),f.gain.linearRampToValueAtTime(t*o,Ye.currentTime+.012),f.gain.exponentialRampToValueAtTime(6e-4,Ye.currentTime+e);let u=Ye.createStereoPanner();u.pan.value=c,h.connect(f).connect(u).connect(zi),h.start(),h.stop(Ye.currentTime+e+.02)},schuss(n,e,t="pistole"){(n===void 0?0:Math.hypot(n-Qc,e-eh))>38&&ud?this.probe("fern",n,e,{weit:700,laut:.95,hall:.7}):this.probe(t,n,e,{weit:420,laut:n===void 0?.95:.85,hall:t==="mp"?.3:.5})||(this.geraeusch(.28,5200,240,.85,n,e,"lowpass",260),this.piep(170,.12,.5,"square",n,e,45,200))},abschuss(n,e){this.probe("abschuss",n,e,{weit:500,laut:1})||this.geraeusch(1.1,3e3,300,.9,n,e,"bandpass",400)},huelse(n,e){let t=3900+Math.random()*1500;for(let i=0;i<3;i++)setTimeout(()=>{this.piep(t*(1+i*.04),.07,.035/(i+1),"sine",n,e,t*.97,14),this.piep(t*1.71,.05,.02/(i+1),"sine",n,e,void 0,14)},i*(75-i*14))},pfeif(n,e){this.geraeusch(.13,5200,1500,.5,n,e,"bandpass",30),this.geraeusch(.03,9e3,5e3,.4,n,e,"highpass",30)},treff(n,e,t){t==="auto"?(this.piep(1500+Math.random()*900,.13,.16,"triangle",n,e,480,70),this.geraeusch(.06,6e3,1800,.4,n,e,"bandpass",70)):t==="figur"?this.geraeusch(.1,700,160,.5,n,e,"lowpass",60):(this.geraeusch(.09,4200,700,.34,n,e,"bandpass",60),Math.random()<.25&&this.piep(2600,.3,.05,"sine",n,e,900,60))},sms(){for(let n of[0,210])setTimeout(()=>{this.piep(1318,.11,.12,"triangle"),this.piep(1760,.16,.1,"triangle")},n);for(let n of[0,180])setTimeout(()=>this.piep(158,.13,.16,"square"),n)},leer(){this.piep(1800,.03,.12,"square")},laden(){this.probe("laden",void 0,0,{laut:.7,hall:0})||this.geraeusch(.05,3e3,1500,.25,void 0,0,"bandpass")},explosion(n,e){this.probe("explosion",n,e,{weit:900,laut:1.15,hall:.8})||(this.geraeusch(1.8,900,40,1.3,n,e,"lowpass",500),this.piep(70,.9,.9,"sine",n,e,24,400))},knall(n,e,t){this.geraeusch(.28+n*.2,2200,160,.5*n+.1,e,t),this.geraeusch(.12,5200,2600,.18*n,e,t,"bandpass")},aufprall(n,e){this.geraeusch(.2,420,90,.8,n,e)},schlag(n,e){this.geraeusch(.09,900,180,.55,n,e)},schrittT(n){let e=n===3||n===4||n===5;this.geraeusch(.07,e?900:1900,e?300:500,e?.05:.07)},schrei(n,e,t){let i=t?620:330;this.piep(i*(1+Math.random()*.3),.45,.14,"sawtooth",n,e,i*.7)},hupe(n,e){this.piep(410,.45,.12,"square",n,e),this.piep(512,.45,.1,"square",n,e)},tramGlocke(n,e){for(let t=0;t<3;t++)setTimeout(()=>{this.piep(1250,.5,.16,"sine",n,e,1240,130),this.piep(2510,.35,.07,"sine",n,e,2500,130)},t*190)},tuer(n,e){this.piep(980,.16,.08,"sine",n,e),setTimeout(()=>this.piep(780,.2,.08,"sine",n,e),190),this.geraeusch(.6,1600,500,.08,n,e)},klick(){this.piep(660,.06,.06)},geld(){this.piep(1200,.09,.09),setTimeout(()=>this.piep(1680,.16,.09),80)},gut(){[523,659,784,1046].forEach((n,e)=>setTimeout(()=>this.piep(n,.3,.1,"triangle"),e*110))},schlecht(){[330,262,196].forEach((n,e)=>setTimeout(()=>this.piep(n,.55,.13,"triangle"),e*230))},vogel(){let n=2600+Math.random()*1800,e=(Math.random()-.5)*60;for(let t=0;t<2+Math.random()*4;t++)setTimeout(()=>this.piep(n,.09,.022,"sine",Qc+e,eh+20,n*(1.15+Math.random()*.2)),t*120)},takt(n,e,t,i,s,r){if(!Ye)return;let a=Ye.currentTime,l=(c,h)=>c.setTargetAtTime(h,a,.06),o=Math.abs(e);if(n?(l(bn.a.frequency,90+o*11),l(bn.b.frequency,181+o*23),l(bn.c.frequency,420+o*37),l(bn.g.gain,.018+le(o/40,0,1)*.03+Math.max(0,t)*.04),l(bn.rg.gain,le(o/45,0,1)*.22),l(bn.r.frequency,200+o*22),l(bn.qg.gain,le(((n.schlupf||0)-3)/7,0,1)*(n.boden?.22:0))):(l(bn.g.gain,0),l(bn.rg.gain,0),l(bn.qg.gain,0)),s){let[c]=this.ort(s.x,s.z,230);sl.o.frequency.setValueAtTime(a%1.5<.75?435:580,a),l(sl.g.gain,c*.1)}else l(sl.g.gain,0);if(i){let[c]=this.ort(i.x,i.z,75);l(dr.g.gain,c*le(i.v/12,0,1)*.32*(i.in?.6:1)),l(dr.o.frequency,50+i.v*9)}else l(dr.g.gain,0);l(cd.g.gain,J.innen?.01:J.regen*.07),l(jc.g.gain,J.innen?0:.016),!J.innen&&r<.4&&J.regen<.2&&Math.random()<.004&&this.vogel()},sprich(n,e=1){try{let t=new SpeechSynthesisUtterance(n);t.lang="de-CH",t.rate=.95,t.pitch=e,t.volume=.8*(this.master?.gain.value??1);let i=speechSynthesis.getVoices().find(s=>/de[-_]CH/.test(s.lang))||speechSynthesis.getVoices().find(s=>/^de/.test(s.lang));i&&(t.voice=i),speechSynthesis.cancel(),speechSynthesis.speak(t)}catch{}},lautstaerke(n){localStorage.setItem("aw_ton",n),this.master&&(this.master.gain.value=n)}};var mt=[],nh={},dd={},e0=["#e9ebec","#16181a","#74797d","#a9aeb1","#23344f","#7c1a1f","#2f4636","#b9b4a6","#41474d","#d5d8da","#1f4e79","#c4c8cb"],$v="#0a3d8f",Hv=new Xe,ih=new Bt,fd=new Bt,Gr=new I,t0=new I(1,1,1),xs=new I,Gv=new I(0,1,0),NC=new Pe,FC=new I(1,0,0),Vv=new Xe,pd=[],pr=[],Jm=[],Hs=[],Vr={crash:()=>{},ueberfahren:()=>{},explosion:()=>{}};function Zv(n){Uv();let e=ld(),t=pe.name==="tief"?40:90;for(let[s,r]of Object.entries(fr)){let a=s==="bus"||s==="taxi"?10:s==="ev9"?24:s==="polizei"?16:t,l=new nn(r.geo,e,a);l.licht=Jc(r.geo,a),l.instanceColor=new Ai(new Float32Array(a*3),3),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),nh[s]=l}let i=Bv();for(let[s,r]of Object.entries(i)){let a=s==="ev"?96:t*9,l=new nn(r,e,a);l.licht=Jc(r,a),l.castShadow=pe.name!=="tief",l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),dd[s]=l}pd=Ue.moebel.autos.map((s,r)=>({x:s[0],z:s[1],h:s[2],t:["hatch","kombi","suv","hatch","suv","kombi","van"][(r*7919>>3)%7],c:e0[(r*104729>>4)%e0.length],i:r})),ST()}function vs(n,e,t,i,s={}){let r=fr[n],a={T:r,x:e,z:t,h:i,y:pt(e,t,s.br?1e6:void 0),vx:0,vz:0,vy:0,w:0,lenk:0,roll:0,pitch:0,nn:new I(0,1,0),rad:0,leben:100,art:"park",farbe:new Pe(s.c||ti(e0)),licht:0,brems:0,sirene:0,t0:0,warten:0,boden:!0,...s};return mt.push(a),a}var yi=n=>n.vx*Math.sin(n.h)+n.vz*Math.cos(n.h);function Li(n,e,t,i,s){let r=n.T,a=Math.sin(n.h),l=Math.cos(n.h),o=n.vx*a+n.vz*l,c=n.vx*l-n.vz*a,h=ks(n.x,n.z,n.y),f=h===Da.garten||h===Da.feld||h===Da.wald,u=h===Da.wasser;n.leben<=0&&(e=0);let p=(f?5:9.5)*(1-J.regen*.3),v=r.vmax*(f?.5:1)*(u?.15:1);if(n.boden){let E=0;e>0?E=o<-.5?15*e:r.kraft*e*(1-Math.pow(le(o/v,0,1),1.6))*(f?.75:1):e<0&&(E=o>.6?16*e:4.5*e*(1-le(-o/11,0,1))),n.brems=e<0&&o>.6||e>0&&o<-.6||i?1:0,$c(n.x,n.z,xs,n.y+.5),E+=9.81*(xs.x*a+xs.z*l)*.75,o+=E*s,o-=o*(.012+(f?.35:0)+(u?2:0))*s+Math.sign(o)*Math.min(Math.abs(o),(e?.1:.9)*s),i&&(o-=Math.sign(o)*Math.min(Math.abs(o),7*s));let S=Ve(.62,.13,le(Math.abs(o)/34,0,1));n.lenk=_t(n.lenk,t*S,9,s);let y=r.achsen[1]-r.achsen[0],_=o*Math.tan(n.lenk)/y,x=p*1.15/Math.max(3,Math.abs(o));_=le(_,-x,x),i&&Math.abs(o)>6&&(_*=1.65),n.w=_t(n.w,_,i?4:12,s),c-=c*Math.min(1,(i?1.6:p)*s),n.schlupf=Math.abs(c)+(i&&Math.abs(o)>4?4:0)}else n.schlupf=0;let m=n.h;n.h=Xt(n.h-n.w*s);let g=Math.sin(m),b=Math.cos(m);n.vx=g*o+b*c,n.vz=b*o-g*c,n.x+=n.vx*s,n.z+=n.vz*s,n.rad+=o*s/r.r,n.quer=_t(n.quer||0,le(-n.w*o*.006,-.07,.07),6,s),n.nick=_t(n.nick||0,le(-(o-(n.vf0||0))/Math.max(s,.001)*.0032,-.05,.05),5,s),n.vf0=o,n.radL=-n.lenk,s0(n,s),MT(n)}function s0(n,e){let t=Math.sin(n.h),i=Math.cos(n.h),[s,r]=n.T.achsen,a=n.T.spur,l=n.y+.5,o=pt(n.x+t*r,n.z+i*r,l),c=pt(n.x+t*s,n.z+i*s,l),h=pt(n.x+i*a,n.z-t*a,l),f=pt(n.x-i*a,n.z+t*a,l),u=Math.max((o+c)/2,(h+f)/2);n.vy-=13*e;let d=n.y+n.vy*e;if(d<=u+.02||n.y-u<.25&&n.vy<1.5?(n.vy<-7&&(Gs(n,-n.vy*1.5),Ee.knall(.3)),n.vy=Math.max(-.5,(u-n.y)/Math.max(e,.008))*.5,n.vy=le(n.vy,-3,9),n.y=u-n.y>.35||n.y-u>.3?u:_t(n.y,u,24,e),n.boden=!0):(n.y=d,n.boden=n.y-u<.12),n.boden){Gr.set(t*(r-s),o-c,i*(r-s)).normalize(),xs.set(i*2*a,h-f,-t*2*a).normalize();let p=Gr.y*xs.z-Gr.z*xs.y,v=Gr.z*xs.x-Gr.x*xs.z,m=Gr.x*xs.y-Gr.y*xs.x;n.nn.lerp(xs.set(p,v,m).normalize(),1-Math.exp(-14*e)).normalize()}}var gs={x:0,z:0},n0=n=>[-n.L*.33,0,n.L*.33];function MT(n){let e=n.T.B/2+.02;for(let t of n0(n.T)){let i=Math.sin(n.h),s=Math.cos(n.h);gs.x=n.x+i*t,gs.z=n.z+s*t;let r=gs.x,a=gs.z;nd(gs,e,n.y,1.4,(l,o)=>{let c=n.vx*l+n.vz*o;c<0&&(n.vx-=l*c*1.18,n.vz-=o*c*1.18,n.vx*=.985,n.vz*=.985,n.w+=(l*s-o*i)*t*c*.02,c<-3&&(Gs(n,-c*1.1),Vr.crash(n,-c),Ee.knall(le(-c/14,.15,1),n.x,n.z)))}),n.x+=gs.x-r,n.z+=gs.z-a,td(gs.x,gs.z,l=>{let o=gs.x-l.x,c=gs.z-l.z,h=Math.hypot(o,c),f=e+l.r;if(h>=f)return;let u=Math.hypot(n.vx,n.vz);if(!l.fest&&u>5){Nv(l,n.vx/u,n.vz/u),n.vx*=.86,n.vz*=.86,Gs(n,3),Ee.knall(.35,n.x,n.z);return}let d=o/(h||1),p=c/(h||1),v=n.vx*d+n.vz*p;n.x+=d*(f-h),n.z+=p*(f-h),v<0&&(n.vx-=d*v*1.25,n.vz-=p*v*1.25,n.w+=(d*s-p*i)*t*v*.03,v<-3&&(Gs(n,-v*1.2),Vr.crash(n,-v),Ee.knall(le(-v/14,.15,1),n.x,n.z)))})}}function bT(n){let e=mt.length;for(let t=0;t<e;t++){let i=mt[t];if(!i.fern)for(let s=t+1;s<e;s++){let r=mt[s],a=(i.T.L+r.T.L)/2+.4;if(Math.abs(i.x-r.x)>a||Math.abs(i.z-r.z)>a||Math.abs(i.y-r.y)>2.5)continue;let l=Math.sin(i.h),o=Math.cos(i.h),c=Math.sin(r.h),h=Math.cos(r.h),f=(i.T.B+r.T.B)/2,u=0,d;for(let w of n0(i.T))for(let R of n0(r.T)){let C=i.x+l*w-r.x-c*R,P=i.z+o*w-r.z-h*R,D=Math.hypot(C,P);f-D>u&&(u=f-D,d=[C/(D||1),P/(D||1),w,R])}if(!d)continue;let[p,v,m,g]=d,b=i.T.t==="bus"?6:1,E=r.T.t==="bus"?6:1,S=E/(b+E),y=b/(b+E),_=i.art==="park"&&!i.lose,x=(i.vx-r.vx)*p+(i.vz-r.vz)*v;if(i.x+=p*u*S,i.z+=v*u*S,r.x-=p*u*y,r.z-=v*u*y,x<0){let w=-x*1.25;if(i.vx+=p*w*S,i.vz+=v*w*S,r.vx-=p*w*y,r.vz-=v*w*y,i.w-=(p*o-v*l)*m*w*.035*S,r.w+=(p*h-v*c)*g*w*.035*y,x<-1.2)for(let R of[i,r])R.art!=="spieler"&&(R.lose=2.2);if(x<-3&&(Gs(i,-x*.8),Gs(r,-x*.8),Ee.knall(le(-x/14,.2,1),i.x,i.z),i.art==="spieler"||r.art==="spieler")){Vr.crash(i.art==="spieler"?i:r,-x,i.art==="spieler"?r:i);let R=i.art==="spieler"?r:i;R.art==="ki"&&(R.wut=3)}}}}}function Gs(n,e){n.leben<=0||(n.art==="spieler"&&(e*=.55),n.leben-=e,n.leben<=0&&(n.leben=0,n.brennt=5))}function r0(n){n.brennt=0,n.wrack=!0,n.leben=0,n.vy=6,n.y+=.3,n.boden=!1,n.w=(Math.random()-.5)*3,n.licht=0,n.sirene=0,Ee.explosion(n.x,n.z),Vr.explosion(n)}function ST(){let n=Ue.netz;pr=n.n,Jm=n.e.map((e,t)=>{let i=[n.n[e[0]]];for(let r=0;r<e[9].length;r+=2)i.push([e[9][r],e[9][r+1]]);i.push(n.n[e[1]]);let s=0;for(let r=1;r<i.length;r++)s+=Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]);return{i:t,a:e[0],b:e[1],c:e[2],ow:e[3],sp:e[4],nm:e[5],w:e[6],sh:e[7],auto:e[8]&1&&e[2]<=5,tun:e[8]&2,br:(e[8]&4)>0,p:i,L:s}}),Hs=pr.map(()=>[]);for(let e of Jm)Hs[e.a].push([e,1]),Hs[e.b].push([e,-1]);sh.clear();for(let e of Jm)for(let t=1;t<e.p.length;t++){let[i,s]=e.p[t-1],[r,a]=e.p[t],l=Math.ceil(Math.hypot(r-i,a-s)/20)||1;for(let o=0;o<=l;o++){let c=Math.floor(Ve(i,r,o/l)/40)*1e3+Math.floor(Ve(s,a,o/l)/40),h=sh.get(c);h||sh.set(c,h=new Set),h.add(e)}}}function md(n,e,t,i){let s=new Set;for(let r=Math.floor(n/40);r<=Math.floor(t/40);r++)for(let a=Math.floor(e/40);a<=Math.floor(i/40);a++){let l=sh.get(r*1e3+a);if(l)for(let o of l)s.add(o)}return s}var sh=new Map;function Zt(n,e,t=()=>!0,i=2){let s=null,r=1e9,a,l=Math.floor(n/40),o=Math.floor(e/40);for(let c=-i;c<=i;c++)for(let h=-i;h<=i;h++){let f=sh.get((l+c)*1e3+o+h);if(f){for(let u of f)if(t(u))for(let d=1;d<u.p.length;d++){let[p,v]=u.p[d-1],[m,g]=u.p[d],b=m-p,E=g-v,S=le(((n-p)*b+(e-v)*E)/(b*b+E*E||1),0,1),y=Math.hypot(n-p-b*S,e-v-E*S);y<r&&(r=y,s=u,a=[d,S,p+b*S,v+E*S,b,E])}}}return s&&{k:s,d:r,x:a[2],z:a[3],h:Math.atan2(a[4],a[5]),q:a[0]}}function hi(n,e,t,i,s){let r=E=>s||E.auto,a=Zt(n,e,r,4),l=Zt(t,i,r,6);if(!a||!l)return[];let o=new Map,c=new Map,h=[],f=E=>{let S=h.push(E)-1;for(;S;){let y=S-1>>1;if(h[y][0]<=E[0])break;h[S]=h[y],S=y}h[S]=E},u=()=>{let E=h[0],S=h.pop(),y=h.length;if(y){let _=0;for(;;){let x=2*_+1;if(x>=y||(x+1<y&&h[x+1][0]<h[x][0]&&x++,h[x][0]>=S[0]))break;h[_]=h[x],_=x}h[_]=S}return E};for(let E of[a.k.a,a.k.b]){if(!s&&a.k.ow&&E!==(a.k.ow>0?a.k.b:a.k.a))continue;let S=Math.hypot(pr[E][0]-n,pr[E][1]-e);o.set(E,S),f([S,S,E])}let d=new Set([l.k.a,l.k.b]),p=-1,v=0,m=E=>Math.hypot(pr[E][0]-t,pr[E][1]-i);for(;h.length&&v++<4e4;){let[,E,S]=u();if(!(E>o.get(S))){if(d.has(S)){p=S;break}for(let[y,_]of Hs[S]){if(!r(y)||!s&&y.ow&&y.ow!==_)continue;let x=_>0?y.b:y.a,w=E+y.L*(s?1:[.8,.8,.9,1.1,1.4,2.4][y.c]);w<(o.get(x)??1e9)&&(o.set(x,w),c.set(x,[S,y,_]),f([w+m(x)*.8,w,x]))}}}if(p<0)return[];let g=[[t,i],[l.x,l.z]],b=p;for(;c.has(b);){let[E,S,y]=c.get(b),_=y>0?[...S.p].reverse():S.p;g.push(..._),b=E}return g.push([a.x,a.z]),g.reverse()}var a0=(n,e)=>{let t=[],i=e>0?n.p:[...n.p].reverse(),s=n.ow?-n.sh*e:-n.sh*e+Math.max(1.35,Math.min(n.w/4,2.1))*(n.c===5?.55:1);for(let r=0;r<i.length;r++){let a=i[Math.max(0,r-1)],l=i[Math.min(i.length-1,r+1)],o=l[0]-a[0],c=l[1]-a[1],h=Math.hypot(o,c)||1;t.push([i[r][0]-c/h*s,i[r][1]+o/h*s])}if(n.L>14)for(let[r,a]of[[0,1],[t.length-1,t.length-2]]){let l=Math.hypot(t[a][0]-t[r][0],t[a][1]-t[r][1]),o=Math.min(.45,4.5/l);t[r]=[Ve(t[r][0],t[a][0],o),Ve(t[r][1],t[a][1],o)]}return t};function Wv(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=Hs[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h)&&c.c<=4);s.length||(s=Hs[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h))),s.length||(s=[[e,-t]]);let r=0,a=s.map(([c])=>{let h=[6,5,4,2,1,.3][c.c]*(c.nm===e.nm?1.6:1);return r+=h,h}),l=Math.random()*r,o=0;for(;(l-=a[o])>0&&o<s.length-1;)o++;n.kante=s[o],n.pfad.push(...a0(...s[o]))}function wT(n,e,t){n.kante=[e,t],n.pfad=a0(e,t),n.art="ki";let i=n.pfad,s=0;n.x=i[s][0],n.z=i[s][1],n.h=Math.atan2(i[1][0]-i[0][0],i[1][1]-i[0][1]),n.y=pt(n.x,n.z,e.br?1e6:-1e6),n.v=e.sp/3.6*.7,n.pfad.shift()}function ET(n,e,t){if(n.lose>0){if(n.lose-=e,Li(n,0,0,n.lose<1.2,e),n.lose<=0&&n.leben>0)if(n.wut>0&&Math.random()<.5||n.leben<45)n.art="park",n.licht=0,n.fahrerRaus=!0;else{n.v=0;let m=Zt(n.x,n.z,g=>g.auto,2);if(m){let g=Math.cos(n.h-m.h)>0||m.k.ow===1?1:-1;n.kante=[m.k,g];let b=a0(m.k,g);n.pfad=g>0?b.slice(m.q):b.slice(b.length-m.q),n.pfad.length||Wv(n)}}return}for(;n.pfad.length<5;)Wv(n);let[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z),a=2.2+n.v*.32;for(;r<a&&n.pfad.length>1;)n.pfad.shift(),[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z);let l=Math.atan2(i-n.x,s-n.z),o=Xt(l-n.h),c=(n.tempo||1)*n.kante[0].sp/3.6;if(n.pfad[1]){let m=Math.atan2(n.pfad[1][0]-i,n.pfad[1][1]-s),g=Math.abs(Xt(m-n.h));c=Math.min(c,Ve(c,4.2,le(g/1.1,0,1))+r*.22)}c=Math.min(c,Ve(c,3.4,le(Math.abs(o)/.9,0,1)));let h=Math.sin(n.h),f=Math.cos(n.h),u=7+n.v*1.25+n.T.L/2,d=u,p=null;for(let m of t){if(m===n||m.auto_===n)continue;let g=m.x-n.x,b=m.z-n.z;if(Math.abs(g)>u+6||Math.abs(b)>u+6)continue;let E=g*h+b*f,S=Math.abs(g*f-b*h),y=(m.T?(Math.abs(Math.cos(m.h-n.h))>.7?m.T.B:m.T.L)/2:.5)+n.T.B/2+.15,_=m.T?(Math.abs(Math.cos(m.h-n.h))>.7?m.T.L:m.T.B)/2:.4;if(E>0&&E<u+_&&S<y+Math.max(0,Math.abs(n.lenk))*E*.15){let x=E-_-n.T.L/2;if(m.T&&Math.cos(m.h-n.h)<-.6&&S>1.55)continue;x<d&&(d=x,p=m)}}d<u&&(n.geduld>0?n.geduld-=e:c=Math.min(c,Math.max(0,(d-1.8)*.75))),n.v<.4&&p?(n.warten+=e,n.warten>3&&(p.art==="spieler"||p.ist==="spieler")&&Math.random()<e*.6&&Ee.hupe(n.x,n.z),n.warten>7&&p.art!=="spieler"&&p.T&&(n.geduld=2.5,n.warten=0)):n.warten=Math.max(0,n.warten-e),n.panik>0&&(n.panik-=e,c*=1.6),n.brems=c<n.v-.6?1:0,n.v+=le(c-n.v,-9*e,2.6*e),n.v<.02&&(n.v=0),n.lenk=_t(n.lenk,le(o,-.6,.6),8,e);let v=Math.max(n.v,1.2)/4.6;n.w=0,n.h=Xt(n.h+le(o*3.2,-v,v)*e*(n.v>.15?1:0)),n.vx=Math.sin(n.h)*n.v,n.vz=Math.cos(n.h)*n.v,n.x+=n.vx*e,n.z+=n.vz*e,n.rad+=n.v*e/n.T.r,n.radL=n.lenk,s0(n,e)}var jm=0,Qm=0;function Kv(n,e,t,i){jm-=n;for(let a of mt)a.brennt>0&&(a.brennt-=n,a.brennt<=0&&r0(a)),a.art==="ki"?ET(a,n,t):(a.art==="park"||a.wrack)&&(a.lose>0||!a.boden||Math.abs(a.vx)+Math.abs(a.vz)>.05)&&(a.lose=Math.max(0,(a.lose||0)-n),(a.wrack||a.art==="park")&&Li(a,0,0,!0,n)),a.wut>0&&(a.wut-=n);if(bT(n),jm>0)return;jm=.35;let s=pe.name==="tief"?150:260;for(let a=mt.length-1;a>=0;a--){let l=mt[a],o=Math.hypot(l.x-e.x,l.z-e.z);if(!(l.behalten||l.art==="spieler")&&(o>s*1.25||l.wrack&&o>90||l.art==="ki"&&o>90&&Math.sin(i)*(l.x-e.x)+Math.cos(i)*(l.z-e.z)<-60&&Math.random()<.12)){if(l.pi!==void 0){let c=pd[l.pi];c.weg=!1}mt.splice(a,1)}}Qm=mt.filter(a=>a.art==="ki"&&!a.polizei).length;let r=At.nacht.value>.6?.5:1;for(let a=0;a<6&&Qm<pe.verkehr*r;a++){let l=Math.random()*6.283,o=Ve(70,s,Math.random()),c=Zt(e.x+Math.cos(l)*o,e.z+Math.sin(l)*o,m=>m.auto&&m.c<=4&&!m.tun&&m.L>18,1);if(!c)continue;let[h,f]=c.k.p[0],u=Math.hypot(h-e.x,f-e.z);if(u<65||u>s||mt.some(m=>Math.hypot(m.x-h,m.z-f)<14)||u<130&&Math.sin(i)*(h-e.x)+Math.cos(i)*(f-e.z)>20&&u<110)continue;let d=Math.random(),p=c.k.c<=2&&d<.05?"bus":d<.08?"taxi":ti(["hatch","hatch","kombi","kombi","suv","suv","van"]),v=vs(p,h,f,0,{tempo:.85+Math.random()*.25,c:p==="taxi"?"#eceae2":void 0});wT(v,c.k,c.k.ow===-1?-1:1),Qm++}}var qv=[],Xv=1e9,Yv=1e9;function Jv(n){return Math.abs(n.x-Xv)+Math.abs(n.z-Yv)>25&&(Xv=n.x,Yv=n.z,qv=pd.filter(e=>Math.abs(e.x-n.x)<270&&Math.abs(e.z-n.z)<270)),qv}function jv(n){for(let e of Jv(n)){if(e.weg)continue;Math.abs(e.x-n.x)+Math.abs(e.z-n.z)<34&&(e.weg=!0,vs(e.t,e.x,e.z,e.h,{c:e.c,pi:e.i}))}for(let e=mt.length-1;e>=0;e--){let t=mt[e];if(t.pi===void 0||t.art!=="park")continue;let i=pd[t.pi];Math.hypot(t.x-n.x,t.z-n.z)>60&&Math.hypot(t.x-i.x,t.z-i.z)<.5&&t.leben>95&&(i.weg=!1,mt.splice(e,1))}}var TT=new I;function i0(n){return fd.setFromAxisAngle(Gv,n.h),ih.setFromUnitVectors(Gv,n.nn).multiply(fd),(n.quer||n.nick)&&(fd.setFromEuler(new Mn(n.nick||0,0,n.quer||0)),ih.multiply(fd)),Hv.compose(Gr.set(n.x,n.y,n.z),ih,t0),Hv}function Qv(n,e){return e.copy(i0(n))}function e_(n,e){let t={};for(let c in nh)t[c]=0;let i={std:0,ev:0},s=At.nacht.value,r=pe.name==="tief"?45:130,a=(c,h,f,u,d,p,v,m,g)=>{let b=nh[h.t],E=t[h.t];if(!(E>=b.max)&&(t[h.t]++,b.setMatrixAt(E,f),b.instanceColor.setXYZ(E,u.r,u.g,u.b),b.licht.setXYZW(E,d,p,v,m),g<r)){let S=dd[h.rad],y=h.rad==="ev"?1:h.r/.33;for(let _ of[0,1])for(let x of[1,-1]){let w=i[h.rad];if(w>=S.max)return;i[h.rad]++,ih.setFromEuler(new Mn(c.rad||0,_&&c.radL||0,0,"YXZ")),Vv.compose(TT.set(x*h.spur,h.r,h.achsen[_]),ih,t0.set(y,y,y)).premultiply(f),t0.set(1,1,1),S.setMatrixAt(w,Vv),S.licht.setXYZW(w,0,0,0,m)}}};for(let c of mt)a(c,c.T,i0(c).clone(),c.farbe,c.wrack?0:(c.art==="ki"||c.art==="spieler"||c.art==="polizei")&&(s>.15||J.regen>.3)?1:c.art==="park"?0:.12,c.brems&&!c.wrack?1:0,c.sirene?1:0,c.wrack?1:0,Math.hypot(c.x-e.x,c.z-e.z));let l=pe.name==="tief"?80:230;for(let c of Jv(e)){if(c.weg)continue;let h=c.x-e.x,f=c.z-e.z;Math.abs(h)>l||Math.abs(f)>l||(c.m||(c.T=fr[c.t],c.farbe=new Pe(c.c),c.y=pt(c.x,c.z),c.nn=$c(c.x,c.z).clone(),c.m=i0(c).clone()),a(c,c.T,c.m,c.farbe,0,0,0,0,Math.hypot(h,f)))}let o=(c,h)=>{c.count=h,c.visible=h>0;for(let f of[c.instanceMatrix,c.instanceColor,c.licht])f&&(f.clearUpdateRanges(),f.addUpdateRange(0,h*f.itemSize),f.needsUpdate=!0)};for(let c in nh)o(nh[c],t[c]);for(let c in dd)o(dd[c],i[c])}function AT(n){let e=[];for(let i=0;i+1<n.length;i++){let[s,r]=n[i],[a,l]=n[i+1],o=Math.hypot(a-s,l-r),c=Math.max(1,Math.round(o/3));if(!(o<.05))for(let h=0;h<c;h++)e.push([Ve(s,a,h/c),Ve(r,l,h/c)])}e.push(n[n.length-1]);let t=e;for(let i=0;i<3;i++)t=t.map((s,r)=>r&&r<t.length-1?[(t[r-1][0]+2*s[0]+t[r+1][0])/4,(t[r-1][1]+2*s[1]+t[r+1][1])/4]:s);for(let i=0;i<t.length;i++){let s=t[Math.max(0,i-3)],r=t[i],a=t[Math.min(t.length-1,i+3)],l=Math.abs(Xt(Math.atan2(a[0]-r[0],a[1]-r[1])-Math.atan2(r[0]-s[0],r[1]-s[1]))),o=(Math.hypot(a[0]-r[0],a[1]-r[1])+Math.hypot(r[0]-s[0],r[1]-s[1]))/2;t[i][2]=i<3||i>t.length-4?30:le(Math.sqrt(6.5*o/Math.max(l,.02)),4.5,40)}for(let i=t.length-2;i>=0;i--)t[i][2]=Math.min(t[i][2],Math.sqrt(t[i+1][2]**2+36));return t}function ol(n,e,t,i){if(n.lose>0){n.lose-=e,Li(n,0,0,n.lose<1.4,e),n.bi=-1;return}if(!n.bahn){let S=[[n.x,n.z]],y=n.x,_=n.z;for(let x of t)S.push(...hi(y,_,x.x,x.z)),y=x.x,_=x.z;n.bahn=AT(S),n.bi=0,n.bm=0}let s=n.bahn;if(n.bi<0){let S=1e9;for(let y=n.bm;y<Math.min(s.length,n.bm+60);y++){let _=Math.hypot(s[y][0]-n.x,s[y][1]-n.z);_<S&&(S=_,n.bi=y)}}for(;n.bi<s.length-1&&(s[n.bi+1][0]-n.x)*(s[n.bi+1][0]-s[n.bi][0])+(s[n.bi+1][1]-n.z)*(s[n.bi+1][1]-s[n.bi][1])<0;)n.bi++;n.bm=n.bi;let r=Math.hypot(n.vx,n.vz),a=s[Math.min(s.length-1,n.bi+2+Math.round(r*.12))],l=s[Math.min(s.length-1,n.bi+1)],o=s[Math.max(0,n.bi-1)],c=l[0]-o[0],h=l[1]-o[1],f=Math.hypot(c,h)||1,u=1.3,d=Math.sin(n.h),p=Math.cos(n.h);for(let S of mt){if(S===n)continue;let y=S.x-n.x,_=S.z-n.z,x=y*d+_*p,w=y*p-_*d;if(x>0&&x<9+r*.9&&Math.abs(w)<2.2){u=w>0?3.4:-2.4;break}}n.aus=_t(n.aus??0,u,2.2,e);let v=a[0]-h/f*n.aus-n.x,m=a[1]+c/f*n.aus-n.z,g=Xt(Math.atan2(v,m)-n.h),b=Math.min(i,s[n.bi][2])*(Math.abs(g)>.9?.45:1);r+=le(b-r,-9*e,5.5*e),n.bi>=s.length-2&&(r=Math.max(0,r-8*e));let E=le(g*4,-2.4,2.4)*le(r/4,.15,1);n.h=Xt(n.h+E*e),n.w=-E,n.vx=Math.sin(n.h)*r,n.vz=Math.cos(n.h)*r,n.x+=n.vx*e,n.z+=n.vz*e,n.rad+=r*e/n.T.r,n.radL=le(g,-.5,.5),n.brems=b<r-1?1:0,n.quer=_t(n.quer||0,le(E*r*.005,-.06,.06),6,e),s0(n,e)}function gd(n,e,t,i,s=27){n.lose>0&&(n.lose-=e),n.neu=(n.neu||0)-e;let r=Math.hypot(t-n.x,i-n.z);n.neu<=0&&(n.neu=r>400?6:r>60?2.5:1,n.weg=hi(n.x,n.z,t,i));let a=t,l=i;if(r>22&&n.weg?.length){for(;n.weg.length>1&&Math.hypot(n.weg[0][0]-n.x,n.weg[0][1]-n.z)<7;)n.weg.shift();[a,l]=n.weg[0]}let o=Xt(Math.atan2(a-n.x,l-n.z)-n.h),c=yi(n),h=s;if(r>22&&n.weg?.length>1){let d=n.weg[1],p=Math.abs(Xt(Math.atan2(d[0]-a,d[1]-l)-Math.atan2(a-n.x,l-n.z))),v=Math.hypot(a-n.x,l-n.z);h=Math.min(s,Ve(s,5.5,le(p/1.2,0,1))+v*.42)}let f=Math.abs(o)>1&&c>7?-.6:r<9?c>2?-1:0:c>Math.min(h,Ve(27,6.5,le(Math.abs(o)/.9,0,1)))?-.55:1,u=-le(o*1.6,-1,1);return n.fest=Math.abs(c)<.7&&f>0?(n.fest||0)+e:0,n.fest>1.2&&(n.rueck=1.1),n.rueck>0&&(n.rueck-=e,f=-1,u=-u),Li(n,f,u,!1,e),r}var Lt=[],o0={},hl={},d0,Md=["Male_Adult_01","Male_Adult_02","Male_Adult_04","Male_Adult_06","Male_Adult_11","Male_Adult_12","Male_Adult_14","Male_Adult_17","Female_Adult_01","Female_Adult_02","Female_Adult_03","Female_Adult_05","Female_Adult_08","Female_Adult_13","Female_Adult_15","Business_Male_03","Business_Female_02","Construction_Male_07"],bd=["Police_Male_03","Police_Male_04"],ah="Male_Adult_07";async function ll(n){return o0[n]?o0[n]:o0[n]=(async()=>{let[e,t]=await Promise.all([Yi(`data/p/${n==="Rahim"?"Male_Adult_04":n}.bin`),new mc().loadAsync(`data/p/${n}.webp`)]);t.flipY=!1,t.colorSpace=hn,t.anisotropy=4;let i=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i,a=(b,E)=>{let S=new b(e.slice(r,r+E*b.BYTES_PER_ELEMENT));return r+=E*b.BYTES_PER_ELEMENT,S},l=new ht,o=s.nv,c=a(Float32Array,o*3),h=a(Float32Array,s.joints.length*16),f=a(Uint32Array,s.ni),u=a(Uint16Array,o*2),d=a(Int8Array,o*4),p=a(Uint8Array,o*4),v=a(Uint8Array,o*4);l.setAttribute("position",new vt(c,3)),l.setAttribute("uv",new vt(u,2,!0)),l.setAttribute("normal",new vt(d,4,!0)),l.setAttribute("skinIndex",new vt(p,4)),l.setAttribute("skinWeight",new vt(v,4,!0)),l.setIndex(new vt(f,1)),l.boundingSphere=new Bn(new I(0,.9,0),1.6);let m=new st({map:t,alphaTest:.35,roughness:.82,side:Gt,envMapIntensity:.7}),g=[];for(let b=0;b<s.joints.length;b++)g.push(new Xe().fromArray(h,b*16));return{g:l,m,hd:s,inv:g,extra:n==="Rahim"?DT(l,s,g):null}})()}function RT(n,e){let t=n.find(h=>h.name==="Bip01.position");if(!t)return 0;let i=t.values,s=i.length/3;if(s<3)return 0;for(let h of[0,1,2])for(let f=1;f<s;f++){let u=i[f*3+h]-i[(f-1)*3+h];for(;u>3.2767;)i[f*3+h]-=6.5536,u-=6.5536;for(;u<-3.2767;)i[f*3+h]+=6.5536,u+=6.5536}let r=i[(s-1)*3]-i[0],a=i[(s-1)*3+2]-i[2],l=Math.hypot(r,a),o=i[2],c=i[0];if(l<.3)return 0;for(let h=0;h<s;h++){let f=h/(s-1);i[h*3]-=r*f+c,i[h*3+2]-=a*f+o}return l/e}var l0={geh:1,renn:1,schnell:1};function CT(n){let e=new $n(ah,n),t=e.b,i=new I,s=new I;for(let r in hl){let a=hl[r];if(!a.tempo)continue;e.mix.stopAllAction();let l=e.mix.clipAction(a);l.play();let o=-9;for(let c=0;c<32;c++)l.time=a.duration*c/32,e.mix.update(0),e.root.updateMatrixWorld(!0),t.L_Foot.getWorldPosition(i),t.R_Foot.getWorldPosition(s),i.z-s.z>o&&(o=i.z-s.z,a.phase=c/32)}e.weg()}async function o_(n,e){d0=n;let t=await Yi("data/p/anim.bin"),i=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=new Int16Array(t.slice(4+i));for(let[o,c]of Object.entries(s)){let h=[];for(let[f,u,d,p,v,m]of c.k){let g=u==="r"?4:3,b=new Float32Array(p*g),E=new Float32Array(p);for(let S=0;S<b.length;S++)b[S]=r[d+S]/(u==="r"?32767:1e4);for(let S=0;S<p;S++)E[S]=p>1?Ve(v,m,S/(p-1)):0;h.push(u==="r"?new Dr(f.replace(/ /g,"_")+".quaternion",E,b):new _a(f.replace(/ /g,"_")+".position",E,b))}hl[o]=new ya(o,c.d,h),hl[o].tempo=RT(h,c.d)}let a=pe.name==="tief"?7:Md.length;Md.length=a;let[l]=await Promise.all([ll(ah),...Md.map(ll)]);CT(l),ll(bd[0]),ll(bd[1]),ll("Rahim"),e&&e()}var c0=new I,t_=new I,IT=new Bt,PT=new Mn,$n=class{constructor(e,t){this.n=e,this.frau=/Female/.test(e),this.g=new qt,this.x=this.z=this.y=this.h=0,this.bereit=!1,this.leben=100,this.akt={},this.jetzt=null,this.tot=0,this.t=Math.random()*5,d0.add(this.g),t?this.bau(t):ll(e).then(i=>{this.fort||this.bau(i)})}bau({g:e,m:t,hd:i,inv:s,extra:r}){let a=i.nodes.map(c=>{let h=new zo;return h.name=(c.n||"").replace(/ /g,"_"),h.position.fromArray(c.t),h.quaternion.fromArray(c.r),h.scale.fromArray(c.s),h}),l=new qt;if(i.nodes.forEach((c,h)=>{c.p>=0?a[c.p].add(a[h]):l.add(a[h])}),this.root=l,this.mesh=new Po(e,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,l.add(this.mesh),l.updateMatrixWorld(!0),this.mesh.bind(new Jl(i.joints.map(c=>a[c]),s),new Xe),r)for(let[c,h]of r){let f=new Po(c,h);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,l.add(f),f.bind(this.mesh.skeleton,new Xe)}this.b={};for(let c of a)this.b[c.name.replace("Bip01_","")]=c;this.bip=a.find(c=>c.name==="Bip01"),this.bip0=this.bip.position.clone(),this.mix=new bc(l),this.g.add(l),this.bereit=!0;let o=this.frau?"f":"m";this.C={steh:o+"_idle_neutral_01",geh:ti(this.frau?["f_walk_neutral_01","f_walk_fast_01"]:["m_walk_neutral_01","m_walk_stroll_01"]),renn:this.frau?"f_run_neutral_01":"m_run_neutral_01",schnell:this.frau?"f_run_neutral_01":"m_run_fast_01",red:o+"_gestic_talk_neutral_01",sitz:o+"_sit_chair_idle_neutral_01",handy:"f_cell_phone_textmessage",tanz:"m_dancing_cool",duck:"m_crouch_idle",schau:"m_idle_look_around_01",hink:"m_run_injured"}}spiel(e,t=.22,i=1){this.ziele={[e]:1},this.will=e,this.blend=t,this.tempo_=i}lauf(e,t=.18,i="steh"){let s={},r=this.C&&hl[this.C.geh],a=r?.tempo||1.2,l=2.9,o=this.frau?9:5.8;if(e<.12)s[i]=1;else if(e<a){let c=le((e-.12)/(a*.5),0,1);s.geh=c,s[i]=1-c}else if(e<a*1.35)s.geh=1;else if(e<l){let c=(e-a*1.35)/(l-a*1.35);s.geh=1-c,s.renn=c}else{let c=le((e-l)/(o-l),0,1);s.renn=1-c,s.schnell=c}this.ziele=s,this.will=e<.12?i:"geh",this.blend=t,this.tempo_=e}misch(e){let t=this.ziele||{steh:1},i=1-Math.exp(-e*3/Math.max(.02,this.blend||.2)),s=0,r=0,a=0;for(let l in t)if(!this.akt[l]){let o=this.akt[l]=this.mix.clipAction(hl[this.C[l]]);o.w=this.neu?0:t[l],o.time=l0[l]?0:Math.random()*o.getClip().duration,o.play()}this.neu=1;for(let l in this.akt){let o=this.akt[l];if(o.w+=((t[l]||0)-o.w)*i,o.w<.004&&!t[l]&&(o.w=0),s+=o.w,l0[l]){let c=o.getClip();r+=o.w*c.tempo*c.duration,a+=o.w}}a>0&&(this.phase=((this.phase||0)+e*(this.tot?0:this.tempo_||0)/Math.max(.5,r/a))%1);for(let l in this.akt){let o=this.akt[l];if(o.enabled=o.w>0,o.setEffectiveWeight(o.w/(s||1)),l0[l]){let c=o.getClip();o.timeScale=0,o.time=(this.phase+c.phase)%1*c.duration}else o.timeScale=this.tot?.05:1}}takt(e,t=0){if(this.g.position.set(this.x,this.y,this.z),this.g.rotation.y=this.h,!this.bereit)return;this.t+=e;let i=t>55?3:t>28?2:1;if(this.acc=(this.acc||0)+e,J.frame%i===0&&(this.misch(this.acc),this.mix.update(this.acc),this.acc=0),this.mesh.castShadow=t<45&&pe.name!=="tief",this.tot){this.tot+=e;let s=le(this.tot/.55,0,1),r=s*s*(3-2*s);this.g.rotation.x=-r*1.5*(this.fall||1),this.g.position.y=this.y+.12*r,this.dreh("L_UpperArm",0,0,-.9*r),this.dreh("R_UpperArm",0,0,.9*r),this.dreh("L_Thigh",0,0,.3*r),this.dreh("Spine1",0,.2*r,0)}else this.g.rotation.x=0;if(this.zuck>0){this.zuck-=e;let s=Math.sin(le(this.zuck/.32,0,1)*Math.PI);this.dreh("Spine1",.1*s,.35*s*(this.zs||1),-.3*s),this.dreh("Head",0,0,-.25*s)}this.nach&&this.nach(e)}dreh(e,t,i,s){let r=this.b[e];r&&r.quaternion.multiply(IT.setFromEuler(PT.set(t,i,s)))}zeig(e,t,i=1){let s=this.b[e];if(!s)return;s.parent.updateWorldMatrix(!0,!1),s.updateMatrixWorld(),s.children[0].getWorldPosition(c0),s.getWorldPosition(t_),c0.sub(t_).normalize();let a=new Bt().setFromUnitVectors(c0,t),l=s.parent.getWorldQuaternion(new Bt),o=s.getWorldQuaternion(new Bt),c=l.clone().invert().multiply(a.multiply(o));s.quaternion.slerp(c,i),s.updateMatrixWorld(!0)}stirb(e=1){this.tot||(this.tot=.001,this.fall=e,this.leben=0)}weg(){this.fort=!0,d0.remove(this.g),this.mix?.stopAllAction(),this.mesh?.skeleton.dispose()}hand(e){return this.b?.R_Hand?this.b.R_Hand.getWorldPosition(e):e.set(this.x,this.y+1.2,this.z)}},p0=n=>n.c>=1&&n.c<=4||n.c===7,Sd=(n,e,t)=>{let i=e>0?n.p:[...n.p].reverse(),s=n.c===7?t*.4:t*(n.w/2+.95)-n.sh*e;return i.map((r,a)=>{let l=i[Math.max(0,a-1)],o=i[Math.min(i.length-1,a+1)],c=o[0]-l[0],h=o[1]-l[1],f=Math.hypot(c,h)||1;return[r[0]-h/f*s,r[1]+c/f*s]})};function zT(n,e,t,i=1,s=ti([1,-1])){let r=new $n(ti(Md));return r.kante=[t,i],r.s=s,r.pfad=Sd(t,i,s),r.tempo=Ve(1.05,1.55,Math.random()),r.art="passant",r.x=n,r.z=e,r.y=pt(n,e,t.br?1e6:-1e6),r.v=0,r.mut=Math.random(),r.geld=5+Math.random()*60|0,r.pause=0,Lt.push(r),r}function LT(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=Hs[i].filter(([r])=>p0(r)&&r!==e);s.length||(s=[[e,-t]]),n.kante=ti(s),n.kante[0].c===7&&(n.s=ti([1,-1])),n.pfad.push(...Sd(...n.kante,n.s))}function oh(n,e,t,i=1){for(let s of Lt)!s.tot&&s.art==="passant"&&Math.hypot(s.x-n,s.z-e)<t&&(s.angst=6+Math.random()*6*i,s.vx_=s.x-n,s.vz_=s.z-e,Math.random()<.3&&Ee.schrei(s.x,s.z,s.frau));for(let s of mt)s.art==="ki"&&Math.hypot(s.x-n,s.z-e)<t&&(s.panik=7)}var h0=0,Di={x:0,z:0};function qr(n,e,t,i,s=.32,r){let a=Math.hypot(e,t)*i,l=Math.max(1,Math.ceil(a/.15));Di.x=n.x,Di.z=n.z;for(let o=0;o<l;o++)Di.x+=e*i/l,Di.z+=t*i/l,nd(Di,s,n.y,1.7,r,.42),td(Di.x,Di.z,c=>{let h=Di.x-c.x,f=Di.z-c.z,u=Math.hypot(h,f),d=s*.8+c.r;if(u<d&&!(c.hoch&&n.y>c.hoch)){let p=u>.001?h/u:1,v=u>.001?f/u:0;Di.x+=p*(d-u),Di.z+=v*(d-u),r&&r(p,v,d-u)}});n.x=Di.x,n.z=Di.z}function l_(n,e,t,i){for(let l=Lt.length-1;l>=0;l--){let o=Lt[l],c=Math.hypot(o.x-e.x,o.z-e.z);if(o.art==="polizist"||o.art==="fest"||o.art==="helfer"||o.art==="gegner"&&!o.tot){o.takt(n,c);continue}if(o.tot){o.wurf&&(o.x+=o.wurf[0]*n,o.z+=o.wurf[1]*n,o.hoch=(o.hoch||0)+o.wurf[2]*n,o.wurf[2]-=12*n,o.hoch<0&&(o.hoch=0,o.wurf=null)),o.y=pt(o.x,o.z,o.y+.4)+(o.hoch||0),o.takt(n,c),(o.tot>25||c>110)&&(o.weg(),Lt.splice(l,1));continue}if(c>(pe.name==="tief"?75:125)){o.weg(),Lt.splice(l,1);continue}let h=o.tempo,f;if(o.angst>0){if(o.angst-=n,h=o.frau?4.2:4.8,f=Math.atan2(o.vx_,o.vz_),o.block&&(f+=o.block),o.angst<=0){let v=Zt(o.x,o.z,p0,2);v&&(o.kante=[v.k,1],o.pfad=Sd(v.k,1,o.s).slice(v.q))}}else if(o.pause>0)o.pause-=n,h=0,f=o.h;else{for(;o.pfad.length<3;)LT(o);let[v,m]=o.pfad[0];Math.hypot(v-o.x,m-o.z)<1&&(o.pfad.shift(),[v,m]=o.pfad[0],Math.random()<.035&&(o.pause=4+Math.random()*12,o.was=ti(["steh","handy","steh"]))),f=Math.atan2(v-o.x,m-o.z)}o.h=Xt(o.h+le(Xt(f-o.h),-5*n,5*n)),o.v=_t(o.v,h,5,n);let u=o.x,d=o.z;o.v>.05&&qr(o,Math.sin(o.h)*o.v,Math.cos(o.h)*o.v,n);let p=Math.hypot(o.x-u,o.z-d)/Math.max(n,.001);o.v>.8&&p<o.v*.3?(o.stau=(o.stau||0)+n,o.block=1.3,o.stau>1.5&&(o.stau=0,o.pfad.length>1&&o.pfad.shift(),o.h+=1.2)):(o.stau=0,o.block=0),o.y=_t(o.y,pt(o.x,o.z,o.y+.4),14,n),o.vi=_t(o.vi??o.v,Math.min(o.v,p),8,n),o.lauf(o.vi,.25,o.pause>0&&o.was||"steh");for(let v of mt){if(Math.abs(v.x-o.x)>5||Math.abs(v.z-o.z)>5)continue;let m=Math.sin(v.h),g=Math.cos(v.h),b=o.x-v.x,E=o.z-v.z,S=b*m+E*g,y=b*g-E*m,_=Math.hypot(v.vx,v.vz);if(Math.abs(S)<v.T.L/2+.25&&Math.abs(y)<v.T.B/2+.22)if(_>4.5){o.wurf=[v.vx*.75,v.vz*.75,Math.min(6,1.5+_*.22)],o.stirb(Math.cos(v.h-o.h)>0?-1:1),Ee.aufprall(o.x,o.z),v.vx*=.9,v.vz*=.9,i(o,v);break}else{let x=y>0?1:-1,w=v.T.B/2+.24-Math.abs(y);o.x+=g*x*w,o.z-=m*x*w}else _>6&&S>0&&S<_*.9&&Math.abs(y)<1.5&&!(o.angst>0)&&v.art==="spieler"&&(o.angst=1.6,o.vx_=g*(y>0?1:-1),o.vz_=-m*(y>0?1:-1))}o.takt(n,c)}if(h0-=n,h0>0)return;h0=.25;let s=At.nacht.value>.6?.45:1,r=pe.leute*s,a=Lt.filter(l=>l.art==="passant"&&!l.tot).length;for(let l=0;l<5&&a+l<r;l++){let o=Math.random()*6.283,c=Ve(25,pe.name==="tief"?60:100,Math.random()),h=Zt(e.x+Math.cos(o)*c,e.z+Math.sin(o)*c,p0,1);if(!h)continue;let f=ti([1,-1]),u=Sd(h.k,1,f),d=Math.min(u.length-2,h.q-1),p=Math.random(),v=Ve(u[d][0],u[d+1][0],p),m=Ve(u[d][1],u[d+1][1],p),g=Math.hypot(v-e.x,m-e.z);if(g<22||g>115||ks(v,m)===Da.haus||g<45&&(Math.sin(t)*(v-e.x)+Math.cos(t)*(m-e.z))/g>.5)continue;let b=zT(v,m,h.k,1,f);b.pfad=b.pfad.slice(d+1)}}function Ua(n,e=.3){let t=!1;for(let i of mt){let s=n.x-i.x,r=n.z-i.z;if(Math.abs(s)>8||Math.abs(r)>8||n.y>i.y+i.T.H-.2||n.y<i.y-2.5)continue;let a=Math.sin(i.h),l=Math.cos(i.h),o=s*a+r*l,c=s*l-r*a,h=i.T.B/2+e-Math.abs(c),f=i.T.L/2+e-Math.abs(o);if(h>0&&f>0)if(t=!0,h<f){let u=c<0?-1:1;n.x+=l*u*h,n.z-=a*u*h}else{let u=o<0?-1:1;n.x+=a*u*f,n.z+=l*u*f}}return t}function Xr(n,e,t,i,s,r){let a=Math.atan2(e-n.x,t-n.z),l=r!==void 0&&i<.1?r:a+(n.um>0?n.ur:0);n.um=(n.um||0)-s,n.h=Xt(n.h+le(Xt(l-n.h)*(1-Math.exp(-11*s)),-7*s,7*s)),n.v=_t(n.v,i,i<n.v?9:5,s),n.v<.04&&(n.v=0);let o=n.x,c=n.z;n.v&&qr(n,Math.sin(n.h)*n.v,Math.cos(n.h)*n.v,s),Ua(n);let h=Math.hypot(n.x-o,n.z-c)/Math.max(s,.001);n.v>1&&h<n.v*.45?(n.zah=(n.zah||0)+s)>.18&&!(n.um>0)&&(n.um=.9,n.zah=0,n.ur=n.ur||(Math.random()<.5?1.35:-1.35),Math.random()<.3&&(n.ur=-n.ur)):n.zah=0,n.y=_t(n.y,pt(n.x,n.z,n.y+.4),14,s),n.vi=_t(n.vi||0,Math.min(n.v,h),10,s),n.v<.05&&(n.vi=0),n.lauf(n.vi)}function DT(n,e,t){let i=e.joints.map(Q=>(e.nodes[Q].n||"").replace("Bip01 ","")),s=Q=>i.indexOf(Q),r=Q=>{let fe=new I().setFromMatrixPosition(t[s(Q)].clone().invert());return fe.set(fe.x,fe.z,fe.y)},a=n.attributes.position,l=Q=>a.getZ(Q),o=Q=>a.getY(Q),c=n.attributes.skinIndex,h=n.attributes.skinWeight,f=[];for(let Q=0;Q<a.count;Q++){let fe=0,Ze=0;for(let be=0;be<4;be++){let me=h.getComponent(Q,be);me>fe&&(fe=me,Ze=c.getComponent(Q,be))}f.push(i[Ze])}let u=(Q,fe,Ze)=>(Ze=le((Ze-Q)/(fe-Q),0,1),Ze*Ze*(3-2*Ze)),d=[],p=[],v=[],m=[],g=(Q,fe,Ze,be)=>{d.push(Q,Ze,fe);let me=Object.entries(be).filter(q=>q[1]>.01).sort((q,re)=>re[1]-q[1]).slice(0,4),Oe=me.reduce((q,re)=>q+re[1],0);for(let q=0;q<4;q++)v.push(me[q]?s(me[q][0]):0),m.push(me[q]?me[q][1]/Oe:0)},b=(Q,fe,Ze,be=!0)=>{for(let me=0;me<Ze-1;me++)for(let Oe=0;Oe<(be?fe:fe-1);Oe++){let q=Q+me*fe+Oe,re=Q+me*fe+(Oe+1)%fe;p.push(q,q+fe,re,re,q+fe,re+fe)}},E=r("L Calf").y,S=r("Pelvis").y,y=r("Spine1").y,_=r("Spine2").y,x=r("Neck").y,w=r("L UpperArm"),R=40,C=[];for(let Q=x+.035;Q>.1;Q-=.045)C.push(Q);C.push(.085);let P=/Spine|Pelvis|Thigh|Calf|Clavicle|Neck/,D=0;for(let[Q,fe]of C.entries()){let Ze=new Float32Array(R).fill(.05);for(let me=0;me<a.count;me++){if(!P.test(f[me])||Math.abs(l(me)-fe)>.05)continue;let Oe=a.getX(me),q=o(me),re=Math.hypot(Oe,q),oe=Math.atan2(q,Oe);if(!(Math.abs(Oe)>w.x+.035))for(let ge=-2;ge<=2;ge++){let de=((Math.round(oe/6.2832*R)+ge)%R+R)%R;Ze[de]=Math.max(Ze[de],re*(ge?.985:1))}}for(let me=0;me<3;me++){let Oe=Ze.slice();for(let q=0;q<R;q++)Ze[q]=Math.max(Oe[q],(Oe[(q+1)%R]+Oe[(q+R-1)%R])/2)}let be=le((S+.1-fe)/S,0,1);for(let me=0;me<R;me++){let Oe=me/R*6.2832,q=Math.cos(Oe),re=Math.sin(Oe),oe=Ze[me]+.016+.012*u(1.4,1.2,fe);if(fe<S+.1){let Be=1/Math.sqrt((q/Ve(.2,.245,be))**2+(re/Ve(.15,.2,be))**2);oe=Math.max(oe,Be)+Math.sin(Oe*9+1)*.011*be+Math.sin(Oe*5)*.008*be}let ge={},de=u(-.75,.75,q);if(fe>_){let Be=u(x-.03,x+.03,fe);ge.Neck=Be,ge.Spine2=1-Be;let Te=u(.13,.2,Math.abs(oe*q))*u(1.3,1.42,fe)*.55;ge[q>0?"L Clavicle":"R Clavicle"]=Te}else if(fe>y){let Be=(fe-y)/(_-y);ge.Spine2=Be,ge.Spine1=1-Be}else if(fe>S+.04){let Be=(fe-S-.04)/(y-S-.04);ge.Spine1=Be*.8,ge.Spine=.3,ge.Pelvis=1-Be}else{let Be=u(S+.04,S-.28,fe),Te=u(E+.08,E-.3,fe)*.62;ge.Pelvis=1-Be+.12*(1-Te),ge["L Thigh"]=Be*de*(1-Te),ge["R Thigh"]=Be*(1-de)*(1-Te),ge["L Calf"]=Be*de*Te,ge["R Calf"]=Be*(1-de)*Te}g(oe*q,fe,oe*re,ge)}}b(0,R,C.length),D=d.length/3;for(let Q of["L","R"]){let fe=r(Q+" UpperArm"),Ze=r(Q+" Forearm"),be=r(Q+" Hand"),me=Ze.clone().sub(fe).normalize(),Oe=be.clone().sub(Ze).normalize(),q=16,re=15,oe=d.length/3,ge=fe.clone().addScaledVector(me,-.07);for(let de=0;de<re;de++){let Be=de/(re-1),Te=ge.distanceTo(Ze),St=Ze.distanceTo(be)-.015,xt=Be*(Te+St),Ut=xt>Te,B=Ut?Ze.clone().addScaledVector(Oe,xt-Te):ge.clone().addScaledVector(me,xt),cn=me.clone().lerp(Oe,u(Te-.08,Te+.08,xt)).normalize(),Mt=new I(0,0,1).addScaledVector(cn,-cn.z).normalize(),$t=cn.clone().cross(Mt),Me=Ve(.088,.066,u(0,.7,Be))+.02*u(.7,1,Be),Qt=u(Te-.06,Te+.06,xt),nt=u(.1,0,xt);for(let at=0;at<q;at++){let L=at/q*6.2832*1,T=B.clone().addScaledVector(Mt,Math.cos(L)*Me).addScaledVector($t,Math.sin(L)*Me);g(T.x,T.y,T.z,{[Q+" UpperArm"]:(1-Qt)*(1-.45*nt),[Q+" Forearm"]:Qt,[Q+" Clavicle"]:.45*nt*(1-Qt)})}}b(oe,q,re)}let z=(Q,fe,Ze,be)=>{let me=new ht;return me.setAttribute("position",new Qe(Q,3)),me.setAttribute("skinIndex",new Pr(Ze,4)),me.setAttribute("skinWeight",new Qe(be,4)),me.setIndex(fe),me.computeVertexNormals(),me},N=new st({color:16184558,roughness:.88,side:Gt,envMapIntensity:.75}),U=[[z(d,p,v,m),N]];d.length=p.length=v.length=m.length=0;let G=0,H=0,K=9,O=-9,Y=r("Head");for(let Q=0;Q<a.count;Q++)f[Q]==="Head"&&l(Q)>Y.y+.08&&(G=Math.max(G,l(Q)),H=Math.max(H,Math.abs(a.getX(Q))),K=Math.min(K,o(Q)),O=Math.max(O,o(Q)));let ie=(K+O)/2,xe=(O-K)/2+.014,He=Math.min(H,.1)+.014,Z=G+.014,_e=Z-.092,Fe=49,$e=18;for(let Q=0;Q<$e;Q++)for(let fe=0;fe<Fe;fe++){let Ze=fe/(Fe-1)*6.2832-Math.PI,be=Math.abs(Ze),me=u(.78,1.12,be),Oe=Q/($e-1),q=Ve(_e-.004,w.y-.03-.09*u(2,3.14,be),me),re,oe;if(Oe<.5){let Te=Oe/.5*Math.PI/2;oe=Math.sin(Te),re=Z-(1-Math.cos(Te))*(Z-_e)}else{let Te=(Oe-.5)/.5;re=Ve(_e,q,Te),oe=1+me*(.1*Te+.75*u(.35,1,Te))+Math.sin(Ze*11)*.025*Te*me}let ge=Math.sin(Ze)*He*oe,de=ie-Math.cos(Ze)*xe*Ve(1,oe,be>1.57?.55:.3),Be=u(_e-.08,w.y+.02,re);g(ge,re,de,{Head:1-Be*.85,Spine2:Be*.85})}b(0,Fe,$e,!1),U.push([z(d,p,v,m),N]),d.length=p.length=v.length=m.length=0;for(let[Q,fe]of[[0,.004],[1,.021]]){let Ze=d.length/3;for(let be=0;be<40;be++)for(let me=0;me<8;me++){let Oe=be/40*6.2832,q=me/8*6.2832,re=1.05,oe=.0085,ge=Math.sin(Oe)*(He*re+Math.cos(q)*oe),de=ie-Math.cos(Oe)*(xe*re+Math.cos(q)*oe);g(ge,_e+.012+fe+Math.cos(Oe)*.012+Math.sin(q)*oe,de,{Head:1})}for(let be=0;be<40;be++)for(let me=0;me<8;me++){let Oe=Ze+be*8+me,q=Ze+(be+1)%40*8+me,re=Ze+be*8+(me+1)%8,oe=Ze+(be+1)%40*8+(me+1)%8;p.push(Oe,q,re,re,q,oe)}}return U.push([z(d,p,v,m),new st({color:789517,roughness:.6,side:Gt})]),U}var xd=new I,Wr=new I,vd=new I,Fa=new I,rh=new I,n_=new I,u0=new I,_d=new I,f0=new I,yd=new I,i_=new Xe,s_=new Bt,r_=new Bt;function a_(n,e,t,i){let s=n.b;s[e+"_UpperArm"].updateWorldMatrix(!0,!0),s[e+"_UpperArm"].getWorldPosition(xd),s[e+"_Forearm"].getWorldPosition(Wr),s[e+"_Hand"].getWorldPosition(vd);let r=xd.distanceTo(Wr),a=Wr.distanceTo(vd);Fa.copy(t).sub(xd);let l=le(Fa.length(),.12,(r+a)*.995);Fa.normalize(),n_.copy(xd).addScaledVector(Fa,l);let o=le((r*r+l*l-a*a)/(2*r*l),-1,1);rh.copy(i).multiplyScalar(.55),rh.y-=1,rh.addScaledVector(Fa,-rh.dot(Fa)).normalize(),vd.copy(Fa).multiplyScalar(o).addScaledVector(rh,Math.sqrt(1-o*o)),n.zeig(e+"_UpperArm",vd.clone()),s[e+"_Forearm"].updateWorldMatrix(!0,!0),s[e+"_Forearm"].getWorldPosition(Wr),n.zeig(e+"_Forearm",n_.clone().sub(Wr).normalize())}function lh(n,e,t){let i=n.b,s=e.muendung>.3;i.R_UpperArm.updateWorldMatrix(!0,!1),i.L_UpperArm.updateWorldMatrix(!0,!1),i.R_UpperArm.getWorldPosition(_d),i.L_UpperArm.getWorldPosition(Wr),u0.copy(_d).sub(Wr).setY(0).normalize(),_d.add(Wr).multiplyScalar(.5);let r=u0.clone(),a=u0.clone().negate(),l=_d.clone().addScaledVector(t,s?.27:.43).addScaledVector(r,s?.12:.035);l.y+=s?.03:.07,a_(n,"R",l,r),i.R_Hand.updateWorldMatrix(!0,!1),yd.set(0,1,0),f0.crossVectors(yd,t).normalize(),yd.crossVectors(t,f0),i_.makeBasis(f0,yd,t),s_.setFromRotationMatrix(i_),i.R_Hand.getWorldQuaternion(r_),e.quaternion.copy(r_.invert().multiply(s_)),e.updateWorldMatrix(!0,!1),e.localToWorld(l.set(0,s?.03:-.03,s?.16:-.06)),a_(n,"L",l,a);for(let o in i)/^[RL]_Finger/.test(o)&&i[o].rotateZ(-.62)}var ul=n=>n&&n.rotation.set(0,1.57,1.57),_n=(n,e,t,i,s,r,a,l,o=0)=>{let c=new et(new sn(t,i,s),e);return c.position.set(r,a,l),c.rotation.x=o,n.add(c),c},cl=(n,e,t,i,s,r,a,l)=>{let o=new et(new ln(i,t,s,14).rotateX(Math.PI/2),e);return o.position.set(r,a,l),n.add(o),o},Mi=new st({color:1776928,roughness:.32,metalness:.85}),_s=new st({color:1316118,roughness:.75,metalness:.1}),c_=new kn({color:0});function ch(){let n=new qt,e=new qt;n.add(e),n.schlitten=e,n.muendung=.185,_n(e,Mi,.027,.03,.185,0,.066,.085),_n(e,Mi,.004,.008,.008,0,.085,.168),_n(e,Mi,.018,.009,.01,0,.085,0);for(let t=0;t<5;t++)_n(e,_s,.0285,.022,.0025,0,.066,.006+t*.007);return _n(n,_s,.025,.022,.165,0,.042,.085),_n(n,_s,.028,.115,.046,0,-.012,.018,.22),_n(n,_s,.006,.004,.05,0,.004,.068),_n(n,_s,.006,.028,.004,0,.018,.092),_n(n,Mi,.005,.018,.005,0,.02,.062,-.3),cl(n,c_,.0055,.0055,.004,0,.066,.178),n}function h_(){let n=new qt,e=new qt;n.add(e),n.schlitten=e,n.muendung=.43,_n(n,Mi,.036,.058,.25,0,.07,.05),_n(n,_s,.042,.05,.15,0,.066,.24),cl(n,Mi,.009,.009,.13,0,.072,.36),cl(n,c_,.006,.006,.004,0,.072,.426),_n(n,_s,.03,.11,.046,0,-.01,0,.22);let t=_n(n,Mi,.023,.17,.042,0,-.045,.13,-.14);return t.position.z=.14,_n(n,_s,.024,.03,.2,0,.06,-.17),_n(n,_s,.032,.11,.022,0,.03,-.27),_n(n,Mi,.008,.03,.012,0,.11,.3),_n(n,Mi,.02,.022,.03,0,.108,-.04),_n(e,Mi,.012,.012,.03,.024,.085,.16),n}function m0(){let n=new qt,e=new st({color:7028511,roughness:.6}),t=new st({color:4870704,roughness:.55,metalness:.2});cl(n,Mi,.021,.021,.98,0,0,.02),cl(n,e,.034,.034,.3,0,0,-.06),cl(n,Mi,.062,.024,.15,0,0,-.53);for(let r of[.13,.3]){let a=_n(n,r<.2?e:_s,.026,.11,.036,0,-.075,r,.15);a.name="griff"}_n(n,Mi,.012,.06,.012,-.03,.045,.24),_n(n,_s,.035,.04,.11,-.05,.055,.1);let i=n.kopf=new qt,s=[[0,.34],[.012,.335],[.026,.27],[.043,.17],[.043,.13],[.02,.03],[.019,0],[0,0]].map(r=>new se(...r));return i.add(new et(new xa(s,20).rotateX(Math.PI/2),t)),i.position.z=.5,n.add(i),n.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),n.muendung=.86,n}function u_(){let n=m0().kopf;n.position.set(0,0,0);let e=new qt;e.add(n);for(let t=0;t<4;t++){let i=_n(e,Mi,.003,.09,.07,0,0,-.06);i.rotation.z=t*Math.PI/4}return e}var m_=pe.name==="tief"?350:1400,Ba,NT=0,Td=[],Ms,hh=[],gr,ys,mr,f_=0,g_=36,v0=pe.name==="tief"?40:160,d_=new Xe,wd=new Bt,Ed=new I,g0=new I(1,1,1),x0=new I(0,0,1),FT=new Mn;function x_(n){let e=new ht;for(let[c,h]of[["position",3],["vel",3],["far",4],["dat",4]])e.setAttribute(c,new vt(new Float32Array(m_*h),h).setUsage(Bc));e.attributes.dat.array.fill(-99);let t=vn(xn(128,128,c=>{for(let h=0;h<46;h++){let f=Math.random()*6.283,u=Math.sqrt(Math.random())*34,d=12+Math.random()*16,p=64+Math.cos(f)*u,v=64+Math.sin(f)*u,m=205+Math.random()*50|0,g=c.createRadialGradient(p,v,0,p,v,d);g.addColorStop(0,`rgba(${m},${m},${m},.34)`),g.addColorStop(1,`rgba(${m},${m},${m},0)`),c.fillStyle=g,c.fillRect(0,0,128,128)}}));Ba=new ma(e,new pn({uniforms:{t:{value:t},z:At.zeit,h:{value:innerHeight},tag:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 vel; attribute vec4 far; attribute vec4 dat; uniform float z,h; varying vec4 vF; void main(){ float a=z-dat.x,l=a/dat.y; if(l<0.||l>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;} vec3 p=position+vel*(1.-exp(-a*1.5))/1.5+vec3(0.,dat.w*a*a*.5,0.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(300.,dat.z*(.5+l*1.6)*h/-m.z); vF=vec4(far.rgb,far.a*(1.-l)*min(1.,l*12.+.3)); }",fragmentShader:"uniform sampler2D t; uniform float tag; varying vec4 vF; void main(){ vec4 c=texture2D(t,gl_PointCoord); gl_FragColor=vec4(vF.rgb*(max(max(vF.r,vF.g),vF.b)>1.?1.:tag),vF.a*c.a); }"})),Ba.frustumCulled=!1,Ba.renderOrder=5,n.add(Ba);let i=new zr({color:16769696,transparent:!0,opacity:.55});for(let c=0;c<12;c++){let h=new Lo(new ht().setAttribute("position",new vt(new Float32Array(6),3)),i);h.frustumCulled=!1,h.visible=!1,n.add(h),Td.push(h)}Ms=new Is(16756832,0,26,1.6),n.add(Ms);let s=c=>vn(xn(128,128,h=>{h.translate(64,64),h.globalCompositeOperation="lighter";let f=5+c;for(let d=0;d<f;d++){let p=30+Math.random()*32,v=5+Math.random()*6;h.save(),h.rotate(d/f*6.283+Math.random()*.5);let m=h.createLinearGradient(0,0,p,0);m.addColorStop(0,"rgba(255,240,200,.95)"),m.addColorStop(.35,"rgba(255,170,60,.7)"),m.addColorStop(1,"rgba(255,80,10,0)"),h.fillStyle=m,h.beginPath(),h.moveTo(0,-v),h.quadraticCurveTo(p*.5,-v*.8,p,0),h.quadraticCurveTo(p*.5,v*.8,0,v),h.fill(),h.restore()}let u=h.createRadialGradient(0,0,0,0,0,26);u.addColorStop(0,"rgba(255,255,245,1)"),u.addColorStop(.4,"rgba(255,215,130,.8)"),u.addColorStop(1,"rgba(255,120,20,0)"),h.fillStyle=u,h.fillRect(-64,-64,128,128)})),r=vn(xn(128,48,c=>{for(let h=0;h<9;h++){let f=60+Math.random()*64,u=24+(Math.random()-.5)*13,d=4+Math.random()*7,p=c.createLinearGradient(0,0,f,0);p.addColorStop(0,"rgba(255,245,215,.8)"),p.addColorStop(.4,"rgba(255,165,55,.55)"),p.addColorStop(1,"rgba(255,70,10,0)"),c.fillStyle=p,c.beginPath(),c.moveTo(0,24-d),c.quadraticCurveTo(f*.4,u-d,f,u),c.quadraticCurveTo(f*.4,u+d,0,24+d),c.fill()}})),a={transparent:!0,depthWrite:!1,blending:ir,side:Gt,fog:!1},l=new dn(1,.36).translate(.5,0,0).rotateY(-Math.PI/2);for(let c=0;c<6;c++){let h=new qt,f=new Kl(new Io({map:s(c%3),color:new Pe(5,4.2,3.2),...a,side:Ps})),u=new kn({map:r,color:new Pe(4.5,3.6,2.6),...a}),d=new et(l,u),p=new et(l,u);p.rotation.z=Math.PI/2,h.add(f,d,p),h.visible=!1,h.renderOrder=6,h.s=f,n.add(h),hh.push(h)}gr=new nn(new ln(.0055,.0055,.021,8),new st({color:13211183,metalness:.95,roughness:.28}),g_),gr.frustumCulled=!1,gr.count=0,gr.castShadow=!1,n.add(gr),ys=[];let o=vn(xn(64,64,c=>{c.translate(32,32),c.fillStyle="rgba(196,188,174,.85)",c.beginPath();for(let f=0;f<22;f++){let u=11+Math.random()*15,d=f/22*6.283;c[f?"lineTo":"moveTo"](Math.cos(d)*u,Math.sin(d)*u)}c.fill();let h=c.createRadialGradient(0,0,1,0,0,13);h.addColorStop(0,"rgba(4,4,4,1)"),h.addColorStop(.5,"rgba(20,18,16,.95)"),h.addColorStop(1,"rgba(60,54,48,0)"),c.fillStyle=h,c.fillRect(-32,-32,64,64),c.strokeStyle="rgba(40,36,32,.55)";for(let f=0;f<6;f++){let u=Math.random()*6.283,d=16+Math.random()*14;c.beginPath(),c.moveTo(Math.cos(u)*8,Math.sin(u)*8),c.lineTo(Math.cos(u+.2)*d,Math.sin(u+.2)*d),c.stroke()}}));mr=new nn(new dn(.13,.13),new st({map:o,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-6}),v0),mr.count=0,mr.frustumCulled=!1,mr.receiveShadow=!0,mr.renderOrder=2,n.add(mr)}function In(n,e,t,i={}){let s=Ba.geometry.attributes;for(let r=0;r<(i.n||1);r++){let a=NT++%m_,l=i.s||1;s.position.setXYZ(a,n,e,t),s.vel.setXYZ(a,(i.vx||0)+(Math.random()-.5)*l,(i.vy||0)+(Math.random()-.2)*l,(i.vz||0)+(Math.random()-.5)*l),s.far.setXYZW(a,...i.c||[.5,.5,.5],i.a??.5),s.dat.setXYZW(a,At.zeit.value,(i.t||1)*(.7+Math.random()*.6),i.g||.3,i.f||0)}for(let r of["position","vel","far","dat"])s[r].needsUpdate=!0}var p_=n=>{let e=n.userData,t=n.geometry.attributes.position,i=Math.min(e.L,e.s+5);t.setXYZ(0,e.a.x+e.r.x*e.s,e.a.y+e.r.y*e.s,e.a.z+e.r.z*e.s),t.setXYZ(1,e.a.x+e.r.x*i,e.a.y+e.r.y*i,e.a.z+e.r.z*i),t.needsUpdate=!0},Dt={rauch:(n,e,t,i=1)=>In(n,e,t,{c:[.16,.16,.17],a:.5,t:2.6,g:1.1*i,vy:1.6,s:.7}),feuer:(n,e,t,i=1)=>In(n,e,t,{c:[4,1.5,.3],a:.8,t:.55,g:.7*i,vy:1.8,s:1}),funken:(n,e,t,i=6)=>In(n,e,t,{n:i,c:[5,3,1],a:1,t:.35,g:.05,s:7,f:-9}),staub:(n,e,t,i=[.55,.5,.42],s=1)=>In(n,e,t,{n:s,c:i,a:.3,t:1.1,g:.6,s:.9,vy:.4}),blut:(n,e,t)=>In(n,e,t,{n:7,c:[.35,.01,.01],a:.85,t:.5,g:.09,s:2.6,f:-9}),reifen:(n,e,t)=>In(n,e,t,{c:[.72,.72,.74],a:.22,t:1.3,g:.75,s:.8,vy:.5}),knall:(n,e,t)=>{let i=pe.name==="tief"?.5:1;In(n,e+1.2,t,{n:3,c:[9,7,4.5],a:1,t:.13,g:4.2,s:.3});for(let s=0;s<34*i;s++){let r=Math.random()*6.283,a=Math.random(),l=3+Math.random()*9;In(n,e+.6,t,{c:[3.6+Math.random()*1.6,1.1+Math.random()*.7,.12],a:.9,t:.5+Math.random()*.5,g:1+Math.random()*1.3,s:1,vx:Math.cos(r)*l*(1-a*.6),vy:1+a*6.5,vz:Math.sin(r)*l*(1-a*.6)})}for(let s=0;s<40*i;s++){let r=Math.random()*6.283,a=Math.random()*3.4,l=.035+Math.random()*.09;In(n,e+.8+Math.random(),t,{c:[l,l,l*1.04],a:.9,t:3.4+Math.random()*3.4,g:1.9+Math.random()*2,s:1.2,vx:Math.cos(r)*a,vy:2+Math.random()*4.6,vz:Math.sin(r)*a,f:.25})}for(let s=0;s<22*i;s++){let r=s/22*6.283;In(n+Math.cos(r),e+.25,t+Math.sin(r),{c:[.5,.46,.4],a:.34,t:1.3,g:1.1,s:.5,vx:Math.cos(r)*11,vy:.5,vz:Math.sin(r)*11})}In(n,e+.8,t,{n:26*i,c:[.05,.045,.04],a:1,t:1.5,g:.07,s:13,vy:7,f:-9}),Dt.funken(n,e+1,t,45*i),Ms.position.set(n,e+4,t),Ms.intensity=420,Ms.userData.k=5},folge:n=>{for(let e of hh)e.visible&&e.an===n&&(n.updateWorldMatrix(!0,!1),n.localToWorld(e.position.set(0,.066,n.muendung)),n.getWorldQuaternion(e.quaternion))},blitz:(n,e,t,i,s=1,r=null)=>{Ms.position.set(n,e,t),Ms.intensity=15*s,Ms.userData.k=34;let a=hh.find(o=>!o.visible)||hh[0];a.an=r,a.position.set(n,e,t);let l=(.75+Math.random()*.5)*s;a.s.scale.setScalar(.25*l),a.s.material.rotation=Math.random()*6.283;for(let o=1;o<3;o++)a.children[o].visible=!!i;if(i){a.quaternion.setFromUnitVectors(x0,Ed.copy(i).normalize());for(let o=1;o<3;o++)a.children[o].scale.set(.42*l,.42*l,.36*l);In(n+i.x*.15,e+i.y*.15,t+i.z*.15,{n:3,c:[.62,.61,.6],a:.2,t:.75,g:.13*s,s:.35,vx:i.x*1.7,vy:i.y*1.7+.35,vz:i.z*1.7}),In(n,e,t,{n:4,c:[6,3.4,1],a:1,t:.1,g:.022,s:2.4,vx:i.x*9,vy:i.y*9,vz:i.z*9})}a.visible=!0,a.t=.042},huelse:(n,e,t,i)=>{let s=2+Math.random()*1.1,r={x:n,y:e,z:t,vx:-Math.cos(i)*s+(Math.random()-.5)*.5,vy:1.6+Math.random()*.8,vz:Math.sin(i)*s+(Math.random()-.5)*.5,r:Math.random()*6,w:18+Math.random()*16,h:Math.random()*6,t:0};ys.push(r),ys.length>g_&&ys.shift()},loch:(n,e,t,i)=>{let s=f_++%v0;wd.setFromUnitVectors(x0,Ed.set(e,t,i)),wd.multiply(new Bt().setFromAxisAngle(x0,Math.random()*6.283));let r=.75+Math.random()*.5;mr.setMatrixAt(s,d_.compose(Ed.set(n.x+e*.012,n.y+t*.012,n.z+i*.012),wd,g0.set(r,r,r))),g0.set(1,1,1),mr.count=Math.min(f_,v0),mr.instanceMatrix.needsUpdate=!0},splitter:(n,e,t,i,s)=>{In(n.x,n.y,n.z,{n:7,c:s,a:1,t:.55,g:.028,s:2.2,f:-9,vx:e*2.2,vy:t*2.2+.9,vz:i*2.2}),In(n.x,n.y,n.z,{n:3,c:s.map(r=>r*1.25),a:.34,t:.9,g:.28,s:.5,vx:e*.9,vy:t*.9+.3,vz:i*.9})},schweif:(n,e,t)=>{In(n,e,t,{c:[.78,.77,.75],a:.5,t:2.4,g:.5,s:.5,vy:.3}),In(n,e,t,{c:[6,2.6,.7],a:.95,t:.12,g:.3,s:.3})},rueckstoss:(n,e,t,i)=>{for(let s=0;s<16;s++){let r=4+Math.random()*9;In(n,e,t,{c:s<5?[5,2.2,.6]:[.74,.73,.71],a:s<5?.8:.42,t:s<5?.18:1.7,g:s<5?.4:.8,s:1.6,vx:i.x*r,vy:i.y*r,vz:i.z*r})}},spur:(n,e)=>{let t=Td.find(s=>!s.visible)||Td[0],i=t.userData;i.a=(i.a||new I).copy(n),i.L=n.distanceTo(e),!(i.L<3)&&(i.r=(i.r||new I).copy(e).sub(n).divideScalar(i.L),i.s=1,t.visible=!0,p_(t))},takt(n,e){Ba.material.uniforms.tag.value=e,Ba.material.uniforms.h.value=innerHeight*.9,Ms.intensity>.01&&(Ms.intensity*=Math.exp(-n*(Ms.userData.k||10)));for(let t of Td)t.visible&&(t.userData.s+=330*n,t.userData.s>t.userData.L?t.visible=!1:p_(t));for(let t of hh)t.visible&&(t.t-=n)<0&&(t.visible=!1);if(ys.length){for(let t of ys)if(t.t+=n,!t.ruht){t.vy-=9.8*n,t.x+=t.vx*n,t.y+=t.vy*n,t.z+=t.vz*n,t.r+=t.w*n;let i=pt(t.x,t.z,t.y+1)+.007;t.y<i&&(t.y=i,t.auf||Ee.huelse(t.x,t.z),t.auf=(t.auf||0)+1,t.vy*=-.38,t.vx*=.5,t.vz*=.5,t.w*=.45,t.auf>3&&(t.ruht=!0,t.r=Math.PI/2))}for(;ys.length&&ys[0].t>25;)ys.shift();ys.forEach((t,i)=>gr.setMatrixAt(i,d_.compose(Ed.set(t.x,t.y,t.z),wd.setFromEuler(FT.set(t.r,t.h,0,"YXZ")),g0))),gr.count=ys.length,gr.instanceMatrix.needsUpdate=!0}else gr.count=0}};function fl(n,e){let t=new ln(1,1,1,28,1,!0).translate(0,.5,0),i=vn(xn(8,128,r=>{let a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,.9)"),r.fillStyle=a,r.fillRect(0,0,8,128)})),s=new et(t,new kn({map:i,color:e,transparent:!0,side:Gt,depthWrite:!1,fog:!1,opacity:.75}));return s.renderOrder=4,n.add(s),s}var Fi=[],M0=[],b0=[],S0=[],Ni=5,fi=7.6,Wn=2.3,ka=.36,Zi={N:Ni,WL:fi,B:Wn,BODEN:ka},UT={1:"#80502a",2:"#a4794f",3:"#2f4a94",6:"#0072bc",8:"#f29bb5",10:"#ffd200",11:"#e3051b",12:"#0a7c5a",14:"#f07d00",15:"#00963f",16:"#a2c617",17:"#00a0e3",21:"#0f8a7a"},y_=new Set(["10","11","17"]);function $i(n,e,t={}){let i=n.p,s=i.length;e=le(e,0,n.L-.01)/n.st;let r=Math.min(s-2,e|0),a=e-r;return t.x=Ve(i[r][0],i[r+1][0],a),t.z=Ve(i[r][1],i[r+1][1],a),t.y=Ve(i[r][2],i[r+1][2],a),t}function BT(n,e){let t=e?"gelb":"gruen",i=[],s=n===0?1:n===Ni-1?-1:0,r=fi-.35,a=r/2,l=[1.7,-1.7];for(let o of[1,-1]){let c=o*Wn/2,h=-a,f=[];for(let u of[...l].sort((d,p)=>d-p))f.push([h,u-.68]),h=u+.68;f.push([h,a]);for(let[u,d]of f)i.push(ve(.06,.72,d-u,c,.66,(u+d)/2,t),ve(.05,.3,d-u,c,2.55,(u+d)/2,t),ve(.055,.08,d-u,c,1.06,(u+d)/2,"schwarz")),i.push(ve(.06,1.35,.07,c,1.74,u+.035,"schwarz"),ve(.06,1.35,.07,c,1.74,d-.035,"schwarz"));for(let u of l)i.push(ve(.06,.35,1.36,c,2.53,u,"schwarz"));i.push(ve(.08,.26,r-.8,o*(Wn/2-.08),.3,0,"schwarz"))}i.push(ve(Wn-.04,.08,r,0,ka-.04,0,"boden"),ve(Wn,.1,r,0,2.76,0,"innen"),ve(Wn-.35,.32,r-1.4,0,2.96,0,"grau"),ve(1.4,.3,2,0,.2,0,"dunkel")),i.push(ve(.1,.04,r-.5,.55,2.69,0,"weiss"),ve(.1,.04,r-.5,-.55,2.69,0,"weiss"));for(let o of s?[0*s,-2.9*s]:[2.95,0,-2.95])for(let c of[.78,-.78])i.push(ve(.46,.09,.44,c,ka+.44,o,"polster"),ve(.46,.62,.08,c,ka+.8,o-.24,"polster"),ve(.36,.4,.34,c,ka+.2,o,"grau"));for(let o of[.95,-.95])for(let c of[.52,-.52])i.push(ve(.035,2.3,.035,c,1.54,o,"stange"));for(let o of[.52,-.52])i.push(ve(.03,.03,r-.8,o,2.3,0,"stange"));if(s){let o=s*a;i.push(ve(Wn,.78,.5,0,.68,o+s*.22,t),ve(Wn-.1,.3,.5,0,2.55,o+s*.1,t),ve(Wn-.3,.2,.04,0,2.5,o+s*.37,"anzeige"),ve(1.9,.1,.08,0,.45,o+s*.5,"schwarz"));for(let c of[.85,-.85])i.push(ve(.34,.12,.05,c,.82,o+s*.48,s>0?"schein":"rueck"),ve(.08,1.4,.1,c*1.3,1.75,o+s*.3,"schwarz"));i.push(ve(Wn-.1,2,.05,0,1.6,o-s*.95,"grau"))}else for(let o of[1,-1])for(let c of[1,-1])i.push(ve(.04,2.35,.4,c*(Wn/2-.06),1.55,o*(a+.17),"schwarz"));return s||i.push(ve(Wn-.2,.05,fi,0,2.74,0,"schwarz"),ve(1.6,.05,fi,0,ka-.03,0,"boden")),n===2&&i.push(ve(.06,1.5,.06,0,3.75,.4,"schwarz",0,.7),ve(1.6,.06,.1,0,4.4,.95,"schwarz")),oi(i)}var kT=new st({color:10467003,roughness:.04,metalness:.3,transparent:!0,opacity:.28,side:Gt,depthWrite:!1});function OT(n){let e=[],t=(fi-.35)/2;for(let s of[1,-1]){let r=-t;for(let a of[-1.7,1.7])e.push(new dn(a-.68-r,1.35).rotateY(Math.PI/2).translate(s*Wn/2,1.74,(r+a-.68)/2)),r=a+.68;e.push(new dn(t-r,1.35).rotateY(Math.PI/2).translate(s*Wn/2,1.74,(r+t)/2))}let i=n===0?1:n===Ni-1?-1:0;return i&&e.push(new dn(Wn-.1,1.42).rotateX(i>0?-.12:.12).translate(0,1.76,i*(t+.36))),oi(e)}var HT={},M_=n=>HT[n]||=new kn({map:vn(xn(128,64,(e,t,i)=>{e.fillStyle="#0a0a0a",e.fillRect(0,0,t,i),e.fillStyle="#ffb02e",e.font="bold 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+4)}))});function b_(n,e){for(let o of Ue.tram){let c=0,h=o.p;for(let u=1;u<h.length;u++)c+=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]);o.st=6,o.L=(h.length-1)*6,M0.push(o);let f=Math.max(1,Math.round(o.L/1500));for(let u=0;u<f;u++)b0.push({l:o,nr:o.nr,s:60+(u+.37*(+o.nr%3))*o.L/f%(o.L-80),v:8,halt:0,tuer:0,w:null,art:"tram",T:null,x:0,z:0,k:u})}let t=new dn(.64,2),i=new st({color:1915445,roughness:.1,metalness:.4,transparent:!0,opacity:.55,side:Gt}),s=new dn(.5,.25),r=pe.name==="tief"?3:pe.name==="mittel"?5:7,a=[];for(let o=0;o<Ni;o++)a.push(OT(o));for(let o of[!1,!0]){let c=[];for(let h=0;h<Ni;h++)c.push(BT(h,o)),Jc(c[h],1).setXYZW(0,.8,0,0,0);for(let h=0;h<r;h++){let f={gelb:o,w:[],t:null,sch:[]};for(let u=0;u<Ni;u++){let d=new qt,p=new nn(c[u],e,1);p.setMatrixAt(0,new Xe),p.setColorAt(0,new Pe("#fff")),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1;let v=new et(a[u],kT);v.renderOrder=3,d.add(p,v),d.tueren=[],d.visible=!1;for(let m of[1,-1])for(let g of[1.7,-1.7])for(let b of[1,-1]){let E=new et(t,i);E.rotation.y=Math.PI/2,E.position.set(m*(Wn/2+.02),1.36,g+b*.33),E.userData={x:m,z:g+b*.33,e:b},d.add(E),d.tueren.push(E)}if(u===0||u===Ni-1){let m=new et(s,M_("6")),g=u===0?1:-1;m.position.set(0,2.5,g*(fi/2+.24)),g<0&&(m.rotation.y=Math.PI),d.add(m),f.sch.push(m)}n.add(d),f.w.push(d)}S0.push(f)}}let l=new Map;for(let o of M0)for(let[c,h]of o.halt){let f=$i(o,h),u=$i(o,h+4),d=u.x-f.x,p=u.z-f.z,v=Math.hypot(d,p)||1,m=Math.round(f.x/9)+":"+Math.round(f.z/9),g=l.get(m);g||l.set(m,g={n:c,x:f.x-p/v*2.5,z:f.z+d/v*2.5,h:Math.atan2(d,p),y:f.y,L:new Set}),g.L.add(o.nr)}Ue.halte=[...l.values()];for(let o of Ue.halte)tl({x:o.x,z:o.z,r:.1,fest:!0})}var _0=new Map,GT=new ln(.04,.04,2.8).translate(0,1.4,0),VT=new st({color:7829367,metalness:.6,roughness:.4}),WT=new sn(2.1,.5,.05);function S_(n){for(let e of Ue.halte){let t=Math.hypot(e.x-n.x,e.z-n.z),i=_0.get(e);if(t<110&&!i){let s=vn(xn(512,128,(l,o,c)=>{l.fillStyle="#f4f4f2",l.fillRect(0,0,o,c),l.fillStyle="#111",l.textBaseline="middle",l.font=`bold ${e.n.length>16?38:50}px Arial`,l.fillText(e.n,14,38,o-28);let h=14;for(let f of e.L)l.fillStyle=UT[f]||"#0c7a43",l.fillRect(h,74,58,44),l.fillStyle="#fff",l.font="bold 34px Arial",l.textAlign="center",l.fillText(f,h+29,98),l.textAlign="left",h+=66})),r=new qt,a=new et(WT,new st({map:s,roughness:.5}));a.position.y=2.5,r.add(a,new et(GT,VT)),r.position.set(e.x,pt(e.x,e.z,e.y+1),e.z),r.rotation.y=e.h,Ue.gruppe.add(r),_0.set(e,r)}else i&&t>140&&(Ue.gruppe.remove(i),i.children[0].material.map.dispose(),i.children[0].material.dispose(),_0.delete(e))}}var ui={},v_={},qT={},__={},w_=(n,e)=>{e.t=n,n.w=e.w,n.z_=e;for(let t of e.sch)t.material=M_(n.nr);for(let t of e.w)t.visible=!0;Fi.push(n)},y0=n=>{for(let t of n.w)t.visible=!1;n.z_.t=null,n.w=n.z_=null;let e=Fi.indexOf(n);e>=0&&Fi.splice(e,1)},w0=n=>{let e=n.l.halt;return e.length?e[Math.min(e.length-1,Math.max(0,e.findIndex(t=>t[1]>n.s)))][0]:""},Ad=0;function E_(n,e,t,i){let s=pe.name==="tief"?260:620;Ad-=n;for(let r of b0){let a=r.l;if(!r.w){if(r.s+=6.2*n,r.s>a.L-4&&(r.s=Ni*fi+4,r.letzter=null),Ad<=0){$i(a,r.s,ui),r.x=ui.x,r.z=ui.z;let c=Math.hypot(ui.x-e.x,ui.z-e.z);if(c<s&&(c>150||!J.t||J.t<3)&&!Fi.some(h=>Math.hypot(h.x-r.x,h.z-r.z)<62)){let h=S0.find(f=>!f.t&&f.gelb===y_.has(r.nr));h&&(r.halt=0,r.v=7,r.letzter=null,w_(r,h))}}if(!r.w)continue}let l=null;for(let[c,h]of a.halt){let f=h-r.s;f>-.6&&(!l||f<l.d)&&r.letzter!==c+h&&(l={d:f,n:c,s:h})}if(r.halt>0){if(r.halt-=n,r.v=0,r.tuer=le(r.tuer+(r.halt>1.4?1.1:-1.1)*n,0,1),r.halt<=0&&(r.tuer=0,Ee.tramGlocke(r.x,r.z),r===i)){let c=a.halt.find(h=>h[1]>r.s+5);c&&setTimeout(()=>Ee.sprich("N\xE4chster Halt: "+c[0]),2500)}}else{r.tuer=0;let c=12.5,h=$i(a,r.s+4,ui),f=$i(a,r.s+16,v_),u=$i(a,r.s+28,qT),d=Math.abs((Math.atan2(u.x-f.x,u.z-f.z)-Math.atan2(f.x-h.x,f.z-h.z)+9.4248)%6.2832-3.1416);c=Math.min(c,Ve(12.5,4,le(d/.7,0,1))),l&&(c=Math.min(c,Math.sqrt(Math.max(0,2.2*l.d))));let p=1e9,v=$i(a,r.s+2,__),m=(f.x-h.x)/12,g=(f.z-h.z)/12;if(Math.hypot(e.x-v.x,e.z-v.z)<70)for(let b of t){let E=b.x-v.x,S=b.z-v.z,y=E*m+S*g,_=Math.abs(E*g-S*m);y>-.5&&y<26&&_<1.5+(b.T?.75:0)&&(p=Math.min(p,y))}p<24&&(c=Math.min(c,Math.sqrt(Math.max(0,6*(p-3)))),r.v<1&&p<5&&(r.kl=(r.kl||0)+n)>2.4&&(r.kl=0,Ee.tramGlocke(r.x,r.z)));for(let b of Fi)if(b!==r&&Math.abs(b.x-r.x)<90&&Math.abs(b.z-r.z)<90)for(let E of b.w){let S=E.position.x-v.x,y=E.position.z-v.z,_=S*m+y*g,x=Math.abs(S*g-y*m);_>1&&_<45&&x<1.8&&m*Math.sin(E.h)+g*Math.cos(E.h)>.3&&(c=Math.min(c,Math.max(0,_-9)*.5))}if(r.v<.3&&c<.3&&!(l&&l.d<1)){if((r.steht=(r.steht||0)+n)>45&&r!==i&&Math.hypot(r.x-e.x,r.z-e.z)>60){r.steht=0,r.s+=90,y0(r);continue}}else r.steht=0;if(r.v+=le(c-r.v,-3.2*n,1.1*n),r.s+=r.v*n,l&&l.d<.35&&r.v<.8&&(r.halt=11,r.letzter=l.n+l.s,r.haltName=l.n,r.v=0,Ee.tuer(r.x,r.z),r===i&&Ee.sprich(l.n)),r.s>a.L-2&&(r.s=Ni*fi+2,r.letzter=null,r!==i)){y0(r);continue}}let o=$i(a,r.s,__);if(r.x=o.x,r.z=o.z,r.y=o.y,r!==i&&Math.hypot(o.x-e.x,o.z-e.z)>s+120){y0(r);continue}for(let c=0;c<Ni;c++){let h=r.w[c],f=$i(a,r.s-c*fi,ui),u=$i(a,r.s-(c+1)*fi,v_);h.position.set((f.x+u.x)/2,(f.y+u.y)/2+.03,(f.z+u.z)/2),h.h=Math.atan2(f.x-u.x,f.z-u.z),h.rotation.set(0,h.h,0),h.rotateX(-Math.atan2(f.y-u.y,fi));for(let d of h.tueren)d.position.z=d.userData.z+d.userData.e*r.tuer*.6*(d.userData.x<0?1:0),d.position.x=d.userData.x*(Wn/2+(r.tuer>.02&&d.userData.x<0?.07:.02))}}Ad<=0&&(Ad=.4)}function dl(n,e,t){let i=null;for(let o of M0)if(!(n&&o.nr!==n))for(let[c,h]of o.halt){if(h<220&&o.L-h<400)continue;$i(o,h,ui);let f=Math.hypot(ui.x-e,ui.z-t);f<60&&h>60&&(!i||f<i.d)&&(i={l:o,s:h,d:f})}if(!i||Fi.some(o=>o.l===i.l&&o.s<i.s+1&&i.s-o.s<320))return;let s=b0.filter(o=>o.l===i.l&&!o.w);if(!s.length)return;let r=Math.max(Ni*fi+3,i.s-190);if($i(i.l,r,ui),Fi.some(o=>Math.hypot(o.x-ui.x,o.z-ui.z)<62))return;let a=s.reduce((o,c)=>Math.abs(c.s-r)<Math.abs(o.s-r)?c:o),l=S0.find(o=>!o.t&&o.gelb===y_.has(a.nr));l&&(a.s=r,a.x=ui.x,a.z=ui.z,a.v=8,a.halt=0,a.letzter=null,w_(a,l))}function T_(){let n=[];for(let e of Fi)for(let t of e.w)for(let i of[-2.4,2.4])n.push({x:t.position.x+Math.sin(t.h)*i,z:t.position.z+Math.cos(t.h)*i,y:t.position.y,r:1.25,art:"tram",v:e.v,h:t.h});return n}function E0(n,e,t=2.2){for(let i of Fi)if(!(i.halt<1.6||i.tuer<.5))for(let s=0;s<Ni;s++){let r=i.w[s];for(let a of[1.7,-1.7]){let l=-(Wn/2+.5),o=r.position.x+Math.cos(r.h)*l+Math.sin(r.h)*a,c=r.position.z-Math.sin(r.h)*l+Math.cos(r.h)*a;if(Math.hypot(n-o,e-c)<t)return{t:i,i:s,q:a,wx:o,wz:c}}}return null}function T0(n,e,t,i){let s=le(Math.floor(e/fi),0,Ni-1),r=n.w[s],a=fi/2-(e-s*fi);return i.set(t,ka,a).applyEuler(r.rotation).add(r.position),r.h}var ke=n=>document.querySelector(n),Sn={},Nt={dx:0,dy:0,l:!1,r:!1},Ha={x:0,y:0},ft={karte:!1,blips:[],route:[],ziel:null},xr,Cd=.4,R_=-2800,C_=-5300;function I_(){return new Promise(n=>{let e=new Image;e.onload=()=>{xr=e,n()},e.onerror=()=>n(),e.src="data/karte.webp"})}var P_=(n,e,t)=>{n.lineCap=n.lineJoin="round";for(let i of[0,1])for(let s of e)s.c>5&&i||(n.strokeStyle=i?s.c<=1?"#efdfae":s.c===2?"#e4e4dc":"#c2c8c7":s.c>5?"#9a9680":"#20282b",n.lineWidth=Math.max(s.c>5?1.2:2/t,s.w*(i?.85:1.15)),n.beginPath(),s.p.forEach(([r,a],l)=>n[l?"lineTo":"moveTo"](r,a)),n.stroke())},Oa,A0=1e9,R0=1e9,bs=420,Rd=1.6;function XT(n,e){if(Math.abs(n-A0)+Math.abs(e-R0)<110)return;A0=n,R0=e,Oa||=document.createElement("canvas"),Oa.width=Oa.height=bs*2*Rd;let t=Oa.getContext("2d");t.fillStyle="#33403a",t.fillRect(0,0,Oa.width,Oa.height),t.scale(Rd,Rd),t.translate(bs-n,bs-e),xr&&t.drawImage(xr,R_,C_,xr.width/Cd,xr.height/Cd),P_(t,md(n-bs,e-bs,n+bs,e+bs),Rd)}var YT={spieler:"#fff",ev9:"#4a90ff",polizei:"#ff5147",laden:"#e8c25a",auftrag:"#ffd65a",ziel:"#c77dff",tram:"#4fd08a"};function C0(n,e,t,i,s){n.fillStyle=YT[e.art]||e.f||"#fff",n.strokeStyle="#000b",n.lineWidth=2,n.beginPath(),e.art==="laden"?n.rect(t-3*s,i-3*s,6*s,6*s):n.arc(t,i,(e.art==="polizei"?5:6.5)*s,0,7),n.fill(),n.stroke(),e.s&&(n.fillStyle="#111",n.font=`bold ${10*s}px Arial`,n.textAlign="center",n.textBaseline="middle",n.fillText(e.s,t,i+.5))}function z_(n,e,t,i,s){let r=ke("#radar canvas"),a=r.getContext("2d"),l=r.width,o=r.height,c=1/(.42+le(s/45,0,1)*.45);a.fillStyle="#33403a",a.fillRect(0,0,l,o),a.save(),a.translate(l/2,o*.62),a.rotate(t+Math.PI),a.scale(c,c),a.translate(-n,-e),a.imageSmoothingEnabled=!0,XT(n,e),a.drawImage(Oa,A0-bs,R0-bs,2*bs,2*bs),ft.route.length&&(a.strokeStyle="#b36bff",a.lineWidth=6,a.lineJoin="round",a.beginPath(),ft.route.forEach((m,g)=>a[g?"lineTo":"moveTo"](m[0],m[1])),a.stroke()),a.restore();let h=Math.cos(t+Math.PI),f=Math.sin(t+Math.PI);for(let m of ft.blips){let g=(m.x-n)*c,b=(m.z-e)*c,E=g*h-b*f,S=g*f+b*h,y=m.art!=="laden"&&m.art!=="tram",_=le(E,-l/2+12,l/2-12),x=le(S,-o*.62+12,o*.38-12);(_!==E||x!==S)&&!y||C0(a,m,_+l/2,x+o*.62,1.5)}a.save(),a.translate(l/2,o*.62),a.rotate(Xt(t-i)),a.fillStyle="#fff",a.strokeStyle="#000",a.lineWidth=2,a.beginPath(),a.moveTo(0,-13),a.lineTo(9,10),a.lineTo(0,5),a.lineTo(-9,10),a.closePath(),a.fill(),a.stroke(),a.restore();let u=t+Math.PI,d=Math.sin(u)*1,p=-Math.cos(u),v=Math.min((l/2-14)/Math.abs(d||1e-6),(p<0?o*.62-14:o*.38-14)/Math.abs(p||1e-6));a.fillStyle="#0009",a.beginPath(),a.arc(l/2+d*v,o*.62+p*v,12,0,7),a.fill(),a.fillStyle="#fff",a.font="bold 16px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("N",l/2+d*v,o*.62+p*v+1)}var rt={x:0,z:0,m:.35},uh={x:0,z:0,h:0};function Id(n){uh=n,ft.karte=!0,rt.x=n.x,rt.z=n.z,rt.m=Math.max(.5,innerWidth/2600),ke("#kartef").classList.remove("weg"),document.exitPointerLock?.(),Ga()}function Pd(){ft.karte=!1,ke("#kartef").classList.add("weg")}function Ga(){let n=ke("#kartef canvas"),e=Math.min(devicePixelRatio,2);n.width=innerWidth*e,n.height=innerHeight*e;let t=n.getContext("2d");if(t.scale(e,e),t.fillStyle="#1a2226",t.fillRect(0,0,innerWidth,innerHeight),t.save(),t.translate(innerWidth/2,innerHeight/2),t.scale(rt.m,rt.m),t.translate(-rt.x,-rt.z),xr&&t.drawImage(xr,R_,C_,xr.width/Cd,xr.height/Cd),rt.m>.55){let r=innerWidth/2/rt.m,a=innerHeight/2/rt.m;P_(t,md(rt.x-r,rt.z-a,rt.x+r,rt.z+a),rt.m)}ft.route.length&&(t.strokeStyle="#b36bff",t.lineWidth=6/rt.m,t.beginPath(),ft.route.forEach((r,a)=>t[a?"lineTo":"moveTo"](r[0],r[1])),t.stroke()),t.restore();let i=r=>innerWidth/2+(r-rt.x)*rt.m,s=r=>innerHeight/2+(r-rt.z)*rt.m;if(rt.m>.8){t.font="600 12px system-ui",t.textAlign="center",t.fillStyle="#fff",t.strokeStyle="#000c",t.lineWidth=3;let r=new Set;for(let a of md(rt.x-innerWidth/2/rt.m,rt.z-innerHeight/2/rt.m,rt.x+innerWidth/2/rt.m,rt.z+innerHeight/2/rt.m)){let l=Ue.netz.names[a.nm];if(!l||a.c>4||r.has(l)||a.L<40)continue;let o=a.p[a.p.length>>1],c=a.p[(a.p.length>>1)-1],h=i((o[0]+c[0])/2),f=s((o[1]+c[1])/2);if(h<0||f<0||h>innerWidth||f>innerHeight)continue;r.add(l);let u=Math.atan2(o[1]-c[1],o[0]-c[0]);Math.abs(u)>1.57&&(u+=3.1416),t.save(),t.translate(h,f),t.rotate(u),t.strokeText(l,0,4),t.fillText(l,0,4),t.restore()}}for(let r of Ue.laeden){if(rt.m<.9)break;let a=i(r.x),l=s(r.z);a<0||l<0||a>innerWidth||l>innerHeight||(C0(t,{art:"laden"},a,l,1),rt.m>1.6&&(t.font="11px system-ui",t.fillStyle="#ffe9ae",t.textAlign="left",t.fillText(r.n,a+7,l)))}for(let r of ft.blips)r.art!=="laden"&&C0(t,r,i(r.x),s(r.z),1.2);t.save(),t.translate(i(uh.x),s(uh.z)),t.rotate(Math.PI-uh.h),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=2,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore()}function Va(n,e,t){ft.ziel={x:n,z:e,name:t};let i=ft.sp||uh;ft.route=hi(i.x,i.z,n,e)}function L_(n){let e=ke("#tipp");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}var A_;function Ui(n,e="#fff",t=2600){let i=ke("#gross");i.textContent=n,i.style.color=e,i.classList.add("an"),clearTimeout(A_),A_=setTimeout(()=>i.classList.remove("an"),t)}function Yr(n){let e=ke("#ziel");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}var zd=()=>{let n=ke("#c");try{n.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>n.requestPointerLock?.()?.catch?.(()=>{}))}catch{n.requestPointerLock?.()}};function D_(n){let e=ke("#c");addEventListener("keydown",p=>{if(p.target.tagName==="INPUT"){p.key==="Enter"&&p.target.id==="adr"&&ke("#adrz").click();return}let v=p.code;["Space","ArrowUp","ArrowDown","Tab"].includes(v)&&p.preventDefault(),Sn[v]||(Sn[v]=!0,n.taste(v))}),addEventListener("keyup",p=>{Sn[p.code]=!1}),addEventListener("blur",()=>{for(let p in Sn)Sn[p]=!1;Nt.l=Nt.r=!1}),e.addEventListener("mousedown",p=>{ei||!document.pointerLockElement&&(zd(),!J.param.has("test"))||(p.button===0&&(Nt.l=!0,n.klick()),p.button===2&&(Nt.r=!0))}),addEventListener("mouseup",p=>{p.button===0&&(Nt.l=!1),p.button===2&&(Nt.r=!1)}),addEventListener("contextmenu",p=>p.preventDefault()),addEventListener("mousemove",p=>{if(document.pointerLockElement){let v=p.movementX,m=p.movementY,g=Math.abs(v)+Math.abs(m);if(performance.now()-t<120||g>260&&g>6*(i+8)){i=Math.min(g,60);return}i=g,Nt.dx+=v,Nt.dy+=m}});let t=0,i=0;document.addEventListener("pointerlockchange",()=>{t=performance.now(),Nt.dx=Nt.dy=0,!document.pointerLockElement&&!ft.karte&&!J.shop&&!J.pause&&!ei&&n.pause()}),addEventListener("wheel",p=>{ft.karte?s(p.deltaY<0?1.18:1/1.18,p.clientX,p.clientY):n.rad(Math.sign(p.deltaY))},{passive:!0});let s=(p,v,m)=>{let g=rt.x+(v-innerWidth/2)/rt.m,b=rt.z+(m-innerHeight/2)/rt.m;rt.m=le(rt.m*p,.07,6),rt.x=g-(v-innerWidth/2)/rt.m,rt.z=b-(m-innerHeight/2)/rt.m,Ga()},r=ke("#kartef canvas"),a=new Map,l=0,o=0;r.addEventListener("pointerdown",p=>{a.set(p.pointerId,[p.clientX,p.clientY]),l=0,o=0,r.setPointerCapture(p.pointerId)}),r.addEventListener("pointermove",p=>{let v=a.get(p.pointerId);if(!v)return;let m=p.clientX-v[0],g=p.clientY-v[1];if(a.set(p.pointerId,[p.clientX,p.clientY]),l+=Math.abs(m)+Math.abs(g),a.size===1)rt.x-=m/rt.m,rt.z-=g/rt.m,Ga();else{let[b,E]=[...a.values()],S=Math.hypot(b[0]-E[0],b[1]-E[1]);o&&s(S/o,(b[0]+E[0])/2,(b[1]+E[1])/2),o=S}});let c=p=>{a.delete(p.pointerId)&&l<6&&p.type==="pointerup"&&(Va(rt.x+(p.clientX-innerWidth/2)/rt.m,rt.z+(p.clientY-innerHeight/2)/rt.m),Ee.klick(),Ga())};r.addEventListener("pointerup",c),r.addEventListener("pointercancel",c),ke("#kzu").onclick=()=>n.karteZu();let h=ke("#adrl"),f=ke("#adr"),u=["Allschwil","Basel","Binningen",""],d=p=>{let v=p.trim(),m=-1;u.forEach((_,x)=>{_&&new RegExp("[,\\s]+"+_+"$","i").test(v)&&(m=x,v=v.replace(new RegExp("[,\\s]+"+_+"$","i"),""))});let g=v.toLowerCase().match(/^(.*?)\s*(\d+\w*)?$/);if(!g||!g[1])return;let b=Ue.adr,E=(_,x)=>m<0||b.o[x]===m,S=b.s.map((_,x)=>x).filter(_=>b.s[_].toLowerCase()===g[1]&&E(0,_));if(S.length||(S=b.s.map((_,x)=>x).filter(_=>b.s[_].toLowerCase().startsWith(g[1])&&E(0,_))),!S.length)return;let y=new Set(S);return b.a.find(_=>y.has(_[0])&&(!g[2]||_[1].toLowerCase()===g[2]))||b.a.find(_=>_[0]===S[0])};if(f.oninput=()=>{let p=f.value.toLowerCase();h.innerHTML=p.length>1?Ue.adr.s.map((v,m)=>[v,Ue.adr.o[m]]).filter(([v])=>v.toLowerCase().includes(p)).slice(0,14).map(([v,m])=>`<option>${v}, ${u[m]}</option>`).join(""):""},ke("#adrz").onclick=()=>{let p=d(f.value);p?(Va(p[2],p[3],Ue.adr.s[p[0]]+" "+p[1]),rt.x=p[2],rt.z=p[3],rt.m=1.8,Ga()):(f.value="",f.placeholder="Nicht gefunden")},ke("#adrs").onclick=()=>{let p=d(f.value),v=p?{x:p[2],z:p[3]}:ft.ziel;v&&n.sprung(v.x,v.z)},ei||J.param.has("touch")){document.body.classList.add("touch");let p=ke("#touch"),v=document.createElement("div");v.id="stick",v.innerHTML="<i></i>",p.append(v);let m=null,g=R=>{let C=v.getBoundingClientRect(),P=(R.clientX-C.left-64)/52,D=(R.clientY-C.top-64)/52,z=Math.hypot(P,D);z>1&&(P/=z,D/=z),Ha.x=P,Ha.y=D,v.firstChild.style.transform=`translate(${P*39}px,${D*39}px)`};v.addEventListener("pointerdown",R=>{m=R.pointerId,v.setPointerCapture(m),g(R)}),v.addEventListener("pointermove",R=>{R.pointerId===m&&g(R)});let b=()=>{m=null,Ha.x=Ha.y=0,v.firstChild.style.transform=""};v.addEventListener("pointerup",b),v.addEventListener("pointercancel",b);let E=(R,C,P,D,z)=>{let N=document.createElement("button");N.className="tk",N.textContent=R,N.style.right=`calc(${C}px + env(safe-area-inset-right))`,N.style.bottom=P+"px",N.addEventListener("pointerdown",G=>{G.preventDefault(),G.stopPropagation(),z==="l"?(Nt.l=!0,n.klick()):z==="r"?Nt.r=!Nt.r:(Sn[D]=!0,n.taste(D))});let U=()=>{z==="l"?Nt.l=!1:z||(Sn[D]=!1)};return N.addEventListener("pointerup",U),N.addEventListener("pointercancel",U),p.append(N),N};E("Ein / Aus",20,104,"KeyF"),E("Aktion",20,24,"","l"),E("Sprung",96,24,"Space"),E("Ziel",96,104,"","r"),E("Tempo",172,24,"ShiftLeft"),E("Waffe",172,104,"KeyQ");let S=(R,C,P)=>{let D=E(R,C,0,P);D.style.bottom="auto",D.style.top="14px",D.style.width=D.style.height="50px",D.style.fontSize="11px"};S("Karte",160,"KeyM"),S("EV9",218,"KeyE"),S("Pause",276,"Escape"),S("Kamera",334,"KeyC");let y=null,_,x;e.addEventListener("pointerdown",R=>{y===null&&(y=R.pointerId,_=R.clientX,x=R.clientY)}),e.addEventListener("pointermove",R=>{R.pointerId===y&&(Nt.dx+=(R.clientX-_)*2.3,Nt.dy+=(R.clientY-x)*2.3,_=R.clientX,x=R.clientY)});let w=R=>{R.pointerId===y&&(y=null)};e.addEventListener("pointerup",w),e.addEventListener("pointercancel",w)}}var $T={dorf:[168,-640],linden:[1939,-1343],bach:[1350,-1560],ziegelei:[1180,-800],schiff:[3986,-1543],johanniter:[3760,-2080],dreirosen:[4127,-2800],messe:[4923,-1954],wettstein:[4816,-1525],museum:[4560,-1010],markt:[4024,-1375],bahnhof:[4222,-328],klein:[4354,-3970],hafen:[4330,-4330],claraplatz:[4480,-1808],barfi:[4094,-961],zoo:[3661,-356]},pl=[{id:"probe",n:"Probefahrt",wer:"Reto",fig:"Male_Adult_11",ort:"dorf",lohn:300,intro:["Reto: Sali! Sch\xF6ner Tag, sch\xF6ner Wagen. Aber f\xE4hrt er auch?","Reto: Dreh eine Runde und hol beim Bachgraben ein Paket f\xFCr mich ab."],s:[{t:"auto",txt:"Steig in den blauen EV9 (E ruft ihn herbei)"},{t:"zu",o:"linden",txt:"Fahr zum Lindenplatz",sag:"Reto am Telefon: L\xE4uft ja wie auf Schienen. Weiter zum Bachgraben."},{t:"zu",o:"bach",txt:"Hol das Paket beim Bachgraben",halt:1,sag:"Paket geladen. Reto wartet im Dorf."},{t:"zu",o:"dorf",txt:"Bring Reto das Paket",halt:1,sag:"Reto: Perfekt, danke! In der Stadt kenne ich noch mehr Leute, die einen guten Fahrer brauchen."}]},{id:"tram",n:"Mit dem 6er",wer:"Fatima",fig:"Female_Adult_03",ort:"dorf",dx:34,lohn:250,intro:["Fatima: Hi! Mein Velo ist weg, vermutlich liegt es irgendwo an der 6er-Linie.","Fatima: Fahr zwei Stationen mit dem Tram und schau aus dem Fenster, ja?"],s:[{t:"tram",n:2,txt:"Fahr mit dem 6er zwei Halte weit"},{t:"zuRelativ",r:90,fuss:1,txt:"Dort vorne! Geh zum Velo",sag:"Fatima am Telefon: Du hast es gefunden? Du bist der Beste!"}]},{id:"rennen",n:"Rheinrunde",wer:"Luca",fig:"Male_Adult_14",ort:"schiff",lohn:900,braucht:"probe",intro:["Luca: Du bist der mit dem EV9? Der ist doch viel zu schwer f\xFCr ein Rennen.","Luca: Zwei Br\xFCcken, einmal rund um den Rhein. Wer zuerst wieder hier ist, kassiert."],s:[{t:"auto",txt:"Steig in ein Auto (E ruft den EV9)"},{t:"rennen",tore:["johanniter","dreirosen","messe","wettstein","museum","schiff"],txt:"Rheinrunde",sag:"Luca: Das gibt es nicht. Zweieinhalb Tonnen und trotzdem vorne!"}]},{id:"dieb",n:"Das gestohlene Bild",wer:"Frau Keller",fig:"Business_Female_02",ort:"museum",lohn:1200,braucht:"probe",intro:["Frau Keller: Mein Bild! Der weisse Wagen dort hat es geladen!","Frau Keller: Halten Sie ihn auf, bevor er am Hafen ist."],s:[{t:"auto",txt:"Schnell in ein Auto (E ruft den EV9)"},{t:"jagd",nach:"hafen",txt:"Ramm den Fluchtwagen, bis er stehen bleibt"},{t:"kampf",n:1,waffe:0,txt:"Der Dieb wehrt sich. Setz ihn ausser Gefecht"},{t:"zu",o:"museum",txt:"Bring das Bild zur\xFCck",halt:1,sag:"Frau Keller: Kein Kratzer im Rahmen! Das haben Sie sich verdient."}]},{id:"hafen",n:"Nachtschicht am Hafen",wer:"Mirko",fig:"Male_Adult_06",ort:"klein",lohn:2500,braucht:"dieb",intro:["Mirko: Da unten am Hafenbecken steht ein Lieferwagen, der uns geh\xF6rt.","Mirko: Leider sehen das ein paar bewaffnete Herren anders. Hier, nimm die Munition."],gabe:1,s:[{t:"zu",o:"hafen",txt:"Fahr zum Hafenbecken",r:45},{t:"kampf",n:5,waffe:1,txt:"Schalte die Bewacher aus"},{t:"wagen",typ:"van",txt:"Steig in den Lieferwagen"},{t:"stern",n:3,txt:"Die Polizei hat mitgeh\xF6rt. H\xE4ng sie ab"},{t:"zu",o:"ziegelei",txt:"Bring den Wagen nach Allschwil",wagen:1,halt:1,sag:"Mirko am Telefon: Sauber. Ab heute kennt man dich in Basel."}]}],ii={fertig:[],akt:null},Bi,Ji;var N_=()=>ii.fertig,$r=()=>ii.akt,Ld=n=>{let[e,t]=$T[n],i=Zt(e,t,s=>s.auto&&s.c<=4&&!s.br&&!s.tun,4);return i?{x:i.x,z:i.z,h:i.h,k:i.k}:{x:e,z:t,h:0}};function F_(n,e){Bi=n,ii.fertig=e||[];for(let t of pl){let i=Ld(t.ort),s=(i.k?.w||6)/2+1.7;t.x=i.x-Math.cos(i.h)*s+Math.sin(i.h)*(t.dx||0),t.z=i.z+Math.sin(i.h)*s+Math.cos(i.h)*(t.dx||0),t.h=i.h+Math.PI/2,t.m=fl(Bi.szene,"#ffd65a"),t.m.scale.set(1,2.6,1),t.m.position.set(t.x,pt(t.x,t.z)-.1,t.z)}Ji=fl(Bi.szene,"#ffd65a"),Ji.visible=!1}var P0=n=>!ii.fertig.includes(n.id)&&(!n.braucht||ii.fertig.includes(n.braucht)),U_=()=>ii.akt?[]:pl.filter(P0).map(n=>({x:n.x,z:n.z,f:"#ffd65a",s:n.wer[0]})),z0=(n,e)=>!ii.akt&&pl.find(t=>P0(t)&&Math.hypot(t.x-n,t.z-e)<3),L0=[],Wa=0;function Nd(...n){L0.push(...n),Wa<=0&&B_()}function B_(){let n=L0.shift(),e=ke("#rede");if(!n){e.classList.add("weg"),Wa=0;return}let t=n.indexOf(": ");e.innerHTML="<b></b><span></span>",e.children[0].textContent=t>0&&t<24?n.slice(0,t):"",e.children[1].textContent=t>0&&t<24?n.slice(t+2):n,e.classList.remove("weg"),Wa=1.8+n.length*.055}function D0(n){ii.akt={m:n,i:-1,d:{},autos:[],feinde:[]},Ee.gut(),Ui(n.n,"#ffd65a",2200),L0=[],Wa=0,Nd(...n.intro),n.gabe&&Bi.munition(),vr()}var Dd=(n,e,t=4,i)=>{Ji.visible=!0,Ji.scale.set(t,5,t),Ji.position.set(n,(i??pt(n,e))-.2,e),Va(n,e,"")};function vr(){let n=ii.akt,e=n.m.s[n.i];e?.sag&&Nd(e.sag),n.i++;let t=n.m.s[n.i],i=n.d={t:0};if(Ji.visible=!1,ft.ziel=null,ft.route=[],!t)return _r(!0);let s=Bi.S;if(e&&Ee.geld(),t.t==="zu"){let r=Ld(t.o);i.x=r.x,i.z=r.z,i.r=t.r||6,Dd(r.x,r.z,Math.min(i.r,6))}if(t.t==="zuRelativ"){let r=Math.random()*6.28,a=Zt(s.x+Math.cos(r)*t.r,s.z+Math.sin(r)*t.r,l=>l.c>=2&&l.c<=4&&!l.br,3);i.x=a.x,i.z=a.z,i.r=3,Dd(a.x,a.z,2)}if(t.t==="tram"&&(i.von=null,i.zahl=0,dl("6",s.x,s.z,!0)),t.t==="rennen"){i.tore=t.tore.map(Ld),i.k=0;let r=s.auto||s,a=r.h;["#d8232a","#f2f2f0"].forEach((l,o)=>{let c=Zt(r.x-Math.sin(a)*(9+o*8),r.z-Math.cos(a)*(9+o*8),u=>u.auto,3),h=hi(c.x,c.z,i.tore[0].x,i.tore[0].z).find(u=>Math.hypot(u[0]-c.x,u[1]-c.z)>6),f=vs(o?"kombi":"hatch",c.x,c.z,h?Math.atan2(h[0]-c.x,h[1]-c.z):c.h,{c:l,art:"rivale",behalten:!0});f.k=0,f.takt=.9+o*.06,n.autos.push(f)}),i.start=3.4,k_(i)}if(t.t==="jagd"){let r=Zt(n.m.x+45,n.m.z,o=>o.auto&&o.c<=4,4),a=Ld(t.nach),l=hi(r.x,r.z,a.x,a.z).find(o=>Math.hypot(o[0]-r.x,o[1]-r.z)>6);i.auto=vs("kombi",r.x,r.z,l?Math.atan2(l[0]-r.x,l[1]-r.z):r.h,{c:"#f4f5f4",art:"rivale",behalten:!0}),i.z=a,i.los=0,n.autos.push(i.auto)}if(t.t==="kampf"){let r=n.flucht||s.auto||s;for(let a=0;a<t.n;a++){let l=a*2.4+1,o=t.n>1?16+a*4:3,c=new $n(ti(["Male_Adult_04","Male_Adult_12","Male_Adult_17","Male_Adult_01"]));Object.assign(c,{art:"gegner",x:r.x+Math.cos(l)*o,z:r.z+Math.sin(l)*o,v:0,waffe:t.waffe,schuss:1.5+Math.random()*2,leben:100,geld:40});let h=Zt(c.x,c.z,()=>!0,2);Br(c.x,c.z)&&h&&h.d>12&&(c.x=h.x,c.z=h.z),c.y=pt(c.x,c.z,r.y+1),t.waffe&&(c.pist=ch()),Lt.push(c),n.feinde.push(c)}if(t.n>1){let a=Zt(r.x,r.z,l=>l.auto,3);n.wagen=vs("van",a.x,a.z,a.h,{c:"#2b3138",behalten:!0}),n.autos.push(n.wagen)}}t.t==="stern"&&Bi.sterne(t.n)}var k_=n=>{let e=n.tore[n.k];Dd(e.x,e.z,5)};function _r(n,e){let t=ii.akt;if(t){ii.akt=null,Ji.visible=!1,ft.ziel=null,ft.route=[],Yr("");for(let i of t.autos)i.behalten=!1,i.art==="rivale"&&(i.art="park");for(let i of t.feinde)i.art==="gegner"&&(i.art="passantAlt",i.weg(),Lt.splice(Lt.indexOf(i),1));n?(ii.fertig.push(t.m.id),J.geld+=t.m.lohn,Ee.gut(),Ui("Geschafft  +"+t.m.lohn+" Fr.","#8fd694",3200)):(Ee.schlecht(),Ui(e||"Gescheitert","#ff5147",2600)),Bi.speichern()}}var Nn=new I,Ki=new I,I0=new I,w5=new I(0,1,0);function O_(n){Wa>0&&(Wa-=n)<=0&&B_();let e=Bi.S,t=e.x,i=e.z;for(let o of pl){let c=P0(o)&&!ii.akt,h=Math.hypot(o.x-t,o.z-i);if(o.m.visible=c&&h<400,(c||ii.akt?.m===o)&&h<90&&!J.innen){o.f||(o.f=new $n(o.fig),Object.assign(o.f,{art:"fest",x:o.x,z:o.z,h:o.h,leben:1e9}),Lt.push(o.f)),o.f.y=pt(o.x,o.z);let f=h<7?Math.atan2(t-o.x,i-o.z):o.h;o.f.h=Xt(o.f.h+Xt(f-o.f.h)*(1-Math.exp(-5*n))),o.f.spiel(h<6&&Wa>0?"red":"steh",.4)}else if(o.f&&h>110){o.f.weg();let f=Lt.indexOf(o.f);f>=0&&Lt.splice(f,1),o.f=null}}let s=ii.akt;if(!s)return!1;let r=s.m.s[s.i],a=s.d;a.t+=n,Ji.rotation.y+=n;let l=r.txt;if(s.wagen&&s.wagen.wrack)return _r(!1,"Der Lieferwagen ist zerst\xF6rt"),!0;if(r.t==="auto"&&e.zust==="auto")vr();else if(r.t==="zu"||r.t==="zuRelativ"){let o=Math.hypot(a.x-t,a.z-i),c=e.auto?Math.abs(yi(e.auto)):0;r.wagen&&e.auto!==s.wagen?l="Steig wieder in den Lieferwagen":o<a.r+(e.auto?2:0)&&(!r.fuss||!e.auto)&&(!r.halt||c<2.5?vr():l="Halt an")}else if(r.t==="tram")if(e.zust!=="tram"){a.von=null;let o=Ue.halte.filter(c=>c.L.has("6")).reduce((c,h)=>!c||Math.hypot(h.x-t,h.z-i)<Math.hypot(c.x-t,c.z-i)?h:c,null);if(a.zahl>=r.n)return vr(),!0;o&&ft.ziel===null&&a.t>1&&Dd(o.x,o.z,1.5),l="Warte beim Halt "+(o?.n||"")+" auf den 6er und steig ein (F)",a.t>14&&(a.t=2,dl("6",t,i))}else Ji.visible=!1,a.von===null&&(a.von=e.tram.letzter,ft.ziel=null,ft.route=[]),e.tram.letzter!==a.von&&(a.von=e.tram.letzter,a.zahl++),l=a.zahl>=r.n?"Steig aus, sobald die T\xFCren offen sind (F)":`Noch ${r.n-a.zahl} Halt${r.n-a.zahl>1?"e":""}`;else if(r.t==="rennen"){if(a.start>0){let h=Math.ceil(a.start);a.start-=n,e.auto&&(e.auto.vx=e.auto.vz=0),h!==a.kk&&(a.kk=h,Ui(h>3?"3":String(h),"#fff",700),Ee.piep(700,.2,.15)),a.start<=0&&(Ui("Los!","#8fd694",900),Ee.piep(1400,.4,.18))}else for(let h of s.autos){if(h.wrack||h.ziel)continue;let f=a.tore[h.k],u=Math.hypot(f.x-h.x,f.z-h.z),d=h.k>a.k||h.k===a.k&&u<Math.hypot(f.x-t,f.z-i)-60;h.lim=(d?15:21)*h.takt,ol(h,n,a.tore,h.lim),u<15&&(h.k++,h.k>=a.tore.length&&(h.ziel=!0))}let o=a.tore[a.k];if(Math.hypot(o.x-t,o.z-i)<10){if(a.k++,Ee.geld(),a.k>=a.tore.length)return s.autos.some(h=>h.ziel)?(_r(!1,"Luca war schneller"),!0):(vr(),!0);k_(a)}let c=1+s.autos.filter(h=>h.k>a.k||h.k===a.k&&!h.wrack&&Math.hypot(o.x-h.x,o.z-h.z)<Math.hypot(o.x-t,o.z-i)).length;l=`Tor ${a.k+1} von ${a.tore.length}, Platz ${c} von 3`}else if(r.t==="jagd"){let o=a.auto,c=Math.hypot(o.x-t,o.z-i);if(ft.ziel={x:o.x,z:o.z},o.leben=Math.max(o.leben,12),o.brennt=0,e.auto&&c<70&&(a.los=1),a.los&&o.leben>45?(o.lim=le(24-(c-25)*.12,12,23),ol(o,n,[a.z],o.lim)):Li(o,0,0,!0,n),c>420&&a.los)return _r(!1,"Der Dieb ist entkommen"),!0;if(Math.hypot(o.x-a.z.x,o.z-a.z.z)<25)return _r(!1,"Der Dieb hat den Hafen erreicht"),!0;if(o.leben<=45&&Math.abs(yi(o))<1.5)return s.flucht=o,vr(),!0;l+=` (${Math.round(le((o.leben-45)/55,0,1)*100)} %)`}else if(r.t==="kampf"){let o=s.feinde.filter(c=>!c.tot);if(!o.length)return vr(),!0;if(r.n>1&&(l+=`: noch ${o.length}`),o.every(c=>Math.hypot(c.x-t,c.z-i)>160))return _r(!1,"Zu weit weg"),!0}else if(r.t==="wagen"){if(Ji.visible=!0,Ji.scale.set(2.6,5,2.6),Ji.position.set(s.wagen.x,s.wagen.y-.2,s.wagen.z),ft.ziel={x:s.wagen.x,z:s.wagen.z},e.auto===s.wagen)return vr(),!0}else if(r.t==="stern"&&Bi.stern()===0&&a.t>2)return vr(),!0;return ZT(n,s),ii.akt&&Yr(`<b>${s.m.n}:</b> ${l}`),!0}function ZT(n,e){let t=Bi.S;for(let i of e.feinde){if(i.tot||i.art!=="gegner")continue;let s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r);i.bereit&&i.pist&&!i.pd&&(i.pd=1,i.b.R_Hand.add(i.pist),i.pist.position.set(.09,0,.03),i.pist.rotation.set(0,1.57,-1.57));let l=i.wach||=a<45||i.leben<100,o=l&&i.waffe&&a<32&&t.zust!=="tot";i.h=l?Xt(i.h+Xt(Math.atan2(s,r)-i.h)*(1-Math.exp(-8*n))):i.h;let c=!l||t.zust==="tot"?0:i.waffe?a>18?2.9:a<7?0:Math.sin(J.t*.7+i.t)>.3?1.2:0:a>1.15?4.2:0;i.v=_t(i.v,c,7,n);let h=i.x,f=i.z;if(i.v>.05&&qr(i,Math.sin(i.h)*i.v,Math.cos(i.h)*i.v,n),Ua(i),i.vi=_t(i.vi||0,Math.hypot(i.x-h,i.z-f)/Math.max(n,.001),8,n),i.y=_t(i.y,pt(i.x,i.z,i.y+.4),14,n),i.lauf(i.vi),i.schlag=(i.schlag||0)-n,i.nach=()=>{if(i.b){if(o){Nn.set(t.x-i.x,t.y-i.y-.3,t.z-i.z).normalize(),lh(i,i.pist,Nn),Dt.folge(i.pist);return}if(ul(i.pist),i.schlag>0){let u=Math.sin((1-i.schlag/.4)*Math.PI);Nn.set(Math.sin(i.h),0,Math.cos(i.h)),i.zeig("R_UpperArm",Nn,u),i.zeig("R_Forearm",Nn,u)}}},!!l)if(i.schuss-=n,o&&i.schuss<0){i.schuss=1+Math.random()*1.4,Nn.set(i.x,i.y+1.45,i.z),Ki.set(t.x-Nn.x,t.y+1.1-Nn.y,t.z-Nn.z).normalize();let u=.045+Math.min(.05,t.v*.008);Ki.x+=(Math.random()-.5)*u*2,Ki.y+=(Math.random()-.5)*u,Ki.z+=(Math.random()-.5)*u*2,Ki.normalize(),Nn.addScaledVector(Ki,.8);let d=Bi.trefferLinie(Nn,Ki,60,!1);I0.copy(Nn).addScaledVector(Ki,d.d),Dt.blitz(Nn.x,Nn.y,Nn.z,Ki,1,i.pist),Dt.spur(Nn,I0),Dt.huelse(Nn.x-Ki.x*.2,Nn.y,Nn.z-Ki.z*.2,i.h),Ee.schuss(i.x,i.z),Bi.einschlag(d,I0,8,!0,Ki)}else!i.waffe&&a<1.4&&i.schuss<0&&t.zust==="fuss"&&(i.schuss=1.1,i.schlag=.4,Ee.schlag(i.x,i.z),Bi.treffer(9,"schlag"))}}var pi,ae=null,fh=[],di=new I,Kr=new I,Kt=new I,U5=new I(0,1,0),N0=new I(0,0,1),H_=n=>{pi=n},Fd=()=>ae,G_=fh;function Zr(){if(ae){if(ae.f){let n=Lt.indexOf(ae.f);n>=0&&Lt.splice(n,1),ae.f.weg()}if(ae.faust&&pi.szene.remove(ae.faust),ae.a){ae.a.behalten=!1;let n=mt.indexOf(ae.a);n>=0&&ae.a.art==="helfer"&&mt.splice(n,1)}ae=null}}function V_(){return ae&&ae.z!=="ab"?!1:(ae&&Zr(),ae={z:"anruf",t:0,ruhe:0,zahl:0},pi.nachricht("Rahim","bro ich kum go h\xE4lfe."),!0)}var qa=n=>{ae.z=n,ae.t=0};function KT(n,e,t){for(let i=0;i<14;i++){let s=Math.random()*6.28,r=62+Math.random()*45,a=Zt(n+Math.cos(s)*r,e+Math.sin(s)*r,f=>f.auto&&f.c<=4&&!f.tun&&!f.br,2);if(!a)continue;let l=Math.hypot(a.x-n,a.z-e);if(l<48||l>150||(Math.sin(t)*(a.x-n)+Math.cos(t)*(a.z-e))/l>.55&&ae.t<6||mt.some(f=>Math.hypot(f.x-a.x,f.z-a.z)<7))continue;let o=hi(a.x,a.z,n,e),c=o.find(f=>Math.hypot(f[0]-a.x,f[1]-a.z)>5),h=0;for(let f=1;f<o.length;f++)h+=Math.hypot(o[f][0]-o[f-1][0],o[f][1]-o[f-1][1]);if(!(!c||h>330))return ae.a=vs("a4",a.x,a.z,Math.atan2(c[0]-a.x,c[1]-a.z),{c:"#050506",art:"helfer",behalten:!0,licht:1}),!0}return!1}function JT(){let n=ae.a,e=ae.f=new $n("Rahim"),t=Math.cos(n.h),i=Math.sin(n.h);Object.assign(e,{art:"helfer",x:n.x+t*(n.T.B/2+.6),z:n.z-i*(n.T.B/2+.6),y:n.y,h:n.h+1.57,v:0,leben:1e9,geld:0}),Ua(e),Lt.push(e),Ee.geraeusch(.12,700,200,.3,n.x,n.z),ae.faust||(ae.faust=m0(),pi.szene.add(ae.faust)),ae.laden=1.1,e.nach=()=>{if(!e.b||!ae||ae.f!==e)return;let s=ae.faust;s.visible=!0;let r=ae.ziel||e.v<.3;e.b.R_UpperArm.getWorldPosition(di),Kt.copy(ae.dir||Kr.set(Math.sin(e.h),.05,Math.cos(e.h))).normalize(),r||(Kt.y=.35),Kt.normalize();let a=-Math.cos(e.h),l=Math.sin(e.h);s.position.set(di.x-a*.035+Kt.x*.1,di.y+.1,di.z-l*.035+Kt.z*.1),s.position.addScaledVector(Kt,-(ae.rueck||0)*.12),s.quaternion.setFromUnitVectors(N0,Kt),s.kopf.visible=ae.laden<1.2;let o=(c,h)=>{let f=Kr.copy(s.position).addScaledVector(Kt,c);f.y-=.1,e.b[h+"_UpperArm"].getWorldPosition(di);let u=f.clone().sub(di),d=u.length();u.normalize();let p=le((.62-d)/.4,0,1),v=u.clone();v.y-=.9*p,v.x+=(h==="R"?a:-a)*.35*p,v.z+=(h==="R"?l:-l)*.35*p,e.zeig(h+"_UpperArm",v.normalize()),e.b[h+"_Forearm"].getWorldPosition(di),e.zeig(h+"_Forearm",f.sub(di).normalize())};o(.13,"R"),o(.33,"L")}}var jT=(n,e,t,i)=>{Kt.copy(e).sub(n);let s=Kt.length();if(Kt.divideScalar(s),Na(n.x,n.y,n.z,Kt.x,Kt.y,Kt.z,s).d<s-2.2)return!1;let r=le((t-n.x)*Kt.x+(i-n.z)*Kt.z,0,s);return r<.5||Math.hypot(n.x+Kt.x*r-t,n.z+Kt.z*r-i)>1.6};function QT(n,e){let t=ae.f,i=null,s=1e9;di.set(t.x,t.y+1.5,t.z);for(let r of[...pi.polA(),...pi.cops()]){if(r.tot||r.wrack||r.art==="spieler")continue;let a=!!r.T,l=Math.hypot(r.x-t.x,r.z-t.z),o=Math.hypot(r.x-n,r.z-e);if(l<7.5||l>62||o<(a?9:7.5)||a&&r.besatz===0&&pi.cops().some(h=>!h.tot))continue;let c=l-(a?25:0);c<s&&jT(di,Kr.set(r.x,r.y+.7,r.z),n,e)&&(s=c,i=r)}return i}function eA(n){let e=ae.f;di.set(e.x,e.y+1.55,e.z);let t=Math.hypot(n.x-e.x,n.z-e.z)/62;Kt.set(n.x+(n.vx||0)*t-di.x,n.y+(n.T?.65:.5)-di.y,n.z+(n.vz||0)*t-di.z).normalize();let i=ae.zahl%4===2;i&&(Kt.x+=(Math.random()<.5?1:-1)*.07,Kt.y+=.012,Kt.normalize());let s=u_();s.position.copy(di).addScaledVector(Kt,1.1),s.quaternion.setFromUnitVectors(N0,Kt),pi.szene.add(s),fh.push({m:s,d:Kt.clone(),t:0,ziel:i?null:n}),Dt.blitz(s.position.x,s.position.y,s.position.z,Kt,2.4),Dt.rueckstoss(e.x-Kt.x*.9,e.y+1.55,e.z-Kt.z*.9,Kr.copy(Kt).negate()),Ee.abschuss(e.x,e.z),ae.laden=3.8,ae.rueck=1,ae.zahl++}function tA(n,e,t){for(let i=fh.length-1;i>=0;i--){let s=fh[i],r=s.m.position;s.t+=n;let a=Math.min(78,40+s.t*90)*n,l=s.ziel;s.t>.08&&l&&!l.tot&&!l.wrack&&(Kr.set(l.x-r.x,l.y+.6-r.y,l.z-r.z).normalize(),Kr.dot(s.d)>.8&&s.d.lerp(Kr,1-Math.exp(-3*n)).normalize());let o=pi.trefferLinie(r,s.d,a+.3,!1),c=o.was==="figur"&&(o.wer===ae?.f||o.wer.ist==="spieler")||o.was==="auto"&&(o.wer===ae?.a||o.wer.art==="spieler");if(o.was&&o.d<=a+.3&&!c||s.t>4){r.addScaledVector(s.d,Math.max(0,o.d-.2)),pi.einschlagen(r,o.was==="auto"?o.wer:null),pi.szene.remove(s.m),fh.splice(i,1);continue}r.addScaledVector(s.d,a),s.m.quaternion.setFromUnitVectors(N0,s.d),s.m.rotateZ(s.t*14);for(let h=0;h<2;h++)Dt.schweif(r.x-s.d.x*(.3+h*a*.5),r.y-s.d.y*.3,r.z-s.d.z*(.3+h*a*.5))}}function W_(n,e,t){let i=e.auto?e.auto.x:e.zust==="innen"?e.aussen.x:e.x,s=e.auto?e.auto.z:e.zust==="innen"?e.aussen.z:e.z;if(tA(n,i,s),!ae)return;ae.t+=n,ae.ruhe=pi.stern()===0?ae.ruhe+n:0;let r=ae.a,a=ae.f;if(ae.rueck>.01&&(ae.rueck=_t(ae.rueck,0,7,n)),ae.z==="anruf"){if(ae.ruhe>3)return Zr();ae.t>2.2&&(ae.p=(ae.p||0)-n)<0&&(ae.p=.4,KT(i,s,t)&&qa("fahrt"));return}if(r&&(r.wrack||r.art!=="helfer")&&ae.z!=="kampf"&&!a){ae.a=null,Zr();return}let l=r&&r.art==="helfer"&&!r.wrack;if(ae.z==="fahrt"){let o=Math.hypot(r.x-i,r.z-s),c=e.auto?Math.hypot(e.auto.vx,e.auto.vz):0,h=Math.abs(yi(r));if(ae.ruhe>3)return qa("ab");let f=Math.min(1e9,...pi.polA().filter(u=>!u.wrack).map(u=>Math.hypot(u.x-r.x,u.z-r.z)));if(ae.stopp||o<17&&c<5||o<60&&f<60&&ae.t>1.5||ae.steckt>3&&o<90){ae.stopp=!0,r.bahn=null,Li(r,0,0,!0,n),r.vx*=1-Math.min(1,2.5*n),r.vz*=1-Math.min(1,2.5*n),h<.6&&(ae.stopp=!1,ae.steckt=0,JT(),qa("kampf"));return}if(!ae.g||Math.hypot(ae.g.x-i,ae.g.z-s)>25){let u=Zt(i,s,d=>d.auto&&!d.tun,4);ae.g={x:i,z:s},ae.n=u?{x:u.x,z:u.z}:ae.g,r.bahn=null}if(ol(r,n,[ae.n],le(8+o*.22,9,27)),ae.steckt=h<.8?(ae.steckt||0)+n:0,ae.steckt>5||ae.t>40)if(o>45){let u=mt.indexOf(r);u>=0&&mt.splice(u,1),ae.a=null,qa("anruf")}else ae.stopp=!0;return}if(ae.z==="kampf"){ae.laden-=n;let o=Math.hypot(a.x-i,a.z-s);(ae.s=(ae.s||0)-n)<0&&(ae.s=.25,ae.ziel=QT(i,s));let c=ae.ziel;if(c&&(c.tot||c.wrack)&&(ae.ziel=null),ae.ziel){let h=Math.atan2(c.x-a.x,c.z-a.z);(ae.dir||=new I).lerp(Kr.set(c.x-a.x,c.y+.6-a.y-1.55,c.z-a.z).normalize(),1-Math.exp(-9*n)).normalize(),Xr(a,c.x,c.z,0,n,h),ae.laden<0&&Math.abs(Xt(h-a.h))<.12&&eA(c)}else{if(ae.dir=null,ae.ruhe>2.5||o>75&&e.auto)return qa("zurueck");let h=null,f=9.5;for(let u of[...pi.cops(),...pi.polA()]){if(u.tot||u.wrack)continue;let d=Math.hypot(u.x-a.x,u.z-a.z);d<f&&(f=d,h=u)}if(h&&o<45)return Xr(a,a.x+(a.x-h.x)*3,a.z+(a.z-h.z)*3,4.2,n);Xr(a,i,s,o>13?o>24?4.6:2:0,n,Math.atan2(i-a.x,s-a.z))}return}if(ae.z==="zurueck"){ae.laden-=n,ae.dir=null,ae.ziel=null;let o=Math.hypot(a.x-i,a.z-s);if(!l)return o>85||ae.t>30&&o>45?Zr():Xr(a,a.x+Math.sin(a.h)*9,a.z+Math.cos(a.h)*9,1.4,n);let c=r.x+Math.cos(r.h)*1.5,h=r.z-Math.sin(r.h)*1.5;return Math.hypot(c-a.x,h-a.z)>.9&&ae.t<14?Xr(a,c,h,4.4,n):(Lt.splice(Lt.indexOf(a),1),a.weg(),ae.f=null,ae.faust.visible=!1,Ee.geraeusch(.12,700,200,.3,r.x,r.z),r.bahn=null,ae.g=null,ae.steckt=0,qa(ae.ruhe>0?"ab":"fahrt"))}if(ae.z==="ab"){if(!l)return Zr();let o=Math.hypot(r.x-i,r.z-s);if(!ae.fort){for(let c=0;c<10&&!ae.fort;c++){let h=Math.random()*6.28,f=Zt(i+Math.cos(h)*420,s+Math.sin(h)*420,u=>u.auto&&u.c<=3,3);f&&hi(r.x,r.z,f.x,f.z).length>3&&(ae.fort={x:f.x,z:f.z})}ae.fort||={x:r.x,z:r.z},r.bahn=null}ol(r,n,[ae.fort],15),(o>170||ae.t>45&&o>70)&&Zr()}}var Ud=new Xe,F0=new Xe,U0=new I,Bd=new I,ji=new I,B0=[new I,new I,new I,new I],k0=[new I,new I,new I,new I],ml=[new I,new I,new I,new I,new I,new I,new I,new I],yr=2,nA=.1,kd=class extends Sa{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(yr+1).fill(0),this._cascadeData=[],this._viewportCount=yr,this._frameExtents.set(2,1);for(let e=0;e<yr;e++)this._cameras.push(new us),this._matrices.push(new Xe),this._frustums.push(new Cs),this._cascadeData.push(new Pt);for(;this._viewports.length<yr;)this._viewports.push(new Pt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),s=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<yr;m++)this._viewports[m].set(m+i,s,1-2*i,1-2*s);let r=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*s),l=Math.min(r,a),o=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(o.far,t.far)),f=this._cascadeSplits;f[0]=c;for(let m=1;m<yr;m++){let g=m/yr,b=c+(h-c)*g,E=c>0?c*Math.pow(h/c,g):b;f[m]=(b+E)*.5}f[yr]=h,U0.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Bd.set(0,1,0),Math.abs(Bd.dot(U0))>.99&&Bd.set(0,0,1),Ud.lookAt(ji.set(0,0,0),U0,Bd),F0.copy(Ud).transpose().multiply(t.matrixWorld);let u=t.reversedDepth?1:t.coordinateSystem===Ir?0:-1,d=t.projectionMatrixInverse,p=-1/0;for(let m=0;m<4;m++){let g=m===0||m===1?1:-1,b=m===0||m===3?1:-1,E=B0[m].set(g,b,u).applyMatrix4(d),S=k0[m];t.isPerspectiveCamera===!0?S.copy(E).multiplyScalar(h/c):S.set(E.x,E.y,-h),E.applyMatrix4(F0),S.applyMatrix4(F0),p=Math.max(p,E.z,S.z)}p+=h;let v=o.near;for(let m=0;m<yr;m++){let g=m===0?f[0]:this._cascadeData[m-1].z,b=f[m+1],E=b-nA*(b-f[m]);this._cascadeData[m].set(m===0?-1e10:g,b,E,0);let S=(g-c)/(h-c),y=(b-c)/(h-c);ji.set(0,0,0);for(let C=0;C<4;C++)ml[C*2].lerpVectors(B0[C],k0[C],S),ml[C*2+1].lerpVectors(B0[C],k0[C],y),ji.add(ml[C*2]).add(ml[C*2+1]);ji.multiplyScalar(1/8);let _=0,x=1/0;for(let C=0;C<8;C++)_=Math.max(_,ml[C].distanceToSquared(ji)),x=Math.min(x,ml[C].z);let w=Math.sqrt(_);if(l>1){w/=1-1/l;let C=2*w/r,P=2*w/a;ji.x=Math.round(ji.x/C)*C,ji.y=Math.round(ji.y/P)*P}ji.z=p+v,ji.applyMatrix4(Ud);let R=this._cameras[m];R.position.copy(ji),R.quaternion.setFromRotationMatrix(Ud),R.left=-w,R.right=w,R.top=w,R.bottom=-w,R.near=v,R.far=p-x+2*v,R.coordinateSystem=o.coordinateSystem,R._reversedDepth=o.reversedDepth,R.updateProjectionMatrix(),R.updateMatrixWorld(),this._updateMatrix(R,this._matrices[m],this._frustums[m],this._viewports[m])}}};var Od=class extends tr{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.shadow=new kd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var gl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iA=new us(-1,1,1,-1,0,1),O0=class extends ht{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},sA=new O0,Jr=class{constructor(e){this._mesh=new et(sA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xl=class extends ki{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=or.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Jr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var dh=class extends ki{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hd=class extends ki{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Gd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new se);this._width=i.width,this._height=i.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xl(gl),this.copyPass.material.blending=nr,this.timer=new Mc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}dh!==void 0&&(a instanceof dh?i=!0:a instanceof Hd&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vd=class extends ki{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var q_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var vl=class n extends ki{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new fn(r,a,{type:Cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new fn(r,a,{type:Cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let l=q_;this.highPassUniforms=or.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=or.clone(gl.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:gl.vertexShader,fragmentShader:gl.fragmentShader,premultipliedAlpha:!0,blending:ir,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new Jr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],o=a+1<e?t[a+1]:0,c=l+o;s.push((a*l+(a+1)*o)/c),r.push(c)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vl.BlurDirectionX=new se(1,0);vl.BlurDirectionY=new se(0,1);var ph={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Wd=class extends ki{constructor(){super(),this.isOutputPass=!0,this.uniforms=or.clone(ph.uniforms),this.material=new ko({name:ph.name,uniforms:this.uniforms,vertexShader:ph.vertexShader,fragmentShader:ph.fragmentShader}),this._fsQuad=new Jr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Tc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var tt={},bi=new I,X_=(n,e,t)=>new pn({side:Xn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!t,uniforms:{tTag:{value:n},tAb:{value:e},wTag:{value:1},wAb:{value:0},wNa:{value:0},dT:{value:0},dA:{value:0},grau:{value:0},sonne:{value:new I(0,1,0)},hell:{value:1},farbe:{value:new I(1,1,1)}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tTag,tAb; uniform float wTag,wAb,wNa,dT,dA,grau,hell; uniform vec3 sonne,farbe; varying vec3 d;
  vec3 hol(sampler2D t,float a,float v,float sk){ vec2 u=vec2(fract(a),v); vec2 dx=dFdx(d.xz),dy=dFdy(d.xz); return textureLod(t,u,0.).rgb; }
  void main(){ vec3 n=normalize(d); float a=atan(n.z,n.x)/6.2831853, el=asin(clamp(n.y,-1.,1.)); float v=.5-el/3.14159265; ${t?"vec2 q=vec2(1.,1.);":"v=clamp(v*2048./1064.,0.,.995);"}
    vec3 t=hol(tTag,a+dT,v,1.), b=hol(tAb,a+dA,v,1.); ${t?"t=mix(vec3(dot(t,vec3(.3,.5,.2))),t,.62)*vec3(1.04,1.,.95);":""} ${t?"":"t=t*t*1.15; b=b*b*1.1; t=t/max(1.-.0*t,.2);"}
    float h=clamp(n.y,0.,1.); vec3 nacht=mix(vec3(.022,.03,.055),vec3(.004,.007,.02),pow(h,.45));
    vec3 c=t*wTag+b*wAb+nacht*wNa; c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.8,.85,.95),grau);
    ${t?"if(n.y<0.) c=mix(c,vec3(.17,.17,.13)*(wTag+.4*wAb+.03*wNa),smoothstep(0.,-.12,n.y));":"float s=dot(n,sonne); c+=farbe*(smoothstep(.99985,.99995,s)*18.+pow(max(s,0.),900.)*1.2+pow(max(s,0.),40.)*.1)*(1.-grau); if(n.y<0.) c=mix(c,c*vec3(.75,.77,.76),smoothstep(0.,-.1,n.y));"}
    gl_FragColor=vec4(max(c,0.)*hell,1.); ${t?"":`
#include <colorspace_fragment>
`} }`});async function Y_(n){let e=await Yi(`data/m/${n}.env`),t=new Ti(new Uint16Array(e),256,128,Gn,Cn);return t.minFilter=t.magFilter=yn,t.wrapS=ls,t.needsUpdate=!0,t}async function $_(n,e,t){let i=t||await Yi("data/m/info.json","json"),s=v=>new Promise(m=>Fs(`data/m/${v}.webp`,m,{sofort:!0,wrap:!0,srgb:!1})),[r,a,l,o]=await Promise.all([s("tag"),s("abend"),Y_("tag"),Y_("abend")]);tt.inf=i;let c=new va(1,48,32);tt.kuppel=new et(c,X_(r,a,!1)),tt.kuppel.scale.setScalar(9e3),tt.kuppel.frustumCulled=!1,tt.kuppel.renderOrder=-10,e.add(tt.kuppel),tt.szene=new Rs,tt.kE=new et(c,X_(l,o,!0)),tt.kE.scale.setScalar(50),tt.szene.add(tt.kE);let h=tt.sonne=new Od(16777215,3);h.castShadow=!0,h.shadow.mapSize.set(pe.schatten,pe.schatten),h.shadow.camera.far=pe.schattenWeit,h.shadow.bias=-25e-5,h.shadow.normalBias=.05,h.shadow.radius=2,e.add(h),tt.hemi=new ba(12571886,7039570,.35),e.add(tt.hemi),e.fog=new $l(12110040,pe.nebel),tt.pm=new Yo(n),tt.envZeit=-9;let f=900,u=new Float32Array(f*3);for(let v=0;v<f;v++)bi.randomDirection(),bi.y=Math.abs(bi.y)*.98+.02,bi.normalize().multiplyScalar(7e3),u.set([bi.x,bi.y,bi.z],v*3);tt.sterne=new ma(new ht().setAttribute("position",new vt(u,3)),new Do({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),tt.sterne.frustumCulled=!1,e.add(tt.sterne);let d=pe.name==="tief"?900:3200,p=new Float32Array(d*6);for(let v=0;v<d;v++){let m=Math.random()*40,g=Math.random()*18,b=Math.random()*40;p.set([m,g,b,m,g+.55,b],v*6)}tt.regen=new pa(new ht().setAttribute("position",new vt(p,3)),new pn({transparent:!0,depthWrite:!1,uniforms:{z:At.zeit,c:{value:new I},a:{value:0}},vertexShader:"uniform float z; uniform vec3 c; void main(){ vec3 p=position; p.y=mod(p.y-z*13.,18.); vec3 b=vec3(mod(p.x-c.x,40.)-20.,p.y-7.,mod(p.z-c.z,40.)-20.); gl_Position=projectionMatrix*viewMatrix*vec4(b+c,1.); }",fragmentShader:"uniform float a; void main(){ gl_FragColor=vec4(.75,.82,.9,a*.32); }"})),tt.regen.frustumCulled=!1,tt.regen.visible=!1,e.add(tt.regen)}function Z_(n,e,t,i){let s=J.zeit,r=(s-13.2)/24*Math.PI*2,a=.33,l=.83,o=Math.asin(Math.sin(l)*Math.sin(a)+Math.cos(l)*Math.cos(a)*Math.cos(r)),c=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(l)-Math.tan(a)*Math.cos(l));bi.set(-Math.sin(c)*Math.cos(o),Math.sin(o),Math.cos(c)*Math.cos(o));let h=bi.y,f=ds(-.08,.16,h),u=1-ds(-.1,.1,h),d=J.regen;At.nacht.value=u,tt.tag=f;let p=Math.atan2(bi.z,bi.x)/(2*Math.PI),v=ds(.12,.42,h),m=(1-v)*ds(-.16,.05,h),g=1-ds(-.14,.02,h);At.sonne.value.copy(bi);for(let y of[tt.kuppel,tt.kE]){let _=y.material.uniforms;_.wTag.value=v,_.wAb.value=m,_.wNa.value=g,_.dT.value=tt.inf.tag.sonne[0]-p,_.dA.value=tt.inf.abend.sonne[0]-p,_.grau.value=d*.9,_.hell.value=1-d*.35,_.sonne.value.copy(bi)}tt.kuppel.position.copy(t.position),tt.sterne.position.copy(t.position),tt.sterne.material.opacity=u*.9*(1-d);let b=tt.sonne;h>-.03?(b.position.copy(bi),b.position.y<.05&&(b.position.y=.05),b.color.setRGB(1,Ve(.6,.94,ds(0,.45,h)),Ve(.3,.84,ds(0,.5,h))),b.intensity=Ve(0,4.4,ds(-.03,.22,h))*(1-d*.82)):(b.position.set(.35,.75,-.4),b.color.setRGB(.55,.68,1),b.intensity=1*u*(1-d*.6)),tt.kuppel.material.uniforms.farbe.value.set(b.color.r,b.color.g,b.color.b).multiplyScalar(ds(-.03,.03,h)),tt.hemi.intensity=Ve(.45,.18,f),tt.hemi.color.setRGB(Ve(.3,.75,f),Ve(.42,.84,f),Ve(.75,.95,f));let E=ds(.3,0,Math.abs(h))*(1-d);if(e.fog.color.setRGB(Ve(.012,Ve(.5,.74,E),f),Ve(.018,Ve(.63,.56,E),f),Ve(.04,Ve(.8,.5,E),f)).multiplyScalar(Ve(1,.62,d)),e.fog.density=pe.nebel*Ve(1,3.4,d),tt.regen.visible=d>.05&&!J.innen,tt.regen.material.uniforms.a.value=d,tt.regen.material.uniforms.c.value.copy(t.position),At.nass.value=Ve(At.nass.value,d>.1?1:0,Math.min(1,n*.15)),Math.abs(s-tt.envZeit)>.25||Math.abs(d-(tt.envR??-1))>.15){tt.envZeit=s,tt.envR=d;let y=tt.env;tt.env=tt.pm.fromScene(tt.szene,0,.1,100),e.environment=tt.env.texture,y?.dispose()}e.environmentIntensity=Ve(1.1,1,f)*Ve(1,.8,d),i.toneMappingExposure=Ve(1.15,.92,f);let S=globalThis.__d;S&&(e.environmentIntensity*=S.env??1,i.toneMappingExposure*=S.exp??1,b.intensity*=S.sun??1,tt.hemi.intensity*=S.hemi??1,e.fog.density*=S.dicht??1)}function K_(n,e,t){if(!pe.bloom)return null;let i=new fn(innerWidth,innerHeight,{type:Cn,samples:pe.msaa}),s=new Gd(n,i);s.addPass(new Vd(e,t));let r=[];return pe.ao&&r.push(import("three/addons/postprocessing/GTAOPass.js").then(({GTAOPass:a})=>{let l=new a(e,t,innerWidth,innerHeight);l.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1,scale:1.2,samples:10}),l.blendIntensity=.85,s.insertPass(l,1)}).catch(()=>{})),s.addPass(tt.bloom=new vl(new se(innerWidth/2,innerHeight/2),.12,.5,2.2)),s.addPass(new Wd),s.addPass(tt.farb=new xl({uniforms:{tDiffuse:{value:null},tot:{value:0},treff:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float tot,treff; varying vec2 v; void main(){ vec3 c=texture2D(tDiffuse,v).rgb; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.09-tot); c=mix(c,c*c*(3.-2.*c),.22); float d=distance(v,vec2(.5)); c*=1.-.32*smoothstep(.45,.85,d); c=mix(c,vec3(.55,.02,.02),treff*smoothstep(.25,.8,d)); gl_FragColor=vec4(c,1.); }"})),s}var rA={bakery:["B\xE4ckerei","theke",[["Gipfeli",2,12],["Sandwich",8,35],["Kaffee",5,15]]],supermarket:["Supermarkt","markt",[["Rivella",2,12],["Bircherm\xFCesli",5,30],["Cervelat",3,22]]],convenience:["Laden","markt",[["Eistee",3,12],["Sandwich",7,32]]],restaurant:["Restaurant","gast",[["Cordon bleu",32,100],["R\xF6sti",19,70],["Mineral",5,10]]],cafe:["Caf\xE9","gast",[["Kaffee",5,15],["Kuchen",7,30]]],bar:["Bar","gast",[["Ueli Bier",6,10],["N\xFCssli",4,8]]],imbiss:["Imbiss","theke",[["D\xF6ner",11,60],["Pommes",7,35]]],apotheke:["Apotheke","theke",[["Verband",15,60],["Schmerzmittel",9,40]]],hairdresser:["Coiffeur","coiffeur",[["Haarschnitt",45,20]]],bank:["Bank","bank",[]],butcher:["Metzgerei","theke",[["Fleischk\xE4se",6,40],["Landj\xE4ger",4,20]]],kiosk:["Kiosk","markt",[["K\xE4gi fret",2,10],["Energydrink",4,20]]],sports:["Sport","markt",[["Schutzweste",250,0,"weste"],["Pistole + 60 Schuss",400,0,"pistole"],["Munition (60)",60,0,"muni"]]],hardware:["Fachgesch\xE4ft","markt",[["MP + 120 Schuss",900,0,"mp"],["Munition (60)",60,0,"muni"]]],car:["Garage","garage",[["Auto reparieren",120,0,"repariere"]]]},Xd=n=>rA[n]||["Laden","markt",[["Kleinigkeit",5,5]]],wn=(n,e=.7,t=0)=>new st({color:n,roughness:e,metalness:t}),_l,yt={figuren:[],x:0,z:0},ey=(n,e,t="#23282b",i=512,s=128)=>vn(xn(i,s,r=>{r.fillStyle=t,r.fillRect(0,0,i,s),r.fillStyle="#fff",r.font=`bold ${e?58:66}px Arial`,r.textAlign="center",r.textBaseline="middle",Uf(r,n,i/2,e?s*.4:s/2+3,i-40),e&&(r.font="28px Arial",r.globalAlpha=.75,r.fillText(e,i/2,s*.8))}));function ty(n,e){H0();let[t,i,s]=Xd(e.a),r=new qt,a=lr(Math.abs(e.x*13+e.z*7)|0),l=i==="markt"&&e.a==="supermarket"?20:9+a()*3,o=i==="markt"&&e.a==="supermarket"?16:7.5+a()*2.5,c=3.1;_l=r;let h=[],f=a()*360,u=wn(new Pe().setHSL(f/360,.12,.82),.95),d=new Pe().setHSL(f/360,.32,.3),p=(P,D,z,N,U,G,H,K)=>{let O=new et(new sn(P,D,z),H);return O.position.set(N,U,G),O.castShadow=O.receiveShadow=!0,r.add(O),K&&h.push([N-P/2,N+P/2,G-z/2,G+z/2]),O},v=vn(xn(512,512,P=>{P.fillStyle="#8d8a83",P.fillRect(0,0,512,512);let D=i==="gast"||i==="coiffeur";for(let z=0;z<8;z++)for(let N=0;N<8;N++){let U=a()*14;P.fillStyle=D?`rgb(${138+U*2},${100+U*1.5},${64+U})`:`rgb(${188+U},${186+U},${180+U})`,D?P.fillRect(z*64,0,63,512):P.fillRect(z*64,N*64,63,63)}}));v.wrapS=v.wrapT=ls,v.repeat.set(l/4,o/4),p(l,.1,o,0,-.05,0,new st({map:v,roughness:.35})),p(l,.1,o,0,c+.05,0,wn("#f1efe9",.95)).castShadow=!1;for(let[P,D,z,N]of[[l,.1,0,-o/2],[.1,o,-l/2,0],[.1,o,l/2,0]])p(P,c,D,z,c/2,N,u);let m=new st({color:12375260,emissive:11127e3,emissiveIntensity:.75,roughness:.1});p(l,.5,.1,0,.25,o/2,u),p(l,.6,.1,0,c-.3,o/2,u);for(let P of[1,-1])p(l/2-.75,2,.04,P*(l/4+.37),1.5,o/2,m);p(1.4,2.5,.05,0,1.25,o/2-.02,new st({color:2830902,roughness:.3,metalness:.5})),p(1.1,2.1,.06,0,1.2,o/2-.03,m);let g=new et(new dn(Math.min(5,l*.55),1),new st({map:ey(e.n||t,t,"#"+d.getHexString()),roughness:.5}));g.position.set(0,2.55,-o/2+.07),r.add(g);let b=["#9c5148","#c9a458","#6f8a6c","#61788f","#8d7a94","#ddd3bd","#b98458","#5a5551","#eee8da","#cfd4cf","#a8885e","#e3d6b5"],E=[],S=(P,D,z,N,U=1.9)=>{let G=new qt,H=wn("#c9cbc8",.5,.3),K=(Y,ie,xe,He,Z,_e,Fe)=>{let $e=new et(new sn(Y,ie,xe),Fe);$e.position.set(He,Z,_e),$e.castShadow=$e.receiveShadow=!0,G.add($e)};K(z,U,.06,0,U/2,0,H);for(let Y=0;Y<4;Y++)K(z,.03,.8,0,.15+Y*U/4.3,0,H);G.position.set(P,0,D),G.rotation.y=N,r.add(G);for(let Y=0;Y<4;Y++)for(let ie of[1,-1])for(let xe=-z/2+.12;xe<z/2-.05;xe+=.16){let He=.16+a()*.14;E.push([P+Math.cos(N)*xe+Math.sin(N)*ie*.22,.17+Y*U/4.3+He/2,D-Math.sin(N)*xe+Math.cos(N)*ie*.22,He,N,b[a()*12|0]])}let O=Math.abs(Math.cos(N))>.5;h.push(O?[P-z/2,P+z/2,D-.42,D+.42]:[P-.42,P+.42,D-z/2,D+z/2])},y=(P,D,z=wn(d,.5))=>{p(P,1,.7,0,.5,D,z,1),p(P+.1,.05,.8,0,1.03,D,wn("#ded9cd",.3));let N=p(P*.6,.4,.5,-P*.15,1.25,D,new st({color:13624554,transparent:!0,opacity:.25,roughness:.05}));N.castShadow=!1;for(let U=0;U<10;U++){let G=new et(new va(.07,8,6),wn(e.a==="butcher"?"#9c4038":e.a==="apotheke"?"#e9f0ee":"#c98b45",.8));G.scale.set(1.5,.7,1),G.position.set(-P*.4+U*P*.055,1.12,D),r.add(G)}p(.4,.3,.3,P*.35,1.2,D,wn("#222",.4))},_=[0,-o/2+1];if(i==="markt"){let P=e.a==="supermarket";for(let D=0;D<(P?5:2);D++)S(P?-6.5+D*2.9:-1.6+D*3.2,P?-2:-.2,P?8:3.6,Math.PI/2);S(-l/2+.5,0,o-2,Math.PI/2),p(2.2,1,.7,l/2-2,.5,o/2-2.4,wn(d,.5),1),_[0]=l/2-2,_[1]=o/2-3.3}else if(i==="theke")y(l*.62,-o/2+2),S(0,-o/2+.45,l*.6,0,2),p(.7,.75,.7,-l/2+1.2,.37,1.5,wn("#8a6a4a"),1),_[1]=-o/2+1.35;else if(i==="gast"){p(l*.5,1.1,.6,-l*.2,.55,-o/2+1.7,wn("#4b3423",.5),1),S(-l*.2,-o/2+.45,l*.45,0,2.1),_[0]=-l*.2;for(let P=0;P<3;P++)for(let D=0;D<2;D++){let z=-l/2+1.7+P*(l-3.4)/2,N=-o/2+4+D*(o-6);if(!(Math.abs(z)<.9&&D)){p(.95,.05,.95,z,.74,N,wn("#7a5435",.45),1),p(.1,.72,.1,z,.36,N,wn("#333"));for(let U of[1,-1])p(.42,.05,.42,z+U*.8,.45,N,wn("#5a3d28")),p(.05,.5,.42,z+U*1,.7,N,wn("#5a3d28"));a()<.55&&yt.figuren.push([z+.8,N,-Math.PI/2,aA(a),"sitz"])}}}else if(i==="coiffeur"){for(let P=0;P<3;P++){let D=-o/2+1.6+P*2.1;p(.04,1.3,.9,l/2-.08,1.6,D,new st({color:14674156,metalness:1,roughness:.04})),p(.4,.06,1,l/2-.3,.85,D,wn("#eee",.3)),p(.6,.5,.6,l/2-1.3,.45,D,wn("#1d1d1f",.4),1),p(.12,.7,.55,l/2-1.62,.95,D,wn("#1d1d1f",.4))}y(2,-o/2+1.8)}else i==="bank"?(y(l*.6,-o/2+2,wn("#2f4858",.4)),p(.7,1.7,.6,-l/2+.5,.85,1,wn("#39566a",.4,.3),1),p(.4,.3,.02,-l/2+.82,1.3,1,m)):i==="garage"&&(p(2,.15,4.6,-l/2+2,.9,0,wn("#c0392b",.4,.4),1),S(l/2-.5,0,o-2,Math.PI/2),y(1.8,-o/2+1.7));if(E.length){let P=new nn(new sn(.12,1,.2),wn("#fff",.6),E.length),D=new Xe,z=new Bt,N=new I(0,1,0),U=new Pe;E.forEach((G,H)=>{D.compose(new I(G[0],G[1],G[2]),z.setFromAxisAngle(N,G[4]),new I(1,G[3],1)),P.setMatrixAt(H,D),P.setColorAt(H,U.set(G[5]))}),r.add(P)}for(let P=0;P<4;P++){let D=(P%2?1:-1)*l/4,z=(P<2?1:-1)*o/4,N=p(1.2,.04,.3,D,c-.02,z,new kn({color:16774882}));N.castShadow=!1}let x=new Is(16773336,26,30,1.6),w=new Is(16773336,20,30,1.6);x.position.set(-l/5,c-.4,0),w.position.set(l/4,c-.4,o/5),x.castShadow=pe.name!=="tief",x.shadow.mapSize.set(1024,1024),x.shadow.bias=-.003,r.add(x,w,new ba(16775146,10129280,1.3));let R=new $n(e.a==="bakery"||e.a==="butcher"||e.a==="imbiss"?"Chef_Female_01":e.a==="apotheke"?"Medical_Female_02":a()<.5?"Female_Adult_02":"Business_Male_03");R.x=_[0],R.z=_[1],R.h=0,R.verk=!0,R.spiel("steh",0);let C=yt.figuren.map(([P,D,z,N,U])=>{let G=new $n(N);return Object.assign(G,{x:P,z:D,h:z}),G.spiel(U,0),G});yt.figuren=[R,...C];for(let P of yt.figuren)P.art="fest",P.y=0;return yt.B=l,yt.T=o,yt.k=h,yt.l=e,yt.waren=s,yt.typ=t,yt.kp=_,yt.g=r,n.add(r),yt}var aA=n=>["Male_Adult_02","Female_Adult_01","Male_Adult_06","Female_Adult_13","Male_Adult_14"][n()*5|0];function H0(){_l&&(_l.parent?.remove(_l),_l.traverse(n=>{n.geometry?.dispose(),n.material?.map&&n.material.map.dispose(),n.material?.dispose?.()}),_l=null);for(let n of yt.figuren)n.weg?.();yt.figuren=[]}function ny(n,e){n.x=Math.max(-yt.B/2+e+.05,Math.min(yt.B/2-e-.05,n.x)),n.z=Math.max(-yt.T/2+e+.05,Math.min(yt.T/2-e-.05,n.z));for(let[t,i,s,r]of yt.k){let a=Math.max(t,Math.min(i,n.x)),l=Math.max(s,Math.min(r,n.z)),o=n.x-a,c=n.z-l,h=Math.hypot(o,c);h<e&&(h>1e-5?(n.x=a+o/h*e,n.z=l+c/h*e):n.z=r+e)}}var qd=new Map,J_=[],j_=1e9,Q_=0;function iy(n){Math.abs(n.x-j_)+Math.abs(n.z-Q_)>30&&(j_=n.x,Q_=n.z,J_=Ue.laeden.filter(t=>qd.has(t)||Math.abs(t.x-n.x)<190&&Math.abs(t.z-n.z)<190));let e=0;for(let t of J_){let i=Math.hypot(t.x-n.x,t.z-n.z),s=qd.get(t);if(i<125&&!s){if(e++>1)continue;let r=ey(t.n||Xd(t.a)[0],null,["#23282b","#5b2020","#1f4032","#24364f","#5a4a1f"][(Math.abs(t.x)|0)%5]),a=Math.min(5.2,1.6+(t.n||"Laden").length*.19),l=new et(new sn(a,a*.25>.8?.8:a*.25,.09),new st({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.18,roughness:.4}));l.position.set(t.x+t.nx*.1,t.yb+Math.max(t.fh*.92,t.y-t.yb+2.5),t.z+t.nz*.1),l.rotation.y=Math.atan2(t.nx,t.nz),l.castShadow=!0,Ue.gruppe.add(l),qd.set(t,l)}else i>160&&s&&(Ue.gruppe.remove(s),s.material.map.dispose(),s.material.dispose(),s.geometry.dispose(),qd.delete(t))}}var mn=new Df({canvas:ke("#c"),antialias:!pe.bloom&&!ei,powerPreference:"high-performance"});mn.shadowMap.enabled=!0;mn.shadowMap.type=wa;mn.toneMapping=Ta;var K0=()=>Math.min(devicePixelRatio,ei?1.5:2,Math.sqrt(pe.pixel*1e6/(innerWidth*innerHeight)));mn.setPixelRatio(K0());mn.setSize(innerWidth,innerHeight,!1);mn.info.autoReset=!0;var Pn=new Rs,Ja=new Rs;Ja.background=new Pe("#1a1c1d");var Vt=new qn(62,innerWidth/innerHeight,.12,14e3);Pn.add(Ue.gruppe);var Oi,Xa=(n,e)=>{ke("#ladebalken i").style.width=n*100+"%",e&&(ke("#ladetext").textContent=e)},M={x:0,z:0,y:0,h:0,vy:0,v:0,zust:"fuss",auto:null,f:null,waffe:0,hat:[1,1,0],mag:[0,12,30],mun:[0,60,0],lade:0,schuss:0,schlag:0,weste:0,ux:0,uz:0,vi:0,ist:"spieler",art:"spieler",luft:!1,sitz:!1},jt=0,$a=.16,X0=1,bl=0,xh=9,rn,ip=[{n:"F\xE4uste"},{n:"Pistole",mag:12,takt:.19,schaden:34,streu:.005,stoss:.03,art:"pistole"},{n:"MP",mag:30,takt:.08,schaden:21,streu:.009,stoss:.0135,art:"mp"}],G0=0,_h=0,yh=0,Mh=0,Vs=JSON.parse(localStorage.getItem("aw_stand")||"null"),es=0,Ft=0,jr=0,Yd=0,Qi=[],xi=[],mh=0,sy=0,V0=null,En={S:M,G:J,taste:Sn,autos:mt,leute:Lt,trams:Fi,W:Ue,ui:ft,cam:Vt,renderer:mn,szene:Pn,fx:Dt,get stern(){return Ft},verbrechen:br,get ev9(){return rn},einsteigen:my,setz:ea,betreten:gy,aktion:j0,missionStart:D0,missionEnde:_r,laeuft:$r,neustart:_y,auftragStart:My,AUF:()=>Qa,auf:()=>zt,menu:to,karteAuf:Id,zielSetzen:Va,zustand:()=>({z:M.zust,x:M.x|0,z_:M.z|0,geld:J.geld,leben:J.leben|0,stern:Ft,tipp:ke("#tipp").textContent,ziel:ke("#ziel").textContent,ort:ke("#ort").textContent}),kam:(n,e,t)=>{jt=n,$a=e,t&&(X0=t),xh=0},schiessen:Q0,tick:null,get cops(){return Qi},get polA(){return xi}};window.__s=En;En.MIS=pl;En.rahim=Fd;En.raketen=G_;En.ton=Ee;En.maus=Nt;En.waffeW=bh;En.treffFigur=n=>tg(n,200);En.sterneWeg=()=>{Ft=0,es=0};En.tramRufen=dl;En.arbeiten=kf;En.polF=gd;En.kante=Zt;En.route=hi;En.umfeld=n=>sg(n);En.maler=()=>(mn.info.autoReset=!1,mn.info.reset(),eo(.016),mn.info.autoReset=!0,{...mn.info.render,...mn.info.memory});function ea(n,e,t){M.x=n,M.z=e,M.y=M.ky=pt(n,e),M.ux=M.uz=M.vy=0,M.luft=!1,t!==void 0&&(M.h=t,jt=t)}function br(n){es=Math.min(6,es+n);let e=Math.min(5,Math.floor(es));e>Ft&&(Ft=e,jr=0)}function py(n=3.6){let e,t=n;for(let i of mt){if(i.wrack||i.brennt||i.art==="rivale"||Math.abs(i.y-M.y)>2)continue;let s=Math.sin(i.h),r=Math.cos(i.h),a=M.x-i.x,l=M.z-i.z,o=Math.max(0,Math.abs(a*s+l*r)-i.T.L/2),c=Math.max(0,Math.abs(a*r-l*s)-i.T.B/2),h=Math.hypot(o,c);h<t&&(t=h,e=i)}return e}function my(n){if(n.art==="ki"||n.art==="polizei"){br(n.polizei?2:1);let e=new $n(ti(["Male_Adult_02","Female_Adult_05","Male_Adult_14","Female_Adult_15"]));Object.assign(e,{art:"passant",x:n.x+Math.cos(n.h)*1.9,z:n.z-Math.sin(n.h)*1.9,angst:9,vx_:Math.cos(n.h),vz_:-Math.sin(n.h),v:0,tempo:1.3,pfad:[],pause:0,s:1,geld:40});let t=Zt(e.x,e.z);e.kante=[t?t.k:n.kante[0],1],e.y=pt(e.x,e.z),Lt.push(e),Ee.schrei(e.x,e.z,e.frau),xi=xi.filter(i=>i!==n)}n.art="spieler",n.lose=0,n.behalten=!0,n.sirene=0,n.polizei=!1,M.auto=n,M.zust="auto",M.f.g.visible=!1,Ee.geraeusch(.12,700,200,.3),jt=n.h,Nt.r=!1}function Qd(){let n=M.auto,e=Math.hypot(n.vx,n.vz),t={x:n.x+Math.cos(n.h)*(n.T.B/2+.55),z:n.z-Math.sin(n.h)*(n.T.B/2+.55)};n.art="park",n.behalten=n===rn,n.licht=0,n.brems=0,M.auto=null,M.zust="fuss",Object.assign(M,t),M.y=Math.max(pt(t.x,t.z,n.y+.5),n.y),M.ky=M.y,M.ux=M.uz=0,M.luft=!1,M.h=n.h,M.f.g.visible=!0,M.v=0,qr(M,0,0,.01),Ee.geraeusch(.12,700,200,.3),e>8&&Ws(e*2.2,"sturz")}function gy(n){J.innen=n,ty(Ja,n),M.aussen={x:n.x+n.nx*1.1,z:n.z+n.nz*1.1},M.zust="innen",M.x=0,M.z=yt.T/2-.9,M.y=0,M.h=jt=Math.PI,$a=.12,Ja.add(M.f.g),Nt.r=!1,Ee.piep(1400,.3,.08),setTimeout(()=>Ee.piep(1100,.4,.08),160)}function J0(){let n=M.aussen;Pn.add(M.f.g),J.innen=null,M.zust="fuss";let e=yt.l;ea(n.x,n.z,Math.atan2(e.nx,e.nz)),H0(),ep()}function oA(){J.shop=!0,document.exitPointerLock?.();let n=yt.l;ke("#sname").textContent=n.n||yt.typ,ke("#szeit").textContent=(n.zeit?"Echte \xD6ffnungszeiten: "+n.zeit+". ":"")+"Guthaben: "+Math.round(J.geld)+" Franken";let e=ke("#waren");e.innerHTML="";for(let[t,i,s,r]of yt.waren){let a=document.createElement("button");a.innerHTML=`<span>${t}</span><b>${i} Fr.</b>`,a.onclick=()=>{if(J.geld<i){ke("#szeit").textContent="Zu wenig Geld.";return}J.geld-=i,Ee.geld(),s&&(J.leben=Math.min(100,J.leben+s)),r==="weste"&&(M.weste=100),r==="pistole"&&(M.hat[1]=1,M.mun[1]+=60),r==="mp"&&(M.hat[2]=1,M.mun[2]+=120),r==="muni"&&(M.mun[1]+=60,M.hat[2]&&(M.mun[2]+=60)),r==="repariere"&&rn&&(rn.leben=100,rn.brennt=0),ke("#szeit").textContent="Danke! Guthaben: "+Math.round(J.geld)+" Franken"},e.append(a)}yt.l.a==="bank"&&!yt.waren.length&&(e.innerHTML="<p>Guten Tag. Heute nur Auskunft am Schalter.</p>"),ke("#shop").classList.remove("weg")}function ep(){J.shop=!1,ke("#shop").classList.add("weg")}function ry(){let n=yt.figuren[0];if(!n||n.raub||n.tot)return;n.raub=!0;let e=120+Math.random()*380|0;J.geld+=e,Ee.geld(),br(2),Ee.schrei(void 0,0,n.frau),Ui("+"+e+" Fr.","#8fd694",1500)}function j0(){if(M.zust==="auto")return Qd();if(M.zust==="innen"){if(M.z>yt.T/2-1.6&&Math.abs(M.x)<1.3)return J0();let s=yt.kp;return Math.hypot(M.x-s[0],M.z-s[1])<3?oA():void 0}if(M.zust==="tram"){let s=M.tram;if(s.halt>1.5&&s.tuer>.4){T0(s,M.tl,-(Zi.B/2+.9),gt),M.zust="fuss",M.x=gt.x,M.z=gt.z,M.y=M.ky=pt(gt.x,gt.z,gt.y),M.ux=M.uz=0,M.sitz=!1,M.tram=null;return}if(M.sitz=!M.sitz,M.sitz){let r=null,a=9;for(let l=0;l<Zi.N;l++)for(let o of l===0?[0,-2.9]:l===Zi.N-1?[0,2.9]:[2.95,0,-2.95]){let c=l*Zi.WL+Zi.WL/2-o,h=Math.abs(c-M.tl);h<a&&(a=h,r=c)}M.tl=r,M.tq=M.tq>=0?.42:-.42}return}if(M.zust!=="fuss")return;let n=E0(M.x,M.z);if(n){M.zust="tram",M.tram=n.t,M.tl=n.i*Zi.WL+Zi.WL/2-n.q,M.tq=-.5,M.sitz=!1,Ee.sprich("Linie "+n.t.nr+", Richtung "+w0(n.t));return}let e=xy();if(e)return gy(e);let t=zt===null&&z0(M.x,M.z);if(t)return D0(t);let i=py();if(i)return my(i);if(zt===null&&!$r()){let s=Qa.find(r=>Math.hypot(r.x-M.x,r.z-M.z)<2.6);s&&My(s)}}var xy=()=>Ue.laeden.find(n=>Math.abs(n.x+n.nx*.8-M.x)<1.9&&Math.abs(n.z+n.nz*.8-M.z)<1.9);function tp(){if(M.zust==="auto"&&M.auto===rn||M.zust!=="fuss")return;let n=Zt(M.x+Math.sin(jt)*9,M.z+Math.cos(jt)*9,t=>t.auto&&!t.tun,3);if(!n)return;if(rn){let t=mt.indexOf(rn);t>=0&&mt.splice(t,1)}let e=n.k.ow?0:Math.min(n.k.w/2-1.1,2.6);rn=vs("ev9",n.x-Math.cos(n.h)*e,n.z+Math.sin(n.h)*e,n.h,{c:$v,behalten:!0}),Ee.piep(1500,.1,.1),setTimeout(()=>Ee.piep(1900,.12,.1),130)}var gt=new I,gi=new I,Za=new I,mi=new I,ta,ja;function Ws(n,e){if(M.zust!=="tot"){if(M.weste>0){let t=Math.min(M.weste,n*.7);M.weste-=t,n-=t}J.leben-=n,M.tr=1,J.leben<=0&&vy()}}function vy(n){if(M.zust!=="tot"){if(M.zust==="auto"){let e=M.auto;n||(M.f.g.visible=!1),e.art="park",e.behalten=e===rn,M.auto=null}M.zust==="innen"&&J0(),M.zust="tot",M.totT=4.2,n||M.f.stirb(1),Ui(n?"ERWISCHT":"ERLEDIGT",n?"#7fb4ff":"#ff5147",3800),Ee.schlecht(),Sh(!1,!0),_r(!1,"Mission gescheitert")}}function _y(){Zr(),J.leben=100,M.weste=0,J.geld=Math.max(0,Math.round(J.geld*.9)),es=Ft=0;for(let n of Qi)n.weg(),Lt.splice(Lt.indexOf(n),1);Qi=[];for(let n of xi){let e=mt.indexOf(n);e>=0&&n.art!=="spieler"&&mt.splice(e,1)}xi=[],M.f.weg(),M.f=new $n(ah),M.zust="fuss";{let n=Zt(M.x,M.z,e=>e.c>=2&&e.c<=4&&!e.br,5);ea(n?n.x:Z0[0],n?n.z:Z0[1],0)}ng(),rn?.wrack&&(rn=null),tp()}function np(n,e,t,i,s){let r=Na(n.x,n.y,n.z,e.x,e.y,e.z,t),a=r.d,l=r.wand?"wand":null,o;for(let c of[...Lt,...i?[]:[M]]){if(c.tot||c.zust&&c.zust!=="fuss")continue;let h=c.x-n.x,f=c.z-n.z,u=e.x*e.x+e.z*e.z,d=(h*e.x+f*e.z)/(u||1);if(d<.1||d>a)continue;let p=n.x+e.x*d-c.x,v=n.z+e.z*d-c.z,m=n.y+e.y*d-c.y;p*p+v*v<.085&&m>0&&m<1.88&&(a=d,l="figur",o=c,M.kopf=m>1.52)}for(let c of mt){if(c===M.auto&&i)continue;let h=Math.sin(c.h),f=Math.cos(c.h),u=n.x-c.x,d=n.z-c.z,p=u*f-d*h,v=u*h+d*f,m=e.x*f-e.z*h,g=e.x*h+e.z*f,b=n.y-c.y,E=0,S=a;for(let[y,_,x,w]of[[p,m,-c.T.B/2,c.T.B/2],[v,g,-c.T.L/2,c.T.L/2],[b,e.y,.2,c.T.H]]){if(Math.abs(_)<1e-6){(y<x||y>w)&&(S=-1);continue}let R=(x-y)/_,C=(w-y)/_;R>C&&([R,C]=[C,R]),E=Math.max(E,R),S=Math.min(S,C)}E<S&&E<a&&S>0&&(a=E,l="auto",o=c)}return{d:a,was:l,wer:o,wand:r.wand}}function Q0(){let n=ip[M.waffe];if(M.schuss>0||M.lade>0)return;if(M.waffe===0){if(M.zust!=="fuss"&&M.zust!=="innen")return;M.schuss=.55,M.schlag=.42;let a=M.zust==="innen"?yt.figuren:Lt;setTimeout(()=>{for(let l of a){let o=l.x-M.x,c=l.z-M.z,h=Math.hypot(o,c);if(!l.tot&&h<1.5&&(o*Math.sin(M.h)+c*Math.cos(M.h))/h>.45){if(Ee.schlag(l.x,l.z),M.zust==="innen"){l.leben-=34,l.leben<=0&&l.stirb(1),l.verk&&ry();return}tg(l,34,1);break}}},170);return}if(M.mag[M.waffe]<=0){Ee.leer(),M.schuss=.25,yy();return}M.mag[M.waffe]--,M.schuss=n.takt,M.rueck=1;let e=M.waffe===1?ta:ja;if(Vt.getWorldDirection(mi),Mh=Math.min(1,Mh+(M.waffe===1?.2:.11)),_h=Math.min(.2,_h+n.stoss*(Nt.r?.75:1)*(.85+Math.random()*.3)),yh=le(yh+(Math.random()-.5)*n.stoss*.9,-.05,.05),Ss=Math.max(Ss,M.waffe===1?.05:.035),e.schlitten.position.z=-.034,Ee.schuss(void 0,0,n.art),M.zust==="innen"){for(let a of yt.figuren){let l=a.x-Vt.position.x,o=a.z-Vt.position.z,c=l*mi.x+o*mi.z;if(c>0&&Math.hypot(Vt.position.x+mi.x*c-a.x,Vt.position.z+mi.z*c-a.z)<.32&&!a.tot){a.leben-=n.schaden*1.5,a.zuck=.32,a.leben<=0&&a.stirb(1);break}}ry();return}let t=n.streu*(Nt.r?.6:1.25)*(1+Mh*2.4+Math.min(1.5,M.v*.2));mi.x+=(Math.random()-.5)*t*2,mi.y+=(Math.random()-.5)*t*2,mi.z+=(Math.random()-.5)*t*2,mi.normalize(),M.zust==="auto"?gt.set(M.auto.x+Math.cos(M.auto.h)*1.1,M.auto.y+1.2,M.auto.z-Math.sin(M.auto.h)*1.1):e.parent?(e.updateWorldMatrix(!0,!1),e.localToWorld(gt.set(0,.066,e.muendung))):M.f.hand(gt);let i=Math.max(0,(M.x-Vt.position.x)*mi.x+(M.z-Vt.position.z)*mi.z);gi.copy(Vt.position).addScaledVector(mi,i*.9);let s=np(gi,mi,220,!0);Za.copy(gi).addScaledVector(mi,s.d);let r=Za.clone().sub(gt).normalize();Dt.blitz(gt.x,gt.y,gt.z,r,M.waffe===1?1:1.25,M.zust==="auto"?null:e),Dt.spur(gt,Za),Dt.huelse(gt.x-r.x*.16,gt.y+.02,gt.z-r.z*.16,jt),oh(M.x,M.z,55),es<1&&Lt.some(a=>!a.tot&&a.art!=="helfer"&&Math.hypot(a.x-M.x,a.z-M.z)<45)&&br(.35),eg(s,Za,n.schaden,!1,mi)}function eg(n,e,t,i,s){if(n.was==="figur")Dt.blut(e.x,e.y,e.z),Ee.treff(e.x,e.z,"figur"),n.wer===M?Ws(t,"schuss"):(n.wer.zuck=.32,n.wer.zs=Math.random()<.5?1:-1,i||tg(n.wer,M.kopf?120:t));else if(n.was==="auto")Dt.funken(e.x,e.y,e.z,7),Dt.staub(e.x,e.y,e.z,[.3,.3,.31],1),i&&n.wer.polizei||Gs(n.wer,t*.28),n.wer===M.auto&&i&&Ws(t*.25),!i&&n.wer.art==="ki"&&(n.wer.panik=8),Ee.treff(e.x,e.z,"auto");else if(n.was){let r=0,a=1,l=0,o=n.wand;if(o&&o!=="boden"){r=o[3]-o[1],l=o[0]-o[2],a=0;let f=Math.hypot(r,l)||1,u=s&&r*s.x+l*s.z>0?-1:1;r*=u/f,l*=u/f}let c=o==="boden"?ks(e.x,e.z,e.y+.5):0,h=c===3||c===4||c===5||c===14;c===6?In(e.x,e.y+.1,e.z,{n:9,c:[.8,.86,.9],a:.7,t:.6,g:.1,s:1.4,vy:3.2,f:-9}):(Dt.splitter(e,r,a,l,h?[.22,.16,.1]:o==="boden"?[.3,.3,.3]:[.66,.62,.55]),h||Dt.loch(e,r,a,l)),Ee.treff(e.x,e.z,"wand")}if(i&&s&&n.wer!==M&&M.zust==="fuss"){let r=(M.x-e.x)*s.x+(M.z-e.z)*s.z;Math.hypot(M.x-e.x-s.x*r,M.z-e.z-s.z*r)<2.2&&r<1&&Ee.pfeif(M.x+(Math.random()-.5)*3,M.z+(Math.random()-.5)*3)}}function tg(n,e,t){n.zuck=.32,n.art!=="helfer"&&(n.leben-=e,oh(n.x,n.z,28),n.leben<=0?(n.stirb(Math.random()<.5?1:-1),n.art!=="gegner"&&br(n.art==="polizist"||n.cop?1.5:1),n.geld&&(J.geld+=n.geld,n.geld=0)):(n.art!=="gegner"&&br(n.art==="polizist"?1:.34),t&&n.art==="passant"&&n.mut>.72&&(n.angst=0)))}function yy(){let n=ip[M.waffe];!n.mag||M.lade>0||M.mag[M.waffe]>=n.mag||M.mun[M.waffe]<=0||(M.lade=1.25,Ee.laden())}function ng(){ta.visible=M.waffe===1,ja.visible=M.waffe===2}function bh(n){M.hat[n]&&(M.waffe=n,M.lade=0,ng(),Ee.klick())}Vr.explosion=n=>{Dt.knall(n.x,n.y,n.z);for(let s of Lt){let r=Math.hypot(s.x-n.x,s.z-n.z);!s.tot&&r<7.5&&s.art!=="helfer"&&s.art!=="fest"&&(s.wurf=[(s.x-n.x)*1.4,(s.z-n.z)*1.4,5],s.stirb(1))}for(let s of mt){let r=Math.hypot(s.x-n.x,s.z-n.z);s!==n&&r<9&&!(n.vonRahim&&(s===M.auto||s===rn||s.art==="helfer"))&&(n.vonRahim&&(s.vonRahim=1),Gs(s,90*(1-r/9)),s.vx+=(s.x-n.x)/r*5,s.vz+=(s.z-n.z)/r*5,s.lose=2)}let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z,i=Math.hypot(e-n.x,t-n.z);M.auto===n?Ws(250):i<9&&M.zust!=="innen"&&Ws((n.vonRahim?22:90)*(1-i/9)),Ss=Math.max(Ss,1-i/60),oh(n.x,n.z,70),i<70&&!$r()&&!n.vonRahim&&br(.8)};var Ss=0;function lA(n,e){if(e&&!e.wrack){e.vonRahim=1,r0(e),e.vy=8;return}Ee.explosion(n.x,n.z),Vr.explosion({x:n.x,y:n.y-.5,z:n.z,vonRahim:1})}var Y0=0;function cA(n,e){let t=ke("#sms");t.innerHTML="<i></i><div><b></b><span></span></div>",t.querySelector("i").textContent=n[0],t.querySelector("b").textContent=n,t.querySelector("span").textContent=e,t.classList.remove("weg"),t.classList.add("neu"),setTimeout(()=>t.classList.remove("neu"),60),Y0=7,Ee.sms()}var $0=0;Ee.liedText=n=>{ke("#lied").textContent="\u266A "+n,ke("#lied").classList.remove("weg"),$0=5};Vr.crash=(n,e,t)=>{n===M.auto&&(Ss=Math.max(Ss,le(e/30,0,.8)),Dt.funken(n.x+Math.sin(n.h)*2,n.y+.6,n.z+Math.cos(n.h)*2,8),e>13&&Ws((e-13)*1.6),t?.polizei&&br(1))};function hA(n){let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z;if(es<1&&Ft===0&&(es=Math.max(0,es-n*.02)),ke("#sterne").classList.toggle("such",jr>4),Ft>0&&!sy&&(mh=Math.max(mh,5.5),V_(),V0=null),sy=Ft,Ft>0){let i=!1;for(let s of[...xi,...Qi]){if(s.tot||s.wrack)continue;let r=Math.hypot(s.x-e,s.z-t);if(r<75&&M.zust!=="innen"){let a=1/r;if(r<12||Na(s.x,s.y+1.5,s.z,(e-s.x)*a,(M.y+1.2-s.y-1.5)*a,(t-s.z)*a,r).d>r-2){i=!0;break}}}if(jr=i?0:jr+n*(xi.some(s=>Math.hypot(s.x-e,s.z-t)<110)?1:.4),jr>14+Ft*5&&(Ft=0,es=0,jr=0,Ee.gut(),Ui("Abgeh\xE4ngt","#8fd694",1800),zt?.typ==="flucht"&&Sh(!0)),mh-=n,mh<=0&&xi.filter(s=>!s.wrack).length<Math.min(Ft+(Ft>2?1:0),pe.name==="tief"?3:6)){mh=4-Ft*.4;for(let s=0;s<12;s++){let r=Math.random()*6.28,a=95+Math.random()*60,l=Zt(e+Math.cos(r)*a,t+Math.sin(r)*a,o=>o.auto&&o.c<=3&&!o.tun,2);if(l&&Math.hypot(l.x-e,l.z-t)>75){let o=hi(l.x,l.z,e,t),c=o.find(f=>Math.hypot(f[0]-l.x,f[1]-l.z)>5);if(!c)continue;let h=vs("polizei",l.x,l.z,Math.atan2(c[0]-l.x,c[1]-l.z),{c:"#f2f3f3",art:"polizei",polizei:!0,sirene:1,behalten:!0,besatz:(Ft>2,2)});xi.push(h);break}}}}for(let i=xi.length-1;i>=0;i--){let s=xi[i],r=Math.hypot(s.x-e,s.z-t);if(s.wrack||Ft===0&&r>130||r>330){if(s.behalten=!1,!s.wrack){let a=mt.indexOf(s);a>=0&&mt.splice(a,1)}xi.splice(i,1);continue}if(s.art==="polizei"){if(Ft===0){s.sirene=0,Li(s,yi(s)<9?.4:0,Math.sin(J.t*.5)*.1,!1,n);continue}if(s.besatz>0){let a=M.auto?Math.hypot(M.auto.vx,M.auto.vz)<2.5:!0,l=a?le((r-11.5)*1.5,0,27):27;l>.5?gd(s,n,e,t,l):Li(s,yi(s)>.6?-1:0,0,yi(s)<1,n),s.steckt=Math.abs(yi(s))<.8?(s.steckt||0)+n:0;let o=M.auto?Math.hypot(M.auto.vx,M.auto.vz)<2.5:!0;if((r<17||s.steckt>4&&r<45)&&o&&Math.abs(yi(s))<1.2)for(;s.besatz>0&&Qi.length<8;){s.besatz--;let c=s.besatz?1:-1,h=new $n(bd[s.besatz%2]);Object.assign(h,{art:"polizist",x:s.x+Math.cos(s.h)*(s.T.B/2+.5)*c+Math.sin(s.h)*.5,z:s.z-Math.sin(s.h)*(s.T.B/2+.5)*c+Math.cos(s.h)*.5,y:s.y,h:Math.atan2(e-s.x,t-s.z),v:0,schuss:2.6+Math.random(),geld:60,wagen:s,steh:2.4+Math.random()*.6}),h.y=pt(h.x,h.z,s.y+.5),qr(h,0,0,.01),Ua(h),h.pist=ch(),V0||(V0=h,h.ruedi=!0,h.rufT=.55),Ee.geraeusch(.12,700,200,.3,s.x,s.z),Lt.push(h),Qi.push(h)}}else Li(s,0,0,!0,n)}}Yd=Math.max(0,Yd-n*.7);for(let i=Qi.length-1;i>=0;i--){let s=Qi[i],r=e-s.x,a=t-s.z,l=Math.hypot(r,a);if(s.tot){(s.tot>25||l>120)&&(s.weg(),Lt.splice(Lt.indexOf(s),1),Qi.splice(i,1));continue}if(l>90||Ft===0&&l>40){s.wagen&&!s.wagen.wrack&&mt.includes(s.wagen)&&s.wagen.art==="polizei"&&s.wagen.besatz++,s.weg(),Lt.splice(Lt.indexOf(s),1),Qi.splice(i,1);continue}if(s.pist?.schlitten&&(s.pist.schlitten.position.z*=Math.exp(-30*n)),s.bereit&&!s.pd&&(s.pd=1,s.b.R_Hand.add(s.pist),s.pist.position.set(.09,0,.03),s.pist.rotation.set(0,1.57,-1.57)),s.rufT>0&&(s.rufT-=n)<=0&&Ft>0&&(Nd("Ruedi: Sie sind verhaftet!"),Ee.sprich("Sie sind verhaftet!",.72)),s.steh=(s.steh||0)-n,(s.sT=(s.sT||0)-n)<0){s.sT=.3;let u=Math.max(l,.1);s.sicht=l<34&&Na(s.x,s.y+1.45,s.z,r/u,(M.y+1.1-s.y-1.45)/u,a/u,u).d>u-1}let o=M.zust==="innen",c=Ft>=1&&s.steh>-99&&l<30&&!o&&(Ft>=2||s.steh>0||l>3),h=c&&Ft>=2&&s.sicht&&s.steh<.6,f=Ft===0||o||s.steh>0||M.zust==="tot"?0:Ft>=2?s.sicht&&l<24?0:3.6:le((l-1.35)*2.2,0,4.4);if(Xr(s,e,t,f,n,Math.atan2(r,a)),s.zielt=c,s.nach=()=>{s.zielt&&s.b?(gt.set(e-s.x,M.y+1.1-s.y-1.4,t-s.z).normalize(),lh(s,s.pist,gt),Dt.folge(s.pist)):ul(s.pist)},h&&(s.schuss-=n,s.schuss<0)){s.pist.schlitten.position.z=-.03,s.schuss=.7+Math.random()*1.1,s.pist.updateWorldMatrix(!0,!1),s.pist.localToWorld(gt.set(0,.066,.185)),gi.set(e-gt.x,M.y+(M.auto?.9:1.1)-gt.y,t-gt.z).normalize();let u=.03+Math.min(.05,(M.auto?Math.hypot(M.auto.vx,M.auto.vz):M.v)*.009);gi.x+=(Math.random()-.5)*u*2,gi.y+=(Math.random()-.5)*u*1.4,gi.z+=(Math.random()-.5)*u*2,gi.normalize();let d=np(gt,gi,60,!1);Za.copy(gt).addScaledVector(gi,d.d),Dt.blitz(gt.x,gt.y,gt.z,gi,1,s.pist),Dt.spur(gt,Za),Dt.huelse(gt.x-gi.x*.15,gt.y,gt.z-gi.z*.15,s.h),Ee.schuss(s.x,s.z),eg(d,Za,9+Ft,!0,gi)}(Ft>0&&s.steh<0&&l<1.9&&M.zust==="fuss"||Ft>0&&Ft<2&&M.auto&&l<3&&Math.hypot(M.auto.vx,M.auto.vz)<1.5)&&(Yd+=n*1.7,Yd>1.8&&vy(!0))}}var zt=null;var Sl,Qa=[],Z0=[187,-612];function uA(){let n=(e,t)=>{let i=Zt(e,t,r=>r.c>=2&&r.c<=4,3),s=i.k.w/2+1.6;return{x:i.x-Math.cos(i.h)*s,z:i.z+Math.sin(i.h)*s}};Qa.push({...n(150,-560),typ:"kurier",n:"Gipfeli-Kurier",s:"G",f:"#e8a33d",t:"Bring Gipfeli an vier echte Adressen."},{...n(230,-700),typ:"rennen",n:"Runde um Allschwil",s:"R",f:"#4a90ff",t:"Fahr alle Tore der Runde ab, bevor die Zeit abl\xE4uft."},{...n(60,-640),typ:"flucht",n:"Abhauen",s:"A",f:"#ff5147",t:"Die Polizei jagt dich. H\xE4ng sie ab."});for(let e of Qa)e.m=fl(Pn,e.f),e.m.position.set(e.x,pt(e.x,e.z)-.1,e.z),e.m.scale.set(1.3,1.7,1.3);Sl=fl(Pn,"#ffd65a"),Sl.visible=!1}var fA=(n,e,t)=>{let i=0;for(let s of n)i+=Math.hypot(s[0]-e,s[1]-t),e=s[0],t=s[1];return i};function My(n){if(zt={typ:n.typ,n:n.n,i:0,z:[],zeit:0,m:n},Ee.gut(),Ui(n.n,"#ffd65a",1900),n.typ==="kurier"){let e=M.x,t=M.z;for(let i=0;i<4;i++){let s=ti(Ue.adr.a.filter(a=>{let l=Math.hypot(a[2]-e,a[3]-t);return l>220&&l<750})),r=Zt(s[2],s[3],a=>a.auto&&a.c<=4,3);if(!r){i--;continue}zt.z.push({x:r.x,z:r.z,n:Ue.adr.s[s[0]]+" "+s[1]}),e=r.x,t=r.z}}else if(n.typ==="rennen")for(let[e,t,i]of[["Binningerstrasse",427,-751],["Kirche",1450,-950],["Lindenplatz",1980,-1330],["Bachgraben",1350,-1560],["Hegenheimermattweg",760,-1330],["Oberwilerstrasse",520,-250],["Dorf",150,-640]]){let s=Zt(t,i,r=>r.auto&&r.c<=3,6);s&&zt.z.push({x:s.x,z:s.z,n:e})}else es=3,Ft=3,jr=0;if(zt.z.length){let e=0,t=M.x,i=M.z;for(let s of zt.z)e+=fA(hi(t,i,s.x,s.z),t,i),t=s.x,i=s.z;zt.zeit=e/(n.typ==="rennen"?11.5:8.5)+30,zt.lohn=Math.round(e/9),by()}else zt.lohn=600}function by(){let n=zt.z[zt.i];if(!n)return Sh(!0);Va(n.x,n.z,n.n),Sl.visible=!0,Sl.position.set(n.x,pt(n.x,n.z)-.2,n.z),Sl.scale.set(4,5,4)}function Sh(n,e){if(!zt)return;let t=zt;zt=null,Sl.visible=!1,ft.ziel=null,ft.route=[],Yr(""),n?(J.geld+=t.lohn,Ee.gut(),Ui("+"+t.lohn+" Fr.","#8fd694",2600)):e||(Ee.schlecht(),Ui("Zu sp\xE4t","#ff5147",2200)),wh()}function dA(n){for(let s of Qa)s.m.visible=!zt&&!$r()&&Math.hypot(s.x-M.x,s.z-M.z)<300,s.m.rotation.y+=n;if(O_(n))return;if(!zt)return Yr("");let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z;if(zt.typ==="flucht")return Yr("<b>Abhauen:</b> Verschwinde aus dem Blickfeld der Polizei");zt.zeit-=n;let i=zt.z[zt.i];Yr(`<b>${zt.typ==="kurier"?"Liefern":"N\xE4chstes Tor"}:</b> ${i.n} (${zt.i+1}/${zt.z.length}) &nbsp; ${Math.max(0,zt.zeit/60|0)}:${String(Math.max(0,zt.zeit%60|0)).padStart(2,"0")}`),Math.hypot(i.x-e,i.z-t)<6.5?(zt.i++,Ee.geld(),zt.i>=zt.z.length?Sh(!0):by()):zt.zeit<=0&&Sh(!1)}function wh(){(M.zust==="fuss"||M.zust==="auto")&&localStorage.setItem("aw_stand",JSON.stringify({geld:Math.round(J.geld),hat:M.hat,mun:M.mun,x:M.auto?M.auto.x:M.x,z:M.auto?M.auto.z:M.z,zeit:J.zeit,m:N_()}))}var jI=new I(0,1,0),W0=0;function pA(){let n=navigator.getGamepads?.()[0];if(!n)return null;let e=t=>Math.abs(t)<.14?0:t;return{lx:e(n.axes[0]),ly:e(n.axes[1]),rx:e(n.axes[2]),ry:e(n.axes[3]),rt:n.buttons[7]?.value||0,lt:n.buttons[6]?.value||0,a:n.buttons[0]?.pressed,y:n.buttons[3]?.pressed,b:n.buttons[1]?.pressed}}var ay=!1;function mA(n){let e=pA();if(e&&(Nt.dx+=e.rx*n*900,Nt.dy+=e.ry*n*600,e.y&&!ay&&j0(),ay=e.y),M.schuss-=n,M.lade>0&&(M.lade-=n,M.lade<=0)){let y=ip[M.waffe],_=Math.min(y.mag-M.mag[M.waffe],M.mun[M.waffe]);M.mag[M.waffe]+=_,M.mun[M.waffe]-=_}M.tr=Math.max(0,(M.tr||0)-n*1.5),M.rueck=_t(M.rueck||0,0,12,n),Nt.l&&M.waffe===2&&M.zust!=="tot"&&Q0();let t=(Sn.KeyD||Sn.ArrowRight?1:0)-(Sn.KeyA||Sn.ArrowLeft?1:0)+Ha.x+(e?.lx||0),i=(Sn.KeyW||Sn.ArrowUp?1:0)-(Sn.KeyS||Sn.ArrowDown?1:0)-Ha.y-(e?.ly||0);if(t=le(t,-1,1),i=le(i,-1,1),M.zust==="auto"){let y=M.auto;if(e&&(i=e.rt-e.lt||i),En.fahr?gd(y,n,...En.fahr):Li(y,i,t,Sn.Space||e?.a,n),M.x=y.x,M.z=y.z,M.y=y.y,M.h=y.h,M.v=yi(y),M.gas=i,y.schlupf>3.4&&y.boden&&Math.random()<.7){let x=Math.sin(y.h),w=Math.cos(y.h);for(let R of[1,-1])Dt.reifen(y.x-x*1.5+w*R*.8,y.y+.1,y.z-w*1.5-x*R*.8)}let _=ks(y.x,y.z,y.y);(_===4||_===8||_===3)&&Math.abs(M.v)>6&&Math.random()<.5&&Dt.staub(y.x-Math.sin(y.h)*2,y.y+.2,y.z-Math.cos(y.h)*2),M.ux=M.uz=M.vi=0,Wm(y.x,y.z,y.y)>1.3&&(y.vx*=1-n*2,y.vz*=1-n*2,y.leben=Math.min(y.leben,40),Qd()),y.wrack&&M.zust==="auto"&&Qd();return}if(M.zust==="tot"){M.totT-=n,M.f.x=M.x,M.f.z=M.z,M.f.y=M.y,M.f.takt(n),M.totT<=0&&_y();return}let s=Math.min(1,Math.hypot(t,i)),r=s>.05,a=Nt.r&&M.waffe>0||M.schuss>-.6&&M.waffe>0,l=(Sn.ShiftLeft||Sn.ShiftRight||e?.b||ei&&s>.94)&&!a,o=M.zust==="fuss"?Wm(M.x,M.z,M.y):0,c=o>1.15,h=s*(M.zust==="tram"?1.4:a?1.7:M.zust==="innen"?1.9:l?6.2:2.9)*(c?.4:o>.3?.6:1),f=Math.atan2(-t,i)+jt,u=r?Math.sin(f)*h:0,d=r?Math.cos(f)*h:0,p=M.luft?1.6:r?11:15;M.ux=_t(M.ux,u,p,n),M.uz=_t(M.uz,d,p,n),M.v=Math.hypot(M.ux,M.uz),!r&&M.v<.03&&(M.ux=M.uz=M.v=0);let v=a?jt:r?f:M.h;M.h=Xt(M.h+le(Xt(v-M.h)*(1-Math.exp(-13*n)),-12*n,12*n));let m=M.x,g=M.z,b=M.ux,E=M.uz;if(M.zust==="innen")M.x+=b*n,M.z+=E*n,ny(M,.28),M.y=M.ky=0;else if(M.zust==="tram"){let y=M.tram,_=le(M.tl/Zi.WL|0,0,Zi.N-1),x=y.w[_].h;M.sitz||(M.tl=le(M.tl-(b*Math.sin(x)+E*Math.cos(x))*n,1.5,Zi.N*Zi.WL-1.5),M.tq=le(M.tq+(b*Math.cos(x)-E*Math.sin(x))*n,-.42,.42));let w=T0(y,M.tl,M.sitz?M.tq>0?.78:-.78:M.tq,gt);if(M.th!==void 0){let R=Xt(w-M.th);jt+=R,M.h+=R}M.th=w,M.x=gt.x,M.y=M.ky=gt.y,M.z=gt.z,M.sitz&&(M.h=w)}else{M.th=void 0,(r||M.v>.02)&&qr(M,b,E,n,.3,(_,x)=>{let w=M.ux*_+M.uz*x;w<0&&(M.ux-=_*w,M.uz-=x*w)});for(let _ of mt){let x=M.x-_.x,w=M.z-_.z;if(Math.abs(x)>8||Math.abs(w)>8||M.y>_.y+_.T.H-.2||M.y<_.y-2.5)continue;let R=Math.sin(_.h),C=Math.cos(_.h),P=x*R+w*C,D=x*C-w*R,z=_.T.B/2+.28-Math.abs(D),N=_.T.L/2+.28-Math.abs(P),U=Math.hypot(_.vx,_.vz);z>0&&N>0&&(U>5&&_.vx*x+_.vz*w>0&&(Ws(U*3.2),_.vx*=.6,_.vz*=.6,Ee.aufprall()),z<N?(M.x+=C*Math.sign(D)*z,M.z-=R*Math.sign(D)*z):(M.x+=R*Math.sign(P)*N,M.z+=C*Math.sign(P)*N))}for(let _ of vh){let x=M.x-_.x,w=M.z-_.z,R=Math.hypot(x,w);R<1.5&&Math.abs(M.y-_.y)<3&&(_.v>3&&(Ws(_.v*9),Ee.aufprall()),M.x+=x/(R||1)*(1.5-R),M.z+=w/(R||1)*(1.5-R))}let y=pt(M.x,M.z,M.y+.45);c&&(y=Math.max(y,Vm(M.x,M.z)-1.32+Math.sin(J.t*2.2)*.04)),(Sn.Space||e?.a)&&!M.luft&&!c&&(M.vy=4.7,M.luft=!0),M.luft?(M.vy-=13*n,M.y+=M.vy*n,M.y<=y&&M.vy<=0&&(M.vy<-11&&!c&&Ws((-M.vy-11)*7),M.y=y,M.vy=0,M.luft=!1)):M.y-y>.6?(M.luft=!0,M.vy=0):M.y=_t(M.y,y,26,n),J.leben<100&&M.tr===0&&(J.leben=Math.min(100,J.leben+n*.35))}M.vi=M.zust==="tram"?M.sitz?0:M.v:_t(M.vi,Math.min(M.v+.2,Math.hypot(M.x-m,M.z-g)/Math.max(n,.001)),14,n),M.v<.05&&M.vi<.1&&(M.vi=0),M.vi>.6&&!M.luft&&!c&&(W0-=n*M.vi,W0<0&&(W0=M.vi>4?1.5:.78,Ee.schrittT(M.zust==="fuss"?ks(M.x,M.z,M.y):1)));let S=M.f;S.x=M.x,S.y=M.y,S.z=M.z,S.h=M.h,M.sitz?S.spiel("sitz",.3):S.lauf(M.vi,M.luft?.35:.16),M.schlag-=n,S.nach=()=>{if(S.b){if(ul(ta),ul(ja),M.waffe>0&&(a||M.lade>0)){Vt.getWorldDirection(gt),M.lade>0&&(gt.y-=.6),gt.y+=M.rueck*(M.waffe===1?.2:.07),gt.normalize();let y=M.waffe===1?ta:ja;lh(S,y,gt),Dt.folge(y);return}if(M.schlag>0){let y=Math.sin((1-M.schlag/.42)*Math.PI);gt.set(Math.sin(M.h),-.05,Math.cos(M.h)),S.zeig("R_UpperArm",gt,y),S.zeig("R_Forearm",gt,y),S.dreh("Spine1",.35*y,0,0)}}},S.takt(n)}var Si=new I,Mr=new I;function gA(n){if(En.frei){let[d,p,v,m,g,b,E]=En.frei;Vt.position.set(d,p,v),Vt.fov=E||50,Vt.updateProjectionMatrix(),Vt.lookAt(m,g,b);return}let e=Nt.r&&M.waffe?.0011:.0021;Math.abs(Nt.dx)+Math.abs(Nt.dy)>.5?xh=0:xh+=n,jt=Xt(jt-Nt.dx*e),$a=le($a+Nt.dy*e,-.85,1.25),Nt.dx=Nt.dy=0;let t,i,s=0,r=62;if(M.zust==="auto"){let d=M.auto,p=yi(d);if(bl===2){let v=Math.sin(d.h),m=Math.cos(d.h),g=d.T.t==="bus"?5.6:.55,b=d.T.H*.83;Vt.position.set(d.x+v*(d.T.L*.28),d.y+b,d.z+m*(d.T.L*.28)),xh>1.2&&(jt=d.h),gt.set(Math.sin(jt),-.06,Math.cos(jt)),Vt.lookAt(gi.copy(Vt.position).add(gt)),Vt.fov=_t(Vt.fov,70+Math.abs(p)*.25,4,n),Vt.updateProjectionMatrix();return}if(xh>1.1&&Math.abs(p)>2){let v=p<-2?d.h+Math.PI:d.h;jt=Xt(jt+Xt(v-jt)*(1-Math.exp(-n*2.6))),$a=_t($a,.17,1.6,n)}t=(d.T.L*1.12+1.5+Math.abs(p)*.035)*(bl===1?1.55:1)*X0,i=d.T.H*.78+.15,r=60+le(Math.abs(p)*.42,0,17),M.ky=Math.abs(M.ky-d.y)>3?d.y:_t(M.ky,d.y,16,n),Si.set(d.x,M.ky+i,d.z)}else{let d=Nt.r&&M.waffe>0;t=(M.zust==="innen"?2.6:M.zust==="tram"?1.5:d?1.75:bl===1?5.2:3.4)*X0,i=M.sitz?1.15:1.55,s=M.zust==="tram"?0:d?.52:.32,r=d?46:62,M.ky=Math.abs(M.ky-M.y)>2.5||M.zust==="tram"?M.y:_t(M.ky,M.y,M.luft?22:13,n),M.sx=_t(M.sx??s,s,10,n),M.kdz=_t(M.kdz??t,t,8,n),t=M.kdz,Si.set(M.x-Math.cos(jt)*M.sx,M.ky+i,M.z+Math.sin(jt)*M.sx),M.zust==="tram"&&bl===2&&(t=.01)}_h=_t(_h,0,7,n),G0=_t(G0,_h,42,n),yh=_t(yh,0,8,n),Mh=Math.max(0,Mh-n*1.6);for(let d of[ta,ja])d?.schlitten&&(d.schlitten.position.z*=Math.exp(-32*n));let a=$a-G0,l=jt+yh,o=Math.cos(a),c=-Math.sin(l)*o,h=Math.sin(a),f=-Math.cos(l)*o,u=t;if(M.zust==="innen")for(;u>.3;u-=.1){let d=Si.x+c*u,p=Si.y+h*u,v=Si.z+f*u;if(Math.abs(d)<yt.B/2-.15&&Math.abs(v)<yt.T/2-.15&&p>.15&&p<2.95)break}else if(M.zust!=="tram"){let d=Na(Si.x,Si.y,Si.z,c,h,f,t+.3);u=le(d.d-.3,.45,t)}{let d=M.kd??u;u<d?(M.kd=_t(d,u,20,n),M.kw=.35):(M.kw=(M.kw||0)-n)<0&&(M.kd=_t(d,u,4,n))}Mr.set(Si.x+c*M.kd,Si.y+h*M.kd,Si.z+f*M.kd),M.zust!=="innen"&&M.zust!=="tram"&&(Mr.y=Math.max(Mr.y,pt(Mr.x,Mr.z,Mr.y+1)+.25)),Ss>.01&&(Mr.x+=(Math.random()-.5)*Ss*.5,Mr.y+=(Math.random()-.5)*Ss*.5,Ss=_t(Ss,0,4,n)),Vt.position.copy(Mr),Vt.lookAt(Si.x,Si.y+(M.zust==="auto"?.25:0),Si.z),M.f&&M.f.root&&(M.f.root.visible=M.kd>.7||M.zust==="tram"),Vt.fov=_t(Vt.fov,r,6,n),Vt.updateProjectionMatrix()}var Kd=0,oy="";function Sy(n){let e=M.auto,t=J.innen?M.aussen.x:M.x,i=J.innen?M.aussen.z:M.z;if(J.frame%2===0&&z_(t,i,jt,J.innen?0:M.h,e?Math.abs(M.v):0),ke("#kreuz").classList.toggle("an",M.waffe>0&&M.zust!=="tot"&&(Nt.r||M.zust==="innen"||M.schuss>-1)),Kd-=n,Kd>0)return;Kd=.12,ke("#geld").textContent=Math.round(J.geld).toLocaleString("de-CH")+" Fr.",ke("#sterne").innerHTML=Ft?"\u2605\u2605\u2605\u2605\u2605".split("").map((d,p)=>p<Ft?`<b>${d}</b>`:d).join(""):"";let s=J.zeit|0,r=J.zeit%1*60|0;ke("#uhr").textContent=String(s).padStart(2,"0")+":"+String(r).padStart(2,"0"),ke("#waffe").textContent=M.waffe?`${ip[M.waffe].n} ${M.mag[M.waffe]} / ${M.mun[M.waffe]}`:"",ke("#lb").style.width=le(J.leben,0,100)+"%",ke("#lb").style.background=J.leben<30?"#e2574c":"#59b368",ke("#wb").style.width=M.weste+"%",ke("#tacho").innerHTML=e?`${Math.round(Math.abs(M.v)*3.6)} <small>km/h</small>${e.leben<60?`<br><small>Zustand ${Math.round(e.leben)} %</small>`:""}`:"";let a=Zt(t,i,d=>d.nm&&d.c<=5,2),l=null,o=26;if(!e&&!J.innen&&M.zust==="fuss")for(let d of Ue.adr.a){let p=Math.abs(d[2]-t)+Math.abs(d[3]-i);p<o&&(o=p,l=d)}let c=J.innen?yt.l.n||yt.typ:l?Ue.adr.s[l[0]]+" "+l[1]:a&&a.d<40?Ue.netz.names[a.k.nm]:ks(t,i)===5?"Im Wald":ks(t,i)===6?"Im Wasser":"Unterwegs",h=Tv(t,i)||"Grenzgebiet";c+h!==oy&&(oy=c+h,ke("#ort").innerHTML=`<b></b>${h}`,ke("#ort b").textContent=c),ft.blips=[...Ue.laeden.filter(d=>Math.abs(d.x-t)<300&&Math.abs(d.z-i)<300).map(d=>({x:d.x,z:d.z,art:"laden"})),...Fi.map(d=>({x:d.x,z:d.z,art:"tram",s:d.nr})),...rn&&rn!==e?[{x:rn.x,z:rn.z,art:"ev9"}]:[],...xi.map(d=>({x:d.x,z:d.z,art:"polizei"})),...U_(),...zt||$r()?[]:Qa.map(d=>({x:d.x,z:d.z,f:d.f,s:d.s})),...ft.ziel?[{x:ft.ziel.x,z:ft.ziel.z,art:"ziel"}]:[]],ft.ziel&&(Math.hypot(ft.ziel.x-t,ft.ziel.z-i)<12&&!zt&&!$r()?(ft.ziel=null,ft.route=[]):(J.tR=(J.tR||0)+.12)>2&&(J.tR=0,ft.route=hi(t,i,ft.ziel.x,ft.ziel.z)));let f=ei?"<kbd>Ein / Aus</kbd>":"<kbd>F</kbd>",u="";if(M.zust==="innen")u=M.z>yt.T/2-1.6&&Math.abs(M.x)<1.3?f+"Hinausgehen":Math.hypot(M.x-yt.kp[0],M.z-yt.kp[1])<3?f+"Einkaufen":"";else if(M.zust==="tram")u=M.tram.halt>1.5&&M.tram.tuer>.4?f+"Aussteigen: "+M.tram.haltName:f+(M.sitz?"Aufstehen":"Absitzen");else if(M.zust==="fuss"){let d=xy(),p=E0(M.x,M.z),v=!zt&&z0(M.x,M.z),m=!d&&!p&&!v&&py(),g=!zt&&!$r()&&Qa.find(b=>Math.hypot(b.x-M.x,b.z-M.z)<2.6);u=p?f+`Tram ${p.t.nr} nach ${w0(p.t)}`:v?f+`Mit ${v.wer} sprechen`:d?f+(d.n||Xd(d.a)[0])+" betreten":m?f+(m===rn?"Kia EV9 fahren":"Einsteigen"):g?f+`<b>${g.n}</b>: ${g.t}`:J.t<14?ei?"Links laufen, rechts umschauen":"<kbd>W A S D</kbd> laufen, <kbd>Maus</kbd> umschauen, <kbd>M</kbd> Karte":""}L_(u)}var Ka,wy=[],$d=new Map;function xA(){Ka=new qt,Ka.matrixAutoUpdate=!1;let n=new st({map:kv("BL 4123"),roughness:.5}),e=new dn(.5,.11),t=new dn(.3,.085),i=new st({map:vn(xn(256,72,r=>{r.strokeStyle="#fff",r.lineWidth=13,r.lineJoin="miter",r.beginPath(),r.moveTo(14,62),r.lineTo(14,10),r.moveTo(14,50),r.lineTo(74,10),r.moveTo(40,34),r.lineTo(84,62),r.lineTo(116,10),r.lineTo(116,62),r.lineTo(180,10),r.lineTo(236,62),r.stroke()})),transparent:!0,metalness:.9,roughness:.2});for(let[r,a,l,o,c]of[[e,n,.5,2.522,0],[e,n,.72,-2.522,Math.PI],[t,i,.985,2.475,0],[t,i,1,-2.513,Math.PI]]){let h=new et(r,a);h.position.set(0,l,o),h.rotation.y=c,r===t&&!c&&(h.rotation.x=-.45),Ka.add(h)}Pn.add(Ka);let s=new Set;Hs.forEach((r,a)=>{if(!(new Set(r.filter(([o])=>o.nm&&o.c<=4).map(([o])=>o.nm)).size<2))for(let[o,c]of r){if(!o.nm||o.c>4||o.L<16)continue;let h=o.nm+":"+Math.round(pr[a][0]/30)+":"+Math.round(pr[a][1]/30);if(s.has(h))continue;s.add(h);let f=c>0?o.p:[...o.p].reverse(),u=0,d,p,v;for(let m=1;m<f.length;m++){let g=Math.hypot(f[m][0]-f[m-1][0],f[m][1]-f[m-1][1]);if(u+g>9){let b=(9-u)/g;v=Math.atan2(f[m][0]-f[m-1][0],f[m][1]-f[m-1][1]);let E=o.w/2+.5;d=Ve(f[m-1][0],f[m][0],b)-Math.cos(v)*E,p=Ve(f[m-1][1],f[m][1],b)+Math.sin(v)*E;break}u+=g}d!==void 0&&wy.push({x:d,z:p,h:v,n:Ue.netz.names[o.nm]})}})}var vA=new sn(1.05,.2,.025),_A=new ln(.022,.022,2.5,8).translate(0,1.25,0),yA=new st({color:9146772,metalness:.7,roughness:.35}),ly=[],cy=1e9,hy=0;function MA(n){Math.abs(n.x-cy)+Math.abs(n.z-hy)>40&&(cy=n.x,hy=n.z,ly=wy.filter(t=>$d.has(t)||Math.abs(t.x-n.x)<130&&Math.abs(t.z-n.z)<130));let e=0;for(let t of ly){let i=Math.hypot(t.x-n.x,t.z-n.z),s=$d.get(t);if(i<65&&!s){if(e++)continue;let r=new qt,a=new et(vA,new st({map:vn(xn(512,98,(l,o,c)=>{l.fillStyle="#14479c",l.fillRect(0,0,o,c),l.strokeStyle="#fff",l.lineWidth=5,l.strokeRect(6,6,o-12,c-12),l.fillStyle="#fff",l.font="bold 56px Arial",l.textAlign="center",l.textBaseline="middle",Uf(l,t.n,o/2,c/2+4,o-36)})),roughness:.4}));a.position.y=2.42,r.add(a,new et(_A,yA)),r.position.set(t.x,pt(t.x,t.z),t.z),r.rotation.y=t.h+Math.PI/2,Ue.gruppe.add(r),$d.set(t,r)}else s&&i>85&&(Ue.gruppe.remove(s),s.children[0].material.map.dispose(),s.children[0].material.dispose(),$d.delete(t))}}var Qr,Jd=[];function bA(){Qr=new xc(16773596,0,75,.5,.55,1.25),Pn.add(Qr,Qr.target);for(let n=0;n<(ei?0:pe.name==="mittel"?2:4);n++){let e=new Is(16761466,0,22,1.5);Pn.add(e),Jd.push(e)}}var uy=0;function SA(n){let e=At.nacht.value,t=M.auto;if(t){let i=Math.sin(t.h),s=Math.cos(t.h);Qr.position.set(t.x+i*t.T.L*.45,t.y+.85,t.z+s*t.T.L*.45),Qr.target.position.set(t.x+i*20,t.y-.4+t.nn.y*0,t.z+s*20),Qr.target.updateMatrixWorld(),Qr.intensity=260*e}else Qr.intensity=0;if((uy-=n)<0&&Jd.length){uy=.3;let i=[];for(let s of ad){let r=s.a,a=Math.abs(r[0]-M.x)+Math.abs(r[1]-M.z);a<70&&i.push([a,r])}i.sort((s,r)=>s[0]-r[0]),Jd.forEach((s,r)=>{let a=i[r]?.[1];s.userData.an=!!a,a&&s.position.set(a[0]+Math.sin(a[2])*1.25,pt(a[0],a[1])+6,a[1]+Math.cos(a[2])*1.25)})}for(let i of Jd)i.intensity=i.userData.an?46*e:0}var vh=[],fy=0,dy=0,gh=0,jd=0,Zd=0,wA=n=>{if(M.zust!=="fuss"||M.v>4){Zd=0;return}let e=Ue.halte.find(t=>Math.hypot(t.x-n.x,t.z-n.z)<14);if(!e){Zd=0;return}(++Zd===25||Zd%150===0)&&dl([...e.L][Math.random()*e.L.size|0],n.x,n.z)};function ig(n){J.frame++,J.t+=n,At.zeit.value+=n,J.zeit=(J.zeit+n/120)%24,J.wetter!==void 0&&(J.regen=_t(J.regen,J.wetter,.4,n));let e=n>.034?2:1,t=n/e;vh=T_();for(let u=0;u<e;u++)mA(t);let i=J.innen?M.aussen:M,s={x:i.x,z:i.z},r=[...mt,...Lt.filter(u=>!u.tot),...vh];if(M.zust==="fuss"&&r.push(M),J.innen)for(let u of yt.figuren)u.takt(n,3);else{Kv(n,s,r,jt),jv(s),l_(n,s,jt,(d,p)=>{p===M.auto&&(br(d.art==="polizist"?2:.7),Dt.blut(d.x,d.y+1,d.z)),oh(d.x,d.z,25)});let u=[...Qi,...Fd()?.f?[Fd().f]:[]].filter(d=>!d.tot);E_(n,s,[...mt,...M.zust==="fuss"?[M]:[],...u],M.zust==="tram"?M.tram:null);for(let d of u)for(let p of vh){let v=d.x-p.x,m=d.z-p.z;if(Math.hypot(v,m)<1.55&&Math.abs(d.y-p.y)<3){let b=Math.cos(p.h),E=Math.sin(p.h),S=v*b-m*E,y=(S<0?-1.6:1.6)-S;d.x+=b*y,d.z-=E*y}}for(let d of vh)for(let p of mt){let v=p.x-d.x,m=p.z-d.z,g=Math.hypot(v,m),b=1.3+p.T.B/2;if(g<b){p.x+=v/g*(b-g),p.z+=m/g*(b-g);let E=(p.vx*v+p.vz*m)/g;E<0&&(p.vx-=v/g*E*1.3,p.vz-=m/g*E*1.3,E<-4&&(Gs(p,-E),Ee.knall(.6,p.x,p.z),p.art!=="spieler"&&(p.lose=2))),d.v>3&&(p.vx+=Math.sin(d.h)*d.v*n*6,p.vz+=Math.cos(d.h)*d.v*n*6)}}for(let d of mt)d.leben<40&&!d.wrack&&Math.random()<.25&&Dt.rauch(d.x+Math.sin(d.h)*d.T.L*.36,d.y+1,d.z+Math.cos(d.h)*d.T.L*.36,.7),d.brennt>0&&Math.random()<.8&&Dt.feuer(d.x+Math.sin(d.h)*d.T.L*.36,d.y+.9,d.z+Math.cos(d.h)*d.T.L*.36),d.wrack&&(d.wt=(d.wt||0)+n)<25&&Math.random()<.3&&(Dt.feuer(d.x,d.y+.8,d.z,1.1),Dt.rauch(d.x,d.y+1.6,d.z,1.3))}if(hA(n),J.innen||W_(n,M,jt),Y0>0&&(Y0-=n)<=0&&ke("#sms").classList.add("weg"),$0>0&&($0-=n)<=0&&ke("#lied").classList.add("weg"),Ee.radio(M.zust==="auto"&&M.auto===rn&&!rn.wrack),dA(n),gA(n),J.innen)for(let u of yt.figuren)u.verk&&!u.tot&&(u.h=Math.atan2(M.x-u.x,M.z-u.z));id(s.x,s.z,n),kf(Ya>19?2:4),Zm(n,s),SA(n),J.frame%5===0&&(iy(s),J.frame%10===0&&(MA(s),S_(s),wA(s))),Dt.takt(n,Ve(.16,1,tt.tag??1)),(dy+=n)>8&&(dy=0,wh());let a=M.x,l=M.z;Ee.hoerer(s.x,s.z,jt);let o=null,c=1e9;for(let u of xi)if(u.sirene){let d=Math.hypot(u.x-a,u.z-l);d<c&&(c=d,o=u)}let h=null,f=1e9;for(let u of Fi)for(let d of u.w){let p=Math.hypot(d.position.x-a,d.position.z-l);p<f&&(f=p,h={x:d.position.x,z:d.position.z,v:u.v,in:M.tram===u})}J.frame%3===0&&Ee.takt(M.auto,M.auto?M.v:0,M.gas||0,h,o,At.nacht.value),tt.farb&&(tt.farb.uniforms.treff.value=le((M.tr||0)*.8+(J.leben<25?.25:0),0,.9),tt.farb.uniforms.tot.value=_t(tt.farb.uniforms.tot.value,M.zust==="tot"?.9:0,3,n)),J.innen&&(Ja.environment=Pn.environment,Ja.environmentIntensity=.25)}function eo(n){if(J.innen){mn.toneMappingExposure=.5,Oi?(Oi.passes[0].scene=Ja,Oi.render(n)):mn.render(Ja,Vt);return}Z_(n,Pn,Vt,mn),e_(Vt,M),Ka.visible=!!rn&&!rn.wrack,rn&&(Qv(rn,Ka.matrix),Ka.matrixWorldNeedsUpdate=!0),Oi?(Oi.passes[0].scene=Pn,Oi.render(n)):mn.render(Pn,Vt)}var Ya=16.7,yl=0,Ml=0,q0=6;function Ey(n){requestAnimationFrame(Ey);let e=n-fy;if(fy=n,e>250||e<=0?yl=Ml=0:(Ya+=(e-Ya)*(Math.abs(e-Ya)>Ya*.6?.35:.12),yl+=e),J.param.has("test")&&!J.live)return;if(J.pause||ft.karte||J.shop){yl=Ml=0,!ft.karte&&J.frame>0&&J.shop&&eo(.016);return}let t=le(Ya+le((yl-Ml-Ya)*.08,-2,2),1,50);Ml+=t,Math.abs(yl-Ml)>200&&(yl=Ml=0),ig(t/1e3),eo(t/1e3),Sy(t/1e3),J.t>8&&(gh=gh?gh*.985+e*.015:e,(q0-=e/1e3)<0&&(q0=3,gh>23&&jd<4&&(jd++,q0=5,gh=0,Ty(K0()*Math.pow(.86,jd)))))}function Ty(n){mn.setPixelRatio(n),mn.setSize(innerWidth,innerHeight,!1),Oi&&(Oi.setPixelRatio(n),Oi.setSize(innerWidth,innerHeight))}En.tick=(n=1,e=1/30,t=!0)=>{for(let i=0;i<n;i++)ig(e);t&&(eo(e),Kd=0,Sy(e))};addEventListener("resize",()=>{Vt.aspect=innerWidth/innerHeight,Vt.updateProjectionMatrix(),Ty(K0()*Math.pow(.86,jd)),ft.karte&&Ga()});function to(n){J.pause=n,Ee.halt(n),ke("#menu").classList.toggle("weg",!n),ke("#hud").classList.toggle("weg",n),n&&(document.exitPointerLock?.(),ke("#zeit").value=J.zeit,ke("#los").textContent=J.t>1?"Weiterspielen":"Spielen",wh())}async function sg(n){let e=performance.now();for(;performance.now()-e<6e4;){let t=kf(24);if(id(M.x,M.z,.016,!0),!t&&Ev(M.x,M.z,n))break;await new Promise(i=>setTimeout(i,t?0:40))}}async function EA(){try{Gc.r=mn,Xa(.05,"Himmel wird geladen"),await $_(mn,Pn),Xa(.12,"Karte wird geladen"),await wv(mn,Xa),Lv(),Zv(Pn),x_(Pn),Xa(.72,"Leute ziehen ein"),await o_(Pn),b_(Pn,ld()),await I_(),uA(),F_({S:M,szene:Pn,sterne:e=>{es=Ft=e,jr=0},stern:()=>Ft,treffer:Ws,trefferLinie:np,einschlag:eg,speichern:wh,munition:()=>{M.hat[1]=1,M.mun[1]+=60,M.waffe===0&&bh(1)}},Vs&&!J.param.has("test")?Vs.m:[]),H_({szene:Pn,polA:()=>xi,cops:()=>Qi,stern:()=>Ft,nachricht:cA,trefferLinie:np,einschlagen:lA}),bA(),xA(),ta=ch(),ja=h_(),M.f=new $n(ah);let n=()=>{if(M.f.b?.R_Hand&&ta.parent!==M.f.b.R_Hand)for(let e of[ta,ja])M.f.b.R_Hand.add(e),e.position.set(.09,0,.03),e.rotation.set(0,1.57,-1.57);requestAnimationFrame(n)};n(),ng(),ft.sp=M,ea(...Z0,Math.PI),Vs&&!J.param.has("test")&&(J.geld=Vs.geld??500,M.hat=Vs.hat||M.hat,M.mun=Vs.mun||M.mun,J.zeit=le(Vs.zeit??15.4,8,19),Vs.x&&ea(Vs.x,Vs.z,Math.PI)),J.param.has("zeit")&&(J.zeit=+J.param.get("zeit")),J.param.has("x")&&ea(+J.param.get("x"),+J.param.get("z"),+(J.param.get("h")||0)),Zm(.016,M),tp(),Oi=K_(mn,Pn,Vt),Oi&&(Oi.setPixelRatio(mn.getPixelRatio()),Oi.setSize(innerWidth,innerHeight)),id(M.x,M.z,.016,!0),Xa(.85,"H\xE4user werden gebaut"),await sg(pe.name==="tief"?160:320),M.y=M.ky=pt(M.x,M.z),ig(.016),eo(.016),J.t=0,Xa(1,"Bereit"),ke("#laden").classList.add("weg"),J.param.has("test")?(ke("#hud").classList.remove("weg"),window.__bereit=!0):to(!0),requestAnimationFrame(Ey)}catch(n){console.error(n),ke("#ladetext").textContent="Das Spiel konnte nicht starten: "+n.message+". Bitte Seite neu laden oder einen aktuellen Chrome, Edge, Firefox oder Safari verwenden."}}D_({klick:()=>{!J.pause&&M.zust!=="tot"&&Q0()},rad:n=>{if(!J.pause&&!M.auto){let e=M.waffe;do e=(e+(n>0?1:2))%3;while(!M.hat[e]);bh(e)}},pause:()=>to(!0),karteZu:()=>Pd(),sprung:(n,e)=>{Pd(),M.zust==="innen"&&J0(),M.zust==="tram"&&(M.zust="fuss",M.tram=null,M.sitz=!1),M.auto&&Qd();let t=Zt(n,e,i=>i.c<=5||i.c===7,3);ea(t?t.x:n,t?t.z:e,0),t&&(jt=M.h=Math.atan2(n-t.x,e-t.z));for(let i of mt.filter(s=>s!==rn))mt.splice(mt.indexOf(i),1);J.pause=!0,ke("#laden").classList.remove("weg"),Xa(.6,"Die Umgebung wird geladen"),sg(pe.name==="tief"?120:260).then(()=>{ea(M.x,M.z),ke("#laden").classList.add("weg"),J.pause=!1,tp(),ei||zd()})},taste:n=>{if(n==="Escape"&&J.shop)return ep();if(n==="KeyM"||n==="Escape"&&ft.karte){ft.karte?Pd():J.pause||Id(J.innen?{...M.aussen,h:0}:M);return}if(n==="Escape"||n==="KeyP"){(ei||!document.pointerLockElement)&&to(!J.pause);return}if(!(J.pause||ft.karte||M.zust==="tot")){if((n==="KeyF"||n==="Enter")&&(J.shop?ep():j0()),n==="KeyE"&&tp(),n==="KeyC"&&(bl=(bl+1)%3),n==="KeyN"&&M.auto===rn&&Ee.weiter(),n==="KeyR"&&yy(),n==="KeyQ"){let e=M.waffe;do e=(e+1)%3;while(!M.hat[e]);bh(e)}if(/Digit[123]/.test(n)&&bh(+n[5]-1),n==="KeyH"&&M.auto){Ee.hupe();for(let e of mt)e.art==="ki"&&Math.hypot(e.x-M.x,e.z-M.z)<20&&(e.geduld=1.5)}}}});ke("#los").onclick=()=>{Ee.start(),to(!1),ei?document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}):zd()};ke("#kartenknopf").onclick=()=>{Ee.start(),to(!1),Id(M)};ke("#q").value=pe.name;ke("#q").onchange=n=>{localStorage.setItem("aw_q",n.target.value),wh(),location.search="",location.search||location.reload()};ke("#ton").value=localStorage.getItem("aw_ton")??.8;ke("#ton").oninput=n=>Ee.lautstaerke(+n.target.value);ke("#zeit").oninput=n=>{J.zeit=+n.target.value,eo(.016)};ke("#regen").onclick=()=>{J.wetter=J.wetter?0:1,J.pause&&(J.regen=J.wetter,eo(.016))};ke("#szu").onclick=ep;document.addEventListener("visibilitychange",()=>{document.hidden&&J.t>1&&!J.pause&&!J.param.has("test")&&to(!0)});EA();export{En as debug};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
