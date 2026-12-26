var Em=0,Of=1,wm=2;var Lr=1,Tm=2,Na=3,js=0,Fn=1,Ot=2,Es=0,za=1,Dr=2,kf=3,Hf=4,Am=5;var Nr=100,Rm=101,Cm=102,Im=103,Pm=104,Lm=200,Dm=201,Nm=202,zm=203,Gf=204,Vf=205,Um=206,Fm=207,Bm=208,Om=209,km=210,Hm=211,Gm=212,Vm=213,Wm=214,Cc=0,Ic=1,Pc=2,xa=3,Lc=4,Dc=5,Nc=6,zc=7,oh=0,Xm=1,qm=2,yi=0,sl=1,rl=2,al=3,zr=4,ol=5,ll=6,cl=7,Rf="attached",Ym="detached",Wf=300,ws=301,er=302,hl=303,ul=304,Di=1e3,_i=1001,Uc=1002,jt=1003,lh=1004;var Xf=1005;var yn=1006,Zm=1007;var di=1008;var Vn=1009,qf=1010,Yf=1011,Ua=1012,ch=1013,Fi=1014,Cn=1015,ln=1016,hh=1017,uh=1018,Ur=1020,Zf=35902,$f=35899,Jf=1021,Kf=1022,jn=1023,ji=1026,is=1027,Ts=1028,fh=1029,tr=1030,dh=1031;var ph=1033,fl=33776,dl=33777,pl=33778,ml=33779,mh=35840,gh=35841,xh=35842,_h=35843,vh=36196,yh=37492,Mh=37496,bh=37488,Sh=37489,gl=37490,Eh=37491,wh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,Ih=37813,Ph=37814,Lh=37815,Dh=37816,Nh=37817,zh=37818,Uh=37819,Fh=37820,Bh=37821,Oh=36492,kh=36494,Hh=36495,Gh=36283,Vh=36284,xl=36285,Wh=36286,$m=2200,Jm=2201,Km=2202,Mo=2300,Fc=2301,Ac=2302,Cf=2303,_r=2400,vr=2401,bo=2402,Xh=2500,Qm=2501;var jm=3200;var _l=0,e0=1,As="",Kt="srgb",So="srgb-linear",Eo="linear",Dt="srgb";var Rc=7680;var t0=519,n0=512,i0=513,s0=514,Qf=515,r0=516,a0=517,jf=518,ed=519,o0=35044,vl=35048;var td="300 es",vi=2e3,$s=2001;function Cx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ix={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ix.Float16Array=Float16Array);function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function l0(){let n=_a("canvas");return n.style.display="block",n}var Pp={},va=null;function nd(...n){let e="THREE."+n.shift();va?va("log",e,...n):console.log(e,...n)}function c0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=c0(n);let e="THREE."+n.shift();if(va)va("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=c0(n);let e="THREE."+n.shift();if(va)va("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Kn(...n){let e=n.join(" ");e in Pp||(Pp[e]=!0,Ge(...n))}function h0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var u0={[Cc]:Cc,[Pc]:Nc,[Lc]:Lc,[xa]:Dc,[Ic]:Ic,[Nc]:Pc,[zc]:zc,[Dc]:xa},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ju=Math.PI/180,wo=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function Lx(n,e){return(n%e+e)%e}function Ku(n,e,t){return(1-t)*n+t*e}function qh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function id(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||o!==f||c!==d||h!==m){let p=o*f+c*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-l;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);g=Math.sin(g*v)/b,l=Math.sin(l*v)/b,o=o*g+f*l,c=c*g+d*l,h=h*g+m*l,u=u*g+_*l}else{o=o*g+f*l,c=c*g+d*l,h=h*g+m*l,u=u*g+_*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=l*m+h*u+o*d-c*f,e[t+1]=o*m+h*f+c*u-l*d,e[t+2]=c*m+h*d+l*f-o*u,e[t+3]=h*m-l*u-o*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),u=l(r/2),f=o(i/2),d=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],f=i+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>l&&i>u){let d=2*Math.sqrt(1+i-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),h=2*(l*t-r*s),u=2*(r*i-a*t);return this.x=t+o*c+a*u-l*h,this.y=i+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qu=new N,Lp=new Bt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],v=s[1],b=s[4],w=s[7],M=s[2],y=s[5],x=s[8];return r[0]=a*_+l*v+o*M,r[3]=a*p+l*b+o*y,r[6]=a*g+l*w+o*x,r[1]=c*_+h*v+u*M,r[4]=c*p+h*b+u*y,r[7]=c*g+h*w+u*x,r[2]=f*_+d*v+m*M,r[5]=f*p+d*b+m*y,r[8]=f*g+d*w+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,f=l*o-h*r,d=c*r-a*o,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(l*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(i*o-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ju=new it,Dp=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zx(){let n={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[So]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var vt=zx();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,Bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=_a("canvas")),na.width=e.width,na.height=e.height;let s=na.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ux=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ef(s[a].image)):r.push(ef(s[a]))}else r=ef(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Fx=0,tf=new N,Tn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=yn,a=di,l=jn,o=Vn,c=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=nr(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Wf;Tn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],m=o[9],_=o[2],p=o[6],g=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,w=(d+1)/2,M=(g+1)/2,y=(h+f)/4,x=(u+_)/4,S=(m+p)/4;return b>w&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=y/i,r=x/i):w>M?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=y/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=x/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oc=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends Oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Mr=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,o,c,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,h,u,f,d,m,_,p)}set(e,t,i,s,r,a,l,o,c,h,u,f,d,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ia.setFromMatrixColumn(e,0).length(),r=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-l*o,t[2]=_-f*c,t[6]=m+d*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*h,d=o*u,m=c*h,_=c*u;t[0]=f+_*l,t[4]=m*l-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=d*l-m,t[6]=_+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*h,d=o*u,m=c*h,_=c*u;t[0]=f-_*l,t[4]=-a*u,t[8]=m+d*l,t[1]=d+m*l,t[5]=a*h,t[9]=_-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=l*h,_=l*u;t[0]=o*h,t[4]=m*c-d,t[8]=f*c+_,t[1]=o*u,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,d=a*c,m=l*o,_=l*c;t[0]=o*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*o,d=a*c,m=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=l*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bx,e,Ox)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Vs.crossVectors(i,oi),Vs.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Vs.crossVectors(i,oi)),Vs.normalize(),$l.crossVectors(oi,Vs),s[0]=Vs.x,s[4]=$l.x,s[8]=oi.x,s[1]=Vs.y,s[5]=$l.y,s[9]=oi.y,s[2]=Vs.z,s[6]=$l.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],v=i[3],b=i[7],w=i[11],M=i[15],y=s[0],x=s[4],S=s[8],I=s[12],T=s[1],C=s[5],L=s[9],P=s[13],U=s[2],F=s[6],H=s[10],k=s[14],$=s[3],G=s[7],q=s[11],ae=s[15];return r[0]=a*y+l*T+o*U+c*$,r[4]=a*x+l*C+o*F+c*G,r[8]=a*S+l*L+o*H+c*q,r[12]=a*I+l*P+o*k+c*ae,r[1]=h*y+u*T+f*U+d*$,r[5]=h*x+u*C+f*F+d*G,r[9]=h*S+u*L+f*H+d*q,r[13]=h*I+u*P+f*k+d*ae,r[2]=m*y+_*T+p*U+g*$,r[6]=m*x+_*C+p*F+g*G,r[10]=m*S+_*L+p*H+g*q,r[14]=m*I+_*P+p*k+g*ae,r[3]=v*y+b*T+w*U+M*$,r[7]=v*x+b*C+w*F+M*G,r[11]=v*S+b*L+w*H+M*q,r[15]=v*I+b*P+w*k+M*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=o*d-c*f,b=l*d-c*u,w=l*f-o*u,M=a*d-c*h,y=a*f-o*h,x=a*u-l*h;return t*(_*v-p*b+g*w)-i*(m*v-p*M+g*y)+s*(m*b-_*M+g*x)-r*(m*w-_*y+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*l-i*a,b=t*o-s*a,w=t*c-r*a,M=i*o-s*l,y=i*c-r*l,x=s*c-r*o,S=h*_-u*m,I=h*p-f*m,T=h*g-d*m,C=u*p-f*_,L=u*g-d*_,P=f*g-d*p,U=v*P-b*L+w*C+M*T-y*I+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return e[0]=(l*P-o*L+c*C)*F,e[1]=(s*L-i*P-r*C)*F,e[2]=(_*x-p*y+g*M)*F,e[3]=(f*y-u*x-d*M)*F,e[4]=(o*T-a*P-c*I)*F,e[5]=(t*P-s*T+r*I)*F,e[6]=(p*w-m*x-g*b)*F,e[7]=(h*x-f*w+d*b)*F,e[8]=(a*L-l*T+c*S)*F,e[9]=(i*T-t*L-r*S)*F,e[10]=(m*y-_*w+g*v)*F,e[11]=(u*w-h*y-d*v)*F,e[12]=(l*I-a*C-o*S)*F,e[13]=(t*C-i*I+s*S)*F,e[14]=(_*b-m*M-p*v)*F,e[15]=(h*M-u*b+f*v)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,f=r*c,d=r*h,m=r*u,_=a*h,p=a*u,g=l*u,v=o*c,b=o*h,w=o*u,M=i.x,y=i.y,x=i.z;return s[0]=(1-(_+g))*M,s[1]=(d+w)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(d-w)*y,s[5]=(1-(f+g))*y,s[6]=(p+v)*y,s[7]=0,s[8]=(m+b)*x,s[9]=(p-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ia.set(s[0],s[1],s[2]).length(),l=ia.set(s[4],s[5],s[6]).length(),o=ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/l,u=1/o;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,t.setFromRotationMatrix(Ri),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=vi,o=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,_;if(o)m=r/(a-r),_=a*r/(a-r);else if(l===vi)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===$s)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=vi,o=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,_;if(o)m=1/(a-r),_=a/(a-r);else if(l===vi)m=-2/(a-r),_=-(a+r)/(a-r);else if(l===$s)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ia=new N,Ri=new Ve,Bx=new N(0,0,0),Ox=new N(1,1,1),Vs=new N,$l=new N,oi=new N,zp=new Ve,Up=new Bt,An=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kx=0,Fp=new N,sa=new Bt,ds=new Ve,Jl=new N,oo=new N,Hx=new N,Gx=new Bt,Bp=new N(1,0,0),Op=new N(0,1,0),kp=new N(0,0,1),Hp={type:"added"},Vx={type:"removed"},ra={type:"childadded",child:null},nf={type:"childremoved",child:null},sf=!0,rf=!0,Mn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new An,i=new Bt,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new it}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=sf,this.matrixWorldAutoUpdate=rf,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(Bp,e)}rotateY(e){return this.rotateOnAxis(Op,e)}rotateZ(e){return this.rotateOnAxis(kp,e)}translateOnAxis(e,t){return Fp.copy(e).applyQuaternion(this.quaternion),this.position.add(Fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bp,e)}translateY(e){return this.translateOnAxis(Op,e)}translateZ(e){return this.translateOnAxis(kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jl.copy(e):Jl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(oo,Jl,this.up):ds.lookAt(Jl,oo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(ds),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hp),ra.child=e,this.dispatchEvent(ra),ra.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vx),nf.child=e,this.dispatchEvent(nf),nf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hp),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rf=e}};Mn.DEFAULT_UP=new N(0,1,0);var sn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},dr={h:0,s:0,l:0};function af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Lx(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=af(a,r,e+1/3),this.g=af(a,r,e),this.b=af(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=f0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return vt.workingToColorSpace(Gn.copy(this),e),Math.round(ut(Gn.r*255,0,255))*65536+Math.round(ut(Gn.g*255,0,255))*256+Math.round(ut(Gn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case i:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-i)/u+2;break;case r:o=(i-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Kt){vt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(dr),Ci.s===0&&(Ci.h=dr.h),dr.s===0&&(dr.h=Ci.h);let i=Ku(Ci.h,dr.h,t),s=Ku(Ci.s,dr.s,t),r=Ku(Ci.l,dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Ee;Ee.NAMES=f0;var Ao=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var es=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new N,ps=new N,of=new N,ms=new N,aa=new N,oa=new N,Gp=new N,lf=new N,cf=new N,hf=new N,uf=new yt,ff=new yt,df=new yt,Ro=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ii.subVectors(s,t),ps.subVectors(i,t),of.subVectors(e,t);let a=Ii.dot(Ii),l=Ii.dot(ps),o=Ii.dot(of),c=ps.dot(ps),h=ps.dot(of),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*o-l*h)*f,m=(a*h-l*o)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,ms)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,ms.x),o.addScaledVector(a,ms.y),o.addScaledVector(l,ms.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return uf.setScalar(0),ff.setScalar(0),df.setScalar(0),uf.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,i),df.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uf,r.x),a.addScaledVector(ff,r.y),a.addScaledVector(df,r.z),a}static isFrontFacing(e,t,i,s){return Ii.subVectors(i,t),ps.subVectors(e,t),Ii.cross(ps).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ii.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;aa.subVectors(s,i),oa.subVectors(r,i),lf.subVectors(e,i);let o=aa.dot(lf),c=oa.dot(lf);if(o<=0&&c<=0)return t.copy(i);cf.subVectors(e,s);let h=aa.dot(cf),u=oa.dot(cf);if(h>=0&&u<=h)return t.copy(s);let f=o*u-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(i).addScaledVector(aa,a);hf.subVectors(e,r);let d=aa.dot(hf),m=oa.dot(hf);if(m>=0&&d<=m)return t.copy(r);let _=d*c-o*m;if(_<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(i).addScaledVector(oa,l);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Gp.subVectors(r,s),l=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Gp,l);let g=1/(p+_+f);return a=_*g,l=f*g,t.copy(i).addScaledVector(aa,a).addScaledVector(oa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lo),Ql.subVectors(this.max,lo),la.subVectors(e.a,lo),ca.subVectors(e.b,lo),ha.subVectors(e.c,lo),!pf(Xx,la,ca,ha,Ql)))return!1;Ws.subVectors(ca,la),Xs.subVectors(ha,ca),pr.subVectors(la,ha);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-pr.z,pr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,pr.z,0,-pr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-pr.y,pr.x,0];return pf(t,la,ca,ha,Ql)?(jl.crossVectors(Ws,Xs),t=[jl.x,jl.y,jl.z],pf(t,la,ca,ha,Ql)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gs=[new N,new N,new N,new N,new N,new N,new N,new N],Pi=new N,Kl=new zi,la=new N,ca=new N,ha=new N,Ws=new N,Xs=new N,pr=new N,lo=new N,Ql=new N,jl=new N,mr=new N,Xx=[1,0,0,0,1,0,0,0,1];function pf(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){mr.fromArray(n,r);let l=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),o=e.dot(mr),c=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var gn=new N,ec=new ne,qx=0,ft=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=o0,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?id(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nx(e,this.array)}};var ba=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sa=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yx=new zi,co=new N,mf=new N,Un=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(mf)),this.expandByPoint(co.copy(e.center).sub(mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zx=0,xi=new Ve,gf=new Mn,ua=new N,li=new zi,ho=new zi,Ki=new N,tc=new N,nc=new N,nt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?Sa:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return gf.lookAt(e),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(tc.addVectors(this.boundingBox.min,li.min),nc.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(tc),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ho.setFromBufferAttribute(l),this.morphTargetsRelative?(tc.addVectors(li.min,ho.min),nc.addVectors(li.max,ho.max),li.expandByPoint(tc),li.expandByPoint(nc)):(li.expandByPoint(ho.min),li.expandByPoint(ho.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ki.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ki));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ki.fromBufferAttribute(l,c),o&&(ua.fromBufferAttribute(e,c),Ki.add(ua)),s=Math.max(s,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ft(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)l[I]=new N,o[I]=new N;let h=new N,u=new N,f=new N,d=new ne,m=new ne,_=new ne,p=new N,g=new N;function v(I,T,C){c[I]=c[T]=c[C]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),m.sub(d),_.sub(d);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(L),l[I].add(p),l[T].add(p),l[C].add(p),o[I].add(g),o[T].add(g),o[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,T=b.length;I<T;++I){let C=b[I],L=C.start,P=C.count;for(let U=L,F=Math.min(e.count,L+P);U<F;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new N,M=new N,y=new N,x=new N;function S(I){y.fromBufferAttribute(s,I),x.copy(y);let T=l[I];w.copy(T),w.sub(y.multiplyScalar(y.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),M.crossVectors(x,T);let L=M.dot(o[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,T=i.count;I<T;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),l.add(h),o.add(h),c.add(h),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h),d=0,m=0;for(let _=0,p=o.length;_<p;_++){l.isInterleavedBufferAttribute?d=o[_]*l.data.stride+l.offset:d=o[_]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ft(f,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);o.push(d)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xf=new N,$x=new N,Jx=new it,Li=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xf.subVectors(i,t).cross($x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jx.getNormalMatrix(e),s=this.coplanarPoint(xf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kx=0,Ui=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=za,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Vf,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xs=new N,_f=new N,ic=new N,sc=new N,br=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_f.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),sc.copy(this.origin).sub(_f);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ic),l=sc.dot(this.direction),o=-sc.dot(ic),c=sc.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*o-l,f=a*l-o,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-m?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_f).addScaledVector(ic,f),d}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,w=Math.abs(o),M=Math.abs(c),y=Math.abs(h),x,S,I,T,C,L,P,U,F,H,k,$;if(w>=M&&w>=y?(I=o,L=u,F=m,$=g,o>=0?(x=c,S=h,T=f,C=d,P=_,U=p,H=v,k=b):(x=h,S=c,T=d,C=f,P=p,U=_,H=b,k=v)):M>=y?(I=c,L=f,F=_,$=v,c>=0?(x=h,S=o,T=d,C=u,P=p,U=m,H=b,k=g):(x=o,S=h,T=u,C=d,P=m,U=p,H=g,k=b)):(I=h,L=d,F=p,$=b,h>=0?(x=o,S=c,T=u,C=f,P=m,U=_,H=g,k=v):(x=c,S=o,T=f,C=u,P=_,U=m,H=v,k=g)),I===0)return null;let G=x/I,q=S/I,ae=1/I,ce=T-G*L,Xe=C-q*L,Z=P-G*F,fe=U-q*F,Ie=H-G*$,ke=k-q*$,Me=Ie*fe-ke*Z,Ze=ce*ke-Xe*Ie,qt=Z*Xe-fe*ce;if(s){if(Me<0||Ze<0||qt<0)return null}else if((Me<0||Ze<0||qt<0)&&(Me>0||Ze>0||qt>0))return null;let $e=Me+Ze+qt;if($e===0)return null;let pt=ae*(Me*L+Ze*F+qt*$);return($e>0?pt<0:pt>0)?null:this.at(pt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vp=new Ve,gr=new br,rc=new Un,Wp=new N,ac=new N,oc=new N,lc=new N,Xp=new N,qp=new N,Yp=new N,cc=new ne,hc=new ne,uc=new ne,vf=new yt,fc=new yt,Zp=new N,dc=new N,Qe=class extends Mn{constructor(e=new nt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){fc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(vf.fromBufferAttribute(a[c],t),l?fc.addScaledVector(vf,u):fc.addScaledVector(vf.sub(i),u))}i.add(fc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(rc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(rc,Wp)===null||gr.origin.distanceToSquared(Wp)>(e.far-e.near)**2))&&(Vp.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Vp),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,M=b;w<M;w+=3){let y=l.getX(w),x=l.getX(w+1),S=l.getX(w+2);s=pc(this,g,e,i,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=l.getX(p),b=l.getX(p+1),w=l.getX(p+2);s=pc(this,a,e,i,c,h,u,v,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,M=b;w<M;w+=3){let y=w,x=w+1,S=w+2;s=pc(this,g,e,i,c,h,u,y,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let v=p,b=p+1,w=p+2;s=pc(this,a,e,i,c,h,u,v,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Qx(n,e,t,i,s,r,a,l){let o;if(e.side===Fn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===js,l),o===null)return null;dc.copy(l),dc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(dc);return c<t.near||c>t.far?null:{distance:c,point:dc.clone(),object:n}}function pc(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,ac),n.getVertexAttribute("position",o,oc),n.getVertexAttribute("position",c,lc);let h=Qx(n,e,t,i,ac,oc,lc,Zp);if(h){let u=new N;Ro.getBarycoord(Zp,ac,oc,lc,u),s&&(n.getVertexAttribute("uv",l,cc),n.getVertexAttribute("uv",o,hc),n.getVertexAttribute("uv",c,uc),h.uv=new ne().addScaledVector(cc,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),r&&(n.getVertexAttribute("uv1",l,cc),n.getVertexAttribute("uv1",o,hc),n.getVertexAttribute("uv1",c,uc),h.uv1=new ne().addScaledVector(cc,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),a&&(n.getVertexAttribute("normal",l,Xp),n.getVertexAttribute("normal",o,qp),n.getVertexAttribute("normal",c,Yp),h.normal=new N().addScaledVector(Xp,u.x).addScaledVector(qp,u.y).addScaledVector(Yp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new N,materialIndex:0};Ro.getNormal(ac,oc,lc,f.normal),h.face=f,h.barycoord=u}return h}var uo=new yt,$p=new yt,Jp=new yt,Kp=new yt,fo=new yt,mc=new N,yf=new Un,Qp=new Ve,Mf=new br,Co=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rf,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(s),e.ray.intersectsSphere(yf)!==!1&&(Qp.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(Qp),!(this.boundingBox!==null&&Mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mf)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(fo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,fo),i.x=fo.x,i.y=fo.y,i.z=fo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$p.fromBufferAttribute(s.attributes.skinIndex,e),Jp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(uo.copy(t),t.set(0,0,0,0)):(uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jp.getComponent(r);if(a!==0){let l=$p.getComponent(r);Kp.copy(uo).applyMatrix4(i.boneInverses[l]).applyMatrix4(i.bones[l].matrixWorld),t.addScaledVector(Kp,a)}}return t.isVector4&&(t.w=uo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},vs=class extends Tn{constructor(e=null,t=1,i=1,s,r,a,l,o,c=jt,h=jt,u,f){super(null,a,l,o,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jp=new Ve,jx=new Ve,Io=class n{constructor(e=[],t=[]){this.uuid=nr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ve;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:jx;jp.multiplyMatrices(l,t[r]),jp.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new vs(t,e,e,jn,Cn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Ea),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},hi=class extends ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new Ve,em=new Ve,gc=[],tm=new zi,e_=new Ve,po=new Qe,mo=new Un,on=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,e_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),tm.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),mo.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),em.multiplyMatrices(i,fa),po.matrixWorld=em,po.raycast(e,gc);for(let a=0,l=gc.length;a<l;a++){let o=gc[a];o.instanceId=r,o.object=this,t.push(o)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Ts,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new Un,t_=new ne(.5,.5),xc=new N,ts=class{constructor(e=new Li,t=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],b=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,g-m,M-v).normalize(),s[1].setComponents(c+a,d+h,g+m,M+v).normalize(),s[2].setComponents(c+l,d+u,g+_,M+b).normalize(),s[3].setComponents(c-l,d-u,g-_,M-b).normalize(),i)s[4].setComponents(o,f,p,w).normalize(),s[5].setComponents(c-o,d-f,g-p,M-w).normalize();else if(s[4].setComponents(c-o,d-f,g-p,M-w).normalize(),t===vi)s[5].setComponents(c+o,d+f,g+p,M+w).normalize();else if(t===$s)s[5].setComponents(o,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=t_.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xc.x=s.normal.x>0?e.max.x:e.min.x,xc.y=s.normal.y>0?e.max.y:e.min.y,xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=new Ve,Hc=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ts),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Js=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new N,Vc=new N,im=new Ve,go=new br,_c=new Un,bf=new N,sm=new N,wa=class extends Mn{constructor(e=new nt,t=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Gc.fromBufferAttribute(t,s-1),Vc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new Fe(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,e.ray.intersectsSphere(_c)===!1)return;im.copy(s).invert(),go.copy(e.ray).applyMatrix4(im);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){let g=h.getX(_),v=h.getX(_+1),b=vc(this,e,go,o,g,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(d),g=vc(this,e,go,o,_,p,m-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,p=m-1;_<p;_+=c){let g=vc(this,e,go,o,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=vc(this,e,go,o,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function vc(n,e,t,i,s,r,a){let l=n.geometry.attributes.position;if(Gc.fromBufferAttribute(l,s),Vc.fromBufferAttribute(l,r),t.distanceSqToSegment(Gc,Vc,bf,sm)>i)return;bf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bf);if(!(c<e.near||c>e.far))return{distance:c,point:sm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var rm=new N,am=new N,Sr=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rm.fromBufferAttribute(t,s),am.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rm.distanceTo(am);e.setAttribute("lineDistance",new Fe(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new Ve,If=new br,yc=new Un,Mc=new N,Er=class extends Mn{constructor(e=new nt,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;om.copy(s).invert(),If.copy(e.ray).applyMatrix4(om);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,_=d;m<_;m++){let p=c.getX(m);Mc.fromBufferAttribute(u,p),lm(Mc,p,o,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Mc.fromBufferAttribute(u,m),lm(Mc,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function lm(n,e,t,i,s,r,a){let l=If.distanceSqToPoint(n);if(l<t){let o=new N;If.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Po=class extends Tn{constructor(e=[],t=ws,i,s,r,a,l,o,c,h){super(e,t,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends Tn{constructor(e,t,i,s,r,a,l,o,c){super(e,t,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends Tn{constructor(e,t,i=Fi,s,r,a,l=jt,o=jt,c,h=ji,u=1){if(h!==ji&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lo=class extends ys{constructor(e,t=Fi,i=ws,s,r,a=jt,l=jt,o,c=ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Do=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class n extends nt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function m(_,p,g,v,b,w,M,y,x,S,I){let T=w/x,C=M/S,L=w/2,P=M/2,U=y/2,F=x+1,H=S+1,k=0,$=0,G=new N;for(let q=0;q<H;q++){let ae=q*C-P;for(let ce=0;ce<F;ce++){let Xe=ce*T-L;G[_]=Xe*v,G[p]=ae*b,G[g]=U,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[g]=y>0?1:-1,h.push(G.x,G.y,G.z),u.push(ce/x),u.push(1-q/S),k+=1}}for(let q=0;q<S;q++)for(let ae=0;ae<x;ae++){let ce=f+ae+F*q,Xe=f+ae+F*(q+1),Z=f+(ae+1)+F*(q+1),fe=f+(ae+1)+F*q;o.push(ce,Xe,fe),o.push(Xe,Z,fe),$+=6}l.addGroup(d,$,I),d+=$,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xn=class n extends nt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=i/2,g=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(d,2));function v(){let w=new N,M=new N,y=0,x=(t-e)/i;for(let S=0;S<=r;S++){let I=[],T=S/r,C=T*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,U=P*o+l,F=Math.sin(U),H=Math.cos(U);M.x=C*F,M.y=-T*i+p,M.z=C*H,u.push(M.x,M.y,M.z),w.set(F,x,H).normalize(),f.push(w.x,w.y,w.z),d.push(P,1-T),I.push(m++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let T=_[I][S],C=_[I+1][S],L=_[I+1][S+1],P=_[I][S+1];(e>0||I!==0)&&(h.push(T,C,P),y+=3),(t>0||I!==r-1)&&(h.push(C,L,P),y+=3)}c.addGroup(g,y,0),g+=y}function b(w){let M=m,y=new ne,x=new N,S=0,I=w===!0?e:t,T=w===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),m++;let C=m;for(let L=0;L<=s;L++){let U=L/s*o+l,F=Math.cos(U),H=Math.sin(U);x.x=I*H,x.y=p*T,x.z=I*F,u.push(x.x,x.y,x.z),f.push(0,T,0),y.x=F*.5+.5,y.y=H*.5*T+.5,d.push(y.x,y.y),m++}for(let L=0;L<s;L++){let P=M+L,U=C+L;w===!0?h.push(U,U+1,P):h.push(U+1,U,P),S+=3}c.addGroup(g,S,w===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new ne:new N);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],l=new N,o=new Ve;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Aa=class extends ui{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=o-this.aX,d=c-this.aY;o=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wc=class extends Aa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sd(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let f=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+u)+(o-l)/u;f*=h,d*=h,s(a,l,f,d)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var cm=new N,hm=new N,Sf=new sd,Ef=new sd,wf=new sd,Xc=class extends ui{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(hm.subVectors(s[0],s[1]).add(s[0]),c=hm);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(cm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Sf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,_,p),Ef.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,_,p),wf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ef.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Sf.calc(o),Ef.calc(o),wf.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function um(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function n_(n,e){let t=1-n;return t*t*e}function i_(n,e){return 2*(1-n)*n*e}function s_(n,e){return n*n*e}function vo(n,e,t,i){return n_(n,e)+i_(n,t)+s_(n,i)}function r_(n,e){let t=1-n;return t*t*t*e}function a_(n,e){let t=1-n;return 3*t*t*n*e}function o_(n,e){return 3*(1-n)*n*n*e}function l_(n,e){return n*n*n*e}function yo(n,e,t,i,s){return r_(n,e)+a_(n,t)+o_(n,i)+l_(n,s)}var No=class extends ui{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(yo(e,s.x,r.x,a.x,l.x),yo(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends ui{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(yo(e,s.x,r.x,a.x,l.x),yo(e,s.y,r.y,a.y,l.y),yo(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends ui{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends ui{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends ui{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(e,s.x,r.x,a.x),vo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends ui{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(e,s.x,r.x,a.x),vo(e,s.y,r.y,a.y),vo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(um(l,o.x,c.x,h.x,u.x),um(l,o.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Pf=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:Xc,CubicBezierCurve:No,CubicBezierCurve3:qc,EllipseCurve:Aa,LineCurve:zo,LineCurve3:Yc,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Zc,SplineCurve:Fo}),$c=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Pf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bo=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Uo(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let l=new No(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,l,o),this}absellipse(e,t,i,s,r,a,l,o){let c=new Aa(e,t,i,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ra=class extends Bo{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Bo().fromJSON(s))}return this}};function c_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=d0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i&&(r=p_(n,e,r,t)),n.length>80*t){l=n[0],o=n[1];let h=l,u=o;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<l&&(l=d),m<o&&(o=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return Oo(r,a,t,l,o,c,0),a}function d0(n,e,t,i,s){let r;if(s===w_(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=fm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=fm(a/i|0,n[a],n[a+1],r);return r&&Ca(r,r.next)&&(Ho(r),r=r.next),r}function Tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Oo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&v_(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(r?u_(n,i,s,r):h_(n)){e.push(o.i,n.i,c.i),Ho(n),n=c.next,l=c.next;continue}if(n=c,n===l){a?a===1?(n=f_(Tr(n),e),Oo(n,e,t,i,s,r,2)):a===2&&d_(n,e,t,i,s,r):Oo(Tr(n),e,t,i,s,r,1);break}}}function h_(n){let e=n.prev,t=n,i=n.next;if(Qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,l=e.y,o=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(l,o,c),f=Math.max(s,r,a),d=Math.max(l,o,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&xo(s,l,r,o,a,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function u_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Qt(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(l,o,c),m=Math.min(h,u,f),_=Math.max(l,o,c),p=Math.max(h,u,f),g=Lf(d,m,e,t,i),v=Lf(_,p,e,t,i),b=n.prevZ,w=n.nextZ;for(;b&&b.z>=g&&w&&w.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&xo(l,h,o,u,c,f,b.x,b.y)&&Qt(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=d&&w.x<=_&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&xo(l,h,o,u,c,f,w.x,w.y)&&Qt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=_&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&xo(l,h,o,u,c,f,b.x,b.y)&&Qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=v;){if(w.x>=d&&w.x<=_&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&xo(l,h,o,u,c,f,w.x,w.y)&&Qt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function f_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ca(i,s)&&m0(i,t,t.next,s)&&ko(i,s)&&ko(s,i)&&(e.push(i.i,t.i,s.i),Ho(t),Ho(t.next),t=n=s),t=t.next}while(t!==n);return Tr(t)}function d_(n,e,t,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&b_(a,l)){let o=g0(a,l);a=Tr(a,a.next),o=Tr(o,o.next),Oo(a,e,t,i,s,r,0),Oo(o,e,t,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function p_(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*i,o=r<a-1?e[r+1]*i:n.length,c=d0(n,l,o,i,!1);c===c.next&&(c.steiner=!0),s.push(M_(c))}s.sort(m_);for(let r=0;r<s.length;r++)t=g_(s[r],t);return t}function m_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function g_(n,e){let t=x_(n,e);if(!t)return e;let i=g0(t,n);return Tr(i,i.next),Tr(t,t.next)}function x_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ca(n,t))return t;do{if(Ca(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=o&&i!==t.x&&p0(s<c?i:r,s,o,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ko(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&__(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function __(n,e){return Qt(n.prev,n,e.prev)<0&&Qt(e.next,n,n.next)<0}function v_(n,e,t,i){let s=n;do s.z===0&&(s.z=Lf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,y_(s)}function y_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Lf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function M_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function p0(n,e,t,i,s,r,a,l){return(s-a)*(e-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(i-l)}function xo(n,e,t,i,s,r,a,l){return!(n===a&&e===l)&&p0(n,e,t,i,s,r,a,l)}function b_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!S_(n,e)&&(ko(n,e)&&ko(e,n)&&E_(n,e)&&(Qt(n.prev,n,e.prev)||Qt(n,e.prev,e))||Ca(n,e)&&Qt(n.prev,n,n.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ca(n,e){return n.x===e.x&&n.y===e.y}function m0(n,e,t,i){let s=Sc(Qt(n,e,t)),r=Sc(Qt(n,e,i)),a=Sc(Qt(t,i,n)),l=Sc(Qt(t,i,e));return!!(s!==r&&a!==l||s===0&&bc(n,t,e)||r===0&&bc(n,i,e)||a===0&&bc(t,n,i)||l===0&&bc(t,e,i))}function bc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Sc(n){return n>0?1:n<0?-1:0}function S_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&m0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ko(n,e){return Qt(n.prev,n,n.next)<0?Qt(n,e,n.next)>=0&&Qt(n,n.prev,e)>=0:Qt(n,e,n.prev)<0||Qt(n,n.next,e)<0}function E_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function g0(n,e){let t=Df(n.i,n.x,n.y),i=Df(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function fm(n,e,t,i){let s=Df(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Df(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Nf=class{static triangulate(e,t,i=2){return c_(e,t,i)}},yr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];dm(e),pm(i,e);let a=e.length;t.forEach(dm);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,pm(i,t[o]);let l=Nf.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function dm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Go=class n extends nt{constructor(e=new Ra([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:T_,b,w=!1,M,y,x,S;if(g){b=g.getSpacedPoints(h),w=!0,f=!1;let te=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,te),y=new N,x=new N,S=new N}f||(p=0,d=0,m=0,_=0);let I=l.extractPoints(c),T=I.shape,C=I.holes;!yr.isClockWise(T)&&(T=T.reverse());for(let te=0,de=C.length;te<de;te++){let le=C[te];yr.isClockWise(le)&&(C[te]=le.reverse())}function P(te){let le=10000000000000001e-36,Pe=te[0];for(let _e=1;_e<=te.length;_e++){let at=_e%te.length,He=te[at],gt=He.x-Pe.x,Et=He.y-Pe.y,Lt=gt*gt+Et*Et,O=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Pe.x),Math.abs(Pe.y)),pn=le*O*O;if(Lt<=pn){te.splice(at,1),_e--;continue}Pe=He}}P(T),C.forEach(P);let U=C.length,F=T;for(let te=0;te<U;te++){let de=C[te];T=T.concat(de)}function H(te,de,le){return de||Ke("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(de,le)}let k=T.length;function $(te,de,le){let Pe,_e,at,He=te.x-de.x,gt=te.y-de.y,Et=le.x-te.x,Lt=le.y-te.y,O=He*He+gt*gt,pn=He*Lt-gt*Et;if(Math.abs(pn)>Number.EPSILON){let xt=Math.sqrt(O),kt=Math.sqrt(Et*Et+Lt*Lt),he=de.x-gt/xt,tn=de.y+He/xt,Je=le.x-Lt/kt,tt=le.y+Et/kt,D=((Je-he)*Lt-(tt-tn)*Et)/(He*Lt-gt*Et);Pe=he+He*D-te.x,_e=tn+gt*D-te.y;let A=Pe*Pe+_e*_e;if(A<=2)return new ne(Pe,_e);at=Math.sqrt(A/2)}else{let xt=!1;He>Number.EPSILON?Et>Number.EPSILON&&(xt=!0):He<-Number.EPSILON?Et<-Number.EPSILON&&(xt=!0):Math.sign(gt)===Math.sign(Lt)&&(xt=!0),xt?(Pe=-gt,_e=He,at=Math.sqrt(O)):(Pe=He,_e=gt,at=Math.sqrt(O/2))}return new ne(Pe/at,_e/at)}let G=[];for(let te=0,de=F.length,le=de-1,Pe=te+1;te<de;te++,le++,Pe++)le===de&&(le=0),Pe===de&&(Pe=0),G[te]=$(F[te],F[le],F[Pe]);let q=[],ae,ce=G.concat();for(let te=0,de=U;te<de;te++){let le=C[te];ae=[];for(let Pe=0,_e=le.length,at=_e-1,He=Pe+1;Pe<_e;Pe++,at++,He++)at===_e&&(at=0),He===_e&&(He=0),ae[Pe]=$(le[Pe],le[at],le[He]);q.push(ae),ce=ce.concat(ae)}let Xe;if(p===0)Xe=yr.triangulateShape(F,C);else{let te=[],de=[];for(let le=0;le<p;le++){let Pe=le/p,_e=d*Math.cos(Pe*Math.PI/2),at=m*Math.sin(Pe*Math.PI/2)+_;for(let He=0,gt=F.length;He<gt;He++){let Et=H(F[He],G[He],at);Ze(Et.x,Et.y,-_e),Pe===0&&te.push(Et)}for(let He=0,gt=U;He<gt;He++){let Et=C[He];ae=q[He];let Lt=[];for(let O=0,pn=Et.length;O<pn;O++){let xt=H(Et[O],ae[O],at);Ze(xt.x,xt.y,-_e),Pe===0&&Lt.push(xt)}Pe===0&&de.push(Lt)}}Xe=yr.triangulateShape(te,de)}let Z=Xe.length,fe=m+_;for(let te=0;te<k;te++){let de=f?H(T[te],ce[te],fe):T[te];w?(x.copy(M.normals[0]).multiplyScalar(de.x),y.copy(M.binormals[0]).multiplyScalar(de.y),S.copy(b[0]).add(x).add(y),Ze(S.x,S.y,S.z)):Ze(de.x,de.y,0)}for(let te=1;te<=h;te++)for(let de=0;de<k;de++){let le=f?H(T[de],ce[de],fe):T[de];w?(x.copy(M.normals[te]).multiplyScalar(le.x),y.copy(M.binormals[te]).multiplyScalar(le.y),S.copy(b[te]).add(x).add(y),Ze(S.x,S.y,S.z)):Ze(le.x,le.y,u/h*te)}for(let te=p-1;te>=0;te--){let de=te/p,le=d*Math.cos(de*Math.PI/2),Pe=m*Math.sin(de*Math.PI/2)+_;for(let _e=0,at=F.length;_e<at;_e++){let He=H(F[_e],G[_e],Pe);Ze(He.x,He.y,u+le)}for(let _e=0,at=C.length;_e<at;_e++){let He=C[_e];ae=q[_e];for(let gt=0,Et=He.length;gt<Et;gt++){let Lt=H(He[gt],ae[gt],Pe);w?Ze(Lt.x,Lt.y+b[h-1].y,b[h-1].x+le):Ze(Lt.x,Lt.y,u+le)}}}Ie(),ke();function Ie(){let te=s.length/3;if(f){let de=0,le=k*de;for(let Pe=0;Pe<Z;Pe++){let _e=Xe[Pe];qt(_e[2]+le,_e[1]+le,_e[0]+le)}de=h+p*2,le=k*de;for(let Pe=0;Pe<Z;Pe++){let _e=Xe[Pe];qt(_e[0]+le,_e[1]+le,_e[2]+le)}}else{for(let de=0;de<Z;de++){let le=Xe[de];qt(le[2],le[1],le[0])}for(let de=0;de<Z;de++){let le=Xe[de];qt(le[0]+k*h,le[1]+k*h,le[2]+k*h)}}i.addGroup(te,s.length/3-te,0)}function ke(){let te=s.length/3,de=0;Me(F,de),de+=F.length;for(let le=0,Pe=C.length;le<Pe;le++){let _e=C[le];Me(_e,de),de+=_e.length}i.addGroup(te,s.length/3-te,1)}function Me(te,de){let le=te.length;for(;--le>=0;){let Pe=le,_e=le-1;_e<0&&(_e=te.length-1);for(let at=0,He=h+p*2;at<He;at++){let gt=k*at,Et=k*(at+1),Lt=de+Pe+gt,O=de+_e+gt,pn=de+_e+Et,xt=de+Pe+Et;$e(Lt,O,pn,xt)}}}function Ze(te,de,le){o.push(te),o.push(de),o.push(le)}function qt(te,de,le){pt(te),pt(de),pt(le);let Pe=s.length/3,_e=v.generateTopUV(i,s,Pe-3,Pe-2,Pe-1);Rt(_e[0]),Rt(_e[1]),Rt(_e[2])}function $e(te,de,le,Pe){pt(te),pt(de),pt(Pe),pt(de),pt(le),pt(Pe);let _e=s.length/3,at=v.generateSideWallUV(i,s,_e-6,_e-3,_e-2,_e-1);Rt(at[0]),Rt(at[1]),Rt(at[3]),Rt(at[1]),Rt(at[2]),Rt(at[3])}function pt(te){s.push(o[te*3+0]),s.push(o[te*3+1]),s.push(o[te*3+2])}function Rt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return A_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pf[s.type]().fromJSON(s)),new n(i,e.options)}},T_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],l=e[i*3],o=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(l,o),new ne(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ne(a,1-o),new ne(c,1-u),new ne(f,1-m),new ne(_,1-g)]:[new ne(l,1-o),new ne(h,1-u),new ne(d,1-m),new ne(p,1-g)]}};function A_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class n extends nt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,u=new N,f=new ne,d=new N,m=new N,_=new N,p=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:p=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),o.push(d.x,d.y,d.z),_.copy(m)}for(let v=0;v<=t;v++){let b=i+v*h*s,w=Math.sin(b),M=Math.cos(b);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*w,u.y=e[y].y,u.z=e[y].x*M,a.push(u.x,u.y,u.z),f.x=v/t,f.y=y/(e.length-1),l.push(f.x,f.y);let x=o[3*y+0]*w,S=o[3*y+1],I=o[3*y+0]*M;c.push(x,S,I)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){let w=b+v*e.length,M=w,y=w+e.length,x=w+e.length+1,S=w+1;r.push(M,y,S),r.push(x,S,y)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class n extends nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,u=e/l,f=t/o,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*f-a;for(let b=0;b<c;b++){let w=b*u-r;m.push(w,-v,0),_.push(0,0,1),p.push(b/l),p.push(1-g/o)}}for(let g=0;g<o;g++)for(let v=0;v<l;v++){let b=v+c*g,w=v+c*(g+1),M=v+1+c*(g+1),y=v+1+c*g;d.push(b,w,y),d.push(w,M,y)}this.setIndex(d),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class n extends nt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],o=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,m=new ne;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let g=r+p/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),o.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){let p=_*(i+1);for(let g=0;g<i;g++){let v=g+p,b=v,w=v+i+1,M=v+i+2,y=v+1;l.push(b,w,y),l.push(w,M,y)}}this.setIndex(l),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xo=class n extends nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let v=[],b=g/i,w=a+b*l,M=e*Math.cos(w),y=Math.sqrt(e*e-M*M),x=0;g===0&&a===0?x=.5/t:g===i&&o===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,T=s+I*r;u.x=-y*Math.cos(T),u.y=M,u.z=y*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(I+x,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let b=h[g][v+1],w=h[g][v],M=h[g+1][v],y=h[g+1][v+1];(g!==0||a>0)&&d.push(b,w,y),(g!==i-1||o<Math.PI)&&d.push(w,M,y)}this.setIndex(d),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qo=class n extends nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],u=[],f=new N,d=new N,m=new N;for(let _=0;_<=i;_++){let p=a+_/i*l;for(let g=0;g<=s;g++){let v=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,b=(s+1)*(_-1)+p,w=(s+1)*_+p;o.push(g,v,w),o.push(v,b,w)}this.setIndex(o),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mm(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mm(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let s in i)e[s]=i[s]}return e}function mm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function R_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Bi={clone:Fr,merge:Wn},C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=R_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ia=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=oh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jc=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _o(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function P_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function gm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=n[l+o]}return s}function L_(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_r,endingEnd:_r}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case vr:r=e,l=2*t-i;break;case bo:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case vr:a=e,o=2*i-t;break;case bo:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,v=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*_+.5*m,w=d*p-d*_;for(let M=0;M!==l;++M)r[M]=g*a[h+M]+v*a[c+M]+b*a[o+M]+w*a[u+M];return r}},Zo=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[o+f]*h;return r}},jc=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends Ks{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),_=1-m;for(let p=0;p!==l;++p)r[p]=a[c+p]*_+a[o+p]*m;return r}let f=l*2,d=e-1;for(let m=0;m!==l;++m){let _=a[c+m],p=a[o+m],g=d*f+m*2,v=u[g],b=u[g+1],w=e*f+m*2,M=h[w],y=h[w+1],x=N_(i,t,v,M,s);r[m]=x0(x,_,b,y,p)}return r}};function x0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function D_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function N_(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=x0(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=D_(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_o(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case Ac:t=this.InterpolantFactoryMethodSmooth;break;case Cf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Ac;case this.InterpolantFactoryMethodBezier:return Cf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;_o(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_o(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Ke("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ke("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Px(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ac,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function _m(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Fc;var Ms=class extends Qn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Mo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};$o.prototype.ValueTypeName="color";var La=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};La.prototype.ValueTypeName="number";var th=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Bt.slerpFlat(r,0,a,c-l,a,c,o);return r}},Qs=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Qn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Mo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};Ar.prototype.ValueTypeName="vector";var Rr=class{constructor(e="",t=-1,i=[],s=Xh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=nr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,l=i.length;a!==l;++a)t.push(U_(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Qn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=P_(o);o=gm(o,1,h),c=gm(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new La(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function z_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return La;case"vector":case"vector2":case"vector3":case"vector4":return Ar;case"color":return $o;case"quaternion":return Qs;case"bool":case"boolean":return Ms;case"string":return bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function U_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=z_(n.type);if(n.times===void 0){let i=[],s=[];L_(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),_o(n.settings)&&(t.settings={inTangents:Ys(n.settings.inTangents,Float32Array),outTangents:Ys(n.settings.outTangents,Float32Array)}),t}var Zs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(vm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!vm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function vm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nh=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new nh,Cr=class{constructor(e){this.manager=e!==void 0?e:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=new WeakMap,ih=class extends Cr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=da.get(a);u===void 0&&(u=[],da.set(a,u)),u.push({onLoad:t,onError:s})}return a}let l=_a("img");function o(){h(),t&&t(this);let u=da.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}da.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Zs.remove(`image:${e}`);let f=da.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}da.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Zs.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Jo=class extends Cr{constructor(e){super(e)}load(e,t,i,s){let r=new Tn,a=new ih(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ss=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ir=class extends Ss{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tf=new Ve,ym=new N,Mm=new N,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ec=new N,wc=new Bt,Qi=new N,Ko=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ec,wc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,wc,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ec,wc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,wc,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qs=new N,bm=new ne,Sm=new ne,zn=class extends Ko{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ju*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Ju*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Sm),t.subVectors(Sm,bm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ju*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zf=class extends Pr{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=wo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qo=class extends Ss{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uf=class extends Pr{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},ns=class extends Ss{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fi=class extends Ko{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var jo=class extends Ss{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var el=class extends nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Af=new WeakMap,tl=class extends Cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zs.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Af.has(a)===!0?(s&&s(Af.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Af.set(o,c),Zs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zs.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pa=-90,ma=1,Da=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(pa,ma,e,t);s.layers=this.layers,this.add(s);let r=new zn(pa,ma,e,t);r.layers=this.layers,this.add(r);let a=new zn(pa,ma,e,t);a.layers=this.layers,this.add(a);let l=new zn(pa,ma,e,t);l.layers=this.layers,this.add(l);let o=new zn(pa,ma,e,t);o.layers=this.layers,this.add(o);let c=new zn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sh=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=F_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function F_(){this._document.hidden===!1&&this.reset()}var rh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)i[r+l]=i[l];a=t}else{a+=t;let l=t/a;this._mixBufferRegion(i,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=t*this._origIndex;this._mixBufferRegion(i,s,o,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(i[o]!==i[o+t]){l.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Bt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,a,e,t,e,i),Bt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=t+l;e[o]=e[o]*a+e[i+l]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]+e[i+a]*s}}},ad="\\[\\]\\.:\\/",B_=new RegExp("["+ad+"]","g"),od="[^"+ad+"]",O_="[^"+ad.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",od),H_=/(WCOD+)?/.source.replace("WCOD",O_),G_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),V_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),W_=new RegExp("^"+k_+H_+G_+V_+"$"),X_=["material","materials","bones","map"],Tc=["__proto__","constructor","prototype"],Ff=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(e){let t=W_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tc.includes(i)||Tc.includes(t.objectIndex)||Tc.includes(s)||Tc.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Ff;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,l=new Array(a),o={endingStart:_r,endingEnd:_r};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);l[c]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Jm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,l=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let o=(e-r)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let a=this._updateTime(t),l=this._updateWeight(e);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Qm:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulateAdditive(l);break;case Xh:default:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulate(s,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Km;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===$m){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let l=Math.floor(s/t);s-=t*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(i?(s.endingStart=vr,s.endingEnd=vr):(e?s.endingStart=this.zeroSlopeAtStart?vr:_r:s.endingStart=bo,t?s.endingEnd=this.zeroSlopeAtEnd?vr:_r:s.endingEnd=bo),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=t,l[1]=r+e,o[1]=i,this}},q_=new Float32Array(1),il=class extends Ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,l=e._interpolants,o=i.uuid,c=this._bindingsByRootAndName,h=c.get(o);h===void 0&&(h=new Map,c.set(o,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h.get(d);if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,o,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;m=new rh(Xt.create(i,d,_),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,o,d),a[u]=m}l[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let l=a.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,o[h]=c,o.pop(),e._byClipCacheIndex=null;let u=l.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,l=a.get(s),o=t[t.length-1],c=e._cacheIndex;o._cacheIndex=c,t[c]=o,t.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Zo(new Float32Array(2),new Float32Array(2),1,q_),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Rr.findByName(s,e):e,l=a!==null?a.uuid:e,o=this._actionsByClip.get(l),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Xh),o!==void 0){let u=o.actionByRoot.get(r);if(u!==void 0&&u.blendMode===i)return u;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new ah(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,l,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Rr.findByName(i,e):e,a=r?r.uuid:e,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let l=a.actionByRoot.get(t);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Bf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ld(n,e,t,i){let s=Y_(i);switch(t){case Jf:return n*e;case Ts:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case tr:return n*e*2/s.components*s.byteLength;case dh:return n*e*2/s.components*s.byteLength;case Kf:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case ph:return n*e*4/s.components*s.byteLength;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case mh:case xh:return Math.max(n,8)*Math.max(e,8)/2;case vh:case yh:case bh:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mh:case gl:case Eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oh:case kh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xl:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y_(n){switch(n){case Vn:case qf:return{byteLength:1,components:1};case Ua:case Yf:case ln:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Fi:case ch:case Cn:return{byteLength:4,components:1};case Zf:case $f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function k0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function tv(n){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,o),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let _=f[d],p=f[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var nv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iv=`#ifdef USE_ALPHAHASH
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
#endif`,sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lv=`#ifdef USE_AOMAP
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
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mv=`#ifdef USE_IRIDESCENCE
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
#endif`,gv=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Tv=`vec3 transformedNormal = objectNormal;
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
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yv=`#ifdef USE_ANISOTROPY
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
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
#endif`,jv=`uniform sampler2D dfgLUT;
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,_y=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ky=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:nv,alphahash_pars_fragment:iv,alphamap_fragment:sv,alphamap_pars_fragment:rv,alphatest_fragment:av,alphatest_pars_fragment:ov,aomap_fragment:lv,aomap_pars_fragment:cv,batching_pars_vertex:hv,batching_vertex:uv,begin_vertex:fv,beginnormal_vertex:dv,bsdfs:pv,iridescence_fragment:mv,bumpmap_pars_fragment:gv,clipping_planes_fragment:xv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:vv,clipping_planes_vertex:yv,color_fragment:Mv,color_pars_fragment:bv,color_pars_vertex:Sv,color_vertex:Ev,common:wv,defaultnormal_vertex:Tv,displacementmap_pars_vertex:Av,displacementmap_vertex:Rv,emissivemap_fragment:Cv,emissivemap_pars_fragment:Iv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:zv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:Yv,envmap_vertex:Fv,fog_vertex:Bv,fog_pars_vertex:Ov,fog_fragment:kv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Gv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Zv,lights_toon_pars_fragment:$v,lights_phong_fragment:Jv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Qv,lights_physical_pars_fragment:jv,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:oy,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:_y,normal_fragment_begin:vy,normal_fragment_maps:yy,normal_pars_fragment:My,normal_pars_vertex:by,normal_vertex:Sy,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Iy,premultiplied_alpha_fragment:Py,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:zy,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:By,shadowmap_vertex:Oy,shadowmask_pars_fragment:ky,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Vy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Zy,transmission_fragment:$y,transmission_pars_fragment:Jy,uv_pars_fragment:Ky,uv_pars_vertex:Qy,uv_vertex:jy,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:a1,depth_vert:o1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:d1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:_1,meshmatcap_vert:v1,meshmatcap_frag:y1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:E1,meshphysical_vert:w1,meshphysical_frag:T1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:I1,shadow_vert:P1,shadow_frag:L1,sprite_vert:D1,sprite_frag:N1},bl=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Es});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),l=t.minFilter;return t.minFilter===di&&(t.minFilter=yn),new Da(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},$h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Da(1,10,null),this._boxMesh=new Qe(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ws||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jh(n,e,t){return new bl(n,{minFilter:di,generateMipmaps:e,type:ln,colorSpace:So,depthBuffer:t})}function Oa(n,e,t){return new $t({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Fn,blending:Es,depthTest:!1,depthWrite:!1})}function v0(n){return Oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(n){return Oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,M0=256,U1=512,ud=class{constructor(e){this._cubeMapGenerator=new $h(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qh(6/r),16),z1),l=Math.min(2*a,M0),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Jh(a,!1,!1),i.texture.minFilter=yn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F1());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ws||e.mapping===er?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qh(s),M0),U1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F1(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},rs={basic:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Wn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Wn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Wn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Wn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Wn([Ae.points,Ae.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Wn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Wn([Ae.common,Ae.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Wn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Wn([Ae.sprite,Ae.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Wn([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Wn([Ae.lights,Ae.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};rs.physical={uniforms:Wn([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Yh={r:0,b:0,g:0},B1=new Ve,H0=new it;H0.set(-1,0,0,0,1,0,0,0,1);function O1(n,e,t,i,s,r){let a=new Ee(0),l=s===!0?0:1,o,c,h=null,u=0,f=null,d=new WeakMap,m=null;function _(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let x=y.mapping;(x===ws||x===er||x===hl||x===ul)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(M):y=e.get(y)}return y}function p(M){let y=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let S=M.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==S){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new ud(n)),x.renderTarget=m.fromTexture(y,S,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(M){let y=!1,x=_(M);x===null?b(a,l):x&&x.isColor&&(b(x,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new Qe(new Ut(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Fr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H0),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==Dt,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Qe(new Rn(2,2),new $t({name:"BackgroundMaterial",uniforms:Fr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=vt.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null))}function b(M,y){M.getRGB(Yh,rd(n)),t.buffers.color.setClear(Yh.r,Yh.g,Yh.b,y,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,b(a,l)},render:g,addToRenderList:v,dispose:w}}function k1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function l(C,L,P,U,F){let H=!1,k=u(C,U,P,L);r!==k&&(r=k,c(r.object)),H=d(C,U,P,F),H&&m(C,U,P,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(C,L,P,U),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function o(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,L,P,U){let F=U.wireframe===!0,H=i[L.id];H===void 0&&(H={},i[L.id]=H);let k=C.isInstancedMesh===!0?C.id:0,$=H[k];$===void 0&&($={},H[k]=$);let G=$[P.id];G===void 0&&(G={},$[P.id]=G);let q=G[F];return q===void 0&&(q=f(o()),G[F]=q),q}function f(C){let L=[],P=[],U=[];for(let F=0;F<t;F++)L[F]=0,P[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,L,P,U){let F=r.attributes,H=L.attributes,k=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let ae=F[G],ce=H[G];if(ce===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ce=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ce=C.instanceColor)),ae===void 0||ae.attribute!==ce||ce&&ae.data!==ce.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function m(C,L,P,U){let F={},H=L.attributes,k=0,$=P.getAttributes();for(let G in $)if($[G].location>=0){let ae=H[G];ae===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));let ce={};ce.attribute=ae,ae&&ae.data&&(ce.data=ae.data),F[G]=ce,k++}r.attributes=F,r.attributesNum=k,r.index=U}function _(){let C=r.newAttributes;for(let L=0,P=C.length;L<P;L++)C[L]=0}function p(C){g(C,0)}function g(C,L){let P=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,U[C]===0&&(n.enableVertexAttribArray(C),U[C]=1),F[C]!==L&&(n.vertexAttribDivisor(C,L),F[C]=L)}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let P=0,U=L.length;P<U;P++)L[P]!==C[P]&&(n.disableVertexAttribArray(P),L[P]=0)}function b(C,L,P,U,F,H,k){k===!0?n.vertexAttribIPointer(C,L,P,F,H):n.vertexAttribPointer(C,L,P,U,F,H)}function w(C,L,P,U){_();let F=U.attributes,H=P.getAttributes(),k=L.defaultAttributeValues;for(let $ in H){let G=H[$];if(G.location>=0){let q=F[$];if(q===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let ae=q.normalized,ce=q.itemSize,Xe=e.get(q);if(Xe===void 0)continue;let Z=Xe.buffer,fe=Xe.type,Ie=Xe.bytesPerElement,ke=fe===n.INT||fe===n.UNSIGNED_INT||q.gpuType===ch;if(q.isInterleavedBufferAttribute){let Me=q.data,Ze=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,qt=q.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let $e=0;$e<G.locationSize;$e++)g(G.location+$e,Me.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let $e=0;$e<G.locationSize;$e++)p(G.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let $e=0;$e<G.locationSize;$e++)b(G.location+$e,ce/G.locationSize,fe,ae,Ze*Ie,(qt+ce/G.locationSize*$e)*Ie,ke)}else{if(q.isInstancedBufferAttribute){for(let Me=0;Me<G.locationSize;Me++)g(G.location+Me,q.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Me=0;Me<G.locationSize;Me++)p(G.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Me=0;Me<G.locationSize;Me++)b(G.location+Me,ce/G.locationSize,fe,ae,ce*Ie,ce/G.locationSize*Me*Ie,ke)}}else if(k!==void 0){let ae=k[$];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(G.location,ae);break;case 3:n.vertexAttrib3fv(G.location,ae);break;case 4:n.vertexAttrib4fv(G.location,ae);break;default:n.vertexAttrib1fv(G.location,ae)}}}}v()}function M(){I();for(let C in i){let L=i[C];for(let P in L){let U=L[P];for(let F in U){let H=U[F];for(let k in H)h(H[k].object),delete H[k];delete U[F]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let P in L){let U=L[P];for(let F in U){let H=U[F];for(let k in H)h(H[k].object),delete H[k];delete U[F]}}delete i[C.id]}function x(C){for(let L in i){let P=i[L];for(let U in P){let F=P[U];if(F[C.id]===void 0)continue;let H=F[C.id];for(let k in H)h(H[k].object),delete H[k];delete F[C.id]}}}function S(C){for(let L in i){let P=i[L],U=C.isInstancedMesh===!0?C.id:0,F=P[U];if(F!==void 0){for(let H in F){let k=F[H];for(let $ in k)h(k[$].object),delete k[$];delete F[H]}delete P[U],Object.keys(P).length===0&&delete i[L]}}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function H1(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function G1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==jn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let S=x===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Cn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:w,maxSamples:M,samples:y}}function V1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Li,l=new it,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,b=v*4,w=g.clippingState||null;o.value=w,w=h(m,f,b,d);for(let M=0;M!==b;++M)w[M]=t[M];g.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=o.value,m!==!0||p===null){let g=d+_*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,w=d;b!==_;++b,w+=4)a.copy(u[b]).applyMatrix4(v,l),a.normal.toArray(p,w),p[w+3]=a.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var b0=256,W1=3,X1=20,G0=256,V0=16,q1=3,Y1=new N,Z1=new Ee,Ba=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=Y1}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,m=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(Z1));let p=new Da(i,s,h);return p.position.copy(l),p.update(o,e),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(b0,qh(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===er?this._setSize(e.image.length===0?b0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Jh(e,!1,!1),i=Math.log2(e)-W1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$1(),this._integrationMaterial=J1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/V0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-q1)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(G0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function $1(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function J1(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function K1(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X1}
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
	`)}function Q1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===hl||d===ul)if(e.has(f)){let m=e.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new bl(m.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===hl||d===ul,_=d===ws||d===er;if(m||_){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ba(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&o(v)?(i===null&&(i=new Ba(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,d){return d===hl?f.mapping=ws:d===ul&&(f.mapping=er),f}function o(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function j1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kn("WebGLRenderer: "+i+" extension not supported."),s}}}function eM(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,b=p.count>=65535?Sa:ba,w=new b(Math.ceil(v/3)*6,1),M=w.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,I=0;S<v;S+=3){let T=x[S+0],C=x[S+1],L=x[S+2];M[I++]=T,M[I++]=C,M[I++]=C,M[I++]=L,M[I++]=L,M[I++]=T}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let I=x+0,T=x+1,C=x+2;M[S++]=I,M[S++]=T,M[S++]=T,M[S++]=C,M[S++]=C,M[S++]=I}}w.version=g;let y=r.get(m);y&&e.remove(y),r.set(m,w)}function f(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let _=s[m].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function tM(n,e,t){let i;function s(u){i=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,f){n.drawElements(i,f,r,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function nM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function iM(n,e,t){let i=new WeakMap,s=new yt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(l);if(f===void 0||f.count!==u){let I=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let w=l.attributes.position.count*b,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*M*4*u),x=new Mr(y,w,M,u);x.type=Cn,x.needsUpdate=!0;let S=b*4;for(let T=0;T<u;T++){let C=p[T],L=g[T],P=v[T],U=w*M*4*T;for(let F=0;F<C.count;F++){let H=F*S;d===!0&&(s.fromBufferAttribute(C,F),y[U+H+0]=s.x,y[U+H+1]=s.y,y[U+H+2]=s.z,y[U+H+3]=0),m===!0&&(s.fromBufferAttribute(L,F),y[U+H+4]=s.x,y[U+H+5]=s.y,y[U+H+6]=s.z,y[U+H+7]=0),_===!0&&(s.fromBufferAttribute(P,F),y[U+H+8]=s.x,y[U+H+9]=s.y,y[U+H+10]=s.z,y[U+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ne(w,M)},i.set(l,f),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let m=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function sM(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var rM={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function aM(n,e,t,i,s,r){let a=new Zt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new nt;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qe(h,u),d=new fi(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,b=[],w=!1,M=performance.now();this.setSize=function(y,x){a.setSize(y,x),l!==null&&l.setSize(y,x),o!==null&&o.setSize(y,x);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){b=y,w=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&l===null&&(l=new Zt(x,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}),o=new Zt(x,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ys(x,S),r===!0&&(c.format=is,c.type=Ur)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<b.length;T++){let C=b[T];C.setSize&&C.setSize(x,S),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,x){if(p||y.toneMapping===yi&&b.length===0)return!1;if(v=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return w===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=yi,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=g,p=!0;let x=performance.now(),S=(x-M)/1e3;M=x;let I=a,T=l;for(let C=0;C<b.length;C++){let L=b[C];L.enabled!==!1&&(L.render(y,T,I,S),L.needsSwap!==!1&&(I=T,T=T===l?o:l))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,u.defines={},vt.getTransfer(m)===Dt&&(u.defines.SRGB_TRANSFER="");let C=rM[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(v),y.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var W0=new Tn,X0=new ys(1,1),q0=new Lo(1),Y0=new Mr,Z0=new kc,$0=new Po,S0=[],E0=[],w0=new Float32Array(16),T0=new Float32Array(9),A0=new Float32Array(4);function ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qh(n,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function oM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function uM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;A0.set(i),n.uniformMatrix2fv(this.addr,!1,A0),Sn(t,i)}}function fM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;T0.set(i),n.uniformMatrix3fv(this.addr,!1,T0),Sn(t,i)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,i))return;w0.set(i),n.uniformMatrix4fv(this.addr,!1,w0),Sn(t,i)}}function pM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function _M(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function MM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function jh(n){return n.version===0&&(n.compareFunction=ed,n.needsUpdate=!0),n}function bM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jh(X0):r=W0,t.setTexture2D(e||r,s)}function SM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Z0,s)}function EM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jh(q0):r=$0,t.setTextureCube(e||r,s)}function wM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Y0,s)}function TM(n){switch(n){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return _M;case 36294:return vM;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}}function AM(n,e){n.uniform1fv(this.addr,e)}function RM(n,e){let t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function CM(n,e){let t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function IM(n,e){let t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function PM(n,e){let t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LM(n,e){let t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function DM(n,e){let t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function NM(n,e){n.uniform1iv(this.addr,e)}function zM(n,e){n.uniform2iv(this.addr,e)}function UM(n,e){n.uniform3iv(this.addr,e)}function FM(n,e){n.uniform4iv(this.addr,e)}function BM(n,e){n.uniform1uiv(this.addr,e)}function OM(n,e){n.uniform2uiv(this.addr,e)}function kM(n,e){n.uniform3uiv(this.addr,e)}function HM(n,e){n.uniform4uiv(this.addr,e)}function GM(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jh(X0):a=W0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function VM(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Z0,r[a])}function WM(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jh(q0):a=$0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function XM(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Y0,r[a])}function qM(n){switch(n){case 5126:return AM;case 35664:return RM;case 35665:return CM;case 35666:return IM;case 35674:return PM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return NM;case 35667:case 35671:return zM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return BM;case 36294:return OM;case 36295:return kM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return XM}}var fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TM(t.type)}},dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qM(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},cd=/(\w+)(\])?(\[|\.)?/g;function R0(n,e){n.seq.push(e),n.map[e.id]=e}function YM(n,e,t){let i=n.name,s=i.length;for(cd.lastIndex=0;;){let r=cd.exec(i),a=cd.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){R0(t,c===void 0?new fd(l,n,e):new dd(l,n,e));break}else{let u=t.map[l];u===void 0&&(u=new pd(l),R0(t,u)),t=u}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);YM(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function C0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ZM=37297,$M=0;function JM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var I0=new it;function KM(n){vt._getMatrix(I0,vt.workingColorSpace,n);let e=`mat3( ${I0.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function P0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+JM(n.getShaderSource(e),l)}else return r}function QM(n,e){let t=KM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jM={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[zr]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function eb(n,e){let t=jM[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zh=new N;function tb(){vt.getLuminanceCoefficients(Zh);let n=Zh.x.toFixed(4),e=Zh.y.toFixed(4),t=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function ib(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Ml(n){return n!==""}function L0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function D0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(n){return n.replace(rb,ab)}function ab(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return md(t)}var ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(n){return n.replace(ob,lb)}function lb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function z0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cb={[Lr]:"SHADOWMAP_TYPE_PCF",[Na]:"SHADOWMAP_TYPE_VSM"};function hb(n){return cb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ub={[er]:"ENVMAP_MODE_REFRACTION"};function fb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ub[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var db={[oh]:"ENVMAP_BLENDING_MULTIPLY",[Xm]:"ENVMAP_BLENDING_MIX",[qm]:"ENVMAP_BLENDING_ADD"};function pb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":db[n.combine]||"ENVMAP_BLENDING_NONE"}function mb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=hb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fb(t),u=pb(t),f=nb(t),d=ib(r),m=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ml).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ml).join(`
`),p.length>0&&(p+=`
`)):(_=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),p=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?dt.tonemapping_pars_fragment:"",t.toneMapping!==yi?eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,QM("linearToOutputTexel",t.outputColorSpace),tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ml).join(`
`)),a=md(a),a=L0(a,t),a=D0(a,t),l=md(l),l=L0(l,t),l=D0(l,t),a=N0(a),l=N0(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,b=g+p+l,w=C0(s,s.VERTEX_SHADER,v),M=C0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,w),s.attachShader(m,M),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(M)||"",U=C.trim(),F=L.trim(),H=P.trim(),k=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,M);else{let G=P0(s,w,"vertex"),q=P0(s,M,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+G+`
`+q)}else U!==""?Ge("WebGLProgram: Program Info Log:",U):(F===""||H==="")&&($=!1);$&&(T.diagnostics={runnable:k,programLog:U,vertexShader:{log:F,prefix:_},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(M),x=new Fa(s,m),S=sb(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,ZM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$M++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=M,this}var gb=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xd(e),t.set(e,i)),i}},xd=class{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}};function xb(n){return n===tr||n===gl||n===xl}function _b(n,e,t,i,s,r){let a=new To,l=new gd,o=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,T,C,L){let P=T.fog,U=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||F,H),$=f[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ae=q!==void 0?q.length:0,ce=0;U.morphAttributes.position!==void 0&&(ce=1),U.morphAttributes.normal!==void 0&&(ce=2),U.morphAttributes.color!==void 0&&(ce=3);let Xe,Z,fe,Ie;if($){let Se=rs[$];Xe=Se.vertexShader,Z=Se.fragmentShader}else{Xe=x.vertexShader,Z=x.fragmentShader;let Se=l.getVertexShaderStage(x),ht=l.getFragmentShaderStage(x);l.update(x,Se,ht),fe=Se.id,Ie=ht.id}let ke=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ze=C.isInstancedMesh===!0,qt=C.isBatchedMesh===!0,$e=!!x.map,pt=!!x.matcap,Rt=!!k,te=Rt&&k.isPMREMTexture===!0,de=!!x.aoMap,le=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,at=!!x.displacementMap,He=!!x.emissiveMap,gt=!!x.metalnessMap,Et=!!x.roughnessMap,Lt=x.anisotropy>0,O=x.clearcoat>0,pn=x.diffuseRoughness>0,xt=x.dispersion>0,kt=x.retroreflectivity>0,he=x.iridescence>0,tn=x.sheen>0,Je=x.transmission>0,tt=Lt&&!!x.anisotropyMap,D=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,ie=pn&&!!x.diffuseRoughnessMap,ee=he&&!!x.iridescenceMap,ue=he&&!!x.iridescenceThicknessMap,me=tn&&!!x.sheenColorMap,K=tn&&!!x.sheenRoughnessMap,Q=!!x.specularMap,pe=!!x.specularColorMap,Le=!!x.specularIntensityMap,z=Je&&!!x.transmissionMap,J=Je&&!!x.thicknessMap,se=!!x.gradientMap,oe=!!x.alphaMap,ve=x.alphaTest>0,be=!!x.alphaHash,je=!!x.extensions,re=yi;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(re=n.toneMapping);let ct=te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:qt,batchingColor:qt&&C._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&C.instanceColor!==null,instancingMorph:Ze&&C.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:pt,envMap:Rt,envMapMode:Rt&&k.mapping,envMapPMREM:te,envMapMaxLod:te?ct.length-1:null,envMapSize:te?ct[0].width:null,aoMap:de,lightMap:le,bumpMap:Pe,normalMap:_e,displacementMap:at,emissiveMap:He,normalMapObjectSpace:_e&&x.normalMapType===e0,normalMapTangentSpace:_e&&x.normalMapType===_l,packedNormalMap:_e&&x.normalMapType===_l&&xb(x.normalMap.format),metalnessMap:gt,roughnessMap:Et,anisotropy:Lt,anisotropyMap:tt,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:pn,diffuseRoughnessMap:ie,dispersion:xt,retroreflection:kt,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:tn,sheenColorMap:me,sheenRoughnessMap:K,specularMap:Q,specularColorMap:pe,specularIntensityMap:Le,transmission:Je,transmissionMap:z,thicknessMap:J,gradientMap:se,opaque:x.transparent===!1&&x.blending===za&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:be,combine:x.combine,mapUv:$e&&d(x.map.channel),aoMapUv:de&&d(x.aoMap.channel),lightMapUv:le&&d(x.lightMap.channel),bumpMapUv:Pe&&d(x.bumpMap.channel),normalMapUv:_e&&d(x.normalMap.channel),displacementMapUv:at&&d(x.displacementMap.channel),emissiveMapUv:He&&d(x.emissiveMap.channel),metalnessMapUv:gt&&d(x.metalnessMap.channel),roughnessMapUv:Et&&d(x.roughnessMap.channel),anisotropyMapUv:tt&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:pe&&d(x.specularColorMap.channel),specularIntensityMapUv:Le&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:oe&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||Lt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&($e||oe),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=o.has(1),Ue.vertexUv2s=o.has(2),Ue.vertexUv3s=o.has(3),o.clear(),Ue}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],I;if(S){let T=rs[S];I=Bi.clone(T.uniforms)}else I=x.uniforms;return I}function b(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new mb(n,S,x,s),c.push(I),h.set(S,I)),I}function w(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){l.remove(x)}function y(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:y}}function vb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function U0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function F0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,m,_,p,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function o(f,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let b=l(f,d,m,_,p,g);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(f,d,m,_,p,g){let v=l(f,d,m,_,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||yb),i.length>1&&i.sort(d||U0),s.length>1&&s.sort(d||U0)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function Mb(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new F0,n.set(i,[a])):s>=r.length?(a=new F0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ee};break;case"SpotLight":t={position:new N,direction:new N,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Eb=0;function wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tb(n){let e=new bb,t=Sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Ve,a=new Ve;function l(c){let h=0,u=0,f=0,d=0,m=0,_=0,p=0,g=0,v=0,b=0,w=0,M=0,y=0,x=0,S=0,I=0;c.sort(wb);for(let C=0,L=c.length;C<L;C++){let P=c[C],U=P.color,F=P.intensity,H=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===tr?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*F,u+=U.g*F,f+=U.b*F;else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=t.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=k;let ae=G.getViewportCount();for(let ce=0;ce<ae;ce++)i.sunShadowMatrix[_+ce]=G.getMatrix(ce),i.sunShadowCascade[_+ce]=G._cascadeData[ce];_+=ae,m++}i.sun[d]=$,d++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,q=t.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=P.shadow.matrix,M++}i.directional[p]=$,p++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(U).multiplyScalar(F),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;let G=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,G.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=G.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[v]=q,i.spotShadowMap[v]=k,x++}v++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(U).multiplyScalar(F),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=$,b++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let G=P.shadow,q=t.get(P);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(F),$.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[w]=$,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==b||T.hemiLength!==w||T.numSunShadows!==m||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,T.sunLength=d,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=b,T.hemiLength=w,T.numSunShadows=m,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=S,i.version=Eb++)}function o(c,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let w=c[v];if(w.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(w.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:l,setupView:o,state:i}}function B0(n){let e=new Tb(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){i.push(u)}function o(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Ab(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new B0(n),e.set(s,[l])):r>=a.length?(l=new B0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var Rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`,Ib=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Pb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],O0=new Ve,yl=new N,hd=new N;function Lb(n,e,t){let i=new ts,s=new ne,r=new ne,a=new yt,l=new Jc,o=new Kc,c={},h=t.maxTextureSize,u={[js]:Fn,[Fn]:js,[Ot]:Ot},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Rb,fragmentShader:Cb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new nt;m.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(y,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Tm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let I=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(F=>F.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,F=y.length;U<F;U++){let H=y[U],k=H.shadow;if(k===void 0){Ge("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Na){if(H.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Zt(s.x,s.y,{format:tr,type:ln,minFilter:yn,magFilter:yn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new ys(s.x,s.y,Cn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt}else H.isPointLight?(k.map=new bl(s.x),k.map.depthTexture=new Lo(s.x,Fi)):(k.map=new Zt(s.x,s.y),k.map.depthTexture=new ys(s.x,s.y,Fi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=ji,this.type===Lr?(k.map.depthTexture.compareFunction=G?jf:Qf,k.map.depthTexture.minFilter=yn,k.map.depthTexture.magFilter=yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,S);let ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ce=0;ce<q;ce++){let Xe=k.getCamera(ce);if(H.isPointLight){let Z=k.camera,fe=k.matrix,Ie=H.distance||Z.far;Ie!==Z.far&&(Z.far=Ie,Z.updateProjectionMatrix()),yl.setFromMatrixPosition(H.matrixWorld),Z.position.copy(yl),hd.copy(Z.position),hd.add(Ib[ce]),Z.up.copy(Pb[ce]),Z.lookAt(hd),Z.updateMatrixWorld(),fe.makeTranslation(-yl.x,-yl.y,-yl.z),O0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(O0,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(ce);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}i=k.getFrustum(ce),w(x,S,Xe,H,ae,this.type)}k.isPointLightShadow!==!0&&this.type===Na&&v(k,S),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(I,T,C)};function v(y,x){let S=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Zt(s.x,s.y,{format:tr,type:ln}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,S,d,_,null)}function b(y,x,S,I){let T=null,C=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?o:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=T.uuid,P=x.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let F=U[P];F===void 0&&(F=T.clone(),U[P]=F,x.addEventListener("dispose",M)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,I===Na?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=S}return T}function w(y,x,S,I,T,C){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Na)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let U=e.update(y),F=y.material;if(Array.isArray(F)){let H=U.groups;for(let k=0,$=H.length;k<$;k++){let G=H[k],q=F[G.materialIndex];if(q&&q.visible){let ae=b(y,q,I,C);y.onBeforeShadow(n,y,x,S,U,ae,G),n.renderBufferDirect(S,null,U,ae,y,G),y.onAfterShadow(n,y,x,S,U,ae,G)}}}else if(F.visible){let H=b(y,F,I,C);y.onBeforeShadow(n,y,x,S,U,H,null),n.renderBufferDirect(S,null,U,H,y,null),y.onAfterShadow(n,y,x,S,U,H,null)}}let P=y.children;for(let U=0,F=P.length;U<F;U++)w(P[U],x,S,I,T,C)}function M(y){y.target.removeEventListener("dispose",M);for(let S in c){let I=c[S],T=y.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Db(n,e){function t(){let z=!1,J=new yt,se=null,oe=new yt(0,0,0,0);return{setMask:function(ve){se!==ve&&!z&&(n.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){z=ve},setClear:function(ve,be,je,re,ct){ct===!0&&(ve*=re,be*=re,je*=re),J.set(ve,be,je,re),oe.equals(J)===!1&&(n.clearColor(ve,be,je,re),oe.copy(J))},reset:function(){z=!1,se=null,oe.set(-1,0,0,0)}}}function i(){let z=!1,J=!1,se=null,oe=null,ve=null;return{setReversed:function(be){if(J!==be){let je=e.get("EXT_clip_control");be?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),J=be;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(be){be?Me(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(be){se!==be&&!z&&(n.depthMask(be),se=be)},setFunc:function(be){if(J&&(be=u0[be]),oe!==be){switch(be){case Cc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=be}},setLocked:function(be){z=be},setClear:function(be){ve!==be&&(ve=be,J&&(be=1-be),n.clearDepth(be))},reset:function(){z=!1,se=null,oe=null,ve=null,J=!1}}}function s(){let z=!1,J=null,se=null,oe=null,ve=null,be=null,je=null,re=null,ct=null;return{setTest:function(Ue){z||(Ue?Me(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Ue){J!==Ue&&!z&&(n.stencilMask(Ue),J=Ue)},setFunc:function(Ue,Se,ht){(se!==Ue||oe!==Se||ve!==ht)&&(n.stencilFunc(Ue,Se,ht),se=Ue,oe=Se,ve=ht)},setOp:function(Ue,Se,ht){(be!==Ue||je!==Se||re!==ht)&&(n.stencilOp(Ue,Se,ht),be=Ue,je=Se,re=ht)},setLocked:function(Ue){z=Ue},setClear:function(Ue){ct!==Ue&&(n.clearStencil(Ue),ct=Ue)},reset:function(){z=!1,J=null,se=null,oe=null,ve=null,be=null,je=null,re=null,ct=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,w=null,M=null,y=null,x=null,S=new Ee(0,0,0),I=0,T=!1,C=null,L=null,P=null,U=null,F=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=$>=2);let q=null,ae={},ce=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),Z=new yt().fromArray(ce),fe=new yt().fromArray(Xe);function Ie(z,J,se,oe){let ve=new Uint8Array(4),be=n.createTexture();n.bindTexture(z,be),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<se;je++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(J+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return be}let ke={};ke[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Me(n.DEPTH_TEST),a.setFunc(xa),_e(!1),at(Of),Me(n.CULL_FACE),le(Es);function Me(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Ze(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function qt(z,J){return z===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===J&&f[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),f[n.DRAW_FRAMEBUFFER]=J,f[n.READ_FRAMEBUFFER]=J,!0):f[z]===J?!1:(n.bindFramebuffer(z,J),f[z]=J,!0)}function $e(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),f[z]||null}function pt(z,J){let se=m,oe=!1;if(z){se=d.get(J),se===void 0&&(se=[],d.set(J,se));let ve=z.textures;if(se.length!==ve.length||se[0]!==n.COLOR_ATTACHMENT0){for(let be=0,je=ve.length;be<je;be++)se[be]=n.COLOR_ATTACHMENT0+be;se.length=ve.length,oe=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,oe=!0);oe&&n.drawBuffers(se)}function Rt(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let te={[Nr]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Cm]:n.FUNC_REVERSE_SUBTRACT};te[Im]=n.MIN,te[Pm]=n.MAX;let de={[Lm]:n.ZERO,[Dm]:n.ONE,[Nm]:n.SRC_COLOR,[Gf]:n.SRC_ALPHA,[km]:n.SRC_ALPHA_SATURATE,[Bm]:n.DST_COLOR,[Um]:n.DST_ALPHA,[zm]:n.ONE_MINUS_SRC_COLOR,[Vf]:n.ONE_MINUS_SRC_ALPHA,[Om]:n.ONE_MINUS_DST_COLOR,[Fm]:n.ONE_MINUS_DST_ALPHA,[Hm]:n.CONSTANT_COLOR,[Gm]:n.ONE_MINUS_CONSTANT_COLOR,[Vm]:n.CONSTANT_ALPHA,[Wm]:n.ONE_MINUS_CONSTANT_ALPHA};function le(z,J,se,oe,ve,be,je,re,ct,Ue){if(z===Es){p===!0&&(Ze(n.BLEND),p=!1);return}if(p===!1&&(Me(n.BLEND),p=!0),z!==Am){if(z!==g||Ue!==T){if((v!==Nr||M!==Nr)&&(n.blendEquation(n.FUNC_ADD),v=Nr,M=Nr),Ue)switch(z){case za:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dr:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",z);break}else switch(z){case za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kf:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",z);break}b=null,w=null,y=null,x=null,S.set(0,0,0),I=0,g=z,T=Ue}return}ve=ve||J,be=be||se,je=je||oe,(J!==v||ve!==M)&&(n.blendEquationSeparate(te[J],te[ve]),v=J,M=ve),(se!==b||oe!==w||be!==y||je!==x)&&(n.blendFuncSeparate(de[se],de[oe],de[be],de[je]),b=se,w=oe,y=be,x=je),(re.equals(S)===!1||ct!==I)&&(n.blendColor(re.r,re.g,re.b,ct),S.copy(re),I=ct),g=z,T=!1}function Pe(z,J){z.side===Ot?Ze(n.CULL_FACE):Me(n.CULL_FACE);let se=z.side===Fn;J&&(se=!se),_e(se),z.blending===za&&z.transparent===!1?le(Es):le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let oe=z.stencilWrite;l.setTest(oe),oe&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(z){C!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),C=z)}function at(z){z!==Em?(Me(n.CULL_FACE),z!==L&&(z===Of?n.cullFace(n.BACK):z===wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),L=z}function He(z){z!==P&&(k&&n.lineWidth(z),P=z)}function gt(z,J,se){z?(Me(n.POLYGON_OFFSET_FILL),(U!==J||F!==se)&&(U=J,F=se,a.getReversed()&&(J=-J,se=-se),n.polygonOffset(J,se))):Ze(n.POLYGON_OFFSET_FILL)}function Et(z){z?Me(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function Lt(z){z===void 0&&(z=n.TEXTURE0+H-1),q!==z&&(n.activeTexture(z),q=z)}function O(z,J,se){se===void 0&&(q===null?se=n.TEXTURE0+H-1:se=q);let oe=ae[se];oe===void 0&&(oe={type:void 0,texture:void 0},ae[se]=oe),(oe.type!==z||oe.texture!==J)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(z,J||ke[z]),oe.type=z,oe.texture=J)}function pn(){let z=ae[q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function he(){try{n.texSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function tn(){try{n.texSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function D(){try{n.texStorage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function A(){try{n.texStorage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function V(){try{n.texImage2D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ie(){try{n.texImage3D(...arguments)}catch(z){Ke("WebGLState:",z)}}function ee(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function ue(z,J){u[z]!==J&&(n.pixelStorei(z,J),u[z]=J)}function me(z){Z.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function K(z){fe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function Q(z,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let oe=se.get(z);oe===void 0&&(oe=n.getUniformBlockIndex(J,z.name),n.uniformBlockBinding(J,oe,oe),se.set(z,oe))}function pe(z,J,se){let ve=c.get(J).get(z);o[ve]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,se),o[ve]=se)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,ae={},f={},o={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,b=null,w=null,M=null,y=null,x=null,S=new Ee(0,0,0),I=0,T=!1,C=null,L=null,P=null,U=null,F=null,Z.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Me,disable:Ze,bindFramebuffer:qt,getBoundFramebuffer:$e,drawBuffers:pt,useProgram:Rt,setBlending:le,setMaterial:Pe,setFlipSided:_e,setCullFace:at,setLineWidth:He,setPolygonOffset:gt,setScissorTest:Et,activeTexture:Lt,bindTexture:O,unbindTexture:pn,compressedTexImage2D:xt,compressedTexImage3D:kt,texImage2D:V,texImage3D:ie,pixelStorei:ue,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:pe,texStorage2D:D,texStorage3D:A,texSubImage2D:he,texSubImage3D:tn,compressedTexSubImage2D:Je,compressedTexSubImage3D:tt,scissor:me,viewport:K,reset:Le}}function Nb(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,_=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return p?new OffscreenCanvas(D,A):_a("canvas")}function v(D,A,V){let ie=1,ee=tt(D);if((ee.width>V||ee.height>V)&&(ie=V/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(ie*ee.width),me=Math.floor(ie*ee.height);f===void 0&&(f=g(ue,me));let K=A?g(ue,me):f;return K.width=ue,K.height=me,K.getContext("2d").drawImage(D,0,0,ue,me),Ge("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+me+")."),K}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function b(D){return D.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,A,V,ie,ee,ue=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8),V===n.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),V===n.SHORT&&me&&(K=me.R16_SNORM_EXT)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),A===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8),V===n.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),V===n.SHORT&&me&&(K=me.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),V===n.SHORT&&me&&(K=me.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),A===n.RGBA){let Q=ue?Eo:vt.getTransfer(ee);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Q===Dt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),V===n.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(D,A){let V;return D?A===null||A===Fi||A===Ur?V=n.DEPTH24_STENCIL8:A===Cn?V=n.DEPTH32F_STENCIL8:A===Ua&&(V=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fi||A===Ur?V=n.DEPTH_COMPONENT24:A===Cn?V=n.DEPTH_COMPONENT32F:A===Ua&&(V=n.DEPTH_COMPONENT16),V}function S(D,A){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==jt&&D.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function I(D){let A=new WeakRef(D);i.get(D).__ref=A,m.add(A),_.register(D,A,A)}function T(D){let A=i.get(D).__ref;A!==void 0&&(m.delete(A),_.unregister(A))}function C(D){P(D.target)}function L(D){U(D.target)}function P(D){D.removeEventListener("dispose",C),T(D),H(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function U(D){D.removeEventListener("dispose",L),T(D),$(D)}function F(){for(let D of m){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}m.clear(),u.clear()}function H(D){let A=i.get(D);if(A.__webglInit===void 0)return;let V=D.source,ie=d.get(V);if(ie){let ee=ie[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(D),Object.keys(ie).length===0&&d.delete(V)}i.remove(D)}function k(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let V=D.source,ie=d.get(V);delete ie[A.__cacheKey],a.memory.textures--}function $(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&P(V),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ue=0;ue<A.__webglFramebuffer[ee].length;ue++)n.deleteFramebuffer(A.__webglFramebuffer[ee][ue]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ie=D.textures;for(let ee=0,ue=ie.length;ee<ue;ee++){let me=i.get(ie[ee]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(D)}let G=0;function q(){G=0}function ae(){return G}function ce(D){G=D}function Xe(){let D=G;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function Z(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function fe(D,A){let V=i.get(D);if(D.isVideoTexture&&tn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let ie=D.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{le(V,D,A);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function Ie(D,A){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){le(V,D,A);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function ke(D,A){let V=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){le(V,D,A);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function Me(D,A){let V=i.get(D);if(D.version>0&&V.__version!==D.version){Pe(V,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}let Ze={[Di]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Uc]:n.MIRRORED_REPEAT},qt={[jt]:n.NEAREST,[lh]:n.NEAREST_MIPMAP_NEAREST,[Xf]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Zm]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},$e={[n0]:n.NEVER,[ed]:n.ALWAYS,[i0]:n.LESS,[Qf]:n.LEQUAL,[s0]:n.EQUAL,[jf]:n.GEQUAL,[r0]:n.GREATER,[a0]:n.NOTEQUAL};function pt(D,A){let V=A.magFilter,ie=A.minFilter;if(A.type===Cn&&A.format!==ji&&A.format!==is&&e.has("OES_texture_float_linear")===!1&&((V!==jt||ie!==jt&&ie!==lh)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=jt,ie=ie!==jt&&ie!==yn&&A.mipmaps.length>0?lh:jt),n.texParameteri(D,n.TEXTURE_WRAP_S,Ze[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ze[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ze[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,qt[V]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,qt[ie]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,$e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jt||A.minFilter!==Xf&&A.minFilter!==di||A.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Rt(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),I(A));let ie=A.source,ee=d.get(ie);ee===void 0&&(ee={},d.set(ie,ee));let ue=Z(A);if(ue!==D.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[ue].usedTimes++;let me=ee[D.__cacheKey];me!==void 0&&(ee[D.__cacheKey].usedTimes--,me.usedTimes===0&&k(A)),D.__cacheKey=ue,D.__webglTexture=ee[ue].texture}return V}function te(D,A,V){return Math.floor(Math.floor(D/V)/A)}function de(D,A,V,ie){let ue=D.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,ie,A.data);else{ue.sort((Le,z)=>Le.start-z.start);let me=0;for(let Le=1;Le<ue.length;Le++){let z=ue[me],J=ue[Le],se=z.start+z.count,oe=te(J.start,A.width,4),ve=te(z.start,A.width,4);J.start<=se+1&&oe===ve&&te(J.start+J.count-1,A.width,4)===oe?z.count=Math.max(z.count,J.start+J.count-z.start):(++me,ue[me]=J)}ue.length=me+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Le=0,z=ue.length;Le<z;Le++){let J=ue[Le],se=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ve=se%A.width,be=Math.floor(se/A.width),je=oe,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,ve,be,je,re,V,ie,A.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function le(D,A,V){let ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=Rt(D,A),ue=A.source;t.bindTexture(ie,D.__webglTexture,n.TEXTURE0+V);let me=i.get(ue);if(ue.version!==me.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let re=vt.getPrimaries(vt.workingColorSpace),ct=A.colorSpace===As?null:vt.getPrimaries(A.colorSpace),Ue=A.colorSpace===As||re===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=v(A.image,!1,s.maxTextureSize);Q=Je(A,Q);let pe=r.convert(A.format,A.colorSpace),Le=r.convert(A.type),z=y(A.internalFormat,pe,Le,A.normalized,A.colorSpace,A.isVideoTexture);pt(ie,A);let J,se=A.mipmaps,oe=A.isVideoTexture!==!0,ve=me.__version===void 0||ee===!0,be=ue.dataReady,je=S(A,Q);if(A.isDepthTexture)z=x(A.format===is,A.type),ve&&(oe?t.texStorage2D(n.TEXTURE_2D,1,z,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,z,Q.width,Q.height,0,pe,Le,null));else if(A.isDataTexture)if(se.length>0){oe&&ve&&t.texStorage2D(n.TEXTURE_2D,je,z,se[0].width,se[0].height);for(let re=0,ct=se.length;re<ct;re++)J=se[re],oe?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,pe,Le,J.data):t.texImage2D(n.TEXTURE_2D,re,z,J.width,J.height,0,pe,Le,J.data);A.generateMipmaps=!1}else oe?(ve&&t.texStorage2D(n.TEXTURE_2D,je,z,Q.width,Q.height),be&&de(A,Q,pe,Le)):t.texImage2D(n.TEXTURE_2D,0,z,Q.width,Q.height,0,pe,Le,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,z,se[0].width,se[0].height,Q.depth);for(let re=0,ct=se.length;re<ct;re++)if(J=se[re],A.format!==jn)if(pe!==null)if(oe){if(be)if(A.layerUpdates.size>0){let Ue=ld(J.width,J.height,A.format,A.type);for(let Se of A.layerUpdates){let ht=J.data.subarray(Se*Ue/J.data.BYTES_PER_ELEMENT,(Se+1)*Ue/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Se,J.width,J.height,1,pe,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,pe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,z,J.width,J.height,Q.depth,0,J.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,Q.depth,pe,Le,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,z,J.width,J.height,Q.depth,0,pe,Le,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{oe&&ve&&t.texStorage2D(n.TEXTURE_2D,je,z,se[0].width,se[0].height);for(let re=0,ct=se.length;re<ct;re++)J=se[re],A.format!==jn?pe!==null?oe?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,z,J.width,J.height,0,J.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,pe,Le,J.data):t.texImage2D(n.TEXTURE_2D,re,z,J.width,J.height,0,pe,Le,J.data)}else if(A.isDataArrayTexture)if(oe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,z,Q.width,Q.height,Q.depth),be)if(A.layerUpdates.size>0){let re=ld(Q.width,Q.height,A.format,A.type);for(let ct of A.layerUpdates){let Ue=Q.data.subarray(ct*re/Q.data.BYTES_PER_ELEMENT,(ct+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,Q.width,Q.height,1,pe,Le,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,Le,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,Q.width,Q.height,Q.depth,0,pe,Le,Q.data);else if(A.isData3DTexture)oe?(ve&&t.texStorage3D(n.TEXTURE_3D,je,z,Q.width,Q.height,Q.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,Le,Q.data)):t.texImage3D(n.TEXTURE_3D,0,z,Q.width,Q.height,Q.depth,0,pe,Le,Q.data);else if(A.isFramebufferTexture){if(ve)if(oe)t.texStorage2D(n.TEXTURE_2D,je,z,Q.width,Q.height);else{let re=Q.width,ct=Q.height;for(let Ue=0;Ue<je;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,z,re,ct,0,pe,Le,null),re>>=1,ct>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),u.add(A),re.onpaint=ht=>{let mn=ht.changedElements;for(let Ti of u)mn.includes(Ti.image)&&(Ti.needsUpdate=!0)},re.requestPaint();return}let ct;try{ct=re.getElementImageDefaultSize(Q)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;re.requestPaint();return}let Ue=Math.ceil(ct.width),Se=Math.ceil(ct.height);if(Ue===0||Se===0)return;(ve||D.__width!==Ue||D.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=Ue,D.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ue,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(oe&&ve){let re=tt(se[0]);t.texStorage2D(n.TEXTURE_2D,je,z,re.width,re.height)}for(let re=0,ct=se.length;re<ct;re++)J=se[re],oe?be&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe,Le,J):t.texImage2D(n.TEXTURE_2D,re,z,pe,Le,J);A.generateMipmaps=!1}else if(oe){if(ve){let re=tt(Q);t.texStorage2D(n.TEXTURE_2D,je,z,re.width,re.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Le,Q)}else t.texImage2D(n.TEXTURE_2D,0,z,pe,Le,Q);b(A)&&A.mipmapsAutoUpdate===!0&&w(ie),me.__version=ue.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Pe(D,A,V){if(A.image.length!==6)return;let ie=Rt(D,A),ee=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+V);let ue=i.get(ee);if(ee.version!==ue.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);let me=vt.getPrimaries(vt.workingColorSpace),K=A.colorSpace===As?null:vt.getPrimaries(A.colorSpace),Q=A.colorSpace===As||me===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pe=A.isCompressedTexture||A.image[0].isCompressedTexture,Le=A.image[0]&&A.image[0].isDataTexture,z=[];for(let Se=0;Se<6;Se++)!pe&&!Le?z[Se]=v(A.image[Se],!0,s.maxCubemapSize):z[Se]=Le?A.image[Se].image:A.image[Se],z[Se]=Je(A,z[Se]);let J=z[0],se=r.convert(A.format,A.colorSpace),oe=r.convert(A.type),ve=y(A.internalFormat,se,oe,A.normalized,A.colorSpace),be=A.isVideoTexture!==!0,je=ue.__version===void 0||ie===!0,re=ee.dataReady,ct=S(A,J);pt(n.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(ve=x(A.format===is,A.type),je)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,J.width,J.height,0,se,oe,null)}else if(pe){be&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,ve,J.width,J.height);for(let Se=0;Se<6;Se++){Ue=z[Se].mipmaps;for(let ht=0;ht<Ue.length;ht++){let mn=Ue[ht];A.format!==jn?se!==null?be?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,mn.width,mn.height,se,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,ve,mn.width,mn.height,0,mn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,mn.width,mn.height,se,oe,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,ve,mn.width,mn.height,0,se,oe,mn.data)}}}else{if(Ue=A.mipmaps,be&&je){Ue.length>0&&ct++;let Se=tt(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Le){be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,z[Se].width,z[Se].height,se,oe,z[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,z[Se].width,z[Se].height,0,se,oe,z[Se].data);for(let ht=0;ht<Ue.length;ht++){let Ti=Ue[ht].image[Se].image;be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,Ti.width,Ti.height,se,oe,Ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,ve,Ti.width,Ti.height,0,se,oe,Ti.data)}}else{be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,se,oe,z[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,se,oe,z[Se]);for(let ht=0;ht<Ue.length;ht++){let mn=Ue[ht];be?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,se,oe,mn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,ve,se,oe,mn.image[Se])}}}b(A)&&A.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ue.__version=ee.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function _e(D,A,V,ie,ee,ue){let me=r.convert(V.format,V.colorSpace),K=r.convert(V.type),Q=y(V.internalFormat,me,K,V.normalized,V.colorSpace),pe=i.get(A),Le=i.get(V);if(Le.__renderTarget=A,!pe.__hasExternalTextures){let z=Math.max(1,A.width>>ue),J=Math.max(1,A.height>>ue);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,z,J,A.depth,0,me,K,null):t.texImage2D(ee,ue,Q,z,J,0,me,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),he(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,Le.__webglTexture,0,kt(A)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,Le.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(D,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let ie=A.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ue=x(A.stencilBuffer,ee),me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;he(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(A),ue,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(A),ue,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ue,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,D)}else{let ie=A.textures;for(let ee=0;ee<ie.length;ee++){let ue=ie[ee],me=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),Q=y(ue.internalFormat,me,K,ue.normalized,ue.colorSpace);he(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(A),Q,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(A),Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(D,A,V){let ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(A.depthTexture);ee.__renderTarget=A;let ue=ie?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||ue.width!==A.width||ue.height!==A.height)&&(ue.width=A.width,ue.height=A.height,A.depthTexture.needsUpdate=!0),ie?Me(A.depthTexture,0):fe(A.depthTexture,0);let me=ee.__webglTexture,K=kt(A),Q=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pe=A.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ji)he(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,me,0);else if(A.depthTexture.format===is)he(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(D){let A=i.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=ie}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)He(A.__webglFramebuffer[ie],D,ie);else D.texture.mipmaps.length>0?He(A.__webglFramebuffer[0],D,0):He(A.__webglFramebuffer,D,0);else if(V){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=n.createRenderbuffer(),at(A.__webglDepthbuffer[ie],D,!1);else{let ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),at(A.__webglDepthbuffer,D,!1);else{let ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(D,A,V){let ie=i.get(D);A!==void 0&&_e(ie.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&gt(D)}function Lt(D){let A=D.texture,V=i.get(D),ie=i.get(A);D.addEventListener("dispose",L),I(D);let ee=D.textures,ue=D.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=A.version,a.memory.textures++),ue){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<A.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=n.createFramebuffer()}else V.__webglFramebuffer[K]=n.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)V.__webglFramebuffer[K]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(me)for(let K=0,Q=ee.length;K<Q;K++){let pe=i.get(ee[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&he(D)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Q=ee[K];V.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let pe=r.convert(Q.format,Q.colorSpace),Le=r.convert(Q.type),z=y(Q.internalFormat,pe,Le,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),J=kt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,V.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),at(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),pt(n.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_e(V.__webglFramebuffer[K][Q],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else _e(V.__webglFramebuffer[K],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(A)?w(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,Q=ee.length;K<Q;K++){let pe=ee[K],Le=i.get(pe),z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,Le.__webglTexture),pt(z,pe),_e(V.__webglFramebuffer,D,pe,n.COLOR_ATTACHMENT0+K,z,0),b(pe)&&w(z)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),pt(K,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_e(V.__webglFramebuffer[Q],D,A,n.COLOR_ATTACHMENT0,K,Q);else _e(V.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,K,0);b(A)?w(K):A.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&gt(D)}function O(D){let A=D.textures;for(let V=0,ie=A.length;V<ie;V++){let ee=A[V];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let ue=M(D),me=i.get(ee).__webglTexture;t.bindTexture(ue,me),w(ue),t.unbindTexture()}}}let pn=[];function xt(D){if(D.samples>0){if(he(D)===!1){let A=D.textures,V=D.width,ie=D.height,ee=n.COLOR_BUFFER_BIT,ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(D),K=A.length>1;if(K)for(let pe=0;pe<A.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<A.length;pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Le=i.get(A[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,V,ie,0,0,V,ie,ee,n.NEAREST),o===!0&&(pn.length=0,pn.push(n.COLOR_ATTACHMENT0+pe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&pn.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<A.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let Le=i.get(A[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function kt(D){return Math.min(s.maxSamples,D.samples)}function he(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function tn(D){let A=a.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Je(D,A){let V=D.colorSpace,ie=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==So&&V!==As&&(vt.getTransfer(V)===Dt?(ie!==jn||ee!==Vn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",V)),A}function tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=q,this.getTextureUnits=ae,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=Ie,this.setTexture3D=ke,this.setTextureCube=Me,this.rebindTextures=Et,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=he,this.dispose=F}function zb(n,e){function t(i,s=As){let r,a=vt.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$f)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qf)return n.BYTE;if(i===Yf)return n.SHORT;if(i===Ua)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===Kf)return n.RGB;if(i===jn)return n.RGBA;if(i===ji)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===Ts)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===tr)return n.RG;if(i===dh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===fl||i===dl||i===pl||i===ml)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===xh||i===_h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===yh||i===Mh||i===bh||i===Sh||i===gl||i===Eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vh||i===yh)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bh)return r.COMPRESSED_R11_EAC;if(i===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gl)return r.COMPRESSED_RG11_EAC;if(i===Eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===zh||i===Uh||i===Fh||i===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Th)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ah)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oh||i===kh||i===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oh)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Vh||i===xl||i===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new _d,g={},v=t.getContextAttributes(),b=null,w=null,M=[],y=[],x=new ne,S=null,I=null,T=new zn;T.viewport=new yt;let C=new zn;C.viewport=new yt;let L=[T,C],P=new sh,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=M[Z];return fe===void 0&&(fe=new Ma,M[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=M[Z];return fe===void 0&&(fe=new Ma,M[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=M[Z];return fe===void 0&&(fe=new Ma,M[Z]=fe),fe.getHandSpace()};function H(Z){let fe=y.indexOf(Z.inputSource);if(fe===-1)return;let Ie=M[fe];Ie!==void 0&&(Ie.update(Z.inputSource,Z.frame,c||a),Ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<M.length;Z++){let fe=y[Z];fe!==null&&(y[Z]=null,M[Z].disconnect(fe))}U=null,F=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,w=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ke=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=v.stencil?is:ji,ke=v.stencil?Ur:Fi);let Ze={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Zt(f.textureWidth,f.textureHeight,{format:jn,type:Vn,depthTexture:new ys(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Zt(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let fe=0;fe<Z.removed.length;fe++){let Ie=Z.removed[fe],ke=y.indexOf(Ie);ke>=0&&(y[ke]=null,M[ke].disconnect(Ie))}for(let fe=0;fe<Z.added.length;fe++){let Ie=Z.added[fe],ke=y.indexOf(Ie);if(ke===-1){for(let Ze=0;Ze<M.length;Ze++)if(Ze>=y.length){y.push(Ie),ke=Ze;break}else if(y[Ze]===null){y[Ze]=Ie,ke=Ze;break}if(ke===-1)break}let Me=M[ke];Me&&Me.connect(Ie)}}function G(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let fe=Z.near,Ie=Z.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(Ie=p.depthFar)),P.near=C.near=T.near=fe,P.far=C.far=T.far=Ie,(U!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,F=P.far),P.layers.mask=Z.layers.mask|6,T.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ke=Z.parent,Me=P.cameras;G(P,ke);for(let Ze=0;Ze<Me.length;Ze++)G(Me[Ze],ke);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,P,ke)};function q(Z,fe,Ie){Ie===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(Z){o=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let ae=null;function ce(Z,fe){if(h=fe.getViewerPose(c||a),m=fe,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ke=!1;Ie.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let $e=0;$e<Ie.length;$e++){let pt=Ie[$e],Rt=null;if(d!==null)Rt=d.getViewport(pt);else{let de=u.getViewSubImage(f,pt);Rt=de.viewport,$e===0&&(e.setRenderTargetTextures(w,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(w))}let te=L[$e];te===void 0&&(te=new zn,te.layers.enable($e),te.viewport=new yt,L[$e]=te),te.matrix.fromArray(pt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(pt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),$e===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(te)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let $e=u.getDepthInformation(Ie[0]);$e&&$e.isValid&&$e.texture&&p.init($e,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let $e=0;$e<Ie.length;$e++){let pt=Ie[$e].camera;if(pt){let Rt=g[pt];Rt||(Rt=new Do,g[pt]=Rt);let te=u.getCameraImage(pt);Rt.sourceTexture=te}}}}for(let Ie=0;Ie<M.length;Ie++){let ke=y[Ie],Me=M[Ie];ke!==null&&Me!==void 0&&Me.update(ke,fe,c||a)}ae&&ae(Z,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}let Xe=new k0;Xe.setAnimationLoop(ce),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},Bb=new Ve,J0=new it;J0.set(-1,0,0,0,1,0,0,0,1);function Ob(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,rd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,b,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?o(p,g,v,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Fn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Fn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,w=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(J0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,v,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kb(n,e,t,i){let s={},r={};function a(v,b){let w=b.program;i.uniformBlockBinding(v,w,s[v.id])}function l(v,b){let w=s[v.id];w===void 0&&(m(v),w=o(v),s[v.id]=w,v.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(v,M);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function o(v){let b=n.createBuffer(),w=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],w=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let y=0,x=w.length;y<x;y++){let S=w[y];if(Array.isArray(S))for(let I=0,T=S.length;I<T;I++)h(S[I],y,I,M);else h(S,y,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,w,M){if(f(v,b,w,M)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let T=x[I],C=_(T,!0);u(T,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function u(v,b,w){typeof v=="number"||typeof v=="boolean"?b[w]=v:v.isMatrix3?(b[w]=v.elements[0],b[w+1]=v.elements[1],b[w+2]=v.elements[2],b[w+3]=0,b[w+4]=v.elements[3],b[w+5]=v.elements[4],b[w+6]=v.elements[5],b[w+7]=0,b[w+8]=v.elements[6],b[w+9]=v.elements[7],b[w+10]=v.elements[8],b[w+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-w),w):v.toArray(b,w)}function f(v,b,w,M){let y=v.value,x=b+"_"+w;if(Array.isArray(y)){M[x]===void 0&&(M[x]=[]);let S=M[x],I=!1;for(let T=0;T<y.length;T++)d(y[T],S,T)===!0&&(I=!0);return I}return d(y,M,x)}function d(v,b,w){if(b[w]===void 0)return typeof v=="number"||typeof v=="boolean"?b[w]=v:ArrayBuffer.isView(v)?b[w]=v.slice():b[w]=v.clone(),!0;{let M=b[w];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function m(v){let b=v.uniforms,w=0,M=16;for(let x=0,S=b.length;x<S;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let T=0,C=I.length;T<C;T++){let L=I[T],P=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(b[x])||Array.isArray(L.value),F=w;for(let k=0,$=P.length;k<$;k++){let G=P[k],q=_(G,U),ae=w%M,ce=ae%q.boundary,Xe=ae+ce;w+=ce,Xe!==0&&M-Xe<q.storage&&(w+=M-Xe),k===0&&(F=w),w+=q.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((w-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let y=w%M;return y>0&&(w+=M-y),v.__size=w,v.__cache={},this}function _(v,b){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:g}}var Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ss=null;function Gb(){return ss===null&&(ss=new vs(Hb,16,16,tr,ln),ss.name="DFG_LUT",ss.minFilter=yn,ss.magFilter=yn,ss.wrapS=_i,ss.wrapT=_i,ss.generateMipmaps=!1,ss.needsUpdate=!0),ss}var Kh=class{constructor(e={}){let{canvas:t=l0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=d,p=new Set([ph,dh,fh]),g=new Set([Vn,Fi,Ua,Ur,hh,uh]),v=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,P=null,U=null,F=null;this._outputColorSpace=Kt;let H=0,k=0,$=null,G=-1,q=null,ae=new yt,ce=new yt,Xe=null,Z=new Ee(0),fe=0,Ie=t.width,ke=t.height,Me=1,Ze=null,qt=null,$e=new yt(0,0,Ie,ke),pt=new yt(0,0,Ie,ke),Rt=!1,te=new ts,de=new Hc,le=!1,Pe=!1,_e=new Ve,at=new N,He=new yt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Lt(){return $===null?Me:1}let O=i;function pn(R,B){return t.getContext(R,B)}let xt,kt,he,tn,Je,tt,D,A,V,ie,ee,ue,me,K,Q,pe,Le,z,J,se,oe,ve,be;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let B="webgl2";if(O=pn(B,R),O===null)throw pn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(R){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ke("WebGLRenderer: "+R.message),R}function je(){xt=new j1(O),xt.init(),oe=new zb(O,xt),kt=new G1(O,xt,e,oe),he=new Db(O,xt),kt.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),F=O.createFramebuffer(),tn=new nM(O),Je=new vb,tt=new Nb(O,xt,he,Je,kt,oe,tn),D=new Q1(T),A=new tv(O),ve=new k1(O,A),V=new eM(O,A,tn,ve),ie=new sM(O,V,A,ve,tn),z=new iM(O,kt,tt),Q=new V1(Je),ee=new _b(T,D,xt,kt,ve,Q),ue=new Ob(T,Je),me=new Mb,K=new Ab(xt),Le=new O1(T,D,he,ie,m,o),pe=new Lb(T,ie,kt),be=new kb(O,tn,kt,he),J=new H1(O,xt,tn),se=new tM(O,xt,tn),tn.programs=ee.programs,T.capabilities=kt,T.extensions=xt,T.properties=Je,T.renderLists=me,T.shadowMap=pe,T.state=he,T.info=tn}_!==Vn&&(I=new aM(_,t.width,t.height,l,s,r));let re=new vd(T,O);this.xr=re,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R===void 0||R===Me||(Me=R,this.setSize(Ie,ke,!1))},this.getSize=function(R){return R.set(Ie,ke)},this.setSize=function(R,B,Y=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=R,ke=B,t.width=Math.floor(R*Me),t.height=Math.floor(B*Me),Y===!0&&(t.style.width=R+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(Ie*Me,ke*Me).floor()},this.setDrawingBufferSize=function(R,B,Y){Ie=R,ke=B,Me=Y,t.width=Math.floor(R*Y),t.height=Math.floor(B*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(_===Vn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ae)},this.getViewport=function(R){return R.copy($e)},this.setViewport=function(R,B,Y,W){R.isVector4?$e.set(R.x,R.y,R.z,R.w):$e.set(R,B,Y,W),he.viewport(ae.copy($e).multiplyScalar(Lt()).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,B,Y,W){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,B,Y,W),he.scissor(ce.copy(pt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){he.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){Ze=R},this.setTransparentSort=function(R){qt=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Y=!0){let W=0;if(R){let X=!1;if($!==null){let ge=$.texture.format;X=p.has(ge)}if(X){let ge=$.texture.type,De=g.has(ge),xe=Le.getClearColor(),Re=Le.getClearAlpha(),qe=xe.r,et=xe.g,wt=xe.b;De?(v[0]=qe,v[1]=et,v[2]=wt,v[3]=Re,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=qe,b[1]=et,b[2]=wt,b[3]=Re,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}B&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I!==null&&I.dispose(),Le.dispose(),me.dispose(),K.dispose(),tt.dispose(),Je.dispose(),D.dispose(),ie.dispose(),V.dispose(),ve.dispose(),be.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Mp),re.removeEventListener("sessionend",bp),hr.stop()};function ct(R){R.preventDefault(),nd("WebGLRenderer: Context Lost."),C=!0}function Ue(){nd("WebGLRenderer: Context Restored."),C=!1;let R=tn.autoReset,B=pe.enabled,Y=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;je(),tn.autoReset=R,pe.enabled=B,pe.autoUpdate=Y,pe.needsUpdate=W,pe.type=X}function Se(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){let B=R.target;B.removeEventListener("dispose",ht),mn(B)}function mn(R){Ti(R),Je.remove(R)}function Ti(R){let B=Je.get(R).programs;B!==void 0&&(B.forEach(function(Y){ee.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Y,W,X,ge){B===null&&(B=gt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,xe=Tx(R,B,Y,W,X);he.setMaterial(W,De);let Re=Y.index,qe=1;if(W.wireframe===!0){if(Re=V.getWireframeAttribute(Y),Re===void 0)return;qe=2}let et=Y.drawRange,wt=Y.attributes.position,ze=et.start*qe,_t=(et.start+et.count)*qe;ge!==null&&(ze=Math.max(ze,ge.start*qe),_t=Math.min(_t,(ge.start+ge.count)*qe)),Re!==null?(ze=Math.max(ze,0),_t=Math.min(_t,Re.count)):wt!=null&&(ze=Math.max(ze,0),_t=Math.min(_t,wt.count));let nn=_t-ze;if(nn<0||nn===1/0)return;ve.setup(X,W,xe,Y,Re);let Wt,Ht=J;if(Re!==null&&(Wt=A.get(Re),Ht=se,Ht.setIndex(Wt)),X.isMesh)W.wireframe===!0?(he.setLineWidth(W.wireframeLinewidth*Lt()),Ht.setMode(O.LINES)):Ht.setMode(O.TRIANGLES);else if(X.isLine){let On=W.linewidth;On===void 0&&(On=1),he.setLineWidth(On*Lt()),X.isLineSegments?Ht.setMode(O.LINES):X.isLineLoop?Ht.setMode(O.LINE_LOOP):Ht.setMode(O.LINE_STRIP)}else X.isPoints?Ht.setMode(O.POINTS):X.isSprite&&Ht.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let On=X._multiDrawStarts,Ne=X._multiDrawCounts,qn=X._multiDrawCount,zt=Re?A.get(Re).bytesPerElement:1,ur=Je.get(W).currentProgram.getUniforms();for(let kn=0;kn<qn;kn++)ur.setValue(O,"_gl_DrawID",kn),Ht.render(On[kn]/zt,Ne[kn])}else if(X.isInstancedMesh)Ht.renderInstances(ze,nn,X.count);else if(Y.isInstancedBufferGeometry){let On=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,On);Ht.renderInstances(ze,nn,Ne)}else Ht.render(ze,nn)};function yp(R,B,Y,W){L!==null&&R.isNodeMaterial&&L.setObject(W,R),le===!0&&Q.setState(R,Y,!1),R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=Fn,R.needsUpdate=!0,ao(R,B,W),R.side=js,R.needsUpdate=!0,ao(R,B,W),R.side=Ot):ao(R,B,W)}this.compile=function(R,B,Y=null){Y===null&&(Y=R),L!==null&&L.renderStart(R,B,Y),y=K.get(Y),y.init(B),S.push(y),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),Pe=this.localClippingEnabled,le=Q.init(this.clippingPlanes,Pe),le===!0&&Q.setGlobalState(this.clippingPlanes,B),L!==null&&pe.render(y.state.shadowsArray,Y,B);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){let xe=ge[De];yp(xe,Y,B,X),W.add(xe)}else yp(ge,Y,B,X),W.add(ge)}),y=S.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(R,B,Y=null){let W=this.compile(R,B,Y);return new Promise(X=>{function ge(){if(W.forEach(function(De){let Re=Je.get(De).currentProgram;(Re===void 0||Re.isReady())&&W.delete(De)}),W.size===0){X(R);return}setTimeout(ge,10)}xt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Zu=null;function Ex(R){Zu&&Zu(R)}function Mp(){hr.stop()}function bp(){hr.start()}let hr=new k0;hr.setAnimationLoop(Ex),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(R){Zu=R,re.setAnimationLoop(R),R===null?hr.stop():hr.start()},re.addEventListener("sessionstart",Mp),re.addEventListener("sessionend",bp),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,B);let Y=re.enabled===!0&&re.isPresenting===!0,W=I!==null&&($===null||Y)&&I.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,$),y=K.get(R,S.length),y.init(B),y.state.textureUnits=tt.getTextureUnits(),S.push(y),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?de.setFromArrayCamera(B):te.setFromProjectionMatrix(_e,vi,B.reversedDepth),Pe=this.localClippingEnabled,le=Q.init(this.clippingPlanes,Pe),M=me.get(R,x.length),M.init(),x.push(M),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let De=T.xr.getDepthSensingMesh();De!==null&&$u(De,B,-1/0,T.sortObjects)}$u(R,B,0,T.sortObjects),M.finish(),L!==null&&L.updateLights(y.state.lightsArray),T.sortObjects===!0&&M.sort(Ze,qt),Et=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Et&&Le.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),le===!0&&Q.beginShadows();let X=y.state.shadowsArray;if(pe.render(X,R,B),le===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let De=M.opaque,xe=M.transmissive;if(y.setupLights(),B.isArrayCamera){let Re=B.cameras;if(xe.length>0)for(let qe=0,et=Re.length;qe<et;qe++){let wt=Re[qe];Ep(De,xe,R,wt)}Et&&Le.render(R);for(let qe=0,et=Re.length;qe<et;qe++){let wt=Re[qe];Sp(M,R,wt,wt.viewport)}}else xe.length>0&&Ep(De,xe,R,B),Et&&Le.render(R),Sp(M,R,B)}$!==null&&k===0&&(tt.updateMultisampleRenderTarget($),tt.updateRenderTargetMipmap($)),W&&I.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),ve.resetDefaultState(),G=-1,q=null,S.pop(),S.length>0?(y=S[S.length-1],tt.setTextureUnits(y.state.textureUnits),le===!0&&Q.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,L!==null&&L.renderEnd()};function $u(R,B,Y,W){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let De=B.isArrayCamera?de:te;if(!R.frustumCulled||R.intersectsFrustum(De)){W&&He.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);let xe=ie.update(R),Re=R.material;Re.visible&&M.push(R,xe,Re,Y,He.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let De=B.isArrayCamera?de:te;if(!R.frustumCulled||R.intersectsFrustum(De)){let xe=ie.update(R),Re=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),He.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),He.copy(xe.boundingSphere.center)),He.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Re)){let qe=xe.groups;for(let et=0,wt=qe.length;et<wt;et++){let ze=qe[et],_t=Re[ze.materialIndex];_t&&_t.visible&&M.push(R,xe,_t,Y,He.z,ze,B)}}else Re.visible&&M.push(R,xe,Re,Y,He.z,null,B)}}}let ge=R.children;for(let De=0,xe=ge.length;De<xe;De++)$u(ge[De],B,Y,W)}function Sp(R,B,Y,W){let{opaque:X,transmissive:ge,transparent:De}=R;y.setupLightsView(Y),le===!0&&Q.setGlobalState(T.clippingPlanes,Y),W&&he.viewport(ae.copy(W)),X.length>0&&Yl(X,B,Y),ge.length>0&&Yl(ge,B,Y),De.length>0&&Yl(De,B,Y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ep(R,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let ze=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Zt(1,1,{generateMipmaps:!0,type:ze?ln:Vn,minFilter:di,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ge=y.state.transmissionRenderTarget[W.id],De=W.viewport||ae;ge.setSize(De.z*T.transmissionResolutionScale,De.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),Re=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(ge),T.getClearColor(Z),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),Et&&Le.render(Y);let et=T.toneMapping;T.toneMapping=yi;let wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),le===!0&&Q.setGlobalState(T.clippingPlanes,W),Yl(R,Y,W),tt.updateMultisampleRenderTarget(ge),tt.updateRenderTargetMipmap(ge),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let _t=0,nn=B.length;_t<nn;_t++){let Wt=B[_t],{object:Ht,geometry:On,material:Ne,group:qn}=Wt;if(Ne.side===Ot&&Ht.layers.test(W.layers)){let zt=Ne.side;Ne.side=Fn,Ne.needsUpdate=!0,wp(Ht,Y,W,On,Ne,qn),Ne.side=zt,Ne.needsUpdate=!0,ze=!0}}ze===!0&&(tt.updateMultisampleRenderTarget(ge),tt.updateRenderTargetMipmap(ge))}T.setRenderTarget(xe,Re,qe),T.setClearColor(Z,fe),wt!==void 0&&(W.viewport=wt),T.toneMapping=et}function Yl(R,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ge=R.length;X<ge;X++){let De=R[X],{object:xe,geometry:Re,group:qe}=De,et=De.material;et.allowOverride===!0&&W!==null&&(et=W),xe.layers.test(Y.layers)&&wp(xe,B,Y,Re,et,qe)}}function wp(R,B,Y,W,X,ge){L!==null&&X.isNodeMaterial&&L.setObject(R,X),R.onBeforeRender(T,B,Y,W,X,ge),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(T,B,Y,W,R,ge),X.transparent===!0&&X.side===Ot&&X.forceSinglePass===!1?(X.side=Fn,X.needsUpdate=!0,T.renderBufferDirect(Y,B,W,X,R,ge),X.side=js,X.needsUpdate=!0,T.renderBufferDirect(Y,B,W,X,R,ge),X.side=Ot):T.renderBufferDirect(Y,B,W,X,R,ge),R.onAfterRender(T,B,Y,W,X,ge)}function Tp(R){let B=0;for(let Y of R)Y.texture!==null&&B++;return B}function ao(R,B,Y){B.isScene!==!0&&(B=gt);let W=Je.get(R),X=y.state.lights,ge=y.state.shadowsArray,De=X.state.version,xe=ee.getParameters(R,X.state,ge,B,Y,y.state.lightProbeGridArray),Re=ee.getProgramCacheKey(xe),qe=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=D.get(R.envMap||W.environment,et),W.envMapRotation=W.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",ht),qe=new Map,W.programs=qe,W.programVariants=new Map);let wt=qe.get(Re);if(wt!==void 0){if(W.currentProgram===wt&&W.lightsStateVersion===De)return Rp(R,xe),wt}else xe.uniforms=ee.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,Y,xe),R.onBeforeCompile(xe,T),wt=ee.acquireProgram(xe,Re),qe.set(Re,wt),W.uniforms=xe.uniforms;let ze=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Q.uniform),Rp(R,xe),W.needsLights=Rx(R),W.lightsStateVersion=De,W.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Tp(y.state.lightProbeGridArray),W.currentProgram=wt,W.uniformsList=null,wt}function wx(R,B,Y,W,X){let ge=Je.get(R),De=ge.currentProgram.id+","+W+","+X,xe=ge.programVariants.get(De);return xe===void 0?(xe=ao(R,B,Y),ge.programVariants.set(De,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=W,ge.toneMapping=X),xe}function Ap(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Fa.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Rp(R,B){let Y=Je.get(R);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Tx(R,B,Y,W,X){B.isScene!==!0&&(B=gt),tt.resetTextureUnits();let ge=B.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,xe=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qe=D.get(W.envMap||De,Re),et=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,wt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ze=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,nn=!!Y.morphAttributes.color,Wt=yi;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Wt=T.toneMapping);let Ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,On=Ht!==void 0?Ht.length:0,Ne=Je.get(W),qn=y.state.lights;if(le===!0&&(Pe===!0||R!==q)){let Yt=R===q&&W.id===G;Q.setState(W,R,Yt)}let zt=!1,ur=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==qn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==qe||W.fog===!0&&Ne.fog!==ge||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==et||Ne.vertexTangents!==wt||Ne.morphTargets!==ze||Ne.morphNormals!==_t||Ne.morphColors!==nn||Ne.morphTargetsCount!==On||Ne.numLightProbeGrids!==Tp(y.state.lightProbeGridArray)?zt=!0:(Ne.outputColorSpace!==xe||Ne.toneMapping!==Wt)&&(ur=!0):(zt=!0,Ne.__version=W.version);let kn=Ne.currentProgram;(zt===!0||ur===!0)&&(kn=ur===!0?wx(W,B,X,xe,Wt):ao(W,B,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,kn,Ne));let Zl=!1,Gs=!1,fr=!1,Pt=kn.getUniforms(),wn=Ne.uniforms;if(he.useProgram(kn.program)&&(Zl=!0,Gs=!0,fr=!0),W.id!==G&&(G=W.id,Gs=!0),Zl||q!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(O,"projectionMatrix",R.projectionMatrix),Pt.setValue(O,"viewMatrix",R.matrixWorldInverse);let vn=Pt.map.cameraPosition;vn!==void 0&&vn.setValue(O,at.setFromMatrixPosition(R.matrixWorld)),kt.logarithmicDepthBuffer&&Pt.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pt.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,Gs=!0,fr=!0)}if(Ne.needsLights&&(qn.state.sunShadowMap.length>0&&Pt.setValue(O,"sunShadowMap",qn.state.sunShadowMap,tt),qn.state.directionalShadowMap.length>0&&Pt.setValue(O,"directionalShadowMap",qn.state.directionalShadowMap,tt),qn.state.spotShadowMap.length>0&&Pt.setValue(O,"spotShadowMap",qn.state.spotShadowMap,tt),qn.state.pointShadowMap.length>0&&Pt.setValue(O,"pointShadowMap",qn.state.pointShadowMap,tt)),X.isSkinnedMesh){Pt.setOptional(O,X,"bindMatrix"),Pt.setOptional(O,X,"bindMatrixInverse");let Yt=X.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Pt.setValue(O,"boneTexture",Yt.boneTexture,tt))}X.isBatchedMesh&&(Pt.setOptional(O,X,"batchingTexture"),Pt.setValue(O,"batchingTexture",X._matricesTexture,tt),Pt.setOptional(O,X,"batchingIdTexture"),Pt.setValue(O,"batchingIdTexture",X._indirectTexture,tt),Pt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Pt.setValue(O,"batchingColorTexture",X._colorsTexture,tt));let Ai=Y.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&z.update(X,Y,kn),(Gs||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,Pt.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(wn.envMapIntensity.value=B.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Gb()),Gs){if(Pt.setValue(O,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&Ax(wn,fr),ge&&W.fog===!0&&ue.refreshFogUniforms(wn,ge),ue.refreshMaterialUniforms(wn,W,Me,ke,y.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Yt=w,vn=0;for(let Ji of y.state.lightProbeGridArray)Ji.texture!==null&&(Yt.textures[vn]=Ji.texture,Yt.min[vn]=Ji.boundingBox.min,Yt.max[vn]=Ji.boundingBox.max,Yt.resolution[vn]=Ji.resolution,Yt.intensity[vn]=Ji.intensity,vn++);for(let Ji in Yt)Yt[Ji].length=vn;wn.probesSH.value=Yt.textures,wn.probesMin.value=Yt.min,wn.probesMax.value=Yt.max,wn.probesResolution.value=Yt.resolution,wn.probesIntensity.value=Yt.intensity}Fa.upload(O,Ap(Ne),wn,tt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fa.upload(O,Ap(Ne),wn,tt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pt.setValue(O,"center",X.center),Pt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Pt.setValue(O,"normalMatrix",X.normalMatrix),Pt.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Yt=W.uniformsGroups;for(let vn=0,Ji=Yt.length;vn<Ji;vn++){let Ip=Yt[vn];be.update(Ip,kn),be.bind(Ip,kn)}}return kn}function Ax(R,B){R.ambientLightColor.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Rx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,B,Y){let W=Je.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Je.get(R.texture).__webglTexture=B,Je.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Y=Je.get(R);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,Y=0){$=R,H=B,k=Y;let W=null,X=!1,ge=!1;if(R){let xe=Je.get(R);if(xe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),ae.copy(R.viewport),ce.copy(R.scissor),Xe=R.scissorTest,he.viewport(ae),he.scissor(ce),he.setScissorTest(Xe),G=-1;return}else if(xe.__webglFramebuffer===void 0)tt.setupRenderTarget(R);else if(xe.__hasExternalTextures)tt.rebindTextures(R,Je.get(R.texture).__webglTexture,Je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(xe.__boundDepthTexture!==et){if(et!==null&&Je.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(R)}}let Re=R.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ge=!0);let qe=Je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?W=qe[B][Y]:W=qe[B],X=!0):R.samples>0&&tt.useMultisampledRTT(R)===!1?W=Je.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[Y]:W=qe,ae.copy(R.viewport),ce.copy(R.scissor),Xe=R.scissorTest}else ae.copy($e).multiplyScalar(Me).round(),ce.copy(pt).multiplyScalar(Me).round(),Xe=Rt;if(Y!==0&&(W=P),he.bindFramebuffer(O.FRAMEBUFFER,W)&&he.drawBuffers(R,W),he.viewport(ae),he.scissor(ce),he.setScissorTest(Xe),X){let xe=Je.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,xe.__webglTexture,Y)}else if(ge){let xe=B;for(let Re=0;Re<R.textures.length;Re++){let qe=Je.get(R.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,qe.__webglTexture,Y,xe)}}else if(R!==null&&Y!==0){let xe=Je.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y)}G=-1};function Cp(R){let B=Je.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=kt.textureFormatReadable(R.format),B.__typeReadable=kt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,Y,W,X,ge,De,xe=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let qe=he.getBoundFramebuffer(O.READ_FRAMEBUFFER);he.bindFramebuffer(O.READ_FRAMEBUFFER,Re);try{let et=R.textures[xe],wt=et.format,ze=et.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let _t=Cp(et);if(_t.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-W&&Y>=0&&Y<=R.height-X&&O.readPixels(B,Y,W,X,oe.convert(wt),oe.convert(ze),ge)}finally{he.bindFramebuffer(O.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,B,Y,W,X,ge,De,xe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=R.width-W&&Y>=0&&Y<=R.height-X){let qe=he.getBoundFramebuffer(O.READ_FRAMEBUFFER);he.bindFramebuffer(O.READ_FRAMEBUFFER,Re);let et=R.textures[xe],wt=et.format,ze=et.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let _t=Cp(et);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,nn),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(B,Y,W,X,oe.convert(wt),oe.convert(ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(O.READ_FRAMEBUFFER,qe);let Wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await h0(O,Wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,nn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(nn),O.deleteSync(Wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(R.image.width*W),ge=Math.floor(R.image.height*W),De=B!==null?B.x:0,xe=B!==null?B.y:0;tt.setTexture2D(R,0),he.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,De,xe,X,ge),he.unbindTexture()},this.copyTextureToTexture=function(R,B,Y=null,W=null,X=0,ge=0){let De,xe,Re,qe,et,wt,ze,_t,nn,Wt=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(Y!==null)De=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,et=Y.min.y,wt=Y.isBox3?Y.min.z:0;else{let Pt=Math.pow(2,-X);De=Math.floor(R.width*Pt),xe=Math.floor(R.height*Pt),R.isDataArrayTexture?Re=Wt.depth:R.isData3DTexture?Re=Math.floor(Wt.depth*Pt):Re=1,qe=0,et=0,wt=0}W!==null?(ze=W.x,_t=W.y,nn=W.z):(ze=0,_t=0,nn=0);let Ht=oe.convert(B.format),On=oe.convert(B.type),Ne;B.isData3DTexture?(tt.setTexture3D(B,0),Ne=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(tt.setTexture2DArray(B,0),Ne=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(B,0),Ne=O.TEXTURE_2D),he.activeTexture(O.TEXTURE0),he.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),he.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),he.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let qn=he.getParameter(O.UNPACK_ROW_LENGTH),zt=he.getParameter(O.UNPACK_IMAGE_HEIGHT),ur=he.getParameter(O.UNPACK_SKIP_PIXELS),kn=he.getParameter(O.UNPACK_SKIP_ROWS),Zl=he.getParameter(O.UNPACK_SKIP_IMAGES);he.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),he.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),he.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),he.pixelStorei(O.UNPACK_SKIP_ROWS,et),he.pixelStorei(O.UNPACK_SKIP_IMAGES,wt);let Gs=R.isDataArrayTexture||R.isData3DTexture,fr=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Pt=Je.get(R),wn=Je.get(B),Ai=Je.get(Pt.__renderTarget),Yt=Je.get(wn.__renderTarget);he.bindFramebuffer(O.READ_FRAMEBUFFER,Ai.__webglFramebuffer),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let vn=0;vn<Re;vn++)Gs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.get(R).__webglTexture,X,wt+vn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.get(B).__webglTexture,ge,nn+vn)),O.blitFramebuffer(qe,et,qe+De,et+xe,ze,_t,ze+De,_t+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);he.bindFramebuffer(O.READ_FRAMEBUFFER,null),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Je.has(R)){let Pt=Je.get(R),wn=Je.get(B);he.bindFramebuffer(O.READ_FRAMEBUFFER,U),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Ai=0;Ai<Re;Ai++)Gs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,X,wt+Ai):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,X),fr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,ge,nn+Ai):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,ge),X!==0?O.blitFramebuffer(qe,et,qe+De,et+xe,ze,_t,ze+De,_t+xe,O.COLOR_BUFFER_BIT,O.NEAREST):fr?O.copyTexSubImage3D(Ne,ge,ze,_t,nn+Ai,qe,et,De,xe):O.copyTexSubImage2D(Ne,ge,ze,_t,qe,et,De,xe);he.bindFramebuffer(O.READ_FRAMEBUFFER,null),he.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fr?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Ne,ge,ze,_t,nn,De,xe,Re,Ht,On,Wt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ne,ge,ze,_t,nn,Wt.width,Wt.height,Re,Ht,Wt.data):O.texSubImage3D(Ne,ge,ze,_t,nn,De,xe,Re,Ht,On,Wt):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,ze,_t,De,xe,Ht,On,Wt.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,ze,_t,Wt.width,Wt.height,Ht,Wt.data):O.texSubImage2D(O.TEXTURE_2D,ge,ze,_t,De,xe,Ht,On,Wt);he.pixelStorei(O.UNPACK_ROW_LENGTH,qn),he.pixelStorei(O.UNPACK_IMAGE_HEIGHT,zt),he.pixelStorei(O.UNPACK_SKIP_PIXELS,ur),he.pixelStorei(O.UNPACK_SKIP_ROWS,kn),he.pixelStorei(O.UNPACK_SKIP_IMAGES,Zl),ge===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ne),he.unbindTexture()},this.initRenderTarget=function(R){Je.get(R).__webglFramebuffer===void 0&&tt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?tt.setTextureCube(R,0):R.isData3DTexture?tt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?tt.setTexture2DArray(R,0):tt.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){H=0,k=0,$=null,he.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Yn=matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),K0={tief:{name:"tief",pr:.8,sicht:420,haus:650,gross:0,schatten:1024,schattenWeit:70,ao:0,bloom:0,gras:0,nahbaum:0,busch:70,verkehr:8,leute:8,aniso:2,nebel:.0022,msaa:0},mittel:{name:"mittel",pr:1,sicht:800,haus:1100,gross:130,schatten:2048,schattenWeit:130,ao:0,bloom:1,gras:9e3,nahbaum:55,busch:130,verkehr:16,leute:14,aniso:4,nebel:.0011,msaa:2},hoch:{name:"hoch",pr:1,sicht:1700,haus:2400,gross:210,schatten:4096,schattenWeit:220,ao:0,bloom:1,gras:26e3,nahbaum:95,busch:220,verkehr:28,leute:26,aniso:8,nebel:42e-5,msaa:4},ultra:{name:"ultra",pr:1.25,sicht:2600,haus:6e3,gross:270,schatten:4096,schattenWeit:300,ao:1,bloom:1,gras:42e3,nahbaum:130,busch:300,verkehr:36,leute:34,aniso:16,nebel:34e-5,msaa:4}},Q0=new URLSearchParams(location.search),Vb=Q0.get("q")||localStorage.getItem("aw_q")||(Yn?"tief":"hoch"),Ce={...K0[Vb]||K0.hoch};Yn&&(Ce.verkehr=Math.min(Ce.verkehr,12),Ce.leute=Math.min(Ce.leute,10));var j={zeit:10.5,tempo:1,pause:!1,geld:500,leben:100,innen:null,regen:0,frame:0,t:0,param:Q0},Mt={zeit:{value:0},nacht:{value:0},nass:{value:0},wind:{value:1},cam:{value:new N},fokus:{value:new N},nahbaum:{value:Ce.nahbaum}},we=(n,e,t)=>n<e?e:n>t?t:n,Be=(n,e,t)=>n+(e-n)*t,en=n=>(n=(n+Math.PI)%(2*Math.PI),n<0?n+Math.PI:n-Math.PI),cn=(n,e,t,i)=>Be(n,e,1-Math.exp(-t*i));function Rs(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ei=n=>n[Math.random()*n.length|0];async function ti(n,e="buf"){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw Error(i.status+" "+n);if(e==="json")return i.json();let s=await i.arrayBuffer(),r=new Uint8Array(s,0,2);return r[0]===31&&r[1]===139&&(s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s}catch(i){if(t>2)throw i;await new Promise(s=>setTimeout(s,500*(t+1)))}}function In(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function Pn(n,e=!0){let t=new wr(n);return e&&(t.colorSpace=Kt),t.anisotropy=Ce.aniso,t}var eu=(n,e,t,i,s)=>{let r=parseInt(n.font.match(/(\d+)px/)[1]),a=n.font;for(;n.measureText(e).width>s&&r>8;)r-=2,n.font=a.replace(/\d+px/,r+"px");n.fillText(e,t,i)};var Ln=Ce.name==="tief"?256:512,mt={},Br=[];function Gt(n,e){mt[n]=Br.length,Br.push(e)}var Mi=512;function ni(n,e,t,i,s,r,a={}){let l=a.rahmen||"#f2f0ea";n.fillStyle="rgba(0,0,0,.28)",n.fillRect(t-5,i-6,s+12,r+12),n.fillStyle=l,n.fillRect(t,i,s,r),e.r(t,i,s,r,0);let o=a.teile||2,c=a.kaempfer||0,h=a.dicke||11;for(let u=0;u<o;u++){let f=t+h+u*(s-h)/o,d=(s-h)/o-h;for(let[m,_]of c?[[i+h,r*c-h],[i+r*c+h/2,r*(1-c)-h*1.5]]:[[i+h,r-2*h]]){let p=n.createLinearGradient(0,m,0,m+_);if(p.addColorStop(0,"#2a3238"),p.addColorStop(.5,"#4a555c"),p.addColorStop(1,"#333b40"),n.fillStyle=p,n.fillRect(f,m,d,_),e.glas(f,m,d,_),a.vorhang&&(n.fillStyle="rgba(235,230,220,.55)",n.fillRect(f,m,d*.3,_),n.fillRect(f+d*.72,m,d*.28,_)),a.sprossen){n.fillStyle=l;for(let g=1;g<a.sprossen;g++)n.fillRect(f,m+_*g/a.sprossen-3,d,6),e.r(f,m+_*g/a.sprossen-3,d,6,0)}n.fillStyle="rgba(0,0,0,.35)",n.fillRect(f,m,d,7),n.fillRect(f,m,5,_)}}a.sims!==0&&(n.fillStyle="#cfcac0",n.fillRect(t-12,i+r,s+24,13),e.r(t-12,i+r,s+24,13,0),n.fillStyle="rgba(0,0,0,.3)",n.fillRect(t-10,i+r+13,s+20,7))}function yd(n,e,t,i,s,r){for(let a of[t-s*.5-8,t+s+8]){n.fillStyle="#d8d8d8",n.fillRect(a,i-2,s*.5,r+6),e.akzent(a,i-2,s*.5,r+6);for(let l=0;l<17;l++)n.fillStyle="rgba(0,0,0,.33)",n.fillRect(a+9,i+9+l*(r-14)/17,s*.5-18,4),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(a+9,i+14+l*(r-14)/17,s*.5-18,3);n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=3,n.strokeRect(a,i-2,s*.5,r+6)}}function Md(n,e,t,i,s,r){n.fillStyle="#d9d6cf",n.fillRect(t+8,i+8,s-16,r),e.r(t+8,i+8,s-16,r,0),n.fillStyle="rgba(0,0,0,.18)";for(let a=0;a<r;a+=9)n.fillRect(t+8,i+8+a,s-16,2)}function nu(n,e,t){for(let[i,s,r,a,l]of t){for(let[o,c]of[["rgba(0,0,0,.35)",5],["#fff",0]])n.strokeStyle=c?o:"#dedede",n.lineWidth=l,n.beginPath(),n.moveTo(i+c,s+c),n.lineTo(r+c,a+c),n.stroke();e.akzentL(i,s,r,a,l),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=2;for(let o of[-.25,.1,.3])n.beginPath(),n.moveTo(i+l*o,s+l*o),n.lineTo(r+l*o,a+l*o),n.stroke()}}function bd(n,e,t,i,s={}){let r=s.y||130;n.fillStyle="rgba(0,0,0,.3)",n.fillRect(t-8,r-8,i+18,512-r),n.fillStyle=s.f||"#5b4636",n.fillRect(t,r,i,512-r),e.r(t,r,i,512-r,0),s.akz&&e.akzent(t,r,i,512-r),s.glas?(n.fillStyle="#39444b",n.fillRect(t+i*.2,r+40,i*.6,s.glas),e.glas(t+i*.2,r+40,i*.6,s.glas)):(n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=5,n.strokeRect(t+i*.18,r+30,i*.64,120),n.strokeRect(t+i*.18,r+185,i*.64,150)),n.fillStyle="#c9c9c9",n.fillRect(t+i*.84,r+175,10,50),n.fillStyle="#8c8a86",n.fillRect(t-22,494,i+44,18),e.r(t-22,494,i+44,18,0),s.dach&&(n.fillStyle="#6e6e6e",n.fillRect(t-40,r-40,i+80,16),e.r(t-40,r-40,i+80,16,0),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(t-40,r-24,i+80,22))}Gt("putz",()=>{});Gt("efh",(n,e)=>{ni(n,e,146,150,220,232,{vorhang:1}),Md(n,e,146,150,220,34)});Gt("efhGross",(n,e)=>{ni(n,e,70,120,372,380,{teile:3,sims:0}),Md(n,e,70,120,372,40)});Gt("efhKlein",(n,e)=>ni(n,e,196,170,120,130,{teile:1}));Gt("alt",(n,e)=>{ni(n,e,186,120,140,270,{sprossen:3,vorhang:1}),yd(n,e,186,120,140,270)});Gt("altEG",(n,e)=>{ni(n,e,180,130,152,262,{kaempfer:.32,vorhang:1}),yd(n,e,180,130,152,262)});var iu=[[0,14,512,14,30],[0,498,512,498,30],[12,0,12,512,28],[500,0,500,512,28]];Gt("riegel1",(n,e)=>{nu(n,e,[...iu,[150,14,150,498,24],[362,14,362,498,24],[24,480,140,40,20],[488,480,372,40,20],[150,385,362,385,22],[150,112,362,112,22]]),ni(n,e,168,128,176,242,{sprossen:3,sims:0,vorhang:1})});Gt("riegel2",(n,e)=>{nu(n,e,[...iu,[256,14,256,498,24],[24,480,246,30,20],[266,30,490,480,20],[14,256,498,256,20]])});Gt("riegel3",(n,e)=>{nu(n,e,[...iu,[170,14,170,498,22],[342,14,342,498,22],[14,330,498,330,22]]),ni(n,e,188,90,136,226,{sprossen:3,sims:0}),yd(n,e,188,96,136,210)});Gt("block",(n,e)=>{ni(n,e,96,150,320,230,{teile:3}),Md(n,e,96,150,320,60)});var eg=(n,e,t)=>{if(n.fillStyle="rgba(0,0,0,.42)",n.fillRect(0,60,512,300),e.r(0,60,512,452,0),ni(n,e,40,80,432,400,{teile:3,sims:0}),n.fillStyle="rgba(0,0,0,.4)",n.fillRect(0,60,512,40),t){n.fillStyle="rgba(170,190,195,.55)",n.fillRect(0,300,512,170),e.glas(0,300,512,170),n.fillStyle="#9aa0a2",n.fillRect(0,292,512,10);for(let i of[2,168,338,504])n.fillRect(i,292,7,190)}else n.fillStyle="#e4e1da",n.fillRect(0,300,512,180),e.putz(0,300,512,180),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,300,512,8);n.fillStyle="#bdbab3",n.fillRect(0,478,512,34)};Gt("balkon",(n,e)=>eg(n,e,0));Gt("balkonGlas",(n,e)=>eg(n,e,1));Gt("modern",(n,e)=>{ni(n,e,60,70,210,420,{teile:1,rahmen:"#3b3e40",sims:0}),ni(n,e,320,70,130,420,{teile:1,rahmen:"#3b3e40",sims:0})});Gt("buero",(n,e)=>{n.fillStyle="#7d8488",n.fillRect(0,0,512,512),e.r(0,0,512,512,0);for(let t=0;t<3;t++){let i=n.createLinearGradient(0,90,0,420);i.addColorStop(0,"#2c3940"),i.addColorStop(1,"#4d5d66"),n.fillStyle=i,n.fillRect(8+t*170,95,158,330),e.glas(8+t*170,95,158,330)}n.fillStyle="rgba(255,255,255,.12)",n.fillRect(0,440,512,8),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,88,512,8)});Gt("blech",(n,e)=>{for(let t=0;t<32;t++){let i=n.createLinearGradient(t*16,0,t*16+16,0);i.addColorStop(0,"#fff"),i.addColorStop(.5,"#d6d6d6"),i.addColorStop(1,"#a9a9a9"),n.fillStyle=i,n.fillRect(t*16,0,16,512)}});Gt("blechFenster",(n,e)=>{Br[mt.blech](n,e),ni(n,e,20,60,472,120,{teile:5,rahmen:"#8b8f92",sims:0})});Gt("tor",(n,e)=>{n.fillStyle="rgba(0,0,0,.4)",n.fillRect(48,90,416,422),n.fillStyle="#c9ccce",n.fillRect(58,100,396,412),e.r(58,100,396,412,0),e.akzent(58,100,396,412);for(let t=0;t<10;t++)n.fillStyle="rgba(0,0,0,.22)",n.fillRect(58,100+t*41,396,4),n.fillStyle="rgba(255,255,255,.3)",n.fillRect(58,104+t*41,396,3)});Gt("holz",(n,e)=>{e.r(0,0,512,512,0);let t=Rs(5);for(let i=0;i<20;i++){let s=70+t()*45;n.fillStyle=`rgb(${s*1.25|0},${s|0},${s*.72|0})`,n.fillRect(i*25.6,0,25,512),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(i*25.6,0,2.5,512);for(let r=0;r<14;r++)n.fillStyle=`rgba(0,0,0,${t()*.13})`,n.fillRect(i*25.6+t()*20,t()*512,2,60+t()*200)}});Gt("scheune",(n,e)=>{Br[mt.holz](n,e),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(66,80,380,432),n.fillStyle="#6d4f35",n.fillRect(76,90,175,422),n.fillRect(261,90,175,422),n.strokeStyle="rgba(30,18,8,.6)",n.lineWidth=12;for(let t of[76,261])n.strokeRect(t+8,98,159,400),n.beginPath(),n.moveTo(t+10,490),n.lineTo(t+165,105),n.stroke()});Gt("kirche",(n,e)=>{n.fillStyle="rgba(0,0,0,.3)";let t=(i,s,r,a)=>{n.beginPath(),n.moveTo(i,s+a),n.lineTo(i,s+r/2),n.arc(i+r/2,s+r/2,r/2,Math.PI,0),n.lineTo(i+r,s+a),n.fill()};n.fillStyle="#b99c86",t(176,90,160,340),e.r(176,120,160,310,0),n.fillStyle="#2f3a44",t(196,112,120,300),e.glas(200,140,112,270),n.strokeStyle="#1c2126",n.lineWidth=4;for(let i=1;i<7;i++)n.beginPath(),n.moveTo(196,130+i*40),n.lineTo(316,130+i*40),n.stroke();n.fillRect(253,112,5,300)});Gt("schule",(n,e)=>{ni(n,e,24,90,464,300,{teile:4,kaempfer:.28,rahmen:"#e9e9e6"})});Gt("tuerEFH",(n,e)=>{bd(n,e,176,150,{glas:130,dach:1,akz:1,f:"#bdbdbd"}),ni(n,e,372,170,80,190,{teile:1,sims:0})});Gt("tuerAlt",(n,e)=>bd(n,e,170,170,{akz:1,f:"#c4c4c4"}));Gt("tuerRiegel",(n,e)=>{nu(n,e,[...iu,[130,14,130,498,26],[382,14,382,498,26],[130,110,382,110,26]]),bd(n,e,170,172,{akz:1,f:"#b9b9b9"})});Gt("tuerBlock",(n,e)=>{n.fillStyle="#4c5256",n.fillRect(90,80,332,432),e.r(90,80,332,432,0);for(let t of[102,262])n.fillStyle="#39454c",n.fillRect(t,92,148,408),e.glas(t,92,148,408);n.fillStyle="#d5d5d5",n.fillRect(246,250,8,90),n.fillStyle="#77797a",n.fillRect(50,40,412,24),e.r(50,40,412,24,0),n.fillStyle="#c9c9c9",n.fillRect(434,220,34,80)});Gt("laden",(n,e)=>{n.fillStyle="#3a3d40",n.fillRect(0,96,512,416),e.r(0,0,512,512,0),n.fillStyle="#e8e5de",n.fillRect(0,0,512,96),e.akzent(0,6,512,84);let t=n.createLinearGradient(0,110,0,450);t.addColorStop(0,"#8b8371"),t.addColorStop(.6,"#5e5a50"),t.addColorStop(1,"#3a3833"),n.fillStyle=t,n.fillRect(10,108,492,350);let i=Rs(9);for(let r=0;r<3;r++){n.fillStyle="rgba(20,18,15,.6)",n.fillRect(20,216+r*84,472,5);for(let a=0;a<15;a++){let l=16+i()*34,o=16+i()*14;n.fillStyle=`hsla(${20+i()*40},${12+i()*26}%,${34+i()*26}%,.75)`,n.fillRect(26+a*31,216+r*84-l,o,l)}}for(let r of[46,330])n.fillStyle=`hsl(${r},30%,62%)`,n.fillRect(r,150,118,150),n.fillStyle="rgba(255,255,255,.75)",n.fillRect(r+14,166,90,14),n.fillRect(r+14,188,62,8),n.fillRect(r+14,202,74,8);let s=n.createLinearGradient(0,108,512,458);s.addColorStop(0,"rgba(190,215,230,.34)"),s.addColorStop(.32,"rgba(190,215,230,.05)"),s.addColorStop(.5,"rgba(190,215,230,.24)"),s.addColorStop(.56,"rgba(190,215,230,.02)"),n.fillStyle=s,n.fillRect(10,108,492,350),e.schau(10,108,492,350),n.fillStyle="#54585b",n.fillRect(0,458,512,54)});Gt("ladenTuer",(n,e)=>{Br[mt.laden](n,e),n.fillStyle="#2c2f31",n.fillRect(140,100,232,412);for(let t of[150,260])n.fillStyle="#6f6a5e",n.fillRect(t,112,102,388);e.schau(150,112,212,388),n.fillStyle="#dcdcdc",n.fillRect(246,270,7,100),n.fillRect(260,270,7,100)});function Wb(){let n=Br.length,e=new Uint8Array(Ln*Ln*4*n),t=new Uint8Array(Ln*Ln*4*n),i=()=>{let c=document.createElement("canvas");return c.width=c.height=Mi,c.getContext("2d",{willReadFrequently:!0})},s=i(),r=i(),a=i(),l=i(),o=i();return Br.forEach((c,h)=>{s.globalAlpha=1,s.fillStyle="#fff",s.fillRect(0,0,Mi,Mi),r.fillStyle="#fff",r.fillRect(0,0,Mi,Mi),a.fillStyle="#000",a.fillRect(0,0,Mi,Mi),l.fillStyle="#000",l.fillRect(0,0,Mi,Mi);let u=(v,b,...w)=>{v.fillStyle=b,v.fillRect(...w)};c(s,{r:(v,b,w,M)=>{u(r,"#000",v,b,w,M),u(a,"#000",v,b,w,M),u(l,"#000",v,b,w,M)},putz:(v,b,w,M)=>{u(r,"#fff",v,b,w,M),u(a,"#000",v,b,w,M)},glas:(v,b,w,M)=>{u(r,"#000",v,b,w,M),u(a,"#fff",v,b,w,M)},schau:(v,b,w,M)=>{u(r,"#000",v,b,w,M),u(l,"#000",v,b,w,M),u(a,"#808080",v,b,w,M)},akzent:(v,b,w,M)=>{u(r,"#000",v,b,w,M),u(a,"#000",v,b,w,M),u(l,"#fff",v,b,w,M)},akzentL:(v,b,w,M,y)=>{for(let[x,S]of[[r,"#000"],[l,"#fff"]])x.strokeStyle=S,x.lineWidth=y,x.beginPath(),x.moveTo(v,b),x.lineTo(w,M),x.stroke()}});let d=v=>Ln===Mi?v.getImageData(0,0,Mi,Mi).data:(o.drawImage(v.canvas,0,0,Ln,Ln),o.getImageData(0,0,Ln,Ln).data),m=d(s).slice(),_=d(r).slice(),p=d(a).slice(),g=d(l);for(let v=0;v<Ln;v++)for(let b=0;b<Ln;b++){let w=(v*Ln+b)*4,M=(h*Ln*Ln+(Ln-1-v)*Ln+b)*4;e[M]=m[w],e[M+1]=m[w+1],e[M+2]=m[w+2],e[M+3]=_[w],t[M]=p[w],t[M+1]=g[w],t[M+3]=255}}),[e,t].map((c,h)=>{let u=new Mr(c,Ln,Ln,n);return u.format=jn,h||(u.colorSpace=Kt),u.minFilter=di,u.magFilter=yn,u.generateMipmaps=!0,u.anisotropy=Ce.aniso,u.wrapS=u.wrapT=_i,u.needsUpdate=!0,u})}var tu,j0,Xb=["#efe9dc","#f3efe6","#e6dcc6","#ddd6ca","#f0e2c0","#e8d3b0","#d9cdbd","#e9e6df","#cfd2d0","#e4c9ae","#f2eee9","#d8c7a4","#dfe0dc","#e9d9c9","#cbbfae","#f5f1e4"],qb=["#5b3a26","#3f5a45","#6b2f2a","#37506b","#7a5a3c","#4a4a48","#2f4a3a","#8a8d8c"];function tg(n){tu||(tu=Wb(),j0={fA:{value:tu[0]},fB:{value:tu[1]},pal:{value:Xb.map(t=>new Ee(t))},akz:{value:qb.map(t=>new Ee(t))}});let e=new st({roughness:.9,metalness:0,side:Ot,envMapIntensity:.8});return e.userData.o={value:n},e.onBeforeCompile=t=>{Object.assign(t.uniforms,j0,{ortho:e.userData.o,nacht:Mt.nacht,uz:Mt.zeit}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 aUV; attribute vec4 aI1; attribute vec4 aI2; varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vU=aUV/256.; vI1=aI1; vI2=aI2; vL=position*.01; vNo=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray; uniform sampler2DArray fA,fB; uniform vec3 pal[16]; uniform vec3 akz[8]; uniform sampler2D ortho; uniform float nacht,uz;
      varying vec2 vU; flat varying vec4 vI1; flat varying vec4 vI2; varying vec3 vL; varying vec3 vNo; float glasF=0.; vec3 lichtF=vec3(0.);
      float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`).replace("#include <map_fragment>",`
      { float kind=vI1.x; int st=int(vI1.y+.5); float tint=vI1.z, seed=vI1.w;
      if(kind>.5&&kind<1.5){
        vec2 ou=(vL.xz+102.4)/204.8; vec3 o=texture2D(ortho,ou).rgb; 
        float d=length(vViewPosition); 
        if(st==0&&abs(vNo.y)<.985){ vec2 dn=normalize(vNo.xz+1e-4); float a=dot(vL.xz,vec2(-dn.y,dn.x)), b=dot(vL.xz,dn)/max(.25,vNo.y);
          float rw=b/.34; float cl=a/.24+mod(floor(rw),2.)*.5; vec2 f=vec2(fract(cl),fract(rw)); float fade=1.-smoothstep(18.,70.,d);
          float t=.72+.4*smoothstep(0.,.35,f.y)-.3*smoothstep(.88,1.,f.y)-.22*smoothstep(.38,.5,abs(f.x-.5)); t*=.9+.2*h1(vec2(floor(cl),floor(rw)));
          o*=mix(1.,t,fade*.8); }
        else { float fade=1.-smoothstep(10.,50.,d); o*=1.+fade*.22*(ns(vL.xz*22.)-.5); }
        o=mix(vec3(dot(o,vec3(.33))),o,1.25); diffuseColor.rgb=o*.62;
      } else {
        vec2 cell=floor(vU), f=fract(vU); float fl=vI2.x,bays=vI2.y,door=vI2.z; float r=h1(cell+seed*7.13), rc=h1(vec2(cell.x,seed*3.7));
        bool blank=cell.y<0.||cell.y>=fl||bays<.5||cell.x<0.||cell.x>=bays; int l=${mt.putz}; bool eg=cell.y<.5&&cell.y>-.5;
        vec3 P=pal[int(mod(tint,16.))], A=akz[int(mod(tint*5.+seed,8.))];
        if(st==2){ P=mix(vec3(.93,.9,.82),P,.35); float q=mod(tint*3.+seed,5.); A=q<2.?vec3(.13,.065,.035):q<3.5?vec3(.2,.1,.05):q<4.3?vec3(.24,.06,.04):vec3(.09,.075,.065); }
        if(!blank){
          if(st==0) l= r<.16?${mt.efhKlein}:(eg&&rc>.5?${mt.efhGross}:${mt.efh});
          else if(st==1) l= eg?${mt.altEG}:${mt.alt};
          else if(st==2) l= rc<.42?${mt.riegel1}:(rc<.62?${mt.riegel2}:${mt.riegel3});
          else if(st==3) l= mod(cell.x+seed,3.)<1.?${mt.balkon}:(r<.1?${mt.efhKlein}:${mt.block});
          else if(st==4) l= mod(cell.x+seed,3.)<1.&&cell.y>.5?${mt.balkonGlas}:(rc<.25?${mt.efhGross}:${mt.modern});
          else if(st==5) l=${mt.buero}; else if(st==6) l= cell.y>=fl-1.?${mt.blechFenster}:${mt.blech};
          else if(st==7) l= seed>150.?${mt.holz}:${mt.putz}; else if(st==8) l=${mt.kirche}; else if(st==9) l=${mt.holz}; else if(st==11) l=${mt.schule};
          if(eg&&abs(cell.x-door)<.5) l= st==0?${mt.tuerEFH}:st==1?${mt.tuerAlt}:st==2?${mt.tuerRiegel}:st==6||st==7?${mt.tor}:st==9?${mt.scheune}:st==8?${mt.tuerAlt}:${mt.tuerBlock};
        } else if(st==2&&cell.y>=fl) l=${mt.riegel2}; else if(st==6) l=${mt.blech}; else if(st==9||(st==7&&seed>150.)) l=${mt.holz};
        if(kind>1.5&&eg){ float q=abs(cell.x-door); if(q<.5) l=${mt.ladenTuer}; else if(q<1.5) l=${mt.laden}; if(q<1.5) A=akz[int(mod(seed+tint,8.))]; }
        vec2 dx=dFdx(vU),dy=dFdy(vU); vec4 a=textureGrad(fA,vec3(f,float(l)),dx,dy), b=textureGrad(fB,vec3(f,float(l)),dx,dy);
        float n=ns(vec2(vL.x+vL.z,vL.y)*3.)*.5+ns(vec2(vL.x-vL.z,vL.y)*.7)*.5; float putz=.68+.16*n;
        if(st==8){ P=vec3(.86,.8,.7); } if(st==6) P=mix(vec3(.72,.75,.78),P,.3);
        vec3 c=a.rgb*mix(vec3(1.),P*putz,a.a); c=mix(c,a.rgb*A,b.g);
        float v=vU.y; c*=1.-.16*(1.-smoothstep(0.,.22,v))*a.a; if(cell.y<0.) c=vec3(.46,.45,.43)*putz;
        diffuseColor.rgb=c; float gl=b.r; glasF=gl>.75?1.:0.; float schau=gl>.3&&gl<.75?1.:0.;
        float an=step(.52,h1(cell*1.7+seed*2.3)); vec3 wl=mix(vec3(1.,.72,.42),vec3(1.,.88,.7),r);
        lichtF=nacht*(glasF*an*wl*(.45+.5*r)*(st==5?.5:.8)+schau*a.rgb*vec3(1.5,1.35,1.1)); glasF=max(glasF,schau*.6);
      } }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.07,glasF);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=lichtF;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.specularColor=mix(material.specularColor,vec3(.16),glasF);`)},e.customProgramCacheKey=()=>"haus",e}function ii(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new nt;o.morphTargetsRelative=l;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}o.setIndex(u)}for(let h in r){let u=ng(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let m=ng(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(m)}}}return o}function ng(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new ft(a,t,i),o=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=o/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);l.setComponent(f+u,m,_)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Yb=new Float64Array(1),OT=new Int32Array(Yb.buffer);function ig(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let M=0;M<r;M++)a[3*M+0]=s.getX(M),a[3*M+1]=s.getY(M),a[3*M+2]=s.getZ(M)}let l=Math.cos(e),o=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let M=0;M<c;M++){let y=9*M,x=a[y+0],S=a[y+1],I=a[y+2],T=a[y+3],C=a[y+4],L=a[y+5],P=a[y+6],U=a[y+7],F=a[y+8],H=P-T,k=U-C,$=F-L,G=x-T,q=S-C,ae=I-L,ce=k*ae-$*q,Xe=$*G-H*ae,Z=H*q-k*G,fe=1/(Math.sqrt(ce*ce+Xe*Xe+Z*Z)||1);h[3*M+0]=ce*fe,h[3*M+1]=Xe*fe,h[3*M+2]=Z*fe}let u=new Int32Array(r),f=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let m=d-1,_=new Int32Array(d),p=0;for(let M=0;M<r;M++){let y=3*M,x=Math.trunc(a[y+0]*o),S=Math.trunc(a[y+1]*o),I=Math.trunc(a[y+2]*o),T=(Math.imul(x,73856093)^Math.imul(S,19349663)^Math.imul(I,83492791))&m;for(;;){let C=_[T];if(C===0){let P=3*p;f[P+0]=x,f[P+1]=S,f[P+2]=I,_[T]=p+1,u[M]=p++;break}let L=3*(C-1);if(f[L+0]===x&&f[L+1]===S&&f[L+2]===I){u[M]=C-1;break}T=T+1&m}}let g=new Int32Array(p+1);for(let M=0;M<r;M++)g[u[M]+1]++;for(let M=0;M<p;M++)g[M+1]+=g[M];let v=new Int32Array(r),b=g.slice(0,p);for(let M=0;M<c;M++){let y=3*M;v[b[u[y+0]]++]=M,v[b[u[y+1]]++]=M,v[b[u[y+2]]++]=M}let w=new Float32Array(r*3);for(let M=0;M<c;M++){let y=3*M,x=h[y+0],S=h[y+1],I=h[y+2];for(let T=0;T<3;T++){let C=y+T,L=u[C],P=0,U=0,F=0;for(let k=g[L],$=g[L+1];k<$;k++){let G=3*v[k],q=h[G+0],ae=h[G+1],ce=h[G+2];x*q+S*ae+I*ce>l&&(P+=q,U+=ae,F+=ce)}let H=1/(Math.sqrt(P*P+U*U+F*F)||1);w[3*C+0]=P*H,w[3*C+1]=U*H,w[3*C+2]=F*H}}return i.setAttribute("normal",new ft(w,3,!1)),i}var ye={gruppe:new sn,kacheln:new Map,netz:null,laeden:[],moebel:null,tram:null,grenze:null},Hi=2241,Ha=2001,au=2.5,Is,Sl,ir=5600,ou=5e3,Cd=-2800,Id=-2500,Ps={strasse:1,trottoir:2,garten:3,feld:4,wald:5,wasser:6,haus:7,kies:8,pool:9,platz:10};function ot(n,e){let t=(n-Cd)/au,i=(e-Id)/au;t=we(t,0,Hi-1.001),i=we(i,0,Ha-1.001);let s=t|0,r=i|0,a=t-s,l=i-r,o=r*Hi+s,c=Is[o],h=Is[o+1],u=Is[o+Hi],f=Is[o+Hi+1];return a+l<=1?c+(h-c)*a+(u-c)*l:f+(u-f)*(1-a)+(h-f)*(1-l)}function hu(n,e,t=new N){return t.set(ot(n-1.5,e)-ot(n+1.5,e),2*1.5,ot(n,e-1.5)-ot(n,e+1.5)).normalize()}function as(n,e){let t=n-Cd|0,i=e-Id|0;return t<0||i<0||t>=ir||i>=ou?0:Sl[i*ir+t]}var $n=12,lu=new Map,wl=(n,e)=>n*4096+e;function Zb(n){let e=Math.floor(Math.min(n[0],n[2])/$n),t=Math.floor(Math.max(n[0],n[2])/$n),i=Math.floor(Math.min(n[1],n[3])/$n),s=Math.floor(Math.max(n[1],n[3])/$n);for(let r=e;r<=t;r++)for(let a=i;a<=s;a++){let l=wl(r+512,a+512),o=lu.get(l);o||lu.set(l,o=[]),o.push(n)}}var Ed=new Map;function Tl(n){let e=wl(Math.floor(n.x/$n)+512,Math.floor(n.z/$n)+512),t=Ed.get(e);t||Ed.set(e,t=[]),t.push(n)}function uu(n,e,t){let i=Math.floor(n/$n)+512,s=Math.floor(e/$n)+512;for(let r=-1;r<2;r++)for(let a=-1;a<2;a++){let l=Ed.get(wl(i+r,s+a));if(l)for(let o of l)o.weg||t(o)}}function fu(n,e,t,i,s){let r=0;for(let a=0;a<3;a++){let l=0,o=null,c=Math.floor((n.x-e)/$n),h=Math.floor((n.x+e)/$n),u=Math.floor((n.z-e)/$n),f=Math.floor((n.z+e)/$n);for(let d=c;d<=h;d++)for(let m=u;m<=f;m++){let _=lu.get(wl(d+512,m+512));if(_)for(let p of _){if(p[4]>t+i||p[5]<t+.35)continue;let g=p[2]-p[0],v=p[3]-p[1],b=we(((n.x-p[0])*g+(n.z-p[1])*v)/(g*g+v*v),0,1),w=n.x-p[0]-g*b,M=n.z-p[1]-v*b,y=Math.hypot(w,M);if(y<e&&e-y>l){l=e-y;let x=y||1;o=y>1e-4?[w/x,M/x]:[-v/Math.hypot(g,v),g/Math.hypot(g,v)]}}}if(!o)break;n.x+=o[0]*l,n.z+=o[1]*l,s&&s(o[0],o[1],l),r++}return r}function du(n,e,t,i,s,r,a){let l=a,o=null,c=Math.hypot(i,r)||1e-6,h=$n*.5,u=new Set;for(let f=0;f<l+h;f+=h){let d=n+i*f,m=t+r*f;for(let _=-1;_<2;_++)for(let p=-1;p<2;p++){let g=wl(Math.floor(d/$n)+512+_,Math.floor(m/$n)+512+p);if(u.has(g))continue;u.add(g);let v=lu.get(g);if(v)for(let b of v){let w=b[2]-b[0],M=b[3]-b[1],y=i*M-r*w;if(Math.abs(y)<1e-9)continue;let x=((b[0]-n)*M-(b[1]-t)*w)/y,S=((b[0]-n)*r-(b[1]-t)*i)/y;if(x>.02&&x<l&&S>=0&&S<=1){let I=e+s*x;I>b[4]&&I<b[5]&&(l=x,o=b)}}}if(c<.05)break}for(let f=.5;f<l;f+=Math.max(.6,f*.04))if(e+s*f<ot(n+i*f,t+r*f)){l=f,o="boden";break}return{d:l,wand:o}}var sg,$b=n=>{let e=new st({map:n,roughness:.96,metalness:0,envMapIntensity:.55});return e.userData.d={value:sg},e.onBeforeCompile=t=>{t.uniforms.det=e.userData.d,t.uniforms.nass=Mt.nass,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D det; uniform float nass; varying vec3 vWp;`).replace("#include <map_fragment>",`#include <map_fragment>
      float dd=length(vViewPosition), fd=1.-smoothstep(12.,60.,dd); vec3 dt=texture2D(det,vWp.xz*.55).rgb, d2=texture2D(det,vWp.xz*.071).rgb;
      float gr=smoothstep(.02,.1,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)); diffuseColor.rgb*=mix(1.,.62+.76*mix(dt.r,dt.g,gr),fd*.32)*(.95+.1*d2.b); diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.33))),diffuseColor.rgb,1.12)*.8;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.18+.3*d2.b,nass*(1.-gr)); diffuseColor.rgb*=1.-.35*nass;`)},e.customProgramCacheKey=()=>"boden",e};function Jb(){let e=In(512,512,()=>{}),t=e.getContext("2d"),i=t.createImageData(512,512),s=Rs(3),r=[1,2,4,8,16,32].map(l=>{let o=512/l,c=new Float32Array(o*o);for(let h=0;h<o*o;h++)c[h]=s();return(h,u)=>{h/=l,u/=l;let f=h|0,d=u|0,m=h-f,_=u-d,p=(g,v)=>c[v%o*o+g%o];return(p(f,d)*(1-m)+p(f+1,d)*m)*(1-_)+(p(f,d+1)*(1-m)+p(f+1,d+1)*m)*_}});for(let l=0;l<512;l++)for(let o=0;o<512;o++){let c=r.map(u=>u(o,l)),h=(l*512+o)*4;i.data[h]=255*(.5*c[0]+.25*c[1]+.1*c[2]+.15*c[4]),i.data[h+1]=255*we(.5+1.3*(.35*c[1]+.35*c[2]+.3*c[3]-.5),0,1),i.data[h+2]=255*(.3*c[3]+.3*c[4]+.4*c[5]),i.data[h+3]=255}t.putImageData(i,0,0);let a=new wr(e);return a.wrapS=a.wrapT=Di,a.anisotropy=Ce.aniso,a}var Kb=new st({color:11775652,roughness:.95,side:Ot}),rg=new st({color:4175055,roughness:.06,metalness:.1,transparent:!0,opacity:.72}),ag=new st({color:3820092,roughness:.05,metalness:.2,transparent:!0,opacity:.9});for(let n of[rg,ag])n.onBeforeCompile=e=>{e.uniforms.uz=Mt.zeit,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uz; varying vec3 vWp;`).replace("#include <normal_fragment_maps>","vec2 q=vWp.xz; vec3 wn=vec3(sin(q.x*2.1+uz*1.3)+sin(q.y*3.3-uz*1.7+q.x),0.,cos(q.y*2.4+uz*1.1)+sin(q.x*3.9+uz*2.)); normal=normalize(normal+(viewMatrix*vec4(wn*.022,0.)).xyz);")};var El={typen:[]};function og(n){return In(512,512,(e,t)=>{let i=Rs(n?8:4),s=[...Array(9)].map((r,a)=>{let l=a*.7+i(),o=a?95+i()*75:0;return[256+Math.cos(l*2)*o,256+Math.sin(l*2)*o,58+i()*28]});for(let r=0;r<(n?1500:560);r++){let a=i()*6.283,l=s[r%9],o=Math.sqrt(i()),c=n?o*226:o*l[2],h=(n?256:l[0])+Math.cos(a)*c,u=(n?256:l[1])+Math.sin(a)*c,f=40+i()*34+6;e.save(),e.translate(h,u),e.rotate(i()*6.28),e.fillStyle=n?`hsl(${120+i()*25},${22+i()*14}%,${f*.62}%)`:`hsl(${72+i()*30},${34+i()*20}%,${28+i()*26}%)`,n?e.fillRect(-1.6,-17,3.2,34):(e.beginPath(),e.ellipse(0,0,6+i()*4,11+i()*6,0,0,6.3),e.fill(),e.strokeStyle="rgba(0,0,0,.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-14),e.lineTo(0,14),e.stroke()),e.restore()}})}function Qb(n,e,t){let i=[],s=[],r=[],a=[],l=[],o=new N,c=new N,h=new N,u=new Bt,f=new An;for(let m=0;m<e;m++){let _,p,g,v;if(n==="nadel"){let w=Math.pow(t(),.8);p=.12+w*.86;let M=(1-w)*.95+.05,y=t()*6.283;_=Math.cos(y)*M*(.5+.5*t()),g=Math.sin(y)*M*(.5+.5*t()),v=.34+(1-w)*.34}else{let w=t()*6.283,M=t()*2-1,y=.55+.45*Math.cbrt(t()),x=Math.sqrt(1-M*M);_=Math.cos(w)*x*y*.82,g=Math.sin(w)*x*y*.82,p=.62+M*y*.34;let S=1+Math.sin(w*3+M*4)*.12;_*=S,g*=S,v=.3+t()*.2}f.set(t()*6.28,t()*6.28,t()*6.28),n==="nadel"&&f.set(-1.1+t()*.5,Math.atan2(_,g),t()*.6,"YXZ"),u.setFromEuler(f);let b=i.length/3;for(let[w,M]of[[-1,-1],[1,-1],[1,1],[-1,1]]){o.set(w*v,M*v,0).applyQuaternion(u),i.push(_+o.x,p+o.y*.32,g+o.z),c.set(_+o.x*.5,(p-.55)*2.2+.35+o.y*.3,g+o.z*.5).normalize(),s.push(c.x,c.y,c.z),r.push((w+1)/2,(M+1)/2);let y=we(.22+.75*(p-.3)+.5*(_*_+g*g),.2,1.15)*(.75+t()*.3);a.push(y,y,y)}l.push(b,b+1,b+2,b,b+2,b+3)}let d=new nt;return d.setAttribute("position",new Fe(i,3)),d.setAttribute("normal",new Fe(s,3)),d.setAttribute("uv",new Fe(r,2)),d.setAttribute("color",new Fe(a,3)),d.setIndex(l),d}function jb(n,e){let t=[new xn(.045,.085,n==="nadel"?.9:.62,7,3,!0).translate(0,n==="nadel"?.45:.31,0)];if(n!=="nadel")for(let r=0;r<6;r++){let a=new xn(.012,.034,.42,5,1,!0).translate(0,.21,0);a.rotateZ(.65+e()*.35),a.scale(1.6,1,1.6),a.rotateY(r*1.05+e()),a.translate(0,.3+e()*.2,0),t.push(a)}let i=ii(t),s=i.attributes.position.count;return i.setAttribute("color",new Fe(new Float32Array(s*3).fill(1),3)),i}var eS="float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; transformed.xz+=vec2(sin(uz*1.1+ph+position.y*2.),cos(uz*.9+ph))*.018*uw*smoothstep(.2,1.,position.y); transformed.x+=sin(uz*4.+position.x*9.+ph)*.006*uw*smoothstep(.2,1.,position.y);";function su(n,e="",t){return n.onBeforeCompile=i=>{i.uniforms.uz=Mt.zeit,i.uniforms.uw=Mt.wind,i.uniforms.fok=Mt.fokus,i.uniforms.nb=Mt.nahbaum,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uz,uw,nb; uniform vec3 fok;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+eS+e),i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",`#ifdef DOUBLE_SIDED
 normal*=faceDirection; geometryNormalFix=1.;
#endif
#include <lights_fragment_begin>`).replace("geometryNormalFix=1.;","").replace("#include <alphatest_fragment>",t==="fern"?"#include <alphatest_fragment>":`float nahd=length(vViewPosition); if(nahd<1.2||(nahd<3.2&&fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5)>(nahd-1.2)*.5)) discard;
#include <alphatest_fragment>`)},n.customProgramCacheKey=()=>t,n}function tS(n,e,t,i,s,r){let a=new es,l=new fi(-1.35,1.35,1.02,-.02,.1,10);l.position.set(0,0,5),a.add(new jo(16777215,3.1));let o=new Qe(t,new Pa({map:s,alphaTest:.4,side:Ot,vertexColors:!0})),c=new Qe(i,new Pa({color:r}));a.add(o,c);let h=new Zt(512,512,{generateMipmaps:!0,minFilter:di,colorSpace:Kt}),u=n.toneMapping;return n.toneMapping=yi,n.setClearColor(e==="nadel"?2898470:5596719,0),n.setRenderTarget(h),n.clear(),n.render(a,l),n.setRenderTarget(null),n.toneMapping=u,h.texture.anisotropy=4,h.texture}function nS(n){for(let e of["laub","nadel"]){let t=Rs(e==="laub"?11:22),i=Pn(og(e==="nadel")),s=Qb(e,e==="nadel"?190:260,t),r=jb(e,t),a=e==="nadel"?5915444:7036494,l=su(new st({map:i,alphaTest:.42,side:Ot,vertexColors:!0,roughness:.85,envMapIntensity:.32}),"","krone"),o=su(new st({color:a,roughness:1}),"","stamm"),c=Ce.nahbaum?900:0,h=new on(s,l,Math.max(c,1)),u=new on(r,o,Math.max(c,1));h.count=u.count=0,h.castShadow=u.castShadow=h.receiveShadow=!0,h.frustumCulled=u.frustumCulled=!1,h.instanceColor=new hi(new Float32Array(Math.max(c,1)*3),3),ye.gruppe.add(h,u);let f=tS(n,e,s,r,i,a),d=new nt,m=[],_=[],p=[],g=[];for(let b=0;b<2;b++){let w=b?0:1,M=b?1:0,y=b*4;for(let[x,S]of[[-1,0],[1,0],[1,1],[-1,1]])m.push(x*1.35*w,S*1.04-.02,x*1.35*M),_.push((x+1)/2,S),p.push(x*w*.7,.25+S*.8,x*M*.7+0);g.push(y,y+1,y+2,y,y+2,y+3)}d.setAttribute("position",new Fe(m,3)),d.setAttribute("uv",new Fe(_,2)),d.setAttribute("normal",new Fe(p,3)),d.setIndex(g);let v=su(new st({map:f,alphaTest:.35,side:Ot,roughness:.9,envMapIntensity:.32}),"vec3 ip=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(distance(ip.xz,fok.xz)<nb) transformed*=0.;","fern");El.typen.push({krone:h,stamm:u,imp:d,impMat:v,N:c})}}var wd,lg;function iS(){let n=Pn(og(!1)),e=[];for(let t=0;t<4;t++){let i=new Rn(1.9,1.25).translate(0,.5,0);i.rotateX(t===3?-1.2:(t-1)*.12),i.rotateY(t*1.05);let s=i.attributes.normal;for(let r=0;r<s.count;r++){let a=i.attributes.position,l=new N(a.getX(r),a.getY(r)+.3,a.getZ(r)).normalize();s.setXYZ(r,l.x,l.y,l.z)}e.push(i)}wd=ii(e),lg=su(new st({map:n,alphaTest:.45,side:Ot,roughness:.9,envMapIntensity:.3}),"","busch")}function sS(n){if(!Ce.gras)return;let e=new vs(Is,Hi,Ha,Ts,Cn);e.needsUpdate=!0;let t=new vs(Sl,ir,ou,Ts,Vn);t.unpackAlignment=1,t.needsUpdate=!0;let i=Ce.name==="mittel"?22:34,s=new nt,r=[],a=[],l=[];for(let d=0;d<3;d++){let m=d*2.1,_=Math.cos(m),p=Math.sin(m),g=Math.cos(m*2+1)*.07,v=Math.sin(m*2+1)*.07,b=r.length/3;r.push(g-_*.02,0,v-p*.02,g+_*.02,0,v+p*.02,g+p*.03,1,v-_*.03);for(let w=0;w<3;w++)a.push(0,1,0);l.push(b,b+1,b+2)}let o=new el;o.setAttribute("position",new Fe(r,3)),o.setAttribute("normal",new Fe(a,3)),o.setIndex(l);let c=Ce.gras,h=new Float32Array(c*3);for(let d=0;d<c;d++)h[d*3]=Math.random()*2*i,h[d*3+1]=Math.random()*2*i,h[d*3+2]=Math.random();o.setAttribute("off",new hi(h,3)),o.instanceCount=c;let u=new st({side:Ot,roughness:.9,envMapIntensity:.4});u.onBeforeCompile=d=>{Object.assign(d.uniforms,{hx:{value:e},mx:{value:t},uz:Mt.zeit,fok:Mt.fokus,fern:{value:n}}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 off; uniform sampler2D hx,mx,fern; uniform vec3 fok; uniform float uz; varying vec3 vGc;
      float hh(ivec2 i){return texelFetch(hx,clamp(i,ivec2(0),ivec2(${Hi-1},${Ha-1})),0).r;}`).replace("#include <begin_vertex>",`vec2 b=mod(off.xy-fok.xz,${(2*i).toFixed(1)})-${i.toFixed(1)}+fok.xz; vec2 u=(b-vec2(${Cd}.,${Id}.)); float ms=texelFetch(mx,ivec2(u),0).r*255.; vec2 q=u/2.5; ivec2 i=ivec2(q); vec2 f=fract(q); float h=f.x+f.y<=1.?hh(i)+(hh(i+ivec2(1,0))-hh(i))*f.x+(hh(i+ivec2(0,1))-hh(i))*f.y:hh(i+1)+(hh(i+ivec2(0,1))-hh(i+1))*(1.-f.x)+(hh(i+ivec2(1,0))-hh(i+1))*(1.-f.y);
      float ok=(abs(ms-3.)<.5||abs(ms-4.)<.5||abs(ms-5.)<.5)?1.:0.; vec3 tc=texture2D(fern,vec2((b.x+7200.)/14400.,(b.y+7300.)/14400.)).rgb; float gr=smoothstep(-.02,.03,tc.g-max(tc.r,tc.b)); if(gr<off.z*.8) ok=0.; float d=length(b-fok.xz); float H2=ok*(abs(ms-4.)<.5?.3:.13)*(.6+.8*off.z)*(1.-smoothstep(${(i*.55).toFixed(1)},${i.toFixed(1)},d));
      float an=off.z*43.; mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); vec3 transformed=vec3(ro*position.xz*(.9+off.z)*(ok>0.?1.:0.),0.).xzy; transformed.y=position.y*H2; transformed.xz+=position.y*(vec2(sin(an),cos(an))*.05+vec2(sin(uz*1.7+b.x*.6),cos(uz*1.3+b.y*.7))*.035); transformed+=vec3(b.x,h,b.y); vGc=mix(tc*1.15,vec3(.16,.24,.05),.45)*(.42+.6*position.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc;`).replace("#include <map_fragment>","diffuseColor.rgb=vGc;")};let f=new Qe(o,u);f.frustumCulled=!1,f.receiveShadow=!0,ye.gruppe.add(f),ye.gras=f}var rS=new tl().setOptions({premultiplyAlpha:"none"});function Td(n,e){rS.load(n,t=>{let i=new Tn(t);i.flipY=!1,i.colorSpace=Kt,i.anisotropy=Ce.aniso,i.needsUpdate=!0,e(i)},void 0,()=>{})}var Sd={};function aS(n){if(Sd[n])return Sd[n];let e=[],t=n+1;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let l=r*t+a;e.push(l,l+t,l+1,l+t,l+t+1,l+1)}let i=t*t,s=[];for(let r=0;r<=n;r++)s.push(r);for(let r=1;r<=n;r++)s.push(r*t+n);for(let r=n-1;r>=0;r--)s.push(n*t+r);for(let r=n-1;r>0;r--)s.push(r*t);return s.forEach((r,a)=>{let l=s[(a+1)%s.length],o=i+a,c=i+(a+1)%s.length;e.push(r,l,o,l,c,o)}),Sd[n]={I:new ft(new Uint16Array(e),1),rand:s}}function oS(n,e,t){let i=80/t,{I:s,rand:r}=aS(t),a=t+1,l=a*a+r.length,o=new Float32Array(l*3),c=new Float32Array(l*3),h=new Float32Array(l*2),u=n*80,f=e*80,d=1e9,m=-1e9,_=(g,v)=>Is[we(v,0,Ha-1)*Hi+we(g,0,Hi-1)];for(let g=0;g<=t;g++)for(let v=0;v<=t;v++){let b=g*a+v,w=u+v*i,M=f+g*i,y=_(w,M);o[b*3]=v*i*au-100,o[b*3+1]=y,o[b*3+2]=g*i*au-100;let x=_(w-1,M)-_(w+1,M),S=_(w,M-1)-_(w,M+1),I=Math.hypot(x,5,S);c[b*3]=x/I,c[b*3+1]=5/I,c[b*3+2]=S/I,h[b*2]=(o[b*3]+102.4)/204.8,h[b*2+1]=(o[b*3+2]+102.4)/204.8,d=Math.min(d,y),m=Math.max(m,y)}r.forEach((g,v)=>{let b=a*a+v;for(let w=0;w<3;w++)o[b*3+w]=o[g*3+w]-(w===1?5:0),c[b*3+w]=c[g*3+w];h[b*2]=h[g*2],h[b*2+1]=h[g*2+1]});let p=new nt;return p.setAttribute("position",new ft(o,3)),p.setAttribute("normal",new ft(c,3)),p.setAttribute("uv",new ft(h,2)),p.setIndex(s),p.boundingSphere=new Un(new N(0,(d+m)/2,0),Math.hypot(142,(m-d)/2+5)),p}var _n=new Ve,Zn=new Bt,Ga=new An,Or=new N,kr=new N,Cs=new Ee;function Ad(n,e,t,i){Cs.setRGB(n/255,e/255,t/255,Kt);let s=(Cs.r+Cs.g+Cs.b)/3||.05,r=we(.6+s*2.6,.6,1.05)*(i?.85:1);return Cs.setRGB(r*(.8+.3*Cs.r/s),r*(.7+.3*Cs.g/s),r*(.66+.3*Math.min(1,Cs.b/s)*.8))}var Rd=class{constructor(e,t){this.cx=e,this.cz=t,this.x=e*200-2700,this.z=t*200-2400,this.g=new sn,this.g.position.set(this.x,0,this.z),this.lod=0,this.da=!1,ye.gruppe.add(this.g);let i=ye.leer;this.bm=$b(i),this.hm=tg(i),this.setLod(4),Td(`data/g/${e}_${t}s.webp`,s=>{this.klein=s,this.grossT||this.setTex(s)}),ti(`data/c/${e}_${t}.bin`).then(s=>this.fuelle(s)).catch(s=>console.error("Kachel",e,t,s))}setTex(e){this.bm.map=e,this.hm.userData.o.value=e}setLod(e){if(this.lod===e)return;this.lod=e;let t=oS(this.cx,this.cz,80/e);this.t?(this.t.geometry.dispose(),this.t.geometry=t):(this.t=new Qe(t,this.bm),this.t.receiveShadow=!0,this.g.add(this.t)),this.t.castShadow=!1}gross(e){if(e&&!this.grossT&&!this.laedt)this.laedt=!0,Td(`data/g/${this.cx}_${this.cz}.webp`,t=>{this.laedt=!1,this.grossT=t,this.setTex(t)});else if(!e&&this.grossT){let t=this.grossT;this.grossT=null,this.setTex(this.klein||ye.leer),t.dispose(),t.image?.close?.()}}fuelle(e){let t=new Uint32Array(e,0,8),[i,s,r,a,l,o]=t,c=32,h=(T,C)=>{let L=new T(e.slice(c,c+C*T.BYTES_PER_ELEMENT));return c+=C*T.BYTES_PER_ELEMENT,L},u=(T,C,L)=>new ft(T,C,L),f=(T,C)=>new Un(new N(0,T,0),C),d=ot(this.x,this.z)-240,m=h(Int16Array,i*4),_=h(Int8Array,i*4),p=h(Int16Array,i*2),g=h(Uint8Array,i*4),v=h(Uint8Array,i*4);if(i){let T=new nt;T.setAttribute("position",u(m,4)),T.setAttribute("normal",u(_,4,!0)),T.setAttribute("aUV",u(p,2)),T.setAttribute("aI1",u(g,4)),T.setAttribute("aI2",u(v,4)),T.boundingSphere=f(d*100,19e3);let C=this.haus=new Qe(T,this.hm);C.scale.setScalar(.01),C.position.y=240,C.castShadow=C.receiveShadow=!0,this.g.add(C)}let b=h(Float32Array,s*6);for(let T=0;T<s;T++)Zb(b.subarray(T*6,T*6+6));let w=h(Int16Array,r*4),M=h(Int8Array,r*4);if(r){let T=new nt;T.setAttribute("position",u(w,4)),T.setAttribute("normal",u(M,4,!0)),T.boundingSphere=f(d*100,19e3);let C=this.mauer=new Qe(T,Kb);C.scale.setScalar(.01),C.position.y=240,C.castShadow=C.receiveShadow=!0,this.g.add(C)}let y=h(Float32Array,a*4);for(let T of[0,1]){let C=[];for(let L=0;L<a;L++)y[L*4+3]===T&&C.push(y[L*4],y[L*4+1],y[L*4+2]);if(C.length){let L=new nt;L.setAttribute("position",new Fe(C,3));let P=new Float32Array(C.length);for(let F=1;F<P.length;F+=3)P[F]=1;L.setAttribute("normal",u(P,3));let U=new Qe(L,T?rg:ag);U.material.side=Ot,this.g.add(U)}}let x=h(Int16Array,l*8);this.baeume=[];let S=[[],[]];for(let T=0;T<l;T++){let C=x.subarray(T*8,T*8+8),L={x:C[0]/100,y:C[1]/100+240,z:C[2]/100,h:C[3]/100,r:Math.max(C[4]/100,C[3]/100*(C[5]?.17:.25)),n:C[5],c:[C[6]&255,C[6]>>8&255,C[7]],w:T*137.5%6.28};S[L.n].push(L),this.baeume.push(L),Tl({x:this.x+L.x,z:this.z+L.z,r:we(L.h*.018,.12,.45),fest:!0})}S.forEach((T,C)=>{if(!T.length)return;let L=El.typen[C],P=new on(L.imp,L.impMat,T.length);T.forEach((U,F)=>{this.matrix(U),P.setMatrixAt(F,_n),P.setColorAt(F,Ad(...U.c,U.n))}),P.boundingSphere=f(d+250,175),P.receiveShadow=!1,P.castShadow=Ce.name!=="tief",this.g.add(P),(this.wald||=[]).push(P)});let I=h(Int16Array,o*6);if(o&&Ce.busch){let T=Ce.name==="tief"?o>>1:o,C=new on(wd,lg,T);for(let L=0;L<T;L++){let P=I.subarray(L*6*(o/T|0),L*6*(o/T|0)+6),U=we(P[3]/100,.6,3),F=.85+L*7%10*.05;Zn.setFromEuler(Ga.set(0,L*2.4,0)),_n.compose(Or.set(P[0]/100,P[1]/100+240-.1,P[2]/100),Zn,kr.set(F,U*.95,F)),C.setMatrixAt(L,_n),C.setColorAt(L,Ad(P[4]&255,P[4]>>8&255,P[5],0))}C.boundingSphere=f(d+245,170),C.castShadow=Ce.name==="hoch"||Ce.name==="ultra",C.receiveShadow=!0,this.g.add(C),this.busch=C}this.da=!0}matrix(e,t){return Zn.setFromEuler(Ga.set(0,e.w,0)),_n.compose(Or.set(e.x+(t?this.x:0),e.y-.15,e.z+(t?this.z:0)),Zn,kr.set(e.r,e.h,e.r)),_n}sicht(e){let t=this.haus;if(t&&(t.visible=e<Ce.haus),this.mauer&&(this.mauer.visible=e<330),this.busch&&(this.busch.visible=e<Ce.busch+100),this.wald)for(let i of this.wald)i.castShadow=e<260&&Ce.name!=="tief"}weg(){ye.gruppe.remove(this.g),this.g.traverse(e=>{e.geometry&&e.geometry!==wd&&!El.typen.some(t=>t.imp===e.geometry)&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()}),this.gross(!1),this.klein?.dispose(),this.bm.dispose(),this.hm.dispose()}},Pd,cu=new N(1e9,0,0);async function cg(n,e){let[t,i,s,r,a,l,o]=await Promise.all([ti("data/hoehe.bin"),ti("data/kacheln.json","json"),ti("data/netz.json","json"),ti("data/laeden.json","json"),ti("data/moebel.json","json"),ti("data/tram.json","json"),ti("data/adressen.json","json")]);Object.assign(ye,{netz:s,laeden:r,moebel:a,tram:l,adr:o}),ye.grenze=a.grenze,e(.3,"Gel\xE4nde wird aufgebaut");let c=new Uint8Array(t),h=Hi*Ha;Is=new Float32Array(h),ye.H=Is;for(let _=0,p=0;_<Ha;_++){let g=0;for(let v=0;v<Hi;v++){let b=_*Hi+v,w=c[b]|c[b+h]<<8,M=w>>1^-(w&1);v?g=g+M&65535:(p=p+M&65535,g=p),Is[b]=g/100+240}}let u=await createImageBitmap(await(await fetch("data/maske.png")).blob(),{colorSpaceConversion:"none"}),f=document.createElement("canvas");f.width=ir,f.height=500;let d=f.getContext("2d",{willReadFrequently:!0});Sl=new Uint8Array(ir*ou);for(let _=0;_<ou;_+=500){d.drawImage(u,0,-_);let p=d.getImageData(0,0,ir,500).data;for(let g=0;g<ir*500;g++)Sl[_*ir+g]=Math.round(p[g*4]/16)}u.close(),ye.M=Sl,e(.5,"B\xE4ume wachsen"),sg=Jb(),ye.leer=Pn(In(4,4,(_,p)=>{_.fillStyle="#6d7a55",_.fillRect(0,0,p,p)})),nS(n),iS();let m=await new Promise(_=>Td("data/fern.webp",_));ye.fern=m,sS(m),await lS(m,i),Pd=i,ye.set=new Set(i.map(_=>_.join())),e(.65,"Allschwil wird geladen"),fS()}async function lS(n,e){let t=new Float32Array(await ti("data/fern.bin")),i=145,s=(v,b)=>t[we(b,0,144)*i+we(v,0,144)],r=new Set(e.map(v=>v.join())),a=[],l=[],o=[],c=new Map,h=(v,b)=>{let w=b*1e3+v;if(c.has(w))return c.get(w);let M=a.length/3,y=-7200+v*100,x=-7300+b*100;return a.push(y,y>=-2800&&y<=2800&&x>=-2500&&x<=2500?ot(y,x)-.6:s(v,b),x),l.push(v/144,b/144),c.set(w,M),M};for(let v=0;v<144;v++)for(let b=0;b<144;b++){let w=Math.floor((-7200+b*100+50+2800)/200),M=Math.floor((-7300+v*100+50+2500)/200);if(r.has(w+","+M))continue;let y=h(b,v),x=h(b+1,v),S=h(b,v+1),I=h(b+1,v+1);o.push(y,S,x,S,I,x)}let u=new nt;u.setAttribute("position",new Fe(a,3)),u.setAttribute("uv",new Fe(l,2)),u.setIndex(o),u.computeVertexNormals();let f=new Qe(u,new st({map:n,roughness:1,envMapIntensity:.5}));f.receiveShadow=!1,ye.gruppe.add(f);let d=new Float32Array(await ti("data/kulisse.bin")),m=d.length/7,_=new Ut(1,1,1).translate(0,.5,0);_.deleteAttribute("uv");let p=new Float32Array(72).fill(1);for(let v=8;v<12;v++)p[v*3]=.52,p[v*3+1]=.36,p[v*3+2]=.3;_.setAttribute("color",new ft(p,3));let g=new on(_,new st({vertexColors:!0,roughness:.9}),m);for(let v=0;v<m;v++){let b=d.subarray(v*7,v*7+7);Zn.setFromEuler(Ga.set(0,b[4],0)),_n.compose(Or.set(b[0],b[5]-1,b[1]),Zn,kr.set(b[2],Math.max(3,b[6]-b[5]+1),b[3])),g.setMatrixAt(v,_n);let w=.5+v*37%100/260;g.setColorAt(v,Cs.setRGB(w,w*.96,w*.88))}g.frustumCulled=!1,ye.gruppe.add(g),ye.kulisse=g}function Al(n,e,t){Mt.fokus.value.set(n,0,e);let i=[];for(let[a,l]of Pd){let o=a*200-2700,c=l*200-2400,h=Math.hypot(Math.max(0,Math.abs(n-o)-100),Math.max(0,Math.abs(e-c)-100)),u=a+","+l,f=ye.kacheln.get(u);if(h<Ce.sicht)f||i.push([h,a,l,u]);else if(f&&h>Ce.sicht+260){if(!f.da)continue;f.g.visible=!1}f&&(h<Ce.sicht&&(f.g.visible=!0),f.d=h,f.setLod(h<160?1:h<420?2:4),f.da&&f.sicht(h),f.gross(Ce.gross&&h<Ce.gross&&!f.fast))}i.sort((a,l)=>a[0]-l[0]);let s=0,r=[...ye.kacheln.values()].filter(a=>!a.da).length;for(let[a,l,o,c]of i){if(s++>=(t?40:Math.max(0,6-r)))break;let h=new Rd(l,o);ye.kacheln.set(c,h),h.d=a}return Ce.nahbaum&&Math.hypot(n-cu.x,e-cu.z)>6&&cS(n,e),{offen:r+i.length}}function hg(n,e,t){for(let[i,s]of Pd){let r=i*200-2700,a=s*200-2400;if(Math.hypot(Math.max(0,Math.abs(n-r)-100),Math.max(0,Math.abs(e-a)-100))<t&&!ye.kacheln.get(i+","+s)?.da)return!1}return!0}function cS(n,e){cu.set(n,0,e);let t=Ce.nahbaum+7,i=[0,0],s=!1;for(let r of ye.kacheln.values())if(!(r.d>t)){if(!r.baeume){s=!0;continue}for(let a of r.baeume){let l=r.x+a.x-n,o=r.z+a.z-e;if(l*l+o*o>t*t)continue;let c=El.typen[a.n];i[a.n]>=c.N||(r.matrix(a,!0),c.krone.setMatrixAt(i[a.n],_n),c.stamm.setMatrixAt(i[a.n],_n),c.krone.setColorAt(i[a.n],Ad(...a.c,a.n)),i[a.n]++)}}El.typen.forEach((r,a)=>{r.krone.count=r.stamm.count=i[a],r.krone.instanceMatrix.needsUpdate=r.stamm.instanceMatrix.needsUpdate=r.krone.instanceColor.needsUpdate=!0}),s&&(cu.x=1e9)}var Ct=(n,e,t,i=0,s=0,r=0)=>new Ut(n,e,t).translate(i,s,r),ki=(n,e,t=0,i=0,s=0,r=n,a=10)=>new xn(r,n,e,a).translate(t,i,s),hS=(n,e)=>{let t=new Ee(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new ft(s,3)),n.index?n.toNonIndexed():n},pi=n=>ii(n.map(([e,t])=>hS(e,t))),uS={};function fS(){let n=ye.moebel,e=new st({vertexColors:!0,roughness:.65,metalness:.25}),t={laterne:pi([[ki(.07,6.4,0,3.2,0,.045),"#7c8184"],[Ct(.09,.06,1.3,0,6.35,.6),"#7c8184"],[Ct(.22,.1,.62,0,6.33,1.25),"#4a4d50"]]),bank:pi([[Ct(1.7,.05,.42,0,.45,0),"#8a5f3a"],[Ct(1.7,.34,.05,0,.72,-.2),"#8a5f3a"],[Ct(.06,.45,.4,-.65,.22,0),"#444"],[Ct(.06,.45,.4,.65,.22,0),"#444"]]),abfall:pi([[ki(.21,.85,0,.45,0),"#3d5146"],[ki(.23,.05,0,.9,0),"#222"]]),poller:pi([[ki(.08,.9,0,.45,0),"#b33"],[ki(.082,.15,0,.7,0),"#eee"]]),post:pi([[Ct(.5,.75,.4,0,1.1,0),"#f5c400"],[ki(.05,.8,0,.4,0),"#555"]]),brunnen:pi([[Ct(2.4,.62,1.1,0,.31,0),"#a39d92"],[Ct(2.1,.02,.82,0,.6,0),"#4c7f8c"],[ki(.16,1.7,-.95,.85,0,.12),"#948e83"],[Ct(.5,.05,.05,-.65,1.25,0),"#444"]]),tisch:pi([[Ct(1.7,.06,.75,0,.74,0),"#8a5f3a"],[Ct(1.7,.05,.28,0,.45,.68),"#8a5f3a"],[Ct(1.7,.05,.28,0,.45,-.68),"#8a5f3a"],[Ct(.08,.72,1.2,.55,.36,0),"#6b4a2d"],[Ct(.08,.72,1.2,-.55,.36,0),"#6b4a2d"]]),recycling:pi([[Ct(1.4,1.6,1.2,0,.8,0),"#3b6b4c"],[Ct(1.4,1.6,1.2,1.6,.8,0),"#4b5e73"],[Ct(.5,.3,.02,0,1.2,.61),"#111"],[Ct(.5,.3,.02,1.6,1.2,.61),"#111"]]),spiel:pi([[Ct(.12,2.4,.12,-1.6,1.2,0),"#c33"],[Ct(.12,2.4,.12,1.6,1.2,0),"#c33"],[Ct(3.4,.12,.12,0,2.4,0),"#c33"],[Ct(.45,.05,.2,-.6,.5,0),"#222"],[Ct(.45,.05,.2,.6,.5,0),"#222"],[Ct(1.2,.1,1.2,4,1.4,0),"#e2b23c"],[Ct(.6,.06,2.4,4,.75,1.7).rotateX(0),"#3b7bbf"]]),laden:pi([[Ct(.5,1.7,.35,0,.85,0),"#e9ecec"],[Ct(.36,.3,.02,0,1.35,.18),"#1a6"],[Ct(.08,.5,.1,.28,.9,0),"#111"]]),ampel:pi([[ki(.06,3.4,0,1.7,0),"#555"],[Ct(.28,.85,.24,0,3,.1),"#161616"],[Ct(.16,.16,.02,0,2.75,.23),"#28d06a"],[Ct(.16,.16,.02,0,3.25,.23),"#511"]]),bus:pi([[ki(.04,2.7,0,1.35,0),"#888"],[Ct(.6,.5,.05,0,2.5,0),"#18824a"],[Ct(.45,.6,.04,0,1.45,0),"#f3f3f0"]]),uhr:pi([[ki(.07,3.2,0,1.6,0),"#444"],[ki(.4,.16,0,3.4,0).translate(0,-3.4,0).rotateX(1.57).translate(0,3.4,0),"#eee"]])};for(let[h,u]of Object.entries(t)){let f=n[h]||[];if(!f.length)continue;let d=new on(u,e,f.length);f.forEach((m,_)=>{Zn.setFromEuler(Ga.set(0,m[2],0));let p=ot(m[0],m[1]);_n.compose(Or.set(m[0],p,m[1]),Zn,kr.set(1,1,1)),d.setMatrixAt(_,_n),h!=="spiel"&&Tl({x:m[0],z:m[1],r:h==="laterne"||h==="poller"||h==="bus"||h==="ampel"?.13:h==="brunnen"||h==="recycling"?1:.4,art:h,i:_,m:d,a:m,fest:h==="brunnen"||h==="recycling"})}),d.castShadow=Ce.name!=="tief",d.receiveShadow=!0,d.frustumCulled=!1,ye.gruppe.add(d),uS[h]=d}let i=n.laterne,s=new Rn(17,17).rotateX(-Math.PI/2),r=Pn(In(128,128,h=>{let u=h.createRadialGradient(64,64,2,64,64,64);u.addColorStop(0,"rgba(255,214,150,.9)"),u.addColorStop(.35,"rgba(255,196,120,.38)"),u.addColorStop(1,"rgba(255,180,90,0)"),h.fillStyle=u,h.fillRect(0,0,128,128)})),a=new on(s,new ci({map:r,transparent:!0,depthWrite:!1,blending:Dr,opacity:0,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),i.length),l=new on(new Ut(.18,.03,.5),new ci({color:2236962}),i.length),o=new N,c=new N(0,1,0);i.forEach((h,u)=>{let f=h[0]+Math.sin(h[2])*1.25,d=h[1]+Math.cos(h[2])*1.25;hu(f,d,o),Zn.setFromUnitVectors(c,o),_n.compose(Or.set(f,ot(f,d)+.07,d),Zn,kr.set(1,1,1)),a.setMatrixAt(u,_n),Zn.setFromEuler(Ga.set(0,h[2],0)),_n.compose(Or.set(f,ot(h[0],h[1])+6.27,d),Zn,kr.set(1,1,1)),l.setMatrixAt(u,_n)}),a.frustumCulled=l.frustumCulled=!1,a.renderOrder=2,ye.gruppe.add(a,l),ye.licht=a,ye.kopf=l}var ru=[];function ug(n,e,t){n.weg=!0,n.m&&ru.push({p:n,t:0,ax:new N(t,0,-e).normalize()}),n.art==="laterne"&&(_n.makeScale(0,0,0),ye.licht.setMatrixAt(n.i,_n),ye.kopf.setMatrixAt(n.i,_n),ye.licht.instanceMatrix.needsUpdate=ye.kopf.instanceMatrix.needsUpdate=!0)}function fg(n){for(let e=ru.length-1;e>=0;e--){let t=ru[e],i=t.p.a;t.t=Math.min(1,t.t+n*1.6),Zn.setFromAxisAngle(t.ax,t.t*t.t*1.5),Zn.multiply(new Bt().setFromEuler(Ga.set(0,i[2],0))),_n.compose(Or.set(i[0],ot(i[0],i[1])+.04,i[1]),Zn,kr.set(1,1,1)),t.p.m.setMatrixAt(t.p.i,_n),t.p.m.instanceMatrix.needsUpdate=!0,t.t>=1&&ru.splice(e,1)}ye.licht&&(ye.licht.material.opacity=Mt.nacht.value*.55,ye.licht.visible=Mt.nacht.value>.02,ye.kopf.material.color.setRGB(.15+Mt.nacht.value*4,.15+Mt.nacht.value*3.2,.15+Mt.nacht.value*2.1))}function dg(n,e){let t=ye.grenze,i=0;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&n<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(i=!i);return!!i}var dS={lack:["#ffffff",1,.28,.35,0],glas:["#0b0e11",0,.04,.1,0],schwarz:["#101113",0,.55,.1,0],grau:["#3a3d40",0,.5,.3,0],chrom:["#c9ccd0",0,.18,1,0],schein:["#e8eef2",0,.1,.2,1],rueck:["#8d0f12",0,.15,.1,2],dunkel:["#050505",0,.9,0,0],schild:["#f4f4f2",0,.5,0,5],weiss:["#f2f4f5",0,.3,.1,0],orange:["#f26a1b",0,.35,.1,0],blauL:["#1c4fff",0,.1,.1,3],blauR:["#1c4fff",0,.1,.1,4],gelb:["#f7c600",0,.35,.1,0],gruen:["#0f8a4a",0,.3,.15,0],anzeige:["#ffb02e",0,.4,0,6],polster:["#27434f",0,.9,0,0],boden:["#5b5e60",0,.8,0,0],innen:["#d9dbd8",0,.6,0,0],stange:["#e0b400",0,.3,.5,0],klar:["#9fb4b8",0,.05,0,0]};function bi(n,e){n=n.index?n.toNonIndexed():n;let[t,i,s,r,a]=dS[e],l=n.attributes.position.count,o=new Ee(t),c=new Float32Array(l*3),h=new Float32Array(l*4);for(let u=0;u<l;u++)c.set([o.r,o.g,o.b],u*3),h.set([i,s,r,a],u*4);return n.setAttribute("color",new ft(c,3)),n.setAttribute("aMat",new ft(h,4)),n.deleteAttribute("uv"),n.attributes.normal||n.computeVertexNormals(),n}var Te=(n,e,t,i,s,r,a,l=0,o=0)=>{let c=new Ut(n,e,t);return o&&c.rotateX(o),l&&c.rotateY(l),bi(c.translate(i,s,r),a)},pu=n=>e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return Be(n[t-1][1],n[t][1],i)}return n[n.length-1][1]};function pS(n){let e=pu(n.top),t=pu(n.rw),i=pu(n.belt),s=pu(n.plan),r=n.unten,a=n.L/2,l={lack:[],glas:[],schwarz:[],grau:[],dunkel:[]},o=new Set,c=M=>o.add(+we(M,-a,a).toFixed(3));for(let M=-a;M<a;M+=.2)c(M);for(let M of[n.top,n.rw,n.belt,n.plan])for(let y of M)c(y[0]);for(let M of n.achsen)for(let y=-10;y<=10;y++)c(M+n.ra*Math.sin(y/10*Math.PI/2));for(let M of n.saeulen||[])c(M[0]-M[1]/2),c(M[0]+M[1]/2);c(n.fenster[0]),c(n.fenster[1]),c(a);let h=[...o].sort((M,y)=>M-y).filter((M,y,x)=>!y||M-x[y-1]>.006),u=M=>{let y=r+(n.keil?.1*Math.max(0,Math.abs(M)-a+.5):0);for(let H of n.achsen){let k=Math.abs(M-H);k<n.ra&&(y=Math.max(y,n.r+Math.sqrt(n.ra*n.ra-k*k)))}let x=s(M),S=i(M),I=Math.max(e(M),S+.012),T=Math.min(t(M),x-.02),C=Be(r,S,.5),L=Math.max(y,Be(r,S,.24)),P=Math.max(y,C),U=Math.max(y,Be(r,S,.84)),F=we((I-S)/.25,0,1);return[[x-.035,y],[x-.006,L],[x,P],[x-.008,U],[x-.035,Math.max(y,S)],[Be(x-.1,T,F),Be(S+(I-S)*.55,I-.055,F)],[Be(x-.2,T-.085,F),I-.012*F],[T*.45,I+n.woelb*.75],[0,I+n.woelb]]},f=(M,y,x,S,I)=>{let T=l[M];for(let C of[y,x,S,y,S,I])T.push(...C)},d=(M,y,x,S)=>[M[y][0]*S,M[y][1],x],m=M=>(n.saeulen||[]).some(y=>Math.abs(M-y[0])<y[1]/2-.001);for(let M=0;M<h.length-1;M++){let y=u(h[M]),x=u(h[M+1]),S=(h[M]+h[M+1])/2,I=e(S)-i(S)>.13;for(let T=0;T<8;T++){let C="lack";T===0&&n.planke&&(C="grau"),T===4&&I&&(C=S>n.fenster[0]&&S<n.fenster[1]?m(S)?n.saeule||"schwarz":"glas":n.csaeule||"lack"),T>=5&&I&&(S>n.front[0]&&S<n.front[1]||S>n.heck[0]&&S<n.heck[1]?C="glas":n.dach&&T>=6&&(C=n.dach));for(let L of[1,-1]){let P=[d(y,T,h[M],L),d(x,T,h[M+1],L),d(x,T+1,h[M+1],L),d(y,T+1,h[M],L)];Math.abs(P[0][1]-P[3][1])+Math.abs(P[0][0]-P[3][0])+Math.abs(P[1][1]-P[2][1])+Math.abs(P[1][0]-P[2][0])<1e-4||(L>0?f(C,P[1],P[0],P[3],P[2]):f(C,...P))}}f("dunkel",[-y[0][0],y[0][1],h[M]],[y[0][0],y[0][1],h[M]],[x[0][0],x[0][1],h[M+1]],[-x[0][0],x[0][1],h[M+1]])}for(let M of[0,1]){let y=M?a:-a,x=u(y);for(let S=0;S<8;S++){let I=S===0?n.planke?"grau":"schwarz":"lack";!M&&S===4&&n.heckGlas&&(I="glas"),M&&S===4&&n.frontGlas&&(I="glas");let T=[[-x[S][0],x[S][1],y],[x[S][0],x[S][1],y],[x[S+1][0],x[S+1][1],y],[-x[S+1][0],x[S+1][1],y]];M?f(I,...T):f(I,T[1],T[0],T[3],T[2])}}let _=[];for(let[M,y]of Object.entries(l))if(y.length){let x=new nt;x.setAttribute("position",new Fe(y,3)),_.push([x,M])}let p=ii(_.map(M=>M[0])),g=ig(p,.5),v=0,b=[];for(let[M,y]of _){let x=M.attributes.position.count,S=new nt;S.setAttribute("position",new ft(g.attributes.position.array.slice(v*3,(v+x)*3),3)),S.setAttribute("normal",new ft(g.attributes.normal.array.slice(v*3,(v+x)*3),3)),v+=x,b.push(bi(S,y))}for(let M of n.achsen)for(let y of[1,-1]){let x=new Wo(n.ra-.01,n.ra+(n.planke?.075:.025),22,1,0,Math.PI);x.rotateY(y>0?Math.PI/2:-Math.PI/2),x.translate(y*(s(M)+.004),n.r,M);let S=s(M);b.push(bi(x,n.planke||"lack"));let I=new xn(n.ra,n.ra,.34,16,1,!0,0,Math.PI).rotateZ(Math.PI/2);b.push(bi(new xn(n.ra*.98,n.ra*.98,.05,16).rotateZ(Math.PI/2).translate(y*(S-.36),n.r,M),"dunkel")),I.dispose()}let w=(M,y=1,x=4)=>{let S=u(M),I=[];for(let C of[1,-1])for(let L=y;L<x;L++){let P=S[L],U=S[L+1],F=.004,H=.005,k=[[(P[0]+F)*C,P[1],M-H],[(P[0]+F)*C,P[1],M+H],[(U[0]+F)*C,U[1],M+H],[(U[0]+F)*C,U[1],M-H]];for(let $ of C>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])I.push(...k[$])}let T=new nt;T.setAttribute("position",new Fe(I,3)),T.computeVertexNormals(),b.push(bi(T,"dunkel"))};(n.fugen||[]).forEach(M=>w(M));for(let M of n.griffe||[])for(let y of[1,-1])b.push(Te(.014,.028,.2,y*(s(M)+.001),Be(r,i(M),.83),M,n.griff||"lack"));for(let M of[1,-1]){let y=n.spiegel;b.push(Te(.2,.13,.11,M*(s(y)+.08),i(y)+.1,y,"lack")),b.push(Te(.17,.1,.01,M*(s(y)+.08),i(y)+.1,y-.06,"chrom"))}for(let M of[1,-1])b.push(Te(.5,.11,.012,0,M>0?n.schildV:n.schildH,M*(a+.008),"schild"));return{aus:b,pl:s,belt:i,top:e,ring:u}}var mS={ev9:{L:5.01,r:.39,ra:.445,achsen:[-1.52,1.58],unten:.27,woelb:.025,planke:"schwarz",keil:1,plan:[[-2.505,.8],[-2.46,.9],[-2.3,.965],[-1.9,.985],[1.9,.985],[2.3,.965],[2.44,.9],[2.505,.79]],belt:[[-2.505,1.02],[-1.9,1.13],[-.4,1.1],[.9,1.09],[1.35,1.1],[2.3,1.03],[2.44,.97],[2.505,.9]],top:[[-2.505,1.2],[-2.47,1.36],[-2.36,1.68],[-2.2,1.715],[-1.2,1.76],[-.1,1.76],[.32,1.715],[1.24,1.205],[1.9,1.18],[2.3,1.12],[2.43,1.05],[2.505,.94]],rw:[[-2.505,.74],[-2.3,.75],[-1,.77],[.2,.755],[.34,.74],[1.24,.85],[2.3,.84],[2.505,.74]],fenster:[-2.3,.98],saeulen:[[-1.74,.1],[-.55,.13],[.5,.07]],front:[.32,1.24],heck:[-2.48,-2.35],dach:null,fugen:[-1.02,-.5,.62],griffe:[-.78,.28],spiegel:.86,schildV:.5,schildH:.72},hatch:{L:4.05,r:.315,ra:.36,achsen:[-1.22,1.32],unten:.21,woelb:.03,keil:1,plan:[[-2.025,.68],[-1.9,.82],[-1.4,.87],[1.3,.87],[1.8,.8],[2.025,.6]],belt:[[-2.025,.82],[-1.4,.95],[.6,.9],[1,.86],[1.8,.74],[2.025,.62]],top:[[-2.025,.92],[-1.86,1.12],[-1.55,1.38],[-.8,1.45],[.05,1.44],[.95,.97],[1.5,.87],[1.9,.75],[2.025,.64]],rw:[[-2.025,.55],[-1.5,.6],[0,.6],[.95,.72],[2.025,.55]],fenster:[-1.45,.72],saeulen:[[-.95,.12],[-.12,.09]],saeule:"schwarz",front:[.05,.95],heck:[-1.98,-1.55],fugen:[-.95,-.1,.78],griffe:[-.75,.12],spiegel:.62,schildV:.42,schildH:.62},kombi:{L:4.72,r:.33,ra:.375,achsen:[-1.4,1.42],unten:.2,woelb:.03,keil:1,plan:[[-2.36,.7],[-2.2,.86],[-1.6,.91],[1.5,.91],[2.1,.83],[2.36,.6]],belt:[[-2.36,.86],[-1.6,.96],[.7,.9],[1.2,.86],[2.1,.73],[2.36,.6]],top:[[-2.36,.95],[-2.22,1.15],[-1.95,1.4],[-.8,1.475],[.15,1.45],[1.15,.97],[1.8,.87],[2.2,.74],[2.36,.62]],rw:[[-2.36,.58],[-1.8,.62],[0,.63],[1.15,.76],[2.36,.55]],fenster:[-2,.9],saeulen:[[-1.35,.1],[-.25,.09]],front:[.15,1.15],heck:[-2.32,-1.95],fugen:[-1.2,-.22,.88],griffe:[-.95,0],spiegel:.76,schildV:.42,schildH:.75},suv:{L:4.5,r:.36,ra:.41,achsen:[-1.32,1.36],unten:.26,woelb:.03,planke:"schwarz",keil:1,plan:[[-2.25,.72],[-2.1,.88],[-1.5,.925],[1.5,.925],[2.05,.86],[2.25,.66]],belt:[[-2.25,.95],[-1.5,1.06],[.6,1],[1.1,.97],[2,.87],[2.25,.72]],top:[[-2.25,1.05],[-2.12,1.28],[-1.85,1.6],[-.8,1.67],[.1,1.65],[1,1.1],[1.7,1.01],[2.12,.9],[2.25,.75]],rw:[[-2.25,.6],[-1.7,.64],[0,.65],[1,.78],[2.25,.58]],fenster:[-1.85,.8],saeulen:[[-1.2,.12],[-.2,.09]],front:[.1,1],heck:[-2.21,-1.85],fugen:[-1.08,-.16,.82],griffe:[-.85,.06],spiegel:.68,schildV:.5,schildH:.8},van:{L:5.3,r:.345,ra:.39,achsen:[-1.6,1.72],unten:.24,woelb:.03,plan:[[-2.65,.92],[-2.58,.95],[2.1,.95],[2.5,.86],[2.65,.66]],belt:[[-2.65,1.12],[1.4,1.08],[2.2,.95],[2.65,.72]],top:[[-2.65,1.93],[-2.55,1.97],[.9,1.97],[1.25,1.88],[2.05,1.12],[2.45,.98],[2.65,.75]],rw:[[-2.65,.83],[1.2,.82],[2.05,.82],[2.65,.6]],fenster:[.72,1.72],saeulen:[],front:[1.25,2.05],heck:[9,9],heckGlas:1,fugen:[-1,.55,1.62],griffe:[.75,-.8],spiegel:1.5,schildV:.45,schildH:.6}};function gS(n,e,t){let i=e.aus,s=t.L/2;if(n==="ev9"){for(let l of[1,-1]){i.push(Te(.075,.34,.06,l*.8,.78,2.462,"schwarz",l*.45));for(let o=0;o<4;o++)i.push(Te(.05,.055,.02,l*.803,.67+o*.075,2.494,"schein",l*.45));i.push(Te(.018,.42,.02,l*.725,.8,2.503,"schein",l*.25)),i.push(Te(.22,.016,.02,l*.61,.9,2.51,"schein",l*.06));for(let o=0;o<5;o++)i.push(Te(.02,.02,.008,l*(.12+o*.1),.835+o%2*.03,2.512,"schein"));i.push(Te(.045,.62,.05,l*.865,1.02,-2.472,"rueck",-l*.4)),i.push(Te(.16,.03,.03,l*.77,.78,-2.5,"rueck",-l*.12)),i.push(Te(.03,.03,2.1,l*.7,1.77,-.95,"schwarz"));for(let o of[.08,-.95,-1.95])i.push(Te(.028,.05,.12,l*.7,1.745,o,"schwarz"));i.push(Te(.012,.02,3.3,l*.986,.64,-.1,"lack")),i.push(Te(.012,.03,3.1,l*.952,1.115,-.75,"chrom"))}i.push(Te(1.3,.2,.03,0,.42,2.5,"schwarz")),i.push(Te(1.05,.035,.02,0,.335,2.518,"chrom")),i.push(Te(1.4,.16,.03,0,.42,-2.5,"schwarz")),i.push(Te(1.36,.035,.2,0,1.715,-2.38,"schwarz")),i.push(Te(.7,.018,.02,0,1.7,-2.485,"rueck"));for(let l of[1,-1])i.push(Te(.05,.07,2.05,l*.975,.335,.03,"schwarz"));return}let r=e.belt(s-.25)-.06;for(let a of[1,-1]){let l=e.pl(s-.12);i.push(Te(.3,.12,.2,a*(l-.17),r,s-.13,"schein",a*.5)),i.push(Te(.22,.16,.16,a*(e.pl(-s+.1)-.1),e.belt(-s)-.04,-s+.075,"rueck",-a*.3))}i.push(Te(.9,.14,.03,0,r-.16,s-0,"schwarz")),i.push(Te(1.1,.1,.03,0,.3,s-.01,"schwarz")),i.push(Te(.13,.1,.02,0,r+0,s+.003,"chrom")),i.push(Te(1.1,.14,.03,0,.33,-s+.005,"schwarz")),n==="van"&&i.push(Te(.02,1.3,.02,0,1.2,-s-.005,"dunkel"))}var Ls={};function pg(n,e){let t=[];for(let[r,a]of[[-.5,.72],[-.5,.93],[-.38,1],[.38,1],[.5,.93],[.5,.72]])t.push(new ne(a*n,r*.245));let s=[bi(new Vo(t,28).rotateZ(Math.PI/2),"schwarz")];s[0].attributes.aMat.array.forEach((r,a,l)=>{a%4===1&&(l[a]=.95)}),s.push(bi(new xn(n*.72,n*.72,.02,24).rotateZ(Math.PI/2).translate(-.02,0,0),"dunkel"));for(let r of[1,-1]){s.push(bi(new qo(n*.7,.012,6,28).rotateY(Math.PI/2).translate(r*.115,0,0),"chrom"));let a=e?4:5;for(let l=0;l<a;l++)if(e){let o=new Ra;o.moveTo(-.05*n,.1*n),o.lineTo(-.34*n,.68*n),o.lineTo(.34*n,.68*n),o.lineTo(.05*n,.1*n);let c=new Go(o,{depth:.02,bevelEnabled:!1}).rotateY(Math.PI/2*r).rotateX(l*Math.PI*2/a);s.push(bi(c.translate(r*.095,0,0),l%2?"grau":"chrom"))}else for(let o of[-.16,.16])s.push(bi(new Ut(.02,n*.66,n*.11).translate(0,n*.36,0).rotateX(l*Math.PI*2/a+o).translate(r*.1,0,0),"chrom"));s.push(bi(new xn(n*.16,n*.16,.03,12).rotateZ(Math.PI/2).translate(r*.1,0,0),"grau"))}return ii(s)}function xS(){let n=[];n.push(Te(2.5,.5,12,0,.62,0,"gruen"),Te(2.5,1.25,12-.02,0,1.55,0,"glas"),Te(2.52,.55,12,0,2.42,0,"gruen"),Te(2.3,.25,11,0,2.8,0,"weiss"),Te(2.4,.3,12-.3,0,.4,0,"dunkel"));for(let t of[1,-1]){for(let i=0;i<8;i++)n.push(Te(.02,1.25,.1,t*1.25,1.55,-5.3+i*1.5,"schwarz"));n.push(Te(.3,.16,.04,t*.95,.75,6.01,"schein"),Te(.16,.4,.04,t*1.05,1,-6.01,"rueck"),Te(.2,.4,.12,t*1.42,2,5.9,"schwarz"));for(let i of[-3.2,3.6])n.push(bi(new xn(.56,.56,.02,20).rotateZ(1.5708).translate(t*1.252,.56,i),"dunkel"))}for(let t of[4.7,.2,-4.6])n.push(Te(.02,2,1.2,-1.262,1.4,t,"glas"),Te(.02,2,.04,-1.27,1.4,t,"schwarz"));return n.push(Te(1.7,.32,.03,0,2.45,6.01,"anzeige"),Te(.5,.11,.02,0,.5,6.02,"schild")),ii(n)}var mu=()=>{let n=new(Ce.name==="tief"?st:Yo)({vertexColors:!0,roughness:.4,metalness:.2,envMapIntensity:1.15});return n.isMeshPhysicalMaterial&&(n.clearcoat=1,n.clearcoatRoughness=.04),n.onBeforeCompile=e=>{e.uniforms.uz=Mt.zeit,e.uniforms.nacht=Mt.nacht,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; attribute vec4 aLicht; varying vec4 vM; varying vec4 vLi; varying vec3 vLo;`).replace("#include <color_vertex>",`#include <color_vertex>
      vM=aMat; vLi=aLicht; vLo=position; vColor.rgb=color.rgb;
      #ifdef USE_INSTANCING_COLOR
      vColor.rgb=mix(vColor.rgb,instanceColor.xyz,aMat.x);
      #endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vM; varying vec4 vLi; varying vec3 vLo; uniform float uz,nacht;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=1.-.86*vLi.w;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vM.y,.95,vLi.w);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z*(1.-vLi.w);").replace("#include <emissivemap_fragment>","float le=floor(vM.w+.5); if(le==1.) totalEmissiveRadiance+=vec3(1.,.97,.9)*vLi.x*3.2; else if(le==2.) totalEmissiveRadiance+=vec3(1.,.03,.02)*(vLi.x*.7+vLi.y*2.6); else if(le==3.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(.5,fract(uz*2.6)); else if(le==4.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(fract(uz*2.6),.5); else if(le==6.) totalEmissiveRadiance+=vec3(1.,.55,.1)*1.4*step(.45,fract(vLo.x*9.))*step(.3,fract(vLo.y*14.)); else if(le==5.){ if(abs(vLo.x)>.18) {} diffuseColor.rgb*=.75+.25*step(.25,fract(vLo.x*14.)); }"),n.isMeshPhysicalMaterial&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat*=vM.x*(1.-vLi.w);`))},n.customProgramCacheKey=()=>"auto"+n.type,n},Rl=(n,e)=>{let t=new hi(new Float32Array(e*4),4);return t.setUsage(vl),n.setAttribute("aLicht",t),t};function mg(){for(let[t,i]of Object.entries(mS)){let s=pS(i);gS(t,s,i),Ls[t]={t,L:i.L,B:Math.max(...i.plan.map(r=>r[1]))*2,H:Math.max(...i.top.map(r=>r[1])),r:i.r,achsen:i.achsen,spur:Math.max(...i.plan.map(r=>r[1]))-.135,geo:ii(s.aus),rad:t==="ev9"?"ev":"std",kraft:{ev9:9.5,hatch:5,kombi:6.2,suv:5.8,van:4.2}[t],vmax:{ev9:56,hatch:46,kombi:55,suv:50,van:42}[t]}}let n=Ls.kombi,e=[n.geo.clone()];e[0].attributes.aMat.array.forEach((t,i,s)=>{});for(let t of[1,-1])e.push(Te(.012,.17,3.1,t*.918,.72,0,"orange"),Te(.42,.09,.2,t*.3,1.545,-.35,t>0?"blauL":"blauR"));e.push(Te(1.1,.04,.26,0,1.49,-.35,"schwarz")),Ls.polizei={...n,t:"polizei",geo:ii(e),kraft:8.5,vmax:58},Ls.taxi={...n,t:"taxi",geo:ii([n.geo.clone(),Te(.5,.14,.18,0,1.55,-.3,"gelb")])},Ls.bus={t:"bus",L:12,B:2.5,H:2.95,r:.5,achsen:[-3.2,3.6],spur:1.08,geo:xS(),rad:"std",kraft:2.6,vmax:24}}var gg=()=>({std:pg(.33),ev:pg(.39,1)});function xg(n){return Pn(In(512,112,(e,t,i)=>{e.fillStyle="#fff",e.fillRect(0,0,t,i),e.strokeStyle="#111",e.lineWidth=6,e.strokeRect(3,3,t-6,i-6),e.fillStyle="#111",e.font="bold 84px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+5),e.fillStyle="#d8232a",e.fillRect(20,30,46,52),e.fillStyle="#fff",e.fillRect(38,36,10,40),e.fillRect(23,51,40,10)}))}var St,Gi;var hn;var Va,Ds,gu,Cl,Ld=0,Dd=0,Nd=0,xu,We={start(){if(St){St.resume();return}St=new(window.AudioContext||window.webkitAudioContext),Gi=St.createDynamicsCompressor();let n=this.master=St.createGain();n.gain.value=+(localStorage.getItem("aw_ton")??.8),Gi.connect(n).connect(St.destination),xu=St.createBuffer(1,St.sampleRate*2,St.sampleRate);let e=xu.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let t=(l,o)=>{let c=St.createOscillator();return c.type=l,c.frequency.value=o,c.start(),c},i=()=>{let l=St.createGain();return l.gain.value=0,l},s=(l,o,c=1)=>{let h=St.createBufferSource();h.buffer=xu,h.loop=!0,h.start();let u=St.createBiquadFilter();return u.type=l,u.frequency.value=o,u.Q.value=c,h.connect(u),u};hn={a:t("sine",110),b:t("triangle",220),c:t("sine",440),g:i(),r:s("lowpass",300),rg:i(),q:s("bandpass",900,3),qg:i()};let r=St.createGain();r.gain.value=.3,hn.a.connect(hn.g),hn.b.connect(r).connect(hn.g),hn.c.connect(r),hn.g.connect(Gi),hn.r.connect(hn.rg).connect(Gi),hn.q.connect(hn.qg).connect(Gi),Va={o:t("triangle",435),g:i()},Va.o.connect(Va.g).connect(Gi),Ds={n:s("lowpass",420),o:t("sawtooth",70),g:i()},Ds.n.connect(Ds.g);let a=St.createGain();a.gain.value=.12,Ds.o.connect(a).connect(Ds.g),Ds.g.connect(Gi),gu={n:s("highpass",2500,.4),g:i()},gu.n.connect(gu.g).connect(Gi),Cl={n:s("lowpass",500,.3),g:i()},Cl.n.connect(Cl.g).connect(Gi),Cl.g.gain.value=.018},hoerer(n,e,t){Ld=n,Dd=e,Nd=t},ort(n,e,t=90){if(n===void 0)return[1,0];let i=n-Ld,s=e-Dd,r=Math.hypot(i,s);return[we(1-r/t,0,1)**1.7,we(-(i*Math.cos(Nd)-s*Math.sin(Nd))/Math.max(r,6),-1,1)]},geraeusch(n,e,t,i,s,r,a="lowpass",l){if(!St)return;let[o,c]=this.ort(s,r,l);if(o*i<.004)return;let h=St.createBufferSource();h.buffer=xu;let u=St.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(e,St.currentTime),u.frequency.exponentialRampToValueAtTime(t,St.currentTime+n);let f=St.createGain();f.gain.setValueAtTime(i*o,St.currentTime),f.gain.exponentialRampToValueAtTime(8e-4,St.currentTime+n);let d=St.createStereoPanner();d.pan.value=c,h.connect(u).connect(f).connect(d).connect(Gi),h.start(0,Math.random()),h.stop(St.currentTime+n)},piep(n,e,t,i="sine",s,r,a,l){if(!St)return;let[o,c]=this.ort(s,r,l);if(o*t<.003)return;let h=St.createOscillator();h.type=i,h.frequency.setValueAtTime(n,St.currentTime),a&&h.frequency.exponentialRampToValueAtTime(a,St.currentTime+e);let u=St.createGain();u.gain.setValueAtTime(0,St.currentTime),u.gain.linearRampToValueAtTime(t*o,St.currentTime+.012),u.gain.exponentialRampToValueAtTime(6e-4,St.currentTime+e);let f=St.createStereoPanner();f.pan.value=c,h.connect(u).connect(f).connect(Gi),h.start(),h.stop(St.currentTime+e+.02)},schuss(n,e){this.geraeusch(.28,5200,240,.85,n,e,"lowpass",260),this.piep(170,.12,.5,"square",n,e,45,200)},leer(){this.piep(1800,.03,.12,"square")},laden(){this.geraeusch(.05,3e3,1500,.25,void 0,0,"bandpass"),setTimeout(()=>this.geraeusch(.06,2400,1300,.3,void 0,0,"bandpass"),320)},explosion(n,e){this.geraeusch(1.8,900,40,1.3,n,e,"lowpass",500),this.piep(70,.9,.9,"sine",n,e,24,400)},knall(n,e,t){this.geraeusch(.28+n*.2,2200,160,.5*n+.1,e,t),this.geraeusch(.12,5200,2600,.18*n,e,t,"bandpass")},aufprall(n,e){this.geraeusch(.2,420,90,.8,n,e)},schlag(n,e){this.geraeusch(.09,900,180,.55,n,e)},schrittT(n){let e=n===3||n===4||n===5;this.geraeusch(.07,e?900:1900,e?300:500,e?.05:.07)},schrei(n,e,t){let i=t?620:330;this.piep(i*(1+Math.random()*.3),.45,.14,"sawtooth",n,e,i*.7)},hupe(n,e){this.piep(410,.45,.12,"square",n,e),this.piep(512,.45,.1,"square",n,e)},tramGlocke(n,e){for(let t=0;t<3;t++)setTimeout(()=>{this.piep(1250,.5,.16,"sine",n,e,1240,130),this.piep(2510,.35,.07,"sine",n,e,2500,130)},t*190)},tuer(n,e){this.piep(980,.16,.08,"sine",n,e),setTimeout(()=>this.piep(780,.2,.08,"sine",n,e),190),this.geraeusch(.6,1600,500,.08,n,e)},klick(){this.piep(660,.06,.06)},geld(){this.piep(1200,.09,.09),setTimeout(()=>this.piep(1680,.16,.09),80)},gut(){[523,659,784,1046].forEach((n,e)=>setTimeout(()=>this.piep(n,.3,.1,"triangle"),e*110))},schlecht(){[330,262,196].forEach((n,e)=>setTimeout(()=>this.piep(n,.55,.13,"triangle"),e*230))},vogel(){let n=2600+Math.random()*1800,e=(Math.random()-.5)*60;for(let t=0;t<2+Math.random()*4;t++)setTimeout(()=>this.piep(n,.09,.022,"sine",Ld+e,Dd+20,n*(1.15+Math.random()*.2)),t*120)},takt(n,e,t,i,s,r){if(!St)return;let a=St.currentTime,l=(c,h)=>c.setTargetAtTime(h,a,.06),o=Math.abs(e);if(n?(l(hn.a.frequency,90+o*11),l(hn.b.frequency,181+o*23),l(hn.c.frequency,420+o*37),l(hn.g.gain,.018+we(o/40,0,1)*.03+Math.max(0,t)*.04),l(hn.rg.gain,we(o/45,0,1)*.22),l(hn.r.frequency,200+o*22),l(hn.qg.gain,we(((n.schlupf||0)-3)/7,0,1)*(n.boden?.22:0))):(l(hn.g.gain,0),l(hn.rg.gain,0),l(hn.qg.gain,0)),s){let[c]=this.ort(s.x,s.z,230);Va.o.frequency.setValueAtTime(a%1.5<.75?435:580,a),l(Va.g.gain,c*.1)}else l(Va.g.gain,0);if(i){let[c]=this.ort(i.x,i.z,75);l(Ds.g.gain,c*we(i.v/12,0,1)*.32*(i.in?.6:1)),l(Ds.o.frequency,50+i.v*9)}else l(Ds.g.gain,0);l(gu.g.gain,j.innen?.01:j.regen*.07),l(Cl.g.gain,j.innen?0:.016),!j.innen&&r<.4&&j.regen<.2&&Math.random()<.004&&this.vogel()},sprich(n){try{let e=new SpeechSynthesisUtterance(n);e.lang="de-CH",e.rate=.95,e.volume=.8*(this.master?.gain.value??1);let t=speechSynthesis.getVoices().find(i=>/de[-_]CH/.test(i.lang))||speechSynthesis.getVoices().find(i=>/^de/.test(i.lang));t&&(e.voice=t),speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}},lautstaerke(n){localStorage.setItem("aw_ton",n),this.master&&(this.master.gain.value=n)}};var bt=[],Il={},Wa={},Fd=["#e9ebec","#16181a","#74797d","#a9aeb1","#23344f","#7c1a1f","#2f4636","#b9b4a6","#41474d","#d5d8da","#1f4e79","#c4c8cb"],bg="#0a3d8f",_g=new Ve,Pl=new Bt,_u=new Bt,sr=new N,Bd=new N(1,1,1),Wi=new N,vg=new N(0,1,0),t2=new Ee,n2=new N(1,0,0),yg=new Ve,Ll=[],Ns=[],Xa=[],os=[],Hr={crash:()=>{},ueberfahren:()=>{},explosion:()=>{}};function Sg(n){mg();let e=mu(),t=Ce.name==="tief"?40:90;for(let[s,r]of Object.entries(Ls)){let a=s==="bus"||s==="taxi"?10:s==="ev9"?24:s==="polizei"?16:t,l=new on(r.geo,e,a);l.licht=Rl(r.geo,a),l.instanceColor=new hi(new Float32Array(a*3),3),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),Il[s]=l}let i=gg();for(let[s,r]of Object.entries(i)){let a=s==="ev"?96:t*9,l=new on(r,e,a);l.licht=Rl(r,a),l.castShadow=Ce.name!=="tief",l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),Wa[s]=l}Ll=ye.moebel.autos.map((s,r)=>({x:s[0],z:s[1],h:s[2],t:["hatch","kombi","suv","hatch","suv","kombi","van"][(r*7919>>3)%7],c:Fd[(r*104729>>4)%Fd.length],i:r})),MS()}function Dl(n,e,t,i,s={}){let r=Ls[n],a={T:r,x:e,z:t,h:i,y:ot(e,t),vx:0,vz:0,vy:0,w:0,lenk:0,roll:0,pitch:0,nn:new N(0,1,0),rad:0,leben:100,art:"park",farbe:new Ee(s.c||ei(Fd)),licht:0,brems:0,sirene:0,t0:0,warten:0,boden:!0,...s};return bt.push(a),a}var qa=n=>n.vx*Math.sin(n.h)+n.vz*Math.cos(n.h);function Gr(n,e,t,i,s){let r=n.T,a=Math.sin(n.h),l=Math.cos(n.h),o=n.vx*a+n.vz*l,c=n.vx*l-n.vz*a,h=as(n.x,n.z),u=h===Ps.garten||h===Ps.feld||h===Ps.wald,f=h===Ps.wasser;n.leben<=0&&(e=0);let m=(u?5:9.5)*(1-j.regen*.3),_=r.vmax*(u?.5:1)*(f?.15:1);if(n.boden){let b=0;e>0?b=o<-.5?15*e:r.kraft*e*(1-Math.pow(we(o/_,0,1),1.6))*(u?.75:1):e<0&&(b=o>.6?16*e:4.5*e*(1-we(-o/11,0,1))),n.brems=e<0&&o>.6||e>0&&o<-.6||i?1:0,hu(n.x,n.z,Wi),b+=9.81*(Wi.x*a+Wi.z*l)*.75,o+=b*s,o-=o*(.012+(u?.35:0)+(f?2:0))*s+Math.sign(o)*Math.min(Math.abs(o),(e?.1:.9)*s),i&&(o-=Math.sign(o)*Math.min(Math.abs(o),7*s));let w=Be(.62,.13,we(Math.abs(o)/34,0,1));n.lenk=cn(n.lenk,t*w,9,s);let M=r.achsen[1]-r.achsen[0],y=o*Math.tan(n.lenk)/M,x=m*1.15/Math.max(3,Math.abs(o));y=we(y,-x,x),i&&Math.abs(o)>6&&(y*=1.65),n.w=cn(n.w,y,i?4:12,s),c-=c*Math.min(1,(i?1.6:m)*s),n.schlupf=Math.abs(c)+(i&&Math.abs(o)>4?4:0)}else n.schlupf=0;let p=n.h;n.h=en(n.h-n.w*s);let g=Math.sin(p),v=Math.cos(p);n.vx=g*o+v*c,n.vz=v*o-g*c,n.x+=n.vx*s,n.z+=n.vz*s,n.rad+=o*s/r.r,n.quer=cn(n.quer||0,we(-n.w*o*.006,-.07,.07),6,s),n.nick=cn(n.nick||0,we(-(o-(n.vf0||0))/Math.max(s,.001)*.0032,-.05,.05),5,s),n.vf0=o,n.radL=-n.lenk,Eg(n,s),_S(n)}function Eg(n,e){let t=Math.sin(n.h),i=Math.cos(n.h),[s,r]=n.T.achsen,a=n.T.spur,l=ot(n.x+t*r,n.z+i*r),o=ot(n.x+t*s,n.z+i*s),c=ot(n.x+i*a,n.z-t*a),h=ot(n.x-i*a,n.z+t*a),u=Math.max((l+o)/2,(c+h)/2);n.vy-=13*e;let f=n.y+n.vy*e;if(f<=u+.02||n.y-u<.25&&n.vy<1.5?(n.vy<-7&&(ls(n,-n.vy*1.5),We.knall(.3)),n.vy=Math.max(-.5,(u-n.y)/Math.max(e,.008))*.5,n.vy=we(n.vy,-3,9),n.y=u,n.boden=!0):(n.y=f,n.boden=n.y-u<.12),n.boden){sr.set(t*(r-s),l-o,i*(r-s)).normalize(),Wi.set(i*2*a,c-h,-t*2*a).normalize();let d=sr.y*Wi.z-sr.z*Wi.y,m=sr.z*Wi.x-sr.x*Wi.z,_=sr.x*Wi.y-sr.y*Wi.x;n.nn.lerp(Wi.set(d,m,_).normalize(),1-Math.exp(-14*e)).normalize()}}var Vi={x:0,z:0},Od=n=>[-n.L*.33,0,n.L*.33];function _S(n){let e=n.T.B/2+.02;for(let t of Od(n.T)){let i=Math.sin(n.h),s=Math.cos(n.h);Vi.x=n.x+i*t,Vi.z=n.z+s*t;let r=Vi.x,a=Vi.z;fu(Vi,e,n.y,1.4,(l,o)=>{let c=n.vx*l+n.vz*o;c<0&&(n.vx-=l*c*1.18,n.vz-=o*c*1.18,n.vx*=.985,n.vz*=.985,n.w+=(l*s-o*i)*t*c*.02,c<-3&&(ls(n,-c*1.1),Hr.crash(n,-c),We.knall(we(-c/14,.15,1),n.x,n.z)))}),n.x+=Vi.x-r,n.z+=Vi.z-a,uu(Vi.x,Vi.z,l=>{let o=Vi.x-l.x,c=Vi.z-l.z,h=Math.hypot(o,c),u=e+l.r;if(h>=u)return;let f=Math.hypot(n.vx,n.vz);if(!l.fest&&f>5){ug(l,n.vx/f,n.vz/f),n.vx*=.86,n.vz*=.86,ls(n,3),We.knall(.35,n.x,n.z);return}let d=o/(h||1),m=c/(h||1),_=n.vx*d+n.vz*m;n.x+=d*(u-h),n.z+=m*(u-h),_<0&&(n.vx-=d*_*1.25,n.vz-=m*_*1.25,n.w+=(d*s-m*i)*t*_*.03,_<-3&&(ls(n,-_*1.2),Hr.crash(n,-_),We.knall(we(-_/14,.15,1),n.x,n.z)))})}}function vS(n){let e=bt.length;for(let t=0;t<e;t++){let i=bt[t];if(!i.fern)for(let s=t+1;s<e;s++){let r=bt[s],a=(i.T.L+r.T.L)/2+.4;if(Math.abs(i.x-r.x)>a||Math.abs(i.z-r.z)>a||Math.abs(i.y-r.y)>2.5)continue;let l=Math.sin(i.h),o=Math.cos(i.h),c=Math.sin(r.h),h=Math.cos(r.h),u=(i.T.B+r.T.B)/2,f=0,d;for(let S of Od(i.T))for(let I of Od(r.T)){let T=i.x+l*S-r.x-c*I,C=i.z+o*S-r.z-h*I,L=Math.hypot(T,C);u-L>f&&(f=u-L,d=[T/(L||1),C/(L||1),S,I])}if(!d)continue;let[m,_,p,g]=d,v=i.T.t==="bus"?6:1,b=r.T.t==="bus"?6:1,w=b/(v+b),M=v/(v+b),y=i.art==="park"&&!i.lose,x=(i.vx-r.vx)*m+(i.vz-r.vz)*_;if(i.x+=m*f*w,i.z+=_*f*w,r.x-=m*f*M,r.z-=_*f*M,x<0){let S=-x*1.25;if(i.vx+=m*S*w,i.vz+=_*S*w,r.vx-=m*S*M,r.vz-=_*S*M,i.w-=(m*o-_*l)*p*S*.035*w,r.w+=(m*h-_*c)*g*S*.035*M,x<-1.2)for(let I of[i,r])I.art!=="spieler"&&(I.lose=2.2);if(x<-3&&(ls(i,-x*.8),ls(r,-x*.8),We.knall(we(-x/14,.2,1),i.x,i.z),i.art==="spieler"||r.art==="spieler")){Hr.crash(i.art==="spieler"?i:r,-x,i.art==="spieler"?r:i);let I=i.art==="spieler"?r:i;I.art==="ki"&&(I.wut=3)}}}}}function ls(n,e){n.leben<=0||(n.art==="spieler"&&(e*=.55),n.leben-=e,n.leben<=0&&(n.leben=0,n.brennt=5))}function yS(n){n.brennt=0,n.wrack=!0,n.leben=0,n.vy=6,n.y+=.3,n.boden=!1,n.w=(Math.random()-.5)*3,n.licht=0,n.sirene=0,We.explosion(n.x,n.z),Hr.explosion(n)}function MS(){let n=ye.netz;Ns=n.n,Xa=n.e.map((e,t)=>{let i=[n.n[e[0]]];for(let r=0;r<e[9].length;r+=2)i.push([e[9][r],e[9][r+1]]);i.push(n.n[e[1]]);let s=0;for(let r=1;r<i.length;r++)s+=Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]);return{i:t,a:e[0],b:e[1],c:e[2],ow:e[3],sp:e[4],nm:e[5],w:e[6],sh:e[7],auto:e[8]&1&&e[2]<=5,tun:e[8]&2,p:i,L:s}}),os=Ns.map(()=>[]);for(let e of Xa)os[e.a].push([e,1]),os[e.b].push([e,-1]);vu.clear();for(let e of Xa)for(let t=1;t<e.p.length;t++){let[i,s]=e.p[t-1],[r,a]=e.p[t],l=Math.ceil(Math.hypot(r-i,a-s)/20)||1;for(let o=0;o<=l;o++){let c=Math.floor(Be(i,r,o/l)/40)*1e3+Math.floor(Be(s,a,o/l)/40),h=vu.get(c);h||vu.set(c,h=new Set),h.add(e)}}}var vu=new Map;function Xn(n,e,t=()=>!0,i=2){let s=null,r=1e9,a,l=Math.floor(n/40),o=Math.floor(e/40);for(let c=-i;c<=i;c++)for(let h=-i;h<=i;h++){let u=vu.get((l+c)*1e3+o+h);if(u){for(let f of u)if(t(f))for(let d=1;d<f.p.length;d++){let[m,_]=f.p[d-1],[p,g]=f.p[d],v=p-m,b=g-_,w=we(((n-m)*v+(e-_)*b)/(v*v+b*b||1),0,1),M=Math.hypot(n-m-v*w,e-_-b*w);M<r&&(r=M,s=f,a=[d,w,m+v*w,_+b*w,v,b])}}}return s&&{k:s,d:r,x:a[2],z:a[3],h:Math.atan2(a[4],a[5]),q:a[0]}}function Vr(n,e,t,i,s){let r=p=>s||p.auto,a=Xn(n,e,r,4),l=Xn(t,i,r,6);if(!a||!l)return[];let o=new Map,c=new Map,h=[[0,0,a.k.b],[0,0,a.k.a]];for(let p of[a.k.a,a.k.b])o.set(p,Math.hypot(Ns[p][0]-n,Ns[p][1]-e));h[0][0]=h[0][1]=o.get(a.k.b),h[1][0]=h[1][1]=o.get(a.k.a);let u=new Set([l.k.a,l.k.b]),f=-1,d=p=>Math.hypot(Ns[p][0]-t,Ns[p][1]-i);for(;h.length;){let p=0;for(let b=1;b<h.length;b++)h[b][0]<h[p][0]&&(p=b);let[,g,v]=h.splice(p,1)[0];if(!(g>o.get(v))){if(u.has(v)){f=v;break}for(let[b,w]of os[v]){if(!r(b)||!s&&b.ow&&b.ow!==w)continue;let M=w>0?b.b:b.a,y=g+b.L*(s?1:[.8,.8,.9,1.1,1.4,2.4][b.c]);y<(o.get(M)??1e9)&&(o.set(M,y),c.set(M,[v,b,w]),h.push([y+d(M)*.8,y,M]))}}}if(f<0)return[];let m=[[t,i],[l.x,l.z]],_=f;for(;c.has(_);){let[p,g,v]=c.get(_),b=v>0?[...g.p].reverse():g.p;m.push(...b),_=p}return m.push([a.x,a.z]),m.reverse()}var Hd=(n,e)=>{let t=[],i=e>0?n.p:[...n.p].reverse(),s=n.ow?-n.sh*e:-n.sh*e+Math.max(1.35,Math.min(n.w/4,2.1))*(n.c===5?.55:1);for(let r=0;r<i.length;r++){let a=i[Math.max(0,r-1)],l=i[Math.min(i.length-1,r+1)],o=l[0]-a[0],c=l[1]-a[1],h=Math.hypot(o,c)||1;t.push([i[r][0]-c/h*s,i[r][1]+o/h*s])}if(n.L>14)for(let[r,a]of[[0,1],[t.length-1,t.length-2]]){let l=Math.hypot(t[a][0]-t[r][0],t[a][1]-t[r][1]),o=Math.min(.45,4.5/l);t[r]=[Be(t[r][0],t[a][0],o),Be(t[r][1],t[a][1],o)]}return t};function Mg(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=os[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h)&&c.c<=4);s.length||(s=os[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h))),s.length||(s=[[e,-t]]);let r=0,a=s.map(([c])=>{let h=[6,5,4,2,1,.3][c.c]*(c.nm===e.nm?1.6:1);return r+=h,h}),l=Math.random()*r,o=0;for(;(l-=a[o])>0&&o<s.length-1;)o++;n.kante=s[o],n.pfad.push(...Hd(...s[o]))}function bS(n,e,t){n.kante=[e,t],n.pfad=Hd(e,t),n.art="ki";let i=n.pfad,s=0;n.x=i[s][0],n.z=i[s][1],n.h=Math.atan2(i[1][0]-i[0][0],i[1][1]-i[0][1]),n.y=ot(n.x,n.z),n.v=e.sp/3.6*.7,n.pfad.shift()}function SS(n,e,t){if(n.lose>0){if(n.lose-=e,Gr(n,0,0,n.lose<1.2,e),n.lose<=0&&n.leben>0)if(n.wut>0&&Math.random()<.5||n.leben<45)n.art="park",n.licht=0,n.fahrerRaus=!0;else{n.v=0;let p=Xn(n.x,n.z,g=>g.auto,2);if(p){let g=Math.cos(n.h-p.h)>0||p.k.ow===1?1:-1;n.kante=[p.k,g];let v=Hd(p.k,g);n.pfad=g>0?v.slice(p.q):v.slice(v.length-p.q),n.pfad.length||Mg(n)}}return}for(;n.pfad.length<5;)Mg(n);let[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z),a=2.2+n.v*.32;for(;r<a&&n.pfad.length>1;)n.pfad.shift(),[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z);let l=Math.atan2(i-n.x,s-n.z),o=en(l-n.h),c=(n.tempo||1)*n.kante[0].sp/3.6;if(n.pfad[1]){let p=Math.atan2(n.pfad[1][0]-i,n.pfad[1][1]-s),g=Math.abs(en(p-n.h));c=Math.min(c,Be(c,4.2,we(g/1.1,0,1))+r*.22)}c=Math.min(c,Be(c,3.4,we(Math.abs(o)/.9,0,1)));let h=Math.sin(n.h),u=Math.cos(n.h),f=7+n.v*1.25+n.T.L/2,d=f,m=null;for(let p of t){if(p===n||p.auto_===n)continue;let g=p.x-n.x,v=p.z-n.z;if(Math.abs(g)>f+6||Math.abs(v)>f+6)continue;let b=g*h+v*u,w=Math.abs(g*u-v*h),M=(p.T?(Math.abs(Math.cos(p.h-n.h))>.7?p.T.B:p.T.L)/2:.5)+n.T.B/2+.15,y=p.T?(Math.abs(Math.cos(p.h-n.h))>.7?p.T.L:p.T.B)/2:.4;if(b>0&&b<f+y&&w<M+Math.max(0,Math.abs(n.lenk))*b*.15){let x=b-y-n.T.L/2;if(p.T&&Math.cos(p.h-n.h)<-.6&&w>1.55)continue;x<d&&(d=x,m=p)}}d<f&&(n.geduld>0?n.geduld-=e:c=Math.min(c,Math.max(0,(d-1.8)*.75))),n.v<.4&&m?(n.warten+=e,n.warten>3&&(m.art==="spieler"||m.ist==="spieler")&&Math.random()<e*.6&&We.hupe(n.x,n.z),n.warten>7&&m.art!=="spieler"&&m.T&&(n.geduld=2.5,n.warten=0)):n.warten=Math.max(0,n.warten-e),n.panik>0&&(n.panik-=e,c*=1.6),n.brems=c<n.v-.6?1:0,n.v+=we(c-n.v,-9*e,2.6*e),n.v<.02&&(n.v=0),n.lenk=cn(n.lenk,we(o,-.6,.6),8,e);let _=Math.max(n.v,1.2)/4.6;n.w=0,n.h=en(n.h+we(o*3.2,-_,_)*e*(n.v>.15?1:0)),n.vx=Math.sin(n.h)*n.v,n.vz=Math.cos(n.h)*n.v,n.x+=n.vx*e,n.z+=n.vz*e,n.rad+=n.v*e/n.T.r,n.radL=n.lenk,Eg(n,e)}var zd=0,Ud=0;function wg(n,e,t,i){zd-=n;for(let a of bt)a.brennt>0&&(a.brennt-=n,a.brennt<=0&&yS(a)),a.art==="ki"?SS(a,n,t):(a.art==="park"||a.wrack)&&(a.lose>0||!a.boden||Math.abs(a.vx)+Math.abs(a.vz)>.05)&&(a.lose=Math.max(0,(a.lose||0)-n),(a.wrack||a.art==="park")&&Gr(a,0,0,!0,n)),a.wut>0&&(a.wut-=n);if(vS(n),zd>0)return;zd=.35;let s=Ce.name==="tief"?150:260;for(let a=bt.length-1;a>=0;a--){let l=bt[a],o=Math.hypot(l.x-e.x,l.z-e.z);if(!(l.behalten||l.art==="spieler")&&(o>s*1.25||l.wrack&&o>90||l.art==="ki"&&o>90&&Math.sin(i)*(l.x-e.x)+Math.cos(i)*(l.z-e.z)<-60&&Math.random()<.12)){if(l.pi!==void 0){let c=Ll[l.pi];c.weg=!1}bt.splice(a,1)}}Ud=bt.filter(a=>a.art==="ki"&&!a.polizei).length;let r=Mt.nacht.value>.6?.5:1;for(let a=0;a<6&&Ud<Ce.verkehr*r;a++){let l=Math.random()*6.283,o=Be(70,s,Math.random()),c=Xn(e.x+Math.cos(l)*o,e.z+Math.sin(l)*o,p=>p.auto&&p.c<=4&&!p.tun&&p.L>18,1);if(!c)continue;let[h,u]=c.k.p[0],f=Math.hypot(h-e.x,u-e.z);if(f<65||f>s||bt.some(p=>Math.hypot(p.x-h,p.z-u)<14)||f<130&&Math.sin(i)*(h-e.x)+Math.cos(i)*(u-e.z)>20&&f<110)continue;let d=Math.random(),m=c.k.c<=2&&d<.05?"bus":d<.08?"taxi":ei(["hatch","hatch","kombi","kombi","suv","suv","van"]),_=Dl(m,h,u,0,{tempo:.85+Math.random()*.25,c:m==="taxi"?"#eceae2":void 0});bS(_,c.k,c.k.ow===-1?-1:1),Ud++}}function Tg(n){for(let e of Ll){if(e.weg)continue;Math.abs(e.x-n.x)+Math.abs(e.z-n.z)<34&&(e.weg=!0,Dl(e.t,e.x,e.z,e.h,{c:e.c,pi:e.i}))}for(let e=bt.length-1;e>=0;e--){let t=bt[e];if(t.pi===void 0||t.art!=="park")continue;let i=Ll[t.pi];Math.hypot(t.x-n.x,t.z-n.z)>60&&Math.hypot(t.x-i.x,t.z-i.z)<.5&&t.leben>95&&(i.weg=!1,bt.splice(e,1))}}var ES=new N;function kd(n){return _u.setFromAxisAngle(vg,n.h),Pl.setFromUnitVectors(vg,n.nn).multiply(_u),(n.quer||n.nick)&&(_u.setFromEuler(new An(n.nick||0,0,n.quer||0)),Pl.multiply(_u)),_g.compose(sr.set(n.x,n.y,n.z),Pl,Bd),_g}function Ag(n,e){return e.copy(kd(n))}function Rg(n,e){let t={};for(let o in Il)t[o]=0;let i={std:0,ev:0},s=Mt.nacht.value,r=Ce.name==="tief"?45:130,a=(o,c,h,u,f,d,m,_,p)=>{let g=Il[c.t],v=t[c.t];if(!(v>=g.max)&&(t[c.t]++,g.setMatrixAt(v,h),g.instanceColor.setXYZ(v,u.r,u.g,u.b),g.licht.setXYZW(v,f,d,m,_),p<r)){let b=Wa[c.rad],w=c.rad==="ev"?1:c.r/.33;for(let M of[0,1])for(let y of[1,-1]){let x=i[c.rad];if(x>=b.max)return;i[c.rad]++,Pl.setFromEuler(new An(o.rad||0,M&&o.radL||0,0,"YXZ")),yg.compose(ES.set(y*c.spur,c.r,c.achsen[M]),Pl,Bd.set(w,w,w)).premultiply(h),Bd.set(1,1,1),b.setMatrixAt(x,yg),b.licht.setXYZW(x,0,0,0,_)}}};for(let o of bt)a(o,o.T,kd(o).clone(),o.farbe,o.wrack?0:(o.art==="ki"||o.art==="spieler"||o.art==="polizei")&&(s>.15||j.regen>.3)?1:o.art==="park"?0:.12,o.brems&&!o.wrack?1:0,o.sirene?1:0,o.wrack?1:0,Math.hypot(o.x-e.x,o.z-e.z));let l=Ce.name==="tief"?80:230;for(let o of Ll){if(o.weg)continue;let c=o.x-e.x,h=o.z-e.z;Math.abs(c)>l||Math.abs(h)>l||(o.m||(o.T=Ls[o.t],o.farbe=new Ee(o.c),o.y=ot(o.x,o.z),o.nn=hu(o.x,o.z).clone(),o.m=kd(o).clone()),a(o,o.T,o.m,o.farbe,0,0,0,0,Math.hypot(c,h)))}for(let o in Il){let c=Il[o];c.count=t[o],c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=c.licht.needsUpdate=!0}for(let o in Wa)Wa[o].count=i[o],Wa[o].instanceMatrix.needsUpdate=Wa[o].licht.needsUpdate=!0}function Cg(n,e,t,i,s){n.lose>0&&(n.lose-=e),n.neu=(n.neu||0)-e;let r=Math.hypot(t-n.x,i-n.z);n.neu<=0&&(n.neu=r>60?2.5:1,n.weg=Vr(n.x,n.z,t,i));let a=t,l=i;if(r>22&&n.weg?.length){for(;n.weg.length>1&&Math.hypot(n.weg[0][0]-n.x,n.weg[0][1]-n.z)<7;)n.weg.shift();[a,l]=n.weg[0]}let o=en(Math.atan2(a-n.x,l-n.z)-n.h),c=qa(n),h=27;if(r>22&&n.weg?.length>1){let d=n.weg[1],m=Math.abs(en(Math.atan2(d[0]-a,d[1]-l)-Math.atan2(a-n.x,l-n.z))),_=Math.hypot(a-n.x,l-n.z);h=Math.min(27,Be(27,5.5,we(m/1.2,0,1))+_*.42)}let u=Math.abs(o)>1&&c>7?-.6:r<9?c>2?-1:0:c>Math.min(h,Be(27,6.5,we(Math.abs(o)/.9,0,1)))?-.55:1,f=-we(o*1.6,-1,1);return n.fest=Math.abs(c)<.7&&u>0?(n.fest||0)+e:0,n.fest>1.2&&(n.rueck=1.1),n.rueck>0&&(n.rueck-=e,u=-1,f=-f),Gr(n,u,f,!1,e),r}var rn=[],Gd={},Pg={},Xd,yu=["Male_Adult_01","Male_Adult_02","Male_Adult_04","Male_Adult_06","Male_Adult_11","Male_Adult_12","Male_Adult_14","Male_Adult_17","Female_Adult_01","Female_Adult_02","Female_Adult_03","Female_Adult_05","Female_Adult_08","Female_Adult_13","Female_Adult_15","Business_Male_03","Business_Female_02","Construction_Male_07"],Mu=["Police_Male_03","Police_Male_04"],Su="Male_Adult_07";async function Nl(n){return Gd[n]?Gd[n]:Gd[n]=(async()=>{let[e,t]=await Promise.all([ti(`data/p/${n}.bin`),new Jo().loadAsync(`data/p/${n}.webp`)]);t.flipY=!1,t.colorSpace=Kt,t.anisotropy=4;let i=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i,a=(v,b)=>{let w=new v(e.slice(r,r+b*v.BYTES_PER_ELEMENT));return r+=b*v.BYTES_PER_ELEMENT,w},l=new nt,o=s.nv,c=a(Float32Array,o*3),h=a(Float32Array,s.joints.length*16),u=a(Uint32Array,s.ni),f=a(Uint16Array,o*2),d=a(Int8Array,o*4),m=a(Uint8Array,o*4),_=a(Uint8Array,o*4);l.setAttribute("position",new ft(c,3)),l.setAttribute("uv",new ft(f,2,!0)),l.setAttribute("normal",new ft(d,4,!0)),l.setAttribute("skinIndex",new ft(m,4)),l.setAttribute("skinWeight",new ft(_,4,!0)),l.setIndex(new ft(u,1)),l.boundingSphere=new Un(new N(0,.9,0),1.6);let p=new st({map:t,alphaTest:.35,roughness:.82,side:Ot,envMapIntensity:.7}),g=[];for(let v=0;v<s.joints.length;v++)g.push(new Ve().fromArray(h,v*16));return{g:l,m:p,hd:s,inv:g}})()}async function Lg(n,e){Xd=n;let t=await ti("data/p/anim.bin"),i=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=new Int16Array(t.slice(4+i));for(let[l,o]of Object.entries(s)){let c=[];for(let[h,u,f,d,m,_]of o.k){let p=u==="r"?4:3,g=new Float32Array(d*p),v=new Float32Array(d);for(let b=0;b<g.length;b++)g[b]=r[f+b]/(u==="r"?32767:1e4);for(let b=0;b<d;b++)v[b]=d>1?Be(m,_,b/(d-1)):0;c.push(u==="r"?new Qs(h.replace(/ /g,"_")+".quaternion",v,g):new Ar(h.replace(/ /g,"_")+".position",v,g))}Pg[l]=new Rr(l,o.d,c)}let a=Ce.name==="tief"?7:yu.length;yu.length=a,await Promise.all([Nl(Su),...yu.map(Nl)]),Nl(Mu[0]),Nl(Mu[1]),e&&e()}var Vd=new N,Ig=new N,wS=new Bt,TS=new An,qi=class{constructor(e){this.n=e,this.frau=/Female/.test(e),this.g=new sn,this.x=this.z=this.y=this.h=0,this.bereit=!1,this.leben=100,this.akt={},this.jetzt=null,this.tot=0,this.t=Math.random()*5,Xd.add(this.g),Nl(e).then(t=>this.bau(t))}bau({g:e,m:t,hd:i,inv:s}){let r=i.nodes.map(o=>{let c=new Ea;return c.name=(o.n||"").replace(/ /g,"_"),c.position.fromArray(o.t),c.quaternion.fromArray(o.r),c.scale.fromArray(o.s),c}),a=new sn;i.nodes.forEach((o,c)=>{o.p>=0?r[o.p].add(r[c]):a.add(r[c])}),this.root=a,this.mesh=new Co(e,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,a.add(this.mesh),a.updateMatrixWorld(!0),this.mesh.bind(new Io(i.joints.map(o=>r[o]),s),new Ve),this.b={};for(let o of r)this.b[o.name.replace("Bip01_","")]=o;this.bip=r.find(o=>o.name==="Bip01"),this.bip0=this.bip.position.clone(),this.mix=new il(a),this.g.add(a),this.bereit=!0;let l=this.frau?"f":"m";this.C={steh:l+"_idle_neutral_01",geh:ei(this.frau?["f_walk_neutral_01","f_walk_fast_01"]:["m_walk_neutral_01","m_walk_stroll_01"]),renn:this.frau?"f_run_neutral_01":"m_run_neutral_01",schnell:this.frau?"f_run_neutral_01":"m_run_fast_01",red:l+"_gestic_talk_neutral_01",sitz:l+"_sit_chair_idle_neutral_01",handy:"f_cell_phone_textmessage",tanz:"m_dancing_cool",duck:"m_crouch_idle",schau:"m_idle_look_around_01",hink:"m_run_injured"},this.will&&this.spiel(this.will,0)}spiel(e,t=.22,i=1){if(this.will=e,!this.bereit)return;let s=this.akt[e];s||(s=this.akt[e]=this.mix.clipAction(Pg[this.C[e]]),s.time=Math.random()*.3),s.timeScale=i,this.jetzt!==s&&(s.enabled=!0,s.reset(),s.setEffectiveWeight(1),s.play(),this.jetzt&&this.jetzt.crossFadeTo(s,t,!1),this.jetzt=s)}takt(e,t=0){if(this.g.position.set(this.x,this.y,this.z),this.g.rotation.y=this.h,!this.bereit)return;this.t+=e;let i=t>55?3:t>28?2:1;if(this.acc=(this.acc||0)+e,j.frame%i===0&&(this.mix.update(this.acc),this.acc=0),this.mesh.castShadow=t<45&&Ce.name!=="tief",this.tot){this.tot+=e;let s=we(this.tot/.55,0,1),r=s*s*(3-2*s);this.g.rotation.x=-r*1.5*(this.fall||1),this.g.position.y=this.y+.12*r,this.dreh("L_UpperArm",0,0,-.9*r),this.dreh("R_UpperArm",0,0,.9*r),this.dreh("L_Thigh",0,0,.3*r),this.dreh("Spine1",0,.2*r,0)}else this.g.rotation.x=0;this.nach&&this.nach(e)}dreh(e,t,i,s){let r=this.b[e];r&&r.quaternion.multiply(wS.setFromEuler(TS.set(t,i,s)))}zeig(e,t,i=1){let s=this.b[e];if(!s)return;s.parent.updateWorldMatrix(!0,!1),s.updateMatrixWorld(),s.children[0].getWorldPosition(Vd),s.getWorldPosition(Ig),Vd.sub(Ig).normalize();let a=new Bt().setFromUnitVectors(Vd,t),l=s.parent.getWorldQuaternion(new Bt),o=s.getWorldQuaternion(new Bt),c=l.clone().invert().multiply(a.multiply(o));s.quaternion.slerp(c,i),s.updateMatrixWorld(!0)}stirb(e=1){this.tot||(this.tot=.001,this.fall=e,this.leben=0,this.jetzt&&(this.jetzt.timeScale=.05))}weg(){Xd.remove(this.g),this.mix?.stopAllAction(),this.mesh?.skeleton.dispose()}hand(e){return this.b?.R_Hand?this.b.R_Hand.getWorldPosition(e):e.set(this.x,this.y+1.2,this.z)}},qd=n=>n.c>=1&&n.c<=4||n.c===7,bu=(n,e,t)=>{let i=e>0?n.p:[...n.p].reverse(),s=n.c===7?t*.4:t*(n.w/2+.95)-n.sh*e;return i.map((r,a)=>{let l=i[Math.max(0,a-1)],o=i[Math.min(i.length-1,a+1)],c=o[0]-l[0],h=o[1]-l[1],u=Math.hypot(c,h)||1;return[r[0]-h/u*s,r[1]+c/u*s]})};function AS(n,e,t,i=1,s=ei([1,-1])){let r=new qi(ei(yu));return r.kante=[t,i],r.s=s,r.pfad=bu(t,i,s),r.tempo=Be(1.05,1.55,Math.random()),r.art="passant",r.x=n,r.z=e,r.y=ot(n,e),r.v=0,r.mut=Math.random(),r.geld=5+Math.random()*60|0,r.pause=0,rn.push(r),r}function RS(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=os[i].filter(([r])=>qd(r)&&r!==e);s.length||(s=[[e,-t]]),n.kante=ei(s),n.kante[0].c===7&&(n.s=ei([1,-1])),n.pfad.push(...bu(...n.kante,n.s))}function zl(n,e,t,i=1){for(let s of rn)!s.tot&&s.art==="passant"&&Math.hypot(s.x-n,s.z-e)<t&&(s.angst=6+Math.random()*6*i,s.vx_=s.x-n,s.vz_=s.z-e,Math.random()<.3&&We.schrei(s.x,s.z,s.frau));for(let s of bt)s.art==="ki"&&Math.hypot(s.x-n,s.z-e)<t&&(s.panik=7)}var Wd=0,Xi={x:0,z:0};function Ul(n,e,t,i,s=.32){Xi.x=n.x+e*i,Xi.z=n.z+t*i,fu(Xi,s,n.y,1.7),uu(Xi.x,Xi.z,r=>{let a=Xi.x-r.x,l=Xi.z-r.z,o=Math.hypot(a,l),c=s+r.r;o<c&&(Xi.x+=a/(o||1)*(c-o),Xi.z+=l/(o||1)*(c-o))}),n.x=Xi.x,n.z=Xi.z}function Dg(n,e,t,i){for(let l=rn.length-1;l>=0;l--){let o=rn[l],c=Math.hypot(o.x-e.x,o.z-e.z);if(o.art==="polizist"||o.art==="fest"){o.takt(n,c);continue}if(o.tot){o.wurf&&(o.x+=o.wurf[0]*n,o.z+=o.wurf[1]*n,o.hoch=(o.hoch||0)+o.wurf[2]*n,o.wurf[2]-=12*n,o.hoch<0&&(o.hoch=0,o.wurf=null)),o.y=ot(o.x,o.z)+(o.hoch||0),o.takt(n,c),(o.tot>25||c>110)&&(o.weg(),rn.splice(l,1));continue}if(c>(Ce.name==="tief"?75:125)){o.weg(),rn.splice(l,1);continue}let h=o.tempo,u;if(o.angst>0){if(o.angst-=n,h=o.frau?4.2:4.8,u=Math.atan2(o.vx_,o.vz_),o.block&&(u+=o.block),o.angst<=0){let _=Xn(o.x,o.z,qd,2);_&&(o.kante=[_.k,1],o.pfad=bu(_.k,1,o.s).slice(_.q))}}else if(o.pause>0)o.pause-=n,h=0,u=o.h;else{for(;o.pfad.length<3;)RS(o);let[_,p]=o.pfad[0];Math.hypot(_-o.x,p-o.z)<1&&(o.pfad.shift(),[_,p]=o.pfad[0],Math.random()<.035&&(o.pause=4+Math.random()*12,o.was=ei(["steh","handy","steh"]))),u=Math.atan2(_-o.x,p-o.z)}o.h=en(o.h+we(en(u-o.h),-5*n,5*n)),o.v=cn(o.v,h,5,n);let f=o.x,d=o.z;o.v>.05&&Ul(o,Math.sin(o.h)*o.v,Math.cos(o.h)*o.v,n);let m=Math.hypot(o.x-f,o.z-d)/Math.max(n,.001);o.v>.8&&m<o.v*.3?(o.stau=(o.stau||0)+n,o.block=1.3,o.stau>1.5&&(o.stau=0,o.pfad.length>1&&o.pfad.shift(),o.h+=1.2)):(o.stau=0,o.block=0),o.y=cn(o.y,ot(o.x,o.z),14,n),o.v>2.6?o.spiel("renn",.2,o.v/3.6):o.v>.25?o.spiel("geh",.25,o.v/1.35):o.spiel(o.pause>0&&o.was||"steh");for(let _ of bt){if(Math.abs(_.x-o.x)>5||Math.abs(_.z-o.z)>5)continue;let p=Math.sin(_.h),g=Math.cos(_.h),v=o.x-_.x,b=o.z-_.z,w=v*p+b*g,M=v*g-b*p,y=Math.hypot(_.vx,_.vz);if(Math.abs(w)<_.T.L/2+.25&&Math.abs(M)<_.T.B/2+.22)if(y>4.5){o.wurf=[_.vx*.75,_.vz*.75,Math.min(6,1.5+y*.22)],o.stirb(Math.cos(_.h-o.h)>0?-1:1),We.aufprall(o.x,o.z),_.vx*=.9,_.vz*=.9,i(o,_);break}else{let x=M>0?1:-1,S=_.T.B/2+.24-Math.abs(M);o.x+=g*x*S,o.z-=p*x*S}else y>6&&w>0&&w<y*.9&&Math.abs(M)<1.5&&!(o.angst>0)&&_.art==="spieler"&&(o.angst=1.6,o.vx_=g*(M>0?1:-1),o.vz_=-p*(M>0?1:-1))}o.takt(n,c)}if(Wd-=n,Wd>0)return;Wd=.25;let s=Mt.nacht.value>.6?.45:1,r=Ce.leute*s,a=rn.filter(l=>l.art==="passant"&&!l.tot).length;for(let l=0;l<5&&a+l<r;l++){let o=Math.random()*6.283,c=Be(25,Ce.name==="tief"?60:100,Math.random()),h=Xn(e.x+Math.cos(o)*c,e.z+Math.sin(o)*c,qd,1);if(!h)continue;let u=ei([1,-1]),f=bu(h.k,1,u),d=Math.min(f.length-2,h.q-1),m=Math.random(),_=Be(f[d][0],f[d+1][0],m),p=Be(f[d][1],f[d+1][1],m),g=Math.hypot(_-e.x,p-e.z);if(g<22||g>115||as(_,p)===Ps.haus||g<45&&(Math.sin(t)*(_-e.x)+Math.cos(t)*(p-e.z))/g>.5)continue;let v=AS(_,p,h.k,1,u);v.pfad=v.pfad.slice(d+1)}}function Eu(){let n=new sn,e=new st({color:1513498,roughness:.35,metalness:.8}),t=new Qe(new Ut(.03,.045,.19),e);t.position.set(0,.05,.07);let i=new Qe(new Ut(.028,.11,.045),e);return i.rotation.x=.2,n.add(t,i),n}function Ng(){let n=Eu(),e=n.children[0].material,t=new Qe(new Ut(.045,.07,.34),e);t.position.set(0,.06,.1);let i=new Qe(new Ut(.025,.2,.04),e);return i.position.set(0,-.06,.13),n.add(t,i),n}var Zd=512,Ug=32,zg=new yt;function CS(n,e){let t=n.value;Object.defineProperty(n,"value",{get:()=>t,set:i=>{Kn(e),t=i}})}var Fl=class n extends Qe{constructor(){let e=n.SkyShader,t=new $t({name:e.name,uniforms:Bi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Fn,depthWrite:!1});super(new Ut(1,1,1),t),CS(t.uniforms.turbidity,'Sky: "turbidity" has been deprecated. Multiply "mieCoefficient" by turbidity / 2 instead.'),this.isSky=!0,this._noiseTarget=new Zt(Zd,Zd,{type:ln,format:Ts,depthBuffer:!1,generateMipmaps:!0,minFilter:di,magFilter:yn,wrapS:Di,wrapT:Di});let i=new nt;i.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),i.setAttribute("uv",new Fe([0,2,0,0,2,0],2)),this._noiseMesh=new Qe(i,new $t({name:Yd.name,vertexShader:Yd.vertexShader,fragmentShader:Yd.fragmentShader,depthTest:!1,depthWrite:!1})),this._noiseMesh.frustumCulled=!1;let s=new fi(-1,1,1,-1,0,1),r=this._noiseTarget,a=this._noiseMesh,l=!0;t.uniforms.noiseMap.value=r.texture,t.onBeforeRender=function(c,h,u){l===!0&&(l=!1,o(c,u)),c.getCurrentViewport(zg),t.uniforms.pixelAngle.value=2/(u.projectionMatrix.elements[5]*zg.w),t.uniforms.cameraDirection.value.setFromMatrixColumn(u.matrixWorld,2).negate()};function o(c,h){let u=c.getRenderTarget(),f=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),m=c.xr.enabled,_=c.shadowMap.autoUpdate;c.xr.enabled=!1,c.shadowMap.autoUpdate=!1,c.setRenderTarget(r),c.render(a,s),c.xr.enabled=m,c.shadowMap.autoUpdate=_,c.setRenderTarget(u,f,d);let p=h.viewport;p!==void 0&&c.state.viewport(p)}}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this._noiseTarget.dispose(),this._noiseMesh.geometry.dispose(),this._noiseMesh.material.dispose()}},Yd={name:"SkyNoiseShader",vertexShader:`
		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = vec4( position.xy, 0.0, 1.0 );

		}`,fragmentShader:`
		varying vec2 vUv;

		const float NOISE_CELLS = ${Ug}.0;

		// gradient at a lattice corner, wrapped so the texture tiles; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( mod( i, NOISE_CELLS ).xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		void main() {

			gl_FragColor = vec4( noise( vUv * NOISE_CELLS ), 0.0, 0.0, 1.0 );

		}`};Fl.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},mieDirectionalGSpread:{value:0},mieColor:{value:new Ee(.451084,.681483,1)},mieAlbedo:{value:new Ee(1,1,1)},absorptionScale:{value:1},absorptionColor:{value:new Ee(.3125,1,.04375)},sunPosition:{value:new N},sunSize:{value:1},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0},noiseMap:{value:null},pixelAngle:{value:.001},cameraDirection:{value:new N(0,0,-1)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 mieColor;
		uniform vec3 mieAlbedo;
		uniform float absorptionScale;
		uniform vec3 absorptionColor;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const float MieConst = 4.0790479543861094E14;

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;
		const float ozoneExtinction = 0.016;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - exp( -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		float totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#ifdef USE_REVERSED_DEPTH_BUFFER

				gl_Position.z = 0.0; // set z to camera.far

			#else

				gl_Position.z = gl_Position.w; // set z to camera.far

			#endif

			vSunDirection = normalize( sunPosition );

			// stratospheric ozone (Chappuis band) absorption along incoming sun path
			float sunCos = max( 0.0, vSunDirection.y );
			float sunOzoneAirMass = 1.0 / sqrt( sunCos * sunCos + 0.004 );
			vSunE = sunIntensity( vSunDirection.y ) * exp( -( absorptionScale * ozoneExtinction ) * absorptionColor * sunOzoneAirMass );

			float sunfade = 1.0 - clamp( 1.0 - exp( vSunDirection.y ), 0.0, 1.0 );

			float rayleighCoefficient = max( 0.0, rayleigh - ( 1.0 - sunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients, the aerosols scatter mieAlbedo of the light they extinguish
			vBetaMExt = totalMie( turbidity ) * mieCoefficient * mieColor;
			vBetaM = vBetaMExt * mieAlbedo;

			// sun-path transmittance through lower troposphere to cloud altitude (~2km)
			float sunCloudCos = max( 0.0, vSunDirection.y + 0.03 );
			float sunCloudAirMass = 2.0 / ( sunCloudCos + sqrt( sunCloudCos * sunCloudCos + 0.012 ) );
			vSunFex = exp( -( ( vBetaR * 4600.0 + vBetaMExt * 190.0 ) * sunCloudAirMass ) );

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying vec3 vBetaMExt;
		varying vec3 vSunE;
		varying vec3 vSunFex;

		uniform float mieDirectionalG;
		uniform float mieDirectionalGSpread;
		uniform float sunSize;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;
		uniform sampler2D noiseMap;
		uniform float pixelAngle;
		uniform vec3 cameraDirection;

		const float NOISE_SIZE = ${Zd}.0;
		const float NOISE_CELLS = ${Ug}.0;
		const float OCTAVE_LEVEL = 1.0566; // log2( 2.08 ), the mipmap step between noise octaves

		// gradient noise baked into a tiling texture; level picks the mipmap that fits the pixel footprint
		float noise( vec2 p, float level ) {
			return textureLod( noiseMap, p / NOISE_CELLS, level ).r;
		}

		// Fast scalar value noise for low-frequency macro weather modulation
		float hash( vec2 i ) {
			vec3 p = fract( vec3( i.xyx ) * 0.1031 );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.x + p.y ) * p.z );
		}

		float vnoise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * ( 3.0 - 2.0 * f );
			return mix(
				mix( hash( i ), hash( i + vec2( 1.0, 0.0 ) ), u.x ),
				mix( hash( i + vec2( 0.0, 1.0 ) ), hash( i + vec2( 1.0, 1.0 ) ), u.x ),
				u.y
			) * 2.0 - 1.0;
		}

		// Advance one rotated FBM octave (3-4-5 Pythagorean rotation avoids grid alignment)
		vec2 nextOctave( vec2 p, float drift ) {
			return vec2( p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6 ) * 2.08 + drift;
		}

		// 2-octave turret field for directional sun self-shadowing
		float cloudShadow( vec2 uv, float drift, float level ) {
			vec2 p = uv * 600.0;
			float base = 0.58 * noise( p, level );
			p = nextOctave( p, drift );
			base += 0.32 * noise( p, level + OCTAVE_LEVEL );
			return base * 0.72 + 0.5;
		}

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// angular radius of the sun disc in radians
		const float sunAngularRadius = 0.009308389071322325;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + cosTheta * cosTheta );
		}

		vec3 hgPhase( float cosTheta, vec3 g ) {
			vec3 g2 = g * g;
			vec3 invSqrt = inversesqrt( max( vec3( 1e-4 ), 1.0 - 2.0 * g * cosTheta + g2 ) );
			return ONE_OVER_FOURPI * ( 1.0 - g2 ) * ( invSqrt * invSqrt * invSqrt );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length (rational Kasten-Young air mass fit, <0.06% error on [0, 1])
			float cosZenith = max( 0.0, direction.y );
			float inverse = 1.0 / ( cosZenith + 0.02739 / ( 1.0 + cosZenith * ( 18.6 + 26.0 * cosZenith ) ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaMExt * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );
			float horizonMask = smoothstep( -0.15, 0.0, direction.y );

			float rPhase = rayleighPhase( ( cosTheta * horizonMask ) * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			// shorter wavelengths can scatter more strongly forward
			vec3 g = clamp( mieDirectionalG + mieDirectionalGSpread * vec3( -1.0, 0.0, 1.0 ), -0.99, 0.99 );
			vec3 mPhase = hgPhase( cosTheta, g ) * smoothstep( -0.06, 0.0, direction.y );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 betaScatOverExt = ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaMExt );
			vec3 LinBase = max( vec3( 0.0 ), vSunE * betaScatOverExt * ( 1.0 - Fex ) );
			vec3 Lin = LinBase * sqrt( LinBase );
			float sunHorizon = clamp( 1.0 - vSunDirection.y, 0.0, 1.0 );
			float sunHorizon2 = sunHorizon * sunHorizon;
			Lin *= mix( vec3( 1.0 ), sqrt( max( vec3( 0.0 ), vSunE * betaScatOverExt * Fex ) ), sunHorizon2 * sunHorizon2 * sunHorizon );

			// nightsky
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc with photospheric limb darkening: a linear law per channel
			// ( u ~ 0.54, 0.62, 0.73 ), normalized so the disc keeps its average color
			// small angles: 1 - cos( x ) = x * x / 2
			float sunRadius = sunAngularRadius * sunSize;
			float mu2 = clamp( 1.0 - 2.0 * ( 1.0 - cosTheta ) / ( sunRadius * sunRadius ), 0.0, 1.0 );
			float mu = sqrt( mu2 );
			vec3 sundisc = smoothstep( 0.0, 0.1, mu2 ) * ( vec3( 0.561, 0.479, 0.3568 ) + vec3( 0.6585, 0.7815, 0.9648 ) * mu ) * showSunDisc * smoothstep( -0.002, 0.002, direction.y );
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 skyInscatter = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );
			vec3 texColor = skyInscatter + L0 * 0.04 + sundiscColor;

			// Volumetric Cloud Slab
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Intersect view ray with base and top of a curved planetary cloud slab
				float elevation = mix( 1.0, 0.1, cloudElevation );
				float slabThickness = 0.26 * mix( 0.45, 1.0, smoothstep( 0.02, 0.20, direction.y ) );
				float shellBase = 2.0 / ( sqrt( direction.y * direction.y + 0.015 ) + direction.y );
				float shellTop = 2.0 * ( 1.0 + slabThickness ) / ( sqrt( direction.y * direction.y + 0.015 * ( 1.0 + slabThickness ) ) + direction.y );

				vec2 driftUV = vec2( time * cloudSpeed );
				vec2 uvBase = direction.xz * ( shellBase / elevation ) * cloudScale + driftUV;
				vec2 uvTop = direction.xz * ( shellTop / elevation ) * cloudScale + driftUV + vec2( 0.75, 0.3 ) * cloudScale;

				// mipmap level of the cloud noise, from the footprint of one pixel on the cloud layer:
				// the larger of the tangential and radial rates at which the shell coordinates change with view angle
				float shell = sqrt( direction.y * direction.y + 0.015 );
				float tangentialRate = 0.5 * shellBase;
				float radialRate = direction.y * tangentialRate + ( 1.0 - direction.y * direction.y ) * tangentialRate * tangentialRate * ( 1.0 + direction.y / shell );
				float footprint = pixelAngle * max( dot( direction, cameraDirection ), 0.05 ) * max( tangentialRate, radialRate );
				float noiseLevel = log2( footprint * cloudScale * ( 1200.0 * NOISE_SIZE / NOISE_CELLS ) / elevation + 1e-8 );

				float evolve = time * cloudSpeed * 200.0;
				float covEnv = cloudCoverage * ( 1.0 - cloudCoverage );
				float minThreshold = 1.0 - min( 1.0, cloudCoverage + covEnv * 0.75 );

				// Evaluate 2-octave macro field at slab base first to reject clear sky in 2 noise calls
				vec2 pBase = uvBase * 600.0;
				float macroBase = 0.55 * noise( pBase, noiseLevel );
				pBase = nextOctave( pBase, evolve );
				macroBase = ( macroBase + 0.275 * noise( pBase, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

				if ( macroBase + 0.34 > minThreshold ) {

					// Subtle large-scale weather modulation for natural cloud banks and storm breaks
					float weather = covEnv > 0.005 ? vnoise( ( uvBase + uvTop ) * 75.0 + vec2( 2.1, 1.3 ) ) : 0.0;
					float localCov = clamp( cloudCoverage + weather * covEnv * 0.65, 0.0, 1.0 );
					float threshold = 1.0 - localCov;

					if ( localCov > 0.005 && macroBase + 0.34 > threshold ) {

						vec2 pTop = uvTop * 600.0;
						float macroTop = 0.55 * noise( pTop, noiseLevel );
						pTop = nextOctave( pTop, evolve );
						macroTop = ( macroTop + 0.275 * noise( pTop, noiseLevel + OCTAVE_LEVEL ) ) * 0.72 + 0.5;

						if ( max( macroBase, macroTop ) + 0.24 > threshold ) {

							// Estimate smooth front-surface hit height to sample turret & billow detail once in 3D
							float baseHit = smoothstep( threshold - 0.12, threshold + 0.18, macroBase );
							float slopeDiff = macroTop - macroBase;
							float hPeak = clamp( 0.5 + 0.45 * slopeDiff / ( abs( slopeDiff ) + 0.12 ), 0.15, 0.82 );
							float hProbe = mix( hPeak, 0.18, baseHit * 0.80 );

							vec2 pHit = nextOctave( mix( pBase, pTop, hProbe ), evolve );
							float n3 = noise( pHit, noiseLevel + 2.0 * OCTAVE_LEVEL );
							pHit = nextOctave( pHit, evolve );
							float n4 = noise( pHit, noiseLevel + 3.0 * OCTAVE_LEVEL );

							// Feathery fractal wisps at fringes, transitioning to cauliflower billows on cumulus bodies
							float detailFade = smoothstep( 0.025, 0.24, direction.y );
							float micro = 0.0;
							float midMax = max( macroBase, macroTop ) + 0.12 * n3 + 0.06 * n4 * detailFade;

							if ( detailFade > 0.01 && midMax + 0.10 > threshold ) {

								pHit = nextOctave( pHit, evolve );
								float n5 = noise( pHit, noiseLevel + 4.0 * OCTAVE_LEVEL );
								vec2 ep = vec2( pHit.x * 0.8 + pHit.y * 0.6, pHit.y * 0.8 - pHit.x * 0.6 ) * 2.15 - evolve * 0.7;
								float n6 = noise( ep, noiseLevel + 4.0 * OCTAVE_LEVEL + 1.1043 ); // ep is scaled by 2.15, log2( 2.15 ) = 1.1043

								float wispy = 0.65 * n5 + 0.35 * n6;
								float billow = ( 0.66 * abs( n5 ) + 0.34 * abs( n6 ) - 0.46 ) * 1.45;
								float bodyMask = smoothstep( threshold - 0.01, threshold + 0.15, midMax );
								micro = mix( wispy * 0.09, billow * 0.16, bodyMask );

							}

							float sculpt = 0.12 * n3 + ( 0.06 * n4 + micro ) * detailFade;
							float fieldBase = clamp( macroBase + sculpt * mix( 0.90, 0.60, clamp( macroBase, 0.0, 1.0 ) ), 0.0, 1.0 );
							float fieldTop = clamp( macroTop + sculpt * mix( 1.20, 0.80, clamp( macroTop, 0.0, 1.0 ) ), 0.0, 1.0 );

							if ( max( fieldBase, fieldTop ) > threshold ) {

								float depthNorm = max( 0.18, 0.88 - threshold * 0.88 );
								float pathStretch = 1.0 / max( direction.y, 0.28 );
								float stepSigma = cloudDensity * ( 22.0 / 4.0 ) * mix( 1.0, pathStretch, 0.55 );

								float vis = 1.0;
								float densitySum = 0.0;
								float accumH = 0.0;
								float accumTower = 0.0;
								float accumField = 0.0;

								// Branchless 4-step slab integration (zero noise, sqrt, or exp inside loop)
								for ( int i = 0; i < 4; i ++ ) {

									float h = ( float( i ) + 0.5 ) * 0.25;
									float colNoise = mix( fieldBase, fieldTop, h );
									float colClamped = clamp( ( colNoise - threshold ) / depthNorm, 0.0, 1.0 );
									float towerHeight = ( 2.25 * colClamped ) / ( 1.0 + 1.25 * colClamped );

									float baseShape = smoothstep( 0.0, 0.13, h );
									float crownCap = smoothstep( 0.0, 0.32, towerHeight - h + 0.07 );
									float localDensity = colClamped * ( 0.45 + 0.75 * baseShape ) * crownCap;

									float x = localDensity * stepSigma;
									float stepTrans = 1.0 / ( 1.0 + x + 0.5 * x * x );
									float w = vis * ( 1.0 - stepTrans );
									accumH += w * h;
									accumTower += w * towerHeight;
									accumField += w * colNoise;
									vis *= stepTrans;
									densitySum += localDensity;

								}

								float horizonFade = smoothstep( 0.0, 0.015 + 0.03 * cloudElevation, direction.y );
								float alpha = ( 1.0 - exp( -densitySum * stepSigma ) ) * horizonFade;

								if ( alpha > 0.001 ) {

									float invW = 1.0 / max( 1.0 - vis, 1e-4 );
									float hEff = accumH * invW;
									float towerEff = accumTower * invW;
									float fieldEff = accumField * invW;

									// Project from 3D scattering point toward the sun for turret & belly self-shadowing
									vec2 uvHit = mix( uvBase, uvTop, hEff );
									float sunDist = mix( 0.95, 0.50, max( 0.0, vSunDirection.y ) ) * ( 1.15 - 0.50 * hEff );
									vec2 sunStep = vSunDirection.xz * ( ( sunDist / elevation ) * cloudScale );
									float sunRaw = cloudShadow( uvHit + sunStep, evolve, noiseLevel );
									float sunColDepth = clamp( ( sunRaw - threshold ) / depthNorm, 0.0, 1.0 );
									float sunTower = ( 2.25 * sunColDepth ) / ( 1.0 + 1.25 * sunColDepth );

									float sunRise = max( 0.0, vSunDirection.y ) * 0.26;
									float shadow3D = max( 0.0, sunTower - ( hEff + sunRise ) );
									float slopeShadow = max( 0.0, sunRaw - fieldEff );
									float overheadDepth = max( 0.0, towerEff - hEff );
									float densityExt = cloudDensity * ( 0.70 + 1.30 * cloudDensity );
									float tau = densityExt * ( shadow3D * 3.8 + slopeShadow * 6.0 + overheadDepth * mix( 0.8, 3.0, max( 0.0, vSunDirection.y ) ) + sunColDepth * 0.8 );

									// Dual-lobe Henyey-Greenstein phase + Beer-powder multiple scattering
									float fwdInv = inversesqrt( 1.5184 - 1.44 * cosTheta );
									float hgFwd = min( 0.4816 * fwdInv * fwdInv * fwdInv, 4.5 );
									float backInv = inversesqrt( 1.0625 + 0.5 * cosTheta );
									float hgBack = 0.9375 * backInv * backInv * backInv;
									float phase = mix( hgBack, hgFwd, 0.6 );

									float optDepth = densitySum * stepSigma;
									float powder = mix( 1.0 - 0.36 * exp( -optDepth * 1.3 ), 1.0, max( 0.0, cosTheta ) );
									// direct sunlight fades exponentially with depth; multiply scattered sunlight
									// fades with the slower two-stream law, which keeps thick clouds gray
									float scatter = exp( -tau ) * phase * powder
										+ 0.48 / ( 1.0 + 0.32 * tau ) * mix( 1.0, min( phase, 1.3 ), 0.28 );

									// Attenuate overhead sky ambient through column above hEff to shade flat cloud bases
									float dayFactor = max( smoothstep( -0.1, 0.02, vSunDirection.y ), 0.03 );
									vec3 sunColor = vSunE * vSunFex * mix( 0.011, 0.028, smoothstep( 0.0, 0.5, vSunDirection.y ) );
									vec3 ambientScat = ( vBetaR * ( THREE_OVER_SIXTEENPI * 1.5 ) + vBetaM * ONE_OVER_FOURPI ) / ( vBetaR + vBetaMExt );
									vec3 ambientBase = max( vec3( 0.0 ), vSunE * ambientScat * ( 1.0 - Fex ) );
									vec3 skyAmbientTop = ambientBase * sqrt( ambientBase ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

									float baseAlbedo = mix( 0.42, 0.20, cloudDensity );
									float skyAccess = exp( -overheadDepth * ( 0.65 + 1.65 * cloudDensity ) );
									float heightBounce = baseAlbedo + ( 1.08 - baseAlbedo ) * skyAccess * mix( 0.72, 1.0, hEff );
									vec3 cloudColor = ( skyAmbientTop * heightBounce + sunColor * scatter ) * dayFactor;

									// Composite through sub-cloud airlight while occluding solar disc and nightsky behind clouds
									float airFraction = mix( 0.35, 0.08, cloudElevation );
									float cloudOpticalDepth = dot( vBetaR * sR * airFraction + vBetaMExt * sM * min( 1.0, airFraction * 2.5 ), vec3( 0.2126, 0.7152, 0.0722 ) );
									float cloudTransmittance = exp( -cloudOpticalDepth );
									vec3 aerialCloud = mix( skyInscatter, cloudColor, cloudTransmittance );
									texColor = mix( texColor, aerialCloud, alpha );

								}

							}

						}

					}

				}

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var wu=new Ve,$d=new Ve,Jd=new N,Tu=new N,Si=new N,Kd=[new N,new N,new N,new N],Qd=[new N,new N,new N,new N],Ya=[new N,new N,new N,new N,new N,new N,new N,new N],zs=2,IS=.1,Au=class extends Pr{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(zs+1).fill(0),this._cascadeData=[],this._viewportCount=zs,this._frameExtents.set(2,1);for(let e=0;e<zs;e++)this._cameras.push(new fi),this._matrices.push(new Ve),this._frustums.push(new ts),this._cascadeData.push(new yt);for(;this._viewports.length<zs;)this._viewports.push(new yt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),s=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let p=0;p<zs;p++)this._viewports[p].set(p+i,s,1-2*i,1-2*s);let r=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*s),l=Math.min(r,a),o=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(o.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let p=1;p<zs;p++){let g=p/zs,v=c+(h-c)*g,b=c>0?c*Math.pow(h/c,g):v;u[p]=(v+b)*.5}u[zs]=h,Jd.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Tu.set(0,1,0),Math.abs(Tu.dot(Jd))>.99&&Tu.set(0,0,1),wu.lookAt(Si.set(0,0,0),Jd,Tu),$d.copy(wu).transpose().multiply(t.matrixWorld);let f=t.reversedDepth?1:t.coordinateSystem===$s?0:-1,d=t.projectionMatrixInverse,m=-1/0;for(let p=0;p<4;p++){let g=p===0||p===1?1:-1,v=p===0||p===3?1:-1,b=Kd[p].set(g,v,f).applyMatrix4(d),w=Qd[p];t.isPerspectiveCamera===!0?w.copy(b).multiplyScalar(h/c):w.set(b.x,b.y,-h),b.applyMatrix4($d),w.applyMatrix4($d),m=Math.max(m,b.z,w.z)}m+=h;let _=o.near;for(let p=0;p<zs;p++){let g=p===0?u[0]:this._cascadeData[p-1].z,v=u[p+1],b=v-IS*(v-u[p]);this._cascadeData[p].set(p===0?-1e10:g,v,b,0);let w=(g-c)/(h-c),M=(v-c)/(h-c);Si.set(0,0,0);for(let T=0;T<4;T++)Ya[T*2].lerpVectors(Kd[T],Qd[T],w),Ya[T*2+1].lerpVectors(Kd[T],Qd[T],M),Si.add(Ya[T*2]).add(Ya[T*2+1]);Si.multiplyScalar(1/8);let y=0,x=1/0;for(let T=0;T<8;T++)y=Math.max(y,Ya[T].distanceToSquared(Si)),x=Math.min(x,Ya[T].z);let S=Math.sqrt(y);if(l>1){S/=1-1/l;let T=2*S/r,C=2*S/a;Si.x=Math.round(Si.x/T)*T,Si.y=Math.round(Si.y/C)*C}Si.z=m+_,Si.applyMatrix4(wu);let I=this._cameras[p];I.position.copy(Si),I.quaternion.setFromRotationMatrix(wu),I.left=-S,I.right=S,I.top=S,I.bottom=-S,I.near=_,I.far=m-x+2*_,I.coordinateSystem=o.coordinateSystem,I._reversedDepth=o.reversedDepth,I.updateProjectionMatrix(),I.updateMatrixWorld(),this._updateMatrix(I,this._matrices[p],this._frustums[p],this._viewports[p])}}};var Ru=class extends Ss{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var Za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},PS=new fi(-1,1,1,-1,0,1),jd=class extends nt{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},LS=new jd,rr=class{constructor(e){this._mesh=new Qe(LS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $a=class extends mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bi.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bl=class extends mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cu=class extends mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Iu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $a(Za),this.copyPass.material.blending=Es,this.timer=new nl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Bl!==void 0&&(a instanceof Bl?i=!0:a instanceof Cu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pu=class extends mi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Fg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ja=class n extends mi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new Ee(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(r,a,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Zt(r,a,{type:ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Zt(r,a,{type:ln,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let l=Fg;this.highPassUniforms=Bi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bi.clone(Za.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,premultipliedAlpha:!0,blending:Dr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ee,this._oldClearAlpha=1,this._basic=new ci,this._fsQuad=new rr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],o=a+1<e?t[a+1]:0,c=l+o;s.push((a*l+(a+1)*o)/c),r.push(c)}return new $t({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ja.BlurDirectionX=new ne(1,0);Ja.BlurDirectionY=new ne(0,1);var Ol={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lu=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Bi.clone(Ol.uniforms),this.material=new Ia({name:Ol.name,uniforms:this.uniforms,vertexShader:Ol.vertexShader,fragmentShader:Ol.fragmentShader}),this._fsQuad=new rr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ye={},Yi=new N,Ka=(n,e,t)=>(t=we((t-n)/(e-n),0,1),t*t*(3-2*t));function Bg(n,e){let t=Ye.sky=new Fl;t.scale.setScalar(4e4),e.add(t);let i=t.material.uniforms;t.material.fragmentShader=t.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( min(texColor * hell, vec3(60.)), 1.0 );").replace("void main() {",`uniform float hell;
void main() {`),i.hell=Ye.hell={value:.2},i.rayleigh.value=1.1,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.78,i.cloudCoverage.value=.42,i.cloudDensity.value=.45;let s=Ye.sonne=new Ru(16777215,3);s.castShadow=!0,s.shadow.mapSize.set(Ce.schatten,Ce.schatten),s.shadow.camera.far=Ce.schattenWeit,s.shadow.bias=-25e-5,s.shadow.normalBias=.05,s.shadow.radius=2,e.add(s),Ye.hemi=new Ir(12571886,7039570,.35),e.add(Ye.hemi),e.fog=new Ao(12110040,Ce.nebel),Ye.pm=new Ba(n),Ye.szene=new es,Ye.envZeit=-9;let r=900,a=new Float32Array(r*3);for(let c=0;c<r;c++)Yi.randomDirection(),Yi.y=Math.abs(Yi.y)*.98+.02,Yi.normalize().multiplyScalar(7e3),a.set([Yi.x,Yi.y,Yi.z],c*3);Ye.sterne=new Er(new nt().setAttribute("position",new ft(a,3)),new Ta({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),Ye.sterne.frustumCulled=!1,e.add(Ye.sterne);let l=Ce.name==="tief"?900:3200,o=new Float32Array(l*6);for(let c=0;c<l;c++){let h=Math.random()*40,u=Math.random()*18,f=Math.random()*40;o.set([h,u,f,h,u+.55,f],c*6)}Ye.regen=new Sr(new nt().setAttribute("position",new ft(o,3)),new $t({transparent:!0,depthWrite:!1,uniforms:{z:Mt.zeit,c:{value:new N},a:{value:0}},vertexShader:"uniform float z; uniform vec3 c; void main(){ vec3 p=position; p.y=mod(p.y-z*13.,18.); vec3 b=vec3(mod(p.x-c.x,40.)-20.,p.y-7.,mod(p.z-c.z,40.)-20.); gl_Position=projectionMatrix*viewMatrix*vec4(b+c,1.); }",fragmentShader:"uniform float a; void main(){ gl_FragColor=vec4(.75,.82,.9,a*.32); }"})),Ye.regen.frustumCulled=!1,Ye.regen.visible=!1,e.add(Ye.regen)}function Og(n,e,t,i){let s=j.zeit,r=(s-13.2)/24*Math.PI*2,a=.33,l=.83,o=Math.asin(Math.sin(l)*Math.sin(a)+Math.cos(l)*Math.cos(a)*Math.cos(r)),c=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(l)-Math.tan(a)*Math.cos(l));Yi.set(-Math.sin(c)*Math.cos(o),Math.sin(o),Math.cos(c)*Math.cos(o));let h=Yi.y,u=Ka(-.08,.16,h),f=1-Ka(-.1,.1,h);Mt.nacht.value=f,Ye.tag=u;let d=j.regen,m=Ye.sky.material.uniforms;m.sunPosition.value.copy(Yi),m.time.value=j.t,m.cloudCoverage.value=Be(.42,.95,d),m.cloudDensity.value=Be(.42,.9,d),Ye.sky.position.copy(t.position),Ye.sterne.position.copy(t.position),Ye.sterne.material.opacity=f*.9*(1-d);let _=Ye.sonne;h>-.03?(_.position.copy(Yi),_.position.y<.05&&(_.position.y=.05),_.color.setRGB(1,Be(.62,.955,Ka(0,.45,h)),Be(.32,.87,Ka(0,.5,h))),_.intensity=Be(0,4.7,Ka(-.03,.22,h))*(1-d*.82)):(_.position.set(.35,.75,-.4),_.color.setRGB(.55,.68,1),_.intensity=1*f*(1-d*.6)),Ye.hemi.intensity=Be(.45,.42,u),Ye.hemi.color.setRGB(Be(.3,.75,u),Be(.42,.84,u),Be(.75,.95,u));let p=Ka(.3,0,Math.abs(h))*(1-d);if(e.fog.color.setRGB(Be(.012,Be(.56,.86,p),u),Be(.018,Be(.67,.64,p),u),Be(.04,Be(.82,.5,p),u)).multiplyScalar(Be(1,.62,d)),e.fog.density=Ce.nebel*Be(1,3.4,d),Ye.regen&&(Ye.regen.visible=d>.05&&!j.innen,Ye.regen.material.uniforms.a.value=d,Ye.regen.material.uniforms.c.value.copy(t.position)),Mt.nass.value=Be(Mt.nass.value,d>.1?1:0,n*.15),Math.abs(s-Ye.envZeit)>.12||Math.abs(d-(Ye.envR??-1))>.1){Ye.envZeit=s,Ye.envR=d;let v=Ye.sky.position.clone();Ye.sky.position.set(0,0,0),m.showSunDisc.value=0,Ye.szene.add(Ye.sky);let b=Ye.env;Ye.env=Ye.pm.fromScene(Ye.szene,0,.1,9e4),e.add(Ye.sky),Ye.sky.position.copy(v),m.showSunDisc.value=1,e.environment=Ye.env.texture,b?.dispose()}e.environmentIntensity=Be(.9,1.35,u)*Be(1,.8,d),i.toneMappingExposure=Be(1.15,.58,u);let g=globalThis.__d;g&&(g.hell&&(Ye.hell.value=g.hell),Ye.bloom&&g.bl&&(Ye.bloom.threshold=g.bl),e.environmentIntensity*=g.env??1,i.toneMappingExposure*=g.exp??1,_.intensity*=g.sun??1,Ye.hemi.intensity*=g.hemi??1,e.fog.color.multiplyScalar(g.fog??1),e.fog.density*=g.dicht??1)}function kg(n,e,t){if(!Ce.bloom)return null;let i=new Zt(innerWidth,innerHeight,{type:ln,samples:Ce.msaa}),s=new Iu(n,i);s.addPass(new Pu(e,t));let r=[];return Ce.ao&&r.push(import("three/addons/postprocessing/GTAOPass.js").then(({GTAOPass:a})=>{let l=new a(e,t,innerWidth,innerHeight);l.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1,scale:1.2,samples:10}),l.blendIntensity=.85,s.insertPass(l,1)}).catch(()=>{})),s.addPass(Ye.bloom=new Ja(new ne(innerWidth/2,innerHeight/2),.12,.5,2.2)),s.addPass(new Lu),s.addPass(Ye.farb=new $a({uniforms:{tDiffuse:{value:null},tot:{value:0},treff:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float tot,treff; varying vec2 v; void main(){ vec3 c=texture2D(tDiffuse,v).rgb; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.09-tot); c=mix(c,c*c*(3.-2.*c),.22); float d=distance(v,vec2(.5)); c*=1.-.32*smoothstep(.45,.85,d); c=mix(c,vec3(.55,.02,.02),treff*smoothstep(.25,.8,d)); gl_FragColor=vec4(c,1.); }"})),s}var Hg=Ce.name==="tief"?350:1400,Wr,DS=0,Du=[],Zi;function Gg(n){let e=new nt;for(let[s,r]of[["position",3],["vel",3],["far",4],["dat",4]])e.setAttribute(s,new ft(new Float32Array(Hg*r),r).setUsage(vl));e.attributes.dat.array.fill(-99);let t=Pn(In(64,64,s=>{let r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64)}));Wr=new Er(e,new $t({uniforms:{t:{value:t},z:Mt.zeit,h:{value:innerHeight},tag:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 vel; attribute vec4 far; attribute vec4 dat; uniform float z,h; varying vec4 vF; void main(){ float a=z-dat.x,l=a/dat.y; if(l<0.||l>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;} vec3 p=position+vel*(1.-exp(-a*1.5))/1.5+vec3(0.,dat.w*a*a*.5,0.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(300.,dat.z*(.5+l*1.6)*h/-m.z); vF=vec4(far.rgb,far.a*(1.-l)*min(1.,l*12.+.3)); }",fragmentShader:"uniform sampler2D t; uniform float tag; varying vec4 vF; void main(){ vec4 c=texture2D(t,gl_PointCoord); gl_FragColor=vec4(vF.rgb*(max(max(vF.r,vF.g),vF.b)>1.?1.:tag),vF.a*c.a); }"})),Wr.frustumCulled=!1,Wr.renderOrder=5,n.add(Wr);let i=new Js({color:16769696,transparent:!0,opacity:.8});for(let s=0;s<12;s++){let r=new wa(new nt().setAttribute("position",new ft(new Float32Array(6),3)),i);r.frustumCulled=!1,r.visible=!1,n.add(r),Du.push(r)}Zi=new ns(16756832,0,26,1.6),n.add(Zi)}function Us(n,e,t,i={}){let s=Wr.geometry.attributes;for(let r=0;r<(i.n||1);r++){let a=DS++%Hg,l=i.s||1;s.position.setXYZ(a,n,e,t),s.vel.setXYZ(a,(i.vx||0)+(Math.random()-.5)*l,(i.vy||0)+(Math.random()-.2)*l,(i.vz||0)+(Math.random()-.5)*l),s.far.setXYZW(a,...i.c||[.5,.5,.5],i.a??.5),s.dat.setXYZW(a,Mt.zeit.value,(i.t||1)*(.7+Math.random()*.6),i.g||.3,i.f||0)}for(let r of["position","vel","far","dat"])s[r].needsUpdate=!0}var un={rauch:(n,e,t,i=1)=>Us(n,e,t,{c:[.16,.16,.17],a:.5,t:2.6,g:1.1*i,vy:1.6,s:.7}),feuer:(n,e,t,i=1)=>Us(n,e,t,{c:[4,1.5,.3],a:.8,t:.55,g:.7*i,vy:1.8,s:1}),funken:(n,e,t,i=6)=>Us(n,e,t,{n:i,c:[5,3,1],a:1,t:.35,g:.05,s:7,f:-9}),staub:(n,e,t,i=[.55,.5,.42],s=1)=>Us(n,e,t,{n:s,c:i,a:.3,t:1.1,g:.6,s:.9,vy:.4}),blut:(n,e,t)=>Us(n,e,t,{n:7,c:[.35,.01,.01],a:.85,t:.5,g:.09,s:2.6,f:-9}),reifen:(n,e,t)=>Us(n,e,t,{c:[.72,.72,.74],a:.22,t:1.3,g:.75,s:.8,vy:.5}),knall:(n,e,t)=>{Us(n,e+.8,t,{n:26,c:[5,1.8,.35],a:.95,t:.8,g:2.2,s:9,vy:2}),Us(n,e+1,t,{n:24,c:[.12,.12,.12],a:.7,t:3.6,g:3,s:5,vy:2.6}),un.funken(n,e+1,t,40),Zi.position.set(n,e+2,t),Zi.intensity=900,Zi.userData.k=3.5},blitz:(n,e,t)=>{Zi.position.set(n,e,t),Zi.intensity=60,Zi.userData.k=30,Us(n,e,t,{c:[6,4,1.6],a:1,t:.05,g:.22,s:.1})},spur:(n,e)=>{let t=Du.find(s=>!s.visible)||Du[0],i=t.geometry.attributes.position;i.setXYZ(0,n.x,n.y,n.z),i.setXYZ(1,e.x,e.y,e.z),i.needsUpdate=!0,t.visible=!0,t.userData.t=.06},takt(n,e){Wr.material.uniforms.tag.value=e,Wr.material.uniforms.h.value=innerHeight*.9,Zi.intensity>.01&&(Zi.intensity*=Math.exp(-n*(Zi.userData.k||10)));for(let t of Du)t.visible&&(t.userData.t-=n)<0&&(t.visible=!1)}};function ep(n,e){let t=new xn(1,1,1,28,1,!0).translate(0,.5,0),i=Pn(In(8,128,r=>{let a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,.9)"),r.fillStyle=a,r.fillRect(0,0,8,128)})),s=new Qe(t,new ci({map:i,color:e,transparent:!0,side:Ot,depthWrite:!1,fog:!1,opacity:.75}));return s.renderOrder=4,n.add(s),s}var Fs=[],cs,hs,Qa,ja,Bs=5,Ei=7.6,Dn=2.3,Xr=.36,wi={N:Bs,WL:Ei,B:Dn,BODEN:Xr};function $i(n,e={}){n=we(n,0,Qa-.01);let t=0,i=hs.length-1;for(;i-t>1;){let r=t+i>>1;hs[r]<=n?t=r:i=r}let s=(n-hs[t])/(hs[i]-hs[t]||1);return e.x=Be(cs[t][0],cs[i][0],s),e.z=Be(cs[t][1],cs[i][1],s),e.y=ot(e.x,e.z),e}function NS(n){let e=[],t=n===0?1:n===Bs-1?-1:0,i=Ei-.35,s=i/2,r=new Set,a=[1.7,-1.7];for(let l of[1,-1]){let o=l*Dn/2,c=-s,h=[];for(let u of[...a].sort((f,d)=>f-d))h.push([c,u-.68]),c=u+.68;h.push([c,s]);for(let[u,f]of h)e.push(Te(.06,.72,f-u,o,.66,(u+f)/2,"gruen"),Te(.05,.3,f-u,o,2.55,(u+f)/2,"gruen"),Te(.055,.08,f-u,o,1.06,(u+f)/2,"schwarz")),e.push(Te(.06,1.35,.07,o,1.74,u+.035,"schwarz"),Te(.06,1.35,.07,o,1.74,f-.035,"schwarz"));for(let u of a)e.push(Te(.06,.35,1.36,o,2.53,u,"schwarz"));e.push(Te(.08,.26,i-.8,l*(Dn/2-.08),.3,0,"schwarz"))}e.push(Te(Dn-.04,.08,i,0,Xr-.04,0,"boden"),Te(Dn,.1,i,0,2.76,0,"innen"),Te(Dn-.35,.32,i-1.4,0,2.96,0,"grau"),Te(1.4,.3,2,0,.2,0,"dunkel")),e.push(Te(.1,.04,i-.5,.55,2.69,0,"weiss"),Te(.1,.04,i-.5,-.55,2.69,0,"weiss"));for(let l of t?[0*t,-2.9*t]:[2.95,0,-2.95])for(let o of[.78,-.78])e.push(Te(.46,.09,.44,o,Xr+.44,l,"polster"),Te(.46,.62,.08,o,Xr+.8,l-.24,"polster"),Te(.36,.4,.34,o,Xr+.2,l,"grau"));for(let l of[.95,-.95])for(let o of[.52,-.52])e.push(Te(.035,2.3,.035,o,1.54,l,"stange"));for(let l of[.52,-.52])e.push(Te(.03,.03,i-.8,l,2.3,0,"stange"));if(t){let l=t*s;e.push(Te(Dn,.78,.5,0,.68,l+t*.22,"gruen"),Te(Dn-.1,.3,.5,0,2.55,l+t*.1,"gruen"),Te(Dn-.3,.2,.04,0,2.5,l+t*.37,"anzeige"),Te(1.9,.1,.08,0,.45,l+t*.5,"schwarz"));for(let o of[.85,-.85])e.push(Te(.34,.12,.05,o,.82,l+t*.48,t>0?"schein":"rueck"),Te(.08,1.4,.1,o*1.3,1.75,l+t*.3,"schwarz"));e.push(Te(Dn-.1,2,.05,0,1.6,l-t*.95,"grau"))}else for(let l of[1,-1])for(let o of[1,-1])e.push(Te(.04,2.35,.4,o*(Dn/2-.06),1.55,l*(s+.17),"schwarz"));return t||e.push(Te(Dn-.2,.05,Ei,0,2.74,0,"schwarz"),Te(1.6,.05,Ei,0,Xr-.03,0,"boden")),n===2&&e.push(Te(.06,1.5,.06,0,3.75,.4,"schwarz",0,.7),Te(1.6,.06,.1,0,4.4,.95,"schwarz")),ii(e)}var zS=new st({color:10467003,roughness:.04,metalness:.3,transparent:!0,opacity:.28,side:Ot,depthWrite:!1});function US(n){let e=[],t=(Ei-.35)/2;for(let s of[1,-1]){let r=-t;for(let a of[-1.7,1.7])e.push(new Rn(a-.68-r,1.35).rotateY(Math.PI/2).translate(s*Dn/2,1.74,(r+a-.68)/2)),r=a+.68;e.push(new Rn(t-r,1.35).rotateY(Math.PI/2).translate(s*Dn/2,1.74,(r+t)/2))}let i=n===0?1:n===Bs-1?-1:0;return i&&e.push(new Rn(Dn-.1,1.42).rotateX(i>0?-.12:.12).translate(0,1.76,i*(t+.36))),ii(e)}function Xg(n,e){cs=ye.tram.pfad,hs=[0];for(let S=1;S<cs.length;S++)hs.push(hs[S-1]+Math.hypot(cs[S][0]-cs[S-1][0],cs[S][1]-cs[S-1][1]));Qa=hs[hs.length-1],ja=ye.tram.halt;let t=[],i=[],s=new Rn(.64,2);for(let S=0;S<Bs;S++)t.push(NS(S)),Rl(t[S],1).setXYZW(0,.8,0,0,0),i.push(US(S));let r=e,a=new st({color:1915445,roughness:.1,metalness:.4,transparent:!0,opacity:.55,side:Ot}),l=Ce.name==="tief"?2:3;for(let S=0;S<l;S++){let I={s:250+S*Qa/l,v:0,halt:0,tuer:0,w:[],art:"tram",T:null,x:0,z:0,k:S};for(let T=0;T<Bs;T++){let C=new sn,L=new on(t[T],r,1);L.setMatrixAt(0,new Ve),L.setColorAt(0,new Ee("#fff")),L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1;let P=new Qe(i[T],zS);P.renderOrder=3,C.add(L,P),C.tueren=[];for(let U of[1,-1])for(let F of[1.7,-1.7])for(let H of[1,-1]){let k=new Qe(s,a);k.rotation.y=Math.PI/2,k.position.set(U*(Dn/2+.02),1.36,F+H*.33),k.userData={x:U,z:F+H*.33,e:H},C.add(k),C.tueren.push(k)}n.add(C),I.w.push(C)}Fs.push(I)}let o=[],c=[],h=-20;for(let S=5;S<Qa;S+=4){let I=$i(S),T=$i(S+4);if(c.push(I.x,I.y+5.4,I.z,T.x,T.y+5.4,T.z),S<Qa/2&&S-h>32){h=S;let C=T.x-I.x,L=T.z-I.z,P=Math.hypot(C,L)||1;for(let U of[3.2,5.2,7,-3.2,-5.5]){let F=I.x-L/P*U,H=I.z+C/P*U,k=ye.M[(H+2500|0)*5600+(F+2800|0)];if(k===2||k===3||k===10){o.push([F,H,Math.atan2(I.x-F,I.z-H),Math.abs(U)]);break}}}}let u=new nt;u.setAttribute("position",new Fe(c,3));let f=new Sr(u,new Js({color:2236962}));f.frustumCulled=!1,n.add(f),ye.gruppe.add(f);let d=new st({color:7304824,roughness:.6,metalness:.5}),m=new on(new xn(.075,.11,6.6,10).translate(0,3.3,0),d,o.length),_=new on(new Ut(.05,.05,1).translate(0,5.7,.5),d,o.length),p=new Ve,g=new Bt,v=new N(0,1,0),b=new N;o.forEach((S,I)=>{b.set(S[0],ot(S[0],S[1]),S[1]),g.setFromAxisAngle(v,S[2]),m.setMatrixAt(I,p.compose(b,g,new N(1,1,1))),_.setMatrixAt(I,p.compose(b,g,new N(1,1,S[3]))),Tl({x:S[0],z:S[1],r:.14,fest:!0})}),m.castShadow=!0,m.frustumCulled=_.frustumCulled=!1,ye.gruppe.add(m,_);let w=[],M=[];for(let S of ye.tram.gleise){let I=[];for(let T=1;T<S.length;T++){let C=Math.hypot(S[T][0]-S[T-1][0],S[T][1]-S[T-1][1]),L=Math.max(1,Math.ceil(C/1.25));for(let P=T>1?1:0;P<=L;P++)I.push([Be(S[T-1][0],S[T][0],P/L),Be(S[T-1][1],S[T][1],P/L)])}for(let T of[-.5,.5]){let C=w.length/3;I.forEach((L,P)=>{let U=I[Math.max(0,P-1)],F=I[Math.min(I.length-1,P+1)],H=F[0]-U[0],k=F[1]-U[1],$=Math.hypot(H,k)||1;for(let G of[-.035,.035]){let q=L[0]-k/$*(T+G),ae=L[1]+H/$*(T+G);w.push(q,ot(q,ae)+.022,ae)}if(P){let G=C+P*2;M.push(G-2,G-1,G,G,G-1,G+1)}})}}let y=new nt;y.setAttribute("position",new Fe(w,3)),y.setAttribute("normal",new Fe(w.map((S,I)=>I%3===1?1:0),3)),y.setIndex(M);let x=new Qe(y,new st({color:11843514,roughness:.28,metalness:.9,side:Ot,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6}));x.receiveShadow=!0,x.frustumCulled=!1,ye.gruppe.add(x);for(let[S,I]of ja){let T=$i(I),C=$i(I+3),L=C.x-T.x,P=C.z-T.z,U=Math.hypot(L,P)||1,F=T.x-P/U*2.5,H=T.z+L/U*2.5,k=Pn(In(512,128,(q,ae,ce)=>{q.fillStyle="#0c7a43",q.fillRect(0,0,ae,ce),q.fillStyle="#fff",q.fillRect(0,0,100,ce),q.fillStyle="#0c7a43",q.font="bold 92px Arial",q.textAlign="center",q.textBaseline="middle",q.fillText("6",50,68),q.fillStyle="#fff",q.font=`bold ${S.length>13?44:56}px Arial`,q.textAlign="left",q.fillText(S,118,68,380)})),$=new Qe(new Ut(1.9,.48,.05),new st({map:k,roughness:.5,emissiveMap:k,emissive:16777215,emissiveIntensity:.12}));$.position.set(F,ot(F,H)+2.5,H),$.rotation.y=Math.atan2(L,P);let G=new Qe(new xn(.04,.04,2.8),new st({color:7829367,metalness:.6,roughness:.4}));G.position.set(F,ot(F,H)+1.4,H),ye.gruppe.add($,G),Tl({x:F,z:H,r:.1,fest:!0})}}var Vg={},Wg={},FS="";function qg(n,e,t,i){for(let s of Fs){let r=null;for(let[o,c]of ja){let h=c-s.s;h>-.6&&(!r||h<r.d)&&s.letzter!==o+c&&(r={d:h,n:o,s:c})}if(s.halt>0){s.halt-=n,s.v=0;let o=s.halt>1.4;if(s.tuer=we(s.tuer+(o?1.1:-1.1)*n,0,1),s.halt<=0&&(s.tuer=0,We.tramGlocke(s.x,s.z),s===i)){let c=ja.findIndex(u=>u[0]+u[1]===s.letzter),h=ja[c+1];h&&h[0]!==ja[c][0]&&(FS=h[0],setTimeout(()=>We.sprich("N\xE4chster Halt: "+(/Dorf|Kirche|Ziegelei|Lindenplatz/.test(h[0])?"Allschwil ":"")+h[0]),2500))}}else{s.tuer=0;let o=12.5,c=$i(s.s+4,Vg),h=$i(s.s+16,Wg),u=$i(s.s+28,{}),f=Math.abs((Math.atan2(u.x-h.x,u.z-h.z)-Math.atan2(h.x-c.x,h.z-c.z)+9.4248)%6.2832-3.1416);o=Math.min(o,Be(12.5,4,we(f/.7,0,1))),r&&(o=Math.min(o,Math.sqrt(Math.max(0,2*1.1*r.d))));let d=1e9,m=$i(s.s+2,{}),_=(h.x-c.x)/12,p=(h.z-c.z)/12;if(Math.hypot(e.x-m.x,e.z-m.z)<60)for(let g of t){let v=g.x-m.x,b=g.z-m.z,w=v*_+b*p,M=Math.abs(v*p-b*_);w>-.5&&w<26&&M<1.5+(g.T?.75:0)&&(d=Math.min(d,w))}d<24&&(o=Math.min(o,Math.sqrt(Math.max(0,6*(d-3)))),s.v<1&&d<5&&(s.kl=(s.kl||0)+n)>2.4&&(s.kl=0,We.tramGlocke(s.x,s.z)));for(let g of Fs)if(g!==s){let v=g.s-s.s;v>0&&v<75&&(o=Math.min(o,Math.max(0,v-48)*.5))}s.v+=we(o-s.v,-3.2*n,1.1*n),s.s+=s.v*n,r&&r.d<.35&&s.v<.8&&(s.halt=11,s.letzter=r.n+r.s,s.haltName=r.n,s.v=0,We.tuer(s.x,s.z),s===i&&We.sprich((/Dorf/.test(r.n)?"Endstation. Bitte alle aussteigen. ":"")+r.n)),s.s>Qa-2&&(s.s=Bs*Ei+2,s.letzter=null)}let a=$i(s.s,{});s.x=a.x,s.z=a.z;let l=Math.hypot(a.x-e.x,a.z-e.z)>(Ce.name==="tief"?350:1100);for(let o=0;o<Bs;o++){let c=s.w[o];c.visible=!l;let h=$i(s.s-o*Ei,Vg),u=$i(s.s-(o+1)*Ei,Wg);c.position.set((h.x+u.x)/2,(h.y+u.y)/2+.02,(h.z+u.z)/2),c.h=Math.atan2(h.x-u.x,h.z-u.z),c.rotation.set(0,c.h,0),c.rotateX(-Math.atan2(h.y-u.y,Ei));for(let f of c.tueren)f.position.z=f.userData.z+f.userData.e*s.tuer*.6*(f.userData.x<0?1:0),f.position.x=f.userData.x*(Dn/2+(s.tuer>.02&&f.userData.x<0?.07:.02))}}}function Yg(){let n=[];for(let e of Fs)for(let t of e.w)if(t.visible)for(let i of[-2.4,2.4])n.push({x:t.position.x+Math.sin(t.h)*i,z:t.position.z+Math.cos(t.h)*i,r:1.25,art:"tram",v:e.v,h:t.h});return n}function tp(n,e,t=2.2){for(let i of Fs)if(!(i.halt<1.6||i.tuer<.5))for(let s=0;s<Bs;s++){let r=i.w[s];for(let a of[1.7,-1.7]){let l=-(Dn/2+.5),o=r.position.x+Math.cos(r.h)*l+Math.sin(r.h)*a,c=r.position.z-Math.sin(r.h)*l+Math.cos(r.h)*a;if(Math.hypot(n-o,e-c)<t)return{t:i,i:s,q:a,wx:o,wz:c}}}return null}function np(n,e,t,i){let s=we(Math.floor(e/Ei),0,Bs-1),r=n.w[s],a=Ei/2-(e-s*Ei);return i.set(t,Xr,a).applyEuler(r.rotation).add(r.position),r.h}var BS={bakery:["B\xE4ckerei","theke",[["Gipfeli",2,12],["Sandwich",8,35],["Kaffee",5,15]]],supermarket:["Supermarkt","markt",[["Rivella",2,12],["Bircherm\xFCesli",5,30],["Cervelat",3,22]]],convenience:["Laden","markt",[["Eistee",3,12],["Sandwich",7,32]]],restaurant:["Restaurant","gast",[["Cordon bleu",32,100],["R\xF6sti",19,70],["Mineral",5,10]]],cafe:["Caf\xE9","gast",[["Kaffee",5,15],["Kuchen",7,30]]],bar:["Bar","gast",[["Ueli Bier",6,10],["N\xFCssli",4,8]]],imbiss:["Imbiss","theke",[["D\xF6ner",11,60],["Pommes",7,35]]],apotheke:["Apotheke","theke",[["Verband",15,60],["Schmerzmittel",9,40]]],hairdresser:["Coiffeur","coiffeur",[["Haarschnitt",45,20]]],bank:["Bank","bank",[]],butcher:["Metzgerei","theke",[["Fleischk\xE4se",6,40],["Landj\xE4ger",4,20]]],kiosk:["Kiosk","markt",[["K\xE4gi fret",2,10],["Energydrink",4,20]]],sports:["Sport","markt",[["Schutzweste",250,0,"weste"],["Pistole + 60 Schuss",400,0,"pistole"],["Munition (60)",60,0,"muni"]]],hardware:["Fachgesch\xE4ft","markt",[["MP + 120 Schuss",900,0,"mp"],["Munition (60)",60,0,"muni"]]],car:["Garage","garage",[["Auto reparieren",120,0,"repariere"]]]},Nu=n=>BS[n]||["Laden","markt",[["Kleinigkeit",5,5]]],fn=(n,e=.7,t=0)=>new st({color:n,roughness:e,metalness:t}),eo,lt={figuren:[],x:0,z:0},Zg=(n,e,t="#23282b",i=512,s=128)=>Pn(In(i,s,r=>{r.fillStyle=t,r.fillRect(0,0,i,s),r.fillStyle="#fff",r.font=`bold ${e?58:66}px Arial`,r.textAlign="center",r.textBaseline="middle",eu(r,n,i/2,e?s*.4:s/2+3,i-40),e&&(r.font="28px Arial",r.globalAlpha=.75,r.fillText(e,i/2,s*.8))}));function $g(n,e){sp();let[t,i,s]=Nu(e.a),r=new sn,a=Rs(Math.abs(e.x*13+e.z*7)|0),l=i==="markt"&&e.a==="supermarket"?20:9+a()*3,o=i==="markt"&&e.a==="supermarket"?16:7.5+a()*2.5,c=3.1;eo=r;let h=[],u=a()*360,f=fn(new Ee().setHSL(u/360,.12,.82),.95),d=new Ee().setHSL(u/360,.32,.3),m=(C,L,P,U,F,H,k,$)=>{let G=new Qe(new Ut(C,L,P),k);return G.position.set(U,F,H),G.castShadow=G.receiveShadow=!0,r.add(G),$&&h.push([U-C/2,U+C/2,H-P/2,H+P/2]),G},_=Pn(In(512,512,C=>{C.fillStyle="#8d8a83",C.fillRect(0,0,512,512);let L=i==="gast"||i==="coiffeur";for(let P=0;P<8;P++)for(let U=0;U<8;U++){let F=a()*14;C.fillStyle=L?`rgb(${138+F*2},${100+F*1.5},${64+F})`:`rgb(${188+F},${186+F},${180+F})`,L?C.fillRect(P*64,0,63,512):C.fillRect(P*64,U*64,63,63)}}));_.wrapS=_.wrapT=Di,_.repeat.set(l/4,o/4),m(l,.1,o,0,-.05,0,new st({map:_,roughness:.35})),m(l,.1,o,0,c+.05,0,fn("#f1efe9",.95)).castShadow=!1;for(let[C,L,P,U]of[[l,.1,0,-o/2],[.1,o,-l/2,0],[.1,o,l/2,0]])m(C,c,L,P,c/2,U,f);let p=new st({color:12375260,emissive:11127e3,emissiveIntensity:.75,roughness:.1});m(l,.5,.1,0,.25,o/2,f),m(l,.6,.1,0,c-.3,o/2,f);for(let C of[1,-1])m(l/2-.75,2,.04,C*(l/4+.37),1.5,o/2,p);m(1.4,2.5,.05,0,1.25,o/2-.02,new st({color:2830902,roughness:.3,metalness:.5})),m(1.1,2.1,.06,0,1.2,o/2-.03,p);let g=new Qe(new Rn(Math.min(5,l*.55),1),new st({map:Zg(e.n||t,t,"#"+d.getHexString()),roughness:.5}));g.position.set(0,2.55,-o/2+.07),r.add(g);let v=["#9c5148","#c9a458","#6f8a6c","#61788f","#8d7a94","#ddd3bd","#b98458","#5a5551","#eee8da","#cfd4cf","#a8885e","#e3d6b5"],b=[],w=(C,L,P,U,F=1.9)=>{let H=new sn,k=fn("#c9cbc8",.5,.3),$=(q,ae,ce,Xe,Z,fe,Ie)=>{let ke=new Qe(new Ut(q,ae,ce),Ie);ke.position.set(Xe,Z,fe),ke.castShadow=ke.receiveShadow=!0,H.add(ke)};$(P,F,.06,0,F/2,0,k);for(let q=0;q<4;q++)$(P,.03,.8,0,.15+q*F/4.3,0,k);H.position.set(C,0,L),H.rotation.y=U,r.add(H);for(let q=0;q<4;q++)for(let ae of[1,-1])for(let ce=-P/2+.12;ce<P/2-.05;ce+=.16){let Xe=.16+a()*.14;b.push([C+Math.cos(U)*ce+Math.sin(U)*ae*.22,.17+q*F/4.3+Xe/2,L-Math.sin(U)*ce+Math.cos(U)*ae*.22,Xe,U,v[a()*12|0]])}let G=Math.abs(Math.cos(U))>.5;h.push(G?[C-P/2,C+P/2,L-.42,L+.42]:[C-.42,C+.42,L-P/2,L+P/2])},M=(C,L,P=fn(d,.5))=>{m(C,1,.7,0,.5,L,P,1),m(C+.1,.05,.8,0,1.03,L,fn("#ded9cd",.3));let U=m(C*.6,.4,.5,-C*.15,1.25,L,new st({color:13624554,transparent:!0,opacity:.25,roughness:.05}));U.castShadow=!1;for(let F=0;F<10;F++){let H=new Qe(new Xo(.07,8,6),fn(e.a==="butcher"?"#9c4038":e.a==="apotheke"?"#e9f0ee":"#c98b45",.8));H.scale.set(1.5,.7,1),H.position.set(-C*.4+F*C*.055,1.12,L),r.add(H)}m(.4,.3,.3,C*.35,1.2,L,fn("#222",.4))},y=[0,-o/2+1];if(i==="markt"){let C=e.a==="supermarket";for(let L=0;L<(C?5:2);L++)w(C?-6.5+L*2.9:-1.6+L*3.2,C?-2:-.2,C?8:3.6,Math.PI/2);w(-l/2+.5,0,o-2,Math.PI/2),m(2.2,1,.7,l/2-2,.5,o/2-2.4,fn(d,.5),1),y[0]=l/2-2,y[1]=o/2-3.3}else if(i==="theke")M(l*.62,-o/2+2),w(0,-o/2+.45,l*.6,0,2),m(.7,.75,.7,-l/2+1.2,.37,1.5,fn("#8a6a4a"),1),y[1]=-o/2+1.35;else if(i==="gast"){m(l*.5,1.1,.6,-l*.2,.55,-o/2+1.7,fn("#4b3423",.5),1),w(-l*.2,-o/2+.45,l*.45,0,2.1),y[0]=-l*.2;for(let C=0;C<3;C++)for(let L=0;L<2;L++){let P=-l/2+1.7+C*(l-3.4)/2,U=-o/2+4+L*(o-6);if(!(Math.abs(P)<.9&&L)){m(.95,.05,.95,P,.74,U,fn("#7a5435",.45),1),m(.1,.72,.1,P,.36,U,fn("#333"));for(let F of[1,-1])m(.42,.05,.42,P+F*.8,.45,U,fn("#5a3d28")),m(.05,.5,.42,P+F*1,.7,U,fn("#5a3d28"));a()<.55&&lt.figuren.push([P+.8,U,-Math.PI/2,OS(a),"sitz"])}}}else if(i==="coiffeur"){for(let C=0;C<3;C++){let L=-o/2+1.6+C*2.1;m(.04,1.3,.9,l/2-.08,1.6,L,new st({color:14674156,metalness:1,roughness:.04})),m(.4,.06,1,l/2-.3,.85,L,fn("#eee",.3)),m(.6,.5,.6,l/2-1.3,.45,L,fn("#1d1d1f",.4),1),m(.12,.7,.55,l/2-1.62,.95,L,fn("#1d1d1f",.4))}M(2,-o/2+1.8)}else i==="bank"?(M(l*.6,-o/2+2,fn("#2f4858",.4)),m(.7,1.7,.6,-l/2+.5,.85,1,fn("#39566a",.4,.3),1),m(.4,.3,.02,-l/2+.82,1.3,1,p)):i==="garage"&&(m(2,.15,4.6,-l/2+2,.9,0,fn("#c0392b",.4,.4),1),w(l/2-.5,0,o-2,Math.PI/2),M(1.8,-o/2+1.7));if(b.length){let C=new on(new Ut(.12,1,.2),fn("#fff",.6),b.length),L=new Ve,P=new Bt,U=new N(0,1,0),F=new Ee;b.forEach((H,k)=>{L.compose(new N(H[0],H[1],H[2]),P.setFromAxisAngle(U,H[4]),new N(1,H[3],1)),C.setMatrixAt(k,L),C.setColorAt(k,F.set(H[5]))}),r.add(C)}for(let C=0;C<4;C++){let L=(C%2?1:-1)*l/4,P=(C<2?1:-1)*o/4,U=m(1.2,.04,.3,L,c-.02,P,new ci({color:16774882}));U.castShadow=!1}let x=new ns(16773336,26,30,1.6),S=new ns(16773336,20,30,1.6);x.position.set(-l/5,c-.4,0),S.position.set(l/4,c-.4,o/5),x.castShadow=Ce.name!=="tief",x.shadow.mapSize.set(1024,1024),x.shadow.bias=-.003,r.add(x,S,new Ir(16775146,10129280,1.3));let I=new qi(e.a==="bakery"||e.a==="butcher"||e.a==="imbiss"?"Chef_Female_01":e.a==="apotheke"?"Medical_Female_02":a()<.5?"Female_Adult_02":"Business_Male_03");I.x=y[0],I.z=y[1],I.h=0,I.verk=!0,I.spiel("steh",0);let T=lt.figuren.map(([C,L,P,U,F])=>{let H=new qi(U);return Object.assign(H,{x:C,z:L,h:P}),H.spiel(F,0),H});lt.figuren=[I,...T];for(let C of lt.figuren)C.art="fest",C.y=0;return lt.B=l,lt.T=o,lt.k=h,lt.l=e,lt.waren=s,lt.typ=t,lt.kp=y,lt.g=r,n.add(r),lt}var OS=n=>["Male_Adult_02","Female_Adult_01","Male_Adult_06","Female_Adult_13","Male_Adult_14"][n()*5|0];function sp(){eo&&(eo.parent?.remove(eo),eo.traverse(n=>{n.geometry?.dispose(),n.material?.map&&n.material.map.dispose(),n.material?.dispose?.()}),eo=null);for(let n of lt.figuren)n.weg?.();lt.figuren=[]}function Jg(n,e){n.x=Math.max(-lt.B/2+e+.05,Math.min(lt.B/2-e-.05,n.x)),n.z=Math.max(-lt.T/2+e+.05,Math.min(lt.T/2-e-.05,n.z));for(let[t,i,s,r]of lt.k){let a=Math.max(t,Math.min(i,n.x)),l=Math.max(s,Math.min(r,n.z)),o=n.x-a,c=n.z-l,h=Math.hypot(o,c);h<e&&(h>1e-5?(n.x=a+o/h*e,n.z=l+c/h*e):n.z=r+e)}}var ip=new Map;function Kg(n){for(let e of ye.laeden){let t=Math.hypot(e.x-n.x,e.z-n.z),i=ip.get(e);if(t<170&&!i){let s=Zg(e.n||Nu(e.a)[0],null,["#23282b","#5b2020","#1f4032","#24364f","#5a4a1f"][(Math.abs(e.x)|0)%5]),r=Math.min(5.2,1.6+(e.n||"Laden").length*.19),a=new Qe(new Ut(r,r*.25>.8?.8:r*.25,.09),new st({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.18,roughness:.4}));a.position.set(e.x+e.nx*.1,e.yb+Math.max(e.fh*.92,e.y-e.yb+2.5),e.z+e.nz*.1),a.rotation.y=Math.atan2(e.nx,e.nz),a.castShadow=!0,ye.gruppe.add(a),ip.set(e,a)}else t>230&&i&&(ye.gruppe.remove(i),i.material.map.dispose(),i.material.dispose(),i.geometry.dispose(),ip.delete(e))}}var Oe=n=>document.querySelector(n),dn={},Ft={dx:0,dy:0,l:!1,r:!1},Yr={x:0,y:0},At={karte:!1,blips:[],route:[],ziel:null},qr,Jn=Ce.name==="tief"?.4:.6;function jg(){let n=5600*Jn|0,e=5e3*Jn|0;qr=document.createElement("canvas"),qr.width=n,qr.height=e;let t=qr.getContext("2d"),i=[[58,66,66],[92,101,104],[92,101,104],[62,84,62],[74,88,58],[38,66,46],[44,88,112],[128,126,118],[104,98,82],[60,130,160],[78,84,84]],s=t.createImageData(n,e);for(let r=0;r<e;r++)for(let a=0;a<n;a++){let l=i[ye.M[(r/Jn|0)*5600+(a/Jn|0)]]||i[0],o=(r*n+a)*4;s.data[o]=l[0],s.data[o+1]=l[1],s.data[o+2]=l[2],s.data[o+3]=255}t.putImageData(s,0,0),t.lineCap=t.lineJoin="round";for(let r of[0,1])for(let a of Xa)a.c>5&&r||(t.strokeStyle=r?a.c<=1?"#e8d9a8":a.c===2?"#dcdcd4":"#b9bfbf":a.c>5?"#8a8672":"#20282b",t.lineWidth=Math.max(a.c>5?.8:1.6,a.w*Jn*(r?.9:1.25)),t.beginPath(),a.p.forEach(([l,o],c)=>t[c?"lineTo":"moveTo"]((l+2800)*Jn,(o+2500)*Jn)),t.stroke());t.strokeStyle="#4fb27b",t.lineWidth=1.6;for(let r of ye.tram.gleise)t.beginPath(),r.forEach(([a,l],o)=>t[o?"lineTo":"moveTo"]((a+2800)*Jn,(l+2500)*Jn)),t.stroke();t.strokeStyle="#ffd65a",t.setLineDash([9,7]),t.lineWidth=2,t.beginPath(),ye.grenze.forEach(([r,a],l)=>t[l?"lineTo":"moveTo"]((r+2800)*Jn,(a+2500)*Jn)),t.closePath(),t.stroke(),At.kb=qr}var kS={spieler:"#fff",ev9:"#4a90ff",polizei:"#ff5147",laden:"#e8c25a",auftrag:"#ffd65a",ziel:"#c77dff",tram:"#4fd08a"};function rp(n,e,t,i,s){n.fillStyle=kS[e.art]||e.f||"#fff",n.strokeStyle="#000b",n.lineWidth=2,n.beginPath(),e.art==="laden"?n.rect(t-3*s,i-3*s,6*s,6*s):n.arc(t,i,(e.art==="polizei"?5:6.5)*s,0,7),n.fill(),n.stroke(),e.s&&(n.fillStyle="#111",n.font=`bold ${10*s}px Arial`,n.textAlign="center",n.textBaseline="middle",n.fillText(e.s,t,i+.5))}function ex(n,e,t,i,s){let r=Oe("#radar canvas"),a=r.getContext("2d"),l=r.width,o=r.height,c=1/(.42+we(s/45,0,1)*.45);a.fillStyle="#33403a",a.fillRect(0,0,l,o),a.save(),a.translate(l/2,o*.62),a.rotate(t+Math.PI),a.scale(c,c),a.translate(-n,-e),a.imageSmoothingEnabled=!0;let h=260,u=(n-h+2800)*Jn,f=(e-h+2500)*Jn;a.drawImage(qr,u,f,2*h*Jn,2*h*Jn,n-h,e-h,2*h,2*h),At.route.length&&(a.strokeStyle="#b36bff",a.lineWidth=6,a.lineJoin="round",a.beginPath(),At.route.forEach((b,w)=>a[w?"lineTo":"moveTo"](b[0],b[1])),a.stroke()),a.restore();let d=Math.cos(t+Math.PI),m=Math.sin(t+Math.PI);for(let b of At.blips){let w=(b.x-n)*c,M=(b.z-e)*c,y=w*d-M*m,x=w*m+M*d,S=b.art!=="laden"&&b.art!=="tram",I=we(y,-l/2+12,l/2-12),T=we(x,-o*.62+12,o*.38-12);(I!==y||T!==x)&&!S||rp(a,b,I+l/2,T+o*.62,1.5)}a.save(),a.translate(l/2,o*.62),a.rotate(en(t-i)),a.fillStyle="#fff",a.strokeStyle="#000",a.lineWidth=2,a.beginPath(),a.moveTo(0,-13),a.lineTo(9,10),a.lineTo(0,5),a.lineTo(-9,10),a.closePath(),a.fill(),a.stroke(),a.restore();let _=t+Math.PI,p=Math.sin(_)*1,g=-Math.cos(_),v=Math.min((l/2-14)/Math.abs(p||1e-6),(g<0?o*.62-14:o*.38-14)/Math.abs(g||1e-6));a.fillStyle="#0009",a.beginPath(),a.arc(l/2+p*v,o*.62+g*v,12,0,7),a.fill(),a.fillStyle="#fff",a.font="bold 16px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("N",l/2+p*v,o*.62+g*v+1)}var Tt={x:0,z:0,m:.35},to={x:0,z:0,h:0};function zu(n){to=n,At.karte=!0,Tt.x=n.x,Tt.z=n.z,Tt.m=Math.max(.5,innerWidth/2600),Oe("#kartef").classList.remove("weg"),document.exitPointerLock?.(),Zr()}function Uu(){At.karte=!1,Oe("#kartef").classList.add("weg")}function Zr(){let n=Oe("#kartef canvas"),e=Math.min(devicePixelRatio,2);n.width=innerWidth*e,n.height=innerHeight*e;let t=n.getContext("2d");t.scale(e,e),t.fillStyle="#1a2226",t.fillRect(0,0,innerWidth,innerHeight),t.save(),t.translate(innerWidth/2,innerHeight/2),t.scale(Tt.m,Tt.m),t.translate(-Tt.x,-Tt.z),t.drawImage(qr,-2800,-2500,5600,5e3),At.route.length&&(t.strokeStyle="#b36bff",t.lineWidth=6/Tt.m,t.beginPath(),At.route.forEach((r,a)=>t[a?"lineTo":"moveTo"](r[0],r[1])),t.stroke()),t.restore();let i=r=>innerWidth/2+(r-Tt.x)*Tt.m,s=r=>innerHeight/2+(r-Tt.z)*Tt.m;if(Tt.m>.8){t.font="600 12px system-ui",t.textAlign="center",t.fillStyle="#fff",t.strokeStyle="#000c",t.lineWidth=3;let r=new Set;for(let a of Xa){let l=ye.netz.names[a.nm];if(!l||a.c>4||r.has(l)||a.L<40)continue;let o=a.p[a.p.length>>1],c=a.p[(a.p.length>>1)-1],h=i((o[0]+c[0])/2),u=s((o[1]+c[1])/2);if(h<0||u<0||h>innerWidth||u>innerHeight)continue;r.add(l);let f=Math.atan2(o[1]-c[1],o[0]-c[0]);Math.abs(f)>1.57&&(f+=3.1416),t.save(),t.translate(h,u),t.rotate(f),t.strokeText(l,0,4),t.fillText(l,0,4),t.restore()}}for(let r of ye.laeden){let a=i(r.x),l=s(r.z);if(Tt.m<.6)break;rp(t,{art:"laden"},a,l,1),Tt.m>1.6&&(t.font="11px system-ui",t.fillStyle="#ffe9ae",t.textAlign="left",t.fillText(r.n,a+7,l))}for(let r of At.blips)r.art!=="laden"&&rp(t,r,i(r.x),s(r.z),1.2);t.save(),t.translate(i(to.x),s(to.z)),t.rotate(Math.PI-to.h),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=2,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore()}function kl(n,e,t){At.ziel={x:n,z:e,name:t},At.route=Vr(to.x,to.z,n,e)}function tx(n){let e=Oe("#tipp");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}var Qg;function $r(n,e="#fff",t=2600){let i=Oe("#gross");i.textContent=n,i.style.color=e,i.classList.add("an"),clearTimeout(Qg),Qg=setTimeout(()=>i.classList.remove("an"),t)}function Hl(n){let e=Oe("#ziel");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}function nx(n){let e=Oe("#c");addEventListener("keydown",u=>{if(u.target.tagName==="INPUT"){u.key==="Enter"&&u.target.id==="adr"&&Oe("#adrz").click();return}let f=u.code;["Space","ArrowUp","ArrowDown","Tab"].includes(f)&&u.preventDefault(),dn[f]||(dn[f]=!0,n.taste(f))}),addEventListener("keyup",u=>{dn[u.code]=!1}),addEventListener("blur",()=>{for(let u in dn)dn[u]=!1;Ft.l=Ft.r=!1}),e.addEventListener("mousedown",u=>{Yn||!document.pointerLockElement&&(e.requestPointerLock?.()?.catch?.(()=>{}),!j.param.has("test"))||(u.button===0&&(Ft.l=!0,n.klick()),u.button===2&&(Ft.r=!0))}),addEventListener("mouseup",u=>{u.button===0&&(Ft.l=!1),u.button===2&&(Ft.r=!1)}),addEventListener("contextmenu",u=>u.preventDefault()),addEventListener("mousemove",u=>{document.pointerLockElement&&(Ft.dx+=we(u.movementX,-200,200),Ft.dy+=we(u.movementY,-200,200))}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&!At.karte&&!j.shop&&!j.pause&&!Yn&&n.pause()}),addEventListener("wheel",u=>{At.karte?t(u.deltaY<0?1.18:1/1.18,u.clientX,u.clientY):n.rad(Math.sign(u.deltaY))},{passive:!0});let t=(u,f,d)=>{let m=Tt.x+(f-innerWidth/2)/Tt.m,_=Tt.z+(d-innerHeight/2)/Tt.m;Tt.m=we(Tt.m*u,.15,6),Tt.x=m-(f-innerWidth/2)/Tt.m,Tt.z=_-(d-innerHeight/2)/Tt.m,Zr()},i=Oe("#kartef canvas"),s=new Map,r=0,a=0;i.addEventListener("pointerdown",u=>{s.set(u.pointerId,[u.clientX,u.clientY]),r=0,a=0,i.setPointerCapture(u.pointerId)}),i.addEventListener("pointermove",u=>{let f=s.get(u.pointerId);if(!f)return;let d=u.clientX-f[0],m=u.clientY-f[1];if(s.set(u.pointerId,[u.clientX,u.clientY]),r+=Math.abs(d)+Math.abs(m),s.size===1)Tt.x-=d/Tt.m,Tt.z-=m/Tt.m,Zr();else{let[_,p]=[...s.values()],g=Math.hypot(_[0]-p[0],_[1]-p[1]);a&&t(g/a,(_[0]+p[0])/2,(_[1]+p[1])/2),a=g}});let l=u=>{s.delete(u.pointerId)&&r<6&&u.type==="pointerup"&&(kl(Tt.x+(u.clientX-innerWidth/2)/Tt.m,Tt.z+(u.clientY-innerHeight/2)/Tt.m),We.klick(),Zr())};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),Oe("#kzu").onclick=()=>n.karteZu();let o=Oe("#adrl"),c=Oe("#adr"),h=u=>{let f=u.trim().toLowerCase().match(/^(.*?)\s*(\d+\w*)?$/);if(!f)return;let d=ye.adr.s.findIndex(_=>_.toLowerCase()===f[1]),m=d>=0?d:ye.adr.s.findIndex(_=>_.toLowerCase().startsWith(f[1]));if(!(m<0||!f[1]))return ye.adr.a.find(_=>_[0]===m&&(!f[2]||_[1].toLowerCase()===f[2]))||ye.adr.a.find(_=>_[0]===m)};if(c.oninput=()=>{let u=c.value.toLowerCase();o.innerHTML=u.length>1?ye.adr.s.filter(f=>f.toLowerCase().includes(u)).slice(0,14).map(f=>`<option>${f}</option>`).join(""):""},Oe("#adrz").onclick=()=>{let u=h(c.value);u?(kl(u[2],u[3],ye.adr.s[u[0]]+" "+u[1]),Tt.x=u[2],Tt.z=u[3],Tt.m=1.8,Zr()):(c.value="",c.placeholder="Nicht gefunden")},Oe("#adrs").onclick=()=>{let u=h(c.value),f=u?{x:u[2],z:u[3]}:At.ziel;f&&n.sprung(f.x,f.z)},Yn||j.param.has("touch")){document.body.classList.add("touch");let u=Oe("#touch"),f=document.createElement("div");f.id="stick",f.innerHTML="<i></i>",u.append(f);let d=null,m=y=>{let x=f.getBoundingClientRect(),S=(y.clientX-x.left-64)/52,I=(y.clientY-x.top-64)/52,T=Math.hypot(S,I);T>1&&(S/=T,I/=T),Yr.x=S,Yr.y=I,f.firstChild.style.transform=`translate(${S*39}px,${I*39}px)`};f.addEventListener("pointerdown",y=>{d=y.pointerId,f.setPointerCapture(d),m(y)}),f.addEventListener("pointermove",y=>{y.pointerId===d&&m(y)});let _=()=>{d=null,Yr.x=Yr.y=0,f.firstChild.style.transform=""};f.addEventListener("pointerup",_),f.addEventListener("pointercancel",_);let p=(y,x,S,I,T)=>{let C=document.createElement("button");C.className="tk",C.textContent=y,C.style.right=`calc(${x}px + env(safe-area-inset-right))`,C.style.bottom=S+"px",C.addEventListener("pointerdown",P=>{P.preventDefault(),P.stopPropagation(),T==="l"?(Ft.l=!0,n.klick()):T==="r"?Ft.r=!Ft.r:(dn[I]=!0,n.taste(I))});let L=()=>{T==="l"?Ft.l=!1:T||(dn[I]=!1)};return C.addEventListener("pointerup",L),C.addEventListener("pointercancel",L),u.append(C),C};p("Ein / Aus",20,104,"KeyF"),p("Aktion",20,24,"","l"),p("Sprung",96,24,"Space"),p("Ziel",96,104,"","r"),p("Tempo",172,24,"ShiftLeft"),p("Waffe",172,104,"KeyQ");let g=(y,x,S)=>{let I=p(y,x,0,S);I.style.bottom="auto",I.style.top="14px",I.style.width=I.style.height="50px",I.style.fontSize="11px"};g("Karte",160,"KeyM"),g("EV9",218,"KeyE"),g("Pause",276,"Escape"),g("Kamera",334,"KeyC");let v=null,b,w;e.addEventListener("pointerdown",y=>{v===null&&(v=y.pointerId,b=y.clientX,w=y.clientY)}),e.addEventListener("pointermove",y=>{y.pointerId===v&&(Ft.dx+=(y.clientX-b)*2.3,Ft.dy+=(y.clientY-w)*2.3,b=y.clientX,w=y.clientY)});let M=y=>{y.pointerId===v&&(v=null)};e.addEventListener("pointerup",M),e.addEventListener("pointercancel",M)}}var En=new Kh({canvas:Oe("#c"),antialias:!Ce.bloom&&!Yn,powerPreference:"high-performance"});En.shadowMap.enabled=!0;En.shadowMap.type=Lr;En.toneMapping=zr;En.setPixelRatio(Math.min(devicePixelRatio,Yn?1.5:2)*Ce.pr);En.setSize(innerWidth,innerHeight,!1);En.info.autoReset=!0;var Nn=new es,jr=new es;jr.background=new Ee("#1a1c1d");var Nt=new zn(62,innerWidth/innerHeight,.12,14e3);Nn.add(ye.gruppe);var gi,Gl=(n,e)=>{Oe("#ladebalken i").style.width=n*100+"%",e&&(Oe("#ladetext").textContent=e)},E={x:0,z:0,y:0,h:0,vy:0,v:0,zust:"fuss",auto:null,f:null,waffe:0,hat:[1,1,0],mag:[0,12,30],mun:[0,60,0],lade:0,schuss:0,schlag:0,weste:0,ist:"spieler",art:"spieler",luft:!1,sitz:!1},Vt=0,lr=.16,up=1,no=0,Wl=9,an,qu=[{n:"F\xE4uste"},{n:"Pistole",mag:12,takt:.24,schaden:34,streu:.006},{n:"MP",mag:30,takt:.085,schaden:21,streu:.02}],ar=JSON.parse(localStorage.getItem("aw_stand")||"null"),fs=0,Jt=0,Jr=0,Fu=0,us=[],ai=[],ap=0,Vu={S:E,G:j,taste:dn,autos:bt,leute:rn,trams:Fs,W:ye,ui:At,cam:Nt,renderer:En,szene:Nn,fx:un,get stern(){return Jt},verbrechen:Hs,get ev9(){return an},einsteigen:cx,setz:Qr,betreten:hx,aktion:gp,neustart:dx,auftragStart:vx,AUF:()=>ea,auf:()=>It,menu:ta,karteAuf:zu,zielSetzen:kl,zustand:()=>({z:E.zust,x:E.x|0,z_:E.z|0,geld:j.geld,leben:j.leben|0,stern:Jt,tipp:Oe("#tipp").textContent,ziel:Oe("#ziel").textContent,ort:Oe("#ort").textContent}),kam:(n,e,t)=>{Vt=n,lr=e,t&&(up=t),Wl=0},schiessen:xp,tick:null,get cops(){return us},get polA(){return ai}};window.__s=Vu;function Qr(n,e,t){E.x=n,E.z=e,E.y=ot(n,e),t!==void 0&&(E.h=t,Vt=t)}function Hs(n){fs=Math.min(6,fs+n);let e=Math.min(5,Math.floor(fs));e>Jt&&(Jt=e,Jr=0)}function lx(n=3.6){let e,t=n;for(let i of bt){if(i.wrack||i.brennt||Math.abs(i.y-E.y)>2)continue;let s=Math.sin(i.h),r=Math.cos(i.h),a=E.x-i.x,l=E.z-i.z,o=Math.max(0,Math.abs(a*s+l*r)-i.T.L/2),c=Math.max(0,Math.abs(a*r-l*s)-i.T.B/2),h=Math.hypot(o,c);h<t&&(t=h,e=i)}return e}function cx(n){if(n.art==="ki"||n.art==="polizei"){Hs(n.polizei?2:1);let e=new qi(ei(["Male_Adult_02","Female_Adult_05","Male_Adult_14","Female_Adult_15"]));Object.assign(e,{art:"passant",x:n.x+Math.cos(n.h)*1.9,z:n.z-Math.sin(n.h)*1.9,angst:9,vx_:Math.cos(n.h),vz_:-Math.sin(n.h),v:0,tempo:1.3,pfad:[],pause:0,s:1,geld:40});let t=Xn(e.x,e.z);e.kante=[t?t.k:n.kante[0],1],e.y=ot(e.x,e.z),rn.push(e),We.schrei(e.x,e.z,e.frau),ai=ai.filter(i=>i!==n)}n.art="spieler",n.lose=0,n.behalten=!0,n.sirene=0,n.polizei=!1,E.auto=n,E.zust="auto",E.f.g.visible=!1,We.geraeusch(.12,700,200,.3),Vt=n.h,Ft.r=!1}function pp(){let n=E.auto,e=Math.hypot(n.vx,n.vz),t={x:n.x+Math.cos(n.h)*(n.T.B/2+.55),z:n.z-Math.sin(n.h)*(n.T.B/2+.55)};n.art="park",n.behalten=n===an,n.licht=0,n.brems=0,E.auto=null,E.zust="fuss",Object.assign(E,t),E.y=Math.max(ot(t.x,t.z),n.y),E.h=n.h,E.f.g.visible=!0,E.v=0,Ul(E,0,0,.01),We.geraeusch(.12,700,200,.3),e>8&&ks(e*2.2,"sturz")}function hx(n){j.innen=n,$g(jr,n),E.aussen={x:n.x+n.nx*1.1,z:n.z+n.nz*1.1},E.zust="innen",E.x=0,E.z=lt.T/2-.9,E.y=0,E.h=Vt=Math.PI,lr=.12,jr.add(E.f.g),Ft.r=!1,We.piep(1400,.3,.08),setTimeout(()=>We.piep(1100,.4,.08),160)}function mp(){let n=E.aussen;Nn.add(E.f.g),j.innen=null,E.zust="fuss";let e=lt.l;Qr(n.x,n.z,Math.atan2(e.nx,e.nz)),sp(),Wu()}function HS(){j.shop=!0,document.exitPointerLock?.();let n=lt.l;Oe("#sname").textContent=n.n||lt.typ,Oe("#szeit").textContent=(n.zeit?"Echte \xD6ffnungszeiten: "+n.zeit+". ":"")+"Guthaben: "+Math.round(j.geld)+" Franken";let e=Oe("#waren");e.innerHTML="";for(let[t,i,s,r]of lt.waren){let a=document.createElement("button");a.innerHTML=`<span>${t}</span><b>${i} Fr.</b>`,a.onclick=()=>{if(j.geld<i){Oe("#szeit").textContent="Zu wenig Geld.";return}j.geld-=i,We.geld(),s&&(j.leben=Math.min(100,j.leben+s)),r==="weste"&&(E.weste=100),r==="pistole"&&(E.hat[1]=1,E.mun[1]+=60),r==="mp"&&(E.hat[2]=1,E.mun[2]+=120),r==="muni"&&(E.mun[1]+=60,E.hat[2]&&(E.mun[2]+=60)),r==="repariere"&&an&&(an.leben=100,an.brennt=0),Oe("#szeit").textContent="Danke! Guthaben: "+Math.round(j.geld)+" Franken"},e.append(a)}lt.l.a==="bank"&&!lt.waren.length&&(e.innerHTML="<p>Guten Tag. Heute nur Auskunft am Schalter.</p>"),Oe("#shop").classList.remove("weg")}function Wu(){j.shop=!1,Oe("#shop").classList.add("weg")}function ix(){let n=lt.figuren[0];if(!n||n.raub||n.tot)return;n.raub=!0;let e=120+Math.random()*380|0;j.geld+=e,We.geld(),Hs(2),We.schrei(void 0,0,n.frau),$r("+"+e+" Fr.","#8fd694",1500)}function gp(){if(E.zust==="auto")return pp();if(E.zust==="innen"){if(E.z>lt.T/2-1.6&&Math.abs(E.x)<1.3)return mp();let i=lt.kp;return Math.hypot(E.x-i[0],E.z-i[1])<3?HS():void 0}if(E.zust==="tram"){let i=E.tram;if(i.halt>1.5&&i.tuer>.4){np(i,E.tl,-(wi.B/2+.9),rt),E.zust="fuss",E.x=rt.x,E.z=rt.z,E.y=ot(rt.x,rt.z),E.sitz=!1,E.tram=null;return}if(E.sitz=!E.sitz,E.sitz){let s=null,r=9;for(let a=0;a<wi.N;a++)for(let l of a===0?[0,-2.9]:a===wi.N-1?[0,2.9]:[2.95,0,-2.95]){let o=a*wi.WL+wi.WL/2-l,c=Math.abs(o-E.tl);c<r&&(r=c,s=o)}E.tl=s,E.tq=E.tq>=0?.42:-.42}return}if(E.zust!=="fuss")return;let n=tp(E.x,E.z);if(n){E.zust="tram",E.tram=n.t,E.tl=n.i*wi.WL+wi.WL/2-n.q,E.tq=-.5,E.sitz=!1,We.sprich("Linie 6");return}let e=ux();if(e)return hx(e);let t=lx();if(t)return cx(t);if(It===null){let i=ea.find(s=>Math.hypot(s.x-E.x,s.z-E.z)<2.6);i&&vx(i)}}var ux=()=>ye.laeden.find(n=>Math.abs(n.x+n.nx*.8-E.x)<1.9&&Math.abs(n.z+n.nz*.8-E.z)<1.9);function Xu(){if(E.zust==="auto"&&E.auto===an||E.zust!=="fuss")return;let n=Xn(E.x+Math.sin(Vt)*9,E.z+Math.cos(Vt)*9,t=>t.auto&&!t.tun,3);if(!n)return;if(an){let t=bt.indexOf(an);t>=0&&bt.splice(t,1)}let e=n.k.ow?0:Math.min(n.k.w/2-1.1,2.6);an=Dl("ev9",n.x-Math.cos(n.h)*e,n.z+Math.sin(n.h)*e,n.h,{c:bg,behalten:!0}),We.piep(1500,.1,.1),setTimeout(()=>We.piep(1900,.12,.1),130)}var rt=new N,Bn=new N,io=new N,si=new N,Ou,fp;function ks(n,e){if(E.zust!=="tot"){if(E.weste>0){let t=Math.min(E.weste,n*.7);E.weste-=t,n-=t}j.leben-=n,E.tr=1,j.leben<=0&&fx()}}function fx(n){if(E.zust!=="tot"){if(E.zust==="auto"){let e=E.auto;n||(E.f.g.visible=!1),e.art="park",e.behalten=e===an,E.auto=null}E.zust==="innen"&&mp(),E.zust="tot",E.totT=4.2,n||E.f.stirb(1),$r(n?"ERWISCHT":"ERLEDIGT",n?"#7fb4ff":"#ff5147",3800),We.schlecht(),ql(!1,!0)}}function dx(){j.leben=100,E.weste=0,j.geld=Math.max(0,Math.round(j.geld*.9)),fs=Jt=0;for(let n of us)n.weg(),rn.splice(rn.indexOf(n),1);us=[];for(let n of ai){let e=bt.indexOf(n);e>=0&&n.art!=="spieler"&&bt.splice(e,1)}ai=[],E.f.weg(),E.f=new qi(Su),E.zust="fuss",Qr(..._x,0),_p(),an?.wrack&&(an=null),Xu()}function px(n,e,t,i,s){let r=du(n.x,n.y,n.z,e.x,e.y,e.z,t),a=r.d,l=r.wand?"wand":null,o;for(let c of[...rn,...i?[]:[E]]){if(c.tot||c.zust&&c.zust!=="fuss")continue;let h=c.x-n.x,u=c.z-n.z,f=e.x*e.x+e.z*e.z,d=(h*e.x+u*e.z)/(f||1);if(d<.1||d>a)continue;let m=n.x+e.x*d-c.x,_=n.z+e.z*d-c.z,p=n.y+e.y*d-c.y;m*m+_*_<.085&&p>0&&p<1.88&&(a=d,l="figur",o=c,E.kopf=p>1.52)}for(let c of bt){if(c===E.auto&&i)continue;let h=Math.sin(c.h),u=Math.cos(c.h),f=n.x-c.x,d=n.z-c.z,m=f*u-d*h,_=f*h+d*u,p=e.x*u-e.z*h,g=e.x*h+e.z*u,v=n.y-c.y,b=0,w=a;for(let[M,y,x,S]of[[m,p,-c.T.B/2,c.T.B/2],[_,g,-c.T.L/2,c.T.L/2],[v,e.y,.2,c.T.H]]){if(Math.abs(y)<1e-6){(M<x||M>S)&&(w=-1);continue}let I=(x-M)/y,T=(S-M)/y;I>T&&([I,T]=[T,I]),b=Math.max(b,I),w=Math.min(w,T)}b<w&&b<a&&w>0&&(a=b,l="auto",o=c)}return{d:a,was:l,wer:o,wand:r.wand}}function xp(){let n=qu[E.waffe];if(E.schuss>0||E.lade>0)return;if(E.waffe===0){if(E.zust!=="fuss"&&E.zust!=="innen")return;E.schuss=.55,E.schlag=.42;let i=E.zust==="innen"?lt.figuren:rn;setTimeout(()=>{for(let s of i){let r=s.x-E.x,a=s.z-E.z,l=Math.hypot(r,a);if(!s.tot&&l<1.5&&(r*Math.sin(E.h)+a*Math.cos(E.h))/l>.45){if(We.schlag(s.x,s.z),E.zust==="innen"){s.leben-=34,s.leben<=0&&s.stirb(1),s.verk&&ix();return}gx(s,34,1);break}}},170);return}if(E.mag[E.waffe]<=0){We.leer(),E.schuss=.25,xx();return}if(E.mag[E.waffe]--,E.schuss=n.takt,E.rueck=1,Nt.getWorldDirection(si),E.zust==="innen"){E.f.hand(rt),un.blitz(0,-50,0),We.schuss();for(let i of lt.figuren){let s=i.x-Nt.position.x,r=i.z-Nt.position.z,a=s*si.x+r*si.z;if(a>0&&Math.hypot(Nt.position.x+si.x*a-i.x,Nt.position.z+si.z*a-i.z)<.32&&!i.tot){i.leben-=n.schaden*1.5,i.leben<=0&&i.stirb(1);break}}ix();return}si.x+=(Math.random()-.5)*n.streu*2,si.y+=(Math.random()-.5)*n.streu*2,si.z+=(Math.random()-.5)*n.streu*2,si.normalize(),E.zust==="auto"?rt.set(E.auto.x+Math.cos(E.auto.h)*1.1,E.auto.y+1.2,E.auto.z-Math.sin(E.auto.h)*1.1):E.f.hand(rt);let e=Math.max(0,(E.x-Nt.position.x)*si.x+(E.z-Nt.position.z)*si.z);Bn.copy(Nt.position).addScaledVector(si,e*.9);let t=px(Bn,si,220,!0);io.copy(Bn).addScaledVector(si,t.d),un.blitz(rt.x,rt.y+.05,rt.z),un.spur(rt,io),We.schuss(),zl(E.x,E.z,55),fs<1&&rn.some(i=>!i.tot&&Math.hypot(i.x-E.x,i.z-E.z)<45)&&Hs(.35),mx(t,io,n.schaden)}function mx(n,e,t,i){n.was==="figur"?(un.blut(e.x,e.y,e.z),n.wer===E?ks(t,"schuss"):i||gx(n.wer,E.kopf?120:t)):n.was==="auto"?(un.funken(e.x,e.y,e.z,5),i&&n.wer.polizei||ls(n.wer,t*.28),n.wer===E.auto&&i&&ks(t*.25),!i&&n.wer.art==="ki"&&(n.wer.panik=8),We.piep(900,.08,.08,"triangle",e.x,e.z,300)):n.was&&un.staub(e.x,e.y,e.z,n.wand==="boden"?[.4,.36,.28]:[.72,.7,.66],4)}function gx(n,e,t){n.leben-=e,zl(n.x,n.z,28),n.leben<=0?(n.stirb(Math.random()<.5?1:-1),Hs(n.art==="polizist"||n.cop?1.5:1),n.geld&&(j.geld+=n.geld,n.geld=0)):(Hs(n.art==="polizist"?1:.34),t&&n.art==="passant"&&n.mut>.72&&(n.angst=0))}function xx(){let n=qu[E.waffe];!n.mag||E.lade>0||E.mag[E.waffe]>=n.mag||E.mun[E.waffe]<=0||(E.lade=1.25,We.laden())}function _p(){Ou.visible=E.waffe===1,fp.visible=E.waffe===2}function op(n){E.hat[n]&&(E.waffe=n,E.lade=0,_p(),We.klick())}Hr.explosion=n=>{un.knall(n.x,n.y,n.z);for(let s of rn){let r=Math.hypot(s.x-n.x,s.z-n.z);!s.tot&&r<7.5&&(s.wurf=[(s.x-n.x)*1.4,(s.z-n.z)*1.4,5],s.stirb(1))}for(let s of bt){let r=Math.hypot(s.x-n.x,s.z-n.z);s!==n&&r<9&&(ls(s,90*(1-r/9)),s.vx+=(s.x-n.x)/r*5,s.vz+=(s.z-n.z)/r*5,s.lose=2)}let e=E.auto?E.auto.x:E.x,t=E.auto?E.auto.z:E.z,i=Math.hypot(e-n.x,t-n.z);E.auto===n?ks(250):i<9&&E.zust!=="innen"&&ks(90*(1-i/9)),Os=Math.max(Os,1-i/60),zl(n.x,n.z,70),i<70&&Hs(.8)};var Os=0;Hr.crash=(n,e,t)=>{n===E.auto&&(Os=Math.max(Os,we(e/30,0,.8)),un.funken(n.x+Math.sin(n.h)*2,n.y+.6,n.z+Math.cos(n.h)*2,8),e>13&&ks((e-13)*1.6),t?.polizei&&Hs(1))};function GS(n){let e=E.auto?E.auto.x:E.x,t=E.auto?E.auto.z:E.z;if(fs<1&&Jt===0&&(fs=Math.max(0,fs-n*.02)),Oe("#sterne").classList.toggle("such",Jr>4),Jt>0){let i=!1;for(let s of[...ai,...us]){if(s.tot||s.wrack)continue;let r=Math.hypot(s.x-e,s.z-t);if(r<75&&E.zust!=="innen"){let a=1/r;if(r<12||du(s.x,s.y+1.5,s.z,(e-s.x)*a,(E.y+1.2-s.y-1.5)*a,(t-s.z)*a,r).d>r-2){i=!0;break}}}if(Jr=i?0:Jr+n*(ai.some(s=>Math.hypot(s.x-e,s.z-t)<110)?1:.4),Jr>14+Jt*5&&(Jt=0,fs=0,Jr=0,We.gut(),$r("Abgeh\xE4ngt","#8fd694",1800),It?.typ==="flucht"&&ql(!0)),ap-=n,ap<=0&&ai.filter(s=>!s.wrack).length<Math.min(Jt+(Jt>2?1:0),Ce.name==="tief"?3:6)){ap=4-Jt*.4;for(let s=0;s<12;s++){let r=Math.random()*6.28,a=95+Math.random()*60,l=Xn(e+Math.cos(r)*a,t+Math.sin(r)*a,o=>o.auto&&o.c<=3&&!o.tun,2);if(l&&Math.hypot(l.x-e,l.z-t)>75){let o=Vr(l.x,l.z,e,t),c=o.find(u=>Math.hypot(u[0]-l.x,u[1]-l.z)>5);if(!c)continue;let h=Dl("polizei",l.x,l.z,Math.atan2(c[0]-l.x,c[1]-l.z),{c:"#f2f3f3",art:"polizei",polizei:!0,sirene:1,behalten:!0,besatz:(Jt>2,2)});ai.push(h);break}}}}for(let i=ai.length-1;i>=0;i--){let s=ai[i],r=Math.hypot(s.x-e,s.z-t);if(s.wrack||Jt===0&&r>130||r>330){if(s.behalten=!1,!s.wrack){let a=bt.indexOf(s);a>=0&&bt.splice(a,1)}ai.splice(i,1);continue}if(s.art==="polizei"){if(Jt===0){s.sirene=0,Gr(s,qa(s)<9?.4:0,Math.sin(j.t*.5)*.1,!1,n);continue}if(s.besatz>0){Cg(s,n,e,t);let a=E.auto?Math.hypot(E.auto.vx,E.auto.vz)<2.5:!0;if(r<(E.auto?11:17)&&a&&Math.abs(qa(s))<4)for(;s.besatz>0&&us.length<8;){s.besatz--;let l=s.besatz?1:-1,o=new qi(Mu[s.besatz%2]);Object.assign(o,{art:"polizist",x:s.x+Math.cos(s.h)*1.6*l,z:s.z-Math.sin(s.h)*1.6*l,y:s.y,h:s.h,v:0,schuss:1+Math.random(),geld:60,wagen:s}),o.pist=Eu(),rn.push(o),us.push(o)}}else Gr(s,0,0,!0,n)}}Fu=Math.max(0,Fu-n*.7);for(let i=us.length-1;i>=0;i--){let s=us[i],r=e-s.x,a=t-s.z,l=Math.hypot(r,a);if(s.tot){(s.tot>25||l>120)&&(s.weg(),rn.splice(rn.indexOf(s),1),us.splice(i,1));continue}if(l>90||Jt===0&&l>40){s.wagen&&!s.wagen.wrack&&bt.includes(s.wagen)&&s.wagen.art==="polizei"&&s.wagen.besatz++,s.weg(),rn.splice(rn.indexOf(s),1),us.splice(i,1);continue}s.bereit&&!s.pd&&(s.pd=1,s.b.R_Hand.add(s.pist),s.pist.position.set(.09,0,.03),s.pist.rotation.set(0,1.57,-1.57)),s.h=en(s.h+we(en(Math.atan2(r,a)-s.h),-6*n,6*n));let o=Jt>=2&&l<26&&E.zust!=="innen",c=Jt===0||E.zust==="innen"?0:o?l>13?1.6:0:l>1.3?4.6:0;if(s.v=cn(s.v,c,6,n),s.v>.05&&Ul(s,Math.sin(s.h)*s.v,Math.cos(s.h)*s.v,n),s.y=cn(s.y,ot(s.x,s.z),14,n),s.spiel(s.v>2.5?"renn":s.v>.3?"geh":"steh",.2),s.zielt=o,s.nach=()=>{s.zielt&&s.b&&(rt.set(e-s.x,E.y+1.1-s.y-1.4,t-s.z).normalize(),s.zeig("R_UpperArm",rt),s.zeig("R_Forearm",rt),s.zeig("L_UpperArm",Bn.copy(rt).applyAxisAngle(Xl,-.5)),s.zeig("L_Forearm",Bn.copy(rt).applyAxisAngle(Xl,.35)))},o){if(s.schuss-=n,s.schuss<0){s.schuss=.7+Math.random()*1.1,rt.set(s.x,s.y+1.45,s.z),Bn.set(e-rt.x,E.y+(E.auto?.9:1.1)-rt.y,t-rt.z).normalize();let h=.03+Math.min(.05,(E.auto?Math.hypot(E.auto.vx,E.auto.vz):E.v)*.009);Bn.x+=(Math.random()-.5)*h*2,Bn.y+=(Math.random()-.5)*h*1.4,Bn.z+=(Math.random()-.5)*h*2,Bn.normalize(),rt.addScaledVector(Bn,.8);let u=px(rt,Bn,60,!1);io.copy(rt).addScaledVector(Bn,u.d),un.blitz(rt.x,rt.y,rt.z),un.spur(rt,io),We.schuss(s.x,s.z),mx(u,io,9+Jt,!0)}}else(Jt>0&&l<1.9&&E.zust==="fuss"||Jt>0&&Jt<2&&E.auto&&l<3&&Math.hypot(E.auto.vx,E.auto.vz)<1.5)&&(Fu+=n*1.7,Fu>1.8&&fx(!0))}}var It=null;var so,ea=[],_x=[187,-612];function VS(){let n=(e,t)=>{let i=Xn(e,t,r=>r.c>=2&&r.c<=4,3),s=i.k.w/2+1.6;return{x:i.x-Math.cos(i.h)*s,z:i.z+Math.sin(i.h)*s}};ea.push({...n(150,-560),typ:"kurier",n:"Gipfeli-Kurier",s:"G",f:"#e8a33d",t:"Bring Gipfeli an vier echte Allschwiler Adressen."},{...n(230,-700),typ:"rennen",n:"Runde um Allschwil",s:"R",f:"#4a90ff",t:"Fahr alle Tore der Runde ab, bevor die Zeit abl\xE4uft."},{...n(60,-640),typ:"flucht",n:"Abhauen",s:"A",f:"#ff5147",t:"Die Polizei jagt dich. H\xE4ng sie ab."});for(let e of ea)e.m=ep(Nn,e.f),e.m.position.set(e.x,ot(e.x,e.z)-.1,e.z),e.m.scale.set(1.3,1.7,1.3);so=ep(Nn,"#ffd65a"),so.visible=!1}var WS=(n,e,t)=>{let i=0;for(let s of n)i+=Math.hypot(s[0]-e,s[1]-t),e=s[0],t=s[1];return i};function vx(n){if(It={typ:n.typ,n:n.n,i:0,z:[],zeit:0,m:n},We.gut(),$r(n.n,"#ffd65a",1900),n.typ==="kurier"){let e=E.x,t=E.z;for(let i=0;i<4;i++){let s=ei(ye.adr.a.filter(a=>{let l=Math.hypot(a[2]-e,a[3]-t);return l>220&&l<750})),r=Xn(s[2],s[3],a=>a.auto&&a.c<=4,3);if(!r){i--;continue}It.z.push({x:r.x,z:r.z,n:ye.adr.s[s[0]]+" "+s[1]}),e=r.x,t=r.z}}else if(n.typ==="rennen"){let e=Object.fromEntries(ye.tram.halt.map(([t])=>[t,1]));for(let[t,i,s]of[["Binningerstrasse",427,-751],["Kirche",1450,-950],["Lindenplatz",1980,-1330],["Bachgraben",1350,-1560],["Hegenheimermattweg",760,-1330],["Oberwilerstrasse",520,-250],["Dorf",150,-640]]){let r=Xn(i,s,a=>a.auto&&a.c<=3,6);r&&It.z.push({x:r.x,z:r.z,n:t})}}else fs=3,Jt=3,Jr=0;if(It.z.length){let e=0,t=E.x,i=E.z;for(let s of It.z)e+=WS(Vr(t,i,s.x,s.z),t,i),t=s.x,i=s.z;It.zeit=e/(n.typ==="rennen"?11.5:8.5)+30,It.lohn=Math.round(e/9),yx()}else It.lohn=600}function yx(){let n=It.z[It.i];if(!n)return ql(!0);kl(n.x,n.z,n.n),so.visible=!0,so.position.set(n.x,ot(n.x,n.z)-.2,n.z),so.scale.set(4,5,4)}function ql(n,e){if(!It)return;let t=It;It=null,so.visible=!1,At.ziel=null,At.route=[],Hl(""),n?(j.geld+=t.lohn,We.gut(),$r("+"+t.lohn+" Fr.","#8fd694",2600)):e||(We.schlecht(),$r("Zu sp\xE4t","#ff5147",2200)),Yu()}function XS(n){for(let s of ea)s.m.visible=!It,s.m.rotation.y+=n;if(!It)return Hl("");let e=E.auto?E.auto.x:E.x,t=E.auto?E.auto.z:E.z;if(It.typ==="flucht")return Hl("<b>Abhauen:</b> Verschwinde aus dem Blickfeld der Polizei");It.zeit-=n;let i=It.z[It.i];Hl(`<b>${It.typ==="kurier"?"Liefern":"N\xE4chstes Tor"}:</b> ${i.n} (${It.i+1}/${It.z.length}) &nbsp; ${Math.max(0,It.zeit/60|0)}:${String(Math.max(0,It.zeit%60|0)).padStart(2,"0")}`),Math.hypot(i.x-e,i.z-t)<6.5?(It.i++,We.geld(),It.i>=It.z.length?ql(!0):yx()):It.zeit<=0&&ql(!1)}function Yu(){(E.zust==="fuss"||E.zust==="auto")&&localStorage.setItem("aw_stand",JSON.stringify({geld:Math.round(j.geld),hat:E.hat,mun:E.mun,x:E.auto?E.auto.x:E.x,z:E.auto?E.auto.z:E.z,zeit:j.zeit}))}var Xl=new N(0,1,0),lp=0;function qS(){let n=navigator.getGamepads?.()[0];if(!n)return null;let e=t=>Math.abs(t)<.14?0:t;return{lx:e(n.axes[0]),ly:e(n.axes[1]),rx:e(n.axes[2]),ry:e(n.axes[3]),rt:n.buttons[7]?.value||0,lt:n.buttons[6]?.value||0,a:n.buttons[0]?.pressed,y:n.buttons[3]?.pressed,b:n.buttons[1]?.pressed}}var sx=!1;function YS(n){let e=qS();if(e&&(Ft.dx+=e.rx*n*900,Ft.dy+=e.ry*n*600,e.y&&!sx&&gp(),sx=e.y),E.schuss-=n,E.lade>0&&(E.lade-=n,E.lade<=0)){let f=qu[E.waffe],d=Math.min(f.mag-E.mag[E.waffe],E.mun[E.waffe]);E.mag[E.waffe]+=d,E.mun[E.waffe]-=d}E.tr=Math.max(0,(E.tr||0)-n*1.5),E.rueck=cn(E.rueck||0,0,12,n),Ft.l&&E.waffe===2&&E.zust!=="tot"&&xp();let t=(dn.KeyD||dn.ArrowRight?1:0)-(dn.KeyA||dn.ArrowLeft?1:0)+Yr.x+(e?.lx||0),i=(dn.KeyW||dn.ArrowUp?1:0)-(dn.KeyS||dn.ArrowDown?1:0)-Yr.y-(e?.ly||0);if(t=we(t,-1,1),i=we(i,-1,1),E.zust==="auto"){let f=E.auto;if(e&&(i=e.rt-e.lt||i),Gr(f,i,t,dn.Space||e?.a,n),E.x=f.x,E.z=f.z,E.y=f.y,E.h=f.h,E.v=qa(f),E.gas=i,f.schlupf>3.4&&f.boden&&Math.random()<.7){let m=Math.sin(f.h),_=Math.cos(f.h);for(let p of[1,-1])un.reifen(f.x-m*1.5+_*p*.8,f.y+.1,f.z-_*1.5-m*p*.8)}let d=as(f.x,f.z);(d===4||d===8||d===3)&&Math.abs(E.v)>6&&Math.random()<.5&&un.staub(f.x-Math.sin(f.h)*2,f.y+.2,f.z-Math.cos(f.h)*2),f.wrack&&E.zust==="auto"&&pp();return}if(E.zust==="tot"){E.totT-=n,E.f.x=E.x,E.f.z=E.z,E.f.y=E.y,E.f.takt(n),E.totT<=0&&dx();return}let s=Math.min(1,Math.hypot(t,i)),r=Ft.r&&E.waffe>0||E.schuss>-.6&&E.waffe>0,a=(dn.ShiftLeft||dn.ShiftRight||e?.b||Yn&&s>.94)&&!r,l=s*(E.zust==="tram"?1.5:r?1.7:a?6.3:E.zust==="innen"?2.2:3.1);E.v=cn(E.v,s>.05?l:0,11,n);let o=Math.atan2(-t,i)+Vt;s>.05?E.h=en(E.h+we(en((r?Vt:o)-E.h),-13*n,13*n)):r&&(E.h=en(E.h+we(en(Vt-E.h),-13*n,13*n)));let c=Math.sin(o)*E.v*(s>.05?1:0),h=Math.cos(o)*E.v*(s>.05?1:0);if(E.zust==="innen")E.x+=c*n,E.z+=h*n,Jg(E,.28),E.y=0;else if(E.zust==="tram"){let f=E.tram,d=we(E.tl/wi.WL|0,0,wi.N-1),m=f.w[d].h;E.sitz||(E.tl=we(E.tl-(c*Math.sin(m)+h*Math.cos(m))*n,1.5,wi.N*wi.WL-1.5),E.tq=we(E.tq+(c*Math.cos(m)-h*Math.sin(m))*n,-.42,.42));let _=np(f,E.tl,E.sitz?E.tq>0?.78:-.78:E.tq,rt);if(E.th!==void 0){let p=en(_-E.th);Vt+=p,E.h+=p}E.th=_,E.x=rt.x,E.y=rt.y,E.z=rt.z,E.sitz&&(E.h=_)}else{E.th=void 0;let f=ot(E.x,E.z),d=as(E.x,E.z)===Ps.wasser?.45:1;Ul(E,c*d,h*d,n,.3);for(let _ of bt){let p=Math.sin(_.h),g=Math.cos(_.h),v=E.x-_.x,b=E.z-_.z;if((Math.abs(v)>5||Math.abs(b)>5)&&_.T.L<8||E.y>_.y+_.T.H-.2)continue;let w=v*p+b*g,M=v*g-b*p,y=_.T.B/2+.28-Math.abs(M),x=_.T.L/2+.28-Math.abs(w),S=Math.hypot(_.vx,_.vz);y>0&&x>0&&(S>5&&_.vx*v+_.vz*b>0&&(ks(S*3.2),_.vx*=.6,_.vz*=.6,We.aufprall()),y<x?(E.x+=g*Math.sign(M)*y,E.z-=p*Math.sign(M)*y):(E.x+=p*Math.sign(w)*x,E.z+=g*Math.sign(w)*x))}for(let _ of Gu){let p=E.x-_.x,g=E.z-_.z,v=Math.hypot(p,g);v<1.5&&(_.v>3&&(ks(_.v*9),We.aufprall()),E.x+=p/(v||1)*(1.5-v),E.z+=g/(v||1)*(1.5-v))}let m=ot(E.x,E.z);(dn.Space&&!E.luft||e?.a&&!E.luft)&&(E.vy=4.6,E.luft=!0),E.vy-=13*n,E.y+=E.vy*n,E.y<=m||!E.luft&&E.y-m<.5?(E.vy<-11&&ks((-E.vy-11)*7),E.y=m,E.vy=0,E.luft=!1):E.y-m>.5&&(E.luft=!0),j.leben<100&&E.tr===0&&(j.leben=Math.min(100,j.leben+n*.35))}E.v>.6&&!E.luft&&(lp-=n*E.v,lp<0&&(lp=E.v>4?1.5:.78,We.schrittT(E.zust==="fuss"?as(E.x,E.z):1)));let u=E.f;u.x=E.x,u.y=E.y,u.z=E.z,u.h=E.h,E.sitz?u.spiel("sitz",.25):E.v>4.6?u.spiel("schnell",.16,E.v/6):E.v>2.6?u.spiel("renn",.2,E.v/3.7):E.v>.25?u.spiel("geh",.2,E.v/1.35):u.spiel("steh",.25),E.schlag-=n,u.nach=()=>{if(u.b){if(E.waffe>0&&(r||E.lade>0))Nt.getWorldDirection(rt),E.lade>0&&(rt.y-=.6),rt.y+=E.rueck*.08,rt.normalize(),u.zeig("R_UpperArm",Bn.copy(rt).applyAxisAngle(Xl,-.12).normalize()),u.zeig("R_Forearm",rt),u.zeig("L_UpperArm",Bn.copy(rt).applyAxisAngle(Xl,-.55)),u.zeig("L_Forearm",Bn.copy(rt).applyAxisAngle(Xl,.4));else if(E.schlag>0){let f=Math.sin((1-E.schlag/.42)*Math.PI);rt.set(Math.sin(E.h),-.05,Math.cos(E.h)),u.zeig("R_UpperArm",rt,f),u.zeig("R_Forearm",rt,f),u.dreh("Spine1",.35*f,0,0)}}},u.takt(n)}var ri=new N,or=new N;function ZS(n){if(Vu.frei){let[u,f,d,m,_,p,g]=Vu.frei;Nt.position.set(u,f,d),Nt.fov=g||50,Nt.updateProjectionMatrix(),Nt.lookAt(m,_,p);return}let e=Ft.r&&E.waffe?.0011:.0021;Math.abs(Ft.dx)+Math.abs(Ft.dy)>.5?Wl=0:Wl+=n,Vt=en(Vt-Ft.dx*e),lr=we(lr+Ft.dy*e,-.85,1.25),Ft.dx=Ft.dy=0;let t,i,s=0,r=62;if(E.zust==="auto"){let u=E.auto,f=qa(u);if(no===2){let d=Math.sin(u.h),m=Math.cos(u.h),_=u.T.t==="bus"?5.6:.55,p=u.T.H*.83;Nt.position.set(u.x+d*(u.T.L*.28),u.y+p,u.z+m*(u.T.L*.28)),Wl>1.2&&(Vt=u.h),rt.set(Math.sin(Vt),-.06,Math.cos(Vt)),Nt.lookAt(Bn.copy(Nt.position).add(rt)),Nt.fov=cn(Nt.fov,70+Math.abs(f)*.25,4,n),Nt.updateProjectionMatrix();return}if(Wl>1.1&&Math.abs(f)>2){let d=f<-2?u.h+Math.PI:u.h;Vt=en(Vt+en(d-Vt)*(1-Math.exp(-n*2.6))),lr=cn(lr,.17,1.6,n)}t=(u.T.L*1.12+1.5+Math.abs(f)*.035)*(no===1?1.55:1)*up,i=u.T.H*.78+.15,r=60+we(Math.abs(f)*.42,0,17),ri.set(u.x,u.y+i,u.z)}else{let u=Ft.r&&E.waffe>0;t=(E.zust==="innen"?2.6:E.zust==="tram"?1.5:u?1.75:no===1?5.2:3.4)*up,i=E.sitz?1.15:1.55,s=E.zust==="tram"?0:u?.52:.32,r=u?46:62,ri.set(E.x-Math.cos(Vt)*s,E.y+i,E.z+Math.sin(Vt)*s),E.zust==="tram"&&no===2&&(t=.01)}let a=Math.cos(lr),l=-Math.sin(Vt)*a,o=Math.sin(lr),c=-Math.cos(Vt)*a,h=t;if(E.zust==="innen")for(;h>.3;h-=.1){let u=ri.x+l*h,f=ri.y+o*h,d=ri.z+c*h;if(Math.abs(u)<lt.B/2-.15&&Math.abs(d)<lt.T/2-.15&&f>.15&&f<2.95)break}else if(E.zust!=="tram"){let u=du(ri.x,ri.y,ri.z,l,o,c,t+.3);h=we(u.d-.3,.5,t)}E.kd=h<(E.kd??h)?h:cn(E.kd??h,h,5,n),or.set(ri.x+l*E.kd,ri.y+o*E.kd,ri.z+c*E.kd),E.zust!=="innen"&&E.zust!=="tram"&&(or.y=Math.max(or.y,ot(or.x,or.z)+.25)),Os>.01&&(or.x+=(Math.random()-.5)*Os*.5,or.y+=(Math.random()-.5)*Os*.5,Os=cn(Os,0,4,n)),Nt.position.copy(or),Nt.lookAt(ri.x,ri.y+(E.zust==="auto"?.25:0),ri.z),E.f&&E.f.root&&(E.f.root.visible=E.kd>.75||E.zust==="tram"),Nt.fov=cn(Nt.fov,r,6,n),Nt.updateProjectionMatrix()}var ku=0,rx="";function Mx(n){let e=E.auto,t=j.innen?E.aussen.x:E.x,i=j.innen?E.aussen.z:E.z;if(j.frame%2===0&&ex(t,i,Vt,j.innen?0:E.h,e?Math.abs(E.v):0),Oe("#kreuz").classList.toggle("an",E.waffe>0&&E.zust!=="tot"&&(Ft.r||E.zust==="innen"||E.schuss>-1)),ku-=n,ku>0)return;ku=.12,Oe("#geld").textContent=Math.round(j.geld).toLocaleString("de-CH")+" Fr.",Oe("#sterne").innerHTML=Jt?"\u2605\u2605\u2605\u2605\u2605".split("").map((d,m)=>m<Jt?`<b>${d}</b>`:d).join(""):"";let s=j.zeit|0,r=j.zeit%1*60|0;Oe("#uhr").textContent=String(s).padStart(2,"0")+":"+String(r).padStart(2,"0"),Oe("#waffe").textContent=E.waffe?`${qu[E.waffe].n} ${E.mag[E.waffe]} / ${E.mun[E.waffe]}`:"",Oe("#lb").style.width=we(j.leben,0,100)+"%",Oe("#lb").style.background=j.leben<30?"#e2574c":"#59b368",Oe("#wb").style.width=E.weste+"%",Oe("#tacho").innerHTML=e?`${Math.round(Math.abs(E.v)*3.6)} <small>km/h</small>${e.leben<60?`<br><small>Zustand ${Math.round(e.leben)} %</small>`:""}`:"";let a=Xn(t,i,d=>d.nm&&d.c<=5,2),l=null,o=26;if(!e&&!j.innen&&E.zust==="fuss")for(let d of ye.adr.a){let m=Math.abs(d[2]-t)+Math.abs(d[3]-i);m<o&&(o=m,l=d)}let c=j.innen?lt.l.n||lt.typ:l?ye.adr.s[l[0]]+" "+l[1]:a&&a.d<40?ye.netz.names[a.k.nm]:as(t,i)===5?"Allschwiler Wald":"Allschwil",h=dg(t,i)?"Allschwil":"Ausserhalb der Gemeinde";c+h!==rx&&(rx=c+h,Oe("#ort").innerHTML=`<b></b>${h}`,Oe("#ort b").textContent=c),At.blips=[...ye.laeden.filter(d=>Math.abs(d.x-t)<300&&Math.abs(d.z-i)<300).map(d=>({x:d.x,z:d.z,art:"laden"})),...Fs.map(d=>({x:d.x,z:d.z,art:"tram",s:"6"})),...an&&an!==e?[{x:an.x,z:an.z,art:"ev9"}]:[],...ai.map(d=>({x:d.x,z:d.z,art:"polizei"})),...It?[]:ea.map(d=>({x:d.x,z:d.z,f:d.f,s:d.s})),...At.ziel?[{x:At.ziel.x,z:At.ziel.z,art:"ziel"}]:[]],At.ziel&&(Math.hypot(At.ziel.x-t,At.ziel.z-i)<12&&!It?(At.ziel=null,At.route=[]):(j.tR=(j.tR||0)+.12)>2&&(j.tR=0,At.route=Vr(t,i,At.ziel.x,At.ziel.z)));let u=Yn?"<kbd>Ein / Aus</kbd>":"<kbd>F</kbd>",f="";if(E.zust==="innen")f=E.z>lt.T/2-1.6&&Math.abs(E.x)<1.3?u+"Hinausgehen":Math.hypot(E.x-lt.kp[0],E.z-lt.kp[1])<3?u+"Einkaufen":"";else if(E.zust==="tram")f=E.tram.halt>1.5&&E.tram.tuer>.4?u+"Aussteigen: "+E.tram.haltName:u+(E.sitz?"Aufstehen":"Absitzen");else if(E.zust==="fuss"){let d=ux(),m=tp(E.x,E.z),_=!d&&!m&&lx(),p=!It&&ea.find(g=>Math.hypot(g.x-E.x,g.z-E.z)<2.6);f=m?u+"In den 6er einsteigen":d?u+(d.n||Nu(d.a)[0])+" betreten":_?u+(_===an?"Kia EV9 fahren":"Einsteigen"):p?u+`<b>${p.n}</b>: ${p.t}`:j.t<14?Yn?"Links laufen, rechts umschauen":"<kbd>W A S D</kbd> laufen, <kbd>Maus</kbd> umschauen, <kbd>M</kbd> Karte":""}tx(f)}var Kr,bx=[],cp=new Map;function $S(){Kr=new sn,Kr.matrixAutoUpdate=!1;let n=new st({map:xg("BL 4123"),roughness:.5}),e=new Rn(.5,.11),t=new Rn(.3,.085),i=new st({map:Pn(In(256,72,r=>{r.strokeStyle="#fff",r.lineWidth=13,r.lineJoin="miter",r.beginPath(),r.moveTo(14,62),r.lineTo(14,10),r.moveTo(14,50),r.lineTo(74,10),r.moveTo(40,34),r.lineTo(84,62),r.lineTo(116,10),r.lineTo(116,62),r.lineTo(180,10),r.lineTo(236,62),r.stroke()})),transparent:!0,metalness:.9,roughness:.2});for(let[r,a,l,o,c]of[[e,n,.5,2.522,0],[e,n,.72,-2.522,Math.PI],[t,i,.985,2.475,0],[t,i,1,-2.513,Math.PI]]){let h=new Qe(r,a);h.position.set(0,l,o),h.rotation.y=c,r===t&&!c&&(h.rotation.x=-.45),Kr.add(h)}Nn.add(Kr);let s=new Set;os.forEach((r,a)=>{if(!(new Set(r.filter(([o])=>o.nm&&o.c<=4).map(([o])=>o.nm)).size<2))for(let[o,c]of r){if(!o.nm||o.c>4||o.L<16)continue;let h=o.nm+":"+Math.round(Ns[a][0]/30)+":"+Math.round(Ns[a][1]/30);if(s.has(h))continue;s.add(h);let u=c>0?o.p:[...o.p].reverse(),f=0,d,m,_;for(let p=1;p<u.length;p++){let g=Math.hypot(u[p][0]-u[p-1][0],u[p][1]-u[p-1][1]);if(f+g>9){let v=(9-f)/g;_=Math.atan2(u[p][0]-u[p-1][0],u[p][1]-u[p-1][1]);let b=o.w/2+.5;d=Be(u[p-1][0],u[p][0],v)-Math.cos(_)*b,m=Be(u[p-1][1],u[p][1],v)+Math.sin(_)*b;break}f+=g}d!==void 0&&[2,3,4,10].includes(as(d,m))&&bx.push({x:d,z:m,h:_,n:ye.netz.names[o.nm]})}})}var JS=new Ut(1.05,.2,.025),KS=new xn(.022,.022,2.5,8).translate(0,1.25,0),QS=new st({color:9146772,metalness:.7,roughness:.35});function jS(n){for(let e of bx){let t=Math.hypot(e.x-n.x,e.z-n.z),i=cp.get(e);if(t<65&&!i){let s=new sn,r=new Qe(JS,new st({map:Pn(In(512,98,(a,l,o)=>{a.fillStyle="#14479c",a.fillRect(0,0,l,o),a.strokeStyle="#fff",a.lineWidth=5,a.strokeRect(6,6,l-12,o-12),a.fillStyle="#fff",a.font="bold 56px Arial",a.textAlign="center",a.textBaseline="middle",eu(a,e.n,l/2,o/2+4,l-36)})),roughness:.4}));r.position.y=2.42,s.add(r,new Qe(KS,QS)),s.position.set(e.x,ot(e.x,e.z),e.z),s.rotation.y=e.h+Math.PI/2,ye.gruppe.add(s),cp.set(e,s)}else i&&t>85&&(ye.gruppe.remove(i),i.children[0].material.map.dispose(),i.children[0].material.dispose(),cp.delete(e))}}var cr,Hu=[];function eE(){cr=new Qo(16773596,0,75,.5,.55,1.25),Nn.add(cr,cr.target);for(let n=0;n<(Yn?0:Ce.name==="mittel"?2:4);n++){let e=new ns(16761466,0,22,1.5);Nn.add(e),Hu.push(e)}}var ax=0;function tE(n){let e=Mt.nacht.value,t=E.auto;if(t){let i=Math.sin(t.h),s=Math.cos(t.h);cr.position.set(t.x+i*t.T.L*.45,t.y+.85,t.z+s*t.T.L*.45),cr.target.position.set(t.x+i*20,t.y-.4+t.nn.y*0,t.z+s*20),cr.target.updateMatrixWorld(),cr.intensity=260*e}else cr.intensity=0;if((ax-=n)<0&&Hu.length){ax=.3;let i=[];for(let s of ye.moebel.laterne){let r=Math.abs(s[0]-E.x)+Math.abs(s[1]-E.z);r<70&&i.push([r,s])}i.sort((s,r)=>s[0]-r[0]),Hu.forEach((s,r)=>{let a=i[r]?.[1];s.userData.an=!!a,a&&s.position.set(a[0]+Math.sin(a[2])*1.25,ot(a[0],a[1])+6,a[1]+Math.cos(a[2])*1.25)})}for(let i of Hu)i.intensity=i.userData.an?46*e:0}var Gu=[],hp=0,ox=0,Vl=0,Bu=0;function vp(n){j.frame++,j.t+=n,Mt.zeit.value+=n,j.zeit=(j.zeit+n/120)%24,j.wetter!==void 0&&(j.regen=cn(j.regen,j.wetter,.4,n));let e=n>.034?2:1,t=n/e;Gu=Yg();for(let f=0;f<e;f++)YS(t);let i=j.innen?E.aussen:E,s={x:i.x,z:i.z},r=[...bt,...rn.filter(f=>!f.tot),...Gu];if(E.zust==="fuss"&&r.push(E),j.innen)for(let f of lt.figuren)f.takt(n,3);else{wg(n,s,r,Vt),Tg(s),Dg(n,s,Vt,(f,d)=>{d===E.auto&&(Hs(f.art==="polizist"?2:.7),un.blut(f.x,f.y+1,f.z)),zl(f.x,f.z,25)}),qg(n,s,[...bt,...E.zust==="fuss"?[E]:[]],E.zust==="tram"?E.tram:null);for(let f of Gu)for(let d of bt){let m=d.x-f.x,_=d.z-f.z,p=Math.hypot(m,_),g=1.3+d.T.B/2;if(p<g){d.x+=m/p*(g-p),d.z+=_/p*(g-p);let v=(d.vx*m+d.vz*_)/p;v<0&&(d.vx-=m/p*v*1.3,d.vz-=_/p*v*1.3,v<-4&&(ls(d,-v),We.knall(.6,d.x,d.z),d.art!=="spieler"&&(d.lose=2))),f.v>3&&(d.vx+=Math.sin(f.h)*f.v*n*6,d.vz+=Math.cos(f.h)*f.v*n*6)}}for(let f of bt)f.leben<40&&!f.wrack&&Math.random()<.25&&un.rauch(f.x+Math.sin(f.h)*f.T.L*.36,f.y+1,f.z+Math.cos(f.h)*f.T.L*.36,.7),f.brennt>0&&Math.random()<.8&&un.feuer(f.x+Math.sin(f.h)*f.T.L*.36,f.y+.9,f.z+Math.cos(f.h)*f.T.L*.36),f.wrack&&(f.wt=(f.wt||0)+n)<25&&Math.random()<.3&&(un.feuer(f.x,f.y+.8,f.z,1.1),un.rauch(f.x,f.y+1.6,f.z,1.3))}if(GS(n),XS(n),ZS(n),j.innen)for(let f of lt.figuren)f.verk&&!f.tot&&(f.h=Math.atan2(E.x-f.x,E.z-f.z));Al(s.x,s.z),fg(n),tE(n),j.frame%20===0&&(Kg(s),jS(s)),un.takt(n,Be(.16,1,Ye.tag??1)),(ox+=n)>8&&(ox=0,Yu());let a=E.x,l=E.z;We.hoerer(s.x,s.z,Vt);let o=null,c=1e9;for(let f of ai)if(f.sirene){let d=Math.hypot(f.x-a,f.z-l);d<c&&(c=d,o=f)}let h=null,u=1e9;for(let f of Fs)for(let d of f.w){let m=Math.hypot(d.position.x-a,d.position.z-l);m<u&&(u=m,h={x:d.position.x,z:d.position.z,v:f.v,in:E.tram===f})}j.frame%3===0&&We.takt(E.auto,E.auto?E.v:0,E.gas||0,h,o,Mt.nacht.value),Ye.farb&&(Ye.farb.uniforms.treff.value=we((E.tr||0)*.8+(j.leben<25?.25:0),0,.9),Ye.farb.uniforms.tot.value=cn(Ye.farb.uniforms.tot.value,E.zust==="tot"?.9:0,3,n)),j.innen&&(jr.environment=Nn.environment,jr.environmentIntensity=.25)}function ro(n){if(j.innen){En.toneMappingExposure=.5,gi?(gi.passes[0].scene=jr,gi.render(n)):En.render(jr,Nt);return}Og(n,Nn,Nt,En),Rg(Nt,E),Kr.visible=!!an&&!an.wrack,an&&(Ag(an,Kr.matrix),Kr.matrixWorldNeedsUpdate=!0),gi?(gi.passes[0].scene=Nn,gi.render(n)):En.render(Nn,Nt)}function Sx(n){requestAnimationFrame(Sx);let e=Math.min(.05,(n-hp)/1e3||.016),t=n-hp;if(hp=n,!(j.param.has("test")&&!j.live)){if(j.pause||At.karte||j.shop){!At.karte&&j.frame>0&&j.shop&&ro(e);return}if(vp(e),ro(e),Mx(e),j.t>8&&(Vl=Vl*.97+t*.03,j.frame%90===0)){let i=En.getPixelRatio();Vl>27&&Bu<4?(Bu++,dp(i*.85)):Vl<13&&Bu>0&&Vl>0&&(Bu--,dp(i/.85))}}}function dp(n){En.setPixelRatio(n),En.setSize(innerWidth,innerHeight,!1),gi&&(gi.setPixelRatio(n),gi.setSize(innerWidth,innerHeight))}Vu.tick=(n=1,e=1/30,t=!0)=>{for(let i=0;i<n;i++)vp(e);t&&(ro(e),ku=0,Mx(e))};addEventListener("resize",()=>{Nt.aspect=innerWidth/innerHeight,Nt.updateProjectionMatrix(),dp(En.getPixelRatio()),At.karte&&Zr()});function ta(n){j.pause=n,Oe("#menu").classList.toggle("weg",!n),Oe("#hud").classList.toggle("weg",n),n&&(document.exitPointerLock?.(),Oe("#zeit").value=j.zeit,Oe("#los").textContent=j.t>1?"Weiterspielen":"Spielen",Yu())}async function nE(){try{Bg(En,Nn),Gl(.08,"Karte wird geladen"),await cg(En,Gl),Sg(Nn),Gg(Nn),Gl(.72,"Leute ziehen ein"),await Lg(Nn),Xg(Nn,mu()),jg(),VS(),eE(),$S(),Ou=Eu(),fp=Ng(),E.f=new qi(Su);let n=()=>{if(E.f.b?.R_Hand&&Ou.parent!==E.f.b.R_Hand)for(let t of[Ou,fp])E.f.b.R_Hand.add(t),t.position.set(.09,0,.03),t.rotation.set(0,1.57,-1.57);requestAnimationFrame(n)};n(),_p(),Qr(..._x,Math.PI),ar&&!j.param.has("test")&&(j.geld=ar.geld??500,E.hat=ar.hat||E.hat,E.mun=ar.mun||E.mun,j.zeit=ar.zeit??10.5,ar.x&&Qr(ar.x,ar.z,Math.PI)),j.param.has("zeit")&&(j.zeit=+j.param.get("zeit")),j.param.has("x")&&Qr(+j.param.get("x"),+j.param.get("z"),+(j.param.get("h")||0)),Xu(),gi=kg(En,Nn,Nt),gi&&(gi.setPixelRatio(En.getPixelRatio()),gi.setSize(innerWidth,innerHeight)),Al(E.x,E.z,!0),Gl(.85,"H\xE4user werden gebaut");let e=performance.now();for(;!hg(E.x,E.z,260)&&performance.now()-e<6e4;)await new Promise(t=>setTimeout(t,120)),Al(E.x,E.z);vp(.016),ro(.016),j.t=0,Gl(1,"Bereit"),Oe("#laden").classList.add("weg"),j.param.has("test")?(Oe("#hud").classList.remove("weg"),window.__bereit=!0):ta(!0),requestAnimationFrame(Sx)}catch(n){console.error(n),Oe("#ladetext").textContent="Das Spiel konnte nicht starten: "+n.message+". Bitte Seite neu laden oder einen aktuellen Chrome, Edge, Firefox oder Safari verwenden."}}nx({klick:()=>{!j.pause&&E.zust!=="tot"&&xp()},rad:n=>{if(!j.pause&&!E.auto){let e=E.waffe;do e=(e+(n>0?1:2))%3;while(!E.hat[e]);op(e)}},pause:()=>ta(!0),karteZu:()=>Uu(),sprung:(n,e)=>{Uu(),E.zust==="innen"&&mp(),E.zust==="tram"&&(E.zust="fuss",E.tram=null,E.sitz=!1),E.auto&&pp();let t=Xn(n,e,i=>i.c<=5||i.c===7,3);Qr(t?t.x:n,t?t.z:e,0),t&&(Vt=E.h=Math.atan2(n-t.x,e-t.z));for(let i of bt.filter(s=>s!==an))bt.splice(bt.indexOf(i),1);Al(E.x,E.z,!0),Xu()},taste:n=>{if(n==="Escape"&&j.shop)return Wu();if(n==="KeyM"||n==="Escape"&&At.karte){At.karte?Uu():j.pause||zu(j.innen?{...E.aussen,h:0}:E);return}if(n==="Escape"||n==="KeyP"){(Yn||!document.pointerLockElement)&&ta(!j.pause);return}if(!(j.pause||At.karte||E.zust==="tot")){if((n==="KeyF"||n==="Enter")&&(j.shop?Wu():gp()),n==="KeyE"&&Xu(),n==="KeyC"&&(no=(no+1)%3),n==="KeyR"&&xx(),n==="KeyQ"){let e=E.waffe;do e=(e+1)%3;while(!E.hat[e]);op(e)}if(/Digit[123]/.test(n)&&op(+n[5]-1),n==="KeyH"&&E.auto){We.hupe();for(let e of bt)e.art==="ki"&&Math.hypot(e.x-E.x,e.z-E.z)<20&&(e.geduld=1.5)}}}});Oe("#los").onclick=()=>{We.start(),ta(!1),Yn?document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}):Oe("#c").requestPointerLock?.()?.catch?.(()=>{})};Oe("#kartenknopf").onclick=()=>{We.start(),ta(!1),zu(E)};Oe("#q").value=Ce.name;Oe("#q").onchange=n=>{localStorage.setItem("aw_q",n.target.value),Yu(),location.search="",location.search||location.reload()};Oe("#ton").value=localStorage.getItem("aw_ton")??.8;Oe("#ton").oninput=n=>We.lautstaerke(+n.target.value);Oe("#zeit").oninput=n=>{j.zeit=+n.target.value,ro(.016)};Oe("#regen").onclick=()=>{j.wetter=j.wetter?0:1,j.pause&&(j.regen=j.wetter,ro(.016))};Oe("#szu").onclick=Wu;document.addEventListener("visibilitychange",()=>{document.hidden&&j.t>1&&!j.pause&&!j.param.has("test")&&ta(!0)});nE();export{Vu as debug};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
