var $0=0,Od=1,Z0=2;var ta=1,K0=2,oo=3,vr=0,kn=1,Ht=2,Bs=0,lo=1,na=2,kd=3,Hd=4,J0=5;var ia=100,j0=101,Q0=102,eg=103,tg=104,ng=200,ig=201,sg=202,rg=203,Gd=204,Vd=205,ag=206,og=207,lg=208,cg=209,hg=210,ug=211,fg=212,dg=213,pg=214,lh=0,ch=1,hh=2,Wa=3,uh=4,fh=5,dh=6,ph=7,kh=0,mg=1,gg=2,Pi=0,Fl=1,Ul=2,Bl=3,sa=4,Ol=5,kl=6,Hl=7,Rd="attached",xg="detached",Wd=300,Os=301,_r=302,Gl=303,Vl=304,Yi=1e3,Ri=1001,mh=1002,jt=1003,Hh=1004;var Xd=1005;var dn=1006,vg=1007;var vi=1008;var Dn=1009,qd=1010,Yd=1011,co=1012,Gh=1013,ji=1014,Nn=1015,Mn=1016,Vh=1017,Wh=1018,ra=1020,$d=35902,Zd=35899,Kd=1021,Jd=1022,Fn=1023,hs=1026,ps=1027,ks=1028,Xh=1029,yr=1030,qh=1031;var Yh=1033,Wl=33776,Xl=33777,ql=33778,Yl=33779,$h=35840,Zh=35841,Kh=35842,Jh=35843,jh=36196,Qh=37492,eu=37496,tu=37488,nu=37489,$l=37490,iu=37491,su=37808,ru=37809,au=37810,ou=37811,lu=37812,cu=37813,hu=37814,uu=37815,fu=37816,du=37817,pu=37818,mu=37819,gu=37820,xu=37821,vu=36492,_u=36494,yu=36495,Mu=36283,bu=36284,Zl=36285,Su=36286,_g=2200,yg=2201,Mg=2202,Qo=2300,gh=2301,ah=2302,Cd=2303,Gr=2400,Vr=2401,el=2402,wu=2500,bg=2501;var Sg=3200;var Kl=0,wg=1,Hs="",tn="srgb",tl="srgb-linear",nl="linear",Dt="srgb";var oh=7680;var Eg=519,Tg=512,Ag=513,Rg=514,jd=515,Cg=516,Ig=517,Qd=518,ep=519,Pg=35044,Jl=35048;var tp="300 es",Ci=2e3,pr=2001;function J_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var j_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(j_.Float16Array=Float16Array);function Q_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lg(){let n=Xa("canvas");return n.style.display="block",n}var t0={},qa=null;function np(...n){let e="THREE."+n.shift();qa?qa("log",e,...n):console.log(e,...n)}function zg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=zg(n);let e="THREE."+n.shift();if(qa)qa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=zg(n);let e="THREE."+n.shift();if(qa)qa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in t0||(t0[e]=!0,We(...n))}function Dg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ng={[lh]:lh,[hh]:dh,[uh]:uh,[Wa]:fh,[ch]:ch,[dh]:hh,[ph]:ph,[fh]:Wa},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jf=Math.PI/180,il=180/Math.PI;function Mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function e1(n,e){return(n%e+e)%e}function jf(n,e,t){return(1-t)*n+t*e}function Eu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ip(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ip(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function n1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ip(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(f!==v||o!==u||c!==p||h!==d){let m=o*u+c*p+h*d+f*v;m<0&&(u=-u,p=-p,d=-d,v=-v,m=-m);let g=1-l;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,l=Math.sin(l*b)/E,o=o*g+u*l,c=c*g+p*l,h=h*g+d*l,f=f*g+v*l}else{o=o*g+u*l,c=c*g+p*l,h=h*g+d*l,f=f*g+v*l;let b=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=b,c*=b,h*=b,f*=b}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return e[t]=l*d+h*f+o*p-c*u,e[t+1]=o*d+h*u+c*f-l*p,e[t+2]=c*d+h*p+l*u-o*f,e[t+3]=h*d-l*f-o*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),u=o(i/2),p=o(s/2),d=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],f=t[10],u=i+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>l&&i>f){let p=2*Math.sqrt(1+i-l-f);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+f-i-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(n0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(n0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),h=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+o*c+a*f-l*h,this.y=i+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qf.copy(this).projectOnVector(e),this.sub(Qf)}reflect(e){return this.sub(Qf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qf=new z,n0=new Ot,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],v=s[0],m=s[3],g=s[6],b=s[1],E=s[4],S=s[7],y=s[2],_=s[5],x=s[8];return r[0]=a*v+l*b+o*y,r[3]=a*m+l*E+o*_,r[6]=a*g+l*S+o*x,r[1]=c*v+h*b+f*y,r[4]=c*m+h*E+f*_,r[7]=c*g+h*S+f*x,r[2]=u*v+p*b+d*y,r[5]=u*m+p*E+d*_,r[8]=u*g+p*S+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=h*a-l*c,u=l*o-h*r,p=c*r-a*o,d=t*f+i*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(l*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*o)*v,e[5]=(s*r-l*t)*v,e[6]=p*v,e[7]=(i*o-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ed.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ed.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ed=new rt,i0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let n={enabled:!0,workingColorSpace:tl,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Va(s.r),s.g=Va(s.g),s.b=Va(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?nl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tl]:{primaries:e,whitePoint:i,transfer:nl,toXYZ:i0,fromXYZ:s0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:i0,fromXYZ:s0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var St=i1();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ca,xh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ca===void 0&&(Ca=Xa("canvas")),Ca.width=e.width,Ca.height=e.height;let s=Ca.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s1=0,Ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(td(s[a].image)):r.push(td(s[a]))}else r=td(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function td(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var r1=0,nd=new z,Ln=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=dn,a=vi,l=Fn,o=Dn,c=n.DEFAULT_ANISOTROPY,h=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Mr(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nd).x}get height(){return this.source.getSize(nd).y}get depth(){return this.source.getSize(nd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Wd;Ln.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],h=o[4],f=o[8],u=o[1],p=o[5],d=o[9],v=o[2],m=o[6],g=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(p+1)/2,y=(g+1)/2,_=(h+u)/4,x=(f+v)/4,w=(d+m)/4;return E>S&&E>y?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=_/i,r=x/i):S>y?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=w/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=x/r,s=w/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-d)*(m-d)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-d)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends vh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zs=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _h=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var He=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,o,c,h,f,u,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,h,f,u,p,d,v,m)}set(e,t,i,s,r,a,l,o,c,h,f,u,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ia.setFromMatrixColumn(e,0).length(),r=1/Ia.setFromMatrixColumn(e,1).length(),a=1/Ia.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,d=l*h,v=l*f;t[0]=o*h,t[4]=-o*f,t[8]=c,t[1]=p+d*c,t[5]=u-v*c,t[9]=-l*o,t[2]=v-u*c,t[6]=d+p*c,t[10]=a*o}else if(e.order==="YXZ"){let u=o*h,p=o*f,d=c*h,v=c*f;t[0]=u+v*l,t[4]=d*l-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=p*l-d,t[6]=v+u*l,t[10]=a*o}else if(e.order==="ZXY"){let u=o*h,p=o*f,d=c*h,v=c*f;t[0]=u-v*l,t[4]=-a*f,t[8]=d+p*l,t[1]=p+d*l,t[5]=a*h,t[9]=v-u*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let u=a*h,p=a*f,d=l*h,v=l*f;t[0]=o*h,t[4]=d*c-p,t[8]=u*c+v,t[1]=o*f,t[5]=v*c+u,t[9]=p*c-d,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let u=a*o,p=a*c,d=l*o,v=l*c;t[0]=o*h,t[4]=v-u*f,t[8]=d*f+p,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*o,p=a*c,d=l*o,v=l*c;t[0]=o*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=l*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a1,e,o1)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),lr.crossVectors(i,di),lr.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),lr.crossVectors(i,di)),lr.normalize(),Rc.crossVectors(di,lr),s[0]=lr.x,s[4]=Rc.x,s[8]=di.x,s[1]=lr.y,s[5]=Rc.y,s[9]=di.y,s[2]=lr.z,s[6]=Rc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],v=i[6],m=i[10],g=i[14],b=i[3],E=i[7],S=i[11],y=i[15],_=s[0],x=s[4],w=s[8],C=s[12],R=s[1],I=s[5],D=s[9],P=s[13],N=s[2],U=s[6],G=s[10],H=s[14],J=s[3],k=s[7],q=s[11],ne=s[15];return r[0]=a*_+l*R+o*N+c*J,r[4]=a*x+l*I+o*U+c*k,r[8]=a*w+l*D+o*G+c*q,r[12]=a*C+l*P+o*H+c*ne,r[1]=h*_+f*R+u*N+p*J,r[5]=h*x+f*I+u*U+p*k,r[9]=h*w+f*D+u*G+p*q,r[13]=h*C+f*P+u*H+p*ne,r[2]=d*_+v*R+m*N+g*J,r[6]=d*x+v*I+m*U+g*k,r[10]=d*w+v*D+m*G+g*q,r[14]=d*C+v*P+m*H+g*ne,r[3]=b*_+E*R+S*N+y*J,r[7]=b*x+E*I+S*U+y*k,r[11]=b*w+E*D+S*G+y*q,r[15]=b*C+E*P+S*H+y*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],b=o*p-c*u,E=l*p-c*f,S=l*u-o*f,y=a*p-c*h,_=a*u-o*h,x=a*f-l*h;return t*(v*b-m*E+g*S)-i*(d*b-m*y+g*_)+s*(d*E-v*y+g*x)-r*(d*S-v*_+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],b=t*l-i*a,E=t*o-s*a,S=t*c-r*a,y=i*o-s*l,_=i*c-r*l,x=s*c-r*o,w=h*v-f*d,C=h*m-u*d,R=h*g-p*d,I=f*m-u*v,D=f*g-p*v,P=u*g-p*m,N=b*P-E*D+S*I+y*R-_*C+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(l*P-o*D+c*I)*U,e[1]=(s*D-i*P-r*I)*U,e[2]=(v*x-m*_+g*y)*U,e[3]=(u*_-f*x-p*y)*U,e[4]=(o*R-a*P-c*C)*U,e[5]=(t*P-s*R+r*C)*U,e[6]=(m*S-d*x-g*E)*U,e[7]=(h*x-u*S+p*E)*U,e[8]=(a*D-l*R+c*w)*U,e[9]=(i*R-t*D-r*w)*U,e[10]=(d*_-v*S+g*b)*U,e[11]=(f*S-h*_-p*b)*U,e[12]=(l*C-a*I-o*w)*U,e[13]=(t*I-i*C+s*w)*U,e[14]=(v*E-d*y-m*b)*U,e[15]=(h*y-f*E+u*b)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,f=l+l,u=r*c,p=r*h,d=r*f,v=a*h,m=a*f,g=l*f,b=o*c,E=o*h,S=o*f,y=i.x,_=i.y,x=i.z;return s[0]=(1-(v+g))*y,s[1]=(p+S)*y,s[2]=(d-E)*y,s[3]=0,s[4]=(p-S)*_,s[5]=(1-(u+g))*_,s[6]=(m+b)*_,s[7]=0,s[8]=(d+E)*x,s[9]=(m-b)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ia.set(s[0],s[1],s[2]).length(),l=Ia.set(s[4],s[5],s[6]).length(),o=Ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,h=1/l,f=1/o;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=f,Gi.elements[9]*=f,Gi.elements[10]*=f,t.setFromRotationMatrix(Gi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Ci,o=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),d,v;if(o)d=r/(a-r),v=a*r/(a-r);else if(l===Ci)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===pr)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Ci,o=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),d,v;if(o)d=1/(a-r),v=a/(a-r);else if(l===Ci)d=-2/(a-r),v=-(a+r)/(a-r);else if(l===pr)d=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ia=new z,Gi=new He,a1=new z(0,0,0),o1=new z(1,1,1),lr=new z,Rc=new z,di=new z,r0=new He,a0=new Ot,Sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return r0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(r0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,o0=new z,Pa=new Ot,As=new He,Cc=new z,ko=new z,c1=new z,h1=new Ot,l0=new z(1,0,0),c0=new z(0,1,0),h0=new z(0,0,1),u0={type:"added"},u1={type:"removed"},La={type:"childadded",child:null},id={type:"childremoved",child:null},sd=!0,rd=!0,wn=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Sn,i=new Ot,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new rt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=sd,this.matrixWorldAutoUpdate=rd,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.multiply(Pa),this}rotateOnWorldAxis(e,t){return Pa.setFromAxisAngle(e,t),this.quaternion.premultiply(Pa),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,t){return o0.copy(e).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cc.copy(e):Cc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(ko,Cc,this.up):As.lookAt(Cc,ko,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Pa.setFromRotationMatrix(As),this.quaternion.premultiply(Pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u0),La.child=e,this.dispatchEvent(La),La.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u0),La.child=e,this.dispatchEvent(La),La.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),d=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rd=e}};wn.DEFAULT_UP=new z(0,1,0);var sn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ad(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=St.workingColorSpace){if(e=e1(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ad(a,r,e+1/3),this.g=ad(a,r,e),this.b=ad(a,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=Fg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return St.workingToColorSpace(qn.copy(this),e),Math.round(mt(qn.r*255,0,255))*65536+Math.round(mt(qn.g*255,0,255))*256+Math.round(mt(qn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(qn.copy(this),t);let i=qn.r,s=qn.g,r=qn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=tn){St.workingToColorSpace(qn.copy(this),e);let t=qn.r,i=qn.g,s=qn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ur),Vi.s===0&&(Vi.h=Ur.h),Ur.s===0&&(Ur.h=Vi.h);let i=jf(Vi.h,Ur.h,t),s=jf(Vi.s,Ur.s,t),r=jf(Vi.l,Ur.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Ae;Ae.NAMES=Fg;var rl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var us=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new z,Rs=new z,od=new z,Cs=new z,za=new z,Da=new z,f0=new z,ld=new z,cd=new z,hd=new z,ud=new Rt,fd=new Rt,dd=new Rt,al=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Wi.subVectors(s,t),Rs.subVectors(i,t),od.subVectors(e,t);let a=Wi.dot(Wi),l=Wi.dot(Rs),o=Wi.dot(od),c=Rs.dot(Rs),h=Rs.dot(od),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*o-l*h)*u,d=(a*h-l*o)*u;return r.set(1-p-d,d,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Cs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Cs.x),o.addScaledVector(a,Cs.y),o.addScaledVector(l,Cs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return ud.setScalar(0),fd.setScalar(0),dd.setScalar(0),ud.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,i),dd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ud,r.x),a.addScaledVector(fd,r.y),a.addScaledVector(dd,r.z),a}static isFrontFacing(e,t,i,s){return Wi.subVectors(i,t),Rs.subVectors(e,t),Wi.cross(Rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Wi.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;za.subVectors(s,i),Da.subVectors(r,i),ld.subVectors(e,i);let o=za.dot(ld),c=Da.dot(ld);if(o<=0&&c<=0)return t.copy(i);cd.subVectors(e,s);let h=za.dot(cd),f=Da.dot(cd);if(h>=0&&f<=h)return t.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(i).addScaledVector(za,a);hd.subVectors(e,r);let p=za.dot(hd),d=Da.dot(hd);if(d>=0&&p<=d)return t.copy(r);let v=p*c-o*d;if(v<=0&&c>=0&&d<=0)return l=c/(c-d),t.copy(i).addScaledVector(Da,l);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return f0.subVectors(r,s),l=(f-h)/(f-h+(p-d)),t.copy(s).addScaledVector(f0,l);let g=1/(m+v+u);return a=v*g,l=u*g,t.copy(i).addScaledVector(za,a).addScaledVector(Da,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ic.copy(i.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),Pc.subVectors(this.max,Ho),Na.subVectors(e.a,Ho),Fa.subVectors(e.b,Ho),Ua.subVectors(e.c,Ho),!pd(d1,Na,Fa,Ua,Pc)))return!1;cr.subVectors(Fa,Na),hr.subVectors(Ua,Fa),Br.subVectors(Na,Ua);let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-Br.z,Br.y,cr.z,0,-cr.x,hr.z,0,-hr.x,Br.z,0,-Br.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-Br.y,Br.x,0];return pd(t,Na,Fa,Ua,Pc)?(Lc.crossVectors(cr,hr),t=[Lc.x,Lc.y,Lc.z],pd(t,Na,Fa,Ua,Pc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Is=[new z,new z,new z,new z,new z,new z,new z,new z],Xi=new z,Ic=new Zi,Na=new z,Fa=new z,Ua=new z,cr=new z,hr=new z,Br=new z,Ho=new z,Pc=new z,Lc=new z,Or=new z,d1=[1,0,0,0,1,0,0,0,1];function pd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Or.fromArray(n,r);let l=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),o=e.dot(Or),c=t.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var _n=new z,zc=new ie,p1=0,ut=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pg,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?ip(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):t1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):n1(e,this.array)}};var Za=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ka=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ze=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},m1=new Zi,Go=new z,md=new z,zn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(md)),this.expandByPoint(Go.copy(e.center).sub(md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g1=0,Ai=new He,gd=new wn,Ba=new z,pi=new Zi,Vo=new Zi,ls=new z,Dc=new z,Nc=new z,lt=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J_(e)?Ka:Za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return gd.lookAt(e),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ba).negate(),this.translate(Ba.x,Ba.y,Ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dc.addVectors(this.boundingBox.min,pi.min),Nc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Dc),this.boundingBox.expandByPoint(Nc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Vo.setFromBufferAttribute(l),this.morphTargetsRelative?(Dc.addVectors(pi.min,Vo.min),Nc.addVectors(pi.max,Vo.max),pi.expandByPoint(Dc),pi.expandByPoint(Nc)):(pi.expandByPoint(Vo.min),pi.expandByPoint(Vo.max))}pi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ls.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ls));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ls.fromBufferAttribute(l,c),o&&(Ba.fromBufferAttribute(e,c),ls.add(Ba)),s=Math.max(s,i.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)l[C]=new z,o[C]=new z;let h=new z,f=new z,u=new z,p=new ie,d=new ie,v=new ie,m=new z,g=new z;function b(C,R,I){c[C]=c[R]=c[I]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),d.sub(p),v.sub(p);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(D),l[C].add(m),l[R].add(m),l[I].add(m),o[C].add(g),o[R].add(g),o[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){let I=E[C],D=I.start,P=I.count;for(let N=D,U=Math.min(e.count,D+P);N<U;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new z,y=new z,_=new z,x=new z;function w(C){_.fromBufferAttribute(s,C),x.copy(_);let R=l[C];S.copy(R),S.sub(_.multiplyScalar(_.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),y.crossVectors(x,R);let D=y.dot(o[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,D)}for(let C=0,R=i.count;C<R;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,l=new z,o=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(d,l.x,l.y,l.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ls.fromBufferAttribute(e,t),ls.normalize(),e.setXYZ(t,ls.x,ls.y,ls.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),p=0,d=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?p=o[v]*l.data.stride+l.offset:p=o[v]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new ut(u,h,f)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xd=new z,x1=new z,v1=new rt,qi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xd.subVectors(i,t).cross(x1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||v1.getNormalMatrix(e),s=this.coplanarPoint(xd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=lo,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gd,this.blendDst=Vd,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oh,this.stencilZFail=oh,this.stencilZPass=oh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ps=new z,vd=new z,Fc=new z,Uc=new z,Xr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vd.copy(e).add(t).multiplyScalar(.5),Fc.copy(t).sub(e).normalize(),Uc.copy(this.origin).sub(vd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fc),l=Uc.dot(this.direction),o=-Uc.dot(Fc),c=Uc.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*o-l,u=a*l-o,d=r*h,f>=0)if(u>=-d)if(u<=d){let v=1/h;f*=v,u*=v,p=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;else u<=-d?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-o),r),p=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),p=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),p=-f*f+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vd).addScaledVector(Fc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-u.z)*f,o=(e.max.z-u.z)*f):(l=(e.max.z-u.z)*f,o=(e.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,b=i.y-a.y,E=i.z-a.z,S=Math.abs(o),y=Math.abs(c),_=Math.abs(h),x,w,C,R,I,D,P,N,U,G,H,J;if(S>=y&&S>=_?(C=o,D=f,U=d,J=g,o>=0?(x=c,w=h,R=u,I=p,P=v,N=m,G=b,H=E):(x=h,w=c,R=p,I=u,P=m,N=v,G=E,H=b)):y>=_?(C=c,D=u,U=v,J=b,c>=0?(x=h,w=o,R=p,I=f,P=m,N=d,G=E,H=g):(x=o,w=h,R=f,I=p,P=d,N=m,G=g,H=E)):(C=h,D=p,U=m,J=E,h>=0?(x=o,w=c,R=f,I=u,P=d,N=v,G=g,H=b):(x=c,w=o,R=u,I=f,P=v,N=d,G=b,H=g)),C===0)return null;let k=x/C,q=w/C,ne=1/C,ce=R-k*D,Ue=I-q*D,$=P-k*U,pe=N-q*U,Ie=G-k*J,ke=H-q*J,be=Ie*pe-ke*$,$e=ce*ke-Ue*Ie,Kt=$*Ue-pe*ce;if(s){if(be<0||$e<0||Kt<0)return null}else if((be<0||$e<0||Kt<0)&&(be>0||$e>0||Kt>0))return null;let Je=be+$e+Kt;if(Je===0)return null;let vt=ne*(be*D+$e*U+Kt*J);return(Je>0?vt<0:vt>0)?null:this.at(vt/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=new He,kr=new Xr,Bc=new zn,p0=new z,Oc=new z,kc=new z,Hc=new z,m0=new z,g0=new z,x0=new z,Gc=new ie,Vc=new ie,Wc=new ie,_d=new Rt,Xc=new Rt,v0=new z,qc=new z,qe=class extends wn{constructor(e=new lt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Xc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(_d.fromBufferAttribute(a[c],t),l?Xc.addScaledVector(_d,f):Xc.addScaledVector(_d.sub(i),f))}i.add(Xc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),kr.copy(e.ray).recast(e.near),!(Bc.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Bc,p0)===null||kr.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(d0.copy(r).invert(),kr.copy(e.ray).applyMatrix4(d0),!(i.boundingBox!==null&&kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,y=E;S<y;S+=3){let _=l.getX(S),x=l.getX(S+1),w=l.getX(S+2);s=Yc(this,g,e,i,c,h,f,_,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let b=l.getX(m),E=l.getX(m+1),S=l.getX(m+2);s=Yc(this,a,e,i,c,h,f,b,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let d=0,v=u.length;d<v;d++){let m=u[d],g=a[m.materialIndex],b=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,y=E;S<y;S+=3){let _=S,x=S+1,w=S+2;s=Yc(this,g,e,i,c,h,f,_,x,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=d,g=v;m<g;m+=3){let b=m,E=m+1,S=m+2;s=Yc(this,a,e,i,c,h,f,b,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y1(n,e,t,i,s,r,a,l){let o;if(e.side===kn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===vr,l),o===null)return null;qc.copy(l),qc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qc);return c<t.near||c>t.far?null:{distance:c,point:qc.clone(),object:n}}function Yc(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Oc),n.getVertexAttribute("position",o,kc),n.getVertexAttribute("position",c,Hc);let h=y1(n,e,t,i,Oc,kc,Hc,v0);if(h){let f=new z;al.getBarycoord(v0,Oc,kc,Hc,f),s&&(n.getVertexAttribute("uv",l,Gc),n.getVertexAttribute("uv",o,Vc),n.getVertexAttribute("uv",c,Wc),h.uv=new ie().addScaledVector(Gc,f.x).addScaledVector(Vc,f.y).addScaledVector(Wc,f.z)),r&&(n.getVertexAttribute("uv1",l,Gc),n.getVertexAttribute("uv1",o,Vc),n.getVertexAttribute("uv1",c,Wc),h.uv1=new ie().addScaledVector(Gc,f.x).addScaledVector(Vc,f.y).addScaledVector(Wc,f.z)),a&&(n.getVertexAttribute("normal",l,m0),n.getVertexAttribute("normal",o,g0),n.getVertexAttribute("normal",c,x0),h.normal=new z().addScaledVector(m0,f.x).addScaledVector(g0,f.y).addScaledVector(x0,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new z,materialIndex:0};al.getNormal(Oc,kc,Hc,u.normal),h.face=u,h.barycoord=f}return h}var Wo=new Rt,_0=new Rt,y0=new Rt,M0=new Rt,Xo=new Rt,$c=new z,yd=new zn,b0=new He,Md=new Xr,ol=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rd,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$c),this.boundingBox.expandByPoint($c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$c),this.boundingSphere.expandByPoint($c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yd.copy(this.boundingSphere),yd.applyMatrix4(s),e.ray.intersectsSphere(yd)!==!1&&(b0.copy(s).invert(),Md.copy(e.ray).applyMatrix4(b0),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Md)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Xo.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Xo),i.x=Xo.x,i.y=Xo.y,i.z=Xo.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;_0.fromBufferAttribute(s.attributes.skinIndex,e),y0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wo.copy(t),t.set(0,0,0,0)):(Wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=y0.getComponent(r);if(a!==0){let l=_0.getComponent(r);M0.copy(Wo).applyMatrix4(i.boneInverses[l]).applyMatrix4(i.bones[l].matrixWorld),t.addScaledVector(M0,a)}}return t.isVector4&&(t.w=Wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ja=class extends wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends Ln{constructor(e=null,t=1,i=1,s,r,a,l,o,c=jt,h=jt,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},S0=new He,M1=new He,ll=class n{constructor(e=[],t=[]){this.uuid=Mr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new He;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:M1;S0.multiplyMatrices(l,t[r]),S0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new mi(t,e,e,Fn,Nn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Ja),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=i[s];e.boneInverses.push(l.toArray())}return e}},gi=class extends ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oa=new He,w0=new He,Zc=[],E0=new Zi,b1=new He,qo=new qe,Yo=new zn,an=class extends qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),E0.copy(e.boundingBox).applyMatrix4(Oa),this.boundingBox.union(E0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oa),Yo.copy(e.boundingSphere).applyMatrix4(Oa),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oa),w0.multiplyMatrices(i,Oa),qo.matrixWorld=w0,qo.raycast(e,Zc);for(let a=0,l=Zc.length;a<l;a++){let o=Zc[a];o.instanceId=r,o.object=this,t.push(o)}Zc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(s*this.count),s,this.count,ks,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hr=new zn,S1=new ie(.5,.5),Kc=new z,fs=class{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],b=r[12],E=r[13],S=r[14],y=r[15];if(s[0].setComponents(c-a,p-h,g-d,y-b).normalize(),s[1].setComponents(c+a,p+h,g+d,y+b).normalize(),s[2].setComponents(c+l,p+f,g+v,y+E).normalize(),s[3].setComponents(c-l,p-f,g-v,y-E).normalize(),i)s[4].setComponents(o,u,m,S).normalize(),s[5].setComponents(c-o,p-u,g-m,y-S).normalize();else if(s[4].setComponents(c-o,p-u,g-m,y-S).normalize(),t===Ci)s[5].setComponents(c+o,p+u,g+m,y+S).normalize();else if(t===pr)s[5].setComponents(o,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=S1.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kc.x=s.normal.x>0?e.max.x:e.min.x,Kc.y=s.normal.y>0?e.max.y:e.min.y,Kc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T0=new He,yh=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];T0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(T0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var mr=class extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mh=new z,bh=new z,A0=new He,$o=new Xr,Jc=new zn,bd=new z,R0=new z,ja=class extends wn{constructor(e=new lt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Mh.fromBufferAttribute(t,s-1),bh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Mh.distanceTo(bh);e.setAttribute("lineDistance",new Ze(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;A0.copy(s).invert(),$o.copy(e.ray).applyMatrix4(A0);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=p,m=d-1;v<m;v+=c){let g=h.getX(v),b=h.getX(v+1),E=jc(this,e,$o,o,g,b,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(d-1),m=h.getX(p),g=jc(this,e,$o,o,v,m,d-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=p,m=d-1;v<m;v+=c){let g=jc(this,e,$o,o,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=jc(this,e,$o,o,d-1,p,d-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function jc(n,e,t,i,s,r,a){let l=n.geometry.attributes.position;if(Mh.fromBufferAttribute(l,s),bh.fromBufferAttribute(l,r),t.distanceSqToSegment(Mh,bh,bd,R0)>i)return;bd.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bd);if(!(c<e.near||c>e.far))return{distance:c,point:R0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var C0=new z,I0=new z,qr=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)C0.fromBufferAttribute(t,s),I0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+C0.distanceTo(I0);e.setAttribute("lineDistance",new Ze(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qa=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},P0=new He,Id=new Xr,Qc=new zn,eh=new z,Yr=class extends wn{constructor(e=new lt,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(s),Qc.radius+=r,e.ray.intersectsSphere(Qc)===!1)return;P0.copy(s).invert(),Id.copy(e.ray).applyMatrix4(P0);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=u,v=p;d<v;d++){let m=c.getX(d);eh.fromBufferAttribute(f,m),L0(eh,m,o,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let d=u,v=p;d<v;d++)eh.fromBufferAttribute(f,d),L0(eh,d,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function L0(n,e,t,i,s,r,a){let l=Id.distanceSqToPoint(n);if(l<t){let o=new z;Id.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cl=class extends Ln{constructor(e=[],t=Os,i,s,r,a,l,o,c,h){super(e,t,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hl=class extends Ln{constructor(e,t,i,s,r,a,l,o,c){super(e,t,i,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends Ln{constructor(e,t,i=ji,s,r,a,l=jt,o=jt,c,h=hs,f=1){if(h!==hs&&h!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends Ds{constructor(e,t=ji,i=Os,s,r,a=jt,l=jt,o,c=hs){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fl=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class n extends lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function d(v,m,g,b,E,S,y,_,x,w,C){let R=S/x,I=y/w,D=S/2,P=y/2,N=_/2,U=x+1,G=w+1,H=0,J=0,k=new z;for(let q=0;q<G;q++){let ne=q*I-P;for(let ce=0;ce<U;ce++){let Ue=ce*R-D;k[v]=Ue*b,k[m]=ne*E,k[g]=N,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[g]=_>0?1:-1,h.push(k.x,k.y,k.z),f.push(ce/x),f.push(1-q/w),H+=1}}for(let q=0;q<w;q++)for(let ne=0;ne<x;ne++){let ce=u+ne+U*q,Ue=u+ne+U*(q+1),$=u+(ne+1)+U*(q+1),pe=u+(ne+1)+U*q;o.push(ce,Ue,pe),o.push(Ue,$,pe),J+=6}l.addGroup(p,J,C),p+=J,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var un=class n extends lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,v=[],m=i/2,g=0;b(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function b(){let S=new z,y=new z,_=0,x=(t-e)/i;for(let w=0;w<=r;w++){let C=[],R=w/r,I=R*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,N=P*o+l,U=Math.sin(N),G=Math.cos(N);y.x=I*U,y.y=-R*i+m,y.z=I*G,f.push(y.x,y.y,y.z),S.set(U,x,G).normalize(),u.push(S.x,S.y,S.z),p.push(P,1-R),C.push(d++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=v[C][w],I=v[C+1][w],D=v[C+1][w+1],P=v[C][w+1];(e>0||C!==0)&&(h.push(R,I,P),_+=3),(t>0||C!==r-1)&&(h.push(I,D,P),_+=3)}c.addGroup(g,_,0),g+=_}function E(S){let y=d,_=new ie,x=new z,w=0,C=S===!0?e:t,R=S===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),d++;let I=d;for(let D=0;D<=s;D++){let N=D/s*o+l,U=Math.cos(N),G=Math.sin(N);x.x=C*G,x.y=m*R,x.z=C*U,f.push(x.x,x.y,x.z),u.push(0,R,0),_.x=U*.5+.5,_.y=G*.5*R+.5,p.push(_.x,_.y),d++}for(let D=0;D<s;D++){let P=y+D,N=I+D;S===!0?h.push(N,N+1,P):h.push(N+1,N,P),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new ie:new z);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],a=[],l=new z,o=new He;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,d))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(o.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,p=c-this.aY;o=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sh=class extends eo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sp(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,p=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,p*=h,s(a,l,u,p)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var z0=new z,D0=new z,Sd=new sp,wd=new sp,Ed=new sp,wh=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(D0.subVectors(s[0],s[1]).add(s[0]),c=D0);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(z0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=z0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Sd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,v,m),wd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,v,m),Ed.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,v,m)}else this.curveType==="catmullrom"&&(Sd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ed.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Sd.calc(o),wd.calc(o),Ed.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function N0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function w1(n,e){let t=1-n;return t*t*e}function E1(n,e){return 2*(1-n)*n*e}function T1(n,e){return n*n*e}function Jo(n,e,t,i){return w1(n,e)+E1(n,t)+T1(n,i)}function A1(n,e){let t=1-n;return t*t*t*e}function R1(n,e){let t=1-n;return 3*t*t*n*e}function C1(n,e){return 3*(1-n)*n*n*e}function I1(n,e){return n*n*n*e}function jo(n,e,t,i,s){return A1(n,e)+R1(n,t)+C1(n,i)+I1(n,s)}var dl=class extends xi{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(jo(e,s.x,r.x,a.x,l.x),jo(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends xi{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(jo(e,s.x,r.x,a.x,l.x),jo(e,s.y,r.y,a.y,l.y),jo(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends xi{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends xi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends xi{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends xi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Jo(e,s.x,r.x,a.x),Jo(e,s.y,r.y,a.y),Jo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(N0(l,o.x,c.x,h.x,f.x),N0(l,o.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Pd=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:wh,CubicBezierCurve:dl,CubicBezierCurve3:Eh,EllipseCurve:eo,LineCurve:pl,LineCurve3:Th,QuadraticBezierCurve:ml,QuadraticBezierCurve3:Ah,SplineCurve:gl}),Rh=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Pd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xl=class extends Rh{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pl(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ml(this.currentPoint.clone(),new ie(e,t),new ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let l=new dl(this.currentPoint.clone(),new ie(e,t),new ie(i,s),new ie(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new gl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,l,o),this}absellipse(e,t,i,s,r,a,l,o){let c=new eo(e,t,i,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},to=class extends xl{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xl().fromJSON(s))}return this}};function P1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ug(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i&&(r=F1(n,e,r,t)),n.length>80*t){l=n[0],o=n[1];let h=l,f=o;for(let u=t;u<s;u+=t){let p=n[u],d=n[u+1];p<l&&(l=p),d<o&&(o=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return vl(r,a,t,l,o,c,0),a}function Ug(n,e,t,i,s){let r;if(s===Y1(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=F0(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=F0(a/i|0,n[a],n[a+1],r);return r&&no(r,r.next)&&(yl(r),r=r.next),r}function $r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(no(t,t.next)||nn(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function vl(n,e,t,i,s,r,a){if(!n)return;!a&&r&&H1(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(r?z1(n,i,s,r):L1(n)){e.push(o.i,n.i,c.i),yl(n),n=c.next,l=c.next;continue}if(n=c,n===l){a?a===1?(n=D1($r(n),e),vl(n,e,t,i,s,r,2)):a===2&&N1(n,e,t,i,s,r):vl($r(n),e,t,i,s,r,1);break}}}function L1(n){let e=n.prev,t=n,i=n.next;if(nn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,l=e.y,o=t.y,c=i.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),p=Math.max(l,o,c),d=i.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Zo(s,l,r,o,a,c,d.x,d.y)&&nn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function z1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(nn(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(l,o,c),d=Math.min(h,f,u),v=Math.max(l,o,c),m=Math.max(h,f,u),g=Ld(p,d,e,t,i),b=Ld(v,m,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=g&&S&&S.z<=b;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==a&&Zo(l,h,o,f,c,u,E.x,E.y)&&nn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&Zo(l,h,o,f,c,u,S.x,S.y)&&nn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=v&&E.y>=d&&E.y<=m&&E!==s&&E!==a&&Zo(l,h,o,f,c,u,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&Zo(l,h,o,f,c,u,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function D1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!no(i,s)&&Og(i,t,t.next,s)&&_l(i,s)&&_l(s,i)&&(e.push(i.i,t.i,s.i),yl(t),yl(t.next),t=n=s),t=t.next}while(t!==n);return $r(t)}function N1(n,e,t,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&W1(a,l)){let o=kg(a,l);a=$r(a,a.next),o=$r(o,o.next),vl(a,e,t,i,s,r,0),vl(o,e,t,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function F1(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*i,o=r<a-1?e[r+1]*i:n.length,c=Ug(n,l,o,i,!1);c===c.next&&(c.steiner=!0),s.push(V1(c))}s.sort(U1);for(let r=0;r<s.length;r++)t=B1(s[r],t);return t}function U1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function B1(n,e){let t=O1(n,e);if(!t)return e;let i=kg(t,n);return $r(i,i.next),$r(t,t.next)}function O1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(no(n,t))return t;do{if(no(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=o&&i!==t.x&&Bg(s<c?i:r,s,o,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);_l(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&k1(a,t)))&&(a=t,h=f)}t=t.next}while(t!==l);return a}function k1(n,e){return nn(n.prev,n,e.prev)<0&&nn(e.next,n,n.next)<0}function H1(n,e,t,i){let s=n;do s.z===0&&(s.z=Ld(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G1(s)}function G1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ld(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function V1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Bg(n,e,t,i,s,r,a,l){return(s-a)*(e-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(i-l)}function Zo(n,e,t,i,s,r,a,l){return!(n===a&&e===l)&&Bg(n,e,t,i,s,r,a,l)}function W1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X1(n,e)&&(_l(n,e)&&_l(e,n)&&q1(n,e)&&(nn(n.prev,n,e.prev)||nn(n,e.prev,e))||no(n,e)&&nn(n.prev,n,n.next)>0&&nn(e.prev,e,e.next)>0)}function nn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function no(n,e){return n.x===e.x&&n.y===e.y}function Og(n,e,t,i){let s=nh(nn(n,e,t)),r=nh(nn(n,e,i)),a=nh(nn(t,i,n)),l=nh(nn(t,i,e));return!!(s!==r&&a!==l||s===0&&th(n,t,e)||r===0&&th(n,i,e)||a===0&&th(t,n,i)||l===0&&th(t,e,i))}function th(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nh(n){return n>0?1:n<0?-1:0}function X1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Og(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _l(n,e){return nn(n.prev,n,n.next)<0?nn(n,e,n.next)>=0&&nn(n,n.prev,e)>=0:nn(n,e,n.prev)<0||nn(n,n.next,e)<0}function q1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kg(n,e){let t=zd(n.i,n.x,n.y),i=zd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function F0(n,e,t,i){let s=zd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Dd=class{static triangulate(e,t,i=2){return P1(e,t,i)}},Wr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];U0(e),B0(i,e);let a=e.length;t.forEach(U0);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,B0(i,t[o]);let l=Dd.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function U0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function B0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ml=class n extends lt{constructor(e=new to([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:$1,E,S=!1,y,_,x,w;if(g){E=g.getSpacedPoints(h),S=!0,u=!1;let te=g.isCatmullRomCurve3?g.closed:!1;y=g.computeFrenetFrames(h,te),_=new z,x=new z,w=new z}u||(m=0,p=0,d=0,v=0);let C=l.extractPoints(c),R=C.shape,I=C.holes;!Wr.isClockWise(R)&&(R=R.reverse());for(let te=0,me=I.length;te<me;te++){let ue=I[te];Wr.isClockWise(ue)&&(I[te]=ue.reverse())}function P(te){let ue=10000000000000001e-36,Pe=te[0];for(let ye=1;ye<=te.length;ye++){let ct=ye%te.length,Ve=te[ct],yt=Ve.x-Pe.x,Tt=Ve.y-Pe.y,zt=yt*yt+Tt*Tt,O=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Pe.x),Math.abs(Pe.y)),xn=ue*O*O;if(zt<=xn){te.splice(ct,1),ye--;continue}Pe=Ve}}P(R),I.forEach(P);let N=I.length,U=R;for(let te=0;te<N;te++){let me=I[te];R=R.concat(me)}function G(te,me,ue){return me||Qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,ue)}let H=R.length;function J(te,me,ue){let Pe,ye,ct,Ve=te.x-me.x,yt=te.y-me.y,Tt=ue.x-te.x,zt=ue.y-te.y,O=Ve*Ve+yt*yt,xn=Ve*zt-yt*Tt;if(Math.abs(xn)>Number.EPSILON){let Mt=Math.sqrt(O),Xt=Math.sqrt(Tt*Tt+zt*zt),fe=me.x-yt/Mt,cn=me.y+Ve/Mt,je=ue.x-zt/Xt,nt=ue.y+Tt/Xt,L=((je-fe)*zt-(nt-cn)*Tt)/(Ve*zt-yt*Tt);Pe=fe+Ve*L-te.x,ye=cn+yt*L-te.y;let T=Pe*Pe+ye*ye;if(T<=2)return new ie(Pe,ye);ct=Math.sqrt(T/2)}else{let Mt=!1;Ve>Number.EPSILON?Tt>Number.EPSILON&&(Mt=!0):Ve<-Number.EPSILON?Tt<-Number.EPSILON&&(Mt=!0):Math.sign(yt)===Math.sign(zt)&&(Mt=!0),Mt?(Pe=-yt,ye=Ve,ct=Math.sqrt(O)):(Pe=Ve,ye=yt,ct=Math.sqrt(O/2))}return new ie(Pe/ct,ye/ct)}let k=[];for(let te=0,me=U.length,ue=me-1,Pe=te+1;te<me;te++,ue++,Pe++)ue===me&&(ue=0),Pe===me&&(Pe=0),k[te]=J(U[te],U[ue],U[Pe]);let q=[],ne,ce=k.concat();for(let te=0,me=N;te<me;te++){let ue=I[te];ne=[];for(let Pe=0,ye=ue.length,ct=ye-1,Ve=Pe+1;Pe<ye;Pe++,ct++,Ve++)ct===ye&&(ct=0),Ve===ye&&(Ve=0),ne[Pe]=J(ue[Pe],ue[ct],ue[Ve]);q.push(ne),ce=ce.concat(ne)}let Ue;if(m===0)Ue=Wr.triangulateShape(U,I);else{let te=[],me=[];for(let ue=0;ue<m;ue++){let Pe=ue/m,ye=p*Math.cos(Pe*Math.PI/2),ct=d*Math.sin(Pe*Math.PI/2)+v;for(let Ve=0,yt=U.length;Ve<yt;Ve++){let Tt=G(U[Ve],k[Ve],ct);$e(Tt.x,Tt.y,-ye),Pe===0&&te.push(Tt)}for(let Ve=0,yt=N;Ve<yt;Ve++){let Tt=I[Ve];ne=q[Ve];let zt=[];for(let O=0,xn=Tt.length;O<xn;O++){let Mt=G(Tt[O],ne[O],ct);$e(Mt.x,Mt.y,-ye),Pe===0&&zt.push(Mt)}Pe===0&&me.push(zt)}}Ue=Wr.triangulateShape(te,me)}let $=Ue.length,pe=d+v;for(let te=0;te<H;te++){let me=u?G(R[te],ce[te],pe):R[te];S?(x.copy(y.normals[0]).multiplyScalar(me.x),_.copy(y.binormals[0]).multiplyScalar(me.y),w.copy(E[0]).add(x).add(_),$e(w.x,w.y,w.z)):$e(me.x,me.y,0)}for(let te=1;te<=h;te++)for(let me=0;me<H;me++){let ue=u?G(R[me],ce[me],pe):R[me];S?(x.copy(y.normals[te]).multiplyScalar(ue.x),_.copy(y.binormals[te]).multiplyScalar(ue.y),w.copy(E[te]).add(x).add(_),$e(w.x,w.y,w.z)):$e(ue.x,ue.y,f/h*te)}for(let te=m-1;te>=0;te--){let me=te/m,ue=p*Math.cos(me*Math.PI/2),Pe=d*Math.sin(me*Math.PI/2)+v;for(let ye=0,ct=U.length;ye<ct;ye++){let Ve=G(U[ye],k[ye],Pe);$e(Ve.x,Ve.y,f+ue)}for(let ye=0,ct=I.length;ye<ct;ye++){let Ve=I[ye];ne=q[ye];for(let yt=0,Tt=Ve.length;yt<Tt;yt++){let zt=G(Ve[yt],ne[yt],Pe);S?$e(zt.x,zt.y+E[h-1].y,E[h-1].x+ue):$e(zt.x,zt.y,f+ue)}}}Ie(),ke();function Ie(){let te=s.length/3;if(u){let me=0,ue=H*me;for(let Pe=0;Pe<$;Pe++){let ye=Ue[Pe];Kt(ye[2]+ue,ye[1]+ue,ye[0]+ue)}me=h+m*2,ue=H*me;for(let Pe=0;Pe<$;Pe++){let ye=Ue[Pe];Kt(ye[0]+ue,ye[1]+ue,ye[2]+ue)}}else{for(let me=0;me<$;me++){let ue=Ue[me];Kt(ue[2],ue[1],ue[0])}for(let me=0;me<$;me++){let ue=Ue[me];Kt(ue[0]+H*h,ue[1]+H*h,ue[2]+H*h)}}i.addGroup(te,s.length/3-te,0)}function ke(){let te=s.length/3,me=0;be(U,me),me+=U.length;for(let ue=0,Pe=I.length;ue<Pe;ue++){let ye=I[ue];be(ye,me),me+=ye.length}i.addGroup(te,s.length/3-te,1)}function be(te,me){let ue=te.length;for(;--ue>=0;){let Pe=ue,ye=ue-1;ye<0&&(ye=te.length-1);for(let ct=0,Ve=h+m*2;ct<Ve;ct++){let yt=H*ct,Tt=H*(ct+1),zt=me+Pe+yt,O=me+ye+yt,xn=me+ye+Tt,Mt=me+Pe+Tt;Je(zt,O,xn,Mt)}}}function $e(te,me,ue){o.push(te),o.push(me),o.push(ue)}function Kt(te,me,ue){vt(te),vt(me),vt(ue);let Pe=s.length/3,ye=b.generateTopUV(i,s,Pe-3,Pe-2,Pe-1);It(ye[0]),It(ye[1]),It(ye[2])}function Je(te,me,ue,Pe){vt(te),vt(me),vt(Pe),vt(me),vt(ue),vt(Pe);let ye=s.length/3,ct=b.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);It(ct[0]),It(ct[1]),It(ct[3]),It(ct[1]),It(ct[2]),It(ct[3])}function vt(te){s.push(o[te*3+0]),s.push(o[te*3+1]),s.push(o[te*3+2])}function It(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Z1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];i.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pd[s.type]().fromJSON(s)),new n(i,e.options)}},$1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],l=e[i*3],o=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(l,o),new ie(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],p=e[s*3+1],d=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ie(a,1-o),new ie(c,1-f),new ie(u,1-d),new ie(v,1-g)]:[new ie(l,1-o),new ie(h,1-f),new ie(p,1-d),new ie(m,1-g)]}};function Z1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bl=class n extends lt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,f=new z,u=new ie,p=new z,d=new z,v=new z,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=g*1,p.y=-m,p.z=g*0,v.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),o.push(p.x,p.y,p.z),v.copy(d)}for(let b=0;b<=t;b++){let E=i+b*h*s,S=Math.sin(E),y=Math.cos(E);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*S,f.y=e[_].y,f.z=e[_].x*y,a.push(f.x,f.y,f.z),u.x=b/t,u.y=_/(e.length-1),l.push(u.x,u.y);let x=o[3*_+0]*S,w=o[3*_+1],C=o[3*_+0]*y;c.push(x,w,C)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let S=E+b*e.length,y=S,_=S+e.length,x=S+e.length+1,w=S+1;r.push(y,_,w),r.push(x,w,_)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class n extends lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,f=e/l,u=t/o,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*u-a;for(let E=0;E<c;E++){let S=E*f-r;d.push(S,-b,0),v.push(0,0,1),m.push(E/l),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let b=0;b<l;b++){let E=b+c*g,S=b+c*(g+1),y=b+1+c*(g+1),_=b+1+c*g;p.push(E,S,_),p.push(S,y,_)}this.setIndex(p),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Sl=class n extends lt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let l=[],o=[],c=[],h=[],f=e,u=(t-e)/s,p=new z,d=new ie;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),o.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}f+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let b=g+m,E=b,S=b+i+1,y=b+i+2,_=b+1;l.push(E,S,_),l.push(S,y,_)}}this.setIndex(l),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zr=class n extends lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new z,u=new z,p=[],d=[],v=[],m=[];for(let g=0;g<=i;g++){let b=[],E=g/i,S=a+E*l,y=e*Math.cos(S),_=Math.sqrt(e*e-y*y),x=0;g===0&&a===0?x=.5/t:g===i&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;f.x=-_*Math.cos(R),f.y=y,f.z=_*Math.sin(R),d.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(C+x,1-E),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let E=h[g][b+1],S=h[g][b],y=h[g+1][b],_=h[g+1][b+1];(g!==0||a>0)&&p.push(E,S,_),(g!==i-1||o<Math.PI)&&p.push(S,y,_)}this.setIndex(p),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wl=class n extends lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new z,p=new z,d=new z;for(let v=0;v<=i;v++){let m=a+v/i*l;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(g/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,S=(s+1)*v+m;o.push(g,b,S),o.push(b,E,S)}this.setIndex(o),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function aa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(O0(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(O0(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yn(n){let e={};for(let t=0;t<n.length;t++){let i=aa(n[t]);for(let s in i)e[s]=i[s]}return e}function O0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function K1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Gs={clone:aa,merge:Yn},J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=j1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var so=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ch=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ih=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Q1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function k0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=n[l+o]}return s}function ey(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ph=class extends gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gr,endingEnd:Gr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Vr:r=e,l=2*t-i;break;case el:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Vr:a=e,o=2*i-t;break;case el:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-t)/(s-t),v=d*d,m=v*d,g=-u*m+2*u*v-u*d,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*d+1,E=(-1-p)*m+(1.5+p)*v+.5*d,S=p*m-p*v;for(let y=0;y!==l;++y)r[y]=g*a[h+y]+b*a[c+y]+E*a[o+y]+S*a[f+y];return r}},Tl=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},Lh=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zh=class extends gr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-t)/(s-t),v=1-d;for(let m=0;m!==l;++m)r[m]=a[c+m]*v+a[o+m]*d;return r}let u=l*2,p=e-1;for(let d=0;d!==l;++d){let v=a[c+d],m=a[o+d],g=p*u+d*2,b=f[g],E=f[g+1],S=e*u+d*2,y=h[S],_=h[S+1],x=ny(i,t,b,y,s);r[d]=Hg(x,v,E,_,m)}return r}};function Hg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ty(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ny(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=Hg(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=ty(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var ai=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ko(e.settings)&&(i.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case gh:t=this.InterpolantFactoryMethodLinear;break;case ah:t=this.InterpolantFactoryMethodSmooth;break;case Cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return gh;case this.InterpolantFactoryMethodSmooth:return ah;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ko(this.settings)&&(H0(this.settings.inTangents,e),H0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ko(this.settings)&&(G0(this.settings.inTangents,e),G0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Qe("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Q_(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ah,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let v=t[f+d];if(v!==t[u+d]||v!==t[p+d]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function H0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function G0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=gh;var Ns=class extends ai{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Qo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Al.prototype.ValueTypeName="color";var ro=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};ro.prototype.ValueTypeName="number";var Dh=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-l,a,c,o);return r}},xr=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Dh(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ai{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Qo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends ai{constructor(e,t,i,s){super(e,t,i,s)}};Kr.prototype.ValueTypeName="vector";var Jr=class{constructor(e="",t=-1,i=[],s=wu){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Mr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,l=i.length;a!==l;++a)t.push(sy(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(ai.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=Q1(o);o=k0(o,1,h),c=k0(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new ro(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function iy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ro;case"vector":case"vector2":case"vector3":case"vector4":return Kr;case"color":return Al;case"quaternion":return xr;case"bool":case"boolean":return Ns;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function sy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iy(n.type);if(n.times===void 0){let i=[],s=[];ey(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ko(n.settings)&&(t.settings={inTangents:fr(n.settings.inTangents,Float32Array),outTangents:fr(n.settings.outTangents,Float32Array)}),t}var dr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(V0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!V0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function V0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nh=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gg=new Nh,jr=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=new WeakMap,Fh=class extends jr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=dr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ka.get(a);f===void 0&&(f=[],ka.set(a,f)),f.push({onLoad:t,onError:s})}return a}let l=Xa("img");function o(){h(),t&&t(this);let f=ka.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}ka.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),dr.remove(`image:${e}`);let u=ka.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onError&&d.onError(f)}ka.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),dr.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Rl=class extends jr{constructor(e){super(e)}load(e,t,i,s){let r=new Ln,a=new Fh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Us=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qr=class extends Us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Td=new He,W0=new z,X0=new z,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;W0.setFromMatrixPosition(e.matrixWorld),t.position.copy(W0),X0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(X0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=new z,sh=new Ot,cs=new z,Cl=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ih,sh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ih,sh,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ur=new z,q0=new ie,Y0=new ie,On=class extends Cl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Jf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,q0,Y0),t.subVectors(Y0,q0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nd=class extends ea{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=il*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Il=class extends Us{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fd=class extends ea{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},ds=class extends Us{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ji=class extends Cl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pl=class extends Us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ll=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ad=new WeakMap,zl=class extends jr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=dr.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ad.has(a)===!0?(s&&s(Ad.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return dr.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ad.set(o,c),dr.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});dr.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ha=-90,Ga=1,ao=class extends wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Ha,Ga,e,t);s.layers=this.layers,this.add(s);let r=new On(Ha,Ga,e,t);r.layers=this.layers,this.add(r);let a=new On(Ha,Ga,e,t);a.layers=this.layers,this.add(a);let l=new On(Ha,Ga,e,t);l.layers=this.layers,this.add(l);let o=new On(Ha,Ga,e,t);o.layers=this.layers,this.add(o);let c=new On(Ha,Ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Uh=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ry.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ry(){this._document.hidden===!1&&this.reset()}var Bh=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)i[r+l]=i[l];a=t}else{a+=t;let l=t/a;this._mixBufferRegion(i,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=t*this._origIndex;this._mixBufferRegion(i,s,o,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(i[o]!==i[o+t]){l.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Ot.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,a,e,t,e,i),Ot.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=t+l;e[o]=e[o]*a+e[i+l]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]+e[i+a]*s}}},ap="\\[\\]\\.:\\/",ay=new RegExp("["+ap+"]","g"),op="[^"+ap+"]",oy="[^"+ap.replace("\\.","")+"]",ly=/((?:WC+[\/:])*)/.source.replace("WC",op),cy=/(WCOD+)?/.source.replace("WCOD",oy),hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),uy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),fy=new RegExp("^"+ly+cy+hy+uy+"$"),dy=["material","materials","bones","map"],rh=["__proto__","constructor","prototype"],Ud=class{constructor(e,t,i){let s=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(e){let t=fy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(rh.includes(i)||rh.includes(t.objectIndex)||rh.includes(s)||rh.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Ud;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oh=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,l=new Array(a),o={endingStart:Gr,endingEnd:Gr};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);l[c]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,l=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let o=(e-r)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let a=this._updateTime(t),l=this._updateWeight(e);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bg:for(let h=0,f=o.length;h!==f;++h)o[h].evaluate(a),c[h].accumulateAdditive(l);break;case wu:default:for(let h=0,f=o.length;h!==f;++h)o[h].evaluate(a),c[h].accumulate(s,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Mg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===_g){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let l=Math.floor(s/t);s-=t*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(i?(s.endingStart=Vr,s.endingEnd=Vr):(e?s.endingStart=this.zeroSlopeAtStart?Vr:Gr:s.endingStart=el,t?s.endingEnd=this.zeroSlopeAtEnd?Vr:Gr:s.endingEnd=el),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=t,l[1]=r+e,o[1]=i,this}},py=new Float32Array(1),Nl=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,l=e._interpolants,o=i.uuid,c=this._bindingsByRootAndName,h=c.get(o);h===void 0&&(h=new Map,c.set(o,h));for(let f=0;f!==r;++f){let u=s[f],p=u.name,d=h.get(p);if(d!==void 0)++d.referenceCount,a[f]=d;else{if(d=a[f],d!==void 0){d._cacheIndex===null&&(++d.referenceCount,this._addInactiveBinding(d,o,p));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;d=new Bh($t.create(i,p,v),u.ValueTypeName,u.getValueSize()),++d.referenceCount,this._addInactiveBinding(d,o,p),a[f]=d}l[f].resultBuffer=d.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let l=a.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(i,e)}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,o[h]=c,o.pop(),e._byClipCacheIndex=null;let f=l.actionByRoot,u=(e._localRoot||this._root).uuid;f.delete(u),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(i,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,l=a.get(s),o=t[t.length-1],c=e._cacheIndex;o._cacheIndex=c,t[c]=o,t.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Tl(new Float32Array(2),new Float32Array(2),1,py),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Jr.findByName(s,e):e,l=a!==null?a.uuid:e,o=this._actionsByClip.get(l),c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=wu),o!==void 0){let f=o.actionByRoot.get(r);if(f!==void 0&&f.blendMode===i)return f;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Oh(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,l,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Jr.findByName(i,e):e,a=r?r.uuid:e,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s.get(i);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(i)}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a of i.values()){let l=a.actionByRoot.get(t);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Bd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function lp(n,e,t,i){let s=my(i);switch(t){case Kd:return n*e;case ks:return n*e/s.components*s.byteLength;case Xh:return n*e/s.components*s.byteLength;case yr:return n*e*2/s.components*s.byteLength;case qh:return n*e*2/s.components*s.byteLength;case Jd:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case Yh:return n*e*4/s.components*s.byteLength;case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ql:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Jh:return Math.max(n,16)*Math.max(e,8)/4;case $h:case Kh:return Math.max(n,8)*Math.max(e,8)/2;case jh:case Qh:case tu:case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case eu:case $l:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vu:case _u:case yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Mu:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zl:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function my(n){switch(n){case Dn:case qd:return{byteLength:1,components:1};case co:case Yd:case Mn:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case ji:case Gh:case Nn:return{byteLength:4,components:1};case $d:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hx(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sy(n){let e=new WeakMap;function t(o,c){let h=o.array,f=o.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let v=u[p],m=u[d];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,v=u.length;d<v;d++){let m=u[d];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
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
#endif`,Ty=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ay=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ry=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iy=`#ifdef USE_AOMAP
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
#endif`,Py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ly=`#ifdef USE_BATCHING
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
#endif`,zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uy=`#ifdef USE_IRIDESCENCE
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
#endif`,By=`#ifdef USE_BUMPMAP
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yy=`#define PI 3.141592653589793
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
} // validated`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",eM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rM=`#ifdef USE_ENVMAP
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
#endif`,aM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hM=`#ifdef USE_GRADIENTMAP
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
}`,uM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mM=`#ifdef USE_ANISOTROPY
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
#endif`,gM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_M=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yM=`PhysicalMaterial material;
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
#endif`,MM=`uniform sampler2D dfgLUT;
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
}`,bM=`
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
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
#endif`,wM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,EM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,TM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,AM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,CM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,LM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zM=`#if defined( USE_POINTS_UV )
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
#endif`,DM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UM=`#if defined( USE_MORPHCOLORS )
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
#endif`,BM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OM=`#ifdef USE_MORPHTARGETS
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
#endif`,kM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,GM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qM=`#ifdef USE_NORMALMAP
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
#endif`,YM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lb=`float getShadowMask() {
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
}`,cb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,db=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wb=`uniform sampler2D t2D;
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`uniform float backgroundBlurriness;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`#include <common>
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
}`,Ib=`#if DEPTH_PACKING == 3200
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
}`,Pb=`#define DISTANCE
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
}`,Lb=`#define DISTANCE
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Db=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`uniform float scale;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,Ob=`#define LAMBERT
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
}`,kb=`#define LAMBERT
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
}`,Hb=`#define MATCAP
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
}`,Gb=`#define MATCAP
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
}`,Vb=`#define NORMAL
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
}`,Wb=`#define NORMAL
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
}`,Xb=`#define PHONG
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
}`,qb=`#define PHONG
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
}`,Yb=`#define STANDARD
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
}`,$b=`#define STANDARD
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
}`,Zb=`#define TOON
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
}`,Kb=`#define TOON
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
}`,Jb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,eS=`uniform vec3 color;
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
}`,tS=`uniform float rotation;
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
}`,nS=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:wy,alphahash_pars_fragment:Ey,alphamap_fragment:Ty,alphamap_pars_fragment:Ay,alphatest_fragment:Ry,alphatest_pars_fragment:Cy,aomap_fragment:Iy,aomap_pars_fragment:Py,batching_pars_vertex:Ly,batching_vertex:zy,begin_vertex:Dy,beginnormal_vertex:Ny,bsdfs:Fy,iridescence_fragment:Uy,bumpmap_pars_fragment:By,clipping_planes_fragment:Oy,clipping_planes_pars_fragment:ky,clipping_planes_pars_vertex:Hy,clipping_planes_vertex:Gy,color_fragment:Vy,color_pars_fragment:Wy,color_pars_vertex:Xy,color_vertex:qy,common:Yy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Zy,displacementmap_vertex:Ky,emissivemap_fragment:Jy,emissivemap_pars_fragment:jy,colorspace_fragment:Qy,colorspace_pars_fragment:eM,envmap_fragment:tM,envmap_common_pars_fragment:nM,envmap_pars_fragment:iM,envmap_pars_vertex:sM,envmap_physical_pars_fragment:mM,envmap_vertex:rM,fog_vertex:aM,fog_pars_vertex:oM,fog_fragment:lM,fog_pars_fragment:cM,gradientmap_pars_fragment:hM,lightmap_pars_fragment:uM,lights_lambert_fragment:fM,lights_lambert_pars_fragment:dM,lights_pars_begin:pM,lights_toon_fragment:gM,lights_toon_pars_fragment:xM,lights_phong_fragment:vM,lights_phong_pars_fragment:_M,lights_physical_fragment:yM,lights_physical_pars_fragment:MM,lights_fragment_begin:bM,lights_fragment_maps:SM,lights_fragment_end:wM,lightprobes_pars_fragment:EM,logdepthbuf_fragment:TM,logdepthbuf_pars_fragment:AM,logdepthbuf_pars_vertex:RM,logdepthbuf_vertex:CM,map_fragment:IM,map_pars_fragment:PM,map_particle_fragment:LM,map_particle_pars_fragment:zM,metalnessmap_fragment:DM,metalnessmap_pars_fragment:NM,morphinstance_vertex:FM,morphcolor_vertex:UM,morphnormal_vertex:BM,morphtarget_pars_vertex:OM,morphtarget_vertex:kM,normal_fragment_begin:HM,normal_fragment_maps:GM,normal_pars_fragment:VM,normal_pars_vertex:WM,normal_vertex:XM,normalmap_pars_fragment:qM,clearcoat_normal_fragment_begin:YM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:ZM,iridescence_pars_fragment:KM,opaque_fragment:JM,packing:jM,premultiplied_alpha_fragment:QM,project_vertex:eb,dithering_fragment:tb,dithering_pars_fragment:nb,roughnessmap_fragment:ib,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:rb,shadowmap_pars_vertex:ab,shadowmap_vertex:ob,shadowmask_pars_fragment:lb,skinbase_vertex:cb,skinning_pars_vertex:hb,skinning_vertex:ub,skinnormal_vertex:fb,specularmap_fragment:db,specularmap_pars_fragment:pb,tonemapping_fragment:mb,tonemapping_pars_fragment:gb,transmission_fragment:xb,transmission_pars_fragment:vb,uv_pars_fragment:_b,uv_pars_vertex:yb,uv_vertex:Mb,worldpos_vertex:bb,background_vert:Sb,background_frag:wb,backgroundCube_vert:Eb,backgroundCube_frag:Tb,cube_vert:Ab,cube_frag:Rb,depth_vert:Cb,depth_frag:Ib,distance_vert:Pb,distance_frag:Lb,equirect_vert:zb,equirect_frag:Db,linedashed_vert:Nb,linedashed_frag:Fb,meshbasic_vert:Ub,meshbasic_frag:Bb,meshlambert_vert:Ob,meshlambert_frag:kb,meshmatcap_vert:Hb,meshmatcap_frag:Gb,meshnormal_vert:Vb,meshnormal_frag:Wb,meshphong_vert:Xb,meshphong_frag:qb,meshphysical_vert:Yb,meshphysical_frag:$b,meshtoon_vert:Zb,meshtoon_frag:Kb,points_vert:Jb,points_frag:jb,shadow_vert:Qb,shadow_frag:eS,sprite_vert:tS,sprite_frag:nS},ec=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new cl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Bs});r.uniforms.tEquirect.value=t;let a=new qe(s,r),l=t.minFilter;return t.minFilter===vi&&(t.minFilter=dn),new ao(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ao(1,10,null),this._boxMesh=new qe(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Os||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(n,e,t){return new ec(n,{minFilter:vi,generateMipmaps:e,type:Mn,colorSpace:tl,depthBuffer:t})}function fo(n,e,t){return new on({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:kn,blending:Bs,depthTest:!1,depthWrite:!1})}function Vg(n){return fo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wg(n){return fo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var iS=256,Xg=256,sS=512,up=class{constructor(e){this._cubeMapGenerator=new Ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eu(6/r),16),iS),l=Math.min(2*a,Xg),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cu(a,!1,!1),i.texture.minFilter=dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rS());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Os||e.mapping===_r?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eu(s),Xg),sS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rS(){return fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},gs={basic:{uniforms:Yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Yn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Yn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Yn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Yn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Yn([Te.points,Te.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Yn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Yn([Te.common,Te.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Yn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Yn([Te.sprite,Te.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Yn([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Yn([Te.lights,Te.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};gs.physical={uniforms:Yn([gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Tu={r:0,b:0,g:0},aS=new He,ux=new rt;ux.set(-1,0,0,0,1,0,0,0,1);function oS(n,e,t,i,s,r){let a=new Ae(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,p=new WeakMap,d=null;function v(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let x=_.mapping;(x===Os||x===_r||x===Gl||x===Vl)&&y.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(y):_=e.get(_)}return _}function m(y){let _=y.background,x=p.get(y);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(y,x));let w=y.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==w){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new up(n)),x.renderTarget=d.fromTexture(_,w,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(y){let _=!1,x=v(y);x===null?E(a,l):x&&x.isColor&&(E(x,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new qe(new kt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:aa(gs.backgroundCube.uniforms),vertexShader:gs.backgroundCube.vertexShader,fragmentShader:gs.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(aS.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ux),c.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new qe(new yn(2,2),new on({name:"BackgroundMaterial",uniforms:aa(gs.background.uniforms),vertexShader:gs.background.vertexShader,fragmentShader:gs.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.toneMapped=St.getTransfer(x.colorSpace)!==Dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null))}function E(y,_){y.getRGB(Tu,rp(n)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,E(a,l)},render:g,addToRenderList:b,dispose:S}}function lS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(I,D,P,N,U){let G=!1,H=f(I,N,P,D);r!==H&&(r=H,c(r.object)),G=p(I,N,P,U),G&&d(I,N,P,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(I,D,P,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function o(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,D,P,N){let U=N.wireframe===!0,G=i[D.id];G===void 0&&(G={},i[D.id]=G);let H=I.isInstancedMesh===!0?I.id:0,J=G[H];J===void 0&&(J={},G[H]=J);let k=J[P.id];k===void 0&&(k={},J[P.id]=k);let q=k[U];return q===void 0&&(q=u(o()),k[U]=q),q}function u(I){let D=[],P=[],N=[];for(let U=0;U<t;U++)D[U]=0,P[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:N,object:I,attributes:{},index:null}}function p(I,D,P,N){let U=r.attributes,G=D.attributes,H=0,J=P.getAttributes();for(let k in J)if(J[k].location>=0){let ne=U[k],ce=G[k];if(ce===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ce=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ce=I.instanceColor)),ne===void 0||ne.attribute!==ce||ce&&ne.data!==ce.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function d(I,D,P,N){let U={},G=D.attributes,H=0,J=P.getAttributes();for(let k in J)if(J[k].location>=0){let ne=G[k];ne===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));let ce={};ce.attribute=ne,ne&&ne.data&&(ce.data=ne.data),U[k]=ce,H++}r.attributes=U,r.attributesNum=H,r.index=N}function v(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let P=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;P[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),U[I]!==D&&(n.vertexAttribDivisor(I,D),U[I]=D)}function b(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,N=D.length;P<N;P++)D[P]!==I[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function E(I,D,P,N,U,G,H){H===!0?n.vertexAttribIPointer(I,D,P,U,G):n.vertexAttribPointer(I,D,P,N,U,G)}function S(I,D,P,N){v();let U=N.attributes,G=P.getAttributes(),H=D.defaultAttributeValues;for(let J in G){let k=G[J];if(k.location>=0){let q=U[J];if(q===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let ne=q.normalized,ce=q.itemSize,Ue=e.get(q);if(Ue===void 0)continue;let $=Ue.buffer,pe=Ue.type,Ie=Ue.bytesPerElement,ke=pe===n.INT||pe===n.UNSIGNED_INT||q.gpuType===Gh;if(q.isInterleavedBufferAttribute){let be=q.data,$e=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Kt=q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Je=0;Je<k.locationSize;Je++)g(k.location+Je,be.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Je=0;Je<k.locationSize;Je++)m(k.location+Je);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Je=0;Je<k.locationSize;Je++)E(k.location+Je,ce/k.locationSize,pe,ne,$e*Ie,(Kt+ce/k.locationSize*Je)*Ie,ke)}else{if(q.isInstancedBufferAttribute){for(let be=0;be<k.locationSize;be++)g(k.location+be,q.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<k.locationSize;be++)m(k.location+be);n.bindBuffer(n.ARRAY_BUFFER,$);for(let be=0;be<k.locationSize;be++)E(k.location+be,ce/k.locationSize,pe,ne,ce*Ie,ce/k.locationSize*be*Ie,ke)}}else if(H!==void 0){let ne=H[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(k.location,ne);break;case 3:n.vertexAttrib3fv(k.location,ne);break;case 4:n.vertexAttrib4fv(k.location,ne);break;default:n.vertexAttrib1fv(k.location,ne)}}}}b()}function y(){C();for(let I in i){let D=i[I];for(let P in D){let N=D[P];for(let U in N){let G=N[U];for(let H in G)h(G[H].object),delete G[H];delete N[U]}}delete i[I]}}function _(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let N=D[P];for(let U in N){let G=N[U];for(let H in G)h(G[H].object),delete G[H];delete N[U]}}delete i[I.id]}function x(I){for(let D in i){let P=i[D];for(let N in P){let U=P[N];if(U[I.id]===void 0)continue;let G=U[I.id];for(let H in G)h(G[H].object),delete G[H];delete U[I.id]}}}function w(I){for(let D in i){let P=i[D],N=I.isInstancedMesh===!0?I.id:0,U=P[N];if(U!==void 0){for(let G in U){let H=U[G];for(let J in H)h(H[J].object),delete H[J];delete U[G]}delete P[N],Object.keys(P).length===0&&delete i[D]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function cS(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),t.update(c,i,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function hS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Fn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let w=x===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Dn&&x!==Nn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:S,maxSamples:y,samples:_}}function uS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qi,l=new rt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,E=b*4,S=g.clippingState||null;o.value=S,S=h(d,u,E,p);for(let y=0;y!==E;++y)S[y]=t[y];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,d){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=o.value,d!==!0||m===null){let g=p+v*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,S=p;E!==v;++E,S+=4)a.copy(f[E]).applyMatrix4(b,l),a.normal.toArray(m,S),m[S+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var qg=256,fS=3,dS=20,fx=256,dx=16,pS=3,mS=new z,gS=new Ae,uo=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=mS}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,d=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(gS));let m=new ao(i,s,h);return m.position.copy(l),m.update(o,e),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qg,Eu(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===_r?this._setSize(e.image.length===0?qg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Cu(e,!1,!1),i=Math.log2(e)-fS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xS(),this._integrationMaterial=vS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dx);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-pS)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(fx*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_S());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function xS(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fx}u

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
	`)}function vS(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dx}},`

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
	`)}function _S(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dS}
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
	`)}function yS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Gl||p===Vl)if(e.has(u)){let d=e.get(u).texture;return l(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let v=new ec(d.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),l(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Gl||p===Vl,v=p===Os||p===_r;if(d||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new uo(n)),m=d?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return d&&b&&b.height>0||v&&b&&o(b)?(i===null&&(i=new uo(n)),m=d?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,p){return p===Gl?u.mapping=Os:p===Vl&&(u.mapping=_r),u}function o(u){let p=0,d=6;for(let v=0;v<d;v++)u[v]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function MS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function bS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function l(d){o(d.target)}function o(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],a.unregister(d);let v=r.get(d);v&&(e.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(d){let v=d.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function f(d){let v=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,E=m.count>=65535?Ka:Za,S=new E(Math.ceil(b/3)*6,1),y=S.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,C=0;w<b;w+=3){let R=x[w+0],I=x[w+1],D=x[w+2];y[C++]=R,y[C++]=I,y[C++]=I,y[C++]=D,y[C++]=D,y[C++]=R}}else{g=m.version;for(let x=0,w=0;x<b;x+=3){let C=x+0,R=x+1,I=x+2;y[w++]=C,y[w++]=R,y[w++]=R,y[w++]=I,y[w++]=I,y[w++]=C}}S.version=g;let _=r.get(d);_&&e.remove(_),r.set(d,S)}function u(d){let v=r.get(d);if(v){let m=d.index;m!==null&&v.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function SS(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*a,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function wS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ES(n,e,t){let i=new WeakMap,s=new Rt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==f){let C=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],E=0;p===!0&&(E=1),d===!0&&(E=2),v===!0&&(E=3);let S=l.attributes.position.count*E,y=1;S>e.maxTextureSize&&(y=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let _=new Float32Array(S*y*4*f),x=new zs(_,S,y,f);x.type=Nn,x.needsUpdate=!0;let w=E*4;for(let R=0;R<f;R++){let I=m[R],D=g[R],P=b[R],N=S*y*4*R;for(let U=0;U<I.count;U++){let G=U*w;p===!0&&(s.fromBufferAttribute(I,U),_[N+G+0]=s.x,_[N+G+1]=s.y,_[N+G+2]=s.z,_[N+G+3]=0),d===!0&&(s.fromBufferAttribute(D,U),_[N+G+4]=s.x,_[N+G+5]=s.y,_[N+G+6]=s.z,_[N+G+7]=0),v===!0&&(s.fromBufferAttribute(P,U),_[N+G+8]=s.x,_[N+G+9]=s.y,_[N+G+10]=s.z,_[N+G+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ie(S,y)},i.set(l,u),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function TS(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var AS={[Fl]:"LINEAR_TONE_MAPPING",[Ul]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[Hl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function RS(n,e,t,i,s,r){let a=new rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new lt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let f=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new qe(h,f),p=new Ji(-1,1,1,-1,0,1),d=null,v=null,m=!1,g,b=null,E=[],S=!1,y=performance.now();this.setSize=function(_,x){a.setSize(_,x),l!==null&&l.setSize(_,x),o!==null&&o.setSize(_,x);for(let w=0;w<E.length;w++){let C=E[w];C.setSize&&C.setSize(_,x)}},this.setEffects=function(_){E=_,S=E.length>0&&E[0].isRenderPass===!0;let x=a.width,w=a.height;E.length>0&&l===null&&(l=new rn(x,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new rn(x,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&E.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ds(x,w),r===!0&&(c.format=ps,c.type=ra)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<E.length;R++){let I=E[R];I.setSize&&I.setSize(x,w),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(_,x){if(m||_.toneMapping===Pi&&E.length===0)return!1;if(b=x,x!==null){let w=x.width,C=x.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return S===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=Pi,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,m=!0;let x=performance.now(),w=(x-y)/1e3;y=x;let C=a,R=l;for(let I=0;I<E.length;I++){let D=E[I];D.enabled!==!1&&(D.render(_,R,C,w),D.needsSwap!==!1&&(C=R,R=R===l?o:l))}if(d!==_.outputColorSpace||v!==_.toneMapping){d=_.outputColorSpace,v=_.toneMapping,f.defines={},St.getTransfer(d)===Dt&&(f.defines.SRGB_TRANSFER="");let I=AS[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(b),_.render(u,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var px=new Ln,mx=new Ds(1,1),gx=new ul(1),xx=new zs,vx=new _h,_x=new cl,Yg=[],$g=[],Zg=new Float32Array(16),Kg=new Float32Array(9),Jg=new Float32Array(4);function po(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yg[s];if(r===void 0&&(r=new Float32Array(s),Yg[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pu(n,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function CS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function IS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function PS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function LS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function zS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Jg.set(i),n.uniformMatrix2fv(this.addr,!1,Jg),Tn(t,i)}}function DS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Kg.set(i),n.uniformMatrix3fv(this.addr,!1,Kg),Tn(t,i)}}function NS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Zg.set(i),n.uniformMatrix4fv(this.addr,!1,Zg),Tn(t,i)}}function FS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function US(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function BS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function OS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function kS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function HS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function GS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function VS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function Lu(n){return n.version===0&&(n.compareFunction=ep,n.needsUpdate=!0),n}function WS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lu(mx):r=px,t.setTexture2D(e||r,s)}function XS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||vx,s)}function qS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lu(gx):r=_x,t.setTextureCube(e||r,s)}function YS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||xx,s)}function $S(n){switch(n){case 5126:return CS;case 35664:return IS;case 35665:return PS;case 35666:return LS;case 35674:return zS;case 35675:return DS;case 35676:return NS;case 5124:case 35670:return FS;case 35667:case 35671:return US;case 35668:case 35672:return BS;case 35669:case 35673:return OS;case 5125:return kS;case 36294:return HS;case 36295:return GS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return YS}}function ZS(n,e){n.uniform1fv(this.addr,e)}function KS(n,e){let t=po(e,this.size,2);n.uniform2fv(this.addr,t)}function JS(n,e){let t=po(e,this.size,3);n.uniform3fv(this.addr,t)}function jS(n,e){let t=po(e,this.size,4);n.uniform4fv(this.addr,t)}function QS(n,e){let t=po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ew(n,e){let t=po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tw(n,e){let t=po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nw(n,e){n.uniform1iv(this.addr,e)}function iw(n,e){n.uniform2iv(this.addr,e)}function sw(n,e){n.uniform3iv(this.addr,e)}function rw(n,e){n.uniform4iv(this.addr,e)}function aw(n,e){n.uniform1uiv(this.addr,e)}function ow(n,e){n.uniform2uiv(this.addr,e)}function lw(n,e){n.uniform3uiv(this.addr,e)}function cw(n,e){n.uniform4uiv(this.addr,e)}function hw(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lu(mx):a=px;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function uw(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vx,r[a])}function fw(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lu(gx):a=_x;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function dw(n,e,t){let i=this.cache,s=e.length,r=Pu(t,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xx,r[a])}function pw(n){switch(n){case 5126:return ZS;case 35664:return KS;case 35665:return JS;case 35666:return jS;case 35674:return QS;case 35675:return ew;case 35676:return tw;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return aw;case 36294:return ow;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}var fp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$S(t.type)}},dp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pw(t.type)}},pp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},cp=/(\w+)(\])?(\[|\.)?/g;function jg(n,e){n.seq.push(e),n.map[e.id]=e}function mw(n,e,t){let i=n.name,s=i.length;for(cp.lastIndex=0;;){let r=cp.exec(i),a=cp.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){jg(t,c===void 0?new fp(l,n,e):new dp(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new pp(l),jg(t,f)),t=f}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);mw(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Qg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gw=37297,xw=0;function vw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var ex=new rt;function _w(n){St._getMatrix(ex,St.workingColorSpace,n);let e=`mat3( ${ex.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case nl:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vw(n.getShaderSource(e),l)}else return r}function yw(n,e){let t=_w(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mw={[Fl]:"Linear",[Ul]:"Reinhard",[Bl]:"Cineon",[sa]:"ACESFilmic",[kl]:"AgX",[Hl]:"Neutral",[Ol]:"Custom"};function bw(n,e){let t=Mw[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new z;function Sw(){St.getLuminanceCoefficients(Au);let n=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ww(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function Ew(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Ql(n){return n!==""}function nx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ix(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Aw=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(n){return n.replace(Aw,Rw)}function Rw(n,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mp(t)}var Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sx(n){return n.replace(Cw,Iw)}function Iw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Pw={[ta]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function Lw(n){return Pw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zw={[_r]:"ENVMAP_MODE_REFRACTION"};function Dw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nw={[kh]:"ENVMAP_BLENDING_MULTIPLY",[mg]:"ENVMAP_BLENDING_MIX",[gg]:"ENVMAP_BLENDING_ADD"};function Fw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nw[n.combine]||"ENVMAP_BLENDING_NONE"}function Uw(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Lw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dw(t),f=Fw(t),u=ww(t),p=Ew(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ql).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ql).join(`
`),m.length>0&&(m+=`
`)):(v=[rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),m=[rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?bw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,yw("linearToOutputTexel",t.outputColorSpace),Sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),a=mp(a),a=nx(a,t),a=ix(a,t),l=mp(l),l=nx(l,t),l=ix(l,t),a=sx(a),l=sx(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+a,E=g+m+l,S=Qg(s,s.VERTEX_SHADER,b),y=Qg(s,s.FRAGMENT_SHADER,E);s.attachShader(d,S),s.attachShader(d,y),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function _(R){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(y)||"",N=I.trim(),U=D.trim(),G=P.trim(),H=!0,J=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,S,y);else{let k=tx(s,S,"vertex"),q=tx(s,y,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+k+`
`+q)}else N!==""?We("WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(J=!1);J&&(R.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(y),x=new ho(s,d),w=Tw(s,d)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,gw)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xw++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=y,this}var Bw=0,gp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xp(e),t.set(e,i)),i}},xp=class{constructor(e){this.id=Bw++,this.code=e,this.usedTimes=0}};function Ow(n){return n===yr||n===$l||n===Zl}function kw(n,e,t,i,s,r){let a=new sl,l=new gp,o=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return o.add(x),x===0?"uv":`uv${x}`}function d(x,w,C,R,I,D){let P=R.fog,N=I.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||U,G),J=u[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ne=q!==void 0?q.length:0,ce=0;N.morphAttributes.position!==void 0&&(ce=1),N.morphAttributes.normal!==void 0&&(ce=2),N.morphAttributes.color!==void 0&&(ce=3);let Ue,$,pe,Ie;if(J){let we=gs[J];Ue=we.vertexShader,$=we.fragmentShader}else{Ue=x.vertexShader,$=x.fragmentShader;let we=l.getVertexShaderStage(x),pt=l.getFragmentShaderStage(x);l.update(x,we,pt),pe=we.id,Ie=pt.id}let ke=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),$e=I.isInstancedMesh===!0,Kt=I.isBatchedMesh===!0,Je=!!x.map,vt=!!x.matcap,It=!!H,te=It&&H.isPMREMTexture===!0,me=!!x.aoMap,ue=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,ct=!!x.displacementMap,Ve=!!x.emissiveMap,yt=!!x.metalnessMap,Tt=!!x.roughnessMap,zt=x.anisotropy>0,O=x.clearcoat>0,xn=x.diffuseRoughness>0,Mt=x.dispersion>0,Xt=x.retroreflectivity>0,fe=x.iridescence>0,cn=x.sheen>0,je=x.transmission>0,nt=zt&&!!x.anisotropyMap,L=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,se=xn&&!!x.diffuseRoughnessMap,ee=fe&&!!x.iridescenceMap,de=fe&&!!x.iridescenceThicknessMap,xe=cn&&!!x.sheenColorMap,j=cn&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,ze=!!x.specularIntensityMap,F=je&&!!x.transmissionMap,Z=je&&!!x.thicknessMap,re=!!x.gradientMap,he=!!x.alphaMap,Me=x.alphaTest>0,Se=!!x.alphaHash,et=!!x.extensions,ae=Pi;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ae=n.toneMapping);let dt=te?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:$,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Kt,batchingColor:Kt&&I._colorsTexture!==null,instancing:$e,instancingColor:$e&&I.instanceColor!==null,instancingMorph:$e&&I.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:vt,envMap:It,envMapMode:It&&H.mapping,envMapPMREM:te,envMapMaxLod:te?dt.length-1:null,envMapSize:te?dt[0].width:null,aoMap:me,lightMap:ue,bumpMap:Pe,normalMap:ye,displacementMap:ct,emissiveMap:Ve,normalMapObjectSpace:ye&&x.normalMapType===wg,normalMapTangentSpace:ye&&x.normalMapType===Kl,packedNormalMap:ye&&x.normalMapType===Kl&&Ow(x.normalMap.format),metalnessMap:yt,roughnessMap:Tt,anisotropy:zt,anisotropyMap:nt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:xn,diffuseRoughnessMap:se,dispersion:Mt,retroreflection:Xt,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:cn,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ge,specularIntensityMap:ze,transmission:je,transmissionMap:F,thicknessMap:Z,gradientMap:re,opaque:x.transparent===!1&&x.blending===lo&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:Se,combine:x.combine,mapUv:Je&&p(x.map.channel),aoMapUv:me&&p(x.aoMap.channel),lightMapUv:ue&&p(x.lightMap.channel),bumpMapUv:Pe&&p(x.bumpMap.channel),normalMapUv:ye&&p(x.normalMap.channel),displacementMapUv:ct&&p(x.displacementMap.channel),emissiveMapUv:Ve&&p(x.emissiveMap.channel),metalnessMapUv:yt&&p(x.metalnessMap.channel),roughnessMapUv:Tt&&p(x.roughnessMap.channel),anisotropyMapUv:nt&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(x.sheenRoughnessMap.channel),specularMapUv:Q&&p(x.specularMap.channel),specularColorMapUv:ge&&p(x.specularColorMap.channel),specularIntensityMapUv:ze&&p(x.specularIntensityMap.channel),transmissionMapUv:F&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:he&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||zt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Je||he),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:be,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||Kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=o.has(1),Oe.vertexUv2s=o.has(2),Oe.vertexUv3s=o.has(3),o.clear(),Oe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let w=u[x.type],C;if(w){let R=gs[w];C=Gs.clone(R.uniforms)}else C=x.uniforms;return C}function E(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new Uw(n,w,x,s),c.push(C),h.set(w,C)),C}function S(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){l.remove(x)}function _(){l.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:b,acquireProgram:E,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:_}}function Hw(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Gw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ax(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ox(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,d,v,m,g){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=d,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=g),e++,b}function o(u,p,d,v,m,g,b){b.reversedDepth===!0&&(m=-m);let E=l(u,p,d,v,m,g);d.transmission>0?i.push(E):d.transparent===!0?s.push(E):t.push(E)}function c(u,p,d,v,m,g){let b=l(u,p,d,v,m,g);d.transmission>0?i.unshift(b):d.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,p){t.length>1&&t.sort(u||Gw),i.length>1&&i.sort(p||ax),s.length>1&&s.sort(p||ax)}function f(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Vw(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ox,n.set(i,[a])):s>=r.length?(a=new ox,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ww(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ae};break;case"SpotLight":t={position:new z,direction:new z,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Xw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qw=0;function Yw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $w(n){let e=new Ww,t=Xw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new He,a=new He;function l(c){let h=0,f=0,u=0,p=0,d=0,v=0,m=0,g=0,b=0,E=0,S=0,y=0,_=0,x=0,w=0,C=0;c.sort(Yw);for(let I=0,D=c.length;I<D;I++){let P=c[I],N=P.color,U=P.intensity,G=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yr?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(P.isSunLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,q=t.get(P);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[d]=q,i.sunShadowMap[d]=H;let ne=k.getViewportCount();for(let ce=0;ce<ne;ce++)i.sunShadowMatrix[v+ce]=k.getMatrix(ce),i.sunShadowCascade[v+ce]=k._cascadeData[ce];v+=ne,d++}i.sun[p]=J,p++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,q=t.get(P);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,y++}i.directional[m]=J,m++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(N).multiplyScalar(U),J.distance=G,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[b]=J;let k=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,k.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[b]=k.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.spotShadow[b]=q,i.spotShadowMap[b]=H,x++}b++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(N).multiplyScalar(U),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=J,E++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let k=P.shadow,q=t.get(P);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=J,g++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(U),J.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[S]=J,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==d||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=E,i.point.length=g,i.hemi.length=S,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=d,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=w,i.version=qw++)}function o(c,h){let f=0,u=0,p=0,d=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let S=c[b];if(S.isSunLight){let y=i.sun[f];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:l,setupView:o,state:i}}function lx(n){let e=new $w(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function o(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Zw(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new lx(n),e.set(s,[l])):r>=a.length?(l=new lx(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var Kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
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
}`,jw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Qw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],cx=new He,jl=new z,hp=new z;function e2(n,e,t){let i=new fs,s=new ie,r=new ie,a=new Rt,l=new Ch,o=new Ih,c={},h=t.maxTextureSize,f={[vr]:kn,[kn]:vr,[Ht]:Ht},u=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Kw,fragmentShader:Jw}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new lt;d.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qe(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let g=this.type;this.render=function(_,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===K0&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=_.length;N<U;N++){let G=_[N],H=G.shadow;if(H===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===oo){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rn(s.x,s.y,{format:yr,type:Mn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Ds(s.x,s.y,Nn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=hs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt}else G.isPointLight?(H.map=new ec(s.x),H.map.depthTexture=new ul(s.x,ji)):(H.map=new rn(s.x,s.y),H.map.depthTexture=new Ds(s.x,s.y,ji)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=hs,this.type===ta?(H.map.depthTexture.compareFunction=k?Qd:jd,H.map.depthTexture.minFilter=dn,H.map.depthTexture.magFilter=dn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,w);let ne=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let ce=0;ce<q;ce++){let Ue=H.getCamera(ce);if(G.isPointLight){let $=H.camera,pe=H.matrix,Ie=G.distance||$.far;Ie!==$.far&&($.far=Ie,$.updateProjectionMatrix()),jl.setFromMatrixPosition(G.matrixWorld),$.position.copy(jl),hp.copy($.position),hp.add(jw[ce]),$.up.copy(Qw[ce]),$.lookAt(hp),$.updateMatrixWorld(),pe.makeTranslation(-jl.x,-jl.y,-jl.z),cx.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cx,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(H.map),n.clear());let $=H.getViewport(ce);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(a)}i=H.getFrustum(ce),S(x,w,Ue,G,ne,this.type)}H.isPointLightShadow!==!0&&this.type===oo&&b(H,w),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,R,I)};function b(_,x){let w=e.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new rn(s.x,s.y,{format:yr,type:Mn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(x,null,w,u,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(x,null,w,p,v,null)}function E(_,x,w,C){let R=null,I=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?o:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,P=x.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[P];U===void 0&&(U=R.clone(),N[P]=U,x.addEventListener("dispose",y)),R=U}if(R.visible=x.visible,R.wireframe=x.wireframe,C===oo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=w}return R}function S(_,x,w,C,R,I){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&I===oo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let N=e.update(_),U=_.material;if(Array.isArray(U)){let G=N.groups;for(let H=0,J=G.length;H<J;H++){let k=G[H],q=U[k.materialIndex];if(q&&q.visible){let ne=E(_,q,C,I);_.onBeforeShadow(n,_,x,w,N,ne,k),n.renderBufferDirect(w,null,N,ne,_,k),_.onAfterShadow(n,_,x,w,N,ne,k)}}}else if(U.visible){let G=E(_,U,C,I);_.onBeforeShadow(n,_,x,w,N,G,null),n.renderBufferDirect(w,null,N,G,_,null),_.onAfterShadow(n,_,x,w,N,G,null)}}let P=_.children;for(let N=0,U=P.length;N<U;N++)S(P[N],x,w,C,R,I)}function y(_){_.target.removeEventListener("dispose",y);for(let w in c){let C=c[w],R=_.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function t2(n,e){function t(){let F=!1,Z=new Rt,re=null,he=new Rt(0,0,0,0);return{setMask:function(Me){re!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Se,et,ae,dt){dt===!0&&(Me*=ae,Se*=ae,et*=ae),Z.set(Me,Se,et,ae),he.equals(Z)===!1&&(n.clearColor(Me,Se,et,ae),he.copy(Z))},reset:function(){F=!1,re=null,he.set(-1,0,0,0)}}}function i(){let F=!1,Z=!1,re=null,he=null,Me=null;return{setReversed:function(Se){if(Z!==Se){let et=e.get("EXT_clip_control");Se?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Z=Se;let ae=Me;Me=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(Se){Se?be(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(Se){re!==Se&&!F&&(n.depthMask(Se),re=Se)},setFunc:function(Se){if(Z&&(Se=Ng[Se]),he!==Se){switch(Se){case lh:n.depthFunc(n.NEVER);break;case ch:n.depthFunc(n.ALWAYS);break;case hh:n.depthFunc(n.LESS);break;case Wa:n.depthFunc(n.LEQUAL);break;case uh:n.depthFunc(n.EQUAL);break;case fh:n.depthFunc(n.GEQUAL);break;case dh:n.depthFunc(n.GREATER);break;case ph:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Me!==Se&&(Me=Se,Z&&(Se=1-Se),n.clearDepth(Se))},reset:function(){F=!1,re=null,he=null,Me=null,Z=!1}}}function s(){let F=!1,Z=null,re=null,he=null,Me=null,Se=null,et=null,ae=null,dt=null;return{setTest:function(Oe){F||(Oe?be(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Oe){Z!==Oe&&!F&&(n.stencilMask(Oe),Z=Oe)},setFunc:function(Oe,we,pt){(re!==Oe||he!==we||Me!==pt)&&(n.stencilFunc(Oe,we,pt),re=Oe,he=we,Me=pt)},setOp:function(Oe,we,pt){(Se!==Oe||et!==we||ae!==pt)&&(n.stencilOp(Oe,we,pt),Se=Oe,et=we,ae=pt)},setLocked:function(Oe){F=Oe},setClear:function(Oe){dt!==Oe&&(n.clearStencil(Oe),dt=Oe)},reset:function(){F=!1,Z=null,re=null,he=null,Me=null,Se=null,et=null,ae=null,dt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],v=null,m=!1,g=null,b=null,E=null,S=null,y=null,_=null,x=null,w=new Ae(0,0,0),C=0,R=!1,I=null,D=null,P=null,N=null,U=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=J>=2);let q=null,ne={},ce=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),$=new Rt().fromArray(ce),pe=new Rt().fromArray(Ue);function Ie(F,Z,re,he){let Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<re;et++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Z+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}let ke={};ke[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),be(n.DEPTH_TEST),a.setFunc(Wa),ye(!1),ct(Od),be(n.CULL_FACE),ue(Bs);function be(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function $e(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Kt(F,Z){return F===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[F]===Z?!1:(n.bindFramebuffer(F,Z),u[F]=Z,!0)}function Je(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),u[F]||null}function vt(F,Z){let re=d,he=!1;if(F){re=p.get(Z),re===void 0&&(re=[],p.set(Z,re));let Me=F.textures;if(re.length!==Me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,et=Me.length;Se<et;Se++)re[Se]=n.COLOR_ATTACHMENT0+Se;re.length=Me.length,he=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,he=!0);he&&n.drawBuffers(re)}function It(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let te={[ia]:n.FUNC_ADD,[j0]:n.FUNC_SUBTRACT,[Q0]:n.FUNC_REVERSE_SUBTRACT};te[eg]=n.MIN,te[tg]=n.MAX;let me={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[Gd]:n.SRC_ALPHA,[hg]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[ag]:n.DST_ALPHA,[rg]:n.ONE_MINUS_SRC_COLOR,[Vd]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[og]:n.ONE_MINUS_DST_ALPHA,[ug]:n.CONSTANT_COLOR,[fg]:n.ONE_MINUS_CONSTANT_COLOR,[dg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(F,Z,re,he,Me,Se,et,ae,dt,Oe){if(F===Bs){m===!0&&($e(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),F!==J0){if(F!==g||Oe!==R){if((b!==ia||y!==ia)&&(n.blendEquation(n.FUNC_ADD),b=ia,y=ia),Oe)switch(F){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case na:n.blendFunc(n.ONE,n.ONE);break;case kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}E=null,S=null,_=null,x=null,w.set(0,0,0),C=0,g=F,R=Oe}return}Me=Me||Z,Se=Se||re,et=et||he,(Z!==b||Me!==y)&&(n.blendEquationSeparate(te[Z],te[Me]),b=Z,y=Me),(re!==E||he!==S||Se!==_||et!==x)&&(n.blendFuncSeparate(me[re],me[he],me[Se],me[et]),E=re,S=he,_=Se,x=et),(ae.equals(w)===!1||dt!==C)&&(n.blendColor(ae.r,ae.g,ae.b,dt),w.copy(ae),C=dt),g=F,R=!1}function Pe(F,Z){F.side===Ht?$e(n.CULL_FACE):be(n.CULL_FACE);let re=F.side===kn;Z&&(re=!re),ye(re),F.blending===lo&&F.transparent===!1?ue(Bs):ue(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;l.setTest(he),he&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function ct(F){F!==$0?(be(n.CULL_FACE),F!==D&&(F===Od?n.cullFace(n.BACK):F===Z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),D=F}function Ve(F){F!==P&&(H&&n.lineWidth(F),P=F)}function yt(F,Z,re){F?(be(n.POLYGON_OFFSET_FILL),(N!==Z||U!==re)&&(N=Z,U=re,a.getReversed()&&(Z=-Z,re=-re),n.polygonOffset(Z,re))):$e(n.POLYGON_OFFSET_FILL)}function Tt(F){F?be(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function zt(F){F===void 0&&(F=n.TEXTURE0+G-1),q!==F&&(n.activeTexture(F),q=F)}function O(F,Z,re){re===void 0&&(q===null?re=n.TEXTURE0+G-1:re=q);let he=ne[re];he===void 0&&(he={type:void 0,texture:void 0},ne[re]=he),(he.type!==F||he.texture!==Z)&&(q!==re&&(n.activeTexture(re),q=re),n.bindTexture(F,Z||ke[F]),he.type=F,he.texture=Z)}function xn(){let F=ne[q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Xt(){try{n.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function fe(){try{n.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function cn(){try{n.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function V(){try{n.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function se(){try{n.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ee(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function de(F,Z){f[F]!==Z&&(n.pixelStorei(F,Z),f[F]=Z)}function xe(F){$.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function j(F){pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function Q(F,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let he=re.get(F);he===void 0&&(he=n.getUniformBlockIndex(Z,F.name),n.uniformBlockBinding(Z,he,he),re.set(F,he))}function ge(F,Z,re){let Me=c.get(Z).get(F);o[Me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,re),o[Me]=re)}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,ne={},u={},o={},p=new WeakMap,d=[],v=null,m=!1,g=null,b=null,E=null,S=null,y=null,_=null,x=null,w=new Ae(0,0,0),C=0,R=!1,I=null,D=null,P=null,N=null,U=null,$.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:be,disable:$e,bindFramebuffer:Kt,getBoundFramebuffer:Je,drawBuffers:vt,useProgram:It,setBlending:ue,setMaterial:Pe,setFlipSided:ye,setCullFace:ct,setLineWidth:Ve,setPolygonOffset:yt,setScissorTest:Tt,activeTexture:zt,bindTexture:O,unbindTexture:xn,compressedTexImage2D:Mt,compressedTexImage3D:Xt,texImage2D:V,texImage3D:se,pixelStorei:de,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:ge,texStorage2D:L,texStorage3D:T,texSubImage2D:fe,texSubImage3D:cn,compressedTexSubImage2D:je,compressedTexSubImage3D:nt,scissor:xe,viewport:j,reset:ze}}function n2(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,v=new FinalizationRegistry(L=>d.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):Xa("canvas")}function b(L,T,V){let se=1,ee=nt(L);if((ee.width>V||ee.height>V)&&(se=V/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(se*ee.width),xe=Math.floor(se*ee.height);u===void 0&&(u=g(de,xe));let j=T?g(de,xe):u;return j.width=de,j.height=xe,j.getContext("2d").drawImage(L,0,0,de,xe),We("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+de+"x"+xe+")."),j}else return"data"in L&&We("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function E(L){return L.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,T,V,se,ee,de=!1){if(L!==null){if(n[L]!==void 0)return n[L];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xe;se&&(xe=e.get("EXT_texture_norm16"),xe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),V===n.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),T===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),V===n.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),V===n.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Q=de?nl:St.getTransfer(ee);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Q===Dt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),V===n.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(L,T){let V;return L?T===null||T===ji||T===ra?V=n.DEPTH24_STENCIL8:T===Nn?V=n.DEPTH32F_STENCIL8:T===co&&(V=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===ra?V=n.DEPTH_COMPONENT24:T===Nn?V=n.DEPTH_COMPONENT32F:T===co&&(V=n.DEPTH_COMPONENT16),V}function w(L,T){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==jt&&L.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);i.get(L).__ref=T,d.add(T),v.register(L,T,T)}function R(L){let T=i.get(L).__ref;T!==void 0&&(d.delete(T),v.unregister(T))}function I(L){P(L.target)}function D(L){N(L.target)}function P(L){L.removeEventListener("dispose",I),R(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",D),R(L),J(L)}function U(){for(let L of d){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):P(T))}d.clear(),f.clear()}function G(L){let T=i.get(L);if(T.__webglInit===void 0)return;let V=L.source,se=p.get(V);if(se){let ee=se[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(L),Object.keys(se).length===0&&p.delete(V)}i.remove(L)}function H(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let V=L.source,se=p.get(V);delete se[T.__cacheKey],a.memory.textures--}function J(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&P(V),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let de=0;de<T.__webglFramebuffer[ee].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[ee][de]);else n.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)n.deleteFramebuffer(T.__webglFramebuffer[ee]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=L.textures;for(let ee=0,de=se.length;ee<de;ee++){let xe=i.get(se[ee]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(L)}let k=0;function q(){k=0}function ne(){return k}function ce(L){k=L}function Ue(){let L=k;return L>=s.maxTextures&&We("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function $(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function pe(L,T){let V=i.get(L);if(L.isVideoTexture&&cn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let se=L.image;if(se===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function Ie(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ue(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function ke(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ue(V,L,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function be(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){Pe(V,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let $e={[Yi]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[mh]:n.MIRRORED_REPEAT},Kt={[jt]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[Xd]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[vg]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Je={[Tg]:n.NEVER,[ep]:n.ALWAYS,[Ag]:n.LESS,[jd]:n.LEQUAL,[Rg]:n.EQUAL,[Qd]:n.GEQUAL,[Cg]:n.GREATER,[Ig]:n.NOTEQUAL};function vt(L,T){let V=T.magFilter,se=T.minFilter;if(T.type===Nn&&T.format!==hs&&T.format!==ps&&e.has("OES_texture_float_linear")===!1&&((V!==jt||se!==jt&&se!==Hh)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=jt,se=se!==jt&&se!==dn&&T.mipmaps.length>0?Hh:jt),n.texParameteri(L,n.TEXTURE_WRAP_S,$e[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,$e[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,$e[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Kt[V]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Kt[se]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Je[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Xd&&T.minFilter!==vi||T.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function It(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),C(T));let se=T.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let de=$(T);if(de!==L.__cacheKey){ee[de]===void 0&&(ee[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[de].usedTimes++;let xe=ee[L.__cacheKey];xe!==void 0&&(ee[L.__cacheKey].usedTimes--,xe.usedTimes===0&&H(T)),L.__cacheKey=de,L.__webglTexture=ee[de].texture}return V}function te(L,T,V){return Math.floor(Math.floor(L/V)/T)}function me(L,T,V,se){let de=L.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,se,T.data);else{de.sort((ze,F)=>ze.start-F.start);let xe=0;for(let ze=1;ze<de.length;ze++){let F=de[xe],Z=de[ze],re=F.start+F.count,he=te(Z.start,T.width,4),Me=te(F.start,T.width,4);Z.start<=re+1&&he===Me&&te(Z.start+Z.count-1,T.width,4)===he?F.count=Math.max(F.count,Z.start+Z.count-F.start):(++xe,de[xe]=Z)}de.length=xe+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ze=0,F=de.length;ze<F;ze++){let Z=de[ze],re=Math.floor(Z.start/4),he=Math.ceil(Z.count/4),Me=re%T.width,Se=Math.floor(re/T.width),et=he,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,et,ae,V,se,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function ue(L,T,V){let se=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=n.TEXTURE_3D);let ee=It(L,T),de=T.source;t.bindTexture(se,L.__webglTexture,n.TEXTURE0+V);let xe=i.get(de);if(de.version!==xe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=St.getPrimaries(St.workingColorSpace),dt=T.colorSpace===Hs?null:St.getPrimaries(T.colorSpace),Oe=T.colorSpace===Hs||ae===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=b(T.image,!1,s.maxTextureSize);Q=je(T,Q);let ge=r.convert(T.format,T.colorSpace),ze=r.convert(T.type),F=_(T.internalFormat,ge,ze,T.normalized,T.colorSpace,T.isVideoTexture);vt(se,T);let Z,re=T.mipmaps,he=T.isVideoTexture!==!0,Me=xe.__version===void 0||ee===!0,Se=de.dataReady,et=w(T,Q);if(T.isDepthTexture)F=x(T.format===ps,T.type),Me&&(he?t.texStorage2D(n.TEXTURE_2D,1,F,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,F,Q.width,Q.height,0,ge,ze,null));else if(T.isDataTexture)if(re.length>0){he&&Me&&t.texStorage2D(n.TEXTURE_2D,et,F,re[0].width,re[0].height);for(let ae=0,dt=re.length;ae<dt;ae++)Z=re[ae],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,ze,Z.data):t.texImage2D(n.TEXTURE_2D,ae,F,Z.width,Z.height,0,ge,ze,Z.data);T.generateMipmaps=!1}else he?(Me&&t.texStorage2D(n.TEXTURE_2D,et,F,Q.width,Q.height),Se&&me(T,Q,ge,ze)):t.texImage2D(n.TEXTURE_2D,0,F,Q.width,Q.height,0,ge,ze,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,re[0].width,re[0].height,Q.depth);for(let ae=0,dt=re.length;ae<dt;ae++)if(Z=re[ae],T.format!==Fn)if(ge!==null)if(he){if(Se)if(T.layerUpdates.size>0){let Oe=lp(Z.width,Z.height,T.format,T.type);for(let we of T.layerUpdates){let pt=Z.data.subarray(we*Oe/Z.data.BYTES_PER_ELEMENT,(we+1)*Oe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,we,Z.width,Z.height,1,ge,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,ge,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,F,Z.width,Z.height,Q.depth,0,Z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,ge,ze,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,F,Z.width,Z.height,Q.depth,0,ge,ze,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(n.TEXTURE_2D,et,F,re[0].width,re[0].height);for(let ae=0,dt=re.length;ae<dt;ae++)Z=re[ae],T.format!==Fn?ge!==null?he?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,F,Z.width,Z.height,0,Z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,ze,Z.data):t.texImage2D(n.TEXTURE_2D,ae,F,Z.width,Z.height,0,ge,ze,Z.data)}else if(T.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,Q.width,Q.height,Q.depth),Se)if(T.layerUpdates.size>0){let ae=lp(Q.width,Q.height,T.format,T.type);for(let dt of T.layerUpdates){let Oe=Q.data.subarray(dt*ae/Q.data.BYTES_PER_ELEMENT,(dt+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,Q.width,Q.height,1,ge,ze,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,ze,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,ge,ze,Q.data);else if(T.isData3DTexture)he?(Me&&t.texStorage3D(n.TEXTURE_3D,et,F,Q.width,Q.height,Q.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,ze,Q.data)):t.texImage3D(n.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,ge,ze,Q.data);else if(T.isFramebufferTexture){if(Me)if(he)t.texStorage2D(n.TEXTURE_2D,et,F,Q.width,Q.height);else{let ae=Q.width,dt=Q.height;for(let Oe=0;Oe<et;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,F,ae,dt,0,ge,ze,null),ae>>=1,dt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ae){ae.appendChild(Q),f.add(T),ae.onpaint=pt=>{let vn=pt.changedElements;for(let ki of f)vn.includes(ki.image)&&(ki.needsUpdate=!0)},ae.requestPaint();return}let dt;try{dt=ae.getElementImageDefaultSize(Q)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ae.requestPaint();return}let Oe=Math.ceil(dt.width),we=Math.ceil(dt.height);if(Oe===0||we===0)return;(Me||L.__width!==Oe||L.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Oe,we,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Oe,L.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Oe,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&Me){let ae=nt(re[0]);t.texStorage2D(n.TEXTURE_2D,et,F,ae.width,ae.height)}for(let ae=0,dt=re.length;ae<dt;ae++)Z=re[ae],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ge,ze,Z):t.texImage2D(n.TEXTURE_2D,ae,F,ge,ze,Z);T.generateMipmaps=!1}else if(he){if(Me){let ae=nt(Q);t.texStorage2D(n.TEXTURE_2D,et,F,ae.width,ae.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,ze,Q)}else t.texImage2D(n.TEXTURE_2D,0,F,ge,ze,Q);E(T)&&T.mipmapsAutoUpdate===!0&&S(se),xe.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Pe(L,T,V){if(T.image.length!==6)return;let se=It(L,T),ee=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);let de=i.get(ee);if(ee.version!==de.__version||se===!0){t.activeTexture(n.TEXTURE0+V);let xe=St.getPrimaries(St.workingColorSpace),j=T.colorSpace===Hs?null:St.getPrimaries(T.colorSpace),Q=T.colorSpace===Hs||xe===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,F=[];for(let we=0;we<6;we++)!ge&&!ze?F[we]=b(T.image[we],!0,s.maxCubemapSize):F[we]=ze?T.image[we].image:T.image[we],F[we]=je(T,F[we]);let Z=F[0],re=r.convert(T.format,T.colorSpace),he=r.convert(T.type),Me=_(T.internalFormat,re,he,T.normalized,T.colorSpace),Se=T.isVideoTexture!==!0,et=de.__version===void 0||se===!0,ae=ee.dataReady,dt=w(T,Z);vt(n.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(Me=x(T.format===ps,T.type),et)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,Z.width,Z.height,0,re,he,null)}else if(ge){Se&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Me,Z.width,Z.height);for(let we=0;we<6;we++){Oe=F[we].mipmaps;for(let pt=0;pt<Oe.length;pt++){let vn=Oe[pt];T.format!==Fn?re!==null?Se?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt,0,0,vn.width,vn.height,re,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt,Me,vn.width,vn.height,0,vn.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt,0,0,vn.width,vn.height,re,he,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt,Me,vn.width,vn.height,0,re,he,vn.data)}}}else{if(Oe=T.mipmaps,Se&&et){Oe.length>0&&dt++;let we=nt(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Me,we.width,we.height)}for(let we=0;we<6;we++)if(ze){Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,F[we].width,F[we].height,re,he,F[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,F[we].width,F[we].height,0,re,he,F[we].data);for(let pt=0;pt<Oe.length;pt++){let ki=Oe[pt].image[we].image;Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt+1,0,0,ki.width,ki.height,re,he,ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt+1,Me,ki.width,ki.height,0,re,he,ki.data)}}else{Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re,he,F[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,re,he,F[we]);for(let pt=0;pt<Oe.length;pt++){let vn=Oe[pt];Se?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt+1,0,0,re,he,vn.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,pt+1,Me,re,he,vn.image[we])}}}E(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ye(L,T,V,se,ee,de){let xe=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=_(V.internalFormat,xe,j,V.normalized,V.colorSpace),ge=i.get(T),ze=i.get(V);if(ze.__renderTarget=T,!ge.__hasExternalTextures){let F=Math.max(1,T.width>>de),Z=Math.max(1,T.height>>de);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,de,Q,F,Z,T.depth,0,xe,j,null):t.texImage2D(ee,de,Q,F,Z,0,xe,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),fe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,ze.__webglTexture,0,Xt(T)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,ze.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(L,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let se=T.depthTexture,ee=se&&se.isDepthTexture?se.type:null,de=x(T.stencilBuffer,ee),xe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(T),de,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(T),de,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,de,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,L)}else{let se=T.textures;for(let ee=0;ee<se.length;ee++){let de=se[ee],xe=r.convert(de.format,de.colorSpace),j=r.convert(de.type),Q=_(de.internalFormat,xe,j,de.normalized,de.colorSpace);fe(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(T),Q,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(L,T,V){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(T.depthTexture);ee.__renderTarget=T;let de=se?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),se?be(T.depthTexture,0):pe(T.depthTexture,0);let xe=ee.__webglTexture,j=Xt(T),Q=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ge=T.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===hs)fe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,xe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,xe,0);else if(T.depthTexture.format===ps)fe(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,xe,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(L){let T=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let se=0;se<6;se++)Ve(T.__webglFramebuffer[se],L,se);else L.texture.mipmaps.length>0?Ve(T.__webglFramebuffer[0],L,0):Ve(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=n.createRenderbuffer(),ct(T.__webglDepthbuffer[se],L,!1);else{let ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ct(T.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(L,T,V){let se=i.get(L);T!==void 0&&ye(se.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&yt(L)}function zt(L){let T=L.texture,V=i.get(L),se=i.get(T);L.addEventListener("dispose",D),C(L);let ee=L.textures,de=L.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=T.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xe)for(let j=0,Q=ee.length;j<Q;j++){let ge=i.get(ee[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&fe(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ge=r.convert(Q.format,Q.colorSpace),ze=r.convert(Q.type),F=_(Q.internalFormat,ge,ze,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),Z=Xt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),vt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ye(V.__webglFramebuffer[j][Q],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ye(V.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let j=0,Q=ee.length;j<Q;j++){let ge=ee[j],ze=i.get(ge),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,ze.__webglTexture),vt(F,ge),ye(V.__webglFramebuffer,L,ge,n.COLOR_ATTACHMENT0+j,F,0),E(ge)&&S(F)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,se.__webglTexture),vt(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ye(V.__webglFramebuffer[Q],L,T,n.COLOR_ATTACHMENT0,j,Q);else ye(V.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,j,0);E(T)?S(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&yt(L)}function O(L){let T=L.textures;for(let V=0,se=T.length;V<se;V++){let ee=T[V];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let de=y(L),xe=i.get(ee).__webglTexture;t.bindTexture(de,xe),S(de),t.unbindTexture()}}}let xn=[];function Mt(L){if(L.samples>0){if(fe(L)===!1){let T=L.textures,V=L.width,se=L.height,ee=n.COLOR_BUFFER_BIT,de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(L),j=T.length>1;if(j)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let ze=i.get(T[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,V,se,0,0,V,se,ee,n.NEAREST),o===!0&&(xn.length=0,xn.push(n.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xn.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let ze=i.get(T[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Xt(L){return Math.min(s.maxSamples,L.samples)}function fe(L){let T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function cn(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function je(L,T){let V=L.colorSpace,se=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==tl&&V!==Hs&&(St.getTransfer(V)===Dt?(se!==Fn||ee!==Dn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),T}function nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=ce,this.setTexture2D=pe,this.setTexture2DArray=Ie,this.setTexture3D=ke,this.setTextureCube=be,this.rebindTextures=Tt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=fe,this.dispose=U}function i2(n,e){function t(i,s=Hs){let r,a=St.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Nn)return n.FLOAT;if(i===Mn)return n.HALF_FLOAT;if(i===Kd)return n.ALPHA;if(i===Jd)return n.RGB;if(i===Fn)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===ks)return n.RED;if(i===Xh)return n.RED_INTEGER;if(i===yr)return n.RG;if(i===qh)return n.RG_INTEGER;if(i===Yh)return n.RGBA_INTEGER;if(i===Wl||i===Xl||i===ql||i===Yl)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$h||i===Zh||i===Kh||i===Jh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jh||i===Qh||i===eu||i===tu||i===nu||i===$l||i===iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jh||i===Qh)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tu)return r.COMPRESSED_R11_EAC;if(i===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$l)return r.COMPRESSED_RG11_EAC;if(i===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===su)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ru)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===au)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vu||i===_u||i===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vu)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mu||i===bu||i===Zl||i===Su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var s2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r2=`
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

}`,vp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:s2,fragmentShader:r2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_p=class extends $i{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new vp,g={},b=t.getContextAttributes(),E=null,S=null,y=[],_=[],x=new ie,w=null,C=null,R=new On;R.viewport=new Rt;let I=new On;I.viewport=new Rt;let D=[R,I],P=new Uh,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=y[$];return pe===void 0&&(pe=new $a,y[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=y[$];return pe===void 0&&(pe=new $a,y[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=y[$];return pe===void 0&&(pe=new $a,y[$]=pe),pe.getHandSpace()};function G($){let pe=_.indexOf($.inputSource);if(pe===-1)return;let Ie=y[pe];Ie!==void 0&&(Ie.update($.inputSource,$.frame,c||a),Ie.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let $=0;$<y.length;$++){let pe=_[$];pe!==null&&(_[$]=null,y[$].disconnect(pe))}N=null,U=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(E),p=null,u=null,f=null,s=null,S=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,ke=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=b.stencil?ps:hs,ke=b.stencil?ra:ji);let $e={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new rn(u.textureWidth,u.textureHeight,{format:Fn,type:Dn,depthTexture:new Ds(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rn(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let pe=0;pe<$.removed.length;pe++){let Ie=$.removed[pe],ke=_.indexOf(Ie);ke>=0&&(_[ke]=null,y[ke].disconnect(Ie))}for(let pe=0;pe<$.added.length;pe++){let Ie=$.added[pe],ke=_.indexOf(Ie);if(ke===-1){for(let $e=0;$e<y.length;$e++)if($e>=_.length){_.push(Ie),ke=$e;break}else if(_[$e]===null){_[$e]=Ie,ke=$e;break}if(ke===-1)break}let be=y[ke];be&&be.connect(Ie)}}function k($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pe=$.near,Ie=$.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),P.near=I.near=R.near=pe,P.far=I.far=R.far=Ie,(N!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,U=P.far),P.layers.mask=$.layers.mask|6,R.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let ke=$.parent,be=P.cameras;k(P,ke);for(let $e=0;$e<be.length;$e++)k(be[$e],ke);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),q($,P,ke)};function q($,pe,Ie){Ie===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(Ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=il*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function($){o=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return g[$]};let ne=null;function ce($,pe){if(h=pe.getViewerPose(c||a),d=pe,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ke=!1;Ie.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let Je=0;Je<Ie.length;Je++){let vt=Ie[Je],It=null;if(p!==null)It=p.getViewport(vt);else{let me=f.getViewSubImage(u,vt);It=me.viewport,Je===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let te=D[Je];te===void 0&&(te=new On,te.layers.enable(Je),te.viewport=new Rt,D[Je]=te),te.matrix.fromArray(vt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(vt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(It.x,It.y,It.width,It.height),Je===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(te)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Je=f.getDepthInformation(Ie[0]);Je&&Je.isValid&&Je.texture&&m.init(Je,s.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Je=0;Je<Ie.length;Je++){let vt=Ie[Je].camera;if(vt){let It=g[vt];It||(It=new fl,g[vt]=It);let te=f.getCameraImage(vt);It.sourceTexture=te}}}}for(let Ie=0;Ie<y.length;Ie++){let ke=_[Ie],be=y[Ie];ke!==null&&be!==void 0&&be.update(ke,pe,c||a)}ne&&ne($,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),d=null}let Ue=new hx;Ue.setAnimationLoop(ce),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}},a2=new He,yx=new rt;yx.set(-1,0,0,0,1,0,0,0,1);function o2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,rp(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?o(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),E=b.envMap,S=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(a2.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function l2(n,e,t,i){let s={},r={};function a(b,E){let S=E.program;i.uniformBlockBinding(b,S,s[b.id])}function l(b,E){let S=s[b.id];S===void 0&&(d(b),S=o(b),s[b.id]=S,b.addEventListener("dispose",m));let y=E.program;i.updateUBOMapping(b,y);let _=e.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function o(b){let E=n.createBuffer(),S=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],S=b.uniforms,y=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,x=S.length;_<x;_++){let w=S[_];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)h(w[C],_,C,y);else h(w,_,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,E,S,y){if(u(b,E,S,y)===!0){let _=b.__offset,x=b.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let R=x[C],I=v(R,!0);f(R,b.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function f(b,E,S){typeof b=="number"||typeof b=="boolean"?E[S]=b:b.isMatrix3?(E[S]=b.elements[0],E[S+1]=b.elements[1],E[S+2]=b.elements[2],E[S+3]=0,E[S+4]=b.elements[3],E[S+5]=b.elements[4],E[S+6]=b.elements[5],E[S+7]=0,E[S+8]=b.elements[6],E[S+9]=b.elements[7],E[S+10]=b.elements[8],E[S+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-S),S):b.toArray(E,S)}function u(b,E,S,y){let _=b.value,x=E+"_"+S;if(Array.isArray(_)){y[x]===void 0&&(y[x]=[]);let w=y[x],C=!1;for(let R=0;R<_.length;R++)p(_[R],w,R)===!0&&(C=!0);return C}return p(_,y,x)}function p(b,E,S){if(E[S]===void 0)return typeof b=="number"||typeof b=="boolean"?E[S]=b:ArrayBuffer.isView(b)?E[S]=b.slice():E[S]=b.clone(),!0;{let y=E[S];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return E[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(y.equals(b)===!1)return y.copy(b),!0}}return!1}function d(b){let E=b.uniforms,S=0,y=16;for(let x=0,w=E.length;x<w;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,I=C.length;R<I;R++){let D=C[R],P=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(E[x])||Array.isArray(D.value),U=S;for(let H=0,J=P.length;H<J;H++){let k=P[H],q=v(k,N),ne=S%y,ce=ne%q.boundary,Ue=ne+ce;S+=ce,Ue!==0&&y-Ue<q.storage&&(S+=y-Ue),H===0&&(U=S),S+=q.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((S-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let _=S%y;return _>0&&(S+=y-_),b.__size=S,b.__cache={},this}function v(b,E){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let E=b.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:g}}var c2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ms=null;function h2(){return ms===null&&(ms=new mi(c2,16,16,yr,Mn),ms.name="DFG_LUT",ms.minFilter=dn,ms.magFilter=dn,ms.wrapS=Ri,ms.wrapT=Ri,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}var Iu=class{constructor(e={}){let{canvas:t=Lg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Dn}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let v=p,m=new Set([Yh,qh,Xh]),g=new Set([Dn,ji,co,ra,Vh,Wh]),b=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,x=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,D=null,P=null,N=null,U=null;this._outputColorSpace=tn;let G=0,H=0,J=null,k=-1,q=null,ne=new Rt,ce=new Rt,Ue=null,$=new Ae(0),pe=0,Ie=t.width,ke=t.height,be=1,$e=null,Kt=null,Je=new Rt(0,0,Ie,ke),vt=new Rt(0,0,Ie,ke),It=!1,te=new fs,me=new yh,ue=!1,Pe=!1,ye=new He,ct=new z,Ve=new Rt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function zt(){return J===null?be:1}let O=i;function xn(A,B){return t.getContext(A,B)}let Mt,Xt,fe,cn,je,nt,L,T,V,se,ee,de,xe,j,Q,ge,ze,F,Z,re,he,Me,Se;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){let B="webgl2";if(O=xn(B,A),O===null)throw xn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(A){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Qe("WebGLRenderer: "+A.message),A}function et(){Mt=new MS(O),Mt.init(),he=new i2(O,Mt),Xt=new hS(O,Mt,e,he),fe=new t2(O,Mt),Xt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),P=O.createFramebuffer(),N=O.createFramebuffer(),U=O.createFramebuffer(),cn=new wS(O),je=new Hw,nt=new n2(O,Mt,fe,je,Xt,he,cn),L=new yS(R),T=new Sy(O),Me=new lS(O,T),V=new bS(O,T,cn,Me),se=new TS(O,V,T,Me,cn),F=new ES(O,Xt,nt),Q=new uS(je),ee=new kw(R,L,Mt,Xt,Me,Q),de=new o2(R,je),xe=new Vw,j=new Zw(Mt),ze=new oS(R,L,fe,se,d,o),ge=new e2(R,se,Xt),Se=new l2(O,cn,Xt,fe),Z=new cS(O,Mt,cn),re=new SS(O,Mt,cn),cn.programs=ee.programs,R.capabilities=Xt,R.extensions=Mt,R.properties=je,R.renderLists=xe,R.shadowMap=ge,R.state=fe,R.info=cn}v!==Dn&&(C=new RS(v,t.width,t.height,l,s,r));let ae=new _p(R,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A===void 0||A===be||(be=A,this.setSize(Ie,ke,!1))},this.getSize=function(A){return A.set(Ie,ke)},this.setSize=function(A,B,Y=!0){if(ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=A,ke=B,t.width=Math.floor(A*be),t.height=Math.floor(B*be),Y===!0&&(t.style.width=A+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ie*be,ke*be).floor()},this.setDrawingBufferSize=function(A,B,Y){Ie=A,ke=B,be=Y,t.width=Math.floor(A*Y),t.height=Math.floor(B*Y),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===Dn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Je)},this.setViewport=function(A,B,Y,W){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,B,Y,W),fe.viewport(ne.copy(Je).multiplyScalar(zt()).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,B,Y,W){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,B,Y,W),fe.scissor(ce.copy(vt).multiplyScalar(zt()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(A){fe.setScissorTest(It=A)},this.setOpaqueSort=function(A){$e=A},this.setTransparentSort=function(A){Kt=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let W=0;if(A){let X=!1;if(J!==null){let ve=J.texture.format;X=m.has(ve)}if(X){let ve=J.texture.type,De=g.has(ve),_e=ze.getClearColor(),Re=ze.getClearAlpha(),Ye=_e.r,tt=_e.g,At=_e.b;De?(b[0]=Ye,b[1]=tt,b[2]=At,b[3]=Re,O.clearBufferuiv(O.COLOR,0,b)):(E[0]=Ye,E[1]=tt,E[2]=At,E[3]=Re,O.clearBufferiv(O.COLOR,0,E))}else W|=O.COLOR_BUFFER_BIT}B&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",we,!1),C!==null&&C.dispose(),ze.dispose(),xe.dispose(),j.dispose(),nt.dispose(),je.dispose(),L.dispose(),se.dispose(),V.dispose(),Me.dispose(),Se.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Xm),ae.removeEventListener("sessionend",qm),Dr.stop()};function dt(A){A.preventDefault(),np("WebGLRenderer: Context Lost."),I=!0}function Oe(){np("WebGLRenderer: Context Restored."),I=!1;let A=cn.autoReset,B=ge.enabled,Y=ge.autoUpdate,W=ge.needsUpdate,X=ge.type;et(),cn.autoReset=A,ge.enabled=B,ge.autoUpdate=Y,ge.needsUpdate=W,ge.type=X}function we(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let B=A.target;B.removeEventListener("dispose",pt),vn(B)}function vn(A){ki(A),je.remove(A)}function ki(A){let B=je.get(A).programs;B!==void 0&&(B.forEach(function(Y){ee.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,W,X,ve){B===null&&(B=yt);let De=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=$_(A,B,Y,W,X);fe.setMaterial(W,De);let Re=Y.index,Ye=1;if(W.wireframe===!0){if(Re=V.getWireframeAttribute(Y),Re===void 0)return;Ye=2}let tt=Y.drawRange,At=Y.attributes.position,Be=tt.start*Ye,bt=(tt.start+tt.count)*Ye;ve!==null&&(Be=Math.max(Be,ve.start*Ye),bt=Math.min(bt,(ve.start+ve.count)*Ye)),Re!==null?(Be=Math.max(Be,0),bt=Math.min(bt,Re.count)):At!=null&&(Be=Math.max(Be,0),bt=Math.min(bt,At.count));let hn=bt-Be;if(hn<0||hn===1/0)return;Me.setup(X,W,_e,Y,Re);let Yt,qt=Z;if(Re!==null&&(Yt=T.get(Re),qt=re,qt.setIndex(Yt)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*zt()),qt.setMode(O.LINES)):qt.setMode(O.TRIANGLES);else if(X.isLine){let Vn=W.linewidth;Vn===void 0&&(Vn=1),fe.setLineWidth(Vn*zt()),X.isLineSegments?qt.setMode(O.LINES):X.isLineLoop?qt.setMode(O.LINE_LOOP):qt.setMode(O.LINE_STRIP)}else X.isPoints?qt.setMode(O.POINTS):X.isSprite&&qt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))qt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Vn=X._multiDrawStarts,Ne=X._multiDrawCounts,jn=X._multiDrawCount,Ut=Re?T.get(Re).bytesPerElement:1,Nr=je.get(W).currentProgram.getUniforms();for(let Wn=0;Wn<jn;Wn++)Nr.setValue(O,"_gl_DrawID",Wn),qt.render(Vn[Wn]/Ut,Ne[Wn])}else if(X.isInstancedMesh)qt.renderInstances(Be,hn,X.count);else if(Y.isInstancedBufferGeometry){let Vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,Vn);qt.renderInstances(Be,hn,Ne)}else qt.render(Be,hn)};function Wm(A,B,Y,W){D!==null&&A.isNodeMaterial&&D.setObject(W,A),ue===!0&&Q.setState(A,Y,!1),A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,Oo(A,B,W),A.side=vr,A.needsUpdate=!0,Oo(A,B,W),A.side=Ht):Oo(A,B,W)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),D!==null&&D.renderStart(A,B,Y),_=j.get(Y),_.init(B),w.push(_),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(_.pushLight(X),X.castShadow&&_.pushShadow(X))}),_.setupLights(),D!==null&&D.updateLights(_.state.lightsArray),Pe=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Pe),ue===!0&&Q.setGlobalState(this.clippingPlanes,B),D!==null&&ge.render(_.state.shadowsArray,Y,B);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ve=X.material;if(ve)if(Array.isArray(ve))for(let De=0;De<ve.length;De++){let _e=ve[De];Wm(_e,Y,B,X),W.add(_e)}else Wm(ve,Y,B,X),W.add(ve)}),_=w.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(A,B,Y=null){let W=this.compile(A,B,Y);return new Promise(X=>{function ve(){if(W.forEach(function(De){let Re=je.get(De).currentProgram;(Re===void 0||Re.isReady())&&W.delete(De)}),W.size===0){X(A);return}setTimeout(ve,10)}Mt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Zf=null;function q_(A){Zf&&Zf(A)}function Xm(){Dr.stop()}function qm(){Dr.start()}let Dr=new hx;Dr.setAnimationLoop(q_),typeof self<"u"&&Dr.setContext(self),this.setAnimationLoop=function(A){Zf=A,ae.setAnimationLoop(A),A===null?Dr.stop():Dr.start()},ae.addEventListener("sessionstart",Xm),ae.addEventListener("sessionend",qm),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,B);let Y=ae.enabled===!0&&ae.isPresenting===!0,W=C!==null&&(J===null||Y)&&C.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,J),_=j.get(A,w.length),_.init(B),_.state.textureUnits=nt.getTextureUnits(),w.push(_),ye.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):te.setFromProjectionMatrix(ye,Ci,B.reversedDepth),Pe=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Pe),y=xe.get(A,x.length),y.init(),x.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let De=R.xr.getDepthSensingMesh();De!==null&&Kf(De,B,-1/0,R.sortObjects)}Kf(A,B,0,R.sortObjects),y.finish(),D!==null&&D.updateLights(_.state.lightsArray),R.sortObjects===!0&&y.sort($e,Kt),Tt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Tt&&ze.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();let X=_.state.shadowsArray;if(ge.render(X,A,B),ue===!0&&Q.endShadows(),(W&&C.hasRenderPass())===!1){let De=y.opaque,_e=y.transmissive;if(_.setupLights(),B.isArrayCamera){let Re=B.cameras;if(_e.length>0)for(let Ye=0,tt=Re.length;Ye<tt;Ye++){let At=Re[Ye];$m(De,_e,A,At)}Tt&&ze.render(A);for(let Ye=0,tt=Re.length;Ye<tt;Ye++){let At=Re[Ye];Ym(y,A,At,At.viewport)}}else _e.length>0&&$m(De,_e,A,B),Tt&&ze.render(A),Ym(y,A,B)}J!==null&&H===0&&(nt.updateMultisampleRenderTarget(J),nt.updateRenderTargetMipmap(J)),W&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),Me.resetDefaultState(),k=-1,q=null,w.pop(),w.length>0?(_=w[w.length-1],nt.setTextureUnits(_.state.textureUnits),ue===!0&&Q.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?y=x[x.length-1]:y=null,D!==null&&D.renderEnd()};function Kf(A,B,Y,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let De=B.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(De)){W&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ye);let _e=se.update(A),Re=A.material;Re.visible&&y.push(A,_e,Re,Y,Ve.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let De=B.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(De)){let _e=se.update(A),Re=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(ye)),Array.isArray(Re)){let Ye=_e.groups;for(let tt=0,At=Ye.length;tt<At;tt++){let Be=Ye[tt],bt=Re[Be.materialIndex];bt&&bt.visible&&y.push(A,_e,bt,Y,Ve.z,Be,B)}}else Re.visible&&y.push(A,_e,Re,Y,Ve.z,null,B)}}}let ve=A.children;for(let De=0,_e=ve.length;De<_e;De++)Kf(ve[De],B,Y,W)}function Ym(A,B,Y,W){let{opaque:X,transmissive:ve,transparent:De}=A;_.setupLightsView(Y),ue===!0&&Q.setGlobalState(R.clippingPlanes,Y),W&&fe.viewport(ne.copy(W)),X.length>0&&Tc(X,B,Y),ve.length>0&&Tc(ve,B,Y),De.length>0&&Tc(De,B,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function $m(A,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let Be=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Be?Mn:Dn,minFilter:vi,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let ve=_.state.transmissionRenderTarget[W.id],De=W.viewport||ne;ve.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Re=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor($),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&ze.render(Y);let tt=R.toneMapping;R.toneMapping=Pi;let At=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),ue===!0&&Q.setGlobalState(R.clippingPlanes,W),Tc(A,Y,W),nt.updateMultisampleRenderTarget(ve),nt.updateRenderTargetMipmap(ve),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let bt=0,hn=B.length;bt<hn;bt++){let Yt=B[bt],{object:qt,geometry:Vn,material:Ne,group:jn}=Yt;if(Ne.side===Ht&&qt.layers.test(W.layers)){let Ut=Ne.side;Ne.side=kn,Ne.needsUpdate=!0,Zm(qt,Y,W,Vn,Ne,jn),Ne.side=Ut,Ne.needsUpdate=!0,Be=!0}}Be===!0&&(nt.updateMultisampleRenderTarget(ve),nt.updateRenderTargetMipmap(ve))}R.setRenderTarget(_e,Re,Ye),R.setClearColor($,pe),At!==void 0&&(W.viewport=At),R.toneMapping=tt}function Tc(A,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,ve=A.length;X<ve;X++){let De=A[X],{object:_e,geometry:Re,group:Ye}=De,tt=De.material;tt.allowOverride===!0&&W!==null&&(tt=W),_e.layers.test(Y.layers)&&Zm(_e,B,Y,Re,tt,Ye)}}function Zm(A,B,Y,W,X,ve){D!==null&&X.isNodeMaterial&&D.setObject(A,X),A.onBeforeRender(R,B,Y,W,X,ve),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,B,Y,W,A,ve),X.transparent===!0&&X.side===Ht&&X.forceSinglePass===!1?(X.side=kn,X.needsUpdate=!0,R.renderBufferDirect(Y,B,W,X,A,ve),X.side=vr,X.needsUpdate=!0,R.renderBufferDirect(Y,B,W,X,A,ve),X.side=Ht):R.renderBufferDirect(Y,B,W,X,A,ve),A.onAfterRender(R,B,Y,W,X,ve)}function Km(A){let B=0;for(let Y of A)Y.texture!==null&&B++;return B}function Oo(A,B,Y){B.isScene!==!0&&(B=yt);let W=je.get(A),X=_.state.lights,ve=_.state.shadowsArray,De=X.state.version,_e=ee.getParameters(A,X.state,ve,B,Y,_.state.lightProbeGridArray),Re=ee.getProgramCacheKey(_e),Ye=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=L.get(A.envMap||W.environment,tt),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",pt),Ye=new Map,W.programs=Ye,W.programVariants=new Map);let At=Ye.get(Re);if(At!==void 0){if(W.currentProgram===At&&W.lightsStateVersion===De)return jm(A,_e),At}else _e.uniforms=ee.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,Y,_e),A.onBeforeCompile(_e,R),At=ee.acquireProgram(_e,Re),Ye.set(Re,At),W.uniforms=_e.uniforms;let Be=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Q.uniform),jm(A,_e),W.needsLights=K_(A),W.lightsStateVersion=De,W.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Km(_.state.lightProbeGridArray),W.currentProgram=At,W.uniformsList=null,At}function Y_(A,B,Y,W,X){let ve=je.get(A),De=ve.currentProgram.id+","+W+","+X,_e=ve.programVariants.get(De);return _e===void 0?(_e=Oo(A,B,Y),ve.programVariants.set(De,_e)):(ve.currentProgram=_e,ve.uniformsList=null,ve.outputColorSpace=W,ve.toneMapping=X),_e}function Jm(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ho.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function jm(A,B){let Y=je.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function $_(A,B,Y,W,X){B.isScene!==!0&&(B=yt),nt.resetTextureUnits();let ve=B.fog,De=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_e=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:St.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ye=L.get(W.envMap||De,Re),tt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,At=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!Y.morphAttributes.position,bt=!!Y.morphAttributes.normal,hn=!!Y.morphAttributes.color,Yt=Pi;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Yt=R.toneMapping);let qt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Vn=qt!==void 0?qt.length:0,Ne=je.get(W),jn=_.state.lights;if(ue===!0&&(Pe===!0||A!==q)){let Jt=A===q&&W.id===k;Q.setState(W,A,Jt)}let Ut=!1,Nr=!1;W.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==jn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==Ye||W.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Q.numPlanes||Ne.numIntersection!==Q.numIntersection)||Ne.vertexAlphas!==tt||Ne.vertexTangents!==At||Ne.morphTargets!==Be||Ne.morphNormals!==bt||Ne.morphColors!==hn||Ne.morphTargetsCount!==Vn||Ne.numLightProbeGrids!==Km(_.state.lightProbeGridArray)?Ut=!0:(Ne.outputColorSpace!==_e||Ne.toneMapping!==Yt)&&(Nr=!0):(Ut=!0,Ne.__version=W.version);let Wn=Ne.currentProgram;(Ut===!0||Nr===!0)&&(Wn=Nr===!0?Y_(W,B,X,_e,Yt):Oo(W,B,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Wn,Ne));let Ac=!1,or=!1,Fr=!1,Lt=Wn.getUniforms(),Pn=Ne.uniforms;if(fe.useProgram(Wn.program)&&(Ac=!0,or=!0,Fr=!0),W.id!==k&&(k=W.id,or=!0),Ac||q!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",A.projectionMatrix),Lt.setValue(O,"viewMatrix",A.matrixWorldInverse);let bn=Lt.map.cameraPosition;bn!==void 0&&bn.setValue(O,ct.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,or=!0,Fr=!0)}if(Ne.needsLights&&(jn.state.sunShadowMap.length>0&&Lt.setValue(O,"sunShadowMap",jn.state.sunShadowMap,nt),jn.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",jn.state.directionalShadowMap,nt),jn.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",jn.state.spotShadowMap,nt),jn.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",jn.state.pointShadowMap,nt)),X.isSkinnedMesh){Lt.setOptional(O,X,"bindMatrix"),Lt.setOptional(O,X,"bindMatrixInverse");let Jt=X.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Lt.setValue(O,"boneTexture",Jt.boneTexture,nt))}X.isBatchedMesh&&(Lt.setOptional(O,X,"batchingTexture"),Lt.setValue(O,"batchingTexture",X._matricesTexture,nt),Lt.setOptional(O,X,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",X._indirectTexture,nt),Lt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",X._colorsTexture,nt));let Hi=Y.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&F.update(X,Y,Wn),(or||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,Lt.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=h2()),or){if(Lt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Z_(Pn,Fr),ve&&W.fog===!0&&de.refreshFogUniforms(Pn,ve),de.refreshMaterialUniforms(Pn,W,be,ke,_.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Jt=S,bn=0;for(let os of _.state.lightProbeGridArray)os.texture!==null&&(Jt.textures[bn]=os.texture,Jt.min[bn]=os.boundingBox.min,Jt.max[bn]=os.boundingBox.max,Jt.resolution[bn]=os.resolution,Jt.intensity[bn]=os.intensity,bn++);for(let os in Jt)Jt[os].length=bn;Pn.probesSH.value=Jt.textures,Pn.probesMin.value=Jt.min,Pn.probesMax.value=Jt.max,Pn.probesResolution.value=Jt.resolution,Pn.probesIntensity.value=Jt.intensity}ho.upload(O,Jm(Ne),Pn,nt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ho.upload(O,Jm(Ne),Pn,nt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Lt.setValue(O,"center",X.center),Lt.setValue(O,"modelViewMatrix",X.modelViewMatrix),Lt.setValue(O,"normalMatrix",X.normalMatrix),Lt.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Jt=W.uniformsGroups;for(let bn=0,os=Jt.length;bn<os;bn++){let e0=Jt[bn];Se.update(e0,Wn),Se.bind(e0,Wn)}}return Wn}function Z_(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function K_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,B,Y){let W=je.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),je.get(A.texture).__webglTexture=B,je.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=je.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){J=A,G=B,H=Y;let W=null,X=!1,ve=!1;if(A){let _e=je.get(A);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,_e.__webglFramebuffer),ne.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest,fe.viewport(ne),fe.scissor(ce),fe.setScissorTest(Ue),k=-1;return}else if(_e.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(_e.__hasExternalTextures)nt.rebindTextures(A,je.get(A.texture).__webglTexture,je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(_e.__boundDepthTexture!==tt){if(tt!==null&&je.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ve=!0);let Ye=je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?W=Ye[B][Y]:W=Ye[B],X=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?W=je.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?W=Ye[Y]:W=Ye,ne.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest}else ne.copy(Je).multiplyScalar(be).round(),ce.copy(vt).multiplyScalar(be).round(),Ue=It;if(Y!==0&&(W=P),fe.bindFramebuffer(O.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(ne),fe.scissor(ce),fe.setScissorTest(Ue),X){let _e=je.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,_e.__webglTexture,Y)}else if(ve){let _e=B;for(let Re=0;Re<A.textures.length;Re++){let Ye=je.get(A.textures[Re]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Re,Ye.__webglTexture,Y,_e)}}else if(A!==null&&Y!==0){let _e=je.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,Y)}k=-1};function Qm(A){let B=je.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Xt.textureFormatReadable(A.format),B.__typeReadable=Xt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Y,W,X,ve,De,_e=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ye=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Re);try{let tt=A.textures[_e],At=tt.format,Be=tt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let bt=Qm(tt);if(bt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&Y>=0&&Y<=A.height-X&&O.readPixels(B,Y,W,X,he.convert(At),he.convert(Be),ve)}finally{fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,W,X,ve,De,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=A.width-W&&Y>=0&&Y<=A.height-X){let Ye=fe.getBoundFramebuffer(O.READ_FRAMEBUFFER);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Re);let tt=A.textures[_e],At=tt.format,Be=tt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_e);let bt=Qm(tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,hn),O.bufferData(O.PIXEL_PACK_BUFFER,ve.byteLength,O.STREAM_READ),O.readPixels(B,Y,W,X,he.convert(At),he.convert(Be),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(O.READ_FRAMEBUFFER,Ye);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Dg(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,hn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ve),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(hn),O.deleteSync(Yt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(A.image.width*W),ve=Math.floor(A.image.height*W),De=B!==null?B.x:0,_e=B!==null?B.y:0;nt.setTexture2D(A,0),fe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,De,_e,X,ve),fe.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,W=null,X=0,ve=0){let De,_e,Re,Ye,tt,At,Be,bt,hn,Yt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(Y!==null)De=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,tt=Y.min.y,At=Y.isBox3?Y.min.z:0;else{let Lt=Math.pow(2,-X);De=Math.floor(A.width*Lt),_e=Math.floor(A.height*Lt),A.isDataArrayTexture?Re=Yt.depth:A.isData3DTexture?Re=Math.floor(Yt.depth*Lt):Re=1,Ye=0,tt=0,At=0}W!==null?(Be=W.x,bt=W.y,hn=W.z):(Be=0,bt=0,hn=0);let qt=he.convert(B.format),Vn=he.convert(B.type),Ne;B.isData3DTexture?(nt.setTexture3D(B,0),Ne=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),Ne=O.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),Ne=O.TEXTURE_2D),fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let jn=fe.getParameter(O.UNPACK_ROW_LENGTH),Ut=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),Nr=fe.getParameter(O.UNPACK_SKIP_PIXELS),Wn=fe.getParameter(O.UNPACK_SKIP_ROWS),Ac=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,Yt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Yt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),fe.pixelStorei(O.UNPACK_SKIP_ROWS,tt),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,At);let or=A.isDataArrayTexture||A.isData3DTexture,Fr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Lt=je.get(A),Pn=je.get(B),Hi=je.get(Lt.__renderTarget),Jt=je.get(Pn.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,Hi.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let bn=0;bn<Re;bn++)or&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.get(A).__webglTexture,X,At+bn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.get(B).__webglTexture,ve,hn+bn)),O.blitFramebuffer(Ye,tt,Ye+De,tt+_e,Be,bt,Be+De,bt+_e,O.DEPTH_BUFFER_BIT,O.NEAREST);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||je.has(A)){let Lt=je.get(A),Pn=je.get(B);fe.bindFramebuffer(O.READ_FRAMEBUFFER,N),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Hi=0;Hi<Re;Hi++)or?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,X,At+Hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,X),Fr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pn.__webglTexture,ve,hn+Hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pn.__webglTexture,ve),X!==0?O.blitFramebuffer(Ye,tt,Ye+De,tt+_e,Be,bt,Be+De,bt+_e,O.COLOR_BUFFER_BIT,O.NEAREST):Fr?O.copyTexSubImage3D(Ne,ve,Be,bt,hn+Hi,Ye,tt,De,_e):O.copyTexSubImage2D(Ne,ve,Be,bt,Ye,tt,De,_e);fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fr?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ne,ve,Be,bt,hn,De,_e,Re,qt,Vn,Yt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ne,ve,Be,bt,hn,Yt.width,Yt.height,Re,qt,Yt.data):O.texSubImage3D(Ne,ve,Be,bt,hn,De,_e,Re,qt,Vn,Yt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ve,Be,bt,De,_e,qt,Vn,Yt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ve,Be,bt,Yt.width,Yt.height,qt,Yt.data):O.texSubImage2D(O.TEXTURE_2D,ve,Be,bt,De,_e,qt,Vn,Yt);fe.pixelStorei(O.UNPACK_ROW_LENGTH,jn),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ut),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Nr),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ac),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ne),fe.unbindTexture()},this.initRenderTarget=function(A){je.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){G=0,H=0,J=null,fe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var $n=matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),Mx={tief:{name:"tief",pixel:.75,sicht:380,haus:560,luft:130,nah:0,schatten:1024,schattenWeit:60,bloom:0,gras:0,nahbaum:0,busch:60,verkehr:8,leute:7,aniso:2,nebel:.0016,msaa:0,tex:512},mittel:{name:"mittel",pixel:1.5,sicht:800,haus:1e3,luft:280,nah:90,schatten:2048,schattenWeit:110,bloom:1,gras:14e3,nahbaum:55,busch:120,verkehr:15,leute:14,aniso:4,nebel:6e-4,msaa:2,tex:512},hoch:{name:"hoch",pixel:2.3,sicht:1200,haus:1600,luft:420,nah:130,schatten:2048,schattenWeit:150,bloom:1,gras:36e3,nahbaum:85,busch:180,verkehr:24,leute:22,aniso:8,nebel:26e-5,msaa:4,tex:1024},ultra:{name:"ultra",pixel:4.2,sicht:1900,haus:4e3,luft:520,nah:170,schatten:4096,schattenWeit:220,bloom:1,gras:6e4,nahbaum:120,busch:260,verkehr:32,leute:30,aniso:16,nebel:2e-4,msaa:4,tex:1024}},bx=new URLSearchParams(location.search),u2=bx.get("q")||localStorage.getItem("aw_q")||($n?"tief":"hoch"),le={...Mx[u2]||Mx.hoch};$n&&(le.verkehr=Math.min(le.verkehr,10),le.leute=Math.min(le.leute,9));var K={zeit:15.4,tempo:1,pause:!1,geld:500,leben:100,innen:null,regen:0,frame:0,t:0,param:bx},xt={zeit:{value:0},nacht:{value:0},nass:{value:0},wind:{value:1},cam:{value:new z},fokus:{value:new z},nahbaum:{value:le.nahbaum},sonne:{value:new z(.4,.8,.3)}},oe=(n,e,t)=>n<e?e:n>t?t:n,Ge=(n,e,t)=>n+(e-n)*t,Gt=n=>(n=(n+Math.PI)%(2*Math.PI),n<0?n+Math.PI:n-Math.PI),wt=(n,e,t,i)=>Ge(n,e,1-Math.exp(-t*i)),Qi=(n,e,t)=>(t=oe((t-n)/(e-n),0,1),t*t*(3-2*t));function Vs(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Zn=n=>n[Math.random()*n.length|0];async function Li(n,e="buf"){for(let t=0;;t++)try{let i=await fetch(n);if(!i.ok)throw Error(i.status+" "+n);if(e==="json")return await i.json();let s=await i.arrayBuffer(),r=new Uint8Array(s,0,2);return r[0]===31&&r[1]===139&&(s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s}catch(i){if(t>2)throw i;await new Promise(s=>setTimeout(s,500*(t+1)))}}function An(n,e,t){let i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d"),n,e),i}function Rn(n,e=!0){let t=new hl(n);return e&&(t.colorSpace=tn),t.anisotropy=le.aniso,t}var zu=(n,e,t,i,s)=>{let r=parseInt(n.font.match(/(\d+)px/)[1]),a=n.font;for(;n.measureText(e).width>s&&r>8;)r-=2,n.font=a.replace(/\d+px/,r+"px");n.fillText(e,t,i)},br=[];function Du(n,e=1){let t={g:n,p:e},i=br.findIndex(s=>s.p>e);return i<0?br.push(t):br.splice(i,0,t),t}function Nu(n){let e=performance.now(),t=0;for(;br.length&&(t===0||performance.now()-e<n);){let i=br[0];if(t++,i.weg||i.g.next().done){let s=br.indexOf(i);s>=0&&br.splice(s,1)}}return br.length}var tc={r:null},f2=new zl().setOptions({premultiplyAlpha:"none",colorSpaceConversion:"none"});function xs(n,e,t={}){f2.load(n,i=>{let s=new Ln(i);s.flipY=!1,t.roh?(s.minFilter=s.magFilter=jt,s.generateMipmaps=!1):(t.srgb!==!1&&(s.colorSpace=tn),s.anisotropy=t.aniso??le.aniso),t.wrap&&(s.wrapS=s.wrapT=Yi),s.needsUpdate=!0;let r=()=>{t.noetig&&!t.noetig()?(i.close?.(),e(null)):(tc.r.initTexture(s),i.close?.(),e(s))};t.sofort?r():Du((function*(){r()})(),0)},void 0,()=>e(null))}async function mo(n,e,t){let i=le.tex,s=await new Promise((h,f)=>{let u=new Image;u.onload=()=>h(u),u.onerror=()=>f(Error("Bild "+n)),u.src=n}),r=document.createElement("canvas");r.width=r.height=i;let a=r.getContext("2d",{willReadFrequently:!0}),l=new Uint8Array(i*i*4*e),o=s.width;for(let h=0;h<e;h++)a.drawImage(s,0,h*o,o,o,0,0,i,i),l.set(a.getImageData(0,0,i,i).data,h*i*i*4);let c=new zs(l,i,i,e);return c.format=Fn,t&&(c.colorSpace=tn),c.wrapS=c.wrapT=Yi,c.minFilter=vi,c.magFilter=dn,c.generateMipmaps=!0,c.anisotropy=le.aniso,c.needsUpdate=!0,c}var Un=le.name==="tief"?256:512,it={},la=[];function Bt(n,e){it[n]=la.length,la.push(e)}var vs=512;function Hn(n,e,t,i,s,r,a={}){let l=a.rahmen||"#f2f0ea";e.tief(t,i,s,r),n.fillStyle=l,n.fillRect(t,i,s,r),e.r(t,i,s,r,0);let o=a.teile||2,c=a.kaempfer||0,h=a.dicke||11;for(let f=0;f<o;f++){let u=t+h+f*(s-h)/o,p=(s-h)/o-h;for(let[d,v]of c?[[i+h,r*c-h],[i+r*c+h/2,r*(1-c)-h*1.5]]:[[i+h,r-2*h]]){let m=n.createLinearGradient(0,d,0,d+v);if(m.addColorStop(0,"#2a3238"),m.addColorStop(.5,"#4a555c"),m.addColorStop(1,"#333b40"),n.fillStyle=m,n.fillRect(u,d,p,v),e.glas(u,d,p,v),a.vorhang&&(n.fillStyle="rgba(235,230,220,.55)",n.fillRect(u,d,p*.3,v),n.fillRect(u+p*.72,d,p*.28,v)),a.sprossen){n.fillStyle=l;for(let g=1;g<a.sprossen;g++)n.fillRect(u,d+v*g/a.sprossen-3,p,6),e.r(u,d+v*g/a.sprossen-3,p,6,0)}}}a.sims!==0&&(n.fillStyle="#cfcac0",n.fillRect(t-12,i+r,s+24,13),e.r(t-12,i+r,s+24,13,0),n.fillStyle="rgba(0,0,0,.3)",n.fillRect(t-10,i+r+13,s+20,7))}function Uu(n,e,t,i,s,r){for(let a of[t-s*.5-8,t+s+8]){n.fillStyle="#d8d8d8",n.fillRect(a,i-2,s*.5,r+6),e.akzent(a,i-2,s*.5,r+6);for(let l=0;l<17;l++)n.fillStyle="rgba(0,0,0,.33)",n.fillRect(a+9,i+9+l*(r-14)/17,s*.5-18,4),n.fillStyle="rgba(255,255,255,.25)",n.fillRect(a+9,i+14+l*(r-14)/17,s*.5-18,3);n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=3,n.strokeRect(a,i-2,s*.5,r+6)}}function Mp(n,e,t,i,s,r){n.fillStyle="#d9d6cf",n.fillRect(t+8,i+8,s-16,r),e.r(t+8,i+8,s-16,r,0),n.fillStyle="rgba(0,0,0,.18)";for(let a=0;a<r;a+=9)n.fillRect(t+8,i+8+a,s-16,2)}function Bu(n,e,t){for(let[i,s,r,a,l]of t){for(let[o,c]of[["rgba(0,0,0,.35)",5],["#fff",0]])n.strokeStyle=c?o:"#dedede",n.lineWidth=l,n.beginPath(),n.moveTo(i+c,s+c),n.lineTo(r+c,a+c),n.stroke();e.akzentL(i,s,r,a,l),n.strokeStyle="rgba(0,0,0,.18)",n.lineWidth=2;for(let o of[-.25,.1,.3])n.beginPath(),n.moveTo(i+l*o,s+l*o),n.lineTo(r+l*o,a+l*o),n.stroke()}}function bp(n,e,t,i,s={}){let r=s.y||130;e.tief(t,r,i,494-r),n.fillStyle=s.f||"#5b4636",n.fillRect(t,r,i,512-r),e.r(t,r,i,512-r,0),s.akz&&e.akzent(t,r,i,512-r),s.glas?(n.fillStyle="#39444b",n.fillRect(t+i*.2,r+40,i*.6,s.glas),e.glas(t+i*.2,r+40,i*.6,s.glas)):(n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=5,n.strokeRect(t+i*.18,r+30,i*.64,120),n.strokeRect(t+i*.18,r+185,i*.64,150)),n.fillStyle="#c9c9c9",n.fillRect(t+i*.84,r+175,10,50),n.fillStyle="#8c8a86",n.fillRect(t-22,494,i+44,18),e.r(t-22,494,i+44,18,0),s.dach&&(n.fillStyle="#6e6e6e",n.fillRect(t-40,r-40,i+80,16),e.r(t-40,r-40,i+80,16,0),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(t-40,r-24,i+80,22))}Bt("putz",()=>{});Bt("efh",(n,e)=>{Hn(n,e,146,150,220,232,{vorhang:1}),Mp(n,e,146,150,220,34)});Bt("efhGross",(n,e)=>{Hn(n,e,70,120,372,380,{teile:3,sims:0}),Mp(n,e,70,120,372,40)});Bt("efhKlein",(n,e)=>Hn(n,e,196,170,120,130,{teile:1}));Bt("alt",(n,e)=>{Hn(n,e,186,120,140,270,{sprossen:3,vorhang:1}),Uu(n,e,186,120,140,270)});Bt("altEG",(n,e)=>{Hn(n,e,180,130,152,262,{kaempfer:.32,vorhang:1}),Uu(n,e,180,130,152,262)});var Ou=[[0,14,512,14,30],[0,498,512,498,30],[12,0,12,512,28],[500,0,500,512,28]];Bt("riegel1",(n,e)=>{Bu(n,e,[...Ou,[150,14,150,498,24],[362,14,362,498,24],[24,480,140,40,20],[488,480,372,40,20],[150,385,362,385,22],[150,112,362,112,22]]),Hn(n,e,168,128,176,242,{sprossen:3,sims:0,vorhang:1})});Bt("riegel2",(n,e)=>{Bu(n,e,[...Ou,[256,14,256,498,24],[24,480,246,30,20],[266,30,490,480,20],[14,256,498,256,20]])});Bt("riegel3",(n,e)=>{Bu(n,e,[...Ou,[170,14,170,498,22],[342,14,342,498,22],[14,330,498,330,22]]),Hn(n,e,188,90,136,226,{sprossen:3,sims:0}),Uu(n,e,188,96,136,210)});Bt("block",(n,e)=>{Hn(n,e,96,150,320,230,{teile:3}),Mp(n,e,96,150,320,60)});var Sx=(n,e,t)=>{if(e.r(0,60,512,452,0),n.fillStyle="#cfcac0",n.fillRect(0,60,512,452),Hn(n,e,40,80,432,400,{teile:3,sims:0}),e.loggia(0,60,512,232),t){n.fillStyle="rgba(170,190,195,.55)",n.fillRect(0,300,512,170),e.glas(0,300,512,170),n.fillStyle="#9aa0a2",n.fillRect(0,292,512,10);for(let i of[2,168,338,504])n.fillRect(i,292,7,190)}else n.fillStyle="#e4e1da",n.fillRect(0,300,512,180),e.putz(0,300,512,180),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,300,512,8);n.fillStyle="#bdbab3",n.fillRect(0,478,512,34)};Bt("balkon",(n,e)=>Sx(n,e,0));Bt("balkonGlas",(n,e)=>Sx(n,e,1));Bt("modern",(n,e)=>{Hn(n,e,60,70,210,420,{teile:1,rahmen:"#3b3e40",sims:0}),Hn(n,e,320,70,130,420,{teile:1,rahmen:"#3b3e40",sims:0})});Bt("buero",(n,e)=>{n.fillStyle="#7d8488",n.fillRect(0,0,512,512),e.r(0,0,512,512,0);for(let t=0;t<3;t++){let i=n.createLinearGradient(0,90,0,420);i.addColorStop(0,"#2c3940"),i.addColorStop(1,"#4d5d66"),n.fillStyle=i,n.fillRect(8+t*170,95,158,330),e.glas(8+t*170,95,158,330)}n.fillStyle="rgba(255,255,255,.12)",n.fillRect(0,440,512,8),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,88,512,8)});Bt("blech",(n,e)=>{for(let t=0;t<32;t++){let i=n.createLinearGradient(t*16,0,t*16+16,0);i.addColorStop(0,"#fff"),i.addColorStop(.5,"#d6d6d6"),i.addColorStop(1,"#a9a9a9"),n.fillStyle=i,n.fillRect(t*16,0,16,512)}});Bt("blechFenster",(n,e)=>{la[it.blech](n,e),Hn(n,e,20,60,472,120,{teile:5,rahmen:"#8b8f92",sims:0})});Bt("tor",(n,e)=>{n.fillStyle="rgba(0,0,0,.4)",n.fillRect(48,90,416,422),n.fillStyle="#c9ccce",n.fillRect(58,100,396,412),e.r(58,100,396,412,0),e.akzent(58,100,396,412);for(let t=0;t<10;t++)n.fillStyle="rgba(0,0,0,.22)",n.fillRect(58,100+t*41,396,4),n.fillStyle="rgba(255,255,255,.3)",n.fillRect(58,104+t*41,396,3)});Bt("holz",(n,e)=>{e.r(0,0,512,512,0);let t=Vs(5);for(let i=0;i<20;i++){let s=70+t()*45;n.fillStyle=`rgb(${s*1.25|0},${s|0},${s*.72|0})`,n.fillRect(i*25.6,0,25,512),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(i*25.6,0,2.5,512);for(let r=0;r<14;r++)n.fillStyle=`rgba(0,0,0,${t()*.13})`,n.fillRect(i*25.6+t()*20,t()*512,2,60+t()*200)}});Bt("scheune",(n,e)=>{la[it.holz](n,e),n.fillStyle="rgba(0,0,0,.35)",n.fillRect(66,80,380,432),n.fillStyle="#6d4f35",n.fillRect(76,90,175,422),n.fillRect(261,90,175,422),n.strokeStyle="rgba(30,18,8,.6)",n.lineWidth=12;for(let t of[76,261])n.strokeRect(t+8,98,159,400),n.beginPath(),n.moveTo(t+10,490),n.lineTo(t+165,105),n.stroke()});Bt("kirche",(n,e)=>{n.fillStyle="rgba(0,0,0,.3)";let t=(i,s,r,a)=>{n.beginPath(),n.moveTo(i,s+a),n.lineTo(i,s+r/2),n.arc(i+r/2,s+r/2,r/2,Math.PI,0),n.lineTo(i+r,s+a),n.fill()};n.fillStyle="#b99c86",t(176,90,160,340),e.r(176,120,160,310,0),n.fillStyle="#2f3a44",t(196,112,120,300),e.glas(200,140,112,270),n.strokeStyle="#1c2126",n.lineWidth=4;for(let i=1;i<7;i++)n.beginPath(),n.moveTo(196,130+i*40),n.lineTo(316,130+i*40),n.stroke();n.fillRect(253,112,5,300)});Bt("schule",(n,e)=>{Hn(n,e,24,90,464,300,{teile:4,kaempfer:.28,rahmen:"#e9e9e6"})});Bt("tuerEFH",(n,e)=>{bp(n,e,176,150,{glas:130,dach:1,akz:1,f:"#bdbdbd"}),Hn(n,e,372,170,80,190,{teile:1,sims:0})});Bt("tuerAlt",(n,e)=>bp(n,e,170,170,{akz:1,f:"#c4c4c4"}));Bt("tuerRiegel",(n,e)=>{Bu(n,e,[...Ou,[130,14,130,498,26],[382,14,382,498,26],[130,110,382,110,26]]),bp(n,e,170,172,{akz:1,f:"#b9b9b9"})});Bt("tuerBlock",(n,e)=>{n.fillStyle="#4c5256",n.fillRect(90,80,332,432),e.r(90,80,332,432,0);for(let t of[102,262])n.fillStyle="#39454c",n.fillRect(t,92,148,408),e.glas(t,92,148,408);n.fillStyle="#d5d5d5",n.fillRect(246,250,8,90),n.fillStyle="#77797a",n.fillRect(50,40,412,24),e.r(50,40,412,24,0),n.fillStyle="#c9c9c9",n.fillRect(434,220,34,80)});Bt("laden",(n,e)=>{e.tief(10,108,492,350),n.fillStyle="#3a3d40",n.fillRect(0,96,512,416),e.r(0,0,512,512,0),n.fillStyle="#e8e5de",n.fillRect(0,0,512,96),e.akzent(0,6,512,84);let t=n.createLinearGradient(0,110,0,450);t.addColorStop(0,"#8b8371"),t.addColorStop(.6,"#5e5a50"),t.addColorStop(1,"#3a3833"),n.fillStyle=t,n.fillRect(10,108,492,350);let i=Vs(9);for(let r=0;r<3;r++){n.fillStyle="rgba(20,18,15,.6)",n.fillRect(20,216+r*84,472,5);for(let a=0;a<15;a++){let l=16+i()*34,o=16+i()*14;n.fillStyle=`hsla(${20+i()*40},${12+i()*26}%,${34+i()*26}%,.75)`,n.fillRect(26+a*31,216+r*84-l,o,l)}}for(let r of[46,330])n.fillStyle=`hsl(${r},30%,62%)`,n.fillRect(r,150,118,150),n.fillStyle="rgba(255,255,255,.75)",n.fillRect(r+14,166,90,14),n.fillRect(r+14,188,62,8),n.fillRect(r+14,202,74,8);let s=n.createLinearGradient(0,108,512,458);s.addColorStop(0,"rgba(190,215,230,.34)"),s.addColorStop(.32,"rgba(190,215,230,.05)"),s.addColorStop(.5,"rgba(190,215,230,.24)"),s.addColorStop(.56,"rgba(190,215,230,.02)"),n.fillStyle=s,n.fillRect(10,108,492,350),e.schau(10,108,492,350),n.fillStyle="#54585b",n.fillRect(0,458,512,54)});Bt("ladenTuer",(n,e)=>{la[it.laden](n,e),n.fillStyle="#2c2f31",n.fillRect(140,100,232,412);for(let t of[150,260])n.fillStyle="#6f6a5e",n.fillRect(t,112,102,388);e.schau(150,112,212,388),e.tief(140,100,232,412),n.fillStyle="#dcdcdc",n.fillRect(246,270,7,100),n.fillRect(260,270,7,100)});var oa=(n,e,t,i,s,r)=>{n.fillStyle="#e4dccf",n.fillRect(t,i,s,r),e.akzent(t,i,s,r),n.fillStyle="rgba(255,255,255,.35)",n.fillRect(t,i,s,4),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(t,i+r-4,s,5)},wx=(n,e,t)=>{oa(n,e,0,t,512,20),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(0,t+20,512,14)};Bt("gruender",(n,e)=>{wx(n,e,484),oa(n,e,150,84,212,346),oa(n,e,132,60,248,28),Hn(n,e,178,112,156,296,{kaempfer:.3,vorhang:1,sims:0,dicke:10}),oa(n,e,136,408,240,22)});Bt("gruenderLaden",(n,e)=>{wx(n,e,484),Uu(n,e,182,104,148,304),oa(n,e,168,74,176,26),Hn(n,e,182,104,148,304,{sprossen:3,vorhang:1,sims:0}),oa(n,e,162,408,188,20)});Bt("gruenderEG",(n,e)=>{for(let t=0;t<6;t++)n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,84*t+60,512,5);oa(n,e,146,86,220,330),Hn(n,e,172,112,168,296,{kaempfer:.3,sims:0,vorhang:1})});Bt("band",(n,e)=>{n.fillStyle="#e9ebec",n.fillRect(0,0,512,512),e.r(0,0,512,512),e.tief(0,110,512,260);for(let t=0;t<2;t++){let i=n.createLinearGradient(0,110,0,370);i.addColorStop(0,"#26323a"),i.addColorStop(1,"#46565f"),n.fillStyle=i,n.fillRect(5+t*256,110,246,260),e.glas(5+t*256,110,246,260)}n.fillStyle="rgba(0,0,0,.12)",n.fillRect(254,0,4,512),n.fillRect(0,440,512,4)});function d2(){let n=la.length,e=new Uint8Array(Un*Un*4*n),t=new Uint8Array(Un*Un*4*n),i=()=>{let h=document.createElement("canvas");return h.width=h.height=vs,h.getContext("2d",{willReadFrequently:!0})},s=i(),r=i(),a=i(),l=i(),o=i(),c=i();return la.forEach((h,f)=>{s.globalAlpha=1,s.fillStyle="#fff",s.fillRect(0,0,vs,vs),r.fillStyle="#fff",r.fillRect(0,0,vs,vs);for(let S of[a,l,o])S.fillStyle="#000",S.fillRect(0,0,vs,vs);let u=(S,y,..._)=>{S.fillStyle=y,S.fillRect(..._)};h(s,{r:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#000",S,y,_,x),u(l,"#000",S,y,_,x)},putz:(S,y,_,x)=>{u(r,"#fff",S,y,_,x),u(a,"#000",S,y,_,x)},glas:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#fff",S,y,_,x)},schau:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(l,"#000",S,y,_,x),u(a,"#808080",S,y,_,x)},akzent:(S,y,_,x)=>{u(r,"#000",S,y,_,x),u(a,"#000",S,y,_,x),u(l,"#fff",S,y,_,x)},tief:(S,y,_,x)=>u(o,"#fff",S,y,_,x),loggia:(S,y,_,x)=>u(o,"#808080",S,y,_,x),akzentL:(S,y,_,x,w)=>{for(let[C,R]of[[r,"#000"],[l,"#fff"]])C.strokeStyle=R,C.lineWidth=w,C.beginPath(),C.moveTo(S,y),C.lineTo(_,x),C.stroke()}});let d=S=>Un===vs?S.getImageData(0,0,vs,vs).data:(c.drawImage(S.canvas,0,0,Un,Un),c.getImageData(0,0,Un,Un).data),v=d(s).slice(),m=d(r).slice(),g=d(a).slice(),b=d(l).slice(),E=d(o);for(let S=0;S<Un;S++)for(let y=0;y<Un;y++){let _=(S*Un+y)*4,x=(f*Un*Un+(Un-1-S)*Un+y)*4;e[x]=v[_],e[x+1]=v[_+1],e[x+2]=v[_+2],e[x+3]=m[_],t[x]=g[_],t[x+1]=b[_],t[x+2]=E[_],t[x+3]=255}}),[e,t].map((h,f)=>{let u=new zs(h,Un,Un,n);return u.format=Fn,f||(u.colorSpace=tn),u.minFilter=vi,u.magFilter=dn,u.generateMipmaps=!0,u.anisotropy=le.aniso,u.wrapS=u.wrapT=Ri,u.needsUpdate=!0,u})}var yp,Fu,Ex=le.nah>0,p2=["#e6dcc8","#efe9dc","#d9c9a8","#cfc8bb","#e8d3a4","#dbb98c","#c9b79f","#dedbd2","#b9c0bf","#d7a98c","#ece7df","#cdb27c","#b9c2a8","#dcc4ae","#b7a48c","#c98f74"],m2=["#5b3a26","#3f5a45","#6b2f2a","#37506b","#7a5a3c","#4a4a48","#2f4a3a","#8a8d8c"],g2=["#b9907a","#c9bda6","#a9766a","#d2c6b0","#bdb2a2"];async function Tx(){yp=d2();let n=e=>({value:e.map(t=>new Ae(t))});if(Fu={fA:{value:yp[0]},fB:{value:yp[1]},pal:n(p2),akz:n(m2),stein:n(g2)},Ex){let[e,t]=await Promise.all([mo("data/m/wand_c.webp",6,!0),mo("data/m/wand_n.webp",6,!1)]);Fu.wC={value:e},Fu.wN={value:t}}}function Ax(n){let e=new at({roughness:.9,metalness:0,side:Ht,envMapIntensity:.9});return e.userData.o={value:n},Ex&&(e.defines={...e.defines,FEIN:1}),e.onBeforeCompile=t=>{Object.assign(t.uniforms,Fu,{ortho:e.userData.o,nacht:xt.nacht,sonneW:xt.sonne}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        bool blank=cell.y<0.||cell.y>=fl||bays<.5||cell.x<0.||cell.x>=bays; int l=${it.putz}; bool eg=cell.y<.5&&cell.y>-.5; int wl=0;
        vec3 P=pal[int(mod(tint,16.))], A=akz[int(mod(tint*5.+seed,8.))], SF=stein[int(mod(seed,5.))];
        if(st==2){ P=mix(vec3(.93,.9,.82),P,.3); float q=mod(tint*3.+seed,5.); A=q<2.?vec3(.13,.065,.035):q<3.5?vec3(.2,.1,.05):q<4.3?vec3(.24,.06,.04):vec3(.09,.075,.065); }
        if(!blank){
          if(st==0) l= r<.16?${it.efhKlein}:(eg&&rc>.5?${it.efhGross}:${it.efh});
          else if(st==1) l= eg?${it.altEG}:${it.alt};
          else if(st==2) l= rc<.42?${it.riegel1}:(rc<.62?${it.riegel2}:${it.riegel3});
          else if(st==3) l= mod(cell.x+seed,3.)<1.?${it.balkon}:(r<.1?${it.efhKlein}:${it.block});
          else if(st==4) l= mod(cell.x+seed,3.)<1.&&cell.y>.5?${it.balkonGlas}:(rc<.25?${it.efhGross}:${it.modern});
          else if(st==5) l=${it.buero}; else if(st==6) l= cell.y>=fl-1.?${it.blechFenster}:${it.blech};
          else if(st==7) l= seed>150.?${it.holz}:${it.putz}; else if(st==8) l=${it.kirche}; else if(st==9) l=${it.holz}; else if(st==11) l=${it.schule};
          else if(st==10){ l= eg?${it.gruenderEG}:(hz<.45?${it.gruenderLaden}:${it.gruender}); A=(hz<.45&&!eg)?A:SF; } else if(st==12) l=${it.band};
          if(eg&&abs(cell.x-door)<.5) l= st==0?${it.tuerEFH}:st==1||st==10?${it.tuerAlt}:st==2?${it.tuerRiegel}:st==6||st==7?${it.tor}:st==9?${it.scheune}:st==8?${it.tuerAlt}:${it.tuerBlock};
        } else if(st==2&&cell.y>=fl) l=${it.riegel2}; else if(st==6) l=${it.blech}; else if(st==9||(st==7&&seed>150.)) l=${it.holz}; else if(st==12&&cell.y>=0.&&bays>.5) l=${it.band};
        if(kind>1.5&&eg&&!blank){ float q=abs(cell.x-door); bool lad=kind>2.5; if(q<.5&&!lad) l=${it.ladenTuer}; else if(q<1.5&&!lad||lad&&(q>.5)) l= lad&&mod(cell.x+seed,5.)<1.?${it.ladenTuer}:${it.laden}; if(l==${it.laden}||l==${it.ladenTuer}) A=mix(akz[int(mod(seed+tint+(lad?floor(cell.x/4.):0.),8.))],vec3(.2),.25); }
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
 material.specularColor=mix(material.specularColor,vec3(.11),glasF);`)},e.customProgramCacheKey=()=>"haus2",e}function ei(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new lt;o.morphTargetsRelative=l;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=Rx(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let d=Rx(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(d)}}}return o}function Rx(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new ut(a,t,i),o=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=o/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let v=h.getComponent(u,d);l.setComponent(u+f,d,v)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var x2=new Float64Array(1),y3=new Int32Array(x2.buffer);function Cx(n,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let y=0;y<r;y++)a[3*y+0]=s.getX(y),a[3*y+1]=s.getY(y),a[3*y+2]=s.getZ(y)}let l=Math.cos(e),o=(1+1e-10)/t,c=r/3,h=new Float64Array(c*3);for(let y=0;y<c;y++){let _=9*y,x=a[_+0],w=a[_+1],C=a[_+2],R=a[_+3],I=a[_+4],D=a[_+5],P=a[_+6],N=a[_+7],U=a[_+8],G=P-R,H=N-I,J=U-D,k=x-R,q=w-I,ne=C-D,ce=H*ne-J*q,Ue=J*k-G*ne,$=G*q-H*k,pe=1/(Math.sqrt(ce*ce+Ue*Ue+$*$)||1);h[3*y+0]=ce*pe,h[3*y+1]=Ue*pe,h[3*y+2]=$*pe}let f=new Int32Array(r),u=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let d=p-1,v=new Int32Array(p),m=0;for(let y=0;y<r;y++){let _=3*y,x=Math.trunc(a[_+0]*o),w=Math.trunc(a[_+1]*o),C=Math.trunc(a[_+2]*o),R=(Math.imul(x,73856093)^Math.imul(w,19349663)^Math.imul(C,83492791))&d;for(;;){let I=v[R];if(I===0){let P=3*m;u[P+0]=x,u[P+1]=w,u[P+2]=C,v[R]=m+1,f[y]=m++;break}let D=3*(I-1);if(u[D+0]===x&&u[D+1]===w&&u[D+2]===C){f[y]=I-1;break}R=R+1&d}}let g=new Int32Array(m+1);for(let y=0;y<r;y++)g[f[y]+1]++;for(let y=0;y<m;y++)g[y+1]+=g[y];let b=new Int32Array(r),E=g.slice(0,m);for(let y=0;y<c;y++){let _=3*y;b[E[f[_+0]]++]=y,b[E[f[_+1]]++]=y,b[E[f[_+2]]++]=y}let S=new Float32Array(r*3);for(let y=0;y<c;y++){let _=3*y,x=h[_+0],w=h[_+1],C=h[_+2];for(let R=0;R<3;R++){let I=_+R,D=f[I],P=0,N=0,U=0;for(let H=g[D],J=g[D+1];H<J;H++){let k=3*b[H],q=h[k+0],ne=h[k+1],ce=h[k+2];x*q+w*ne+C*ce>l&&(P+=q,N+=ne,U+=ce)}let G=1/(Math.sqrt(P*P+N*N+U*U)||1);S[3*I+0]=P*G,S[3*I+1]=N*G,S[3*I+2]=U*G}}return i.setAttribute("normal",new ut(S,3,!1)),i}var ic={typen:[]},Hu,Gu,Sp,zx,Dx={eiche:[0,0],ahorn:[.5,0],tanne:[0,.5],dicht:[.5,.5]},v2="float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17; float wk=uw*smoothstep(.2,1.,position.y); transformed.xz+=vec2(sin(uz*1.1+ph+position.y*2.),cos(uz*.9+ph))*.014*wk; transformed.x+=sin(uz*3.6+position.x*9.+ph)*.005*wk;";function ku(n,e,t){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uz:xt.zeit,uw:xt.wind,fok:xt.fokus,nb:xt.nahbaum,kam:xt.cam,sonne:xt.sonne}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uz,uw,nb; uniform vec3 fok,kam; varying float vDu;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDu=1.;
`+v2+e),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 sonne; varying float vDu;`).replace("#include <map_fragment>",`#include <map_fragment>
 if(vDu<.99&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>vDu) discard;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(t==="stamm"?"":"float dl=pow(max(0.,dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(sonne,0.)).xyz))),3.); reflectedLight.directDiffuse*=1.+dl*1.3*vec3(1.,1.1,.4);"))},n.customProgramCacheKey=()=>t,n}function _2(n,e,t){let i=[],s=[],r=[],a=[],l=[],o=new z,c=new z,h=new z,f=new z,[u,p]=Dx[e],d=(m,g,b,E,S,y,_,x)=>{c.set(t()-.5,t()-.5,t()-.5).cross(o).normalize();let w=i.length/3;for(let[C,R]of[[-1,0],[1,0],[1,1],[-1,1]]){f.copy(o).multiplyScalar(R*E*1.9).addScaledVector(c,C*E),i.push(m+f.x,g+f.y*.27,b+f.z),h.set(y,_,x).addScaledVector(o,.5).normalize(),s.push(h.x,h.y,h.z),r.push(u+(C+1)*.25*.98+.005,p+(1-R)*.49+.005);let I=S*(.72+.28*R);a.push(I,I,I)}l.push(w,w+1,w+2,w,w+2,w+3)};if(n==="nadel")for(let m=0;m<190;m++){let g=Math.pow(t(),.85),b=.1+g*.86,E=(1-g)*.8+.03,S=m*2.399+t()*.5;o.set(Math.cos(S),-.35+g*.6,Math.sin(S)).normalize();let y=t()*.35;d(Math.cos(S)*E*y,b,Math.sin(S)*E*y,E*.36+.07,oe(.5+g*.35+t()*.25,.4,1.1),Math.cos(S),.5,Math.sin(S))}else{let m=[];for(let b=0;b<15;b++){let E=1-2*(b+.5)/15,S=Math.sqrt(1-E*E),y=b*2.399+t()*.8,_=.62+t()*.14;m.push([Math.cos(y)*S*_,E*.66,Math.sin(y)*S*_,.3+t()*.14])}for(let[b,E,S,y]of m)for(let _=0;_<13;_++){o.randomDirection.call(o),o.set(o.x+b*.8,o.y+E*.7+.25,o.z+S*.8).normalize();let x=b+o.x*y*.35,w=E+o.y*y*.35,C=S+o.z*y*.35,R=oe(Math.hypot(x,w*1.2,C),0,1);d(x,.6+w*.36,C,.2+t()*.1,oe(.32+.55*R+.32*w+t()*.16,.3,1.12),x*1.1,w*.9+.35,C*1.1)}}let v=new lt;return v.setAttribute("position",new Ze(i,3)),v.setAttribute("normal",new Ze(s,3)),v.setAttribute("uv",new Ze(r,2)),v.setAttribute("color",new Ze(a,3)),v.setIndex(l),v}function y2(n,e){let t=n==="nadel",i=[new un(t?.012:.035,t?.07:.085,t?.94:.6,9,4,!0).translate(0,t?.47:.3,0)];if(!t)for(let s=0;s<9;s++){let r=.3+e()*.12,a=new un(.008,.034,r,5,1,!0).translate(0,r/2,0);a.rotateZ(.5+e()*.5),a.scale(2.1,1,2.1),a.rotateY(s*2.4+e()),a.translate(0,.26+e()*.28,0),i.push(a)}return ei(i)}function M2(n,e,t,i){let s=new us,r=new Ji(-1.3,1.3,1.04,-.02,.1,10);r.position.set(0,0,5),s.add(new Pl(16777215,Math.PI)),s.add(new qe(e,new so({map:Hu,alphaTest:.4,side:Ht,vertexColors:!0})),new qe(t,new so({map:Gu,color:10130314})));let a=new rn(512,512,{generateMipmaps:!0,minFilter:vi,colorSpace:tn}),l=n.toneMapping;return n.toneMapping=Pi,n.setClearColor(i?2371615:3951142,0),n.setRenderTarget(a),n.clear(),n.render(s,r),n.setRenderTarget(null),n.toneMapping=l,a.texture.anisotropy=4,a.texture}async function Nx(n,e){[Hu,Gu]=await Promise.all(["data/m/laub.webp","data/m/rinde.webp"].map((a,l)=>new Promise(o=>xs(a,o,{sofort:!0,wrap:!!l})))),Gu.repeat.set(1,3);for(let[a,l]of[["laub","eiche"],["nadel","tanne"],["laub","ahorn"],["laub","dicht"]]){let o=a==="nadel",c=Vs(l.length*7+3),h=_2(a,l,c),f=y2(a,c),u=le.nahbaum?o?350:450:1,d=ku(new at({map:Hu,alphaTest:.42,side:Ht,vertexColors:!0,roughness:.8,envMapIntensity:.55}),"vec3 kr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),0.); vec3 kd=(kam-instanceMatrix[3].xyz-vec3(0.,kr.y*.6,0.))/vec3(kr.x,kr.y*.5,kr.x); vDu=smoothstep(.75,1.5,length(kd));","krone"),v=ku(new at({map:Gu,color:9275004,roughness:1}),"","stamm"),m=new an(h,d,u),g=new an(f,v,u);m.count=g.count=0,m.castShadow=g.castShadow=m.receiveShadow=g.receiveShadow=!0,m.frustumCulled=g.frustumCulled=!1,m.instanceColor=new gi(new Float32Array(u*3),3),e.add(m,g);let b=M2(n,h,f,o),E=new lt,S=[],y=[],_=[],x=[];for(let C=0;C<2;C++){let R=C?0:1,I=C?1:0,D=C*4;for(let[P,N]of[[-1,0],[1,0],[1,1],[-1,1]])S.push(P*1.3*R,N*1.06-.02,P*1.3*I),y.push((P+1)/2,N),_.push(P*R*.7,.35+N*.7,P*I*.7);x.push(D,D+1,D+2,D,D+2,D+3)}E.setAttribute("position",new Ze(S,3)),E.setAttribute("uv",new Ze(y,2)),E.setAttribute("normal",new Ze(_,3)),E.setIndex(x),E.userData.fest=!0;let w=ku(new at({map:b,alphaTest:.35,side:Ht,roughness:.85,envMapIntensity:.55}),"vec3 ip=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz; if(distance(ip.xz,fok.xz)<nb) transformed*=0.;","fern");ic.typen.push({krone:m,stamm:g,imp:E,impMat:w,N:u})}let t=[],i=Vs(6),[s,r]=Dx.dicht;for(let a=0;a<9;a++){let l=1.15+i()*.3,o=new yn(l,l).translate(0,l*.42,0);o.rotateX((i()-.5)*1.1),o.rotateY(a*2.4),o.translate((i()-.5)*.7,i()*.12-.1,(i()-.5)*.7);let c=o.attributes.uv,h=o.attributes.position,f=o.attributes.normal,u=new Float32Array(h.count*3);for(let p=0;p<h.count;p++){c.setXY(p,s+c.getX(p)*.49+.005,r+(1-c.getY(p))*.49+.005);let d=oe(.42+h.getY(p)*.62,.35,1.05);u.set([d,d,d],p*3);let v=new z(h.getX(p),h.getY(p)+.2,h.getZ(p)).normalize();f.setXYZ(p,v.x,v.y,v.z)}o.setAttribute("color",new ut(u,3)),t.push(o)}Sp=ei(t),Sp.userData.fest=!0,zx=ku(new at({map:Hu,alphaTest:.4,side:Ht,vertexColors:!0,roughness:.8,envMapIntensity:.5}),"","busch")}var Vu=new He,Wu=new Ot,Fx=new Sn,Ux=new z,Bx=new z,b2=new Ae;function wp(n,e,t,i){let s=(n+e+t)/3||60,r=oe(.72+s/330,.8,1.22)*(.92+i*.16);return b2.setRGB(r*oe(n/s,.8,1.12),r*oe(e/s,.95,1.14),r*oe(t/s,.6,1))}function Ox(n,e,t){let i=[];for(let s=0;s<e;s++){let r=n.subarray(s*8,s*8+8),a=r[0]/100,l=r[2]/100,o=r[5],c=r[3]/100,h=t.x+a,f=t.z+l,u=Math.abs(Math.sin(Math.floor(h/45)*12.98+Math.floor(f/45)*78.2)*43758.5)%1;i.push({x:a,y:r[1]/100+240,z:l,h:c,r:Math.max(r[4]/100,c*(o?.15:.24)),n:o?1:u<.4?0:u<.72?2:3,c:[r[6]&255,r[6]>>8&255,r[7]],w:s*137.5%6.28,f:s*7919%100/100})}return i}function kx(n,e,t){return Wu.setFromEuler(Fx.set((n.f-.5)*.06,n.w,0)),Vu.compose(Ux.set(n.x+e,n.y-.15,n.z+t),Wu,Bx.set(n.r,n.h,n.r))}function Hx(n,e){let t=[];return ic.typen.forEach((i,s)=>{let r=n.filter(l=>l.n===s);if(!r.length)return;let a=new an(i.imp,i.impMat,r.length);r.forEach((l,o)=>{a.setMatrixAt(o,kx(l,0,0)),a.setColorAt(o,wp(...l.c,l.f))}),a.boundingSphere=e,t.push(a)}),t}function Gx(n,e,t){let i=le.name==="tief"?2:1,s=Math.floor(e/i),r=new an(Sp,zx,s);for(let a=0;a<s;a++){let l=n.subarray(a*i*6,a*i*6+6),o=oe(l[3]/100,.5,3),c=.95+a*7%10*.05;Wu.setFromEuler(Fx.set(0,a*2.4,0)),Vu.compose(Ux.set(l[0]/100,l[1]/100+239.95,l[2]/100),Wu,Bx.set(c*(i>1?1.4:1),o*.85,c*(i>1?1.4:1))),r.setMatrixAt(a,Vu),r.setColorAt(a,wp(l[4]&255,l[4]>>8&255,l[5],a*31%100/100))}return r.boundingSphere=t,r.receiveShadow=!0,r}var Ix=1e9,Px=1e9,Lx=-1;function Vx(n,e,t){let i=le.nahbaum+9,s=0;for(let a of t.values())a.d<i&&a.baeume&&s++;if(Math.hypot(n-Ix,e-Px)<8&&s===Lx)return;Ix=n,Px=e,Lx=s;let r=[0,0,0,0];for(let a of t.values())if(!(a.d>i||!a.baeume))for(let l of a.baeume){let o=a.x+l.x-n,c=a.z+l.z-e;if(o*o+c*c>i*i)continue;let h=ic.typen[l.n],f=r[l.n];f>=h.N||(kx(l,a.x,a.z).toArray(h.krone.instanceMatrix.array,f*16),Vu.toArray(h.stamm.instanceMatrix.array,f*16),wp(...l.c,l.f).toArray(h.krone.instanceColor.array,f*3),r[l.n]++)}ic.typen.forEach((a,l)=>{a.krone.count=a.stamm.count=r[l];for(let o of[a.krone.instanceMatrix,a.stamm.instanceMatrix,a.krone.instanceColor]){let c=o.itemSize;o.clearUpdateRanges(),o.addUpdateRange(0,Math.max(1,r[l])*c),o.needsUpdate=!0}})}var nc,vo,go=240,xo=600;function Wx(n,e,t,i){let s=Math.floor((n+2800)/200),r=Math.floor((e+5300)/200),a=nc.image.data,l=vo.image.data;for(let o=-1;o<2;o++)for(let c=-1;c<2;c++){let h=s+o,f=r+c,u=(g,b)=>(g%b+b)%b,p=u(h,3),d=u(f,3);if(h<0||f<0||h>52||f>42)continue;for(let g=0;g<80;g++)for(let b=0;b<80;b++)a[(d*80+g)*go+p*80+b]=t[(f*80+g)*4241+h*80+b]*.01+200;let v=i(h*200-2700,f*200-5200),m=v&&v.maske;for(let g=0;g<200;g++){let b=(d*200+g)*xo+p*200;m?l.set(m.subarray(g*200,g*200+200),b):l.fill(0,b,b+200)}}nc.needsUpdate=vo.needsUpdate=!0}function Xx(n){nc=new mi(new Float32Array(go*go),go,go,ks,Nn),vo=new mi(new Uint8Array(xo*xo),xo,xo,ks,Dn),vo.unpackAlignment=1,nc.needsUpdate=vo.needsUpdate=!0;let e=le.name==="mittel"?20:le.name==="hoch"?30:38,t=[],i=[],s=[],r=[],a=Vs(9);for(let u=0;u<7;u++){let p=u*2.399+a(),d=.02+a()*.11,v=Math.cos(p)*d,m=Math.sin(p)*d,g=a()*6.28,b=Math.cos(g)*.0055,E=Math.sin(g)*.0055,S=.65+a()*.5,y=(a()-.5)*.09,_=(a()-.5)*.09,x=i.length/3;i.push(v-b,0,m-E,v+b,0,m+E,v-b*.7+y*.35,S*.6,m-E*.7+_*.35,v+b*.7+y*.35,S*.6,m+E*.7+_*.35,v+y,S,m+_);for(let w=0;w<5;w++)s.push(-E*40,1,b*40);r.push(x,x+1,x+2,x+1,x+3,x+2,x+2,x+3,x+4)}let l=new Ll;l.setAttribute("position",new Ze(i,3)),l.setAttribute("normal",new Ze(s,3)),l.setIndex(r);let o=le.gras,c=new Float32Array(o*3);for(let u=0;u<o;u++)c[u*3]=Math.random()*2*e,c[u*3+1]=Math.random()*2*e,c[u*3+2]=Math.random();l.setAttribute("off",new gi(c,3)),l.instanceCount=o;let h=new at({side:Ht,roughness:.75,envMapIntensity:.5});h.onBeforeCompile=u=>{Object.assign(u.uniforms,{hx:{value:nc},mx:{value:vo},uz:xt.zeit,fok:xt.fokus}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 off; uniform sampler2D hx,mx; uniform vec3 fok; uniform float uz; varying vec3 vGc; float hh(ivec2 i){i=ivec2(mod(vec2(i),${go}.)); return texelFetch(hx,i,0).r;}`).replace("#include <begin_vertex>",`float RR=${e}.; vec2 b=mod(off.xy-fok.xz,2.*RR)-RR+fok.xz; vec2 u=b-vec2(-2800.,-5300.); float ms=floor(texelFetch(mx,ivec2(mod(floor(u),${xo}.)),0).r*255.+.5); vec2 q=u/2.5; ivec2 i=ivec2(floor(q)); vec2 f=fract(q); float h=f.x+f.y<=1.?hh(i)+(hh(i+ivec2(1,0))-hh(i))*f.x+(hh(i+ivec2(0,1))-hh(i))*f.y:hh(i+1)+(hh(i+ivec2(0,1))-hh(i+1))*(1.-f.x)+(hh(i+ivec2(1,0))-hh(i+1))*(1.-f.y);
      bool wiese=ms>3.5&&ms<4.5, wald=ms>4.5&&ms<5.5; float ok=(ms>2.5&&ms<5.5)?1.:0.; if(wald&&off.z>.35) ok=0.; float d=length(b-fok.xz); float gn=sin(b.x*.37+sin(b.y*.21)*2.)*.5+.5; float hg=ok*(wiese?.2+.22*gn:wald?.22:.075)*(.6+.8*off.z)*(1.-smoothstep(RR*.6,RR,d)); if(wiese) hg*=.8;
      float an=off.z*43.; mat2 ro=mat2(cos(an),-sin(an),sin(an),cos(an)); float br=ok>0.?(wiese?1.5:1.15):0.; vec3 transformed=vec3(ro*position.xz*br,0.).xzy; transformed.y=position.y*hg; transformed.xz+=position.y*position.y*hg*vec2(sin(uz*1.7+b.x*.6),cos(uz*1.3+b.y*.7))*.35; transformed+=vec3(b.x,h-.01,b.y); vec3 gk=wiese?mix(vec3(.12,.17,.035),vec3(.24,.23,.08),off.z*off.z):vec3(.075,.15,.028); vGc=gk*(.35+.85*position.y)*(.8+.4*fract(off.z*7.));`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGc;`).replace("#include <map_fragment>","diffuseColor.rgb=vGc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;")};let f=new qe(l,h);f.frustumCulled=!1,f.receiveShadow=!0,n.add(f),ic.gras=f}var Ce={gruppe:new sn,kacheln:new Map,netz:null,laeden:[],moebel:null,tram:null,grenze:null},Xs=-2800,qs=-5300,ti=53,ca=43,qu=2.5,_s=ti*80+1,rc=ca*80+1,Ws,_o=new Array(ti*ca),fa={strasse:1,trottoir:2,garten:3,feld:4,wald:5,wasser:6,haus:7,kies:8,pool:9,platz:10,pflaster:11,platten:12,gleis:13,acker:14},Sr=(n,e)=>{let t=Math.floor((n-Xs)/200),i=Math.floor((e-qs)/200);return t<0||i<0||t>=ti||i>=ca?void 0:_o[i*ti+t]},Kx=n=>Ws[n]*.01+200;function Zu(n,e){let t=oe((n-Xs)/qu,0,_s-1.001),i=oe((e-qs)/qu,0,rc-1.001),s=t|0,r=i|0,a=t-s,l=i-r,o=r*_s+s,c=Ws[o],h=Ws[o+1],f=Ws[o+_s],u=Ws[o+_s+1];return(a+l<=1?c+(h-c)*a+(f-c)*l:u+(f-u)*(1-a)+(h-u)*(1-l))*.01+200}function zp(n,e){let t=Sr(n,e);if(!t||!t.dr)return NaN;let i=oe(n-t.x+100,0,199.999),s=oe(e-t.z+100,0,199.999),r=i|0,a=s|0,l=i-r,o=s-a,c=t.dr,h=a*201+r,f=0,u=0,p=(d,v)=>{let m=c[d];m!==-32768&&(f+=m*v,u+=v)};return p(h,(1-l)*(1-o)),p(h+1,l*(1-o)),p(h+201,(1-l)*o),p(h+202,l*o),u>.3?f/u*.01+240:NaN}function ht(n,e,t){let i=Zu(n,e),s=zp(n,e);return s===s&&s>i-.4&&(t===void 0?Ku(n,e)===6:t>s-1.7)&&s>i?s:i}var Ku=(n,e)=>{let t=Sr(n,e);return!t||!t.maske?0:t.maske[(oe(e-t.z+100,0,199.9)|0)*200+(oe(n-t.x+100,0,199.9)|0)]};function Ys(n,e,t){let i=Ku(n,e);if(t!==void 0&&i!==1){let s=zp(n,e);if(s===s&&t>s-1.7)return 1}return i}function Dp(n,e){let t=Sr(n,e);if(!t||!t.wl)return-1e9;let i=oe((n-t.x+100)/10,0,19.999),s=oe((e-t.z+100)/10,0,19.999),r=i|0,a=s|0,l=i-r,o=s-a,c=t.wl,h=a*21+r;return(c[h]*(1-l)+c[h+1]*l)*(1-o)+(c[h+21]*(1-l)+c[h+22]*l)*o}function Np(n,e,t){if(Ku(n,e)!==6)return 0;let i=Dp(n,e);if(i<0)return 0;let s=zp(n,e);return s===s&&t!==void 0&&t>s-1.7?0:Math.max(0,i-Zu(n,e))}function oc(n,e,t=new z,i){return t.set(ht(n-1.5,e,i)-ht(n+1.5,e,i),2*1.5,ht(n,e-1.5,i)-ht(n,e+1.5,i)).normalize()}var ni=12,ua=new Map,lc=(n,e)=>(n+512)*4096+e+512;function S2(n,e){let t=Math.floor(Math.min(n[0],n[2])/ni),i=Math.floor(Math.max(n[0],n[2])/ni),s=Math.floor(Math.min(n[1],n[3])/ni),r=Math.floor(Math.max(n[1],n[3])/ni);for(let a=t;a<=i;a++)for(let l=s;l<=r;l++){let o=lc(a,l),c=ua.get(o);c||ua.set(o,c=[]),c.push(n),e.add(o)}}var Yu=new Map,Jx=(n,e)=>lc(Math.floor(n/ni),Math.floor(e/ni));function yo(n){let e=Jx(n.x,n.z),t=Yu.get(e);return t||Yu.set(e,t=[]),t.push(n),n}function w2(n){let e=Yu.get(Jx(n.x,n.z));if(e){let t=e.indexOf(n);t>=0&&e.splice(t,1)}}function Ju(n,e,t){let i=Math.floor(n/ni),s=Math.floor(e/ni);for(let r=-1;r<2;r++)for(let a=-1;a<2;a++){let l=Yu.get(lc(i+r,s+a));if(l)for(let o of l)o.weg||t(o)}}function ju(n,e,t,i,s,r=.35){let a=0;for(let l=0;l<4;l++){let o=1e-4,c=0,h=0,f=Math.floor((n.x-e)/ni),u=Math.floor((n.x+e)/ni),p=Math.floor((n.z-e)/ni),d=Math.floor((n.z+e)/ni);for(let v=f;v<=u;v++)for(let m=p;m<=d;m++){let g=ua.get(lc(v,m));if(g)for(let b of g){if(b[4]>t+i||b[5]<t+r)continue;let E=b[2]-b[0],S=b[3]-b[1],y=oe(((n.x-b[0])*E+(n.z-b[1])*S)/(E*E+S*S||1e-9),0,1),_=n.x-b[0]-E*y,x=n.z-b[1]-S*y,w=Math.sqrt(_*_+x*x);if(w<e&&e-w>o)if(o=e-w,w>1e-4)c=_/w,h=x/w;else{let C=Math.hypot(E,S)||1;c=-S/C,h=E/C}}}if(!c&&!h)break;n.x+=c*o,n.z+=h*o,s&&s(c,h,o),a++}return a}var Ep=0,Xu=new Map,Tp={d:0,wand:null};function Qu(n,e,t,i,s,r,a){let l=a,o=null,c=Math.hypot(i,r),h=ni*.5;Ep++;for(let u=0;u<l+h;u+=h){let p=Math.floor((n+i*u)/ni),d=Math.floor((t+r*u)/ni);for(let v=-1;v<2;v++)for(let m=-1;m<2;m++){let g=lc(p+v,d+m);if(Xu.get(g)===Ep)continue;Xu.set(g,Ep);let b=ua.get(g);if(b)for(let E of b){let S=E[2]-E[0],y=E[3]-E[1],_=i*y-r*S;if(Math.abs(_)<1e-9)continue;let x=((E[0]-n)*y-(E[1]-t)*S)/_,w=((E[0]-n)*r-(E[1]-t)*i)/_;if(x>.02&&x<l&&w>=0&&w<=1){let C=e+s*x;C>E[4]&&C<E[5]&&(l=x,o=E)}}}if(c<.05)break}Xu.size>4e3&&Xu.clear();let f=0;for(let u=.5;u<l;u+=Math.max(.6,u*.05)){let p=e+s*u;if(p<ht(n+i*u,t+r*u,p+1)){let d=f,v=u;for(let m=0;m<7;m++){let g=(d+v)/2,b=e+s*g;b<ht(n+i*g,t+r*g,b+1)?v=g:d=g}l=v,o="boden";break}f=u}return Tp.d=l,Tp.wand=o,Tp}var qx,$u=()=>Ce.leer,Mo={c:{value:null},n:{value:null}},E2=`precision highp sampler2DArray; uniform sampler2DArray bC,bN; uniform sampler2D det; uniform float hatDet,nahR,nass; varying vec3 vWp;
  const float KO[16]=float[16](.6,.42,.38,1.,1.,1.,.8,.5,.9,.5,.42,1.,1.,.9,1.,.4);
  const float SK[16]=float[16](.4,.95,.85,.55,.4,.45,.6,.3,.6,.5,.8,1.1,.5,.5,.4,.8);
  const vec3 BF[16]=vec3[16](vec3(.2),vec3(.115,.114,.112),vec3(.235,.225,.205),vec3(.085,.135,.035),vec3(.13,.16,.05),vec3(.11,.09,.05),vec3(.1,.11,.08),vec3(.2),vec3(.27,.245,.2),vec3(.25),vec3(.19,.187,.18),vec3(.2,.185,.165),vec3(.3,.285,.26),vec3(.2,.18,.16),vec3(.2,.145,.09),vec3(.29,.285,.27));
  const float TI[16]=float[16](.5,.12,.2,.42,.6,.6,.5,.3,.45,.3,.35,.2,.3,.4,.6,.05);
  float hb(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  vec3 bodN=vec3(0.); float bodR=.95;`,T2=`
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
  float pf=nass*smoothstep(.35,.62,sin(vWp.x*.31+sin(vWp.z*.23)*1.7)*.25+sin(vWp.z*.41+vWp.x*.17)*.25+.5); diffuseColor.rgb*=1.-.3*nass; bodR=mix(bodR,mix(.45,.06,pf),nass); bodN*=1.-pf; }`,ac={b:[],h:[]};function A2(){if(ac.b.length)return ac.b.pop();let n=new at({map:$u(),roughness:.95,metalness:0,envMapIntensity:.75});return n.userData.u={det:{value:Ce.schwarz},hatDet:{value:0}},le.nah&&(n.defines={...n.defines,NAH:1}),n.onBeforeCompile=e=>{Object.assign(e.uniforms,n.userData.u,{bC:Mo.c,bN:Mo.n,nass:xt.nass,nahR:{value:le.nah||1}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+(le.nah?E2:"uniform float nass; varying vec3 vWp; vec3 bodN=vec3(0.); float bodR=.95;")).replace("#include <map_fragment>",`#include <map_fragment>
`+T2).replace("#include <roughnessmap_fragment>","float roughnessFactor=bodR;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(bodN.x,0.,-bodN.y,0.)).xyz);")},n.customProgramCacheKey=()=>"boden2",n}var R2=()=>ac.h.pop()||Ax($u());function Yx(n){let e=new at({roughness:.92,side:Ht,envMapIntensity:.8});return le.nah?(e.onBeforeCompile=t=>{Object.assign(t.uniforms,{bC:Mo.c,bN:Mo.n}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vNo; varying float vA;`+(n?"attribute float aArt;":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz; vNo=normal; vA=`+(n?"aArt":"1.")+";"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray bC,bN; varying vec3 vWp,vNo; varying float vA;`).replace("#include <map_fragment>",`vec3 an=abs(vNo); bool ob=an.y>.6; vec2 q=ob?vWp.xz:(an.x>an.z?vWp.zy:vWp.xy); float ly=vA<.5?1.:9.; vec3 a=texture(bC,vec3(q*(vA<.5?.33:.4),ly)).rgb, av=textureLod(bC,vec3(.5,.5,ly),9.).rgb; float g=texture(bC,vec3(q*.07,9.)).g/max(av.g,.01); diffuseColor.rgb=(vA<.5?vec3(.12,.119,.117):${n?"vec3(.3,.275,.24)":"vec3(.31,.29,.255)"})*a/max(av,vec3(.01))*(vA<.5?1.:mix(1.,g,.5));`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;")},e.customProgramCacheKey=()=>"stein"+n,e):(e.color.set(n?9276036:10196362),e)}var jx,Qx,ev,tv,Rp,nv=[];function C2(n){for(let[e,t,i,s]of[[3360319,.05,.93,.35],[3122884,.05,.72,.3],[2775634,.1,.97,.62]]){let r=new at({color:e,roughness:t,metalness:0,transparent:!0,opacity:i,side:Ht,envMapIntensity:1.25});r.onBeforeCompile=a=>{a.uniforms.uz=xt.zeit,a.uniforms.wn={value:n},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uz; uniform sampler2D wn; varying vec3 vWp;`).replace("#include <normal_fragment_maps>",`vec2 q=vWp.xz; float wd=length(vViewPosition); vec3 w1=texture2D(wn,q*.045+vec2(uz*.012,-uz*.022)).xyz*2.-1., w2=texture2D(wn,q*.13+vec2(-uz*.03,-uz*.018)).xyz*2.-1., w3=texture2D(wn,q*.011+vec2(uz*.004)).xyz*2.-1.; vec2 ws=(w1.xy*.5+w2.xy*.4+w3.xy*.5)*${s.toFixed(2)}*mix(.42,.07,smoothstep(20.,320.,wd)); normal=normalize((viewMatrix*vec4(ws.x,1.,ws.y,0.)).xyz);`)},r.customProgramCacheKey=()=>"wasser"+s,nv.push(r)}}var Ap={};function I2(n){if(Ap[n])return Ap[n];let e=[],t=n+1;for(let r=0;r<n;r++)for(let a=0;a<n;a++){let l=r*t+a;e.push(l,l+t,l+1,l+t,l+t+1,l+1)}let i=t*t,s=[];for(let r=0;r<=n;r++)s.push(r);for(let r=1;r<=n;r++)s.push(r*t+n);for(let r=n-1;r>=0;r--)s.push(n*t+r);for(let r=n-1;r>0;r--)s.push(r*t);return s.forEach((r,a)=>{let l=s[(a+1)%s.length],o=i+a,c=i+(a+1)%s.length;e.push(r,l,o,l,c,o)}),Ap[n]={I:new ut(new Uint16Array(e),1),rand:s}}function P2(n,e,t){let i=80/t,{I:s,rand:r}=I2(t),a=t+1,l=a*a+r.length,o=new Float32Array(l*3),c=new Int8Array(l*4),h=new Float32Array(l*2),f=n*80,u=e*80,p=1e9,d=-1e9,v=(g,b)=>Kx((b<0?0:b>=rc?rc-1:b)*_s+(g<0?0:g>=_s?_s-1:g));for(let g=0;g<=t;g++)for(let b=0;b<=t;b++){let E=g*a+b,S=f+b*i,y=u+g*i,_=v(S,y);o[E*3]=b*i*qu-100,o[E*3+1]=_,o[E*3+2]=g*i*qu-100;let x=v(S-1,y)-v(S+1,y),w=v(S,y-1)-v(S,y+1),C=127/Math.sqrt(x*x+25+w*w);c[E*4]=x*C,c[E*4+1]=5*C,c[E*4+2]=w*C,h[E*2]=(o[E*3]+102.4)/204.8,h[E*2+1]=(o[E*3+2]+102.4)/204.8,_<p&&(p=_),_>d&&(d=_)}r.forEach((g,b)=>{let E=a*a+b;for(let S=0;S<3;S++)o[E*3+S]=o[g*3+S]-(S===1?5:0);for(let S=0;S<4;S++)c[E*4+S]=c[g*4+S];h[E*2]=h[g*2],h[E*2+1]=h[g*2+1]});let m=new lt;return m.setAttribute("position",new ut(o,3)),m.setAttribute("normal",new ut(c,4,!0)),m.setAttribute("uv",new ut(h,2)),m.setIndex(s),m.boundingSphere=new zn(new z(0,(p+d)/2,0),Math.hypot(142,(d-p)/2+5)),m}var li=(n,e,t)=>new ut(n,e,t),Cp=new He,sc=new Ot,Ip=new z,Pp=new z,iv=new z(0,1,0),L2=new un(.075,.11,6.6,8).translate(0,3.3,0),z2=new kt(.05,.05,1).translate(0,5.6,.5),Lp=class{constructor(e,t){this.cx=e,this.cz=t,this.x=Xs+e*200+100,this.z=qs+t*200+100,this.g=new sn,this.g.position.set(this.x,0,this.z),this.lod=0,this.da=!1,this.d=0,Ce.gruppe.add(this.g),this.bm=A2(),this.hm=R2(),this.keys=new Set,this.pf=[],this.y=240,_o[t*ti+e]=this,xs(`data/g/${e}_${t}s.webp`,i=>{if(i){if(this.tot)return i.dispose();this.klein=i,this.luftT||this.setTex(i)}},{sofort:!1}),Li(`data/c/${e}_${t}.bin`).then(i=>{this.tot||(this.job=Du(this.fuelle(i),1))}).catch(i=>console.error("Kachel",e,t,i.message))}setTex(e){this.bm.map=e,this.hm.userData.o.value=e}setLod(e){if(this.lod===e)return!1;this.lod=e;let t=P2(this.cx,this.cz,80/e);return this.t?(this.t.geometry.dispose(),this.t.geometry=t):(this.t=new qe(t,this.bm),this.t.receiveShadow=!0,this.g.add(this.t)),!0}luft(e){if(e&&!this.luftT&&!this.lL)this.lL=!0,xs(`data/g/${this.cx}_${this.cz}.webp`,t=>{if(this.lL=!1,!!t){if(this.tot)return t.dispose();this.luftT=t,this.setTex(t)}},{noetig:()=>!this.tot&&this.d<le.luft+120});else if(!e&&this.luftT){let t=this.luftT;this.luftT=null,this.setTex(this.klein||$u()),t.dispose()}}nah(e){let t=this.bm.userData.u;e&&!this.detT&&!this.lD?(this.lD=!0,xs(`data/g/${this.cx}_${this.cz}d.webp`,i=>{if(this.lD=!1,!!i){if(this.tot)return i.dispose();this.detT=i,t.det.value=i,t.hatDet.value=1}},{roh:!0,noetig:()=>!this.tot&&this.d<le.nah+120})):!e&&this.detT&&(t.det.value=Ce.schwarz,t.hatDet.value=0,this.detT.dispose(),this.detT=null)}*fuelle(e){let t=new Uint32Array(e,0,16),[i,s,r,a,l,o,c,h,f,u]=t,p=64,d=(k,q)=>{let ne=new k(e.slice(p,p+q*k.BYTES_PER_ELEMENT));return p+=q*k.BYTES_PER_ELEMENT,ne},v=this.y=Zu(this.x,this.z),m=(k,q)=>new zn(new z(0,k,0),q),g=k=>(k.scale.setScalar(.01),k.position.y=240,k.receiveShadow=!0,k.matrixAutoUpdate=!1,k.updateMatrix(),this.g.add(k),k),b=d(Int16Array,i*4),E=d(Int8Array,i*4),S=d(Int16Array,i*2),y=d(Uint8Array,i*4),_=d(Uint8Array,i*4),x=d(Float32Array,s*6),w=d(Int16Array,r*4),C=d(Int8Array,r*4),R=d(Float32Array,a*4),I=d(Int16Array,l*8),D=d(Int16Array,o*6),P=d(Int16Array,c*4),N=d(Int8Array,c*4),U=d(Int16Array,h*4),G=d(Uint8Array,4e4),H=f?d(Int16Array,40401):null,J=u?d(Float32Array,441):null;yield,this.maske=G,this.dr=H,this.wl=J;for(let k=0;k<s;k++)S2(x.subarray(k*6,k*6+6),this.keys),k%900===899&&(yield);if(this.sg=x,yield,i){let k=0;for(let Ue=1;Ue<i*4;Ue+=4)b[Ue]>k&&(k=b[Ue]);let q=new lt;q.setAttribute("position",li(b,4)),q.setAttribute("normal",li(E,4,!0)),q.setAttribute("aUV",li(S,2)),q.setAttribute("aI1",li(y,4)),q.setAttribute("aI2",li(_,4));let ne=(v-246)*100;q.boundingSphere=m((ne+k)/2,Math.hypot(16500,(k-ne)/2));let ce=this.haus=g(new qe(q,this.hm));ce.castShadow=!0,yield}if(r){let k=new lt;k.setAttribute("position",li(w,4)),k.setAttribute("normal",li(C,4,!0)),k.boundingSphere=m((v-240)*100,17e3),this.mauer=g(new qe(k,jx)),this.mauer.castShadow=le.name!=="tief"}if(c){let k=new lt,q=new Float32Array(c);for(let ne=0;ne<c;ne++)q[ne]=N[ne*4+3]>60?1:0;k.setAttribute("position",li(P,4)),k.setAttribute("normal",li(N,4,!0)),k.setAttribute("aArt",li(q,1)),k.boundingSphere=m((v-236)*100,17e3),this.deckM=g(new qe(k,Qx)),this.deckM.castShadow=!0}for(let k of[0,1,2]){let q=[];for(let ne=0;ne<a;ne++)R[ne*4+3]===k&&q.push(R[ne*4],R[ne*4+1],R[ne*4+2]);if(q.length){let ne=new lt;ne.setAttribute("position",new Ze(q,3));let ce=new Float32Array(q.length);for(let $=1;$<ce.length;$+=3)ce[$]=1;ne.setAttribute("normal",li(ce,3));let Ue=new qe(ne,nv[k]);Ue.receiveShadow=k!==1,this.g.add(Ue)}}yield,h&&(this.schienen(U,h),yield),this.baeume=Ox(I,l,this);for(let k of this.baeume)this.pf.push(yo({x:this.x+k.x,z:this.z+k.z,r:oe(k.h*.016,.12,.42),fest:!0}));yield;for(let k of Hx(this.baeume,m(v+10,160)))this.g.add(k),(this.wald||=[]).push(k),yield;o&&le.busch&&(this.busch=Gx(D,o,m(v+5,160)),this.g.add(this.busch),yield),this.da=!0,Ce.neu=(Ce.neu||0)+1,$x(this.cx,this.cz,255)}schienen(e,t){let i=[],s=[],r=[],a=[],l=[],o=0,c=null,h=1,f=12;for(let d=0;d<t;d++){let v=e[d*4+3],m=e[d*4]/100,g=e[d*4+1]/100+240,b=e[d*4+2]/100;v&&(h=v,c=null);let E=d+1<t&&!e[d*4+7]?[e[d*4+4]/100,e[d*4+6]/100]:null,S=c||[m,b],y=E||[m,b],_=y[0]-S[0],x=y[1]-S[1],w=Math.hypot(_,x)||1;_/=w,x/=w;let C=h===1?.5:.74,R=h===1?.034:.04,I=h===1?.035:.2,D=i.length/3;for(let P of[-1,1])for(let[N,U,G,H]of[[-R,0,-1,.2],[-R,I,-.3,1],[R,I,.3,1],[R,0,1,.2]])i.push(m-x*(P*C+N),g+U,b+_*(P*C+N)),s.push(-x*G,H,_*G);if(c)for(let P of[0,4])for(let N=0;N<3;N++){let U=D+P+N;r.push(U-8,U-7,U,U,U-7,U+1)}if(c&&(o+=Math.hypot(m-c[0],b-c[1]),h===1&&a.push(c[0],c[2]+5.4,c[1],m,g+5.4,b),h===1&&o-f>34))for(let P of[3.1,-3.1,4.6,-4.6,6.2]){let N=m-x*P,U=b+_*P,G=Ku(this.x+N,this.z+U);if(G===2||G===3||G===12||G===10){l.push([N,U,Math.atan2(m-N,b-U),Math.abs(P)]),f=o;break}}c=[m,b,g]}let u=new lt;u.setAttribute("position",new Ze(i,3)),u.setAttribute("normal",new Ze(s,3)),u.setIndex(r),u.boundingSphere=new zn(new z(0,this.y,0),160);let p=this.gl=new qe(u,ev);if(p.receiveShadow=!0,this.g.add(p),a.length){let d=new lt;d.setAttribute("position",new Ze(a,3)),d.boundingSphere=u.boundingSphere,this.dr_=new qr(d,tv),this.g.add(this.dr_)}if(l.length){let d=new an(L2,Rp,l.length),v=new an(z2,Rp,l.length);l.forEach((m,g)=>{let b=ht(this.x+m[0],this.z+m[1]);sc.setFromAxisAngle(iv,m[2]),d.setMatrixAt(g,Cp.compose(Ip.set(m[0],b,m[1]),sc,Pp.set(1,1,1))),v.setMatrixAt(g,Cp.compose(Ip,sc,Pp.set(1,1,m[3]))),this.pf.push(yo({x:this.x+m[0],z:this.z+m[1],r:.13,fest:!0}))}),d.castShadow=!0,d.boundingSphere=v.boundingSphere=u.boundingSphere,this.ma=[d,v],this.g.add(d,v)}}sicht(e){let t=le.name!=="tief",i=(s,r)=>{s&&(s.visible=r)};if(i(this.haus,e<le.haus),i(this.mauer,e<260),i(this.busch,e<le.busch),i(this.gl,e<260),i(this.dr_,e<220),this.ma)for(let s of this.ma)s.visible=e<380;if(this.wald)for(let s of this.wald)s.castShadow=t&&e<le.schattenWeit*.7;this.haus&&(this.haus.castShadow=e<le.schattenWeit*1.3),this.busch&&(this.busch.castShadow=t&&e<40)}weg(){this.tot=!0,this.job&&(this.job.weg=!0);let e=this.cz*ti+this.cx;_o[e]===this&&(_o[e]=void 0),$x(this.cx,this.cz,0);let t=this;Du((function*(){if(Ce.gruppe.remove(t.g),t.sg){let i=t.sg.buffer,s=0;for(let r of t.keys){let a=ua.get(r);if(a){let l=a.filter(o=>o.buffer!==i);l.length?ua.set(r,l):ua.delete(r)}++s%60===0&&(yield)}}t.pf.forEach(w2),yield,t.g.traverse(i=>{i.isInstancedMesh?i.dispose():i.geometry&&!i.geometry.userData.fest&&i.geometry.dispose()}),t.luft(!1),t.nah(!1),t.setTex($u()),t.klein?.dispose(),ac.b.push(t.bm),ac.h.push(t.hm)})(),3)}},Fp,D2=new Set;async function sv(n,e){tc.r=n;let t=v=>Li(`data/${v}.json`,"json"),[i,s,r,a,l,o,c]=await Promise.all([Li("data/hoehe.bin"),t("kacheln"),t("netz"),t("laeden"),t("moebel"),t("tram"),t("m/info")]);qx=c,t("adressen").then(v=>{Ce.adr=v}),Object.assign(Ce,{netz:r,laeden:a,moebel:l,tram:o,info:qx}),Ce.adr={s:[],o:[],a:[]},Ce.grenze=l.grenze,e(.3,"Gel\xE4nde wird aufgebaut"),await new Promise(v=>setTimeout(v,10));let h=new Uint8Array(i),f=_s*rc;Ws=new Uint16Array(f);for(let v=0,m=0;v<rc;v++){let g=0;for(let b=0;b<_s;b++){let E=v*_s+b,S=h[E]|h[E+f]<<8,y=S>>1^-(S&1);b?g=g+y&65535:(m=m+y&65535,g=m),Ws[E]=g}}Ce.H=Ws,Ce.hr=Kx,Ce.leer=Rn(An(4,4,(v,m)=>{v.fillStyle="#6d7560",v.fillRect(0,0,m,m)})),Ce.schwarz=Rn(An(2,2,(v,m)=>{v.fillStyle="#000",v.fillRect(0,0,m,m)}),!1),e(.42,"Materialien werden geladen");let[u,p]=le.nah?await Promise.all([mo("data/m/boden_c.webp",15,!0),mo("data/m/boden_n.webp",15,!1)]):[];Mo.c.value=u,Mo.n.value=p,await Tx(),jx=Yx(!1),Qx=Yx(!0),ev=new at({color:10130574,roughness:.32,metalness:.85,side:Ht}),tv=new mr({color:2764080}),Rp=new at({color:6252394,roughness:.55,metalness:.5});let d=await new Promise(v=>xs("data/m/wasser.jpg",v,{sofort:!0,srgb:!1,wrap:!0}));C2(d),e(.55,"B\xE4ume wachsen"),await Nx(n,Ce.gruppe),le.gras&&Xx(Ce.gruppe),Fp=s;for(let v of s)D2.add(v[1]*ti+v[0]);await N2(),e(.65,"Die Stadt wird geladen")}var ha;function $x(n,e,t){ha&&(ha.image.data[e*ti+n]=t,ha.needsUpdate=!0)}async function N2(){let[n,e]=await Promise.all([Li("data/fern.bin"),Li("data/kulisse.bin")]),t=new Float32Array(n),i=201,s=-7200,r=-10900,a=new Float32Array(i*i*3),l=new Float32Array(i*i*2),o=[];for(let w=0;w<i;w++)for(let C=0;C<i;C++){let R=w*i+C,I=s+C*100,D=r+w*100;a[R*3]=I,a[R*3+1]=I>Xs&&I<Xs+ti*200&&D>qs&&D<qs+ca*200?Zu(I,D)-.5:t[R],a[R*3+2]=D,l[R*2]=C/200,l[R*2+1]=w/200,C<200&&w<200&&o.push(R,R+i,R+1,R+1,R+i,R+i+1)}ha=new mi(new Uint8Array(ti*ca),ti,ca,ks,Dn),ha.unpackAlignment=1,ha.needsUpdate=!0;let c={value:ha},h=w=>`ivec2 ki=ivec2(floor((${w}-vec2(${Xs}.,${qs}.))/200.)); float gel=(ki.x>=0&&ki.y>=0&&ki.x<${ti}&&ki.y<${ca})?texelFetch(fm,ki,0).r:0.;`,f=new lt;f.setAttribute("position",li(a,3)),f.setAttribute("uv",li(l,2)),f.setIndex(o),f.computeVertexNormals();let u=await new Promise(w=>xs("data/fern.webp",w,{sofort:!0})),p=new at({map:u,roughness:1,envMapIntensity:.75});p.onBeforeCompile=w=>{w.uniforms.fm=c,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWx=position.xz;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D fm; varying vec2 vWx;`).replace("#include <map_fragment>",h("vWx")+` if(gel>.5) discard;
#include <map_fragment>
diffuseColor.rgb*=.82;`)};let d=new qe(f,p);d.frustumCulled=!1,Ce.gruppe.add(d);let v=new Float32Array(e),m=v.length/8,g=le.name==="tief"?Math.min(m,9e3):m,b=new kt(1,1,1).translate(0,.5,0);b.deleteAttribute("uv");let E=new Float32Array(24).fill(1);for(let w=8;w<12;w++)E[w]=0;b.setAttribute("dach",li(E,1));let S=new at({roughness:.85});S.onBeforeCompile=w=>{w.uniforms.fm=c,w.uniforms.nacht=xt.nacht,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D fm; attribute float dach; varying float vD; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=dach; vec3 ip=instanceMatrix[3].xyz; ${h("ip.xz")} if(gel>.5) transformed*=0.; vec3 gr=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vB=vec3(abs(normal.x)>.5?position.z*gr.z:position.x*gr.x,position.y*gr.y,ip.x);`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform float nacht; varying float vD; varying vec3 vB;`).replace("#include <color_fragment>",`#include <color_fragment>
 vec2 fe=fract(vB.xy/vec2(2.8,3.)); float fw=step(.28,fe.x)*step(fe.x,.72)*step(.3,fe.y)*step(fe.y,.78); float fa=1.-smoothstep(.15,.6,fwidth(vB.x/2.8)); fw=mix(.22,fw,fa); diffuseColor.rgb=mix(mix(vec3(.17,.1,.075),vec3(.14,.14,.145),step(.5,fract(vB.z*.37))),mix(diffuseColor.rgb,vec3(.05,.06,.07),fw*.75),vD); float an=step(.55,fract(sin(dot(floor(vB.xy/vec2(2.8,3.)),vec2(12.98,78.2))+vB.z)*4375.5)); lichtK=vD*fw*mix(.4,an,fa)*nacht;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.68,.36)*lichtK*.55;").replace("void main() {",`float lichtK=0.;
void main() {`)};let y=new an(b,S,g),_=new Ae,x=0;for(let w=0;w<m&&x<g;w++){let C=v.subarray(w*8,w*8+8);if(le.name==="tief"&&C[7]<.5&&w%3)continue;sc.setFromAxisAngle(iv,C[4]),y.setMatrixAt(x,Cp.compose(Ip.set(C[0],C[5]-1,C[1]),sc,Pp.set(C[2],Math.max(3,C[6]-C[5]+1),C[3])));let R=.3+w*37%100/420;y.setColorAt(x++,_.setRGB(R,R*.95,R*.86))}y.count=x,y.frustumCulled=!1,Ce.gruppe.add(y)}var Zx=-1;function ef(n,e,t,i){xt.fokus.value.set(n,0,e);let s=[],r=i?99:1;for(let[l,o]of Fp){let c=Math.max(0,Math.abs(n-Xs-l*200-100)-100),h=Math.max(0,Math.abs(e-qs-o*200-100)-100),f=o*ti+l,u=_o[f];if(!u&&(c>le.sicht||h>le.sicht))continue;let p=Math.sqrt(c*c+h*h);if(!u){p<le.sicht&&s.push([p,l,o,f]);continue}if(p>le.sicht+240){u.weg(),Ce.kacheln.delete(f);continue}u.d=p;let d=p<130?1:p<420?2:4;d!==u.lod&&r>0&&(!u.lod||d<u.lod||p>(u.lod===1?170:480))&&(u.setLod(d),r--),u.da&&u.sicht(p),u.luft(p<le.luft||u.luftT&&p<le.luft+60),le.nah&&u.nah(p<le.nah||u.detT&&p<le.nah+40)}if(s.length){s.sort((c,h)=>c[0]-h[0]);let l=0;for(let c of Ce.kacheln.values())c.da||l++;let o=i?30:Math.max(0,5-l);for(let[c,h,f,u]of s){if(o--<=0)break;let p=new Lp(h,f);if(p.d=c,Ce.kacheln.set(u,p),p.setLod(c<130?1:c<420?2:4),!i)break}}le.nahbaum&&Vx(n,e,Ce.kacheln);let a=Math.floor((e-qs)/200)*ti+Math.floor((n-Xs)/200)+(Ce.neu||0)*1e5;le.gras&&a!==Zx&&(Zx=a,Wx(n,e,Ws,Sr))}function rv(n,e,t){for(let[i,s]of Fp)if(Math.hypot(Math.max(0,Math.abs(n-Xs-i*200-100)-100),Math.max(0,Math.abs(e-qs-s*200-100)-100))<t&&!_o[s*ti+i]?.da)return!1;return!0}function av(n,e){for(let[t,i]of Object.entries(Ce.grenze)){let s=0;for(let r=0,a=i.length-1;r<i.length;a=r++)i[r][1]>e!=i[a][1]>e&&n<(i[a][0]-i[r][0])*(e-i[r][1])/(i[a][1]-i[r][1])+i[r][0]&&(s=!s);if(s)return t}return null}var tf=new He,wr=new Ot,B3=new Sn,hv=new z,uv=new z(1,1,1),ov=new z,fv=new z(0,1,0);var Pt=(n,e,t,i=0,s=0,r=0)=>new kt(n,e,t).translate(i,s,r),es=(n,e,t=0,i=0,s=0,r=n,a=10)=>new un(r,n,e,a).translate(t,i,s),F2=(n,e)=>{let t=new Ae(e),i=n.attributes.position.count,s=new Float32Array(i*3);for(let r=0;r<i;r++)s[r*3]=t.r,s[r*3+1]=t.g,s[r*3+2]=t.b;return n.setAttribute("color",new ut(s,3)),n.index?n.toNonIndexed():n},_i=n=>ei(n.map(([e,t])=>F2(e,t))),bo={},Up=new Map,nf=100,Bp,ts,Er,Op=1e9,lv=1e9,cv=-1,cc=[],U2=n=>n==="laterne"?le.name==="tief"?110:230:n==="spiel"||n==="ampel"||n==="bus"?140:90;function dv(){let n=Ce.moebel;Bp=new at({vertexColors:!0,roughness:.6,metalness:.25});let e={laterne:_i([[es(.07,6.4,0,3.2,0,.045),"#7c8184"],[Pt(.09,.06,1.3,0,6.35,.6),"#7c8184"],[Pt(.22,.1,.62,0,6.33,1.25),"#4a4d50"]]),bank:_i([[Pt(1.7,.05,.42,0,.45,0),"#8a5f3a"],[Pt(1.7,.34,.05,0,.72,-.2),"#8a5f3a"],[Pt(.06,.45,.4,-.65,.22,0),"#444"],[Pt(.06,.45,.4,.65,.22,0),"#444"]]),abfall:_i([[es(.21,.85,0,.45,0),"#3d5146"],[es(.23,.05,0,.9,0),"#222"]]),poller:_i([[es(.08,.9,0,.45,0),"#b33"],[es(.082,.15,0,.7,0),"#eee"]]),post:_i([[Pt(.5,.75,.4,0,1.1,0),"#f5c400"],[es(.05,.8,0,.4,0),"#555"]]),brunnen:_i([[Pt(2.4,.62,1.1,0,.31,0),"#a39d92"],[Pt(2.1,.02,.82,0,.6,0),"#4c7f8c"],[es(.16,1.7,-.95,.85,0,.12),"#948e83"],[Pt(.5,.05,.05,-.65,1.25,0),"#444"]]),tisch:_i([[Pt(1.7,.06,.75,0,.74,0),"#8a5f3a"],[Pt(1.7,.05,.28,0,.45,.68),"#8a5f3a"],[Pt(1.7,.05,.28,0,.45,-.68),"#8a5f3a"],[Pt(.08,.72,1.2,.55,.36,0),"#6b4a2d"],[Pt(.08,.72,1.2,-.55,.36,0),"#6b4a2d"]]),recycling:_i([[Pt(1.4,1.6,1.2,0,.8,0),"#3b6b4c"],[Pt(1.4,1.6,1.2,1.6,.8,0),"#4b5e73"],[Pt(.5,.3,.02,0,1.2,.61),"#111"],[Pt(.5,.3,.02,1.6,1.2,.61),"#111"]]),spiel:_i([[Pt(.12,2.4,.12,-1.6,1.2,0),"#c33"],[Pt(.12,2.4,.12,1.6,1.2,0),"#c33"],[Pt(3.4,.12,.12,0,2.4,0),"#c33"],[Pt(.45,.05,.2,-.6,.5,0),"#222"],[Pt(.45,.05,.2,.6,.5,0),"#222"],[Pt(1.2,.1,1.2,4,1.4,0),"#e2b23c"],[Pt(.6,.06,2.4,4,.75,1.7).rotateX(0),"#3b7bbf"]]),laden:_i([[Pt(.5,1.7,.35,0,.85,0),"#e9ecec"],[Pt(.36,.3,.02,0,1.35,.18),"#1a6"],[Pt(.08,.5,.1,.28,.9,0),"#111"]]),ampel:_i([[es(.06,3.4,0,1.7,0),"#555"],[Pt(.28,.85,.24,0,3,.1),"#161616"],[Pt(.16,.16,.02,0,2.75,.23),"#28d06a"],[Pt(.16,.16,.02,0,3.25,.23),"#511"]]),bus:_i([[es(.04,2.7,0,1.35,0),"#888"],[Pt(.6,.5,.05,0,2.5,0),"#18824a"],[Pt(.45,.6,.04,0,1.45,0),"#f3f3f0"]]),uhr:_i([[es(.07,3.2,0,1.6,0),"#444"],[es(.4,.16,0,3.4,0).translate(0,-3.4,0).rotateX(1.57).translate(0,3.4,0),"#eee"]])};for(let[s,r]of Object.entries(e)){let a=n[s]||[];if(!a.length)continue;let l=Math.min(a.length,s==="laterne"?900:260),o=new an(r,Bp,l);o.count=0,o.castShadow=le.name!=="tief",o.receiveShadow=!0,o.frustumCulled=!1,Ce.gruppe.add(o),bo[s]={m:o,n:l,g:r},a.forEach(c=>{let h={x:c[0],z:c[1],a:c,art:s,r:s==="laterne"||s==="poller"||s==="bus"||s==="ampel"?.1:s==="brunnen"||s==="recycling"?.95:.34,fest:s==="brunnen"||s==="recycling",hoch:0};s!=="spiel"&&yo(h);let f=Math.floor(c[0]/nf)+":"+Math.floor(c[1]/nf),u=Up.get(f);u||Up.set(f,u=[]),u.push(h)})}let t=new yn(17,17).rotateX(-Math.PI/2),i=Rn(An(128,128,s=>{let r=s.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,"rgba(255,214,150,.9)"),r.addColorStop(.35,"rgba(255,196,120,.38)"),r.addColorStop(1,"rgba(255,180,90,0)"),s.fillStyle=r,s.fillRect(0,0,128,128)}));ts=new an(t,new Qn({map:i,transparent:!0,depthWrite:!1,blending:na,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),900),Er=new an(new kt(.18,.03,.5),new Qn({color:2236962}),900),ts.frustumCulled=Er.frustumCulled=!1,ts.renderOrder=2,ts.count=Er.count=0,Ce.gruppe.add(ts,Er)}var pv=n=>((n.y===void 0||!n.da)&&(n.y=ht(n.x,n.z),n.da=!!Sr(n.x,n.z)?.da),wr.setFromAxisAngle(fv,n.a[2]),tf.compose(hv.set(n.x,n.y,n.z),wr,uv.set(1,1,1))),sf=[];function kp(n,e){if(Math.abs(e.x-Op)+Math.abs(e.z-lv)>18||Ce.neu!==cv){Op=e.x,lv=e.z,cv=Ce.neu;let i={};for(let o in bo)i[o]=0;let s=0;sf.length=0;let r=3,a=Math.floor(e.x/nf),l=Math.floor(e.z/nf);for(let o=-r;o<=r;o++)for(let c=-r;c<=r;c++){let h=Up.get(a+o+":"+(l+c));if(h)for(let f of h){if(f.weg)continue;let u=Math.hypot(f.x-e.x,f.z-e.z);if(u>U2(f.art))continue;let p=bo[f.art];if(!(i[f.art]>=p.n)&&(p.m.setMatrixAt(i[f.art]++,pv(f)),f.art==="laterne")){let d=f.x+Math.sin(f.a[2])*1.25,v=f.z+Math.cos(f.a[2])*1.25;u<75&&sf.push(f),tf.setPosition(d,f.y+6.27,v),Er.setMatrixAt(s,tf),oc(d,v,ov,f.y+1),wr.setFromUnitVectors(fv,ov),ts.setMatrixAt(s++,tf.compose(hv.set(d,ht(d,v,f.y+1)+.07,v),wr,uv))}}}for(let o in bo){let c=bo[o].m;c.count=i[o],c.visible=i[o]>0,c.instanceMatrix.needsUpdate=!0}ts.count=Er.count=s,ts.instanceMatrix.needsUpdate=Er.instanceMatrix.needsUpdate=!0}for(let i=cc.length-1;i>=0;i--){let s=cc[i];s.t<1?(s.t=Math.min(1,s.t+n*1.6),wr.setFromAxisAngle(s.ax,s.t*s.t*1.5).multiply(s.q0),s.m.quaternion.copy(wr)):((s.w=(s.w||0)+n)>60||cc.length>25)&&(Ce.gruppe.remove(s.m),cc.splice(i,1))}let t=xt.nacht.value;ts.material.opacity=t*.55,ts.visible=t>.02&&ts.count>0,Er.material.color.setRGB(.15+t*4,.15+t*3.2,.15+t*2.1)}function mv(n,e,t){if(n.fest||!n.art)return;n.weg=!0,Op=1e9;let i=new qe(bo[n.art].g,Bp);pv(n),i.position.set(n.x,n.y+.04,n.z),i.quaternion.copy(wr),i.castShadow=!0,Ce.gruppe.add(i),cc.push({m:i,t:0,q0:wr.clone(),ax:new z(t,0,-e).normalize()})}var B2={lack:["#ffffff",1,.28,.35,0],glas:["#0b0e11",0,.04,.1,0],schwarz:["#101113",0,.55,.1,0],grau:["#3a3d40",0,.5,.3,0],chrom:["#c9ccd0",0,.18,1,0],schein:["#e8eef2",0,.1,.2,1],rueck:["#8d0f12",0,.15,.1,2],dunkel:["#050505",0,.9,0,0],schild:["#f4f4f2",0,.5,0,5],weiss:["#f2f4f5",0,.3,.1,0],orange:["#f26a1b",0,.35,.1,0],blauL:["#1c4fff",0,.1,.1,3],blauR:["#1c4fff",0,.1,.1,4],gelb:["#f7c600",0,.35,.1,0],gruen:["#0f8a4a",0,.3,.15,0],anzeige:["#ffb02e",0,.4,0,6],polster:["#27434f",0,.9,0,0],boden:["#5b5e60",0,.8,0,0],innen:["#d9dbd8",0,.6,0,0],stange:["#e0b400",0,.3,.5,0],klar:["#9fb4b8",0,.05,0,0]};function zi(n,e){n=n.index?n.toNonIndexed():n;let[t,i,s,r,a]=B2[e],l=n.attributes.position.count,o=new Ae(t),c=new Float32Array(l*3),h=new Float32Array(l*4);for(let f=0;f<l;f++)c.set([o.r,o.g,o.b],f*3),h.set([i,s,r,a],f*4);return n.setAttribute("color",new ut(c,3)),n.setAttribute("aMat",new ut(h,4)),n.deleteAttribute("uv"),n.attributes.normal||n.computeVertexNormals(),n}var Ee=(n,e,t,i,s,r,a,l=0,o=0)=>{let c=new kt(n,e,t);return o&&c.rotateX(o),l&&c.rotateY(l),zi(c.translate(i,s,r),a)},rf=n=>e=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=(e-n[t-1][0])/(n[t][0]-n[t-1][0]);return Ge(n[t-1][1],n[t][1],i)}return n[n.length-1][1]};function O2(n){let e=rf(n.top),t=rf(n.rw),i=rf(n.belt),s=rf(n.plan),r=n.unten,a=n.L/2,l={lack:[],glas:[],schwarz:[],grau:[],dunkel:[]},o=new Set,c=y=>o.add(+oe(y,-a,a).toFixed(3));for(let y=-a;y<a;y+=.2)c(y);for(let y of[n.top,n.rw,n.belt,n.plan])for(let _ of y)c(_[0]);for(let y of n.achsen)for(let _=-10;_<=10;_++)c(y+n.ra*Math.sin(_/10*Math.PI/2));for(let y of n.saeulen||[])c(y[0]-y[1]/2),c(y[0]+y[1]/2);c(n.fenster[0]),c(n.fenster[1]),c(a);let h=[...o].sort((y,_)=>y-_).filter((y,_,x)=>!_||y-x[_-1]>.006),f=y=>{let _=r+(n.keil?.1*Math.max(0,Math.abs(y)-a+.5):0);for(let G of n.achsen){let H=Math.abs(y-G);H<n.ra&&(_=Math.max(_,n.r+Math.sqrt(n.ra*n.ra-H*H)))}let x=s(y),w=i(y),C=Math.max(e(y),w+.012),R=Math.min(t(y),x-.02),I=Ge(r,w,.5),D=Math.max(_,Ge(r,w,.24)),P=Math.max(_,I),N=Math.max(_,Ge(r,w,.84)),U=oe((C-w)/.25,0,1);return[[x-.035,_],[x-.006,D],[x,P],[x-.008,N],[x-.035,Math.max(_,w)],[Ge(x-.1,R,U),Ge(w+(C-w)*.55,C-.055,U)],[Ge(x-.2,R-.085,U),C-.012*U],[R*.45,C+n.woelb*.75],[0,C+n.woelb]]},u=(y,_,x,w,C)=>{let R=l[y];for(let I of[_,x,w,_,w,C])R.push(...I)},p=(y,_,x,w)=>[y[_][0]*w,y[_][1],x],d=y=>(n.saeulen||[]).some(_=>Math.abs(y-_[0])<_[1]/2-.001);for(let y=0;y<h.length-1;y++){let _=f(h[y]),x=f(h[y+1]),w=(h[y]+h[y+1])/2,C=e(w)-i(w)>.13;for(let R=0;R<8;R++){let I="lack";R===0&&n.planke&&(I="grau"),R===4&&C&&(I=w>n.fenster[0]&&w<n.fenster[1]?d(w)?n.saeule||"schwarz":"glas":n.csaeule||"lack"),R>=5&&C&&(w>n.front[0]&&w<n.front[1]||w>n.heck[0]&&w<n.heck[1]?I="glas":n.dach&&R>=6&&(I=n.dach));for(let D of[1,-1]){let P=[p(_,R,h[y],D),p(x,R,h[y+1],D),p(x,R+1,h[y+1],D),p(_,R+1,h[y],D)];Math.abs(P[0][1]-P[3][1])+Math.abs(P[0][0]-P[3][0])+Math.abs(P[1][1]-P[2][1])+Math.abs(P[1][0]-P[2][0])<1e-4||(D>0?u(I,P[1],P[0],P[3],P[2]):u(I,...P))}}u("dunkel",[-_[0][0],_[0][1],h[y]],[_[0][0],_[0][1],h[y]],[x[0][0],x[0][1],h[y+1]],[-x[0][0],x[0][1],h[y+1]])}for(let y of[0,1]){let _=y?a:-a,x=f(_);for(let w=0;w<8;w++){let C=w===0?n.planke?"grau":"schwarz":"lack";!y&&w===4&&n.heckGlas&&(C="glas"),y&&w===4&&n.frontGlas&&(C="glas");let R=[[-x[w][0],x[w][1],_],[x[w][0],x[w][1],_],[x[w+1][0],x[w+1][1],_],[-x[w+1][0],x[w+1][1],_]];y?u(C,...R):u(C,R[1],R[0],R[3],R[2])}}let v=[];for(let[y,_]of Object.entries(l))if(_.length){let x=new lt;x.setAttribute("position",new Ze(_,3)),v.push([x,y])}let m=ei(v.map(y=>y[0])),g=Cx(m,.5),b=0,E=[];for(let[y,_]of v){let x=y.attributes.position.count,w=new lt;w.setAttribute("position",new ut(g.attributes.position.array.slice(b*3,(b+x)*3),3)),w.setAttribute("normal",new ut(g.attributes.normal.array.slice(b*3,(b+x)*3),3)),b+=x,E.push(zi(w,_))}for(let y of n.achsen)for(let _ of[1,-1]){let x=new Sl(n.ra-.01,n.ra+(n.planke?.075:.025),22,1,0,Math.PI);x.rotateY(_>0?Math.PI/2:-Math.PI/2),x.translate(_*(s(y)+.004),n.r,y);let w=s(y);E.push(zi(x,n.planke||"lack"));let C=new un(n.ra,n.ra,.34,16,1,!0,0,Math.PI).rotateZ(Math.PI/2);E.push(zi(new un(n.ra*.98,n.ra*.98,.05,16).rotateZ(Math.PI/2).translate(_*(w-.36),n.r,y),"dunkel")),C.dispose()}let S=(y,_=1,x=4)=>{let w=f(y),C=[];for(let I of[1,-1])for(let D=_;D<x;D++){let P=w[D],N=w[D+1],U=.004,G=.005,H=[[(P[0]+U)*I,P[1],y-G],[(P[0]+U)*I,P[1],y+G],[(N[0]+U)*I,N[1],y+G],[(N[0]+U)*I,N[1],y-G]];for(let J of I>0?[0,2,1,0,3,2]:[0,1,2,0,2,3])C.push(...H[J])}let R=new lt;R.setAttribute("position",new Ze(C,3)),R.computeVertexNormals(),E.push(zi(R,"dunkel"))};(n.fugen||[]).forEach(y=>S(y));for(let y of n.griffe||[])for(let _ of[1,-1])E.push(Ee(.014,.028,.2,_*(s(y)+.001),Ge(r,i(y),.83),y,n.griff||"lack"));for(let y of[1,-1]){let _=n.spiegel;E.push(Ee(.2,.13,.11,y*(s(_)+.08),i(_)+.1,_,"lack")),E.push(Ee(.17,.1,.01,y*(s(_)+.08),i(_)+.1,_-.06,"chrom"))}for(let y of[1,-1])E.push(Ee(.5,.11,.012,0,y>0?n.schildV:n.schildH,y*(a+.008),"schild"));return{aus:E,pl:s,belt:i,top:e,ring:f}}var k2={ev9:{L:5.01,r:.39,ra:.445,achsen:[-1.52,1.58],unten:.27,woelb:.025,planke:"schwarz",keil:1,plan:[[-2.505,.8],[-2.46,.9],[-2.3,.965],[-1.9,.985],[1.9,.985],[2.3,.965],[2.44,.9],[2.505,.79]],belt:[[-2.505,1.02],[-1.9,1.13],[-.4,1.1],[.9,1.09],[1.35,1.1],[2.3,1.03],[2.44,.97],[2.505,.9]],top:[[-2.505,1.2],[-2.47,1.36],[-2.36,1.68],[-2.2,1.715],[-1.2,1.76],[-.1,1.76],[.32,1.715],[1.24,1.205],[1.9,1.18],[2.3,1.12],[2.43,1.05],[2.505,.94]],rw:[[-2.505,.74],[-2.3,.75],[-1,.77],[.2,.755],[.34,.74],[1.24,.85],[2.3,.84],[2.505,.74]],fenster:[-2.3,.98],saeulen:[[-1.74,.1],[-.55,.13],[.5,.07]],front:[.32,1.24],heck:[-2.48,-2.35],dach:null,fugen:[-1.02,-.5,.62],griffe:[-.78,.28],spiegel:.86,schildV:.5,schildH:.72},hatch:{L:4.05,r:.315,ra:.36,achsen:[-1.22,1.32],unten:.21,woelb:.03,keil:1,plan:[[-2.025,.68],[-1.9,.82],[-1.4,.87],[1.3,.87],[1.8,.8],[2.025,.6]],belt:[[-2.025,.82],[-1.4,.95],[.6,.9],[1,.86],[1.8,.74],[2.025,.62]],top:[[-2.025,.92],[-1.86,1.12],[-1.55,1.38],[-.8,1.45],[.05,1.44],[.95,.97],[1.5,.87],[1.9,.75],[2.025,.64]],rw:[[-2.025,.55],[-1.5,.6],[0,.6],[.95,.72],[2.025,.55]],fenster:[-1.45,.72],saeulen:[[-.95,.12],[-.12,.09]],saeule:"schwarz",front:[.05,.95],heck:[-1.98,-1.55],fugen:[-.95,-.1,.78],griffe:[-.75,.12],spiegel:.62,schildV:.42,schildH:.62},kombi:{L:4.72,r:.33,ra:.375,achsen:[-1.4,1.42],unten:.2,woelb:.03,keil:1,plan:[[-2.36,.7],[-2.2,.86],[-1.6,.91],[1.5,.91],[2.1,.83],[2.36,.6]],belt:[[-2.36,.86],[-1.6,.96],[.7,.9],[1.2,.86],[2.1,.73],[2.36,.6]],top:[[-2.36,.95],[-2.22,1.15],[-1.95,1.4],[-.8,1.475],[.15,1.45],[1.15,.97],[1.8,.87],[2.2,.74],[2.36,.62]],rw:[[-2.36,.58],[-1.8,.62],[0,.63],[1.15,.76],[2.36,.55]],fenster:[-2,.9],saeulen:[[-1.35,.1],[-.25,.09]],front:[.15,1.15],heck:[-2.32,-1.95],fugen:[-1.2,-.22,.88],griffe:[-.95,0],spiegel:.76,schildV:.42,schildH:.75},suv:{L:4.5,r:.36,ra:.41,achsen:[-1.32,1.36],unten:.26,woelb:.03,planke:"schwarz",keil:1,plan:[[-2.25,.72],[-2.1,.88],[-1.5,.925],[1.5,.925],[2.05,.86],[2.25,.66]],belt:[[-2.25,.95],[-1.5,1.06],[.6,1],[1.1,.97],[2,.87],[2.25,.72]],top:[[-2.25,1.05],[-2.12,1.28],[-1.85,1.6],[-.8,1.67],[.1,1.65],[1,1.1],[1.7,1.01],[2.12,.9],[2.25,.75]],rw:[[-2.25,.6],[-1.7,.64],[0,.65],[1,.78],[2.25,.58]],fenster:[-1.85,.8],saeulen:[[-1.2,.12],[-.2,.09]],front:[.1,1],heck:[-2.21,-1.85],fugen:[-1.08,-.16,.82],griffe:[-.85,.06],spiegel:.68,schildV:.5,schildH:.8},van:{L:5.3,r:.345,ra:.39,achsen:[-1.6,1.72],unten:.24,woelb:.03,plan:[[-2.65,.92],[-2.58,.95],[2.1,.95],[2.5,.86],[2.65,.66]],belt:[[-2.65,1.12],[1.4,1.08],[2.2,.95],[2.65,.72]],top:[[-2.65,1.93],[-2.55,1.97],[.9,1.97],[1.25,1.88],[2.05,1.12],[2.45,.98],[2.65,.75]],rw:[[-2.65,.83],[1.2,.82],[2.05,.82],[2.65,.6]],fenster:[.72,1.72],saeulen:[],front:[1.25,2.05],heck:[9,9],heckGlas:1,fugen:[-1,.55,1.62],griffe:[.75,-.8],spiegel:1.5,schildV:.45,schildH:.6}};function H2(n,e,t){let i=e.aus,s=t.L/2;if(n==="ev9"){for(let l of[1,-1]){i.push(Ee(.075,.34,.06,l*.8,.78,2.462,"schwarz",l*.45));for(let o=0;o<4;o++)i.push(Ee(.05,.055,.02,l*.803,.67+o*.075,2.494,"schein",l*.45));i.push(Ee(.018,.42,.02,l*.725,.8,2.503,"schein",l*.25)),i.push(Ee(.22,.016,.02,l*.61,.9,2.51,"schein",l*.06));for(let o=0;o<5;o++)i.push(Ee(.02,.02,.008,l*(.12+o*.1),.835+o%2*.03,2.512,"schein"));i.push(Ee(.045,.62,.05,l*.865,1.02,-2.472,"rueck",-l*.4)),i.push(Ee(.16,.03,.03,l*.77,.78,-2.5,"rueck",-l*.12)),i.push(Ee(.03,.03,2.1,l*.7,1.77,-.95,"schwarz"));for(let o of[.08,-.95,-1.95])i.push(Ee(.028,.05,.12,l*.7,1.745,o,"schwarz"));i.push(Ee(.012,.02,3.3,l*.986,.64,-.1,"lack")),i.push(Ee(.012,.03,3.1,l*.952,1.115,-.75,"chrom"))}i.push(Ee(1.3,.2,.03,0,.42,2.5,"schwarz")),i.push(Ee(1.05,.035,.02,0,.335,2.518,"chrom")),i.push(Ee(1.4,.16,.03,0,.42,-2.5,"schwarz")),i.push(Ee(1.36,.035,.2,0,1.715,-2.38,"schwarz")),i.push(Ee(.7,.018,.02,0,1.7,-2.485,"rueck"));for(let l of[1,-1])i.push(Ee(.05,.07,2.05,l*.975,.335,.03,"schwarz"));return}let r=e.belt(s-.25)-.06;for(let a of[1,-1]){let l=e.pl(s-.12);i.push(Ee(.3,.12,.2,a*(l-.17),r,s-.13,"schein",a*.5)),i.push(Ee(.22,.16,.16,a*(e.pl(-s+.1)-.1),e.belt(-s)-.04,-s+.075,"rueck",-a*.3))}i.push(Ee(.9,.14,.03,0,r-.16,s-0,"schwarz")),i.push(Ee(1.1,.1,.03,0,.3,s-.01,"schwarz")),i.push(Ee(.13,.1,.02,0,r+0,s+.003,"chrom")),i.push(Ee(1.1,.14,.03,0,.33,-s+.005,"schwarz")),n==="van"&&i.push(Ee(.02,1.3,.02,0,1.2,-s-.005,"dunkel"))}var $s={};function gv(n,e){let t=[];for(let[r,a]of[[-.5,.72],[-.5,.93],[-.38,1],[.38,1],[.5,.93],[.5,.72]])t.push(new ie(a*n,r*.245));let s=[zi(new bl(t,28).rotateZ(Math.PI/2),"schwarz")];s[0].attributes.aMat.array.forEach((r,a,l)=>{a%4===1&&(l[a]=.95)}),s.push(zi(new un(n*.72,n*.72,.02,24).rotateZ(Math.PI/2).translate(-.02,0,0),"dunkel"));for(let r of[1,-1]){s.push(zi(new wl(n*.7,.012,6,28).rotateY(Math.PI/2).translate(r*.115,0,0),"chrom"));let a=e?4:5;for(let l=0;l<a;l++)if(e){let o=new to;o.moveTo(-.05*n,.1*n),o.lineTo(-.34*n,.68*n),o.lineTo(.34*n,.68*n),o.lineTo(.05*n,.1*n);let c=new Ml(o,{depth:.02,bevelEnabled:!1}).rotateY(Math.PI/2*r).rotateX(l*Math.PI*2/a);s.push(zi(c.translate(r*.095,0,0),l%2?"grau":"chrom"))}else for(let o of[-.16,.16])s.push(zi(new kt(.02,n*.66,n*.11).translate(0,n*.36,0).rotateX(l*Math.PI*2/a+o).translate(r*.1,0,0),"chrom"));s.push(zi(new un(n*.16,n*.16,.03,12).rotateZ(Math.PI/2).translate(r*.1,0,0),"grau"))}return ei(s)}function G2(){let n=[];n.push(Ee(2.5,.5,12,0,.62,0,"gruen"),Ee(2.5,1.25,12-.02,0,1.55,0,"glas"),Ee(2.52,.55,12,0,2.42,0,"gruen"),Ee(2.3,.25,11,0,2.8,0,"weiss"),Ee(2.4,.3,12-.3,0,.4,0,"dunkel"));for(let t of[1,-1]){for(let i=0;i<8;i++)n.push(Ee(.02,1.25,.1,t*1.25,1.55,-5.3+i*1.5,"schwarz"));n.push(Ee(.3,.16,.04,t*.95,.75,6.01,"schein"),Ee(.16,.4,.04,t*1.05,1,-6.01,"rueck"),Ee(.2,.4,.12,t*1.42,2,5.9,"schwarz"));for(let i of[-3.2,3.6])n.push(zi(new un(.56,.56,.02,20).rotateZ(1.5708).translate(t*1.252,.56,i),"dunkel"))}for(let t of[4.7,.2,-4.6])n.push(Ee(.02,2,1.2,-1.262,1.4,t,"glas"),Ee(.02,2,.04,-1.27,1.4,t,"schwarz"));return n.push(Ee(1.7,.32,.03,0,2.45,6.01,"anzeige"),Ee(.5,.11,.02,0,.5,6.02,"schild")),ei(n)}var af=()=>{let n=new(le.name==="tief"?at:El)({vertexColors:!0,roughness:.4,metalness:.2,envMapIntensity:1.15});return n.isMeshPhysicalMaterial&&(n.clearcoat=1,n.clearcoatRoughness=.04),n.onBeforeCompile=e=>{e.uniforms.uz=xt.zeit,e.uniforms.nacht=xt.nacht,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; attribute vec4 aLicht; varying vec4 vM; varying vec4 vLi; varying vec3 vLo;`).replace("#include <color_vertex>",`#include <color_vertex>
      vM=aMat; vLi=aLicht; vLo=position; vColor.rgb=color.rgb;
      #ifdef USE_INSTANCING_COLOR
      vColor.rgb=mix(vColor.rgb,instanceColor.xyz,aMat.x);
      #endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vM; varying vec4 vLi; varying vec3 vLo; uniform float uz,nacht;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=1.-.86*vLi.w;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vM.y,.95,vLi.w);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.z*(1.-vLi.w);").replace("#include <emissivemap_fragment>","float le=floor(vM.w+.5); if(le==1.) totalEmissiveRadiance+=vec3(1.,.97,.9)*vLi.x*3.2; else if(le==2.) totalEmissiveRadiance+=vec3(1.,.03,.02)*(vLi.x*.7+vLi.y*2.6); else if(le==3.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(.5,fract(uz*2.6)); else if(le==4.) totalEmissiveRadiance+=vec3(.05,.2,1.)*vLi.z*9.*step(fract(uz*2.6),.5); else if(le==6.) totalEmissiveRadiance+=vec3(1.,.55,.1)*1.4*step(.45,fract(vLo.x*9.))*step(.3,fract(vLo.y*14.)); else if(le==5.){ if(abs(vLo.x)>.18) {} diffuseColor.rgb*=.75+.25*step(.25,fract(vLo.x*14.)); }"),n.isMeshPhysicalMaterial&&(e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
 material.clearcoat*=vM.x*(1.-vLi.w);`))},n.customProgramCacheKey=()=>"auto"+n.type,n},hc=(n,e)=>{let t=new gi(new Float32Array(e*4),4);return t.setUsage(Jl),n.setAttribute("aLicht",t),t};function xv(){for(let[t,i]of Object.entries(k2)){let s=O2(i);H2(t,s,i),$s[t]={t,L:i.L,B:Math.max(...i.plan.map(r=>r[1]))*2,H:Math.max(...i.top.map(r=>r[1])),r:i.r,achsen:i.achsen,spur:Math.max(...i.plan.map(r=>r[1]))-.135,geo:ei(s.aus),rad:t==="ev9"?"ev":"std",kraft:{ev9:9.5,hatch:5,kombi:6.2,suv:5.8,van:4.2}[t],vmax:{ev9:56,hatch:46,kombi:55,suv:50,van:42}[t]}}let n=$s.kombi,e=[n.geo.clone()];e[0].attributes.aMat.array.forEach((t,i,s)=>{});for(let t of[1,-1])e.push(Ee(.012,.17,3.1,t*.918,.72,0,"orange"),Ee(.42,.09,.2,t*.3,1.545,-.35,t>0?"blauL":"blauR"));e.push(Ee(1.1,.04,.26,0,1.49,-.35,"schwarz")),$s.polizei={...n,t:"polizei",geo:ei(e),kraft:8.5,vmax:58},$s.taxi={...n,t:"taxi",geo:ei([n.geo.clone(),Ee(.5,.14,.18,0,1.55,-.3,"gelb")])},$s.bus={t:"bus",L:12,B:2.5,H:2.95,r:.5,achsen:[-3.2,3.6],spur:1.08,geo:G2(),rad:"std",kraft:2.6,vmax:24}}var vv=()=>({std:gv(.33),ev:gv(.39,1)});function _v(n){return Rn(An(512,112,(e,t,i)=>{e.fillStyle="#fff",e.fillRect(0,0,t,i),e.strokeStyle="#111",e.lineWidth=6,e.strokeRect(3,3,t-6,i-6),e.fillStyle="#111",e.font="bold 84px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+5),e.fillStyle="#d8232a",e.fillRect(20,30,46,52),e.fillStyle="#fff",e.fillRect(38,36,10,40),e.fillRect(23,51,40,10)}))}var Et,ns;var pn;var So,Zs,of,uc,Hp=0,Gp=0,Vp=0,lf,Le={start(){if(Et){Et.resume();return}Et=new(window.AudioContext||window.webkitAudioContext),ns=Et.createDynamicsCompressor();let n=this.master=Et.createGain();n.gain.value=+(localStorage.getItem("aw_ton")??.8),ns.connect(n).connect(Et.destination),lf=Et.createBuffer(1,Et.sampleRate*2,Et.sampleRate);let e=lf.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let t=(l,o)=>{let c=Et.createOscillator();return c.type=l,c.frequency.value=o,c.start(),c},i=()=>{let l=Et.createGain();return l.gain.value=0,l},s=(l,o,c=1)=>{let h=Et.createBufferSource();h.buffer=lf,h.loop=!0,h.start();let f=Et.createBiquadFilter();return f.type=l,f.frequency.value=o,f.Q.value=c,h.connect(f),f};pn={a:t("sine",110),b:t("triangle",220),c:t("sine",440),g:i(),r:s("lowpass",300),rg:i(),q:s("bandpass",900,3),qg:i()};let r=Et.createGain();r.gain.value=.3,pn.a.connect(pn.g),pn.b.connect(r).connect(pn.g),pn.c.connect(r),pn.g.connect(ns),pn.r.connect(pn.rg).connect(ns),pn.q.connect(pn.qg).connect(ns),So={o:t("triangle",435),g:i()},So.o.connect(So.g).connect(ns),Zs={n:s("lowpass",420),o:t("sawtooth",70),g:i()},Zs.n.connect(Zs.g);let a=Et.createGain();a.gain.value=.12,Zs.o.connect(a).connect(Zs.g),Zs.g.connect(ns),of={n:s("highpass",2500,.4),g:i()},of.n.connect(of.g).connect(ns),uc={n:s("lowpass",500,.3),g:i()},uc.n.connect(uc.g).connect(ns),uc.g.gain.value=.018},hoerer(n,e,t){Hp=n,Gp=e,Vp=t},ort(n,e,t=90){if(n===void 0)return[1,0];let i=n-Hp,s=e-Gp,r=Math.hypot(i,s);return[oe(1-r/t,0,1)**1.7,oe(-(i*Math.cos(Vp)-s*Math.sin(Vp))/Math.max(r,6),-1,1)]},geraeusch(n,e,t,i,s,r,a="lowpass",l){if(!Et)return;let[o,c]=this.ort(s,r,l);if(o*i<.004)return;let h=Et.createBufferSource();h.buffer=lf;let f=Et.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(e,Et.currentTime),f.frequency.exponentialRampToValueAtTime(t,Et.currentTime+n);let u=Et.createGain();u.gain.setValueAtTime(i*o,Et.currentTime),u.gain.exponentialRampToValueAtTime(8e-4,Et.currentTime+n);let p=Et.createStereoPanner();p.pan.value=c,h.connect(f).connect(u).connect(p).connect(ns),h.start(0,Math.random()),h.stop(Et.currentTime+n)},piep(n,e,t,i="sine",s,r,a,l){if(!Et)return;let[o,c]=this.ort(s,r,l);if(o*t<.003)return;let h=Et.createOscillator();h.type=i,h.frequency.setValueAtTime(n,Et.currentTime),a&&h.frequency.exponentialRampToValueAtTime(a,Et.currentTime+e);let f=Et.createGain();f.gain.setValueAtTime(0,Et.currentTime),f.gain.linearRampToValueAtTime(t*o,Et.currentTime+.012),f.gain.exponentialRampToValueAtTime(6e-4,Et.currentTime+e);let u=Et.createStereoPanner();u.pan.value=c,h.connect(f).connect(u).connect(ns),h.start(),h.stop(Et.currentTime+e+.02)},schuss(n,e){this.geraeusch(.28,5200,240,.85,n,e,"lowpass",260),this.piep(170,.12,.5,"square",n,e,45,200)},leer(){this.piep(1800,.03,.12,"square")},laden(){this.geraeusch(.05,3e3,1500,.25,void 0,0,"bandpass"),setTimeout(()=>this.geraeusch(.06,2400,1300,.3,void 0,0,"bandpass"),320)},explosion(n,e){this.geraeusch(1.8,900,40,1.3,n,e,"lowpass",500),this.piep(70,.9,.9,"sine",n,e,24,400)},knall(n,e,t){this.geraeusch(.28+n*.2,2200,160,.5*n+.1,e,t),this.geraeusch(.12,5200,2600,.18*n,e,t,"bandpass")},aufprall(n,e){this.geraeusch(.2,420,90,.8,n,e)},schlag(n,e){this.geraeusch(.09,900,180,.55,n,e)},schrittT(n){let e=n===3||n===4||n===5;this.geraeusch(.07,e?900:1900,e?300:500,e?.05:.07)},schrei(n,e,t){let i=t?620:330;this.piep(i*(1+Math.random()*.3),.45,.14,"sawtooth",n,e,i*.7)},hupe(n,e){this.piep(410,.45,.12,"square",n,e),this.piep(512,.45,.1,"square",n,e)},tramGlocke(n,e){for(let t=0;t<3;t++)setTimeout(()=>{this.piep(1250,.5,.16,"sine",n,e,1240,130),this.piep(2510,.35,.07,"sine",n,e,2500,130)},t*190)},tuer(n,e){this.piep(980,.16,.08,"sine",n,e),setTimeout(()=>this.piep(780,.2,.08,"sine",n,e),190),this.geraeusch(.6,1600,500,.08,n,e)},klick(){this.piep(660,.06,.06)},geld(){this.piep(1200,.09,.09),setTimeout(()=>this.piep(1680,.16,.09),80)},gut(){[523,659,784,1046].forEach((n,e)=>setTimeout(()=>this.piep(n,.3,.1,"triangle"),e*110))},schlecht(){[330,262,196].forEach((n,e)=>setTimeout(()=>this.piep(n,.55,.13,"triangle"),e*230))},vogel(){let n=2600+Math.random()*1800,e=(Math.random()-.5)*60;for(let t=0;t<2+Math.random()*4;t++)setTimeout(()=>this.piep(n,.09,.022,"sine",Hp+e,Gp+20,n*(1.15+Math.random()*.2)),t*120)},takt(n,e,t,i,s,r){if(!Et)return;let a=Et.currentTime,l=(c,h)=>c.setTargetAtTime(h,a,.06),o=Math.abs(e);if(n?(l(pn.a.frequency,90+o*11),l(pn.b.frequency,181+o*23),l(pn.c.frequency,420+o*37),l(pn.g.gain,.018+oe(o/40,0,1)*.03+Math.max(0,t)*.04),l(pn.rg.gain,oe(o/45,0,1)*.22),l(pn.r.frequency,200+o*22),l(pn.qg.gain,oe(((n.schlupf||0)-3)/7,0,1)*(n.boden?.22:0))):(l(pn.g.gain,0),l(pn.rg.gain,0),l(pn.qg.gain,0)),s){let[c]=this.ort(s.x,s.z,230);So.o.frequency.setValueAtTime(a%1.5<.75?435:580,a),l(So.g.gain,c*.1)}else l(So.g.gain,0);if(i){let[c]=this.ort(i.x,i.z,75);l(Zs.g.gain,c*oe(i.v/12,0,1)*.32*(i.in?.6:1)),l(Zs.o.frequency,50+i.v*9)}else l(Zs.g.gain,0);l(of.g.gain,K.innen?.01:K.regen*.07),l(uc.g.gain,K.innen?0:.016),!K.innen&&r<.4&&K.regen<.2&&Math.random()<.004&&this.vogel()},sprich(n){try{let e=new SpeechSynthesisUtterance(n);e.lang="de-CH",e.rate=.95,e.volume=.8*(this.master?.gain.value??1);let t=speechSynthesis.getVoices().find(i=>/de[-_]CH/.test(i.lang))||speechSynthesis.getVoices().find(i=>/^de/.test(i.lang));t&&(e.voice=t),speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}},lautstaerke(n){localStorage.setItem("aw_ton",n),this.master&&(this.master.gain.value=n)}};var _t=[],fc={},hf={},Yp=["#e9ebec","#16181a","#74797d","#a9aeb1","#23344f","#7c1a1f","#2f4636","#b9b4a6","#41474d","#d5d8da","#1f4e79","#c4c8cb"],Av="#0a3d8f",yv=new He,dc=new Ot,cf=new Ot,Tr=new z,$p=new z(1,1,1),ss=new z,Mv=new z(0,1,0),K3=new Ae,J3=new z(1,0,0),bv=new He,uf=[],Ks=[],Wp=[],ys=[],da={crash:()=>{},ueberfahren:()=>{},explosion:()=>{}};function Rv(n){xv();let e=af(),t=le.name==="tief"?40:90;for(let[s,r]of Object.entries($s)){let a=s==="bus"||s==="taxi"?10:s==="ev9"?24:s==="polizei"?16:t,l=new an(r.geo,e,a);l.licht=hc(r.geo,a),l.instanceColor=new gi(new Float32Array(a*3),3),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),fc[s]=l}let i=vv();for(let[s,r]of Object.entries(i)){let a=s==="ev"?96:t*9,l=new an(r,e,a);l.licht=hc(r,a),l.castShadow=le.name!=="tief",l.frustumCulled=!1,l.count=0,l.max=a,n.add(l),hf[s]=l}uf=Ce.moebel.autos.map((s,r)=>({x:s[0],z:s[1],h:s[2],t:["hatch","kombi","suv","hatch","suv","kombi","van"][(r*7919>>3)%7],c:Yp[(r*104729>>4)%Yp.length],i:r})),q2()}function Js(n,e,t,i,s={}){let r=$s[n],a={T:r,x:e,z:t,h:i,y:ht(e,t,s.br?1e6:void 0),vx:0,vz:0,vy:0,w:0,lenk:0,roll:0,pitch:0,nn:new z(0,1,0),rad:0,leben:100,art:"park",farbe:new Ae(s.c||Zn(Yp)),licht:0,brems:0,sirene:0,t0:0,warten:0,boden:!0,...s};return _t.push(a),a}var js=n=>n.vx*Math.sin(n.h)+n.vz*Math.cos(n.h);function bs(n,e,t,i,s){let r=n.T,a=Math.sin(n.h),l=Math.cos(n.h),o=n.vx*a+n.vz*l,c=n.vx*l-n.vz*a,h=Ys(n.x,n.z,n.y),f=h===fa.garten||h===fa.feld||h===fa.wald,u=h===fa.wasser;n.leben<=0&&(e=0);let d=(f?5:9.5)*(1-K.regen*.3),v=r.vmax*(f?.5:1)*(u?.15:1);if(n.boden){let E=0;e>0?E=o<-.5?15*e:r.kraft*e*(1-Math.pow(oe(o/v,0,1),1.6))*(f?.75:1):e<0&&(E=o>.6?16*e:4.5*e*(1-oe(-o/11,0,1))),n.brems=e<0&&o>.6||e>0&&o<-.6||i?1:0,oc(n.x,n.z,ss,n.y+.5),E+=9.81*(ss.x*a+ss.z*l)*.75,o+=E*s,o-=o*(.012+(f?.35:0)+(u?2:0))*s+Math.sign(o)*Math.min(Math.abs(o),(e?.1:.9)*s),i&&(o-=Math.sign(o)*Math.min(Math.abs(o),7*s));let S=Ge(.62,.13,oe(Math.abs(o)/34,0,1));n.lenk=wt(n.lenk,t*S,9,s);let y=r.achsen[1]-r.achsen[0],_=o*Math.tan(n.lenk)/y,x=d*1.15/Math.max(3,Math.abs(o));_=oe(_,-x,x),i&&Math.abs(o)>6&&(_*=1.65),n.w=wt(n.w,_,i?4:12,s),c-=c*Math.min(1,(i?1.6:d)*s),n.schlupf=Math.abs(c)+(i&&Math.abs(o)>4?4:0)}else n.schlupf=0;let m=n.h;n.h=Gt(n.h-n.w*s);let g=Math.sin(m),b=Math.cos(m);n.vx=g*o+b*c,n.vz=b*o-g*c,n.x+=n.vx*s,n.z+=n.vz*s,n.rad+=o*s/r.r,n.quer=wt(n.quer||0,oe(-n.w*o*.006,-.07,.07),6,s),n.nick=wt(n.nick||0,oe(-(o-(n.vf0||0))/Math.max(s,.001)*.0032,-.05,.05),5,s),n.vf0=o,n.radL=-n.lenk,Jp(n,s),V2(n)}function Jp(n,e){let t=Math.sin(n.h),i=Math.cos(n.h),[s,r]=n.T.achsen,a=n.T.spur,l=n.y+.5,o=ht(n.x+t*r,n.z+i*r,l),c=ht(n.x+t*s,n.z+i*s,l),h=ht(n.x+i*a,n.z-t*a,l),f=ht(n.x-i*a,n.z+t*a,l),u=Math.max((o+c)/2,(h+f)/2);n.vy-=13*e;let p=n.y+n.vy*e;if(p<=u+.02||n.y-u<.25&&n.vy<1.5?(n.vy<-7&&(Ms(n,-n.vy*1.5),Le.knall(.3)),n.vy=Math.max(-.5,(u-n.y)/Math.max(e,.008))*.5,n.vy=oe(n.vy,-3,9),n.y=u-n.y>.35||n.y-u>.3?u:wt(n.y,u,24,e),n.boden=!0):(n.y=p,n.boden=n.y-u<.12),n.boden){Tr.set(t*(r-s),o-c,i*(r-s)).normalize(),ss.set(i*2*a,h-f,-t*2*a).normalize();let d=Tr.y*ss.z-Tr.z*ss.y,v=Tr.z*ss.x-Tr.x*ss.z,m=Tr.x*ss.y-Tr.y*ss.x;n.nn.lerp(ss.set(d,v,m).normalize(),1-Math.exp(-14*e)).normalize()}}var is={x:0,z:0},Zp=n=>[-n.L*.33,0,n.L*.33];function V2(n){let e=n.T.B/2+.02;for(let t of Zp(n.T)){let i=Math.sin(n.h),s=Math.cos(n.h);is.x=n.x+i*t,is.z=n.z+s*t;let r=is.x,a=is.z;ju(is,e,n.y,1.4,(l,o)=>{let c=n.vx*l+n.vz*o;c<0&&(n.vx-=l*c*1.18,n.vz-=o*c*1.18,n.vx*=.985,n.vz*=.985,n.w+=(l*s-o*i)*t*c*.02,c<-3&&(Ms(n,-c*1.1),da.crash(n,-c),Le.knall(oe(-c/14,.15,1),n.x,n.z)))}),n.x+=is.x-r,n.z+=is.z-a,Ju(is.x,is.z,l=>{let o=is.x-l.x,c=is.z-l.z,h=Math.hypot(o,c),f=e+l.r;if(h>=f)return;let u=Math.hypot(n.vx,n.vz);if(!l.fest&&u>5){mv(l,n.vx/u,n.vz/u),n.vx*=.86,n.vz*=.86,Ms(n,3),Le.knall(.35,n.x,n.z);return}let p=o/(h||1),d=c/(h||1),v=n.vx*p+n.vz*d;n.x+=p*(f-h),n.z+=d*(f-h),v<0&&(n.vx-=p*v*1.25,n.vz-=d*v*1.25,n.w+=(p*s-d*i)*t*v*.03,v<-3&&(Ms(n,-v*1.2),da.crash(n,-v),Le.knall(oe(-v/14,.15,1),n.x,n.z)))})}}function W2(n){let e=_t.length;for(let t=0;t<e;t++){let i=_t[t];if(!i.fern)for(let s=t+1;s<e;s++){let r=_t[s],a=(i.T.L+r.T.L)/2+.4;if(Math.abs(i.x-r.x)>a||Math.abs(i.z-r.z)>a||Math.abs(i.y-r.y)>2.5)continue;let l=Math.sin(i.h),o=Math.cos(i.h),c=Math.sin(r.h),h=Math.cos(r.h),f=(i.T.B+r.T.B)/2,u=0,p;for(let w of Zp(i.T))for(let C of Zp(r.T)){let R=i.x+l*w-r.x-c*C,I=i.z+o*w-r.z-h*C,D=Math.hypot(R,I);f-D>u&&(u=f-D,p=[R/(D||1),I/(D||1),w,C])}if(!p)continue;let[d,v,m,g]=p,b=i.T.t==="bus"?6:1,E=r.T.t==="bus"?6:1,S=E/(b+E),y=b/(b+E),_=i.art==="park"&&!i.lose,x=(i.vx-r.vx)*d+(i.vz-r.vz)*v;if(i.x+=d*u*S,i.z+=v*u*S,r.x-=d*u*y,r.z-=v*u*y,x<0){let w=-x*1.25;if(i.vx+=d*w*S,i.vz+=v*w*S,r.vx-=d*w*y,r.vz-=v*w*y,i.w-=(d*o-v*l)*m*w*.035*S,r.w+=(d*h-v*c)*g*w*.035*y,x<-1.2)for(let C of[i,r])C.art!=="spieler"&&(C.lose=2.2);if(x<-3&&(Ms(i,-x*.8),Ms(r,-x*.8),Le.knall(oe(-x/14,.2,1),i.x,i.z),i.art==="spieler"||r.art==="spieler")){da.crash(i.art==="spieler"?i:r,-x,i.art==="spieler"?r:i);let C=i.art==="spieler"?r:i;C.art==="ki"&&(C.wut=3)}}}}}function Ms(n,e){n.leben<=0||(n.art==="spieler"&&(e*=.55),n.leben-=e,n.leben<=0&&(n.leben=0,n.brennt=5))}function X2(n){n.brennt=0,n.wrack=!0,n.leben=0,n.vy=6,n.y+=.3,n.boden=!1,n.w=(Math.random()-.5)*3,n.licht=0,n.sirene=0,Le.explosion(n.x,n.z),da.explosion(n)}function q2(){let n=Ce.netz;Ks=n.n,Wp=n.e.map((e,t)=>{let i=[n.n[e[0]]];for(let r=0;r<e[9].length;r+=2)i.push([e[9][r],e[9][r+1]]);i.push(n.n[e[1]]);let s=0;for(let r=1;r<i.length;r++)s+=Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1]);return{i:t,a:e[0],b:e[1],c:e[2],ow:e[3],sp:e[4],nm:e[5],w:e[6],sh:e[7],auto:e[8]&1&&e[2]<=5,tun:e[8]&2,br:(e[8]&4)>0,p:i,L:s}}),ys=Ks.map(()=>[]);for(let e of Wp)ys[e.a].push([e,1]),ys[e.b].push([e,-1]);pc.clear();for(let e of Wp)for(let t=1;t<e.p.length;t++){let[i,s]=e.p[t-1],[r,a]=e.p[t],l=Math.ceil(Math.hypot(r-i,a-s)/20)||1;for(let o=0;o<=l;o++){let c=Math.floor(Ge(i,r,o/l)/40)*1e3+Math.floor(Ge(s,a,o/l)/40),h=pc.get(c);h||pc.set(c,h=new Set),h.add(e)}}}function ff(n,e,t,i){let s=new Set;for(let r=Math.floor(n/40);r<=Math.floor(t/40);r++)for(let a=Math.floor(e/40);a<=Math.floor(i/40);a++){let l=pc.get(r*1e3+a);if(l)for(let o of l)s.add(o)}return s}var pc=new Map;function Qt(n,e,t=()=>!0,i=2){let s=null,r=1e9,a,l=Math.floor(n/40),o=Math.floor(e/40);for(let c=-i;c<=i;c++)for(let h=-i;h<=i;h++){let f=pc.get((l+c)*1e3+o+h);if(f){for(let u of f)if(t(u))for(let p=1;p<u.p.length;p++){let[d,v]=u.p[p-1],[m,g]=u.p[p],b=m-d,E=g-v,S=oe(((n-d)*b+(e-v)*E)/(b*b+E*E||1),0,1),y=Math.hypot(n-d-b*S,e-v-E*S);y<r&&(r=y,s=u,a=[p,S,d+b*S,v+E*S,b,E])}}}return s&&{k:s,d:r,x:a[2],z:a[3],h:Math.atan2(a[4],a[5]),q:a[0]}}function Di(n,e,t,i,s){let r=E=>s||E.auto,a=Qt(n,e,r,4),l=Qt(t,i,r,6);if(!a||!l)return[];let o=new Map,c=new Map,h=[],f=E=>{let S=h.push(E)-1;for(;S;){let y=S-1>>1;if(h[y][0]<=E[0])break;h[S]=h[y],S=y}h[S]=E},u=()=>{let E=h[0],S=h.pop(),y=h.length;if(y){let _=0;for(;;){let x=2*_+1;if(x>=y||(x+1<y&&h[x+1][0]<h[x][0]&&x++,h[x][0]>=S[0]))break;h[_]=h[x],_=x}h[_]=S}return E};for(let E of[a.k.a,a.k.b]){if(!s&&a.k.ow&&E!==(a.k.ow>0?a.k.b:a.k.a))continue;let S=Math.hypot(Ks[E][0]-n,Ks[E][1]-e);o.set(E,S),f([S,S,E])}let p=new Set([l.k.a,l.k.b]),d=-1,v=0,m=E=>Math.hypot(Ks[E][0]-t,Ks[E][1]-i);for(;h.length&&v++<4e4;){let[,E,S]=u();if(!(E>o.get(S))){if(p.has(S)){d=S;break}for(let[y,_]of ys[S]){if(!r(y)||!s&&y.ow&&y.ow!==_)continue;let x=_>0?y.b:y.a,w=E+y.L*(s?1:[.8,.8,.9,1.1,1.4,2.4][y.c]);w<(o.get(x)??1e9)&&(o.set(x,w),c.set(x,[S,y,_]),f([w+m(x)*.8,w,x]))}}}if(d<0)return[];let g=[[t,i],[l.x,l.z]],b=d;for(;c.has(b);){let[E,S,y]=c.get(b),_=y>0?[...S.p].reverse():S.p;g.push(..._),b=E}return g.push([a.x,a.z]),g.reverse()}var jp=(n,e)=>{let t=[],i=e>0?n.p:[...n.p].reverse(),s=n.ow?-n.sh*e:-n.sh*e+Math.max(1.35,Math.min(n.w/4,2.1))*(n.c===5?.55:1);for(let r=0;r<i.length;r++){let a=i[Math.max(0,r-1)],l=i[Math.min(i.length-1,r+1)],o=l[0]-a[0],c=l[1]-a[1],h=Math.hypot(o,c)||1;t.push([i[r][0]-c/h*s,i[r][1]+o/h*s])}if(n.L>14)for(let[r,a]of[[0,1],[t.length-1,t.length-2]]){let l=Math.hypot(t[a][0]-t[r][0],t[a][1]-t[r][1]),o=Math.min(.45,4.5/l);t[r]=[Ge(t[r][0],t[a][0],o),Ge(t[r][1],t[a][1],o)]}return t};function Sv(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=ys[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h)&&c.c<=4);s.length||(s=ys[i].filter(([c,h])=>c.auto&&c!==e&&!(c.ow&&c.ow!==h))),s.length||(s=[[e,-t]]);let r=0,a=s.map(([c])=>{let h=[6,5,4,2,1,.3][c.c]*(c.nm===e.nm?1.6:1);return r+=h,h}),l=Math.random()*r,o=0;for(;(l-=a[o])>0&&o<s.length-1;)o++;n.kante=s[o],n.pfad.push(...jp(...s[o]))}function Y2(n,e,t){n.kante=[e,t],n.pfad=jp(e,t),n.art="ki";let i=n.pfad,s=0;n.x=i[s][0],n.z=i[s][1],n.h=Math.atan2(i[1][0]-i[0][0],i[1][1]-i[0][1]),n.y=ht(n.x,n.z,e.br?1e6:-1e6),n.v=e.sp/3.6*.7,n.pfad.shift()}function $2(n,e,t){if(n.lose>0){if(n.lose-=e,bs(n,0,0,n.lose<1.2,e),n.lose<=0&&n.leben>0)if(n.wut>0&&Math.random()<.5||n.leben<45)n.art="park",n.licht=0,n.fahrerRaus=!0;else{n.v=0;let m=Qt(n.x,n.z,g=>g.auto,2);if(m){let g=Math.cos(n.h-m.h)>0||m.k.ow===1?1:-1;n.kante=[m.k,g];let b=jp(m.k,g);n.pfad=g>0?b.slice(m.q):b.slice(b.length-m.q),n.pfad.length||Sv(n)}}return}for(;n.pfad.length<5;)Sv(n);let[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z),a=2.2+n.v*.32;for(;r<a&&n.pfad.length>1;)n.pfad.shift(),[i,s]=n.pfad[0],r=Math.hypot(i-n.x,s-n.z);let l=Math.atan2(i-n.x,s-n.z),o=Gt(l-n.h),c=(n.tempo||1)*n.kante[0].sp/3.6;if(n.pfad[1]){let m=Math.atan2(n.pfad[1][0]-i,n.pfad[1][1]-s),g=Math.abs(Gt(m-n.h));c=Math.min(c,Ge(c,4.2,oe(g/1.1,0,1))+r*.22)}c=Math.min(c,Ge(c,3.4,oe(Math.abs(o)/.9,0,1)));let h=Math.sin(n.h),f=Math.cos(n.h),u=7+n.v*1.25+n.T.L/2,p=u,d=null;for(let m of t){if(m===n||m.auto_===n)continue;let g=m.x-n.x,b=m.z-n.z;if(Math.abs(g)>u+6||Math.abs(b)>u+6)continue;let E=g*h+b*f,S=Math.abs(g*f-b*h),y=(m.T?(Math.abs(Math.cos(m.h-n.h))>.7?m.T.B:m.T.L)/2:.5)+n.T.B/2+.15,_=m.T?(Math.abs(Math.cos(m.h-n.h))>.7?m.T.L:m.T.B)/2:.4;if(E>0&&E<u+_&&S<y+Math.max(0,Math.abs(n.lenk))*E*.15){let x=E-_-n.T.L/2;if(m.T&&Math.cos(m.h-n.h)<-.6&&S>1.55)continue;x<p&&(p=x,d=m)}}p<u&&(n.geduld>0?n.geduld-=e:c=Math.min(c,Math.max(0,(p-1.8)*.75))),n.v<.4&&d?(n.warten+=e,n.warten>3&&(d.art==="spieler"||d.ist==="spieler")&&Math.random()<e*.6&&Le.hupe(n.x,n.z),n.warten>7&&d.art!=="spieler"&&d.T&&(n.geduld=2.5,n.warten=0)):n.warten=Math.max(0,n.warten-e),n.panik>0&&(n.panik-=e,c*=1.6),n.brems=c<n.v-.6?1:0,n.v+=oe(c-n.v,-9*e,2.6*e),n.v<.02&&(n.v=0),n.lenk=wt(n.lenk,oe(o,-.6,.6),8,e);let v=Math.max(n.v,1.2)/4.6;n.w=0,n.h=Gt(n.h+oe(o*3.2,-v,v)*e*(n.v>.15?1:0)),n.vx=Math.sin(n.h)*n.v,n.vz=Math.cos(n.h)*n.v,n.x+=n.vx*e,n.z+=n.vz*e,n.rad+=n.v*e/n.T.r,n.radL=n.lenk,Jp(n,e)}var Xp=0,qp=0;function Cv(n,e,t,i){Xp-=n;for(let a of _t)a.brennt>0&&(a.brennt-=n,a.brennt<=0&&X2(a)),a.art==="ki"?$2(a,n,t):(a.art==="park"||a.wrack)&&(a.lose>0||!a.boden||Math.abs(a.vx)+Math.abs(a.vz)>.05)&&(a.lose=Math.max(0,(a.lose||0)-n),(a.wrack||a.art==="park")&&bs(a,0,0,!0,n)),a.wut>0&&(a.wut-=n);if(W2(n),Xp>0)return;Xp=.35;let s=le.name==="tief"?150:260;for(let a=_t.length-1;a>=0;a--){let l=_t[a],o=Math.hypot(l.x-e.x,l.z-e.z);if(!(l.behalten||l.art==="spieler")&&(o>s*1.25||l.wrack&&o>90||l.art==="ki"&&o>90&&Math.sin(i)*(l.x-e.x)+Math.cos(i)*(l.z-e.z)<-60&&Math.random()<.12)){if(l.pi!==void 0){let c=uf[l.pi];c.weg=!1}_t.splice(a,1)}}qp=_t.filter(a=>a.art==="ki"&&!a.polizei).length;let r=xt.nacht.value>.6?.5:1;for(let a=0;a<6&&qp<le.verkehr*r;a++){let l=Math.random()*6.283,o=Ge(70,s,Math.random()),c=Qt(e.x+Math.cos(l)*o,e.z+Math.sin(l)*o,m=>m.auto&&m.c<=4&&!m.tun&&m.L>18,1);if(!c)continue;let[h,f]=c.k.p[0],u=Math.hypot(h-e.x,f-e.z);if(u<65||u>s||_t.some(m=>Math.hypot(m.x-h,m.z-f)<14)||u<130&&Math.sin(i)*(h-e.x)+Math.cos(i)*(f-e.z)>20&&u<110)continue;let p=Math.random(),d=c.k.c<=2&&p<.05?"bus":p<.08?"taxi":Zn(["hatch","hatch","kombi","kombi","suv","suv","van"]),v=Js(d,h,f,0,{tempo:.85+Math.random()*.25,c:d==="taxi"?"#eceae2":void 0});Y2(v,c.k,c.k.ow===-1?-1:1),qp++}}var wv=[],Ev=1e9,Tv=1e9;function Iv(n){return Math.abs(n.x-Ev)+Math.abs(n.z-Tv)>25&&(Ev=n.x,Tv=n.z,wv=uf.filter(e=>Math.abs(e.x-n.x)<270&&Math.abs(e.z-n.z)<270)),wv}function Pv(n){for(let e of Iv(n)){if(e.weg)continue;Math.abs(e.x-n.x)+Math.abs(e.z-n.z)<34&&(e.weg=!0,Js(e.t,e.x,e.z,e.h,{c:e.c,pi:e.i}))}for(let e=_t.length-1;e>=0;e--){let t=_t[e];if(t.pi===void 0||t.art!=="park")continue;let i=uf[t.pi];Math.hypot(t.x-n.x,t.z-n.z)>60&&Math.hypot(t.x-i.x,t.z-i.z)<.5&&t.leben>95&&(i.weg=!1,_t.splice(e,1))}}var Z2=new z;function Kp(n){return cf.setFromAxisAngle(Mv,n.h),dc.setFromUnitVectors(Mv,n.nn).multiply(cf),(n.quer||n.nick)&&(cf.setFromEuler(new Sn(n.nick||0,0,n.quer||0)),dc.multiply(cf)),yv.compose(Tr.set(n.x,n.y,n.z),dc,$p),yv}function Lv(n,e){return e.copy(Kp(n))}function zv(n,e){let t={};for(let c in fc)t[c]=0;let i={std:0,ev:0},s=xt.nacht.value,r=le.name==="tief"?45:130,a=(c,h,f,u,p,d,v,m,g)=>{let b=fc[h.t],E=t[h.t];if(!(E>=b.max)&&(t[h.t]++,b.setMatrixAt(E,f),b.instanceColor.setXYZ(E,u.r,u.g,u.b),b.licht.setXYZW(E,p,d,v,m),g<r)){let S=hf[h.rad],y=h.rad==="ev"?1:h.r/.33;for(let _ of[0,1])for(let x of[1,-1]){let w=i[h.rad];if(w>=S.max)return;i[h.rad]++,dc.setFromEuler(new Sn(c.rad||0,_&&c.radL||0,0,"YXZ")),bv.compose(Z2.set(x*h.spur,h.r,h.achsen[_]),dc,$p.set(y,y,y)).premultiply(f),$p.set(1,1,1),S.setMatrixAt(w,bv),S.licht.setXYZW(w,0,0,0,m)}}};for(let c of _t)a(c,c.T,Kp(c).clone(),c.farbe,c.wrack?0:(c.art==="ki"||c.art==="spieler"||c.art==="polizei")&&(s>.15||K.regen>.3)?1:c.art==="park"?0:.12,c.brems&&!c.wrack?1:0,c.sirene?1:0,c.wrack?1:0,Math.hypot(c.x-e.x,c.z-e.z));let l=le.name==="tief"?80:230;for(let c of Iv(e)){if(c.weg)continue;let h=c.x-e.x,f=c.z-e.z;Math.abs(h)>l||Math.abs(f)>l||(c.m||(c.T=$s[c.t],c.farbe=new Ae(c.c),c.y=ht(c.x,c.z),c.nn=oc(c.x,c.z).clone(),c.m=Kp(c).clone()),a(c,c.T,c.m,c.farbe,0,0,0,0,Math.hypot(h,f)))}let o=(c,h)=>{c.count=h,c.visible=h>0;for(let f of[c.instanceMatrix,c.instanceColor,c.licht])f&&(f.clearUpdateRanges(),f.addUpdateRange(0,h*f.itemSize),f.needsUpdate=!0)};for(let c in fc)o(fc[c],t[c]);for(let c in hf)o(hf[c],i[c])}function K2(n){let e=[];for(let i=0;i+1<n.length;i++){let[s,r]=n[i],[a,l]=n[i+1],o=Math.hypot(a-s,l-r),c=Math.max(1,Math.round(o/3));if(!(o<.05))for(let h=0;h<c;h++)e.push([Ge(s,a,h/c),Ge(r,l,h/c)])}e.push(n[n.length-1]);let t=e;for(let i=0;i<3;i++)t=t.map((s,r)=>r&&r<t.length-1?[(t[r-1][0]+2*s[0]+t[r+1][0])/4,(t[r-1][1]+2*s[1]+t[r+1][1])/4]:s);for(let i=0;i<t.length;i++){let s=t[Math.max(0,i-3)],r=t[i],a=t[Math.min(t.length-1,i+3)],l=Math.abs(Gt(Math.atan2(a[0]-r[0],a[1]-r[1])-Math.atan2(r[0]-s[0],r[1]-s[1]))),o=(Math.hypot(a[0]-r[0],a[1]-r[1])+Math.hypot(r[0]-s[0],r[1]-s[1]))/2;t[i][2]=i<3||i>t.length-4?30:oe(Math.sqrt(6.5*o/Math.max(l,.02)),4.5,40)}for(let i=t.length-2;i>=0;i--)t[i][2]=Math.min(t[i][2],Math.sqrt(t[i+1][2]**2+36));return t}function Qp(n,e,t,i){if(n.lose>0){n.lose-=e,bs(n,0,0,n.lose<1.4,e),n.bi=-1;return}if(!n.bahn){let S=[[n.x,n.z]],y=n.x,_=n.z;for(let x of t)S.push(...Di(y,_,x.x,x.z)),y=x.x,_=x.z;n.bahn=K2(S),n.bi=0,n.bm=0}let s=n.bahn;if(n.bi<0){let S=1e9;for(let y=n.bm;y<Math.min(s.length,n.bm+60);y++){let _=Math.hypot(s[y][0]-n.x,s[y][1]-n.z);_<S&&(S=_,n.bi=y)}}for(;n.bi<s.length-1&&(s[n.bi+1][0]-n.x)*(s[n.bi+1][0]-s[n.bi][0])+(s[n.bi+1][1]-n.z)*(s[n.bi+1][1]-s[n.bi][1])<0;)n.bi++;n.bm=n.bi;let r=Math.hypot(n.vx,n.vz),a=s[Math.min(s.length-1,n.bi+2+Math.round(r*.12))],l=s[Math.min(s.length-1,n.bi+1)],o=s[Math.max(0,n.bi-1)],c=l[0]-o[0],h=l[1]-o[1],f=Math.hypot(c,h)||1,u=1.3,p=Math.sin(n.h),d=Math.cos(n.h);for(let S of _t){if(S===n)continue;let y=S.x-n.x,_=S.z-n.z,x=y*p+_*d,w=y*d-_*p;if(x>0&&x<9+r*.9&&Math.abs(w)<2.2){u=w>0?3.4:-2.4;break}}n.aus=wt(n.aus??0,u,2.2,e);let v=a[0]-h/f*n.aus-n.x,m=a[1]+c/f*n.aus-n.z,g=Gt(Math.atan2(v,m)-n.h),b=Math.min(i,s[n.bi][2])*(Math.abs(g)>.9?.45:1);r+=oe(b-r,-9*e,5.5*e),n.bi>=s.length-2&&(r=Math.max(0,r-8*e));let E=oe(g*4,-2.4,2.4)*oe(r/4,.15,1);n.h=Gt(n.h+E*e),n.w=-E,n.vx=Math.sin(n.h)*r,n.vz=Math.cos(n.h)*r,n.x+=n.vx*e,n.z+=n.vz*e,n.rad+=r*e/n.T.r,n.radL=oe(g,-.5,.5),n.brems=b<r-1?1:0,n.quer=wt(n.quer||0,oe(E*r*.005,-.06,.06),6,e),Jp(n,e)}function df(n,e,t,i,s=27){n.lose>0&&(n.lose-=e),n.neu=(n.neu||0)-e;let r=Math.hypot(t-n.x,i-n.z);n.neu<=0&&(n.neu=r>400?6:r>60?2.5:1,n.weg=Di(n.x,n.z,t,i));let a=t,l=i;if(r>22&&n.weg?.length){for(;n.weg.length>1&&Math.hypot(n.weg[0][0]-n.x,n.weg[0][1]-n.z)<7;)n.weg.shift();[a,l]=n.weg[0]}let o=Gt(Math.atan2(a-n.x,l-n.z)-n.h),c=js(n),h=s;if(r>22&&n.weg?.length>1){let p=n.weg[1],d=Math.abs(Gt(Math.atan2(p[0]-a,p[1]-l)-Math.atan2(a-n.x,l-n.z))),v=Math.hypot(a-n.x,l-n.z);h=Math.min(s,Ge(s,5.5,oe(d/1.2,0,1))+v*.42)}let f=Math.abs(o)>1&&c>7?-.6:r<9?c>2?-1:0:c>Math.min(h,Ge(27,6.5,oe(Math.abs(o)/.9,0,1)))?-.55:1,u=-oe(o*1.6,-1,1);return n.fest=Math.abs(c)<.7&&f>0?(n.fest||0)+e:0,n.fest>1.2&&(n.rueck=1.1),n.rueck>0&&(n.rueck-=e,f=-1,u=-u),bs(n,f,u,!1,e),r}var Vt=[],em={},wo={},sm,pf=["Male_Adult_01","Male_Adult_02","Male_Adult_04","Male_Adult_06","Male_Adult_11","Male_Adult_12","Male_Adult_14","Male_Adult_17","Female_Adult_01","Female_Adult_02","Female_Adult_03","Female_Adult_05","Female_Adult_08","Female_Adult_13","Female_Adult_15","Business_Male_03","Business_Female_02","Construction_Male_07"],mf=["Police_Male_03","Police_Male_04"],gc="Male_Adult_07";async function mc(n){return em[n]?em[n]:em[n]=(async()=>{let[e,t]=await Promise.all([Li(`data/p/${n}.bin`),new Rl().loadAsync(`data/p/${n}.webp`)]);t.flipY=!1,t.colorSpace=tn,t.anisotropy=4;let i=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i,a=(b,E)=>{let S=new b(e.slice(r,r+E*b.BYTES_PER_ELEMENT));return r+=E*b.BYTES_PER_ELEMENT,S},l=new lt,o=s.nv,c=a(Float32Array,o*3),h=a(Float32Array,s.joints.length*16),f=a(Uint32Array,s.ni),u=a(Uint16Array,o*2),p=a(Int8Array,o*4),d=a(Uint8Array,o*4),v=a(Uint8Array,o*4);l.setAttribute("position",new ut(c,3)),l.setAttribute("uv",new ut(u,2,!0)),l.setAttribute("normal",new ut(p,4,!0)),l.setAttribute("skinIndex",new ut(d,4)),l.setAttribute("skinWeight",new ut(v,4,!0)),l.setIndex(new ut(f,1)),l.boundingSphere=new zn(new z(0,.9,0),1.6);let m=new at({map:t,alphaTest:.35,roughness:.82,side:Ht,envMapIntensity:.7}),g=[];for(let b=0;b<s.joints.length;b++)g.push(new He().fromArray(h,b*16));return{g:l,m,hd:s,inv:g}})()}function J2(n,e){let t=n.find(h=>h.name==="Bip01.position");if(!t)return 0;let i=t.values,s=i.length/3;if(s<3)return 0;for(let h of[0,1,2])for(let f=1;f<s;f++){let u=i[f*3+h]-i[(f-1)*3+h];for(;u>3.2767;)i[f*3+h]-=6.5536,u-=6.5536;for(;u<-3.2767;)i[f*3+h]+=6.5536,u+=6.5536}let r=i[(s-1)*3]-i[0],a=i[(s-1)*3+2]-i[2],l=Math.hypot(r,a),o=i[2],c=i[0];if(l<.3)return 0;for(let h=0;h<s;h++){let f=h/(s-1);i[h*3]-=r*f+c,i[h*3+2]-=a*f+o}return l/e}var tm={geh:1,renn:1,schnell:1};function j2(n){let e=new ii(gc,n),t=e.b,i=new z,s=new z;for(let r in wo){let a=wo[r];if(!a.tempo)continue;e.mix.stopAllAction();let l=e.mix.clipAction(a);l.play();let o=-9;for(let c=0;c<32;c++)l.time=a.duration*c/32,e.mix.update(0),e.root.updateMatrixWorld(!0),t.L_Foot.getWorldPosition(i),t.R_Foot.getWorldPosition(s),i.z-s.z>o&&(o=i.z-s.z,a.phase=c/32)}e.weg()}async function Nv(n,e){sm=n;let t=await Li("data/p/anim.bin"),i=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),r=new Int16Array(t.slice(4+i));for(let[o,c]of Object.entries(s)){let h=[];for(let[f,u,p,d,v,m]of c.k){let g=u==="r"?4:3,b=new Float32Array(d*g),E=new Float32Array(d);for(let S=0;S<b.length;S++)b[S]=r[p+S]/(u==="r"?32767:1e4);for(let S=0;S<d;S++)E[S]=d>1?Ge(v,m,S/(d-1)):0;h.push(u==="r"?new xr(f.replace(/ /g,"_")+".quaternion",E,b):new Kr(f.replace(/ /g,"_")+".position",E,b))}wo[o]=new Jr(o,c.d,h),wo[o].tempo=J2(h,c.d)}let a=le.name==="tief"?7:pf.length;pf.length=a;let[l]=await Promise.all([mc(gc),...pf.map(mc)]);j2(l),mc(mf[0]),mc(mf[1]),e&&e()}var nm=new z,Dv=new z,Q2=new Ot,eE=new Sn,ii=class{constructor(e,t){this.n=e,this.frau=/Female/.test(e),this.g=new sn,this.x=this.z=this.y=this.h=0,this.bereit=!1,this.leben=100,this.akt={},this.jetzt=null,this.tot=0,this.t=Math.random()*5,sm.add(this.g),t?this.bau(t):mc(e).then(i=>{this.fort||this.bau(i)})}bau({g:e,m:t,hd:i,inv:s}){let r=i.nodes.map(o=>{let c=new Ja;return c.name=(o.n||"").replace(/ /g,"_"),c.position.fromArray(o.t),c.quaternion.fromArray(o.r),c.scale.fromArray(o.s),c}),a=new sn;i.nodes.forEach((o,c)=>{o.p>=0?r[o.p].add(r[c]):a.add(r[c])}),this.root=a,this.mesh=new ol(e,t),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,a.add(this.mesh),a.updateMatrixWorld(!0),this.mesh.bind(new ll(i.joints.map(o=>r[o]),s),new He),this.b={};for(let o of r)this.b[o.name.replace("Bip01_","")]=o;this.bip=r.find(o=>o.name==="Bip01"),this.bip0=this.bip.position.clone(),this.mix=new Nl(a),this.g.add(a),this.bereit=!0;let l=this.frau?"f":"m";this.C={steh:l+"_idle_neutral_01",geh:Zn(this.frau?["f_walk_neutral_01","f_walk_fast_01"]:["m_walk_neutral_01","m_walk_stroll_01"]),renn:this.frau?"f_run_neutral_01":"m_run_neutral_01",schnell:this.frau?"f_run_neutral_01":"m_run_fast_01",red:l+"_gestic_talk_neutral_01",sitz:l+"_sit_chair_idle_neutral_01",handy:"f_cell_phone_textmessage",tanz:"m_dancing_cool",duck:"m_crouch_idle",schau:"m_idle_look_around_01",hink:"m_run_injured"}}spiel(e,t=.22,i=1){this.ziele={[e]:1},this.will=e,this.blend=t,this.tempo_=i}lauf(e,t=.18,i="steh"){let s={},r=this.C&&wo[this.C.geh],a=r?.tempo||1.2,l=2.9,o=this.frau?9:5.8;if(e<.12)s[i]=1;else if(e<a){let c=oe((e-.12)/(a*.5),0,1);s.geh=c,s[i]=1-c}else if(e<a*1.35)s.geh=1;else if(e<l){let c=(e-a*1.35)/(l-a*1.35);s.geh=1-c,s.renn=c}else{let c=oe((e-l)/(o-l),0,1);s.renn=1-c,s.schnell=c}this.ziele=s,this.will=e<.12?i:"geh",this.blend=t,this.tempo_=e}misch(e){let t=this.ziele||{steh:1},i=1-Math.exp(-e*3/Math.max(.02,this.blend||.2)),s=0,r=0,a=0;for(let l in t)if(!this.akt[l]){let o=this.akt[l]=this.mix.clipAction(wo[this.C[l]]);o.w=this.neu?0:t[l],o.time=tm[l]?0:Math.random()*o.getClip().duration,o.play()}this.neu=1;for(let l in this.akt){let o=this.akt[l];if(o.w+=((t[l]||0)-o.w)*i,o.w<.004&&!t[l]&&(o.w=0),s+=o.w,tm[l]){let c=o.getClip();r+=o.w*c.tempo*c.duration,a+=o.w}}a>0&&(this.phase=((this.phase||0)+e*(this.tot?0:this.tempo_||0)/Math.max(.5,r/a))%1);for(let l in this.akt){let o=this.akt[l];if(o.enabled=o.w>0,o.setEffectiveWeight(o.w/(s||1)),tm[l]){let c=o.getClip();o.timeScale=0,o.time=(this.phase+c.phase)%1*c.duration}else o.timeScale=this.tot?.05:1}}takt(e,t=0){if(this.g.position.set(this.x,this.y,this.z),this.g.rotation.y=this.h,!this.bereit)return;this.t+=e;let i=t>55?3:t>28?2:1;if(this.acc=(this.acc||0)+e,K.frame%i===0&&(this.misch(this.acc),this.mix.update(this.acc),this.acc=0),this.mesh.castShadow=t<45&&le.name!=="tief",this.tot){this.tot+=e;let s=oe(this.tot/.55,0,1),r=s*s*(3-2*s);this.g.rotation.x=-r*1.5*(this.fall||1),this.g.position.y=this.y+.12*r,this.dreh("L_UpperArm",0,0,-.9*r),this.dreh("R_UpperArm",0,0,.9*r),this.dreh("L_Thigh",0,0,.3*r),this.dreh("Spine1",0,.2*r,0)}else this.g.rotation.x=0;this.nach&&this.nach(e)}dreh(e,t,i,s){let r=this.b[e];r&&r.quaternion.multiply(Q2.setFromEuler(eE.set(t,i,s)))}zeig(e,t,i=1){let s=this.b[e];if(!s)return;s.parent.updateWorldMatrix(!0,!1),s.updateMatrixWorld(),s.children[0].getWorldPosition(nm),s.getWorldPosition(Dv),nm.sub(Dv).normalize();let a=new Ot().setFromUnitVectors(nm,t),l=s.parent.getWorldQuaternion(new Ot),o=s.getWorldQuaternion(new Ot),c=l.clone().invert().multiply(a.multiply(o));s.quaternion.slerp(c,i),s.updateMatrixWorld(!0)}stirb(e=1){this.tot||(this.tot=.001,this.fall=e,this.leben=0)}weg(){this.fort=!0,sm.remove(this.g),this.mix?.stopAllAction(),this.mesh?.skeleton.dispose()}hand(e){return this.b?.R_Hand?this.b.R_Hand.getWorldPosition(e):e.set(this.x,this.y+1.2,this.z)}},rm=n=>n.c>=1&&n.c<=4||n.c===7,gf=(n,e,t)=>{let i=e>0?n.p:[...n.p].reverse(),s=n.c===7?t*.4:t*(n.w/2+.95)-n.sh*e;return i.map((r,a)=>{let l=i[Math.max(0,a-1)],o=i[Math.min(i.length-1,a+1)],c=o[0]-l[0],h=o[1]-l[1],f=Math.hypot(c,h)||1;return[r[0]-h/f*s,r[1]+c/f*s]})};function tE(n,e,t,i=1,s=Zn([1,-1])){let r=new ii(Zn(pf));return r.kante=[t,i],r.s=s,r.pfad=gf(t,i,s),r.tempo=Ge(1.05,1.55,Math.random()),r.art="passant",r.x=n,r.z=e,r.y=ht(n,e,t.br?1e6:-1e6),r.v=0,r.mut=Math.random(),r.geld=5+Math.random()*60|0,r.pause=0,Vt.push(r),r}function nE(n){let[e,t]=n.kante,i=t>0?e.b:e.a,s=ys[i].filter(([r])=>rm(r)&&r!==e);s.length||(s=[[e,-t]]),n.kante=Zn(s),n.kante[0].c===7&&(n.s=Zn([1,-1])),n.pfad.push(...gf(...n.kante,n.s))}function xc(n,e,t,i=1){for(let s of Vt)!s.tot&&s.art==="passant"&&Math.hypot(s.x-n,s.z-e)<t&&(s.angst=6+Math.random()*6*i,s.vx_=s.x-n,s.vz_=s.z-e,Math.random()<.3&&Le.schrei(s.x,s.z,s.frau));for(let s of _t)s.art==="ki"&&Math.hypot(s.x-n,s.z-e)<t&&(s.panik=7)}var im=0,yi={x:0,z:0};function pa(n,e,t,i,s=.32,r){let a=Math.hypot(e,t)*i,l=Math.max(1,Math.ceil(a/.15));yi.x=n.x,yi.z=n.z;for(let o=0;o<l;o++)yi.x+=e*i/l,yi.z+=t*i/l,ju(yi,s,n.y,1.7,r,.42),Ju(yi.x,yi.z,c=>{let h=yi.x-c.x,f=yi.z-c.z,u=Math.hypot(h,f),p=s*.8+c.r;if(u<p&&!(c.hoch&&n.y>c.hoch)){let d=u>.001?h/u:1,v=u>.001?f/u:0;yi.x+=d*(p-u),yi.z+=v*(p-u),r&&r(d,v,p-u)}});n.x=yi.x,n.z=yi.z}function Fv(n,e,t,i){for(let l=Vt.length-1;l>=0;l--){let o=Vt[l],c=Math.hypot(o.x-e.x,o.z-e.z);if(o.art==="polizist"||o.art==="fest"||o.art==="gegner"&&!o.tot){o.takt(n,c);continue}if(o.tot){o.wurf&&(o.x+=o.wurf[0]*n,o.z+=o.wurf[1]*n,o.hoch=(o.hoch||0)+o.wurf[2]*n,o.wurf[2]-=12*n,o.hoch<0&&(o.hoch=0,o.wurf=null)),o.y=ht(o.x,o.z,o.y+.4)+(o.hoch||0),o.takt(n,c),(o.tot>25||c>110)&&(o.weg(),Vt.splice(l,1));continue}if(c>(le.name==="tief"?75:125)){o.weg(),Vt.splice(l,1);continue}let h=o.tempo,f;if(o.angst>0){if(o.angst-=n,h=o.frau?4.2:4.8,f=Math.atan2(o.vx_,o.vz_),o.block&&(f+=o.block),o.angst<=0){let v=Qt(o.x,o.z,rm,2);v&&(o.kante=[v.k,1],o.pfad=gf(v.k,1,o.s).slice(v.q))}}else if(o.pause>0)o.pause-=n,h=0,f=o.h;else{for(;o.pfad.length<3;)nE(o);let[v,m]=o.pfad[0];Math.hypot(v-o.x,m-o.z)<1&&(o.pfad.shift(),[v,m]=o.pfad[0],Math.random()<.035&&(o.pause=4+Math.random()*12,o.was=Zn(["steh","handy","steh"]))),f=Math.atan2(v-o.x,m-o.z)}o.h=Gt(o.h+oe(Gt(f-o.h),-5*n,5*n)),o.v=wt(o.v,h,5,n);let u=o.x,p=o.z;o.v>.05&&pa(o,Math.sin(o.h)*o.v,Math.cos(o.h)*o.v,n);let d=Math.hypot(o.x-u,o.z-p)/Math.max(n,.001);o.v>.8&&d<o.v*.3?(o.stau=(o.stau||0)+n,o.block=1.3,o.stau>1.5&&(o.stau=0,o.pfad.length>1&&o.pfad.shift(),o.h+=1.2)):(o.stau=0,o.block=0),o.y=wt(o.y,ht(o.x,o.z,o.y+.4),14,n),o.vi=wt(o.vi??o.v,Math.min(o.v,d),8,n),o.lauf(o.vi,.25,o.pause>0&&o.was||"steh");for(let v of _t){if(Math.abs(v.x-o.x)>5||Math.abs(v.z-o.z)>5)continue;let m=Math.sin(v.h),g=Math.cos(v.h),b=o.x-v.x,E=o.z-v.z,S=b*m+E*g,y=b*g-E*m,_=Math.hypot(v.vx,v.vz);if(Math.abs(S)<v.T.L/2+.25&&Math.abs(y)<v.T.B/2+.22)if(_>4.5){o.wurf=[v.vx*.75,v.vz*.75,Math.min(6,1.5+_*.22)],o.stirb(Math.cos(v.h-o.h)>0?-1:1),Le.aufprall(o.x,o.z),v.vx*=.9,v.vz*=.9,i(o,v);break}else{let x=y>0?1:-1,w=v.T.B/2+.24-Math.abs(y);o.x+=g*x*w,o.z-=m*x*w}else _>6&&S>0&&S<_*.9&&Math.abs(y)<1.5&&!(o.angst>0)&&v.art==="spieler"&&(o.angst=1.6,o.vx_=g*(y>0?1:-1),o.vz_=-m*(y>0?1:-1))}o.takt(n,c)}if(im-=n,im>0)return;im=.25;let s=xt.nacht.value>.6?.45:1,r=le.leute*s,a=Vt.filter(l=>l.art==="passant"&&!l.tot).length;for(let l=0;l<5&&a+l<r;l++){let o=Math.random()*6.283,c=Ge(25,le.name==="tief"?60:100,Math.random()),h=Qt(e.x+Math.cos(o)*c,e.z+Math.sin(o)*c,rm,1);if(!h)continue;let f=Zn([1,-1]),u=gf(h.k,1,f),p=Math.min(u.length-2,h.q-1),d=Math.random(),v=Ge(u[p][0],u[p+1][0],d),m=Ge(u[p][1],u[p+1][1],d),g=Math.hypot(v-e.x,m-e.z);if(g<22||g>115||Ys(v,m)===fa.haus||g<45&&(Math.sin(t)*(v-e.x)+Math.cos(t)*(m-e.z))/g>.5)continue;let b=tE(v,m,h.k,1,f);b.pfad=b.pfad.slice(p+1)}}function Eo(){let n=new sn,e=new at({color:1513498,roughness:.35,metalness:.8}),t=new qe(new kt(.03,.045,.19),e);t.position.set(0,.05,.07);let i=new qe(new kt(.028,.11,.045),e);return i.rotation.x=.2,n.add(t,i),n}function Uv(){let n=Eo(),e=n.children[0].material,t=new qe(new kt(.045,.07,.34),e);t.position.set(0,.06,.1);let i=new qe(new kt(.025,.2,.04),e);return i.position.set(0,-.06,.13),n.add(t,i),n}var Bv=le.name==="tief"?350:1400,ma,iE=0,xf=[],rs;function Ov(n){let e=new lt;for(let[s,r]of[["position",3],["vel",3],["far",4],["dat",4]])e.setAttribute(s,new ut(new Float32Array(Bv*r),r).setUsage(Jl));e.attributes.dat.array.fill(-99);let t=Rn(An(64,64,s=>{let r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.5,"rgba(255,255,255,.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64)}));ma=new Yr(e,new on({uniforms:{t:{value:t},z:xt.zeit,h:{value:innerHeight},tag:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 vel; attribute vec4 far; attribute vec4 dat; uniform float z,h; varying vec4 vF; void main(){ float a=z-dat.x,l=a/dat.y; if(l<0.||l>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;} vec3 p=position+vel*(1.-exp(-a*1.5))/1.5+vec3(0.,dat.w*a*a*.5,0.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(300.,dat.z*(.5+l*1.6)*h/-m.z); vF=vec4(far.rgb,far.a*(1.-l)*min(1.,l*12.+.3)); }",fragmentShader:"uniform sampler2D t; uniform float tag; varying vec4 vF; void main(){ vec4 c=texture2D(t,gl_PointCoord); gl_FragColor=vec4(vF.rgb*(max(max(vF.r,vF.g),vF.b)>1.?1.:tag),vF.a*c.a); }"})),ma.frustumCulled=!1,ma.renderOrder=5,n.add(ma);let i=new mr({color:16769696,transparent:!0,opacity:.8});for(let s=0;s<12;s++){let r=new ja(new lt().setAttribute("position",new ut(new Float32Array(6),3)),i);r.frustumCulled=!1,r.visible=!1,n.add(r),xf.push(r)}rs=new ds(16756832,0,26,1.6),n.add(rs)}function Qs(n,e,t,i={}){let s=ma.geometry.attributes;for(let r=0;r<(i.n||1);r++){let a=iE++%Bv,l=i.s||1;s.position.setXYZ(a,n,e,t),s.vel.setXYZ(a,(i.vx||0)+(Math.random()-.5)*l,(i.vy||0)+(Math.random()-.2)*l,(i.vz||0)+(Math.random()-.5)*l),s.far.setXYZW(a,...i.c||[.5,.5,.5],i.a??.5),s.dat.setXYZW(a,xt.zeit.value,(i.t||1)*(.7+Math.random()*.6),i.g||.3,i.f||0)}for(let r of["position","vel","far","dat"])s[r].needsUpdate=!0}var en={rauch:(n,e,t,i=1)=>Qs(n,e,t,{c:[.16,.16,.17],a:.5,t:2.6,g:1.1*i,vy:1.6,s:.7}),feuer:(n,e,t,i=1)=>Qs(n,e,t,{c:[4,1.5,.3],a:.8,t:.55,g:.7*i,vy:1.8,s:1}),funken:(n,e,t,i=6)=>Qs(n,e,t,{n:i,c:[5,3,1],a:1,t:.35,g:.05,s:7,f:-9}),staub:(n,e,t,i=[.55,.5,.42],s=1)=>Qs(n,e,t,{n:s,c:i,a:.3,t:1.1,g:.6,s:.9,vy:.4}),blut:(n,e,t)=>Qs(n,e,t,{n:7,c:[.35,.01,.01],a:.85,t:.5,g:.09,s:2.6,f:-9}),reifen:(n,e,t)=>Qs(n,e,t,{c:[.72,.72,.74],a:.22,t:1.3,g:.75,s:.8,vy:.5}),knall:(n,e,t)=>{Qs(n,e+.8,t,{n:26,c:[5,1.8,.35],a:.95,t:.8,g:2.2,s:9,vy:2}),Qs(n,e+1,t,{n:24,c:[.12,.12,.12],a:.7,t:3.6,g:3,s:5,vy:2.6}),en.funken(n,e+1,t,40),rs.position.set(n,e+2,t),rs.intensity=900,rs.userData.k=3.5},blitz:(n,e,t)=>{rs.position.set(n,e,t),rs.intensity=60,rs.userData.k=30,Qs(n,e,t,{c:[6,4,1.6],a:1,t:.05,g:.22,s:.1})},spur:(n,e)=>{let t=xf.find(s=>!s.visible)||xf[0],i=t.geometry.attributes.position;i.setXYZ(0,n.x,n.y,n.z),i.setXYZ(1,e.x,e.y,e.z),i.needsUpdate=!0,t.visible=!0,t.userData.t=.06},takt(n,e){ma.material.uniforms.tag.value=e,ma.material.uniforms.h.value=innerHeight*.9,rs.intensity>.01&&(rs.intensity*=Math.exp(-n*(rs.userData.k||10)));for(let t of xf)t.visible&&(t.userData.t-=n)<0&&(t.visible=!1)}};function To(n,e){let t=new un(1,1,1,28,1,!0).translate(0,.5,0),i=Rn(An(8,128,r=>{let a=r.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(1,"rgba(255,255,255,.9)"),r.fillStyle=a,r.fillRect(0,0,8,128)})),s=new qe(t,new Qn({map:i,color:e,transparent:!0,side:Ht,depthWrite:!1,fog:!1,opacity:.75}));return s.renderOrder=4,n.add(s),s}var bi=[],lm=[],cm=[],hm=[],Mi=5,ri=7.6,Bn=2.3,ga=.36,Fi={N:Mi,WL:ri,B:Bn,BODEN:ga},sE={1:"#80502a",2:"#a4794f",3:"#2f4a94",6:"#0072bc",8:"#f29bb5",10:"#ffd200",11:"#e3051b",12:"#0a7c5a",14:"#f07d00",15:"#00963f",16:"#a2c617",17:"#00a0e3",21:"#0f8a7a"},Gv=new Set(["10","11","17"]);function Ni(n,e,t={}){let i=n.p,s=i.length;e=oe(e,0,n.L-.01)/n.st;let r=Math.min(s-2,e|0),a=e-r;return t.x=Ge(i[r][0],i[r+1][0],a),t.z=Ge(i[r][1],i[r+1][1],a),t.y=Ge(i[r][2],i[r+1][2],a),t}function rE(n,e){let t=e?"gelb":"gruen",i=[],s=n===0?1:n===Mi-1?-1:0,r=ri-.35,a=r/2,l=[1.7,-1.7];for(let o of[1,-1]){let c=o*Bn/2,h=-a,f=[];for(let u of[...l].sort((p,d)=>p-d))f.push([h,u-.68]),h=u+.68;f.push([h,a]);for(let[u,p]of f)i.push(Ee(.06,.72,p-u,c,.66,(u+p)/2,t),Ee(.05,.3,p-u,c,2.55,(u+p)/2,t),Ee(.055,.08,p-u,c,1.06,(u+p)/2,"schwarz")),i.push(Ee(.06,1.35,.07,c,1.74,u+.035,"schwarz"),Ee(.06,1.35,.07,c,1.74,p-.035,"schwarz"));for(let u of l)i.push(Ee(.06,.35,1.36,c,2.53,u,"schwarz"));i.push(Ee(.08,.26,r-.8,o*(Bn/2-.08),.3,0,"schwarz"))}i.push(Ee(Bn-.04,.08,r,0,ga-.04,0,"boden"),Ee(Bn,.1,r,0,2.76,0,"innen"),Ee(Bn-.35,.32,r-1.4,0,2.96,0,"grau"),Ee(1.4,.3,2,0,.2,0,"dunkel")),i.push(Ee(.1,.04,r-.5,.55,2.69,0,"weiss"),Ee(.1,.04,r-.5,-.55,2.69,0,"weiss"));for(let o of s?[0*s,-2.9*s]:[2.95,0,-2.95])for(let c of[.78,-.78])i.push(Ee(.46,.09,.44,c,ga+.44,o,"polster"),Ee(.46,.62,.08,c,ga+.8,o-.24,"polster"),Ee(.36,.4,.34,c,ga+.2,o,"grau"));for(let o of[.95,-.95])for(let c of[.52,-.52])i.push(Ee(.035,2.3,.035,c,1.54,o,"stange"));for(let o of[.52,-.52])i.push(Ee(.03,.03,r-.8,o,2.3,0,"stange"));if(s){let o=s*a;i.push(Ee(Bn,.78,.5,0,.68,o+s*.22,t),Ee(Bn-.1,.3,.5,0,2.55,o+s*.1,t),Ee(Bn-.3,.2,.04,0,2.5,o+s*.37,"anzeige"),Ee(1.9,.1,.08,0,.45,o+s*.5,"schwarz"));for(let c of[.85,-.85])i.push(Ee(.34,.12,.05,c,.82,o+s*.48,s>0?"schein":"rueck"),Ee(.08,1.4,.1,c*1.3,1.75,o+s*.3,"schwarz"));i.push(Ee(Bn-.1,2,.05,0,1.6,o-s*.95,"grau"))}else for(let o of[1,-1])for(let c of[1,-1])i.push(Ee(.04,2.35,.4,c*(Bn/2-.06),1.55,o*(a+.17),"schwarz"));return s||i.push(Ee(Bn-.2,.05,ri,0,2.74,0,"schwarz"),Ee(1.6,.05,ri,0,ga-.03,0,"boden")),n===2&&i.push(Ee(.06,1.5,.06,0,3.75,.4,"schwarz",0,.7),Ee(1.6,.06,.1,0,4.4,.95,"schwarz")),ei(i)}var aE=new at({color:10467003,roughness:.04,metalness:.3,transparent:!0,opacity:.28,side:Ht,depthWrite:!1});function oE(n){let e=[],t=(ri-.35)/2;for(let s of[1,-1]){let r=-t;for(let a of[-1.7,1.7])e.push(new yn(a-.68-r,1.35).rotateY(Math.PI/2).translate(s*Bn/2,1.74,(r+a-.68)/2)),r=a+.68;e.push(new yn(t-r,1.35).rotateY(Math.PI/2).translate(s*Bn/2,1.74,(r+t)/2))}let i=n===0?1:n===Mi-1?-1:0;return i&&e.push(new yn(Bn-.1,1.42).rotateX(i>0?-.12:.12).translate(0,1.76,i*(t+.36))),ei(e)}var lE={},Vv=n=>lE[n]||=new Qn({map:Rn(An(128,64,(e,t,i)=>{e.fillStyle="#0a0a0a",e.fillRect(0,0,t,i),e.fillStyle="#ffb02e",e.font="bold 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,i/2+4)}))});function Wv(n,e){for(let o of Ce.tram){let c=0,h=o.p;for(let u=1;u<h.length;u++)c+=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]);o.st=6,o.L=(h.length-1)*6,lm.push(o);let f=Math.max(1,Math.round(o.L/1500));for(let u=0;u<f;u++)cm.push({l:o,nr:o.nr,s:60+(u+.37*(+o.nr%3))*o.L/f%(o.L-80),v:8,halt:0,tuer:0,w:null,art:"tram",T:null,x:0,z:0,k:u})}let t=new yn(.64,2),i=new at({color:1915445,roughness:.1,metalness:.4,transparent:!0,opacity:.55,side:Ht}),s=new yn(.5,.25),r=le.name==="tief"?3:le.name==="mittel"?5:7,a=[];for(let o=0;o<Mi;o++)a.push(oE(o));for(let o of[!1,!0]){let c=[];for(let h=0;h<Mi;h++)c.push(rE(h,o)),hc(c[h],1).setXYZW(0,.8,0,0,0);for(let h=0;h<r;h++){let f={gelb:o,w:[],t:null,sch:[]};for(let u=0;u<Mi;u++){let p=new sn,d=new an(c[u],e,1);d.setMatrixAt(0,new He),d.setColorAt(0,new Ae("#fff")),d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1;let v=new qe(a[u],aE);v.renderOrder=3,p.add(d,v),p.tueren=[],p.visible=!1;for(let m of[1,-1])for(let g of[1.7,-1.7])for(let b of[1,-1]){let E=new qe(t,i);E.rotation.y=Math.PI/2,E.position.set(m*(Bn/2+.02),1.36,g+b*.33),E.userData={x:m,z:g+b*.33,e:b},p.add(E),p.tueren.push(E)}if(u===0||u===Mi-1){let m=new qe(s,Vv("6")),g=u===0?1:-1;m.position.set(0,2.5,g*(ri/2+.24)),g<0&&(m.rotation.y=Math.PI),p.add(m),f.sch.push(m)}n.add(p),f.w.push(p)}hm.push(f)}}let l=new Map;for(let o of lm)for(let[c,h]of o.halt){let f=Ni(o,h),u=Ni(o,h+4),p=u.x-f.x,d=u.z-f.z,v=Math.hypot(p,d)||1,m=Math.round(f.x/9)+":"+Math.round(f.z/9),g=l.get(m);g||l.set(m,g={n:c,x:f.x-d/v*2.5,z:f.z+p/v*2.5,h:Math.atan2(p,d),y:f.y,L:new Set}),g.L.add(o.nr)}Ce.halte=[...l.values()];for(let o of Ce.halte)yo({x:o.x,z:o.z,r:.1,fest:!0})}var am=new Map,cE=new un(.04,.04,2.8).translate(0,1.4,0),hE=new at({color:7829367,metalness:.6,roughness:.4}),uE=new kt(2.1,.5,.05);function Xv(n){for(let e of Ce.halte){let t=Math.hypot(e.x-n.x,e.z-n.z),i=am.get(e);if(t<110&&!i){let s=Rn(An(512,128,(l,o,c)=>{l.fillStyle="#f4f4f2",l.fillRect(0,0,o,c),l.fillStyle="#111",l.textBaseline="middle",l.font=`bold ${e.n.length>16?38:50}px Arial`,l.fillText(e.n,14,38,o-28);let h=14;for(let f of e.L)l.fillStyle=sE[f]||"#0c7a43",l.fillRect(h,74,58,44),l.fillStyle="#fff",l.font="bold 34px Arial",l.textAlign="center",l.fillText(f,h+29,98),l.textAlign="left",h+=66})),r=new sn,a=new qe(uE,new at({map:s,roughness:.5}));a.position.y=2.5,r.add(a,new qe(cE,hE)),r.position.set(e.x,ht(e.x,e.z,e.y+1),e.z),r.rotation.y=e.h,Ce.gruppe.add(r),am.set(e,r)}else i&&t>140&&(Ce.gruppe.remove(i),i.children[0].material.map.dispose(),i.children[0].material.dispose(),am.delete(e))}}var si={},kv={},fE={},Hv={},qv=(n,e)=>{e.t=n,n.w=e.w,n.z_=e;for(let t of e.sch)t.material=Vv(n.nr);for(let t of e.w)t.visible=!0;bi.push(n)},om=n=>{for(let t of n.w)t.visible=!1;n.z_.t=null,n.w=n.z_=null;let e=bi.indexOf(n);e>=0&&bi.splice(e,1)},um=n=>{let e=n.l.halt;return e.length?e[Math.min(e.length-1,Math.max(0,e.findIndex(t=>t[1]>n.s)))][0]:""},vf=0;function Yv(n,e,t,i){let s=le.name==="tief"?260:620;vf-=n;for(let r of cm){let a=r.l;if(!r.w){if(r.s+=6.2*n,r.s>a.L-4&&(r.s=Mi*ri+4,r.letzter=null),vf<=0){Ni(a,r.s,si),r.x=si.x,r.z=si.z;let c=Math.hypot(si.x-e.x,si.z-e.z);if(c<s&&(c>150||!K.t||K.t<3)&&!bi.some(h=>Math.hypot(h.x-r.x,h.z-r.z)<62)){let h=hm.find(f=>!f.t&&f.gelb===Gv.has(r.nr));h&&(r.halt=0,r.v=7,r.letzter=null,qv(r,h))}}if(!r.w)continue}let l=null;for(let[c,h]of a.halt){let f=h-r.s;f>-.6&&(!l||f<l.d)&&r.letzter!==c+h&&(l={d:f,n:c,s:h})}if(r.halt>0){if(r.halt-=n,r.v=0,r.tuer=oe(r.tuer+(r.halt>1.4?1.1:-1.1)*n,0,1),r.halt<=0&&(r.tuer=0,Le.tramGlocke(r.x,r.z),r===i)){let c=a.halt.find(h=>h[1]>r.s+5);c&&setTimeout(()=>Le.sprich("N\xE4chster Halt: "+c[0]),2500)}}else{r.tuer=0;let c=12.5,h=Ni(a,r.s+4,si),f=Ni(a,r.s+16,kv),u=Ni(a,r.s+28,fE),p=Math.abs((Math.atan2(u.x-f.x,u.z-f.z)-Math.atan2(f.x-h.x,f.z-h.z)+9.4248)%6.2832-3.1416);c=Math.min(c,Ge(12.5,4,oe(p/.7,0,1))),l&&(c=Math.min(c,Math.sqrt(Math.max(0,2.2*l.d))));let d=1e9,v=Ni(a,r.s+2,Hv),m=(f.x-h.x)/12,g=(f.z-h.z)/12;if(Math.hypot(e.x-v.x,e.z-v.z)<70)for(let b of t){let E=b.x-v.x,S=b.z-v.z,y=E*m+S*g,_=Math.abs(E*g-S*m);y>-.5&&y<26&&_<1.5+(b.T?.75:0)&&(d=Math.min(d,y))}d<24&&(c=Math.min(c,Math.sqrt(Math.max(0,6*(d-3)))),r.v<1&&d<5&&(r.kl=(r.kl||0)+n)>2.4&&(r.kl=0,Le.tramGlocke(r.x,r.z)));for(let b of bi)if(b!==r&&Math.abs(b.x-r.x)<90&&Math.abs(b.z-r.z)<90)for(let E of b.w){let S=E.position.x-v.x,y=E.position.z-v.z,_=S*m+y*g,x=Math.abs(S*g-y*m);_>1&&_<45&&x<1.8&&m*Math.sin(E.h)+g*Math.cos(E.h)>.3&&(c=Math.min(c,Math.max(0,_-9)*.5))}if(r.v<.3&&c<.3&&!(l&&l.d<1)){if((r.steht=(r.steht||0)+n)>45&&r!==i&&Math.hypot(r.x-e.x,r.z-e.z)>60){r.steht=0,r.s+=90,om(r);continue}}else r.steht=0;if(r.v+=oe(c-r.v,-3.2*n,1.1*n),r.s+=r.v*n,l&&l.d<.35&&r.v<.8&&(r.halt=11,r.letzter=l.n+l.s,r.haltName=l.n,r.v=0,Le.tuer(r.x,r.z),r===i&&Le.sprich(l.n)),r.s>a.L-2&&(r.s=Mi*ri+2,r.letzter=null,r!==i)){om(r);continue}}let o=Ni(a,r.s,Hv);if(r.x=o.x,r.z=o.z,r.y=o.y,r!==i&&Math.hypot(o.x-e.x,o.z-e.z)>s+120){om(r);continue}for(let c=0;c<Mi;c++){let h=r.w[c],f=Ni(a,r.s-c*ri,si),u=Ni(a,r.s-(c+1)*ri,kv);h.position.set((f.x+u.x)/2,(f.y+u.y)/2+.03,(f.z+u.z)/2),h.h=Math.atan2(f.x-u.x,f.z-u.z),h.rotation.set(0,h.h,0),h.rotateX(-Math.atan2(f.y-u.y,ri));for(let p of h.tueren)p.position.z=p.userData.z+p.userData.e*r.tuer*.6*(p.userData.x<0?1:0),p.position.x=p.userData.x*(Bn/2+(r.tuer>.02&&p.userData.x<0?.07:.02))}}vf<=0&&(vf=.4)}function Ao(n,e,t){let i=null;for(let o of lm)if(!(n&&o.nr!==n))for(let[c,h]of o.halt){if(h<220&&o.L-h<400)continue;Ni(o,h,si);let f=Math.hypot(si.x-e,si.z-t);f<60&&h>60&&(!i||f<i.d)&&(i={l:o,s:h,d:f})}if(!i||bi.some(o=>o.l===i.l&&o.s<i.s+1&&i.s-o.s<320))return;let s=cm.filter(o=>o.l===i.l&&!o.w);if(!s.length)return;let r=Math.max(Mi*ri+3,i.s-190);if(Ni(i.l,r,si),bi.some(o=>Math.hypot(o.x-si.x,o.z-si.z)<62))return;let a=s.reduce((o,c)=>Math.abs(c.s-r)<Math.abs(o.s-r)?c:o),l=hm.find(o=>!o.t&&o.gelb===Gv.has(a.nr));l&&(a.s=r,a.x=si.x,a.z=si.z,a.v=8,a.halt=0,a.letzter=null,qv(a,l))}function $v(){let n=[];for(let e of bi)for(let t of e.w)for(let i of[-2.4,2.4])n.push({x:t.position.x+Math.sin(t.h)*i,z:t.position.z+Math.cos(t.h)*i,y:t.position.y,r:1.25,art:"tram",v:e.v,h:t.h});return n}function fm(n,e,t=2.2){for(let i of bi)if(!(i.halt<1.6||i.tuer<.5))for(let s=0;s<Mi;s++){let r=i.w[s];for(let a of[1.7,-1.7]){let l=-(Bn/2+.5),o=r.position.x+Math.cos(r.h)*l+Math.sin(r.h)*a,c=r.position.z-Math.sin(r.h)*l+Math.cos(r.h)*a;if(Math.hypot(n-o,e-c)<t)return{t:i,i:s,q:a,wx:o,wz:c}}}return null}function dm(n,e,t,i){let s=oe(Math.floor(e/ri),0,Mi-1),r=n.w[s],a=ri/2-(e-s*ri);return i.set(t,ga,a).applyEuler(r.rotation).add(r.position),r.h}var Fe=n=>document.querySelector(n),mn={},Nt={dx:0,dy:0,l:!1,r:!1},va={x:0,y:0},st={karte:!1,blips:[],route:[],ziel:null},er,yf=.4,Kv=-2800,Jv=-5300;function jv(){return new Promise(n=>{let e=new Image;e.onload=()=>{er=e,n()},e.onerror=()=>n(),e.src="data/karte.webp"})}var Qv=(n,e,t)=>{n.lineCap=n.lineJoin="round";for(let i of[0,1])for(let s of e)s.c>5&&i||(n.strokeStyle=i?s.c<=1?"#efdfae":s.c===2?"#e4e4dc":"#c2c8c7":s.c>5?"#9a9680":"#20282b",n.lineWidth=Math.max(s.c>5?1.2:2/t,s.w*(i?.85:1.15)),n.beginPath(),s.p.forEach(([r,a],l)=>n[l?"lineTo":"moveTo"](r,a)),n.stroke())},xa,pm=1e9,mm=1e9,as=420,_f=1.6;function dE(n,e){if(Math.abs(n-pm)+Math.abs(e-mm)<110)return;pm=n,mm=e,xa||=document.createElement("canvas"),xa.width=xa.height=as*2*_f;let t=xa.getContext("2d");t.fillStyle="#33403a",t.fillRect(0,0,xa.width,xa.height),t.scale(_f,_f),t.translate(as-n,as-e),er&&t.drawImage(er,Kv,Jv,er.width/yf,er.height/yf),Qv(t,ff(n-as,e-as,n+as,e+as),_f)}var pE={spieler:"#fff",ev9:"#4a90ff",polizei:"#ff5147",laden:"#e8c25a",auftrag:"#ffd65a",ziel:"#c77dff",tram:"#4fd08a"};function gm(n,e,t,i,s){n.fillStyle=pE[e.art]||e.f||"#fff",n.strokeStyle="#000b",n.lineWidth=2,n.beginPath(),e.art==="laden"?n.rect(t-3*s,i-3*s,6*s,6*s):n.arc(t,i,(e.art==="polizei"?5:6.5)*s,0,7),n.fill(),n.stroke(),e.s&&(n.fillStyle="#111",n.font=`bold ${10*s}px Arial`,n.textAlign="center",n.textBaseline="middle",n.fillText(e.s,t,i+.5))}function e_(n,e,t,i,s){let r=Fe("#radar canvas"),a=r.getContext("2d"),l=r.width,o=r.height,c=1/(.42+oe(s/45,0,1)*.45);a.fillStyle="#33403a",a.fillRect(0,0,l,o),a.save(),a.translate(l/2,o*.62),a.rotate(t+Math.PI),a.scale(c,c),a.translate(-n,-e),a.imageSmoothingEnabled=!0,dE(n,e),a.drawImage(xa,pm-as,mm-as,2*as,2*as),st.route.length&&(a.strokeStyle="#b36bff",a.lineWidth=6,a.lineJoin="round",a.beginPath(),st.route.forEach((m,g)=>a[g?"lineTo":"moveTo"](m[0],m[1])),a.stroke()),a.restore();let h=Math.cos(t+Math.PI),f=Math.sin(t+Math.PI);for(let m of st.blips){let g=(m.x-n)*c,b=(m.z-e)*c,E=g*h-b*f,S=g*f+b*h,y=m.art!=="laden"&&m.art!=="tram",_=oe(E,-l/2+12,l/2-12),x=oe(S,-o*.62+12,o*.38-12);(_!==E||x!==S)&&!y||gm(a,m,_+l/2,x+o*.62,1.5)}a.save(),a.translate(l/2,o*.62),a.rotate(Gt(t-i)),a.fillStyle="#fff",a.strokeStyle="#000",a.lineWidth=2,a.beginPath(),a.moveTo(0,-13),a.lineTo(9,10),a.lineTo(0,5),a.lineTo(-9,10),a.closePath(),a.fill(),a.stroke(),a.restore();let u=t+Math.PI,p=Math.sin(u)*1,d=-Math.cos(u),v=Math.min((l/2-14)/Math.abs(p||1e-6),(d<0?o*.62-14:o*.38-14)/Math.abs(d||1e-6));a.fillStyle="#0009",a.beginPath(),a.arc(l/2+p*v,o*.62+d*v,12,0,7),a.fill(),a.fillStyle="#fff",a.font="bold 16px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText("N",l/2+p*v,o*.62+d*v+1)}var Ke={x:0,z:0,m:.35},vc={x:0,z:0,h:0};function Mf(n){vc=n,st.karte=!0,Ke.x=n.x,Ke.z=n.z,Ke.m=Math.max(.5,innerWidth/2600),Fe("#kartef").classList.remove("weg"),document.exitPointerLock?.(),_a()}function bf(){st.karte=!1,Fe("#kartef").classList.add("weg")}function _a(){let n=Fe("#kartef canvas"),e=Math.min(devicePixelRatio,2);n.width=innerWidth*e,n.height=innerHeight*e;let t=n.getContext("2d");if(t.scale(e,e),t.fillStyle="#1a2226",t.fillRect(0,0,innerWidth,innerHeight),t.save(),t.translate(innerWidth/2,innerHeight/2),t.scale(Ke.m,Ke.m),t.translate(-Ke.x,-Ke.z),er&&t.drawImage(er,Kv,Jv,er.width/yf,er.height/yf),Ke.m>.55){let r=innerWidth/2/Ke.m,a=innerHeight/2/Ke.m;Qv(t,ff(Ke.x-r,Ke.z-a,Ke.x+r,Ke.z+a),Ke.m)}st.route.length&&(t.strokeStyle="#b36bff",t.lineWidth=6/Ke.m,t.beginPath(),st.route.forEach((r,a)=>t[a?"lineTo":"moveTo"](r[0],r[1])),t.stroke()),t.restore();let i=r=>innerWidth/2+(r-Ke.x)*Ke.m,s=r=>innerHeight/2+(r-Ke.z)*Ke.m;if(Ke.m>.8){t.font="600 12px system-ui",t.textAlign="center",t.fillStyle="#fff",t.strokeStyle="#000c",t.lineWidth=3;let r=new Set;for(let a of ff(Ke.x-innerWidth/2/Ke.m,Ke.z-innerHeight/2/Ke.m,Ke.x+innerWidth/2/Ke.m,Ke.z+innerHeight/2/Ke.m)){let l=Ce.netz.names[a.nm];if(!l||a.c>4||r.has(l)||a.L<40)continue;let o=a.p[a.p.length>>1],c=a.p[(a.p.length>>1)-1],h=i((o[0]+c[0])/2),f=s((o[1]+c[1])/2);if(h<0||f<0||h>innerWidth||f>innerHeight)continue;r.add(l);let u=Math.atan2(o[1]-c[1],o[0]-c[0]);Math.abs(u)>1.57&&(u+=3.1416),t.save(),t.translate(h,f),t.rotate(u),t.strokeText(l,0,4),t.fillText(l,0,4),t.restore()}}for(let r of Ce.laeden){if(Ke.m<.9)break;let a=i(r.x),l=s(r.z);a<0||l<0||a>innerWidth||l>innerHeight||(gm(t,{art:"laden"},a,l,1),Ke.m>1.6&&(t.font="11px system-ui",t.fillStyle="#ffe9ae",t.textAlign="left",t.fillText(r.n,a+7,l)))}for(let r of st.blips)r.art!=="laden"&&gm(t,r,i(r.x),s(r.z),1.2);t.save(),t.translate(i(vc.x),s(vc.z)),t.rotate(Math.PI-vc.h),t.fillStyle="#fff",t.strokeStyle="#000",t.lineWidth=2,t.beginPath(),t.moveTo(0,-12),t.lineTo(8,9),t.lineTo(0,4),t.lineTo(-8,9),t.closePath(),t.fill(),t.stroke(),t.restore()}function ya(n,e,t){st.ziel={x:n,z:e,name:t};let i=st.sp||vc;st.route=Di(i.x,i.z,n,e)}function t_(n){let e=Fe("#tipp");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}var Zv;function Si(n,e="#fff",t=2600){let i=Fe("#gross");i.textContent=n,i.style.color=e,i.classList.add("an"),clearTimeout(Zv),Zv=setTimeout(()=>i.classList.remove("an"),t)}function Ar(n){let e=Fe("#ziel");e.innerHTML!==n&&(e.innerHTML=n),e.classList.toggle("weg",!n)}var Sf=()=>{let n=Fe("#c");try{n.requestPointerLock?.({unadjustedMovement:!0})?.catch?.(()=>n.requestPointerLock?.()?.catch?.(()=>{}))}catch{n.requestPointerLock?.()}};function n_(n){let e=Fe("#c");addEventListener("keydown",d=>{if(d.target.tagName==="INPUT"){d.key==="Enter"&&d.target.id==="adr"&&Fe("#adrz").click();return}let v=d.code;["Space","ArrowUp","ArrowDown","Tab"].includes(v)&&d.preventDefault(),mn[v]||(mn[v]=!0,n.taste(v))}),addEventListener("keyup",d=>{mn[d.code]=!1}),addEventListener("blur",()=>{for(let d in mn)mn[d]=!1;Nt.l=Nt.r=!1}),e.addEventListener("mousedown",d=>{$n||!document.pointerLockElement&&(Sf(),!K.param.has("test"))||(d.button===0&&(Nt.l=!0,n.klick()),d.button===2&&(Nt.r=!0))}),addEventListener("mouseup",d=>{d.button===0&&(Nt.l=!1),d.button===2&&(Nt.r=!1)}),addEventListener("contextmenu",d=>d.preventDefault()),addEventListener("mousemove",d=>{if(document.pointerLockElement){let v=d.movementX,m=d.movementY,g=Math.abs(v)+Math.abs(m);if(performance.now()-t<120||g>260&&g>6*(i+8)){i=Math.min(g,60);return}i=g,Nt.dx+=v,Nt.dy+=m}});let t=0,i=0;document.addEventListener("pointerlockchange",()=>{t=performance.now(),Nt.dx=Nt.dy=0,!document.pointerLockElement&&!st.karte&&!K.shop&&!K.pause&&!$n&&n.pause()}),addEventListener("wheel",d=>{st.karte?s(d.deltaY<0?1.18:1/1.18,d.clientX,d.clientY):n.rad(Math.sign(d.deltaY))},{passive:!0});let s=(d,v,m)=>{let g=Ke.x+(v-innerWidth/2)/Ke.m,b=Ke.z+(m-innerHeight/2)/Ke.m;Ke.m=oe(Ke.m*d,.07,6),Ke.x=g-(v-innerWidth/2)/Ke.m,Ke.z=b-(m-innerHeight/2)/Ke.m,_a()},r=Fe("#kartef canvas"),a=new Map,l=0,o=0;r.addEventListener("pointerdown",d=>{a.set(d.pointerId,[d.clientX,d.clientY]),l=0,o=0,r.setPointerCapture(d.pointerId)}),r.addEventListener("pointermove",d=>{let v=a.get(d.pointerId);if(!v)return;let m=d.clientX-v[0],g=d.clientY-v[1];if(a.set(d.pointerId,[d.clientX,d.clientY]),l+=Math.abs(m)+Math.abs(g),a.size===1)Ke.x-=m/Ke.m,Ke.z-=g/Ke.m,_a();else{let[b,E]=[...a.values()],S=Math.hypot(b[0]-E[0],b[1]-E[1]);o&&s(S/o,(b[0]+E[0])/2,(b[1]+E[1])/2),o=S}});let c=d=>{a.delete(d.pointerId)&&l<6&&d.type==="pointerup"&&(ya(Ke.x+(d.clientX-innerWidth/2)/Ke.m,Ke.z+(d.clientY-innerHeight/2)/Ke.m),Le.klick(),_a())};r.addEventListener("pointerup",c),r.addEventListener("pointercancel",c),Fe("#kzu").onclick=()=>n.karteZu();let h=Fe("#adrl"),f=Fe("#adr"),u=["Allschwil","Basel","Binningen",""],p=d=>{let v=d.trim(),m=-1;u.forEach((_,x)=>{_&&new RegExp("[,\\s]+"+_+"$","i").test(v)&&(m=x,v=v.replace(new RegExp("[,\\s]+"+_+"$","i"),""))});let g=v.toLowerCase().match(/^(.*?)\s*(\d+\w*)?$/);if(!g||!g[1])return;let b=Ce.adr,E=(_,x)=>m<0||b.o[x]===m,S=b.s.map((_,x)=>x).filter(_=>b.s[_].toLowerCase()===g[1]&&E(0,_));if(S.length||(S=b.s.map((_,x)=>x).filter(_=>b.s[_].toLowerCase().startsWith(g[1])&&E(0,_))),!S.length)return;let y=new Set(S);return b.a.find(_=>y.has(_[0])&&(!g[2]||_[1].toLowerCase()===g[2]))||b.a.find(_=>_[0]===S[0])};if(f.oninput=()=>{let d=f.value.toLowerCase();h.innerHTML=d.length>1?Ce.adr.s.map((v,m)=>[v,Ce.adr.o[m]]).filter(([v])=>v.toLowerCase().includes(d)).slice(0,14).map(([v,m])=>`<option>${v}, ${u[m]}</option>`).join(""):""},Fe("#adrz").onclick=()=>{let d=p(f.value);d?(ya(d[2],d[3],Ce.adr.s[d[0]]+" "+d[1]),Ke.x=d[2],Ke.z=d[3],Ke.m=1.8,_a()):(f.value="",f.placeholder="Nicht gefunden")},Fe("#adrs").onclick=()=>{let d=p(f.value),v=d?{x:d[2],z:d[3]}:st.ziel;v&&n.sprung(v.x,v.z)},$n||K.param.has("touch")){document.body.classList.add("touch");let d=Fe("#touch"),v=document.createElement("div");v.id="stick",v.innerHTML="<i></i>",d.append(v);let m=null,g=C=>{let R=v.getBoundingClientRect(),I=(C.clientX-R.left-64)/52,D=(C.clientY-R.top-64)/52,P=Math.hypot(I,D);P>1&&(I/=P,D/=P),va.x=I,va.y=D,v.firstChild.style.transform=`translate(${I*39}px,${D*39}px)`};v.addEventListener("pointerdown",C=>{m=C.pointerId,v.setPointerCapture(m),g(C)}),v.addEventListener("pointermove",C=>{C.pointerId===m&&g(C)});let b=()=>{m=null,va.x=va.y=0,v.firstChild.style.transform=""};v.addEventListener("pointerup",b),v.addEventListener("pointercancel",b);let E=(C,R,I,D,P)=>{let N=document.createElement("button");N.className="tk",N.textContent=C,N.style.right=`calc(${R}px + env(safe-area-inset-right))`,N.style.bottom=I+"px",N.addEventListener("pointerdown",G=>{G.preventDefault(),G.stopPropagation(),P==="l"?(Nt.l=!0,n.klick()):P==="r"?Nt.r=!Nt.r:(mn[D]=!0,n.taste(D))});let U=()=>{P==="l"?Nt.l=!1:P||(mn[D]=!1)};return N.addEventListener("pointerup",U),N.addEventListener("pointercancel",U),d.append(N),N};E("Ein / Aus",20,104,"KeyF"),E("Aktion",20,24,"","l"),E("Sprung",96,24,"Space"),E("Ziel",96,104,"","r"),E("Tempo",172,24,"ShiftLeft"),E("Waffe",172,104,"KeyQ");let S=(C,R,I)=>{let D=E(C,R,0,I);D.style.bottom="auto",D.style.top="14px",D.style.width=D.style.height="50px",D.style.fontSize="11px"};S("Karte",160,"KeyM"),S("EV9",218,"KeyE"),S("Pause",276,"Escape"),S("Kamera",334,"KeyC");let y=null,_,x;e.addEventListener("pointerdown",C=>{y===null&&(y=C.pointerId,_=C.clientX,x=C.clientY)}),e.addEventListener("pointermove",C=>{C.pointerId===y&&(Nt.dx+=(C.clientX-_)*2.3,Nt.dy+=(C.clientY-x)*2.3,_=C.clientX,x=C.clientY)});let w=C=>{C.pointerId===y&&(y=null)};e.addEventListener("pointerup",w),e.addEventListener("pointercancel",w)}}var mE={dorf:[168,-640],linden:[1939,-1343],bach:[1350,-1560],ziegelei:[1180,-800],schiff:[3986,-1543],johanniter:[3760,-2080],dreirosen:[4127,-2800],messe:[4923,-1954],wettstein:[4816,-1525],museum:[4560,-1010],markt:[4024,-1375],bahnhof:[4222,-328],klein:[4354,-3970],hafen:[4330,-4330],claraplatz:[4480,-1808],barfi:[4094,-961],zoo:[3661,-356]},Ro=[{id:"probe",n:"Probefahrt",wer:"Reto",fig:"Male_Adult_11",ort:"dorf",lohn:300,intro:["Reto: Sali! Sch\xF6ner Tag, sch\xF6ner Wagen. Aber f\xE4hrt er auch?","Reto: Dreh eine Runde und hol beim Bachgraben ein Paket f\xFCr mich ab."],s:[{t:"auto",txt:"Steig in den blauen EV9 (E ruft ihn herbei)"},{t:"zu",o:"linden",txt:"Fahr zum Lindenplatz",sag:"Reto am Telefon: L\xE4uft ja wie auf Schienen. Weiter zum Bachgraben."},{t:"zu",o:"bach",txt:"Hol das Paket beim Bachgraben",halt:1,sag:"Paket geladen. Reto wartet im Dorf."},{t:"zu",o:"dorf",txt:"Bring Reto das Paket",halt:1,sag:"Reto: Perfekt, danke! In der Stadt kenne ich noch mehr Leute, die einen guten Fahrer brauchen."}]},{id:"tram",n:"Mit dem 6er",wer:"Fatima",fig:"Female_Adult_03",ort:"dorf",dx:34,lohn:250,intro:["Fatima: Hi! Mein Velo ist weg, vermutlich liegt es irgendwo an der 6er-Linie.","Fatima: Fahr zwei Stationen mit dem Tram und schau aus dem Fenster, ja?"],s:[{t:"tram",n:2,txt:"Fahr mit dem 6er zwei Halte weit"},{t:"zuRelativ",r:90,fuss:1,txt:"Dort vorne! Geh zum Velo",sag:"Fatima am Telefon: Du hast es gefunden? Du bist der Beste!"}]},{id:"rennen",n:"Rheinrunde",wer:"Luca",fig:"Male_Adult_14",ort:"schiff",lohn:900,braucht:"probe",intro:["Luca: Du bist der mit dem EV9? Der ist doch viel zu schwer f\xFCr ein Rennen.","Luca: Zwei Br\xFCcken, einmal rund um den Rhein. Wer zuerst wieder hier ist, kassiert."],s:[{t:"auto",txt:"Steig in ein Auto (E ruft den EV9)"},{t:"rennen",tore:["johanniter","dreirosen","messe","wettstein","museum","schiff"],txt:"Rheinrunde",sag:"Luca: Das gibt es nicht. Zweieinhalb Tonnen und trotzdem vorne!"}]},{id:"dieb",n:"Das gestohlene Bild",wer:"Frau Keller",fig:"Business_Female_02",ort:"museum",lohn:1200,braucht:"probe",intro:["Frau Keller: Mein Bild! Der weisse Wagen dort hat es geladen!","Frau Keller: Halten Sie ihn auf, bevor er am Hafen ist."],s:[{t:"auto",txt:"Schnell in ein Auto (E ruft den EV9)"},{t:"jagd",nach:"hafen",txt:"Ramm den Fluchtwagen, bis er stehen bleibt"},{t:"kampf",n:1,waffe:0,txt:"Der Dieb wehrt sich. Setz ihn ausser Gefecht"},{t:"zu",o:"museum",txt:"Bring das Bild zur\xFCck",halt:1,sag:"Frau Keller: Kein Kratzer im Rahmen! Das haben Sie sich verdient."}]},{id:"hafen",n:"Nachtschicht am Hafen",wer:"Mirko",fig:"Male_Adult_06",ort:"klein",lohn:2500,braucht:"dieb",intro:["Mirko: Da unten am Hafenbecken steht ein Lieferwagen, der uns geh\xF6rt.","Mirko: Leider sehen das ein paar bewaffnete Herren anders. Hier, nimm die Munition."],gabe:1,s:[{t:"zu",o:"hafen",txt:"Fahr zum Hafenbecken",r:45},{t:"kampf",n:5,waffe:1,txt:"Schalte die Bewacher aus"},{t:"wagen",typ:"van",txt:"Steig in den Lieferwagen"},{t:"stern",n:3,txt:"Die Polizei hat mitgeh\xF6rt. H\xE4ng sie ab"},{t:"zu",o:"ziegelei",txt:"Bring den Wagen nach Allschwil",wagen:1,halt:1,sag:"Mirko am Telefon: Sauber. Ab heute kennt man dich in Basel."}]}],Kn={fertig:[],akt:null},wi,Ui;var s_=()=>Kn.fertig,Rr=()=>Kn.akt,wf=n=>{let[e,t]=mE[n],i=Qt(e,t,s=>s.auto&&s.c<=4&&!s.br&&!s.tun,4);return i?{x:i.x,z:i.z,h:i.h,k:i.k}:{x:e,z:t,h:0}};function r_(n,e){wi=n,Kn.fertig=e||[];for(let t of Ro){let i=wf(t.ort),s=(i.k?.w||6)/2+1.7;t.x=i.x-Math.cos(i.h)*s+Math.sin(i.h)*(t.dx||0),t.z=i.z+Math.sin(i.h)*s+Math.cos(i.h)*(t.dx||0),t.h=i.h+Math.PI/2,t.m=To(wi.szene,"#ffd65a"),t.m.scale.set(1,2.6,1),t.m.position.set(t.x,ht(t.x,t.z)-.1,t.z)}Ui=To(wi.szene,"#ffd65a"),Ui.visible=!1}var vm=n=>!Kn.fertig.includes(n.id)&&(!n.braucht||Kn.fertig.includes(n.braucht)),a_=()=>Kn.akt?[]:Ro.filter(vm).map(n=>({x:n.x,z:n.z,f:"#ffd65a",s:n.wer[0]})),_m=(n,e)=>!Kn.akt&&Ro.find(t=>vm(t)&&Math.hypot(t.x-n,t.z-e)<3),ym=[],Ma=0;function o_(...n){ym.push(...n),Ma<=0&&l_()}function l_(){let n=ym.shift(),e=Fe("#rede");if(!n){e.classList.add("weg"),Ma=0;return}let t=n.indexOf(": ");e.innerHTML="<b></b><span></span>",e.children[0].textContent=t>0&&t<24?n.slice(0,t):"",e.children[1].textContent=t>0&&t<24?n.slice(t+2):n,e.classList.remove("weg"),Ma=1.8+n.length*.055}function Mm(n){Kn.akt={m:n,i:-1,d:{},autos:[],feinde:[]},Le.gut(),Si(n.n,"#ffd65a",2200),ym=[],Ma=0,o_(...n.intro),n.gabe&&wi.munition(),tr()}var Ef=(n,e,t=4,i)=>{Ui.visible=!0,Ui.scale.set(t,5,t),Ui.position.set(n,(i??ht(n,e))-.2,e),ya(n,e,"")};function tr(){let n=Kn.akt,e=n.m.s[n.i];e?.sag&&o_(e.sag),n.i++;let t=n.m.s[n.i],i=n.d={t:0};if(Ui.visible=!1,st.ziel=null,st.route=[],!t)return nr(!0);let s=wi.S;if(e&&Le.geld(),t.t==="zu"){let r=wf(t.o);i.x=r.x,i.z=r.z,i.r=t.r||6,Ef(r.x,r.z,Math.min(i.r,6))}if(t.t==="zuRelativ"){let r=Math.random()*6.28,a=Qt(s.x+Math.cos(r)*t.r,s.z+Math.sin(r)*t.r,l=>l.c>=2&&l.c<=4&&!l.br,3);i.x=a.x,i.z=a.z,i.r=3,Ef(a.x,a.z,2)}if(t.t==="tram"&&(i.von=null,i.zahl=0,Ao("6",s.x,s.z,!0)),t.t==="rennen"){i.tore=t.tore.map(wf),i.k=0;let r=s.auto||s,a=r.h;["#d8232a","#f2f2f0"].forEach((l,o)=>{let c=Qt(r.x-Math.sin(a)*(9+o*8),r.z-Math.cos(a)*(9+o*8),u=>u.auto,3),h=Di(c.x,c.z,i.tore[0].x,i.tore[0].z).find(u=>Math.hypot(u[0]-c.x,u[1]-c.z)>6),f=Js(o?"kombi":"hatch",c.x,c.z,h?Math.atan2(h[0]-c.x,h[1]-c.z):c.h,{c:l,art:"rivale",behalten:!0});f.k=0,f.takt=.9+o*.06,n.autos.push(f)}),i.start=3.4,c_(i)}if(t.t==="jagd"){let r=Qt(n.m.x+45,n.m.z,o=>o.auto&&o.c<=4,4),a=wf(t.nach),l=Di(r.x,r.z,a.x,a.z).find(o=>Math.hypot(o[0]-r.x,o[1]-r.z)>6);i.auto=Js("kombi",r.x,r.z,l?Math.atan2(l[0]-r.x,l[1]-r.z):r.h,{c:"#f4f5f4",art:"rivale",behalten:!0}),i.z=a,i.los=0,n.autos.push(i.auto)}if(t.t==="kampf"){let r=n.flucht||s.auto||s;for(let a=0;a<t.n;a++){let l=a*2.4+1,o=t.n>1?16+a*4:3,c=new ii(Zn(["Male_Adult_04","Male_Adult_12","Male_Adult_17","Male_Adult_01"]));Object.assign(c,{art:"gegner",x:r.x+Math.cos(l)*o,z:r.z+Math.sin(l)*o,v:0,waffe:t.waffe,schuss:1.5+Math.random()*2,leben:100,geld:40});let h=Qt(c.x,c.z,()=>!0,2);Sr(c.x,c.z)&&h&&h.d>12&&(c.x=h.x,c.z=h.z),c.y=ht(c.x,c.z,r.y+1),t.waffe&&(c.pist=Eo()),Vt.push(c),n.feinde.push(c)}if(t.n>1){let a=Qt(r.x,r.z,l=>l.auto,3);n.wagen=Js("van",a.x,a.z,a.h,{c:"#2b3138",behalten:!0}),n.autos.push(n.wagen)}}t.t==="stern"&&wi.sterne(t.n)}var c_=n=>{let e=n.tore[n.k];Ef(e.x,e.z,5)};function nr(n,e){let t=Kn.akt;if(t){Kn.akt=null,Ui.visible=!1,st.ziel=null,st.route=[],Ar("");for(let i of t.autos)i.behalten=!1,i.art==="rivale"&&(i.art="park");for(let i of t.feinde)i.art==="gegner"&&(i.art="passantAlt",i.weg(),Vt.splice(Vt.indexOf(i),1));n?(Kn.fertig.push(t.m.id),K.geld+=t.m.lohn,Le.gut(),Si("Geschafft  +"+t.m.lohn+" Fr.","#8fd694",3200)):(Le.schlecht(),Si(e||"Gescheitert","#ff5147",2600)),wi.speichern()}}var Cn=new z,Ss=new z,xm=new z,i_=new z(0,1,0);function h_(n){Ma>0&&(Ma-=n)<=0&&l_();let e=wi.S,t=e.x,i=e.z;for(let o of Ro){let c=vm(o)&&!Kn.akt,h=Math.hypot(o.x-t,o.z-i);if(o.m.visible=c&&h<400,(c||Kn.akt?.m===o)&&h<90&&!K.innen){o.f||(o.f=new ii(o.fig),Object.assign(o.f,{art:"fest",x:o.x,z:o.z,h:o.h,leben:1e9}),Vt.push(o.f)),o.f.y=ht(o.x,o.z);let f=h<7?Math.atan2(t-o.x,i-o.z):o.h;o.f.h=Gt(o.f.h+Gt(f-o.f.h)*(1-Math.exp(-5*n))),o.f.spiel(h<6&&Ma>0?"red":"steh",.4)}else if(o.f&&h>110){o.f.weg();let f=Vt.indexOf(o.f);f>=0&&Vt.splice(f,1),o.f=null}}let s=Kn.akt;if(!s)return!1;let r=s.m.s[s.i],a=s.d;a.t+=n,Ui.rotation.y+=n;let l=r.txt;if(s.wagen&&s.wagen.wrack)return nr(!1,"Der Lieferwagen ist zerst\xF6rt"),!0;if(r.t==="auto"&&e.zust==="auto")tr();else if(r.t==="zu"||r.t==="zuRelativ"){let o=Math.hypot(a.x-t,a.z-i),c=e.auto?Math.abs(js(e.auto)):0;r.wagen&&e.auto!==s.wagen?l="Steig wieder in den Lieferwagen":o<a.r+(e.auto?2:0)&&(!r.fuss||!e.auto)&&(!r.halt||c<2.5?tr():l="Halt an")}else if(r.t==="tram")if(e.zust!=="tram"){a.von=null;let o=Ce.halte.filter(c=>c.L.has("6")).reduce((c,h)=>!c||Math.hypot(h.x-t,h.z-i)<Math.hypot(c.x-t,c.z-i)?h:c,null);if(a.zahl>=r.n)return tr(),!0;o&&st.ziel===null&&a.t>1&&Ef(o.x,o.z,1.5),l="Warte beim Halt "+(o?.n||"")+" auf den 6er und steig ein (F)",a.t>14&&(a.t=2,Ao("6",t,i))}else Ui.visible=!1,a.von===null&&(a.von=e.tram.letzter,st.ziel=null,st.route=[]),e.tram.letzter!==a.von&&(a.von=e.tram.letzter,a.zahl++),l=a.zahl>=r.n?"Steig aus, sobald die T\xFCren offen sind (F)":`Noch ${r.n-a.zahl} Halt${r.n-a.zahl>1?"e":""}`;else if(r.t==="rennen"){if(a.start>0){let h=Math.ceil(a.start);a.start-=n,e.auto&&(e.auto.vx=e.auto.vz=0),h!==a.kk&&(a.kk=h,Si(h>3?"3":String(h),"#fff",700),Le.piep(700,.2,.15)),a.start<=0&&(Si("Los!","#8fd694",900),Le.piep(1400,.4,.18))}else for(let h of s.autos){if(h.wrack||h.ziel)continue;let f=a.tore[h.k],u=Math.hypot(f.x-h.x,f.z-h.z),p=h.k>a.k||h.k===a.k&&u<Math.hypot(f.x-t,f.z-i)-60;h.lim=(p?15:21)*h.takt,Qp(h,n,a.tore,h.lim),u<15&&(h.k++,h.k>=a.tore.length&&(h.ziel=!0))}let o=a.tore[a.k];if(Math.hypot(o.x-t,o.z-i)<10){if(a.k++,Le.geld(),a.k>=a.tore.length)return s.autos.some(h=>h.ziel)?(nr(!1,"Luca war schneller"),!0):(tr(),!0);c_(a)}let c=1+s.autos.filter(h=>h.k>a.k||h.k===a.k&&!h.wrack&&Math.hypot(o.x-h.x,o.z-h.z)<Math.hypot(o.x-t,o.z-i)).length;l=`Tor ${a.k+1} von ${a.tore.length}, Platz ${c} von 3`}else if(r.t==="jagd"){let o=a.auto,c=Math.hypot(o.x-t,o.z-i);if(st.ziel={x:o.x,z:o.z},o.leben=Math.max(o.leben,12),o.brennt=0,e.auto&&c<70&&(a.los=1),a.los&&o.leben>45?(o.lim=oe(24-(c-25)*.12,12,23),Qp(o,n,[a.z],o.lim)):bs(o,0,0,!0,n),c>420&&a.los)return nr(!1,"Der Dieb ist entkommen"),!0;if(Math.hypot(o.x-a.z.x,o.z-a.z.z)<25)return nr(!1,"Der Dieb hat den Hafen erreicht"),!0;if(o.leben<=45&&Math.abs(js(o))<1.5)return s.flucht=o,tr(),!0;l+=` (${Math.round(oe((o.leben-45)/55,0,1)*100)} %)`}else if(r.t==="kampf"){let o=s.feinde.filter(c=>!c.tot);if(!o.length)return tr(),!0;if(r.n>1&&(l+=`: noch ${o.length}`),o.every(c=>Math.hypot(c.x-t,c.z-i)>160))return nr(!1,"Zu weit weg"),!0}else if(r.t==="wagen"){if(Ui.visible=!0,Ui.scale.set(2.6,5,2.6),Ui.position.set(s.wagen.x,s.wagen.y-.2,s.wagen.z),st.ziel={x:s.wagen.x,z:s.wagen.z},e.auto===s.wagen)return tr(),!0}else if(r.t==="stern"&&wi.stern()===0&&a.t>2)return tr(),!0;return gE(n,s),Kn.akt&&Ar(`<b>${s.m.n}:</b> ${l}`),!0}function gE(n,e){let t=wi.S;for(let i of e.feinde){if(i.tot||i.art!=="gegner")continue;let s=t.x-i.x,r=t.z-i.z,a=Math.hypot(s,r);i.bereit&&i.pist&&!i.pd&&(i.pd=1,i.b.R_Hand.add(i.pist),i.pist.position.set(.09,0,.03),i.pist.rotation.set(0,1.57,-1.57));let l=i.wach||=a<45||i.leben<100,o=l&&i.waffe&&a<32&&t.zust!=="tot";i.h=l?Gt(i.h+Gt(Math.atan2(s,r)-i.h)*(1-Math.exp(-8*n))):i.h;let c=!l||t.zust==="tot"?0:i.waffe?a>18?2.9:a<7?0:Math.sin(K.t*.7+i.t)>.3?1.2:0:a>1.15?4.2:0;i.v=wt(i.v,c,7,n);let h=i.x,f=i.z;if(i.v>.05&&pa(i,Math.sin(i.h)*i.v,Math.cos(i.h)*i.v,n),i.vi=wt(i.vi||0,Math.hypot(i.x-h,i.z-f)/Math.max(n,.001),8,n),i.y=wt(i.y,ht(i.x,i.z,i.y+.4),14,n),i.lauf(i.vi),i.schlag=(i.schlag||0)-n,i.nach=()=>{if(i.b){if(o)Cn.set(t.x-i.x,t.y-i.y-.3,t.z-i.z).normalize(),i.zeig("R_UpperArm",Cn),i.zeig("R_Forearm",Cn),i.zeig("L_UpperArm",Ss.copy(Cn).applyAxisAngle(i_,-.5)),i.zeig("L_Forearm",Ss.copy(Cn).applyAxisAngle(i_,.35));else if(i.schlag>0){let u=Math.sin((1-i.schlag/.4)*Math.PI);Cn.set(Math.sin(i.h),0,Math.cos(i.h)),i.zeig("R_UpperArm",Cn,u),i.zeig("R_Forearm",Cn,u)}}},!!l)if(i.schuss-=n,o&&i.schuss<0){i.schuss=1+Math.random()*1.4,Cn.set(i.x,i.y+1.45,i.z),Ss.set(t.x-Cn.x,t.y+1.1-Cn.y,t.z-Cn.z).normalize();let u=.045+Math.min(.05,t.v*.008);Ss.x+=(Math.random()-.5)*u*2,Ss.y+=(Math.random()-.5)*u,Ss.z+=(Math.random()-.5)*u*2,Ss.normalize(),Cn.addScaledVector(Ss,.8);let p=wi.trefferLinie(Cn,Ss,60,!1);xm.copy(Cn).addScaledVector(Ss,p.d),en.blitz(Cn.x,Cn.y,Cn.z),en.spur(Cn,xm),Le.schuss(i.x,i.z),wi.einschlag(p,xm,8,!0)}else!i.waffe&&a<1.4&&i.schuss<0&&t.zust==="fuss"&&(i.schuss=1.1,i.schlag=.4,Le.schlag(i.x,i.z),wi.treffer(9,"schlag"))}}var Tf=new He,bm=new He,Sm=new z,Af=new z,Bi=new z,wm=[new z,new z,new z,new z],Em=[new z,new z,new z,new z],Co=[new z,new z,new z,new z,new z,new z,new z,new z],ir=2,xE=.1,Rf=class extends ea{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(ir+1).fill(0),this._cascadeData=[],this._viewportCount=ir,this._frameExtents.set(2,1);for(let e=0;e<ir;e++)this._cameras.push(new Ji),this._matrices.push(new He),this._frustums.push(new fs),this._cascadeData.push(new Rt);for(;this._viewports.length<ir;)this._viewports.push(new Rt)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let i=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),s=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let m=0;m<ir;m++)this._viewports[m].set(m+i,s,1-2*i,1-2*s);let r=this.mapSize.x*(1-2*i),a=this.mapSize.y*(1-2*s),l=Math.min(r,a),o=this.camera,c=t.near,h=Math.max(c+1e-6,Math.min(o.far,t.far)),f=this._cascadeSplits;f[0]=c;for(let m=1;m<ir;m++){let g=m/ir,b=c+(h-c)*g,E=c>0?c*Math.pow(h/c,g):b;f[m]=(b+E)*.5}f[ir]=h,Sm.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Af.set(0,1,0),Math.abs(Af.dot(Sm))>.99&&Af.set(0,0,1),Tf.lookAt(Bi.set(0,0,0),Sm,Af),bm.copy(Tf).transpose().multiply(t.matrixWorld);let u=t.reversedDepth?1:t.coordinateSystem===pr?0:-1,p=t.projectionMatrixInverse,d=-1/0;for(let m=0;m<4;m++){let g=m===0||m===1?1:-1,b=m===0||m===3?1:-1,E=wm[m].set(g,b,u).applyMatrix4(p),S=Em[m];t.isPerspectiveCamera===!0?S.copy(E).multiplyScalar(h/c):S.set(E.x,E.y,-h),E.applyMatrix4(bm),S.applyMatrix4(bm),d=Math.max(d,E.z,S.z)}d+=h;let v=o.near;for(let m=0;m<ir;m++){let g=m===0?f[0]:this._cascadeData[m-1].z,b=f[m+1],E=b-xE*(b-f[m]);this._cascadeData[m].set(m===0?-1e10:g,b,E,0);let S=(g-c)/(h-c),y=(b-c)/(h-c);Bi.set(0,0,0);for(let R=0;R<4;R++)Co[R*2].lerpVectors(wm[R],Em[R],S),Co[R*2+1].lerpVectors(wm[R],Em[R],y),Bi.add(Co[R*2]).add(Co[R*2+1]);Bi.multiplyScalar(1/8);let _=0,x=1/0;for(let R=0;R<8;R++)_=Math.max(_,Co[R].distanceToSquared(Bi)),x=Math.min(x,Co[R].z);let w=Math.sqrt(_);if(l>1){w/=1-1/l;let R=2*w/r,I=2*w/a;Bi.x=Math.round(Bi.x/R)*R,Bi.y=Math.round(Bi.y/I)*I}Bi.z=d+v,Bi.applyMatrix4(Tf);let C=this._cameras[m];C.position.copy(Bi),C.quaternion.setFromRotationMatrix(Tf),C.left=-w,C.right=w,C.top=w,C.bottom=-w,C.near=v,C.far=d-x+2*v,C.coordinateSystem=o.coordinateSystem,C._reversedDepth=o.reversedDepth,C.updateProjectionMatrix(),C.updateMatrixWorld(),this._updateMatrix(C,this._matrices[m],this._frustums[m],this._viewports[m])}}};var Cf=class extends Us{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.shadow=new Rf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};var Io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vE=new Ji(-1,1,1,-1,0,1),Tm=class extends lt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}},_E=new Tm,Cr=class{constructor(e){this._mesh=new qe(_E,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Po=class extends Ei{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gs.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _c=class extends Ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},If=class extends Ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ie);this._width=i.width,this._height=i.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Po(Io),this.copyPass.material.blending=Bs,this.timer=new Dl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let l=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}_c!==void 0&&(a instanceof _c?i=!0:a instanceof If&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lf=class extends Ei{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var u_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Lo=class n extends Ei{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:Mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new rn(r,a,{type:Mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new rn(r,a,{type:Mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let l=u_;this.highPassUniforms=Gs.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gs.clone(Io.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,premultipliedAlpha:!0,blending:na,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new Cr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let l=t[a],o=a+1<e?t[a+1]:0,c=l+o;s.push((a*l+(a+1)*o)/c),r.push(c)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Lo.BlurDirectionX=new ie(1,0);Lo.BlurDirectionY=new ie(0,1);var yc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var zf=class extends Ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gs.clone(yc.uniforms),this.material=new io({name:yc.name,uniforms:this.uniforms,vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader}),this._fsQuad=new Cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xe={},ci=new z,f_=(n,e,t)=>new on({side:kn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!t,uniforms:{tTag:{value:n},tAb:{value:e},wTag:{value:1},wAb:{value:0},wNa:{value:0},dT:{value:0},dA:{value:0},grau:{value:0},sonne:{value:new z(0,1,0)},hell:{value:1},farbe:{value:new z(1,1,1)}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tTag,tAb; uniform float wTag,wAb,wNa,dT,dA,grau,hell; uniform vec3 sonne,farbe; varying vec3 d;
  vec3 hol(sampler2D t,float a,float v,float sk){ vec2 u=vec2(fract(a),v); vec2 dx=dFdx(d.xz),dy=dFdy(d.xz); return textureLod(t,u,0.).rgb; }
  void main(){ vec3 n=normalize(d); float a=atan(n.z,n.x)/6.2831853, el=asin(clamp(n.y,-1.,1.)); float v=.5-el/3.14159265; ${t?"vec2 q=vec2(1.,1.);":"v=clamp(v*2048./1064.,0.,.995);"}
    vec3 t=hol(tTag,a+dT,v,1.), b=hol(tAb,a+dA,v,1.); ${t?"t=mix(vec3(dot(t,vec3(.3,.5,.2))),t,.62)*vec3(1.04,1.,.95);":""} ${t?"":"t=t*t*1.15; b=b*b*1.1; t=t/max(1.-.0*t,.2);"}
    float h=clamp(n.y,0.,1.); vec3 nacht=mix(vec3(.022,.03,.055),vec3(.004,.007,.02),pow(h,.45));
    vec3 c=t*wTag+b*wAb+nacht*wNa; c=mix(c,vec3(dot(c,vec3(.33)))*vec3(.8,.85,.95),grau);
    ${t?"if(n.y<0.) c=mix(c,vec3(.17,.17,.13)*(wTag+.4*wAb+.03*wNa),smoothstep(0.,-.12,n.y));":"float s=dot(n,sonne); c+=farbe*(smoothstep(.99985,.99995,s)*18.+pow(max(s,0.),900.)*1.2+pow(max(s,0.),40.)*.1)*(1.-grau); if(n.y<0.) c=mix(c,c*vec3(.75,.77,.76),smoothstep(0.,-.1,n.y));"}
    gl_FragColor=vec4(max(c,0.)*hell,1.); ${t?"":`
#include <colorspace_fragment>
`} }`});async function d_(n){let e=await Li(`data/m/${n}.env`),t=new mi(new Uint16Array(e),256,128,Fn,Mn);return t.minFilter=t.magFilter=dn,t.wrapS=Yi,t.needsUpdate=!0,t}async function p_(n,e,t){let i=t||await Li("data/m/info.json","json"),s=v=>new Promise(m=>xs(`data/m/${v}.webp`,m,{sofort:!0,wrap:!0,srgb:!1})),[r,a,l,o]=await Promise.all([s("tag"),s("abend"),d_("tag"),d_("abend")]);Xe.inf=i;let c=new Zr(1,48,32);Xe.kuppel=new qe(c,f_(r,a,!1)),Xe.kuppel.scale.setScalar(9e3),Xe.kuppel.frustumCulled=!1,Xe.kuppel.renderOrder=-10,e.add(Xe.kuppel),Xe.szene=new us,Xe.kE=new qe(c,f_(l,o,!0)),Xe.kE.scale.setScalar(50),Xe.szene.add(Xe.kE);let h=Xe.sonne=new Cf(16777215,3);h.castShadow=!0,h.shadow.mapSize.set(le.schatten,le.schatten),h.shadow.camera.far=le.schattenWeit,h.shadow.bias=-25e-5,h.shadow.normalBias=.05,h.shadow.radius=2,e.add(h),Xe.hemi=new Qr(12571886,7039570,.35),e.add(Xe.hemi),e.fog=new rl(12110040,le.nebel),Xe.pm=new uo(n),Xe.envZeit=-9;let f=900,u=new Float32Array(f*3);for(let v=0;v<f;v++)ci.randomDirection(),ci.y=Math.abs(ci.y)*.98+.02,ci.normalize().multiplyScalar(7e3),u.set([ci.x,ci.y,ci.z],v*3);Xe.sterne=new Yr(new lt().setAttribute("position",new ut(u,3)),new Qa({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),Xe.sterne.frustumCulled=!1,e.add(Xe.sterne);let p=le.name==="tief"?900:3200,d=new Float32Array(p*6);for(let v=0;v<p;v++){let m=Math.random()*40,g=Math.random()*18,b=Math.random()*40;d.set([m,g,b,m,g+.55,b],v*6)}Xe.regen=new qr(new lt().setAttribute("position",new ut(d,3)),new on({transparent:!0,depthWrite:!1,uniforms:{z:xt.zeit,c:{value:new z},a:{value:0}},vertexShader:"uniform float z; uniform vec3 c; void main(){ vec3 p=position; p.y=mod(p.y-z*13.,18.); vec3 b=vec3(mod(p.x-c.x,40.)-20.,p.y-7.,mod(p.z-c.z,40.)-20.); gl_Position=projectionMatrix*viewMatrix*vec4(b+c,1.); }",fragmentShader:"uniform float a; void main(){ gl_FragColor=vec4(.75,.82,.9,a*.32); }"})),Xe.regen.frustumCulled=!1,Xe.regen.visible=!1,e.add(Xe.regen)}function m_(n,e,t,i){let s=K.zeit,r=(s-13.2)/24*Math.PI*2,a=.33,l=.83,o=Math.asin(Math.sin(l)*Math.sin(a)+Math.cos(l)*Math.cos(a)*Math.cos(r)),c=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(l)-Math.tan(a)*Math.cos(l));ci.set(-Math.sin(c)*Math.cos(o),Math.sin(o),Math.cos(c)*Math.cos(o));let h=ci.y,f=Qi(-.08,.16,h),u=1-Qi(-.1,.1,h),p=K.regen;xt.nacht.value=u,Xe.tag=f;let d=Math.atan2(ci.z,ci.x)/(2*Math.PI),v=Qi(.12,.42,h),m=(1-v)*Qi(-.16,.05,h),g=1-Qi(-.14,.02,h);xt.sonne.value.copy(ci);for(let y of[Xe.kuppel,Xe.kE]){let _=y.material.uniforms;_.wTag.value=v,_.wAb.value=m,_.wNa.value=g,_.dT.value=Xe.inf.tag.sonne[0]-d,_.dA.value=Xe.inf.abend.sonne[0]-d,_.grau.value=p*.9,_.hell.value=1-p*.35,_.sonne.value.copy(ci)}Xe.kuppel.position.copy(t.position),Xe.sterne.position.copy(t.position),Xe.sterne.material.opacity=u*.9*(1-p);let b=Xe.sonne;h>-.03?(b.position.copy(ci),b.position.y<.05&&(b.position.y=.05),b.color.setRGB(1,Ge(.6,.94,Qi(0,.45,h)),Ge(.3,.84,Qi(0,.5,h))),b.intensity=Ge(0,4.4,Qi(-.03,.22,h))*(1-p*.82)):(b.position.set(.35,.75,-.4),b.color.setRGB(.55,.68,1),b.intensity=1*u*(1-p*.6)),Xe.kuppel.material.uniforms.farbe.value.set(b.color.r,b.color.g,b.color.b).multiplyScalar(Qi(-.03,.03,h)),Xe.hemi.intensity=Ge(.45,.18,f),Xe.hemi.color.setRGB(Ge(.3,.75,f),Ge(.42,.84,f),Ge(.75,.95,f));let E=Qi(.3,0,Math.abs(h))*(1-p);if(e.fog.color.setRGB(Ge(.012,Ge(.5,.74,E),f),Ge(.018,Ge(.63,.56,E),f),Ge(.04,Ge(.8,.5,E),f)).multiplyScalar(Ge(1,.62,p)),e.fog.density=le.nebel*Ge(1,3.4,p),Xe.regen.visible=p>.05&&!K.innen,Xe.regen.material.uniforms.a.value=p,Xe.regen.material.uniforms.c.value.copy(t.position),xt.nass.value=Ge(xt.nass.value,p>.1?1:0,Math.min(1,n*.15)),Math.abs(s-Xe.envZeit)>.25||Math.abs(p-(Xe.envR??-1))>.15){Xe.envZeit=s,Xe.envR=p;let y=Xe.env;Xe.env=Xe.pm.fromScene(Xe.szene,0,.1,100),e.environment=Xe.env.texture,y?.dispose()}e.environmentIntensity=Ge(1.1,1,f)*Ge(1,.8,p),i.toneMappingExposure=Ge(1.15,.92,f);let S=globalThis.__d;S&&(e.environmentIntensity*=S.env??1,i.toneMappingExposure*=S.exp??1,b.intensity*=S.sun??1,Xe.hemi.intensity*=S.hemi??1,e.fog.density*=S.dicht??1)}function g_(n,e,t){if(!le.bloom)return null;let i=new rn(innerWidth,innerHeight,{type:Mn,samples:le.msaa}),s=new Pf(n,i);s.addPass(new Lf(e,t));let r=[];return le.ao&&r.push(import("three/addons/postprocessing/GTAOPass.js").then(({GTAOPass:a})=>{let l=new a(e,t,innerWidth,innerHeight);l.updateGtaoMaterial({radius:.6,distanceExponent:1.4,thickness:1,scale:1.2,samples:10}),l.blendIntensity=.85,s.insertPass(l,1)}).catch(()=>{})),s.addPass(Xe.bloom=new Lo(new ie(innerWidth/2,innerHeight/2),.12,.5,2.2)),s.addPass(new zf),s.addPass(Xe.farb=new Po({uniforms:{tDiffuse:{value:null},tot:{value:0},treff:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float tot,treff; varying vec2 v; void main(){ vec3 c=texture2D(tDiffuse,v).rgb; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.09-tot); c=mix(c,c*c*(3.-2.*c),.22); float d=distance(v,vec2(.5)); c*=1.-.32*smoothstep(.45,.85,d); c=mix(c,vec3(.55,.02,.02),treff*smoothstep(.25,.8,d)); gl_FragColor=vec4(c,1.); }"})),s}var yE={bakery:["B\xE4ckerei","theke",[["Gipfeli",2,12],["Sandwich",8,35],["Kaffee",5,15]]],supermarket:["Supermarkt","markt",[["Rivella",2,12],["Bircherm\xFCesli",5,30],["Cervelat",3,22]]],convenience:["Laden","markt",[["Eistee",3,12],["Sandwich",7,32]]],restaurant:["Restaurant","gast",[["Cordon bleu",32,100],["R\xF6sti",19,70],["Mineral",5,10]]],cafe:["Caf\xE9","gast",[["Kaffee",5,15],["Kuchen",7,30]]],bar:["Bar","gast",[["Ueli Bier",6,10],["N\xFCssli",4,8]]],imbiss:["Imbiss","theke",[["D\xF6ner",11,60],["Pommes",7,35]]],apotheke:["Apotheke","theke",[["Verband",15,60],["Schmerzmittel",9,40]]],hairdresser:["Coiffeur","coiffeur",[["Haarschnitt",45,20]]],bank:["Bank","bank",[]],butcher:["Metzgerei","theke",[["Fleischk\xE4se",6,40],["Landj\xE4ger",4,20]]],kiosk:["Kiosk","markt",[["K\xE4gi fret",2,10],["Energydrink",4,20]]],sports:["Sport","markt",[["Schutzweste",250,0,"weste"],["Pistole + 60 Schuss",400,0,"pistole"],["Munition (60)",60,0,"muni"]]],hardware:["Fachgesch\xE4ft","markt",[["MP + 120 Schuss",900,0,"mp"],["Munition (60)",60,0,"muni"]]],car:["Garage","garage",[["Auto reparieren",120,0,"repariere"]]]},Nf=n=>yE[n]||["Laden","markt",[["Kleinigkeit",5,5]]],gn=(n,e=.7,t=0)=>new at({color:n,roughness:e,metalness:t}),zo,ft={figuren:[],x:0,z:0},y_=(n,e,t="#23282b",i=512,s=128)=>Rn(An(i,s,r=>{r.fillStyle=t,r.fillRect(0,0,i,s),r.fillStyle="#fff",r.font=`bold ${e?58:66}px Arial`,r.textAlign="center",r.textBaseline="middle",zu(r,n,i/2,e?s*.4:s/2+3,i-40),e&&(r.font="28px Arial",r.globalAlpha=.75,r.fillText(e,i/2,s*.8))}));function M_(n,e){Am();let[t,i,s]=Nf(e.a),r=new sn,a=Vs(Math.abs(e.x*13+e.z*7)|0),l=i==="markt"&&e.a==="supermarket"?20:9+a()*3,o=i==="markt"&&e.a==="supermarket"?16:7.5+a()*2.5,c=3.1;zo=r;let h=[],f=a()*360,u=gn(new Ae().setHSL(f/360,.12,.82),.95),p=new Ae().setHSL(f/360,.32,.3),d=(I,D,P,N,U,G,H,J)=>{let k=new qe(new kt(I,D,P),H);return k.position.set(N,U,G),k.castShadow=k.receiveShadow=!0,r.add(k),J&&h.push([N-I/2,N+I/2,G-P/2,G+P/2]),k},v=Rn(An(512,512,I=>{I.fillStyle="#8d8a83",I.fillRect(0,0,512,512);let D=i==="gast"||i==="coiffeur";for(let P=0;P<8;P++)for(let N=0;N<8;N++){let U=a()*14;I.fillStyle=D?`rgb(${138+U*2},${100+U*1.5},${64+U})`:`rgb(${188+U},${186+U},${180+U})`,D?I.fillRect(P*64,0,63,512):I.fillRect(P*64,N*64,63,63)}}));v.wrapS=v.wrapT=Yi,v.repeat.set(l/4,o/4),d(l,.1,o,0,-.05,0,new at({map:v,roughness:.35})),d(l,.1,o,0,c+.05,0,gn("#f1efe9",.95)).castShadow=!1;for(let[I,D,P,N]of[[l,.1,0,-o/2],[.1,o,-l/2,0],[.1,o,l/2,0]])d(I,c,D,P,c/2,N,u);let m=new at({color:12375260,emissive:11127e3,emissiveIntensity:.75,roughness:.1});d(l,.5,.1,0,.25,o/2,u),d(l,.6,.1,0,c-.3,o/2,u);for(let I of[1,-1])d(l/2-.75,2,.04,I*(l/4+.37),1.5,o/2,m);d(1.4,2.5,.05,0,1.25,o/2-.02,new at({color:2830902,roughness:.3,metalness:.5})),d(1.1,2.1,.06,0,1.2,o/2-.03,m);let g=new qe(new yn(Math.min(5,l*.55),1),new at({map:y_(e.n||t,t,"#"+p.getHexString()),roughness:.5}));g.position.set(0,2.55,-o/2+.07),r.add(g);let b=["#9c5148","#c9a458","#6f8a6c","#61788f","#8d7a94","#ddd3bd","#b98458","#5a5551","#eee8da","#cfd4cf","#a8885e","#e3d6b5"],E=[],S=(I,D,P,N,U=1.9)=>{let G=new sn,H=gn("#c9cbc8",.5,.3),J=(q,ne,ce,Ue,$,pe,Ie)=>{let ke=new qe(new kt(q,ne,ce),Ie);ke.position.set(Ue,$,pe),ke.castShadow=ke.receiveShadow=!0,G.add(ke)};J(P,U,.06,0,U/2,0,H);for(let q=0;q<4;q++)J(P,.03,.8,0,.15+q*U/4.3,0,H);G.position.set(I,0,D),G.rotation.y=N,r.add(G);for(let q=0;q<4;q++)for(let ne of[1,-1])for(let ce=-P/2+.12;ce<P/2-.05;ce+=.16){let Ue=.16+a()*.14;E.push([I+Math.cos(N)*ce+Math.sin(N)*ne*.22,.17+q*U/4.3+Ue/2,D-Math.sin(N)*ce+Math.cos(N)*ne*.22,Ue,N,b[a()*12|0]])}let k=Math.abs(Math.cos(N))>.5;h.push(k?[I-P/2,I+P/2,D-.42,D+.42]:[I-.42,I+.42,D-P/2,D+P/2])},y=(I,D,P=gn(p,.5))=>{d(I,1,.7,0,.5,D,P,1),d(I+.1,.05,.8,0,1.03,D,gn("#ded9cd",.3));let N=d(I*.6,.4,.5,-I*.15,1.25,D,new at({color:13624554,transparent:!0,opacity:.25,roughness:.05}));N.castShadow=!1;for(let U=0;U<10;U++){let G=new qe(new Zr(.07,8,6),gn(e.a==="butcher"?"#9c4038":e.a==="apotheke"?"#e9f0ee":"#c98b45",.8));G.scale.set(1.5,.7,1),G.position.set(-I*.4+U*I*.055,1.12,D),r.add(G)}d(.4,.3,.3,I*.35,1.2,D,gn("#222",.4))},_=[0,-o/2+1];if(i==="markt"){let I=e.a==="supermarket";for(let D=0;D<(I?5:2);D++)S(I?-6.5+D*2.9:-1.6+D*3.2,I?-2:-.2,I?8:3.6,Math.PI/2);S(-l/2+.5,0,o-2,Math.PI/2),d(2.2,1,.7,l/2-2,.5,o/2-2.4,gn(p,.5),1),_[0]=l/2-2,_[1]=o/2-3.3}else if(i==="theke")y(l*.62,-o/2+2),S(0,-o/2+.45,l*.6,0,2),d(.7,.75,.7,-l/2+1.2,.37,1.5,gn("#8a6a4a"),1),_[1]=-o/2+1.35;else if(i==="gast"){d(l*.5,1.1,.6,-l*.2,.55,-o/2+1.7,gn("#4b3423",.5),1),S(-l*.2,-o/2+.45,l*.45,0,2.1),_[0]=-l*.2;for(let I=0;I<3;I++)for(let D=0;D<2;D++){let P=-l/2+1.7+I*(l-3.4)/2,N=-o/2+4+D*(o-6);if(!(Math.abs(P)<.9&&D)){d(.95,.05,.95,P,.74,N,gn("#7a5435",.45),1),d(.1,.72,.1,P,.36,N,gn("#333"));for(let U of[1,-1])d(.42,.05,.42,P+U*.8,.45,N,gn("#5a3d28")),d(.05,.5,.42,P+U*1,.7,N,gn("#5a3d28"));a()<.55&&ft.figuren.push([P+.8,N,-Math.PI/2,ME(a),"sitz"])}}}else if(i==="coiffeur"){for(let I=0;I<3;I++){let D=-o/2+1.6+I*2.1;d(.04,1.3,.9,l/2-.08,1.6,D,new at({color:14674156,metalness:1,roughness:.04})),d(.4,.06,1,l/2-.3,.85,D,gn("#eee",.3)),d(.6,.5,.6,l/2-1.3,.45,D,gn("#1d1d1f",.4),1),d(.12,.7,.55,l/2-1.62,.95,D,gn("#1d1d1f",.4))}y(2,-o/2+1.8)}else i==="bank"?(y(l*.6,-o/2+2,gn("#2f4858",.4)),d(.7,1.7,.6,-l/2+.5,.85,1,gn("#39566a",.4,.3),1),d(.4,.3,.02,-l/2+.82,1.3,1,m)):i==="garage"&&(d(2,.15,4.6,-l/2+2,.9,0,gn("#c0392b",.4,.4),1),S(l/2-.5,0,o-2,Math.PI/2),y(1.8,-o/2+1.7));if(E.length){let I=new an(new kt(.12,1,.2),gn("#fff",.6),E.length),D=new He,P=new Ot,N=new z(0,1,0),U=new Ae;E.forEach((G,H)=>{D.compose(new z(G[0],G[1],G[2]),P.setFromAxisAngle(N,G[4]),new z(1,G[3],1)),I.setMatrixAt(H,D),I.setColorAt(H,U.set(G[5]))}),r.add(I)}for(let I=0;I<4;I++){let D=(I%2?1:-1)*l/4,P=(I<2?1:-1)*o/4,N=d(1.2,.04,.3,D,c-.02,P,new Qn({color:16774882}));N.castShadow=!1}let x=new ds(16773336,26,30,1.6),w=new ds(16773336,20,30,1.6);x.position.set(-l/5,c-.4,0),w.position.set(l/4,c-.4,o/5),x.castShadow=le.name!=="tief",x.shadow.mapSize.set(1024,1024),x.shadow.bias=-.003,r.add(x,w,new Qr(16775146,10129280,1.3));let C=new ii(e.a==="bakery"||e.a==="butcher"||e.a==="imbiss"?"Chef_Female_01":e.a==="apotheke"?"Medical_Female_02":a()<.5?"Female_Adult_02":"Business_Male_03");C.x=_[0],C.z=_[1],C.h=0,C.verk=!0,C.spiel("steh",0);let R=ft.figuren.map(([I,D,P,N,U])=>{let G=new ii(N);return Object.assign(G,{x:I,z:D,h:P}),G.spiel(U,0),G});ft.figuren=[C,...R];for(let I of ft.figuren)I.art="fest",I.y=0;return ft.B=l,ft.T=o,ft.k=h,ft.l=e,ft.waren=s,ft.typ=t,ft.kp=_,ft.g=r,n.add(r),ft}var ME=n=>["Male_Adult_02","Female_Adult_01","Male_Adult_06","Female_Adult_13","Male_Adult_14"][n()*5|0];function Am(){zo&&(zo.parent?.remove(zo),zo.traverse(n=>{n.geometry?.dispose(),n.material?.map&&n.material.map.dispose(),n.material?.dispose?.()}),zo=null);for(let n of ft.figuren)n.weg?.();ft.figuren=[]}function b_(n,e){n.x=Math.max(-ft.B/2+e+.05,Math.min(ft.B/2-e-.05,n.x)),n.z=Math.max(-ft.T/2+e+.05,Math.min(ft.T/2-e-.05,n.z));for(let[t,i,s,r]of ft.k){let a=Math.max(t,Math.min(i,n.x)),l=Math.max(s,Math.min(r,n.z)),o=n.x-a,c=n.z-l,h=Math.hypot(o,c);h<e&&(h>1e-5?(n.x=a+o/h*e,n.z=l+c/h*e):n.z=r+e)}}var Df=new Map,x_=[],v_=1e9,__=0;function S_(n){Math.abs(n.x-v_)+Math.abs(n.z-__)>30&&(v_=n.x,__=n.z,x_=Ce.laeden.filter(t=>Df.has(t)||Math.abs(t.x-n.x)<190&&Math.abs(t.z-n.z)<190));let e=0;for(let t of x_){let i=Math.hypot(t.x-n.x,t.z-n.z),s=Df.get(t);if(i<125&&!s){if(e++>1)continue;let r=y_(t.n||Nf(t.a)[0],null,["#23282b","#5b2020","#1f4032","#24364f","#5a4a1f"][(Math.abs(t.x)|0)%5]),a=Math.min(5.2,1.6+(t.n||"Laden").length*.19),l=new qe(new kt(a,a*.25>.8?.8:a*.25,.09),new at({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.18,roughness:.4}));l.position.set(t.x+t.nx*.1,t.yb+Math.max(t.fh*.92,t.y-t.yb+2.5),t.z+t.nz*.1),l.rotation.y=Math.atan2(t.nx,t.nz),l.castShadow=!0,Ce.gruppe.add(l),Df.set(t,l)}else i>160&&s&&(Ce.gruppe.remove(s),s.material.map.dispose(),s.material.dispose(),s.geometry.dispose(),Df.delete(t))}}var ln=new Iu({canvas:Fe("#c"),antialias:!le.bloom&&!$n,powerPreference:"high-performance"});ln.shadowMap.enabled=!0;ln.shadowMap.type=ta;ln.toneMapping=sa;var Dm=()=>Math.min(devicePixelRatio,$n?1.5:2,Math.sqrt(le.pixel*1e6/(innerWidth*innerHeight)));ln.setPixelRatio(Dm());ln.setSize(innerWidth,innerHeight,!1);ln.info.autoReset=!0;var In=new us,Ea=new us;Ea.background=new Ae("#1a1c1d");var Ft=new On(62,innerWidth/innerHeight,.12,14e3);In.add(Ce.gruppe);var Ti,ba=(n,e)=>{Fe("#ladebalken i").style.width=n*100+"%",e&&(Fe("#ladetext").textContent=e)},M={x:0,z:0,y:0,h:0,vy:0,v:0,zust:"fuss",auto:null,f:null,waffe:0,hat:[1,1,0],mag:[0,12,30],mun:[0,60,0],lade:0,schuss:0,schlag:0,weste:0,ux:0,uz:0,vi:0,ist:"spieler",art:"spieler",luft:!1,sitz:!1},Zt=0,Ir=.16,Pm=1,Fo=0,bc=9,fn,$f=[{n:"F\xE4uste"},{n:"Pistole",mag:12,takt:.24,schaden:34,streu:.006},{n:"MP",mag:30,takt:.085,schaden:21,streu:.02}],ws=JSON.parse(localStorage.getItem("aw_stand")||"null"),Oi=0,Wt=0,Pr=0,Ff=0,Es=[],fi=[],Rm=0,Jn={S:M,G:K,taste:mn,autos:_t,leute:Vt,trams:bi,W:Ce,ui:st,cam:Ft,renderer:ln,szene:In,fx:en,get stern(){return Wt},verbrechen:ar,get ev9(){return fn},einsteigen:D_,setz:zr,betreten:N_,aktion:Fm,missionStart:Mm,missionEnde:nr,laeuft:Rr,neustart:B_,auftragStart:k_,AUF:()=>Ta,auf:()=>Ct,menu:Ra,karteAuf:Mf,zielSetzen:ya,zustand:()=>({z:M.zust,x:M.x|0,z_:M.z|0,geld:K.geld,leben:K.leben|0,stern:Wt,tipp:Fe("#tipp").textContent,ziel:Fe("#ziel").textContent,ort:Fe("#ort").textContent}),kam:(n,e,t)=>{Zt=n,Ir=e,t&&(Pm=t),bc=0},schiessen:Bm,tick:null,get cops(){return Es},get polA(){return fi}};window.__s=Jn;Jn.MIS=Ro;Jn.treffFigur=n=>km(n,200);Jn.sterneWeg=()=>{Wt=0,Oi=0};Jn.tramRufen=Ao;Jn.arbeiten=Nu;Jn.polF=df;Jn.kante=Qt;Jn.route=Di;Jn.umfeld=n=>Vm(n);Jn.maler=()=>(ln.info.autoReset=!1,ln.info.reset(),Aa(.016),ln.info.autoReset=!0,{...ln.info.render,...ln.info.memory});function zr(n,e,t){M.x=n,M.z=e,M.y=M.ky=ht(n,e),M.ux=M.uz=M.vy=0,M.luft=!1,t!==void 0&&(M.h=t,Zt=t)}function ar(n){Oi=Math.min(6,Oi+n);let e=Math.min(5,Math.floor(Oi));e>Wt&&(Wt=e,Pr=0)}function z_(n=3.6){let e,t=n;for(let i of _t){if(i.wrack||i.brennt||i.art==="rivale"||Math.abs(i.y-M.y)>2)continue;let s=Math.sin(i.h),r=Math.cos(i.h),a=M.x-i.x,l=M.z-i.z,o=Math.max(0,Math.abs(a*s+l*r)-i.T.L/2),c=Math.max(0,Math.abs(a*r-l*s)-i.T.B/2),h=Math.hypot(o,c);h<t&&(t=h,e=i)}return e}function D_(n){if(n.art==="ki"||n.art==="polizei"){ar(n.polizei?2:1);let e=new ii(Zn(["Male_Adult_02","Female_Adult_05","Male_Adult_14","Female_Adult_15"]));Object.assign(e,{art:"passant",x:n.x+Math.cos(n.h)*1.9,z:n.z-Math.sin(n.h)*1.9,angst:9,vx_:Math.cos(n.h),vz_:-Math.sin(n.h),v:0,tempo:1.3,pfad:[],pause:0,s:1,geld:40});let t=Qt(e.x,e.z);e.kante=[t?t.k:n.kante[0],1],e.y=ht(e.x,e.z),Vt.push(e),Le.schrei(e.x,e.z,e.frau),fi=fi.filter(i=>i!==n)}n.art="spieler",n.lose=0,n.behalten=!0,n.sirene=0,n.polizei=!1,M.auto=n,M.zust="auto",M.f.g.visible=!1,Le.geraeusch(.12,700,200,.3),Zt=n.h,Nt.r=!1}function Xf(){let n=M.auto,e=Math.hypot(n.vx,n.vz),t={x:n.x+Math.cos(n.h)*(n.T.B/2+.55),z:n.z-Math.sin(n.h)*(n.T.B/2+.55)};n.art="park",n.behalten=n===fn,n.licht=0,n.brems=0,M.auto=null,M.zust="fuss",Object.assign(M,t),M.y=Math.max(ht(t.x,t.z,n.y+.5),n.y),M.ky=M.y,M.ux=M.uz=0,M.luft=!1,M.h=n.h,M.f.g.visible=!0,M.v=0,pa(M,0,0,.01),Le.geraeusch(.12,700,200,.3),e>8&&Ts(e*2.2,"sturz")}function N_(n){K.innen=n,M_(Ea,n),M.aussen={x:n.x+n.nx*1.1,z:n.z+n.nz*1.1},M.zust="innen",M.x=0,M.z=ft.T/2-.9,M.y=0,M.h=Zt=Math.PI,Ir=.12,Ea.add(M.f.g),Nt.r=!1,Le.piep(1400,.3,.08),setTimeout(()=>Le.piep(1100,.4,.08),160)}function Nm(){let n=M.aussen;In.add(M.f.g),K.innen=null,M.zust="fuss";let e=ft.l;zr(n.x,n.z,Math.atan2(e.nx,e.nz)),Am(),qf()}function bE(){K.shop=!0,document.exitPointerLock?.();let n=ft.l;Fe("#sname").textContent=n.n||ft.typ,Fe("#szeit").textContent=(n.zeit?"Echte \xD6ffnungszeiten: "+n.zeit+". ":"")+"Guthaben: "+Math.round(K.geld)+" Franken";let e=Fe("#waren");e.innerHTML="";for(let[t,i,s,r]of ft.waren){let a=document.createElement("button");a.innerHTML=`<span>${t}</span><b>${i} Fr.</b>`,a.onclick=()=>{if(K.geld<i){Fe("#szeit").textContent="Zu wenig Geld.";return}K.geld-=i,Le.geld(),s&&(K.leben=Math.min(100,K.leben+s)),r==="weste"&&(M.weste=100),r==="pistole"&&(M.hat[1]=1,M.mun[1]+=60),r==="mp"&&(M.hat[2]=1,M.mun[2]+=120),r==="muni"&&(M.mun[1]+=60,M.hat[2]&&(M.mun[2]+=60)),r==="repariere"&&fn&&(fn.leben=100,fn.brennt=0),Fe("#szeit").textContent="Danke! Guthaben: "+Math.round(K.geld)+" Franken"},e.append(a)}ft.l.a==="bank"&&!ft.waren.length&&(e.innerHTML="<p>Guten Tag. Heute nur Auskunft am Schalter.</p>"),Fe("#shop").classList.remove("weg")}function qf(){K.shop=!1,Fe("#shop").classList.add("weg")}function w_(){let n=ft.figuren[0];if(!n||n.raub||n.tot)return;n.raub=!0;let e=120+Math.random()*380|0;K.geld+=e,Le.geld(),ar(2),Le.schrei(void 0,0,n.frau),Si("+"+e+" Fr.","#8fd694",1500)}function Fm(){if(M.zust==="auto")return Xf();if(M.zust==="innen"){if(M.z>ft.T/2-1.6&&Math.abs(M.x)<1.3)return Nm();let s=ft.kp;return Math.hypot(M.x-s[0],M.z-s[1])<3?bE():void 0}if(M.zust==="tram"){let s=M.tram;if(s.halt>1.5&&s.tuer>.4){dm(s,M.tl,-(Fi.B/2+.9),ot),M.zust="fuss",M.x=ot.x,M.z=ot.z,M.y=M.ky=ht(ot.x,ot.z,ot.y),M.ux=M.uz=0,M.sitz=!1,M.tram=null;return}if(M.sitz=!M.sitz,M.sitz){let r=null,a=9;for(let l=0;l<Fi.N;l++)for(let o of l===0?[0,-2.9]:l===Fi.N-1?[0,2.9]:[2.95,0,-2.95]){let c=l*Fi.WL+Fi.WL/2-o,h=Math.abs(c-M.tl);h<a&&(a=h,r=c)}M.tl=r,M.tq=M.tq>=0?.42:-.42}return}if(M.zust!=="fuss")return;let n=fm(M.x,M.z);if(n){M.zust="tram",M.tram=n.t,M.tl=n.i*Fi.WL+Fi.WL/2-n.q,M.tq=-.5,M.sitz=!1,Le.sprich("Linie "+n.t.nr+", Richtung "+um(n.t));return}let e=F_();if(e)return N_(e);let t=Ct===null&&_m(M.x,M.z);if(t)return Mm(t);let i=z_();if(i)return D_(i);if(Ct===null&&!Rr()){let s=Ta.find(r=>Math.hypot(r.x-M.x,r.z-M.z)<2.6);s&&k_(s)}}var F_=()=>Ce.laeden.find(n=>Math.abs(n.x+n.nx*.8-M.x)<1.9&&Math.abs(n.z+n.nz*.8-M.z)<1.9);function Yf(){if(M.zust==="auto"&&M.auto===fn||M.zust!=="fuss")return;let n=Qt(M.x+Math.sin(Zt)*9,M.z+Math.cos(Zt)*9,t=>t.auto&&!t.tun,3);if(!n)return;if(fn){let t=_t.indexOf(fn);t>=0&&_t.splice(t,1)}let e=n.k.ow?0:Math.min(n.k.w/2-1.1,2.6);fn=Js("ev9",n.x-Math.cos(n.h)*e,n.z+Math.sin(n.h)*e,n.h,{c:Av,behalten:!0}),Le.piep(1500,.1,.1),setTimeout(()=>Le.piep(1900,.12,.1),130)}var ot=new z,Gn=new z,Uo=new z,hi=new z,Of,Lm;function Ts(n,e){if(M.zust!=="tot"){if(M.weste>0){let t=Math.min(M.weste,n*.7);M.weste-=t,n-=t}K.leben-=n,M.tr=1,K.leben<=0&&U_()}}function U_(n){if(M.zust!=="tot"){if(M.zust==="auto"){let e=M.auto;n||(M.f.g.visible=!1),e.art="park",e.behalten=e===fn,M.auto=null}M.zust==="innen"&&Nm(),M.zust="tot",M.totT=4.2,n||M.f.stirb(1),Si(n?"ERWISCHT":"ERLEDIGT",n?"#7fb4ff":"#ff5147",3800),Le.schlecht(),wc(!1,!0),nr(!1,"Mission gescheitert")}}function B_(){K.leben=100,M.weste=0,K.geld=Math.max(0,Math.round(K.geld*.9)),Oi=Wt=0;for(let n of Es)n.weg(),Vt.splice(Vt.indexOf(n),1);Es=[];for(let n of fi){let e=_t.indexOf(n);e>=0&&n.art!=="spieler"&&_t.splice(e,1)}fi=[],M.f.weg(),M.f=new ii(gc),M.zust="fuss";{let n=Qt(M.x,M.z,e=>e.c>=2&&e.c<=4&&!e.br,5);zr(n?n.x:zm[0],n?n.z:zm[1],0)}Hm(),fn?.wrack&&(fn=null),Yf()}function Um(n,e,t,i,s){let r=Qu(n.x,n.y,n.z,e.x,e.y,e.z,t),a=r.d,l=r.wand?"wand":null,o;for(let c of[...Vt,...i?[]:[M]]){if(c.tot||c.zust&&c.zust!=="fuss")continue;let h=c.x-n.x,f=c.z-n.z,u=e.x*e.x+e.z*e.z,p=(h*e.x+f*e.z)/(u||1);if(p<.1||p>a)continue;let d=n.x+e.x*p-c.x,v=n.z+e.z*p-c.z,m=n.y+e.y*p-c.y;d*d+v*v<.085&&m>0&&m<1.88&&(a=p,l="figur",o=c,M.kopf=m>1.52)}for(let c of _t){if(c===M.auto&&i)continue;let h=Math.sin(c.h),f=Math.cos(c.h),u=n.x-c.x,p=n.z-c.z,d=u*f-p*h,v=u*h+p*f,m=e.x*f-e.z*h,g=e.x*h+e.z*f,b=n.y-c.y,E=0,S=a;for(let[y,_,x,w]of[[d,m,-c.T.B/2,c.T.B/2],[v,g,-c.T.L/2,c.T.L/2],[b,e.y,.2,c.T.H]]){if(Math.abs(_)<1e-6){(y<x||y>w)&&(S=-1);continue}let C=(x-y)/_,R=(w-y)/_;C>R&&([C,R]=[R,C]),E=Math.max(E,C),S=Math.min(S,R)}E<S&&E<a&&S>0&&(a=E,l="auto",o=c)}return{d:a,was:l,wer:o,wand:r.wand}}function Bm(){let n=$f[M.waffe];if(M.schuss>0||M.lade>0)return;if(M.waffe===0){if(M.zust!=="fuss"&&M.zust!=="innen")return;M.schuss=.55,M.schlag=.42;let i=M.zust==="innen"?ft.figuren:Vt;setTimeout(()=>{for(let s of i){let r=s.x-M.x,a=s.z-M.z,l=Math.hypot(r,a);if(!s.tot&&l<1.5&&(r*Math.sin(M.h)+a*Math.cos(M.h))/l>.45){if(Le.schlag(s.x,s.z),M.zust==="innen"){s.leben-=34,s.leben<=0&&s.stirb(1),s.verk&&w_();return}km(s,34,1);break}}},170);return}if(M.mag[M.waffe]<=0){Le.leer(),M.schuss=.25,O_();return}if(M.mag[M.waffe]--,M.schuss=n.takt,M.rueck=1,Ft.getWorldDirection(hi),M.zust==="innen"){M.f.hand(ot),en.blitz(0,-50,0),Le.schuss();for(let i of ft.figuren){let s=i.x-Ft.position.x,r=i.z-Ft.position.z,a=s*hi.x+r*hi.z;if(a>0&&Math.hypot(Ft.position.x+hi.x*a-i.x,Ft.position.z+hi.z*a-i.z)<.32&&!i.tot){i.leben-=n.schaden*1.5,i.leben<=0&&i.stirb(1);break}}w_();return}hi.x+=(Math.random()-.5)*n.streu*2,hi.y+=(Math.random()-.5)*n.streu*2,hi.z+=(Math.random()-.5)*n.streu*2,hi.normalize(),M.zust==="auto"?ot.set(M.auto.x+Math.cos(M.auto.h)*1.1,M.auto.y+1.2,M.auto.z-Math.sin(M.auto.h)*1.1):M.f.hand(ot);let e=Math.max(0,(M.x-Ft.position.x)*hi.x+(M.z-Ft.position.z)*hi.z);Gn.copy(Ft.position).addScaledVector(hi,e*.9);let t=Um(Gn,hi,220,!0);Uo.copy(Gn).addScaledVector(hi,t.d),en.blitz(ot.x,ot.y+.05,ot.z),en.spur(ot,Uo),Le.schuss(),xc(M.x,M.z,55),Oi<1&&Vt.some(i=>!i.tot&&Math.hypot(i.x-M.x,i.z-M.z)<45)&&ar(.35),Om(t,Uo,n.schaden)}function Om(n,e,t,i){n.was==="figur"?(en.blut(e.x,e.y,e.z),n.wer===M?Ts(t,"schuss"):i||km(n.wer,M.kopf?120:t)):n.was==="auto"?(en.funken(e.x,e.y,e.z,5),i&&n.wer.polizei||Ms(n.wer,t*.28),n.wer===M.auto&&i&&Ts(t*.25),!i&&n.wer.art==="ki"&&(n.wer.panik=8),Le.piep(900,.08,.08,"triangle",e.x,e.z,300)):n.was&&en.staub(e.x,e.y,e.z,n.wand==="boden"?[.4,.36,.28]:[.72,.7,.66],4)}function km(n,e,t){n.leben-=e,xc(n.x,n.z,28),n.leben<=0?(n.stirb(Math.random()<.5?1:-1),n.art!=="gegner"&&ar(n.art==="polizist"||n.cop?1.5:1),n.geld&&(K.geld+=n.geld,n.geld=0)):(n.art!=="gegner"&&ar(n.art==="polizist"?1:.34),t&&n.art==="passant"&&n.mut>.72&&(n.angst=0))}function O_(){let n=$f[M.waffe];!n.mag||M.lade>0||M.mag[M.waffe]>=n.mag||M.mun[M.waffe]<=0||(M.lade=1.25,Le.laden())}function Hm(){Of.visible=M.waffe===1,Lm.visible=M.waffe===2}function kf(n){M.hat[n]&&(M.waffe=n,M.lade=0,Hm(),Le.klick())}da.explosion=n=>{en.knall(n.x,n.y,n.z);for(let s of Vt){let r=Math.hypot(s.x-n.x,s.z-n.z);!s.tot&&r<7.5&&(s.wurf=[(s.x-n.x)*1.4,(s.z-n.z)*1.4,5],s.stirb(1))}for(let s of _t){let r=Math.hypot(s.x-n.x,s.z-n.z);s!==n&&r<9&&(Ms(s,90*(1-r/9)),s.vx+=(s.x-n.x)/r*5,s.vz+=(s.z-n.z)/r*5,s.lose=2)}let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z,i=Math.hypot(e-n.x,t-n.z);M.auto===n?Ts(250):i<9&&M.zust!=="innen"&&Ts(90*(1-i/9)),rr=Math.max(rr,1-i/60),xc(n.x,n.z,70),i<70&&!Rr()&&ar(.8)};var rr=0;da.crash=(n,e,t)=>{n===M.auto&&(rr=Math.max(rr,oe(e/30,0,.8)),en.funken(n.x+Math.sin(n.h)*2,n.y+.6,n.z+Math.cos(n.h)*2,8),e>13&&Ts((e-13)*1.6),t?.polizei&&ar(1))};function SE(n){let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z;if(Oi<1&&Wt===0&&(Oi=Math.max(0,Oi-n*.02)),Fe("#sterne").classList.toggle("such",Pr>4),Wt>0){let i=!1;for(let s of[...fi,...Es]){if(s.tot||s.wrack)continue;let r=Math.hypot(s.x-e,s.z-t);if(r<75&&M.zust!=="innen"){let a=1/r;if(r<12||Qu(s.x,s.y+1.5,s.z,(e-s.x)*a,(M.y+1.2-s.y-1.5)*a,(t-s.z)*a,r).d>r-2){i=!0;break}}}if(Pr=i?0:Pr+n*(fi.some(s=>Math.hypot(s.x-e,s.z-t)<110)?1:.4),Pr>14+Wt*5&&(Wt=0,Oi=0,Pr=0,Le.gut(),Si("Abgeh\xE4ngt","#8fd694",1800),Ct?.typ==="flucht"&&wc(!0)),Rm-=n,Rm<=0&&fi.filter(s=>!s.wrack).length<Math.min(Wt+(Wt>2?1:0),le.name==="tief"?3:6)){Rm=4-Wt*.4;for(let s=0;s<12;s++){let r=Math.random()*6.28,a=95+Math.random()*60,l=Qt(e+Math.cos(r)*a,t+Math.sin(r)*a,o=>o.auto&&o.c<=3&&!o.tun,2);if(l&&Math.hypot(l.x-e,l.z-t)>75){let o=Di(l.x,l.z,e,t),c=o.find(f=>Math.hypot(f[0]-l.x,f[1]-l.z)>5);if(!c)continue;let h=Js("polizei",l.x,l.z,Math.atan2(c[0]-l.x,c[1]-l.z),{c:"#f2f3f3",art:"polizei",polizei:!0,sirene:1,behalten:!0,besatz:(Wt>2,2)});fi.push(h);break}}}}for(let i=fi.length-1;i>=0;i--){let s=fi[i],r=Math.hypot(s.x-e,s.z-t);if(s.wrack||Wt===0&&r>130||r>330){if(s.behalten=!1,!s.wrack){let a=_t.indexOf(s);a>=0&&_t.splice(a,1)}fi.splice(i,1);continue}if(s.art==="polizei"){if(Wt===0){s.sirene=0,bs(s,js(s)<9?.4:0,Math.sin(K.t*.5)*.1,!1,n);continue}if(s.besatz>0){df(s,n,e,t);let a=M.auto?Math.hypot(M.auto.vx,M.auto.vz)<2.5:!0;if(r<(M.auto?11:17)&&a&&Math.abs(js(s))<4)for(;s.besatz>0&&Es.length<8;){s.besatz--;let l=s.besatz?1:-1,o=new ii(mf[s.besatz%2]);Object.assign(o,{art:"polizist",x:s.x+Math.cos(s.h)*1.6*l,z:s.z-Math.sin(s.h)*1.6*l,y:s.y,h:s.h,v:0,schuss:1+Math.random(),geld:60,wagen:s}),o.pist=Eo(),Vt.push(o),Es.push(o)}}else bs(s,0,0,!0,n)}}Ff=Math.max(0,Ff-n*.7);for(let i=Es.length-1;i>=0;i--){let s=Es[i],r=e-s.x,a=t-s.z,l=Math.hypot(r,a);if(s.tot){(s.tot>25||l>120)&&(s.weg(),Vt.splice(Vt.indexOf(s),1),Es.splice(i,1));continue}if(l>90||Wt===0&&l>40){s.wagen&&!s.wagen.wrack&&_t.includes(s.wagen)&&s.wagen.art==="polizei"&&s.wagen.besatz++,s.weg(),Vt.splice(Vt.indexOf(s),1),Es.splice(i,1);continue}s.bereit&&!s.pd&&(s.pd=1,s.b.R_Hand.add(s.pist),s.pist.position.set(.09,0,.03),s.pist.rotation.set(0,1.57,-1.57)),s.h=Gt(s.h+oe(Gt(Math.atan2(r,a)-s.h),-6*n,6*n));let o=Wt>=2&&l<26&&M.zust!=="innen",c=Wt===0||M.zust==="innen"?0:o?l>13?1.6:0:l>1.3?4.6:0;if(s.v=wt(s.v,c,6,n),s.v>.05&&pa(s,Math.sin(s.h)*s.v,Math.cos(s.h)*s.v,n),s.y=wt(s.y,ht(s.x,s.z,s.y+.4),14,n),s.lauf(s.v),s.zielt=o,s.nach=()=>{s.zielt&&s.b&&(ot.set(e-s.x,M.y+1.1-s.y-1.4,t-s.z).normalize(),s.zeig("R_UpperArm",ot),s.zeig("R_Forearm",ot),s.zeig("L_UpperArm",Gn.copy(ot).applyAxisAngle(Sc,-.5)),s.zeig("L_Forearm",Gn.copy(ot).applyAxisAngle(Sc,.35)))},o){if(s.schuss-=n,s.schuss<0){s.schuss=.7+Math.random()*1.1,ot.set(s.x,s.y+1.45,s.z),Gn.set(e-ot.x,M.y+(M.auto?.9:1.1)-ot.y,t-ot.z).normalize();let h=.03+Math.min(.05,(M.auto?Math.hypot(M.auto.vx,M.auto.vz):M.v)*.009);Gn.x+=(Math.random()-.5)*h*2,Gn.y+=(Math.random()-.5)*h*1.4,Gn.z+=(Math.random()-.5)*h*2,Gn.normalize(),ot.addScaledVector(Gn,.8);let f=Um(ot,Gn,60,!1);Uo.copy(ot).addScaledVector(Gn,f.d),en.blitz(ot.x,ot.y,ot.z),en.spur(ot,Uo),Le.schuss(s.x,s.z),Om(f,Uo,9+Wt,!0)}}else(Wt>0&&l<1.9&&M.zust==="fuss"||Wt>0&&Wt<2&&M.auto&&l<3&&Math.hypot(M.auto.vx,M.auto.vz)<1.5)&&(Ff+=n*1.7,Ff>1.8&&U_(!0))}}var Ct=null;var Bo,Ta=[],zm=[187,-612];function wE(){let n=(e,t)=>{let i=Qt(e,t,r=>r.c>=2&&r.c<=4,3),s=i.k.w/2+1.6;return{x:i.x-Math.cos(i.h)*s,z:i.z+Math.sin(i.h)*s}};Ta.push({...n(150,-560),typ:"kurier",n:"Gipfeli-Kurier",s:"G",f:"#e8a33d",t:"Bring Gipfeli an vier echte Adressen."},{...n(230,-700),typ:"rennen",n:"Runde um Allschwil",s:"R",f:"#4a90ff",t:"Fahr alle Tore der Runde ab, bevor die Zeit abl\xE4uft."},{...n(60,-640),typ:"flucht",n:"Abhauen",s:"A",f:"#ff5147",t:"Die Polizei jagt dich. H\xE4ng sie ab."});for(let e of Ta)e.m=To(In,e.f),e.m.position.set(e.x,ht(e.x,e.z)-.1,e.z),e.m.scale.set(1.3,1.7,1.3);Bo=To(In,"#ffd65a"),Bo.visible=!1}var EE=(n,e,t)=>{let i=0;for(let s of n)i+=Math.hypot(s[0]-e,s[1]-t),e=s[0],t=s[1];return i};function k_(n){if(Ct={typ:n.typ,n:n.n,i:0,z:[],zeit:0,m:n},Le.gut(),Si(n.n,"#ffd65a",1900),n.typ==="kurier"){let e=M.x,t=M.z;for(let i=0;i<4;i++){let s=Zn(Ce.adr.a.filter(a=>{let l=Math.hypot(a[2]-e,a[3]-t);return l>220&&l<750})),r=Qt(s[2],s[3],a=>a.auto&&a.c<=4,3);if(!r){i--;continue}Ct.z.push({x:r.x,z:r.z,n:Ce.adr.s[s[0]]+" "+s[1]}),e=r.x,t=r.z}}else if(n.typ==="rennen")for(let[e,t,i]of[["Binningerstrasse",427,-751],["Kirche",1450,-950],["Lindenplatz",1980,-1330],["Bachgraben",1350,-1560],["Hegenheimermattweg",760,-1330],["Oberwilerstrasse",520,-250],["Dorf",150,-640]]){let s=Qt(t,i,r=>r.auto&&r.c<=3,6);s&&Ct.z.push({x:s.x,z:s.z,n:e})}else Oi=3,Wt=3,Pr=0;if(Ct.z.length){let e=0,t=M.x,i=M.z;for(let s of Ct.z)e+=EE(Di(t,i,s.x,s.z),t,i),t=s.x,i=s.z;Ct.zeit=e/(n.typ==="rennen"?11.5:8.5)+30,Ct.lohn=Math.round(e/9),H_()}else Ct.lohn=600}function H_(){let n=Ct.z[Ct.i];if(!n)return wc(!0);ya(n.x,n.z,n.n),Bo.visible=!0,Bo.position.set(n.x,ht(n.x,n.z)-.2,n.z),Bo.scale.set(4,5,4)}function wc(n,e){if(!Ct)return;let t=Ct;Ct=null,Bo.visible=!1,st.ziel=null,st.route=[],Ar(""),n?(K.geld+=t.lohn,Le.gut(),Si("+"+t.lohn+" Fr.","#8fd694",2600)):e||(Le.schlecht(),Si("Zu sp\xE4t","#ff5147",2200)),Ec()}function TE(n){for(let s of Ta)s.m.visible=!Ct&&!Rr()&&Math.hypot(s.x-M.x,s.z-M.z)<300,s.m.rotation.y+=n;if(h_(n))return;if(!Ct)return Ar("");let e=M.auto?M.auto.x:M.x,t=M.auto?M.auto.z:M.z;if(Ct.typ==="flucht")return Ar("<b>Abhauen:</b> Verschwinde aus dem Blickfeld der Polizei");Ct.zeit-=n;let i=Ct.z[Ct.i];Ar(`<b>${Ct.typ==="kurier"?"Liefern":"N\xE4chstes Tor"}:</b> ${i.n} (${Ct.i+1}/${Ct.z.length}) &nbsp; ${Math.max(0,Ct.zeit/60|0)}:${String(Math.max(0,Ct.zeit%60|0)).padStart(2,"0")}`),Math.hypot(i.x-e,i.z-t)<6.5?(Ct.i++,Le.geld(),Ct.i>=Ct.z.length?wc(!0):H_()):Ct.zeit<=0&&wc(!1)}function Ec(){(M.zust==="fuss"||M.zust==="auto")&&localStorage.setItem("aw_stand",JSON.stringify({geld:Math.round(K.geld),hat:M.hat,mun:M.mun,x:M.auto?M.auto.x:M.x,z:M.auto?M.auto.z:M.z,zeit:K.zeit,m:s_()}))}var Sc=new z(0,1,0),Cm=0;function AE(){let n=navigator.getGamepads?.()[0];if(!n)return null;let e=t=>Math.abs(t)<.14?0:t;return{lx:e(n.axes[0]),ly:e(n.axes[1]),rx:e(n.axes[2]),ry:e(n.axes[3]),rt:n.buttons[7]?.value||0,lt:n.buttons[6]?.value||0,a:n.buttons[0]?.pressed,y:n.buttons[3]?.pressed,b:n.buttons[1]?.pressed}}var E_=!1;function RE(n){let e=AE();if(e&&(Nt.dx+=e.rx*n*900,Nt.dy+=e.ry*n*600,e.y&&!E_&&Fm(),E_=e.y),M.schuss-=n,M.lade>0&&(M.lade-=n,M.lade<=0)){let y=$f[M.waffe],_=Math.min(y.mag-M.mag[M.waffe],M.mun[M.waffe]);M.mag[M.waffe]+=_,M.mun[M.waffe]-=_}M.tr=Math.max(0,(M.tr||0)-n*1.5),M.rueck=wt(M.rueck||0,0,12,n),Nt.l&&M.waffe===2&&M.zust!=="tot"&&Bm();let t=(mn.KeyD||mn.ArrowRight?1:0)-(mn.KeyA||mn.ArrowLeft?1:0)+va.x+(e?.lx||0),i=(mn.KeyW||mn.ArrowUp?1:0)-(mn.KeyS||mn.ArrowDown?1:0)-va.y-(e?.ly||0);if(t=oe(t,-1,1),i=oe(i,-1,1),M.zust==="auto"){let y=M.auto;if(e&&(i=e.rt-e.lt||i),Jn.fahr?df(y,n,...Jn.fahr):bs(y,i,t,mn.Space||e?.a,n),M.x=y.x,M.z=y.z,M.y=y.y,M.h=y.h,M.v=js(y),M.gas=i,y.schlupf>3.4&&y.boden&&Math.random()<.7){let x=Math.sin(y.h),w=Math.cos(y.h);for(let C of[1,-1])en.reifen(y.x-x*1.5+w*C*.8,y.y+.1,y.z-w*1.5-x*C*.8)}let _=Ys(y.x,y.z,y.y);(_===4||_===8||_===3)&&Math.abs(M.v)>6&&Math.random()<.5&&en.staub(y.x-Math.sin(y.h)*2,y.y+.2,y.z-Math.cos(y.h)*2),M.ux=M.uz=M.vi=0,Np(y.x,y.z,y.y)>1.3&&(y.vx*=1-n*2,y.vz*=1-n*2,y.leben=Math.min(y.leben,40),Xf()),y.wrack&&M.zust==="auto"&&Xf();return}if(M.zust==="tot"){M.totT-=n,M.f.x=M.x,M.f.z=M.z,M.f.y=M.y,M.f.takt(n),M.totT<=0&&B_();return}let s=Math.min(1,Math.hypot(t,i)),r=s>.05,a=Nt.r&&M.waffe>0||M.schuss>-.6&&M.waffe>0,l=(mn.ShiftLeft||mn.ShiftRight||e?.b||$n&&s>.94)&&!a,o=M.zust==="fuss"?Np(M.x,M.z,M.y):0,c=o>1.15,h=s*(M.zust==="tram"?1.4:a?1.7:M.zust==="innen"?1.9:l?6.2:2.9)*(c?.4:o>.3?.6:1),f=Math.atan2(-t,i)+Zt,u=r?Math.sin(f)*h:0,p=r?Math.cos(f)*h:0,d=M.luft?1.6:r?11:15;M.ux=wt(M.ux,u,d,n),M.uz=wt(M.uz,p,d,n),M.v=Math.hypot(M.ux,M.uz),!r&&M.v<.03&&(M.ux=M.uz=M.v=0);let v=a?Zt:r?f:M.h;M.h=Gt(M.h+oe(Gt(v-M.h)*(1-Math.exp(-13*n)),-12*n,12*n));let m=M.x,g=M.z,b=M.ux,E=M.uz;if(M.zust==="innen")M.x+=b*n,M.z+=E*n,b_(M,.28),M.y=M.ky=0;else if(M.zust==="tram"){let y=M.tram,_=oe(M.tl/Fi.WL|0,0,Fi.N-1),x=y.w[_].h;M.sitz||(M.tl=oe(M.tl-(b*Math.sin(x)+E*Math.cos(x))*n,1.5,Fi.N*Fi.WL-1.5),M.tq=oe(M.tq+(b*Math.cos(x)-E*Math.sin(x))*n,-.42,.42));let w=dm(y,M.tl,M.sitz?M.tq>0?.78:-.78:M.tq,ot);if(M.th!==void 0){let C=Gt(w-M.th);Zt+=C,M.h+=C}M.th=w,M.x=ot.x,M.y=M.ky=ot.y,M.z=ot.z,M.sitz&&(M.h=w)}else{M.th=void 0,(r||M.v>.02)&&pa(M,b,E,n,.3,(_,x)=>{let w=M.ux*_+M.uz*x;w<0&&(M.ux-=_*w,M.uz-=x*w)});for(let _ of _t){let x=M.x-_.x,w=M.z-_.z;if(Math.abs(x)>8||Math.abs(w)>8||M.y>_.y+_.T.H-.2||M.y<_.y-2.5)continue;let C=Math.sin(_.h),R=Math.cos(_.h),I=x*C+w*R,D=x*R-w*C,P=_.T.B/2+.28-Math.abs(D),N=_.T.L/2+.28-Math.abs(I),U=Math.hypot(_.vx,_.vz);P>0&&N>0&&(U>5&&_.vx*x+_.vz*w>0&&(Ts(U*3.2),_.vx*=.6,_.vz*=.6,Le.aufprall()),P<N?(M.x+=R*Math.sign(D)*P,M.z-=C*Math.sign(D)*P):(M.x+=C*Math.sign(I)*N,M.z+=R*Math.sign(I)*N))}for(let _ of Vf){let x=M.x-_.x,w=M.z-_.z,C=Math.hypot(x,w);C<1.5&&Math.abs(M.y-_.y)<3&&(_.v>3&&(Ts(_.v*9),Le.aufprall()),M.x+=x/(C||1)*(1.5-C),M.z+=w/(C||1)*(1.5-C))}let y=ht(M.x,M.z,M.y+.45);c&&(y=Math.max(y,Dp(M.x,M.z)-1.32+Math.sin(K.t*2.2)*.04)),(mn.Space||e?.a)&&!M.luft&&!c&&(M.vy=4.7,M.luft=!0),M.luft?(M.vy-=13*n,M.y+=M.vy*n,M.y<=y&&M.vy<=0&&(M.vy<-11&&!c&&Ts((-M.vy-11)*7),M.y=y,M.vy=0,M.luft=!1)):M.y-y>.6?(M.luft=!0,M.vy=0):M.y=wt(M.y,y,26,n),K.leben<100&&M.tr===0&&(K.leben=Math.min(100,K.leben+n*.35))}M.vi=M.zust==="tram"?M.sitz?0:M.v:wt(M.vi,Math.min(M.v+.2,Math.hypot(M.x-m,M.z-g)/Math.max(n,.001)),14,n),M.v<.05&&M.vi<.1&&(M.vi=0),M.vi>.6&&!M.luft&&!c&&(Cm-=n*M.vi,Cm<0&&(Cm=M.vi>4?1.5:.78,Le.schrittT(M.zust==="fuss"?Ys(M.x,M.z,M.y):1)));let S=M.f;S.x=M.x,S.y=M.y,S.z=M.z,S.h=M.h,M.sitz?S.spiel("sitz",.3):S.lauf(M.vi,M.luft?.35:.16),M.schlag-=n,S.nach=()=>{if(S.b){if(M.waffe>0&&(a||M.lade>0))Ft.getWorldDirection(ot),M.lade>0&&(ot.y-=.6),ot.y+=M.rueck*.08,ot.normalize(),S.zeig("R_UpperArm",Gn.copy(ot).applyAxisAngle(Sc,-.12).normalize()),S.zeig("R_Forearm",ot),S.zeig("L_UpperArm",Gn.copy(ot).applyAxisAngle(Sc,-.55)),S.zeig("L_Forearm",Gn.copy(ot).applyAxisAngle(Sc,.4));else if(M.schlag>0){let y=Math.sin((1-M.schlag/.42)*Math.PI);ot.set(Math.sin(M.h),-.05,Math.cos(M.h)),S.zeig("R_UpperArm",ot,y),S.zeig("R_Forearm",ot,y),S.dreh("Spine1",.35*y,0,0)}}},S.takt(n)}var ui=new z,sr=new z;function CE(n){if(Jn.frei){let[f,u,p,d,v,m,g]=Jn.frei;Ft.position.set(f,u,p),Ft.fov=g||50,Ft.updateProjectionMatrix(),Ft.lookAt(d,v,m);return}let e=Nt.r&&M.waffe?.0011:.0021;Math.abs(Nt.dx)+Math.abs(Nt.dy)>.5?bc=0:bc+=n,Zt=Gt(Zt-Nt.dx*e),Ir=oe(Ir+Nt.dy*e,-.85,1.25),Nt.dx=Nt.dy=0;let t,i,s=0,r=62;if(M.zust==="auto"){let f=M.auto,u=js(f);if(Fo===2){let p=Math.sin(f.h),d=Math.cos(f.h),v=f.T.t==="bus"?5.6:.55,m=f.T.H*.83;Ft.position.set(f.x+p*(f.T.L*.28),f.y+m,f.z+d*(f.T.L*.28)),bc>1.2&&(Zt=f.h),ot.set(Math.sin(Zt),-.06,Math.cos(Zt)),Ft.lookAt(Gn.copy(Ft.position).add(ot)),Ft.fov=wt(Ft.fov,70+Math.abs(u)*.25,4,n),Ft.updateProjectionMatrix();return}if(bc>1.1&&Math.abs(u)>2){let p=u<-2?f.h+Math.PI:f.h;Zt=Gt(Zt+Gt(p-Zt)*(1-Math.exp(-n*2.6))),Ir=wt(Ir,.17,1.6,n)}t=(f.T.L*1.12+1.5+Math.abs(u)*.035)*(Fo===1?1.55:1)*Pm,i=f.T.H*.78+.15,r=60+oe(Math.abs(u)*.42,0,17),M.ky=Math.abs(M.ky-f.y)>3?f.y:wt(M.ky,f.y,16,n),ui.set(f.x,M.ky+i,f.z)}else{let f=Nt.r&&M.waffe>0;t=(M.zust==="innen"?2.6:M.zust==="tram"?1.5:f?1.75:Fo===1?5.2:3.4)*Pm,i=M.sitz?1.15:1.55,s=M.zust==="tram"?0:f?.52:.32,r=f?46:62,M.ky=Math.abs(M.ky-M.y)>2.5||M.zust==="tram"?M.y:wt(M.ky,M.y,M.luft?22:13,n),M.sx=wt(M.sx??s,s,10,n),M.kdz=wt(M.kdz??t,t,8,n),t=M.kdz,ui.set(M.x-Math.cos(Zt)*M.sx,M.ky+i,M.z+Math.sin(Zt)*M.sx),M.zust==="tram"&&Fo===2&&(t=.01)}let a=Math.cos(Ir),l=-Math.sin(Zt)*a,o=Math.sin(Ir),c=-Math.cos(Zt)*a,h=t;if(M.zust==="innen")for(;h>.3;h-=.1){let f=ui.x+l*h,u=ui.y+o*h,p=ui.z+c*h;if(Math.abs(f)<ft.B/2-.15&&Math.abs(p)<ft.T/2-.15&&u>.15&&u<2.95)break}else if(M.zust!=="tram"){let f=Qu(ui.x,ui.y,ui.z,l,o,c,t+.3);h=oe(f.d-.3,.45,t)}{let f=M.kd??h;h<f?(M.kd=wt(f,h,20,n),M.kw=.35):(M.kw=(M.kw||0)-n)<0&&(M.kd=wt(f,h,4,n))}sr.set(ui.x+l*M.kd,ui.y+o*M.kd,ui.z+c*M.kd),M.zust!=="innen"&&M.zust!=="tram"&&(sr.y=Math.max(sr.y,ht(sr.x,sr.z,sr.y+1)+.25)),rr>.01&&(sr.x+=(Math.random()-.5)*rr*.5,sr.y+=(Math.random()-.5)*rr*.5,rr=wt(rr,0,4,n)),Ft.position.copy(sr),Ft.lookAt(ui.x,ui.y+(M.zust==="auto"?.25:0),ui.z),M.f&&M.f.root&&(M.f.root.visible=M.kd>.7||M.zust==="tram"),Ft.fov=wt(Ft.fov,r,6,n),Ft.updateProjectionMatrix()}var Hf=0,T_="";function G_(n){let e=M.auto,t=K.innen?M.aussen.x:M.x,i=K.innen?M.aussen.z:M.z;if(K.frame%2===0&&e_(t,i,Zt,K.innen?0:M.h,e?Math.abs(M.v):0),Fe("#kreuz").classList.toggle("an",M.waffe>0&&M.zust!=="tot"&&(Nt.r||M.zust==="innen"||M.schuss>-1)),Hf-=n,Hf>0)return;Hf=.12,Fe("#geld").textContent=Math.round(K.geld).toLocaleString("de-CH")+" Fr.",Fe("#sterne").innerHTML=Wt?"\u2605\u2605\u2605\u2605\u2605".split("").map((p,d)=>d<Wt?`<b>${p}</b>`:p).join(""):"";let s=K.zeit|0,r=K.zeit%1*60|0;Fe("#uhr").textContent=String(s).padStart(2,"0")+":"+String(r).padStart(2,"0"),Fe("#waffe").textContent=M.waffe?`${$f[M.waffe].n} ${M.mag[M.waffe]} / ${M.mun[M.waffe]}`:"",Fe("#lb").style.width=oe(K.leben,0,100)+"%",Fe("#lb").style.background=K.leben<30?"#e2574c":"#59b368",Fe("#wb").style.width=M.weste+"%",Fe("#tacho").innerHTML=e?`${Math.round(Math.abs(M.v)*3.6)} <small>km/h</small>${e.leben<60?`<br><small>Zustand ${Math.round(e.leben)} %</small>`:""}`:"";let a=Qt(t,i,p=>p.nm&&p.c<=5,2),l=null,o=26;if(!e&&!K.innen&&M.zust==="fuss")for(let p of Ce.adr.a){let d=Math.abs(p[2]-t)+Math.abs(p[3]-i);d<o&&(o=d,l=p)}let c=K.innen?ft.l.n||ft.typ:l?Ce.adr.s[l[0]]+" "+l[1]:a&&a.d<40?Ce.netz.names[a.k.nm]:Ys(t,i)===5?"Im Wald":Ys(t,i)===6?"Im Wasser":"Unterwegs",h=av(t,i)||"Grenzgebiet";c+h!==T_&&(T_=c+h,Fe("#ort").innerHTML=`<b></b>${h}`,Fe("#ort b").textContent=c),st.blips=[...Ce.laeden.filter(p=>Math.abs(p.x-t)<300&&Math.abs(p.z-i)<300).map(p=>({x:p.x,z:p.z,art:"laden"})),...bi.map(p=>({x:p.x,z:p.z,art:"tram",s:p.nr})),...fn&&fn!==e?[{x:fn.x,z:fn.z,art:"ev9"}]:[],...fi.map(p=>({x:p.x,z:p.z,art:"polizei"})),...a_(),...Ct||Rr()?[]:Ta.map(p=>({x:p.x,z:p.z,f:p.f,s:p.s})),...st.ziel?[{x:st.ziel.x,z:st.ziel.z,art:"ziel"}]:[]],st.ziel&&(Math.hypot(st.ziel.x-t,st.ziel.z-i)<12&&!Ct&&!Rr()?(st.ziel=null,st.route=[]):(K.tR=(K.tR||0)+.12)>2&&(K.tR=0,st.route=Di(t,i,st.ziel.x,st.ziel.z)));let f=$n?"<kbd>Ein / Aus</kbd>":"<kbd>F</kbd>",u="";if(M.zust==="innen")u=M.z>ft.T/2-1.6&&Math.abs(M.x)<1.3?f+"Hinausgehen":Math.hypot(M.x-ft.kp[0],M.z-ft.kp[1])<3?f+"Einkaufen":"";else if(M.zust==="tram")u=M.tram.halt>1.5&&M.tram.tuer>.4?f+"Aussteigen: "+M.tram.haltName:f+(M.sitz?"Aufstehen":"Absitzen");else if(M.zust==="fuss"){let p=F_(),d=fm(M.x,M.z),v=!Ct&&_m(M.x,M.z),m=!p&&!d&&!v&&z_(),g=!Ct&&!Rr()&&Ta.find(b=>Math.hypot(b.x-M.x,b.z-M.z)<2.6);u=d?f+`Tram ${d.t.nr} nach ${um(d.t)}`:v?f+`Mit ${v.wer} sprechen`:p?f+(p.n||Nf(p.a)[0])+" betreten":m?f+(m===fn?"Kia EV9 fahren":"Einsteigen"):g?f+`<b>${g.n}</b>: ${g.t}`:K.t<14?$n?"Links laufen, rechts umschauen":"<kbd>W A S D</kbd> laufen, <kbd>Maus</kbd> umschauen, <kbd>M</kbd> Karte":""}t_(u)}var wa,V_=[],Uf=new Map;function IE(){wa=new sn,wa.matrixAutoUpdate=!1;let n=new at({map:_v("BL 4123"),roughness:.5}),e=new yn(.5,.11),t=new yn(.3,.085),i=new at({map:Rn(An(256,72,r=>{r.strokeStyle="#fff",r.lineWidth=13,r.lineJoin="miter",r.beginPath(),r.moveTo(14,62),r.lineTo(14,10),r.moveTo(14,50),r.lineTo(74,10),r.moveTo(40,34),r.lineTo(84,62),r.lineTo(116,10),r.lineTo(116,62),r.lineTo(180,10),r.lineTo(236,62),r.stroke()})),transparent:!0,metalness:.9,roughness:.2});for(let[r,a,l,o,c]of[[e,n,.5,2.522,0],[e,n,.72,-2.522,Math.PI],[t,i,.985,2.475,0],[t,i,1,-2.513,Math.PI]]){let h=new qe(r,a);h.position.set(0,l,o),h.rotation.y=c,r===t&&!c&&(h.rotation.x=-.45),wa.add(h)}In.add(wa);let s=new Set;ys.forEach((r,a)=>{if(!(new Set(r.filter(([o])=>o.nm&&o.c<=4).map(([o])=>o.nm)).size<2))for(let[o,c]of r){if(!o.nm||o.c>4||o.L<16)continue;let h=o.nm+":"+Math.round(Ks[a][0]/30)+":"+Math.round(Ks[a][1]/30);if(s.has(h))continue;s.add(h);let f=c>0?o.p:[...o.p].reverse(),u=0,p,d,v;for(let m=1;m<f.length;m++){let g=Math.hypot(f[m][0]-f[m-1][0],f[m][1]-f[m-1][1]);if(u+g>9){let b=(9-u)/g;v=Math.atan2(f[m][0]-f[m-1][0],f[m][1]-f[m-1][1]);let E=o.w/2+.5;p=Ge(f[m-1][0],f[m][0],b)-Math.cos(v)*E,d=Ge(f[m-1][1],f[m][1],b)+Math.sin(v)*E;break}u+=g}p!==void 0&&V_.push({x:p,z:d,h:v,n:Ce.netz.names[o.nm]})}})}var PE=new kt(1.05,.2,.025),LE=new un(.022,.022,2.5,8).translate(0,1.25,0),zE=new at({color:9146772,metalness:.7,roughness:.35}),A_=[],R_=1e9,C_=0;function DE(n){Math.abs(n.x-R_)+Math.abs(n.z-C_)>40&&(R_=n.x,C_=n.z,A_=V_.filter(t=>Uf.has(t)||Math.abs(t.x-n.x)<130&&Math.abs(t.z-n.z)<130));let e=0;for(let t of A_){let i=Math.hypot(t.x-n.x,t.z-n.z),s=Uf.get(t);if(i<65&&!s){if(e++)continue;let r=new sn,a=new qe(PE,new at({map:Rn(An(512,98,(l,o,c)=>{l.fillStyle="#14479c",l.fillRect(0,0,o,c),l.strokeStyle="#fff",l.lineWidth=5,l.strokeRect(6,6,o-12,c-12),l.fillStyle="#fff",l.font="bold 56px Arial",l.textAlign="center",l.textBaseline="middle",zu(l,t.n,o/2,c/2+4,o-36)})),roughness:.4}));a.position.y=2.42,r.add(a,new qe(LE,zE)),r.position.set(t.x,ht(t.x,t.z),t.z),r.rotation.y=t.h+Math.PI/2,Ce.gruppe.add(r),Uf.set(t,r)}else s&&i>85&&(Ce.gruppe.remove(s),s.children[0].material.map.dispose(),s.children[0].material.dispose(),Uf.delete(t))}}var Lr,Gf=[];function NE(){Lr=new Il(16773596,0,75,.5,.55,1.25),In.add(Lr,Lr.target);for(let n=0;n<($n?0:le.name==="mittel"?2:4);n++){let e=new ds(16761466,0,22,1.5);In.add(e),Gf.push(e)}}var I_=0;function FE(n){let e=xt.nacht.value,t=M.auto;if(t){let i=Math.sin(t.h),s=Math.cos(t.h);Lr.position.set(t.x+i*t.T.L*.45,t.y+.85,t.z+s*t.T.L*.45),Lr.target.position.set(t.x+i*20,t.y-.4+t.nn.y*0,t.z+s*20),Lr.target.updateMatrixWorld(),Lr.intensity=260*e}else Lr.intensity=0;if((I_-=n)<0&&Gf.length){I_=.3;let i=[];for(let s of sf){let r=s.a,a=Math.abs(r[0]-M.x)+Math.abs(r[1]-M.z);a<70&&i.push([a,r])}i.sort((s,r)=>s[0]-r[0]),Gf.forEach((s,r)=>{let a=i[r]?.[1];s.userData.an=!!a,a&&s.position.set(a[0]+Math.sin(a[2])*1.25,ht(a[0],a[1])+6,a[1]+Math.cos(a[2])*1.25)})}for(let i of Gf)i.intensity=i.userData.an?46*e:0}var Vf=[],P_=0,L_=0,Mc=0,Wf=0,Bf=0,UE=n=>{if(M.zust!=="fuss"||M.v>4){Bf=0;return}let e=Ce.halte.find(t=>Math.hypot(t.x-n.x,t.z-n.z)<14);if(!e){Bf=0;return}(++Bf===25||Bf%150===0)&&Ao([...e.L][Math.random()*e.L.size|0],n.x,n.z)};function Gm(n){K.frame++,K.t+=n,xt.zeit.value+=n,K.zeit=(K.zeit+n/120)%24,K.wetter!==void 0&&(K.regen=wt(K.regen,K.wetter,.4,n));let e=n>.034?2:1,t=n/e;Vf=$v();for(let u=0;u<e;u++)RE(t);let i=K.innen?M.aussen:M,s={x:i.x,z:i.z},r=[..._t,...Vt.filter(u=>!u.tot),...Vf];if(M.zust==="fuss"&&r.push(M),K.innen)for(let u of ft.figuren)u.takt(n,3);else{Cv(n,s,r,Zt),Pv(s),Fv(n,s,Zt,(u,p)=>{p===M.auto&&(ar(u.art==="polizist"?2:.7),en.blut(u.x,u.y+1,u.z)),xc(u.x,u.z,25)}),Yv(n,s,[..._t,...M.zust==="fuss"?[M]:[]],M.zust==="tram"?M.tram:null);for(let u of Vf)for(let p of _t){let d=p.x-u.x,v=p.z-u.z,m=Math.hypot(d,v),g=1.3+p.T.B/2;if(m<g){p.x+=d/m*(g-m),p.z+=v/m*(g-m);let b=(p.vx*d+p.vz*v)/m;b<0&&(p.vx-=d/m*b*1.3,p.vz-=v/m*b*1.3,b<-4&&(Ms(p,-b),Le.knall(.6,p.x,p.z),p.art!=="spieler"&&(p.lose=2))),u.v>3&&(p.vx+=Math.sin(u.h)*u.v*n*6,p.vz+=Math.cos(u.h)*u.v*n*6)}}for(let u of _t)u.leben<40&&!u.wrack&&Math.random()<.25&&en.rauch(u.x+Math.sin(u.h)*u.T.L*.36,u.y+1,u.z+Math.cos(u.h)*u.T.L*.36,.7),u.brennt>0&&Math.random()<.8&&en.feuer(u.x+Math.sin(u.h)*u.T.L*.36,u.y+.9,u.z+Math.cos(u.h)*u.T.L*.36),u.wrack&&(u.wt=(u.wt||0)+n)<25&&Math.random()<.3&&(en.feuer(u.x,u.y+.8,u.z,1.1),en.rauch(u.x,u.y+1.6,u.z,1.3))}if(SE(n),TE(n),CE(n),K.innen)for(let u of ft.figuren)u.verk&&!u.tot&&(u.h=Math.atan2(M.x-u.x,M.z-u.z));ef(s.x,s.z,n),Nu(Sa>19?2:4),kp(n,s),FE(n),K.frame%5===0&&(S_(s),K.frame%10===0&&(DE(s),Xv(s),UE(s))),en.takt(n,Ge(.16,1,Xe.tag??1)),(L_+=n)>8&&(L_=0,Ec());let a=M.x,l=M.z;Le.hoerer(s.x,s.z,Zt);let o=null,c=1e9;for(let u of fi)if(u.sirene){let p=Math.hypot(u.x-a,u.z-l);p<c&&(c=p,o=u)}let h=null,f=1e9;for(let u of bi)for(let p of u.w){let d=Math.hypot(p.position.x-a,p.position.z-l);d<f&&(f=d,h={x:p.position.x,z:p.position.z,v:u.v,in:M.tram===u})}K.frame%3===0&&Le.takt(M.auto,M.auto?M.v:0,M.gas||0,h,o,xt.nacht.value),Xe.farb&&(Xe.farb.uniforms.treff.value=oe((M.tr||0)*.8+(K.leben<25?.25:0),0,.9),Xe.farb.uniforms.tot.value=wt(Xe.farb.uniforms.tot.value,M.zust==="tot"?.9:0,3,n)),K.innen&&(Ea.environment=In.environment,Ea.environmentIntensity=.25)}function Aa(n){if(K.innen){ln.toneMappingExposure=.5,Ti?(Ti.passes[0].scene=Ea,Ti.render(n)):ln.render(Ea,Ft);return}m_(n,In,Ft,ln),zv(Ft,M),wa.visible=!!fn&&!fn.wrack,fn&&(Lv(fn,wa.matrix),wa.matrixWorldNeedsUpdate=!0),Ti?(Ti.passes[0].scene=In,Ti.render(n)):ln.render(In,Ft)}var Sa=16.7,Do=0,No=0,Im=6;function W_(n){requestAnimationFrame(W_);let e=n-P_;if(P_=n,e>250||e<=0?Do=No=0:(Sa+=(e-Sa)*(Math.abs(e-Sa)>Sa*.6?.35:.12),Do+=e),K.param.has("test")&&!K.live)return;if(K.pause||st.karte||K.shop){Do=No=0,!st.karte&&K.frame>0&&K.shop&&Aa(.016);return}let t=oe(Sa+oe((Do-No-Sa)*.08,-2,2),1,50);No+=t,Math.abs(Do-No)>200&&(Do=No=0),Gm(t/1e3),Aa(t/1e3),G_(t/1e3),K.t>8&&(Mc=Mc?Mc*.985+e*.015:e,(Im-=e/1e3)<0&&(Im=3,Mc>23&&Wf<4&&(Wf++,Im=5,Mc=0,X_(Dm()*Math.pow(.86,Wf)))))}function X_(n){ln.setPixelRatio(n),ln.setSize(innerWidth,innerHeight,!1),Ti&&(Ti.setPixelRatio(n),Ti.setSize(innerWidth,innerHeight))}Jn.tick=(n=1,e=1/30,t=!0)=>{for(let i=0;i<n;i++)Gm(e);t&&(Aa(e),Hf=0,G_(e))};addEventListener("resize",()=>{Ft.aspect=innerWidth/innerHeight,Ft.updateProjectionMatrix(),X_(Dm()*Math.pow(.86,Wf)),st.karte&&_a()});function Ra(n){K.pause=n,Fe("#menu").classList.toggle("weg",!n),Fe("#hud").classList.toggle("weg",n),n&&(document.exitPointerLock?.(),Fe("#zeit").value=K.zeit,Fe("#los").textContent=K.t>1?"Weiterspielen":"Spielen",Ec())}async function Vm(n){let e=performance.now();for(;performance.now()-e<6e4;){let t=Nu(24);if(ef(M.x,M.z,.016,!0),!t&&rv(M.x,M.z,n))break;await new Promise(i=>setTimeout(i,t?0:40))}}async function BE(){try{tc.r=ln,ba(.05,"Himmel wird geladen"),await p_(ln,In),ba(.12,"Karte wird geladen"),await sv(ln,ba),dv(),Rv(In),Ov(In),ba(.72,"Leute ziehen ein"),await Nv(In),Wv(In,af()),await jv(),wE(),r_({S:M,szene:In,sterne:e=>{Oi=Wt=e,Pr=0},stern:()=>Wt,treffer:Ts,trefferLinie:Um,einschlag:Om,speichern:Ec,munition:()=>{M.hat[1]=1,M.mun[1]+=60,M.waffe===0&&kf(1)}},ws&&!K.param.has("test")?ws.m:[]),NE(),IE(),Of=Eo(),Lm=Uv(),M.f=new ii(gc);let n=()=>{if(M.f.b?.R_Hand&&Of.parent!==M.f.b.R_Hand)for(let e of[Of,Lm])M.f.b.R_Hand.add(e),e.position.set(.09,0,.03),e.rotation.set(0,1.57,-1.57);requestAnimationFrame(n)};n(),Hm(),st.sp=M,zr(...zm,Math.PI),ws&&!K.param.has("test")&&(K.geld=ws.geld??500,M.hat=ws.hat||M.hat,M.mun=ws.mun||M.mun,K.zeit=oe(ws.zeit??15.4,8,19),ws.x&&zr(ws.x,ws.z,Math.PI)),K.param.has("zeit")&&(K.zeit=+K.param.get("zeit")),K.param.has("x")&&zr(+K.param.get("x"),+K.param.get("z"),+(K.param.get("h")||0)),kp(.016,M),Yf(),Ti=g_(ln,In,Ft),Ti&&(Ti.setPixelRatio(ln.getPixelRatio()),Ti.setSize(innerWidth,innerHeight)),ef(M.x,M.z,.016,!0),ba(.85,"H\xE4user werden gebaut"),await Vm(le.name==="tief"?160:320),M.y=M.ky=ht(M.x,M.z),Gm(.016),Aa(.016),K.t=0,ba(1,"Bereit"),Fe("#laden").classList.add("weg"),K.param.has("test")?(Fe("#hud").classList.remove("weg"),window.__bereit=!0):Ra(!0),requestAnimationFrame(W_)}catch(n){console.error(n),Fe("#ladetext").textContent="Das Spiel konnte nicht starten: "+n.message+". Bitte Seite neu laden oder einen aktuellen Chrome, Edge, Firefox oder Safari verwenden."}}n_({klick:()=>{!K.pause&&M.zust!=="tot"&&Bm()},rad:n=>{if(!K.pause&&!M.auto){let e=M.waffe;do e=(e+(n>0?1:2))%3;while(!M.hat[e]);kf(e)}},pause:()=>Ra(!0),karteZu:()=>bf(),sprung:(n,e)=>{bf(),M.zust==="innen"&&Nm(),M.zust==="tram"&&(M.zust="fuss",M.tram=null,M.sitz=!1),M.auto&&Xf();let t=Qt(n,e,i=>i.c<=5||i.c===7,3);zr(t?t.x:n,t?t.z:e,0),t&&(Zt=M.h=Math.atan2(n-t.x,e-t.z));for(let i of _t.filter(s=>s!==fn))_t.splice(_t.indexOf(i),1);K.pause=!0,Fe("#laden").classList.remove("weg"),ba(.6,"Die Umgebung wird geladen"),Vm(le.name==="tief"?120:260).then(()=>{zr(M.x,M.z),Fe("#laden").classList.add("weg"),K.pause=!1,Yf(),$n||Sf()})},taste:n=>{if(n==="Escape"&&K.shop)return qf();if(n==="KeyM"||n==="Escape"&&st.karte){st.karte?bf():K.pause||Mf(K.innen?{...M.aussen,h:0}:M);return}if(n==="Escape"||n==="KeyP"){($n||!document.pointerLockElement)&&Ra(!K.pause);return}if(!(K.pause||st.karte||M.zust==="tot")){if((n==="KeyF"||n==="Enter")&&(K.shop?qf():Fm()),n==="KeyE"&&Yf(),n==="KeyC"&&(Fo=(Fo+1)%3),n==="KeyR"&&O_(),n==="KeyQ"){let e=M.waffe;do e=(e+1)%3;while(!M.hat[e]);kf(e)}if(/Digit[123]/.test(n)&&kf(+n[5]-1),n==="KeyH"&&M.auto){Le.hupe();for(let e of _t)e.art==="ki"&&Math.hypot(e.x-M.x,e.z-M.z)<20&&(e.geduld=1.5)}}}});Fe("#los").onclick=()=>{Le.start(),Ra(!1),$n?document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{}):Sf()};Fe("#kartenknopf").onclick=()=>{Le.start(),Ra(!1),Mf(M)};Fe("#q").value=le.name;Fe("#q").onchange=n=>{localStorage.setItem("aw_q",n.target.value),Ec(),location.search="",location.search||location.reload()};Fe("#ton").value=localStorage.getItem("aw_ton")??.8;Fe("#ton").oninput=n=>Le.lautstaerke(+n.target.value);Fe("#zeit").oninput=n=>{K.zeit=+n.target.value,Aa(.016)};Fe("#regen").onclick=()=>{K.wetter=K.wetter?0:1,K.pause&&(K.regen=K.wetter,Aa(.016))};Fe("#szu").onclick=qf;document.addEventListener("visibilitychange",()=>{document.hidden&&K.t>1&&!K.pause&&!K.param.has("test")&&Ra(!0)});BE();export{Jn as debug};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
