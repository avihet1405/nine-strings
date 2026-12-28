var Bf=0,lu=1,kf=2;var $a=1,ql=2,Ns=3,ur=0,Sn=1,Hn=2,zr=0,Us=1,cu=2,hu=3,uu=4,zf=5;var Gr=100,Gf=101,Vf=102,Hf=103,Wf=104,Xf=200,$f=201,qf=202,Yf=203,du=204,fu=205,Jf=206,Zf=207,Kf=208,jf=209,Qf=210,ep=211,tp=212,np=213,ip=214,pl=0,ml=1,gl=2,_s=3,_l=4,vl=5,yl=6,xl=7,Yl=0,rp=1,sp=2,Ii=0,pu=1,mu=2,gu=3,qa=4,_u=5,vu=6,yu=7;var xu=300,Ji=301,dr=302,Ya=303,Ja=304,vs=1e3,Mi=1001,Sl=1002,jt=1003,Jl=1004;var Su=1005;var Pn=1006,ap=1007;var Vr=1008;var Nn=1009,Mu=1010,bu=1011,Os=1012,Zl=1013,ci=1014,Wn=1015,hi=1016,Kl=1017,jl=1018,Hr=1020,wu=35902,Eu=35899,Tu=1021,Au=1022,ui=1023,bi=1026,Li=1027,Ql=1028,ec=1029,fr=1030,tc=1031;var nc=1033,Za=33776,Ka=33777,ja=33778,Qa=33779,ic=35840,rc=35841,sc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,uc=37489,eo=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,vc=37813,yc=37814,xc=37815,Sc=37816,Mc=37817,bc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,to=36285,Lc=36286;var fa=2300,Ml=2301,dl=2302,Jh=2303,Zh=2400,Kh=2401,jh=2402;var op=3200;var no=0,lp=1,Zi="",Cn="srgb",pa="srgb-linear",ma="linear",Wt="srgb";var fl=7680;var cp=519,hp=512,up=513,dp=514,Ru=515,fp=516,pp=517,Cu=518,Pu=519,mp=35044;var Iu="300 es",Jn=2e3,ys=2001;function Gv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Vv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vv.Float16Array=Float16Array);function Hv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=ga("canvas");return i.style.display="block",i}var tf={},xs=null;function Lu(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function _p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=_p(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=_p(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in tf||(tf[e]=!0,ht(...i))}function vp(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var yp={[pl]:pl,[gl]:yl,[_l]:_l,[_s]:vl,[ml]:ml,[yl]:gl,[xl]:xl,[vl]:_s},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mh=Math.PI/180,_a=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function Wv(i,e){return(i%e+e)%e}function bh(i,e,t){return(1-t)*i+t*e}function Dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xv(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $v(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,l=this.y-e.y;return this.x=a*n-l*r+e.x,this.y=a*r+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,l,c){let u=n[r+0],d=n[r+1],p=n[r+2],_=n[r+3],v=a[l+0],g=a[l+1],M=a[l+2],A=a[l+3];if(_!==A||u!==v||d!==g||p!==M){let x=u*v+d*g+p*M+_*A;x<0&&(v=-v,g=-g,M=-M,A=-A,x=-x);let y=1-c;if(x<.9995){let L=Math.acos(x),F=Math.sin(L);y=Math.sin(y*L)/F,c=Math.sin(c*L)/F,u=u*y+v*c,d=d*y+g*c,p=p*y+M*c,_=_*y+A*c}else{u=u*y+v*c,d=d*y+g*c,p=p*y+M*c,_=_*y+A*c;let L=1/Math.sqrt(u*u+d*d+p*p+_*_);u*=L,d*=L,p*=L,_*=L}}e[t]=u,e[t+1]=d,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,r,a,l){let c=n[r],u=n[r+1],d=n[r+2],p=n[r+3],_=a[l],v=a[l+1],g=a[l+2],M=a[l+3];return e[t]=c*M+p*_+u*g-d*v,e[t+1]=u*M+p*v+d*_-c*g,e[t+2]=d*M+p*g+c*v-u*_,e[t+3]=p*M-c*_-u*v-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,l=e._order,c=Math.cos,u=Math.sin,d=c(n/2),p=c(r/2),_=c(a/2),v=u(n/2),g=u(r/2),M=u(a/2);switch(l){case"XYZ":this._x=v*p*_+d*g*M,this._y=d*g*_-v*p*M,this._z=d*p*M+v*g*_,this._w=d*p*_-v*g*M;break;case"YXZ":this._x=v*p*_+d*g*M,this._y=d*g*_-v*p*M,this._z=d*p*M-v*g*_,this._w=d*p*_+v*g*M;break;case"ZXY":this._x=v*p*_-d*g*M,this._y=d*g*_+v*p*M,this._z=d*p*M+v*g*_,this._w=d*p*_-v*g*M;break;case"ZYX":this._x=v*p*_-d*g*M,this._y=d*g*_+v*p*M,this._z=d*p*M-v*g*_,this._w=d*p*_+v*g*M;break;case"YZX":this._x=v*p*_+d*g*M,this._y=d*g*_+v*p*M,this._z=d*p*M-v*g*_,this._w=d*p*_-v*g*M;break;case"XZY":this._x=v*p*_-d*g*M,this._y=d*g*_-v*p*M,this._z=d*p*M+v*g*_,this._w=d*p*_+v*g*M;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],l=t[1],c=t[5],u=t[9],d=t[2],p=t[6],_=t[10],v=n+c+_;if(v>0){let g=.5/Math.sqrt(v+1);this._w=.25/g,this._x=(p-u)*g,this._y=(a-d)*g,this._z=(l-r)*g}else if(n>c&&n>_){let g=2*Math.sqrt(1+n-c-_);this._w=(p-u)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(a+d)/g}else if(c>_){let g=2*Math.sqrt(1+c-n-_);this._w=(a-d)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(u+p)/g}else{let g=2*Math.sqrt(1+_-n-c);this._w=(l-r)/g,this._x=(a+d)/g,this._y=(u+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=t._x,u=t._y,d=t._z,p=t._w;return this._x=n*p+l*c+r*d-a*u,this._y=r*p+l*u+a*c-n*d,this._z=a*p+l*d+n*u-r*c,this._w=l*p-n*c-r*u-a*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,l=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,a=-a,l=-l,c=-c);let u=1-t;if(c<.9995){let d=Math.acos(c),p=Math.sin(d);u=Math.sin(u*d)/p,t=Math.sin(t*d)/p,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,l=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,l=e.y,c=e.z,u=e.w,d=2*(l*r-c*n),p=2*(c*t-a*r),_=2*(a*n-l*t);return this.x=t+u*d+l*_-c*p,this.y=n+u*p+c*d-a*_,this.z=r+u*_+a*p-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,l=t.x,c=t.y,u=t.z;return this.x=r*u-a*c,this.y=a*l-n*u,this.z=n*c-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new G,nf=new Kn,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d)}set(e,t,n,r,a,l,c,u,d){let p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=t,p[4]=a,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[3],u=n[6],d=n[1],p=n[4],_=n[7],v=n[2],g=n[5],M=n[8],A=r[0],x=r[3],y=r[6],L=r[1],F=r[4],I=r[7],O=r[2],D=r[5],b=r[8];return a[0]=l*A+c*L+u*O,a[3]=l*x+c*F+u*D,a[6]=l*y+c*I+u*b,a[1]=d*A+p*L+_*O,a[4]=d*x+p*F+_*D,a[7]=d*y+p*I+_*b,a[2]=v*A+g*L+M*O,a[5]=v*x+g*F+M*D,a[8]=v*y+g*I+M*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8];return t*l*p-t*c*d-n*a*p+n*c*u+r*a*d-r*l*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],_=p*l-c*d,v=c*u-p*a,g=d*a-l*u,M=t*_+n*v+r*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(r*d-p*n)*A,e[2]=(c*n-r*l)*A,e[3]=v*A,e[4]=(p*t-r*u)*A,e[5]=(r*a-c*t)*A,e[6]=g*A,e[7]=(n*u-d*t)*A,e[8]=(l*t-n*a)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,l,c){let u=Math.cos(a),d=Math.sin(a);return this.set(n*u,n*d,-n*(u*l+d*c)+l+e,-r*d,r*u,-r*(-d*l+u*c)+c+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new pt,rf=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qv(){let i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Wt&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Wt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:rf,fromXYZ:sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:rf,fromXYZ:sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var Pt=qv();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=ga("canvas")),ns.width=e.width,ns.height=e.height;let r=ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Xi(a[l]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yv=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?a.push(Th(r[l].image)):a.push(Th(r[l]))}else a=Th(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var Jv=0,Ah=new G,In=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,r=Mi,a=Pn,l=Vr,c=ui,u=Nn,d=i.DEFAULT_ANISOTROPY,p=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Bs(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=xu;In.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*t+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*t+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*t+l[7]*n+l[11]*r+l[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=bt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,u=e.elements,d=u[0],p=u[4],_=u[8],v=u[1],g=u[5],M=u[9],A=u[2],x=u[6],y=u[10];if(Math.abs(p-v)<.01&&Math.abs(_-A)<.01&&Math.abs(M-x)<.01){if(Math.abs(p+v)<.1&&Math.abs(_+A)<.1&&Math.abs(M+x)<.1&&Math.abs(d+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(d+1)/2,I=(g+1)/2,O=(y+1)/2,D=(p+v)/4,b=(_+A)/4,T=(M+x)/4;return F>I&&F>O?F<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(F),r=D/n,a=b/n):I>O?I<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(I),n=D/r,a=T/r):O<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(O),n=b/a,r=T/a),this.set(n,r,a,t),this}let L=Math.sqrt((x-M)*(x-M)+(_-A)*(_-A)+(v-p)*(v-p));return Math.abs(L)<.001&&(L=1),this.x=(x-M)/L,this.y=(_-A)/L,this.z=(v-p)/L,this.w=Math.acos((d+g+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new In({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,l=this.textures.length;a<l;a++){let c=this.textures[a],u=c.images?c.images[0]:c.image;u.width=e,u.height=t,u.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var El=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var kt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,l,c,u,d,p,_,v,g,M,A,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,l,c,u,d,p,_,v,g,M,A,x)}set(e,t,n,r,a,l,c,u,d,p,_,v,g,M,A,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=r,y[1]=a,y[5]=l,y[9]=c,y[13]=u,y[2]=d,y[6]=p,y[10]=_,y[14]=v,y[3]=g,y[7]=M,y[11]=A,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),a=1/is.setFromMatrixColumn(e,1).length(),l=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),_=Math.sin(a);if(e.order==="XYZ"){let v=l*p,g=l*_,M=c*p,A=c*_;t[0]=u*p,t[4]=-u*_,t[8]=d,t[1]=g+M*d,t[5]=v-A*d,t[9]=-c*u,t[2]=A-v*d,t[6]=M+g*d,t[10]=l*u}else if(e.order==="YXZ"){let v=u*p,g=u*_,M=d*p,A=d*_;t[0]=v+A*c,t[4]=M*c-g,t[8]=l*d,t[1]=l*_,t[5]=l*p,t[9]=-c,t[2]=g*c-M,t[6]=A+v*c,t[10]=l*u}else if(e.order==="ZXY"){let v=u*p,g=u*_,M=d*p,A=d*_;t[0]=v-A*c,t[4]=-l*_,t[8]=M+g*c,t[1]=g+M*c,t[5]=l*p,t[9]=A-v*c,t[2]=-l*d,t[6]=c,t[10]=l*u}else if(e.order==="ZYX"){let v=l*p,g=l*_,M=c*p,A=c*_;t[0]=u*p,t[4]=M*d-g,t[8]=v*d+A,t[1]=u*_,t[5]=A*d+v,t[9]=g*d-M,t[2]=-d,t[6]=c*u,t[10]=l*u}else if(e.order==="YZX"){let v=l*u,g=l*d,M=c*u,A=c*d;t[0]=u*p,t[4]=A-v*_,t[8]=M*_+g,t[1]=_,t[5]=l*p,t[9]=-c*p,t[2]=-d*p,t[6]=g*_+M,t[10]=v-A*_}else if(e.order==="XZY"){let v=l*u,g=l*d,M=c*u,A=c*d;t[0]=u*p,t[4]=-_,t[8]=d*p,t[1]=v*_+A,t[5]=l*p,t[9]=g*_-M,t[2]=M*_-g,t[6]=c*p,t[10]=A*_+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zv,e,Kv)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ir.crossVectors(n,Bn),ir.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ir.crossVectors(n,Bn)),ir.normalize(),Uo.crossVectors(Bn,ir),r[0]=ir.x,r[4]=Uo.x,r[8]=Bn.x,r[1]=ir.y,r[5]=Uo.y,r[9]=Bn.y,r[2]=ir.z,r[6]=Uo.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,l=n[0],c=n[4],u=n[8],d=n[12],p=n[1],_=n[5],v=n[9],g=n[13],M=n[2],A=n[6],x=n[10],y=n[14],L=n[3],F=n[7],I=n[11],O=n[15],D=r[0],b=r[4],T=r[8],X=r[12],k=r[1],J=r[5],B=r[9],$=r[13],Q=r[2],ie=r[6],oe=r[10],K=r[14],me=r[3],se=r[7],ge=r[11],Fe=r[15];return a[0]=l*D+c*k+u*Q+d*me,a[4]=l*b+c*J+u*ie+d*se,a[8]=l*T+c*B+u*oe+d*ge,a[12]=l*X+c*$+u*K+d*Fe,a[1]=p*D+_*k+v*Q+g*me,a[5]=p*b+_*J+v*ie+g*se,a[9]=p*T+_*B+v*oe+g*ge,a[13]=p*X+_*$+v*K+g*Fe,a[2]=M*D+A*k+x*Q+y*me,a[6]=M*b+A*J+x*ie+y*se,a[10]=M*T+A*B+x*oe+y*ge,a[14]=M*X+A*$+x*K+y*Fe,a[3]=L*D+F*k+I*Q+O*me,a[7]=L*b+F*J+I*ie+O*se,a[11]=L*T+F*B+I*oe+O*ge,a[15]=L*X+F*$+I*K+O*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],l=e[1],c=e[5],u=e[9],d=e[13],p=e[2],_=e[6],v=e[10],g=e[14],M=e[3],A=e[7],x=e[11],y=e[15],L=u*g-d*v,F=c*g-d*_,I=c*v-u*_,O=l*g-d*p,D=l*v-u*p,b=l*_-c*p;return t*(A*L-x*F+y*I)-n*(M*L-x*O+y*D)+r*(M*F-A*O+y*b)-a*(M*I-A*D+x*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],l=e[5],c=e[9],u=e[2],d=e[6],p=e[10];return t*(l*p-c*d)-n*(a*p-c*u)+r*(a*d-l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],l=e[4],c=e[5],u=e[6],d=e[7],p=e[8],_=e[9],v=e[10],g=e[11],M=e[12],A=e[13],x=e[14],y=e[15],L=t*c-n*l,F=t*u-r*l,I=t*d-a*l,O=n*u-r*c,D=n*d-a*c,b=r*d-a*u,T=p*A-_*M,X=p*x-v*M,k=p*y-g*M,J=_*x-v*A,B=_*y-g*A,$=v*y-g*x,Q=L*$-F*B+I*J+O*k-D*X+b*T;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/Q;return e[0]=(c*$-u*B+d*J)*ie,e[1]=(r*B-n*$-a*J)*ie,e[2]=(A*b-x*D+y*O)*ie,e[3]=(v*D-_*b-g*O)*ie,e[4]=(u*k-l*$-d*X)*ie,e[5]=(t*$-r*k+a*X)*ie,e[6]=(x*I-M*b-y*F)*ie,e[7]=(p*b-v*I+g*F)*ie,e[8]=(l*B-c*k+d*T)*ie,e[9]=(n*k-t*B-a*T)*ie,e[10]=(M*D-A*I+y*L)*ie,e[11]=(_*I-p*D-g*L)*ie,e[12]=(c*X-l*J-u*T)*ie,e[13]=(t*J-n*X+r*T)*ie,e[14]=(A*F-M*O-x*L)*ie,e[15]=(p*O-_*F+v*L)*ie,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,l=e.x,c=e.y,u=e.z,d=a*l,p=a*c;return this.set(d*l+n,d*c-r*u,d*u+r*c,0,d*c+r*u,p*c+n,p*u-r*l,0,d*u-r*c,p*u+r*l,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,l){return this.set(1,n,a,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,l=t._y,c=t._z,u=t._w,d=a+a,p=l+l,_=c+c,v=a*d,g=a*p,M=a*_,A=l*p,x=l*_,y=c*_,L=u*d,F=u*p,I=u*_,O=n.x,D=n.y,b=n.z;return r[0]=(1-(A+y))*O,r[1]=(g+I)*O,r[2]=(M-F)*O,r[3]=0,r[4]=(g-I)*D,r[5]=(1-(v+y))*D,r[6]=(x+L)*D,r[7]=0,r[8]=(M+F)*b,r[9]=(x-L)*b,r[10]=(1-(v+A))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let l=is.set(r[0],r[1],r[2]).length(),c=is.set(r[4],r[5],r[6]).length(),u=is.set(r[8],r[9],r[10]).length();a<0&&(l=-l),ii.copy(this);let d=1/l,p=1/c,_=1/u;return ii.elements[0]*=d,ii.elements[1]*=d,ii.elements[2]*=d,ii.elements[4]*=p,ii.elements[5]*=p,ii.elements[6]*=p,ii.elements[8]*=_,ii.elements[9]*=_,ii.elements[10]*=_,t.setFromRotationMatrix(ii),n.x=l,n.y=c,n.z=u,this}makePerspective(e,t,n,r,a,l,c=Jn,u=!1){let d=this.elements,p=2*a/(t-e),_=2*a/(n-r),v=(t+e)/(t-e),g=(n+r)/(n-r),M,A;if(u)M=a/(l-a),A=l*a/(l-a);else if(c===Jn)M=-(l+a)/(l-a),A=-2*l*a/(l-a);else if(c===ys)M=-l/(l-a),A=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=_,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=A,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,r,a,l,c=Jn,u=!1){let d=this.elements,p=2/(t-e),_=2/(n-r),v=-(t+e)/(t-e),g=-(n+r)/(n-r),M,A;if(u)M=1/(l-a),A=l/(l-a);else if(c===Jn)M=-2/(l-a),A=-(l+a)/(l-a);else if(c===ys)M=-1/(l-a),A=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=p,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=_,d[9]=0,d[13]=g,d[2]=0,d[6]=0,d[10]=M,d[14]=A,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new G,ii=new kt,Zv=new G(0,0,0),Kv=new G(1,1,1),ir=new G,Uo=new G,Bn=new G,af=new kt,of=new Kn,Ei=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],l=r[4],c=r[8],u=r[1],d=r[5],p=r[9],_=r[2],v=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(bt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-bt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,g),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,g),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return of.setFromEuler(this),this.setFromQuaternion(of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jv=0,lf=new G,rs=new Kn,zi=new kt,Oo=new G,ra=new G,Qv=new G,ey=new Kn,cf=new G(1,0,0),hf=new G(0,1,0),uf=new G(0,0,1),df={type:"added"},ty={type:"removed"},ss={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ph=!0,gn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ei,n=new Kn,r=new G(1,1,1);function a(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new pt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(ra,Oo,this.up):zi.lookAt(Oo,ra,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(zi),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),ss.child=e,this.dispatchEvent(ss),ss.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ty),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,Qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let _=u[d];a(e.shapes,_)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(a(e.materials,this.material[u]));r.material=c}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(a(e.animations,u))}}if(t){let c=l(e.geometries),u=l(e.materials),d=l(e.textures),p=l(e.images),_=l(e.shapes),v=l(e.skeletons),g=l(e.animations),M=l(e.nodes);c.length>0&&(n.geometries=c),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),_.length>0&&(n.shapes=_),v.length>0&&(n.skeletons=v),g.length>0&&(n.animations=g),M.length>0&&(n.nodes=M)}return n.object=r,n;function l(c){let u=[];for(let d in c){let p=c[d];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=e}};gn.DEFAULT_UP=new G(0,1,0);var cn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(let A of e.hand.values()){let x=t.getJointPose(A,n),y=this._getHandJoint(d,A);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let p=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],v=p.position.distanceTo(_.position),g=.02,M=.005;d.inputState.pinching&&v>g+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=g-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ih(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=Wv(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,l=2*n-a;this.r=Ih(l,a,e+1/3),this.g=Ih(l,a,e),this.b=Ih(l,a,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Cn){function n(a){a!==void 0&&parseFloat(a)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(a,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Pt.workingToColorSpace(bn.copy(this),e),Math.round(bt(bn.r*255,0,255))*65536+Math.round(bt(bn.g*255,0,255))*256+Math.round(bt(bn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,a=bn.b,l=Math.max(n,r,a),c=Math.min(n,r,a),u,d,p=(c+l)/2;if(c===l)u=0,d=0;else{let _=l-c;switch(d=p<=.5?_/(l+c):_/(2-l-c),l){case n:u=(r-a)/_+(r<a?6:0);break;case r:u=(a-n)/_+2;break;case a:u=(n-r)/_+4;break}u/=6}return e.h=u,e.s=d,e.l=p,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Cn){Pt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Rr),ri.s===0&&(ri.h=Rr.h),Rr.s===0&&(Rr.h=ri.h);let n=bh(ri.h,Rr.h,t),r=bh(ri.s,Rr.s,t),a=bh(ri.l,Rr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ft;ft.NAMES=xp;var xa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new G,Gi=new G,Lh=new G,Vi=new G,as=new G,os=new G,ff=new G,Dh=new G,Fh=new G,Nh=new G,Uh=new Yt,Oh=new Yt,Bh=new Yt,Sa=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),si.subVectors(e,t),r.cross(si);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){si.subVectors(r,t),Gi.subVectors(n,t),Lh.subVectors(e,t);let l=si.dot(si),c=si.dot(Gi),u=si.dot(Lh),d=Gi.dot(Gi),p=Gi.dot(Lh),_=l*d-c*c;if(_===0)return a.set(0,0,0),null;let v=1/_,g=(d*u-c*p)*v,M=(l*p-c*u)*v;return a.set(1-g-M,M,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,r,a,l,c,u){return this.getBarycoord(e,t,n,r,Vi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Vi.x),u.addScaledVector(l,Vi.y),u.addScaledVector(c,Vi.z),u)}static getInterpolatedAttribute(e,t,n,r,a,l){return Uh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Uh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,n),Bh.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(Uh,a.x),l.addScaledVector(Oh,a.y),l.addScaledVector(Bh,a.z),l}static isFrontFacing(e,t,n,r){return si.subVectors(n,t),Gi.subVectors(e,t),si.cross(Gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),si.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,l,c;as.subVectors(r,n),os.subVectors(a,n),Dh.subVectors(e,n);let u=as.dot(Dh),d=os.dot(Dh);if(u<=0&&d<=0)return t.copy(n);Fh.subVectors(e,r);let p=as.dot(Fh),_=os.dot(Fh);if(p>=0&&_<=p)return t.copy(r);let v=u*_-p*d;if(v<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),t.copy(n).addScaledVector(as,l);Nh.subVectors(e,a);let g=as.dot(Nh),M=os.dot(Nh);if(M>=0&&g<=M)return t.copy(a);let A=g*d-u*M;if(A<=0&&d>=0&&M<=0)return c=d/(d-M),t.copy(n).addScaledVector(os,c);let x=p*M-g*_;if(x<=0&&_-p>=0&&g-M>=0)return ff.subVectors(a,r),c=(_-p)/(_-p+(g-M)),t.copy(r).addScaledVector(ff,c);let y=1/(x+A+v);return l=A*y,c=v*y,t.copy(n).addScaledVector(as,l).addScaledVector(os,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,c=a.count;l<c;l++)e.isMesh===!0?e.getVertexPosition(l,ai):ai.fromBufferAttribute(a,l),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let r=e.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sa),ko.subVectors(this.max,sa),ls.subVectors(e.a,sa),cs.subVectors(e.b,sa),hs.subVectors(e.c,sa),!kh(iy,ls,cs,hs,ko)))return!1;rr.subVectors(cs,ls),sr.subVectors(hs,cs),Cr.subVectors(ls,hs);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Cr.z,Cr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Cr.z,0,-Cr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Cr.y,Cr.x,0];return kh(t,ls,cs,hs,ko)?(zo.crossVectors(rr,sr),t=[zo.x,zo.y,zo.z],kh(t,ls,cs,hs,ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,Bo=new Ti,ls=new G,cs=new G,hs=new G,rr=new G,sr=new G,Cr=new G,sa=new G,ko=new G,zo=new G,Pr=new G,iy=[1,0,0,0,1,0,0,0,1];function kh(i,e,t,n,r){for(let a=0,l=i.length-3;a<=l;a+=3){Pr.fromArray(i,a);let c=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),u=e.dot(Pr),d=t.dot(Pr),p=n.dot(Pr);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>c)return!1}return!0}var an=new G,Go=new Ce,ry=0,li=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ry++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mp,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Du(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$v(e,this.array)}};var Ma=class extends li{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends li{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends li{constructor(e,t,n){super(new Float32Array(e),t,n)}},sy=new Ti,aa=new G,zh=new G,$i=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sy.setFromPoints(e).getCenter(n);let r=0;for(let a=0,l=e.length;a<l;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(aa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(zh)),this.expandByPoint(aa.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ay=0,Yn=new kt,Gh=new gn,us=new G,kn=new Ti,oa=new Ti,xi=new G,Vo=new G,Ho=new G,xn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gv(e)?ba:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new pt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let l=e[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,kn.min),Ho.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,l=t.length;a<l;a++){let c=t[a];oa.setFromBufferAttribute(c),this.morphTargetsRelative?(Vo.addVectors(kn.min,oa.min),Ho.addVectors(kn.max,oa.max),kn.expandByPoint(Vo),kn.expandByPoint(Ho)):(kn.expandByPoint(oa.min),kn.expandByPoint(oa.max))}kn.getCenter(n);let r=0;for(let a=0,l=e.count;a<l;a++)xi.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(xi));if(t)for(let a=0,l=t.length;a<l;a++){let c=t[a],u=this.morphTargetsRelative;for(let d=0,p=c.count;d<p;d++)xi.fromBufferAttribute(c,d),u&&(us.fromBufferAttribute(e,d),xi.add(us)),r=Math.max(r,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(n.count);for(let X=0;X<n.count;X++)c[X]=new G,u[X]=new G;let p=new G,_=new G,v=new G,g=new Ce,M=new Ce,A=new Ce,x=new G,y=new G;function L(X,k,J){d[X]=d[k]=d[J]=1,p.fromBufferAttribute(n,X),_.fromBufferAttribute(n,k),v.fromBufferAttribute(n,J),g.fromBufferAttribute(a,X),M.fromBufferAttribute(a,k),A.fromBufferAttribute(a,J),_.sub(p),v.sub(p),M.sub(g),A.sub(g);let B=1/(M.x*A.y-A.x*M.y);isFinite(B)&&(x.copy(_).multiplyScalar(A.y).addScaledVector(v,-M.y).multiplyScalar(B),y.copy(v).multiplyScalar(M.x).addScaledVector(_,-A.x).multiplyScalar(B),c[X].add(x),c[k].add(x),c[J].add(x),u[X].add(y),u[k].add(y),u[J].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let X=0,k=F.length;X<k;++X){let J=F[X],B=J.start,$=J.count;for(let Q=B,ie=Math.min(e.count,B+$);Q<ie;Q+=3)L(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let I=new G,O=new G,D=new G,b=new G;function T(X){D.fromBufferAttribute(r,X),b.copy(D);let k=c[X];I.copy(k),I.sub(D.multiplyScalar(D.dot(k))).normalize(),I.lengthSq()===0&&(Math.abs(b.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(b,I).normalize()),O.crossVectors(b,k);let B=O.dot(u[X])<0?-1:1;l.setXYZW(X,I.x,I.y,I.z,B)}for(let X=0,k=n.count;X<k;++X)d[X]&&T(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new li(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,g=n.count;v<g;v++)n.setXYZ(v,0,0,0);let r=new G,a=new G,l=new G,c=new G,u=new G,d=new G,p=new G,_=new G;if(e)for(let v=0,g=e.count;v<g;v+=3){let M=e.getX(v+0),A=e.getX(v+1),x=e.getX(v+2);r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,A),l.fromBufferAttribute(t,x),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,x),c.add(p),u.add(p),d.add(p),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let v=0,g=t.count;v<g;v+=3)r.fromBufferAttribute(t,v+0),a.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),n.setXYZ(v+0,p.x,p.y,p.z),n.setXYZ(v+1,p.x,p.y,p.z),n.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(c,u){let d=c.array,p=c.itemSize,_=c.normalized,v=new d.constructor(u.length*p),g=0,M=0;for(let A=0,x=u.length;A<x;A++){c.isInterleavedBufferAttribute?g=u[A]*c.data.stride+c.offset:g=u[A]*p;for(let y=0;y<p;y++)v[M++]=d[g++]}return new li(v,p,_)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=e(u,n);t.setAttribute(c,d)}let a=this.morphAttributes;for(let c in a){let u=[],d=a[c];for(let p=0,_=d.length;p<_;p++){let v=d[p],g=e(v,n);u.push(g)}t.morphAttributes[c]=u}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let d=n[u];e.data.attributes[u]=d.toJSON(e.data)}let r={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let _=0,v=d.length;_<v;_++){let g=d[_];p.push(g.toJSON(e.data))}p.length>0&&(r[u]=p,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(t))}let a=e.morphAttributes;for(let d in a){let p=[],_=a[d];for(let v=0,g=_.length;v<g;v++)p.push(_[v].clone(t));this.morphAttributes[d]=p}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,p=l.length;d<p;d++){let _=l[d];this.addGroup(_.start,_.count,_.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new G,oy=new G,ly=new pt,oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vh.subVectors(n,t).cross(oy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Vh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ly.getNormalMatrix(e),r=this.coplanarPoint(Vh).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cy=0,Ai=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Us,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}if(t){let a=r(e.textures),l=r(e.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new G,Hh=new G,Wo=new G,Xo=new G,wa=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Hh);let a=e.distanceTo(t)*.5,l=-this.direction.dot(Wo),c=Xo.dot(this.direction),u=-Xo.dot(Wo),d=Xo.lengthSq(),p=Math.abs(1-l*l),_,v,g,M;if(p>0)if(_=l*u-c,v=l*c-u,M=a*p,_>=0)if(v>=-M)if(v<=M){let A=1/p;_*=A,v*=A,g=_*(_+l*v+2*c)+v*(l*_+v+2*u)+d}else v=a,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*u)+d;else v=-a,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*u)+d;else v<=-M?(_=Math.max(0,-(-l*a+c)),v=_>0?-a:Math.min(Math.max(-a,-u),a),g=-_*_+v*(v+2*u)+d):v<=M?(_=0,v=Math.min(Math.max(-a,-u),a),g=v*(v+2*u)+d):(_=Math.max(0,-(l*a+c)),v=_>0?a:Math.min(Math.max(-a,-u),a),g=-_*_+v*(v+2*u)+d);else v=l>0?-a:a,_=Math.max(0,-(l*v+c)),g=-_*_+v*(v+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(Hh).addScaledVector(Wo,v),g}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),r=Wi.dot(Wi)-n*n,a=e.radius*e.radius;if(r>a)return null;let l=Math.sqrt(a-r),c=n-l,u=n+l;return u<0?null:c<0?this.at(u,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,l,c,u,d=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,v=this.origin;return d>=0?(n=(e.min.x-v.x)*d,r=(e.max.x-v.x)*d):(n=(e.max.x-v.x)*d,r=(e.min.x-v.x)*d),p>=0?(a=(e.min.y-v.y)*p,l=(e.max.y-v.y)*p):(a=(e.max.y-v.y)*p,l=(e.min.y-v.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),_>=0?(c=(e.min.z-v.z)*_,u=(e.max.z-v.z)*_):(c=(e.max.z-v.z)*_,u=(e.min.z-v.z)*_),n>u||c>r)||((c>n||n!==n)&&(n=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,r,a){let l=this.origin,c=this.direction,u=c.x,d=c.y,p=c.z,_=e.x-l.x,v=e.y-l.y,g=e.z-l.z,M=t.x-l.x,A=t.y-l.y,x=t.z-l.z,y=n.x-l.x,L=n.y-l.y,F=n.z-l.z,I=Math.abs(u),O=Math.abs(d),D=Math.abs(p),b,T,X,k,J,B,$,Q,ie,oe,K,me;if(I>=O&&I>=D?(X=u,B=_,ie=M,me=y,u>=0?(b=d,T=p,k=v,J=g,$=A,Q=x,oe=L,K=F):(b=p,T=d,k=g,J=v,$=x,Q=A,oe=F,K=L)):O>=D?(X=d,B=v,ie=A,me=L,d>=0?(b=p,T=u,k=g,J=_,$=x,Q=M,oe=F,K=y):(b=u,T=p,k=_,J=g,$=M,Q=x,oe=y,K=F)):(X=p,B=g,ie=x,me=F,p>=0?(b=u,T=d,k=_,J=v,$=M,Q=A,oe=y,K=L):(b=d,T=u,k=v,J=_,$=A,Q=M,oe=L,K=y)),X===0)return null;let se=b/X,ge=T/X,Fe=1/X,Xe=k-se*B,ut=J-ge*B,le=$-se*ie,ze=Q-ge*ie,$e=oe-se*me,qe=K-ge*me,Ae=$e*ze-qe*le,je=Xe*qe-ut*$e,Ft=le*ut-ze*Xe;if(r){if(Ae<0||je<0||Ft<0)return null}else if((Ae<0||je<0||Ft<0)&&(Ae>0||je>0||Ft>0))return null;let _e=Ae+je+Ft;if(_e===0)return null;let Ne=Fe*(Ae*B+je*ie+Ft*me);return(_e>0?Ne<0:Ne>0)?null:this.at(Ne/_e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tl=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pf=new kt,Ir=new wa,$o=new $i,mf=new G,qo=new G,Yo=new G,Jo=new G,gf=new G,_f=new G,vf=new G,Zo=new Ce,Ko=new Ce,jo=new Ce,Wh=new Yt,Qo=new Yt,yf=new G,el=new G,Gt=class extends gn{constructor(e=new xn,t=new Tl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,a=r.attributes[e],l=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(a,t);let u=this.morphTargetInfluences;if(l&&u){Qo.setScalar(0);for(let d=0,p=l.length;d<p;d++){let _=u[d];_!==0&&(Wh.fromBufferAttribute(l[d],t),c?Qo.addScaledVector(Wh,_):Qo.addScaledVector(Wh.sub(n),_))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(a),Ir.copy(e.ray).recast(e.near),!($o.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere($o,mf)===null||Ir.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(a).invert(),Ir.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,a=this.geometry,l=this.material,c=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,_=a.attributes.normal,v=a.groups,g=a.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,A=v.length;M<A;M++){let x=v[M],y=l[x.materialIndex],L=Math.max(x.start,g.start),F=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let I=L,O=F;I<O;I+=3){let D=c.getX(I),b=c.getX(I+1),T=c.getX(I+2);r=tl(this,y,e,n,d,p,_,D,b,T),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let M=Math.max(0,g.start),A=Math.min(c.count,g.start+g.count);for(let x=M,y=A;x<y;x+=3){let L=c.getX(x),F=c.getX(x+1),I=c.getX(x+2);r=tl(this,l,e,n,d,p,_,L,F,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,A=v.length;M<A;M++){let x=v[M],y=l[x.materialIndex],L=Math.max(x.start,g.start),F=Math.min(u.count,Math.min(x.start+x.count,g.start+g.count));for(let I=L,O=F;I<O;I+=3){let D=I,b=I+1,T=I+2;r=tl(this,y,e,n,d,p,_,D,b,T),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let M=Math.max(0,g.start),A=Math.min(u.count,g.start+g.count);for(let x=M,y=A;x<y;x+=3){let L=x,F=x+1,I=x+2;r=tl(this,l,e,n,d,p,_,L,F,I),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function hy(i,e,t,n,r,a,l,c){let u;if(e.side===Sn?u=n.intersectTriangle(l,a,r,!0,c):u=n.intersectTriangle(r,a,l,e.side===ur,c),u===null)return null;el.copy(c),el.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(el);return d<t.near||d>t.far?null:{distance:d,point:el.clone(),object:i}}function tl(i,e,t,n,r,a,l,c,u,d){i.getVertexAttribute("position",c,qo),i.getVertexAttribute("position",u,Yo),i.getVertexAttribute("position",d,Jo);let p=hy(i,e,t,n,qo,Yo,Jo,yf);if(p){let _=new G;Sa.getBarycoord(yf,qo,Yo,Jo,_),r&&(i.getVertexAttribute("uv",c,Zo),i.getVertexAttribute("uv",u,Ko),i.getVertexAttribute("uv",d,jo),p.uv=new Ce().addScaledVector(Zo,_.x).addScaledVector(Ko,_.y).addScaledVector(jo,_.z)),a&&(i.getVertexAttribute("uv1",c,Zo),i.getVertexAttribute("uv1",u,Ko),i.getVertexAttribute("uv1",d,jo),p.uv1=new Ce().addScaledVector(Zo,_.x).addScaledVector(Ko,_.y).addScaledVector(jo,_.z)),l&&(i.getVertexAttribute("normal",c,gf),i.getVertexAttribute("normal",u,_f),i.getVertexAttribute("normal",d,vf),p.normal=new G().addScaledVector(gf,_.x).addScaledVector(_f,_.y).addScaledVector(vf,_.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let v={a:c,b:u,c:d,normal:new G,materialIndex:0};Sa.getNormal(qo,Yo,Jo,v.normal),p.face=v,p.barycoord=_}return p}var Ea=class extends In{constructor(e=null,t=1,n=1,r,a,l,c,u,d=jt,p=jt,_,v){super(null,l,c,u,d,p,r,a,_,v),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends li{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new kt,xf=new kt,nl=[],Sf=new Ti,uy=new kt,la=new Gt,ca=new $i,Nr=class extends Gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,uy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Sf.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),ca.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,l=e*a+1;for(let c=0;c<n.length;c++)n[c]=r[l+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ds),xf.multiplyMatrices(n,ds),la.matrixWorld=xf,la.raycast(e,nl);for(let l=0,c=nl.length;l<c;l++){let u=nl[l];u.instanceId=a,u.object=this,t.push(u)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(r*this.count),r,this.count,Ql,Wn));let a=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let c=this.geometry.morphTargetsRelative?1:1-l,u=r*e;return a[u]=c,a.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Lr=new $i,dy=new Ce(.5,.5),il=new G,or=class{constructor(e=new oi,t=new oi,n=new oi,r=new oi,a=new oi,l=new oi){this.planes=[e,t,n,r,a,l]}set(e,t,n,r,a,l){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(a),c[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let r=this.planes,a=e.elements,l=a[0],c=a[1],u=a[2],d=a[3],p=a[4],_=a[5],v=a[6],g=a[7],M=a[8],A=a[9],x=a[10],y=a[11],L=a[12],F=a[13],I=a[14],O=a[15];if(r[0].setComponents(d-l,g-p,y-M,O-L).normalize(),r[1].setComponents(d+l,g+p,y+M,O+L).normalize(),r[2].setComponents(d+c,g+_,y+A,O+F).normalize(),r[3].setComponents(d-c,g-_,y-A,O-F).normalize(),n)r[4].setComponents(u,v,x,I).normalize(),r[5].setComponents(d-u,g-v,y-x,O-I).normalize();else if(r[4].setComponents(d-u,g-v,y-x,O-I).normalize(),t===Jn)r[5].setComponents(d+u,g+v,y+x,O+I).normalize();else if(t===ys)r[5].setComponents(u,v,x,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=dy.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new kt,Al=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Mf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new or),n[r].setFromProjectionMatrix(Mf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new or),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var bs=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new kt,Qh=new wa,rl=new $i,sl=new G,Aa=class extends gn{constructor(e=new xn,t=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rl.radius+=a,e.ray.intersectsSphere(rl)===!1)return;bf.copy(r).invert(),Qh.copy(e.ray).applyMatrix4(bf);let c=a/r.getMaxScaleOnAxis(),u=c*c,d=n.index,_=n.attributes.position;if(d!==null){let v=Math.max(0,l.start),g=Math.min(d.count,l.start+l.count);for(let M=v,A=g;M<A;M++){let x=d.getX(M);sl.fromBufferAttribute(_,x),wf(sl,x,u,r,e,t,this)}}else{let v=Math.max(0,l.start),g=Math.min(_.count,l.start+l.count);for(let M=v,A=g;M<A;M++)sl.fromBufferAttribute(_,M),wf(sl,M,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let c=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function wf(i,e,t,n,r,a,l){let c=Qh.distanceSqToPoint(i);if(c<t){let u=new G;Qh.closestPointToPoint(i,u),u.applyMatrix4(n);let d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;a.push({distance:d,distanceToRay:Math.sqrt(c),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var Ra=class extends In{constructor(e=[],t=Ji,n,r,a,l,c,u,d,p){super(e,t,n,r,a,l,c,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends In{constructor(e,t,n,r,a,l,c,u,d){super(e,t,n,r,a,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends In{constructor(e,t,n=ci,r,a,l,c=jt,u=jt,d,p=bi,_=1){if(p!==bi&&p!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let v={width:e,height:t,depth:_};super(v,r,a,l,c,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends qi{constructor(e,t=ci,n=Ji,r,a,l=jt,c=jt,u,d=bi){let p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,t,n,r,a,l,c,u,d),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ia=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class i extends xn{constructor(e=1,t=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let c=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let u=[],d=[],p=[],_=[],v=0,g=0;M("z","y","x",-1,-1,n,t,e,l,a,0),M("z","y","x",1,-1,n,t,-e,l,a,1),M("x","z","y",1,1,e,n,t,r,l,2),M("x","z","y",1,-1,e,n,-t,r,l,3),M("x","y","z",1,-1,e,t,n,r,a,4),M("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(_,2));function M(A,x,y,L,F,I,O,D,b,T,X){let k=I/b,J=O/T,B=I/2,$=O/2,Q=D/2,ie=b+1,oe=T+1,K=0,me=0,se=new G;for(let ge=0;ge<oe;ge++){let Fe=ge*J-$;for(let Xe=0;Xe<ie;Xe++){let ut=Xe*k-B;se[A]=ut*L,se[x]=Fe*F,se[y]=Q,d.push(se.x,se.y,se.z),se[A]=0,se[x]=0,se[y]=D>0?1:-1,p.push(se.x,se.y,se.z),_.push(Xe/b),_.push(1-ge/T),K+=1}}for(let ge=0;ge<T;ge++)for(let Fe=0;Fe<b;Fe++){let Xe=v+Fe+ie*ge,ut=v+Fe+ie*(ge+1),le=v+(Fe+1)+ie*(ge+1),ze=v+(Fe+1)+ie*ge;u.push(Xe,ut,ze),u.push(ut,le,ze),me+=6}c.addGroup(g,me,X),g+=me,v+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wn=class i extends xn{constructor(e=1,t=1,n=1,r=32,a=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),a=Math.floor(a);let p=[],_=[],v=[],g=[],M=0,A=[],x=n/2,y=0;L(),l===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(p),this.setAttribute("position",new zt(_,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(g,2));function L(){let I=new G,O=new G,D=0,b=(t-e)/n;for(let T=0;T<=a;T++){let X=[],k=T/a,J=k*(t-e)+e;for(let B=0;B<=r;B++){let $=B/r,Q=$*u+c,ie=Math.sin(Q),oe=Math.cos(Q);O.x=J*ie,O.y=-k*n+x,O.z=J*oe,_.push(O.x,O.y,O.z),I.set(ie,b,oe).normalize(),v.push(I.x,I.y,I.z),g.push($,1-k),X.push(M++)}A.push(X)}for(let T=0;T<r;T++)for(let X=0;X<a;X++){let k=A[X][T],J=A[X+1][T],B=A[X+1][T+1],$=A[X][T+1];(e>0||X!==0)&&(p.push(k,J,$),D+=3),(t>0||X!==a-1)&&(p.push(J,B,$),D+=3)}d.addGroup(y,D,0),y+=D}function F(I){let O=M,D=new Ce,b=new G,T=0,X=I===!0?e:t,k=I===!0?1:-1;for(let B=1;B<=r;B++)_.push(0,x*k,0),v.push(0,k,0),g.push(.5,.5),M++;let J=M;for(let B=0;B<=r;B++){let Q=B/r*u+c,ie=Math.cos(Q),oe=Math.sin(Q);b.x=X*oe,b.y=x*k,b.z=X*ie,_.push(b.x,b.y,b.z),v.push(0,k,0),D.x=ie*.5+.5,D.y=oe*.5*k+.5,g.push(D.x,D.y),M++}for(let B=0;B<r;B++){let $=O+B,Q=J+B;I===!0?p.push(Q,Q+1,$):p.push(Q+1,Q,$),T+=3}d.addGroup(y,T,I===!0?1:2),y+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let l=1;l<=e;l++)n=this.getPoint(l/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,l;t?l=t:l=e*n[a-1];let c=0,u=a-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=n[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(a-1);let p=n[r],v=n[r+1]-p,g=(l-p)/v;return(r+g)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),c=this.getPoint(a),u=t||(l.isVector2?new Ce:new G);return u.copy(c).sub(l).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],a=[],l=[],c=new G,u=new kt;for(let g=0;g<=e;g++){let M=g/e;r[g]=this.getTangentAt(M,new G)}a[0]=new G,l[0]=new G;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),_=Math.abs(r[0].y),v=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),_<=d&&(d=_,n.set(0,1,0)),v<=d&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],c),l[0].crossVectors(r[0],a[0]);for(let g=1;g<=e;g++){if(a[g]=a[g-1].clone(),l[g]=l[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();let M=Math.acos(bt(r[g-1].dot(r[g]),-1,1));a[g].applyMatrix4(u.makeRotationAxis(c,M))}l[g].crossVectors(r[g],a[g])}if(t===!0){let g=Math.acos(bt(a[0].dot(a[e]),-1,1));g/=e,r[0].dot(c.crossVectors(a[0],a[e]))>0&&(g=-g);for(let M=1;M<=e;M++)a[M].applyMatrix4(u.makeRotationAxis(r[M],g*M)),l[M].crossVectors(r[M],a[M])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ws=class extends Gn{constructor(e=0,t=0,n=1,r=1,a=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(e,t=new Ce){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);let c=this.aStartAngle+e*a,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let p=Math.cos(this.aRotation),_=Math.sin(this.aRotation),v=u-this.aX,g=d-this.aY;u=v*p-g*_+this.aX,d=v*_+g*p+this.aY}return n.set(u,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends ws{constructor(e,t,n,r,a,l){super(e,t,n,n,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,e=0,t=0,n=0;function r(a,l,c,u){i=a,e=c,t=-3*a+3*l-2*c-u,n=2*a-2*l+c+u}return{initCatmullRom:function(a,l,c,u,d){r(l,c,d*(c-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,c,u,d,p,_){let v=(l-a)/d-(c-a)/(d+p)+(c-l)/p,g=(c-l)/p-(u-l)/(p+_)+(u-c)/_;v*=p,g*=p,r(l,c,v,g)},calc:function(a){let l=a*a,c=l*a;return i+e*a+t*l+n*c}}}var Ef=new G,Tf=new G,Xh=new Fu,$h=new Fu,qh=new Fu,Es=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,a=r.length,l=(a-(this.closed?0:1))*e,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:u===0&&c===a-1&&(c=a-2,u=1);let d,p;this.closed||c>0?d=r[(c-1)%a]:(Tf.subVectors(r[0],r[1]).add(r[0]),d=Tf);let _=r[c%a],v=r[(c+1)%a];if(this.closed||c+2<a?p=r[(c+2)%a]:(Ef.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(d.distanceToSquared(_),g),A=Math.pow(_.distanceToSquared(v),g),x=Math.pow(v.distanceToSquared(p),g);A<1e-4&&(A=1),M<1e-4&&(M=A),x<1e-4&&(x=A),Xh.initNonuniformCatmullRom(d.x,_.x,v.x,p.x,M,A,x),$h.initNonuniformCatmullRom(d.y,_.y,v.y,p.y,M,A,x),qh.initNonuniformCatmullRom(d.z,_.z,v.z,p.z,M,A,x)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(d.x,_.x,v.x,p.x,this.tension),$h.initCatmullRom(d.y,_.y,v.y,p.y,this.tension),qh.initCatmullRom(d.z,_.z,v.z,p.z,this.tension));return n.set(Xh.calc(u),$h.calc(u),qh.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Af(i,e,t,n,r){let a=(n-e)*.5,l=(r-t)*.5,c=i*i,u=i*c;return(2*t-2*n+a+l)*u+(-3*t+3*n-2*a-l)*c+a*i+t}function fy(i,e){let t=1-i;return t*t*e}function py(i,e){return 2*(1-i)*i*e}function my(i,e){return i*i*e}function ua(i,e,t,n){return fy(i,e)+py(i,t)+my(i,n)}function gy(i,e){let t=1-i;return t*t*t*e}function _y(i,e){let t=1-i;return 3*t*t*i*e}function vy(i,e){return 3*(1-i)*i*i*e}function yy(i,e){return i*i*i*e}function da(i,e,t,n,r){return gy(i,e)+_y(i,t)+vy(i,n)+yy(i,r)}var La=class extends Gn{constructor(e=new Ce,t=new Ce,n=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ce){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(da(e,r.x,a.x,l.x,c.x),da(e,r.y,a.y,l.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends Gn{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,a=this.v1,l=this.v2,c=this.v3;return n.set(da(e,r.x,a.x,l.x,c.x),da(e,r.y,a.y,l.y,c.y),da(e,r.z,a.z,l.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends Gn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Gn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Gn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(ua(e,r.x,a.x,l.x),ua(e,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Gn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,a=this.v1,l=this.v2;return n.set(ua(e,r.x,a.x,l.x),ua(e,r.y,a.y,l.y),ua(e,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,r=this.points,a=(r.length-1)*e,l=Math.floor(a),c=a-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],_=r[l>r.length-3?r.length-1:l+2];return n.set(Af(c,u.x,d.x,p.x,_.x),Af(c,u.y,d.y,p.y,_.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ce().fromArray(r))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Es,CubicBezierCurve:La,CubicBezierCurve3:Cl,EllipseCurve:ws,LineCurve:Da,LineCurve3:Pl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Na,SplineCurve:Ur}),Ll=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let l=r[a]-n,c=this.curves[a],u=c.getLength(),d=u===0?0:1-l/u;return c.getPointAt(d,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let l=a[r],c=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,u=l.getPoints(c);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Il[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Or=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Fa(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,l){let c=new La(this.currentPoint.clone(),new Ce(e,t),new Ce(n,r),new Ce(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+c,t+u,n,r,a,l),this}absarc(e,t,n,r,a,l){return this.absellipse(e,t,n,n,r,a,l),this}ellipse(e,t,n,r,a,l,c,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+d,t+p,n,r,a,l,c,u),this}absellipse(e,t,n,r,a,l,c,u){let d=new ws(e,t,n,r,a,l,c,u);if(this.curves.length>0){let _=d.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ts=class extends Or{constructor(e){super(e),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Or().fromJSON(r))}return this}};function xy(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=Sp(i,0,r,t,!0),l=[];if(!a||a.next===a.prev)return l;let c,u,d;if(n&&(a=Ey(i,e,a,t)),i.length>80*t){c=i[0],u=i[1];let p=c,_=u;for(let v=t;v<r;v+=t){let g=i[v],M=i[v+1];g<c&&(c=g),M<u&&(u=M),g>p&&(p=g),M>_&&(_=M)}d=Math.max(p-c,_-u),d=d!==0?32767/d:0}return Ua(a,l,t,c,u,d,0),l}function Sp(i,e,t,n,r){let a;if(r===Uy(i,e,t,n)>0)for(let l=e;l<t;l+=n)a=Rf(l/n|0,i[l],i[l+1],a);else for(let l=t-n;l>=e;l-=n)a=Rf(l/n|0,i[l],i[l+1],a);return a&&As(a,a.next)&&(Ba(a),a=a.next),a}function Br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(As(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ua(i,e,t,n,r,a,l){if(!i)return;!l&&a&&Py(i,n,r,a);let c=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(a?My(i,n,r,a):Sy(i)){e.push(u.i,i.i,d.i),Ba(i),i=d.next,c=d.next;continue}if(i=d,i===c){l?l===1?(i=by(Br(i),e),Ua(i,e,t,n,r,a,2)):l===2&&wy(i,e,t,n,r,a):Ua(Br(i),e,t,n,r,a,1);break}}}function Sy(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let r=e.x,a=t.x,l=n.x,c=e.y,u=t.y,d=n.y,p=Math.min(r,a,l),_=Math.min(c,u,d),v=Math.max(r,a,l),g=Math.max(c,u,d),M=n.next;for(;M!==e;){if(M.x>=p&&M.x<=v&&M.y>=_&&M.y<=g&&ha(r,c,a,u,l,d,M.x,M.y)&&Kt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function My(i,e,t,n){let r=i.prev,a=i,l=i.next;if(Kt(r,a,l)>=0)return!1;let c=r.x,u=a.x,d=l.x,p=r.y,_=a.y,v=l.y,g=Math.min(c,u,d),M=Math.min(p,_,v),A=Math.max(c,u,d),x=Math.max(p,_,v),y=eu(g,M,e,t,n),L=eu(A,x,e,t,n),F=i.prevZ,I=i.nextZ;for(;F&&F.z>=y&&I&&I.z<=L;){if(F.x>=g&&F.x<=A&&F.y>=M&&F.y<=x&&F!==r&&F!==l&&ha(c,p,u,_,d,v,F.x,F.y)&&Kt(F.prev,F,F.next)>=0||(F=F.prevZ,I.x>=g&&I.x<=A&&I.y>=M&&I.y<=x&&I!==r&&I!==l&&ha(c,p,u,_,d,v,I.x,I.y)&&Kt(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;F&&F.z>=y;){if(F.x>=g&&F.x<=A&&F.y>=M&&F.y<=x&&F!==r&&F!==l&&ha(c,p,u,_,d,v,F.x,F.y)&&Kt(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;I&&I.z<=L;){if(I.x>=g&&I.x<=A&&I.y>=M&&I.y<=x&&I!==r&&I!==l&&ha(c,p,u,_,d,v,I.x,I.y)&&Kt(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function by(i,e){let t=i;do{let n=t.prev,r=t.next.next;!As(n,r)&&bp(n,t,t.next,r)&&Oa(n,r)&&Oa(r,n)&&(e.push(n.i,t.i,r.i),Ba(t),Ba(t.next),t=i=r),t=t.next}while(t!==i);return Br(t)}function wy(i,e,t,n,r,a){let l=i;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&Dy(l,c)){let u=wp(l,c);l=Br(l,l.next),u=Br(u,u.next),Ua(l,e,t,n,r,a,0),Ua(u,e,t,n,r,a,0);return}c=c.next}l=l.next}while(l!==i)}function Ey(i,e,t,n){let r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a]*n,u=a<l-1?e[a+1]*n:i.length,d=Sp(i,c,u,n,!1);d===d.next&&(d.steiner=!0),r.push(Ly(d))}r.sort(Ty);for(let a=0;a<r.length;a++)t=Ay(r[a],t);return t}function Ty(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Ay(i,e){let t=Ry(i,e);if(!t)return e;let n=wp(t,i);return Br(n,n.next),Br(t,t.next)}function Ry(i,e){let t=e,n=i.x,r=i.y,a=-1/0,l;if(As(i,t))return t;do{if(As(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let _=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=n&&_>a&&(a=_,l=t.x<t.next.x?t:t.next,_===n))return l}t=t.next}while(t!==e);if(!l)return null;let c=l,u=l.x,d=l.y,p=1/0;t=l;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Mp(r<d?n:a,r,u,d,r<d?a:n,r,t.x,t.y)){let _=Math.abs(r-t.y)/(n-t.x);Oa(t,i)&&(_<p||_===p&&(t.x>l.x||t.x===l.x&&Cy(l,t)))&&(l=t,p=_)}t=t.next}while(t!==c);return l}function Cy(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function Py(i,e,t,n){let r=i;do r.z===0&&(r.z=eu(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Iy(r)}function Iy(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let l=n,c=0;for(let d=0;d<t&&(c++,l=l.nextZ,!!l);d++);let u=t;for(;c>0||u>0&&l;)c!==0&&(u===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,c--):(r=l,l=l.nextZ,u--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=l}a.nextZ=null,t*=2}while(e>1);return i}function eu(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ly(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mp(i,e,t,n,r,a,l,c){return(r-l)*(e-c)>=(i-l)*(a-c)&&(i-l)*(n-c)>=(t-l)*(e-c)&&(t-l)*(a-c)>=(r-l)*(n-c)}function ha(i,e,t,n,r,a,l,c){return!(i===l&&e===c)&&Mp(i,e,t,n,r,a,l,c)}function Dy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fy(i,e)&&(Oa(i,e)&&Oa(e,i)&&Ny(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||As(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function As(i,e){return i.x===e.x&&i.y===e.y}function bp(i,e,t,n){let r=ol(Kt(i,e,t)),a=ol(Kt(i,e,n)),l=ol(Kt(t,n,i)),c=ol(Kt(t,n,e));return!!(r!==a&&l!==c||r===0&&al(i,t,e)||a===0&&al(i,n,e)||l===0&&al(t,i,n)||c===0&&al(t,e,n))}function al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ol(i){return i>0?1:i<0?-1:0}function Fy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&bp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function Ny(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wp(i,e){let t=tu(i.i,i.x,i.y),n=tu(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Rf(i,e,t,n){let r=tu(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uy(i,e,t,n){let r=0;for(let a=e,l=t-n;a<t;a+=n)r+=(i[l]-i[a])*(i[a+1]+i[l+1]),l=a;return r}var nu=class{static triangulate(e,t,n=2){return xy(e,t,n)}},Dr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Cf(e),Pf(n,e);let l=e.length;t.forEach(Cf);for(let u=0;u<t.length;u++)r.push(l),l+=t[u].length,Pf(n,t[u]);let c=nu.triangulate(n,r);for(let u=0;u<c.length;u+=3)a.push(c.slice(u,u+3));return a}};function Cf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ka=class i extends xn{constructor(e=new Ts([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];l(d)}this.setAttribute("position",new zt(r,3)),this.setAttribute("uv",new zt(a,2)),this.computeVertexNormals();function l(c){let u=[],d=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,_=t.depth!==void 0?t.depth:1,v=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:g-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,L=t.UVGenerator!==void 0?t.UVGenerator:Oy,F,I=!1,O,D,b,T;if(y){F=y.getSpacedPoints(p),I=!0,v=!1;let pe=y.isCatmullRomCurve3?y.closed:!1;O=y.computeFrenetFrames(p,pe),D=new G,b=new G,T=new G}v||(x=0,g=0,M=0,A=0);let X=c.extractPoints(d),k=X.shape,J=X.holes;!Dr.isClockWise(k)&&(k=k.reverse());for(let pe=0,Te=J.length;pe<Te;pe++){let Re=J[pe];Dr.isClockWise(Re)&&(J[pe]=Re.reverse())}function $(pe){let Re=10000000000000001e-36,We=pe[0];for(let Ue=1;Ue<=pe.length;Ue++){let dt=Ue%pe.length,et=pe[dt],St=et.x-We.x,gt=et.y-We.y,Et=St*St+gt*gt,V=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(We.x),Math.abs(We.y)),Xt=Re*V*V;if(Et<=Xt){pe.splice(dt,1),Ue--;continue}We=et}}$(k),J.forEach($);let Q=J.length,ie=k;for(let pe=0;pe<Q;pe++){let Te=J[pe];k=k.concat(Te)}function oe(pe,Te,Re){return Te||lt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Te,Re)}let K=k.length;function me(pe,Te,Re){let We,Ue,dt,et=pe.x-Te.x,St=pe.y-Te.y,gt=Re.x-pe.x,Et=Re.y-pe.y,V=et*et+St*St,Xt=et*Et-St*gt;if(Math.abs(Xt)>Number.EPSILON){let _t=Math.sqrt(V),Ut=Math.sqrt(gt*gt+Et*Et),Me=Te.x-St/_t,Rt=Te.y+et/_t,tt=Re.x-Et/Ut,ct=Re.y+gt/Ut,N=((tt-Me)*Et-(ct-Rt)*gt)/(et*Et-St*gt);We=Me+et*N-pe.x,Ue=Rt+St*N-pe.y;let C=We*We+Ue*Ue;if(C<=2)return new Ce(We,Ue);dt=Math.sqrt(C/2)}else{let _t=!1;et>Number.EPSILON?gt>Number.EPSILON&&(_t=!0):et<-Number.EPSILON?gt<-Number.EPSILON&&(_t=!0):Math.sign(St)===Math.sign(Et)&&(_t=!0),_t?(We=-St,Ue=et,dt=Math.sqrt(V)):(We=et,Ue=St,dt=Math.sqrt(V/2))}return new Ce(We/dt,Ue/dt)}let se=[];for(let pe=0,Te=ie.length,Re=Te-1,We=pe+1;pe<Te;pe++,Re++,We++)Re===Te&&(Re=0),We===Te&&(We=0),se[pe]=me(ie[pe],ie[Re],ie[We]);let ge=[],Fe,Xe=se.concat();for(let pe=0,Te=Q;pe<Te;pe++){let Re=J[pe];Fe=[];for(let We=0,Ue=Re.length,dt=Ue-1,et=We+1;We<Ue;We++,dt++,et++)dt===Ue&&(dt=0),et===Ue&&(et=0),Fe[We]=me(Re[We],Re[dt],Re[et]);ge.push(Fe),Xe=Xe.concat(Fe)}let ut;if(x===0)ut=Dr.triangulateShape(ie,J);else{let pe=[],Te=[];for(let Re=0;Re<x;Re++){let We=Re/x,Ue=g*Math.cos(We*Math.PI/2),dt=M*Math.sin(We*Math.PI/2)+A;for(let et=0,St=ie.length;et<St;et++){let gt=oe(ie[et],se[et],dt);je(gt.x,gt.y,-Ue),We===0&&pe.push(gt)}for(let et=0,St=Q;et<St;et++){let gt=J[et];Fe=ge[et];let Et=[];for(let V=0,Xt=gt.length;V<Xt;V++){let _t=oe(gt[V],Fe[V],dt);je(_t.x,_t.y,-Ue),We===0&&Et.push(_t)}We===0&&Te.push(Et)}}ut=Dr.triangulateShape(pe,Te)}let le=ut.length,ze=M+A;for(let pe=0;pe<K;pe++){let Te=v?oe(k[pe],Xe[pe],ze):k[pe];I?(b.copy(O.normals[0]).multiplyScalar(Te.x),D.copy(O.binormals[0]).multiplyScalar(Te.y),T.copy(F[0]).add(b).add(D),je(T.x,T.y,T.z)):je(Te.x,Te.y,0)}for(let pe=1;pe<=p;pe++)for(let Te=0;Te<K;Te++){let Re=v?oe(k[Te],Xe[Te],ze):k[Te];I?(b.copy(O.normals[pe]).multiplyScalar(Re.x),D.copy(O.binormals[pe]).multiplyScalar(Re.y),T.copy(F[pe]).add(b).add(D),je(T.x,T.y,T.z)):je(Re.x,Re.y,_/p*pe)}for(let pe=x-1;pe>=0;pe--){let Te=pe/x,Re=g*Math.cos(Te*Math.PI/2),We=M*Math.sin(Te*Math.PI/2)+A;for(let Ue=0,dt=ie.length;Ue<dt;Ue++){let et=oe(ie[Ue],se[Ue],We);je(et.x,et.y,_+Re)}for(let Ue=0,dt=J.length;Ue<dt;Ue++){let et=J[Ue];Fe=ge[Ue];for(let St=0,gt=et.length;St<gt;St++){let Et=oe(et[St],Fe[St],We);I?je(Et.x,Et.y+F[p-1].y,F[p-1].x+Re):je(Et.x,Et.y,_+Re)}}}$e(),qe();function $e(){let pe=r.length/3;if(v){let Te=0,Re=K*Te;for(let We=0;We<le;We++){let Ue=ut[We];Ft(Ue[2]+Re,Ue[1]+Re,Ue[0]+Re)}Te=p+x*2,Re=K*Te;for(let We=0;We<le;We++){let Ue=ut[We];Ft(Ue[0]+Re,Ue[1]+Re,Ue[2]+Re)}}else{for(let Te=0;Te<le;Te++){let Re=ut[Te];Ft(Re[2],Re[1],Re[0])}for(let Te=0;Te<le;Te++){let Re=ut[Te];Ft(Re[0]+K*p,Re[1]+K*p,Re[2]+K*p)}}n.addGroup(pe,r.length/3-pe,0)}function qe(){let pe=r.length/3,Te=0;Ae(ie,Te),Te+=ie.length;for(let Re=0,We=J.length;Re<We;Re++){let Ue=J[Re];Ae(Ue,Te),Te+=Ue.length}n.addGroup(pe,r.length/3-pe,1)}function Ae(pe,Te){let Re=pe.length;for(;--Re>=0;){let We=Re,Ue=Re-1;Ue<0&&(Ue=pe.length-1);for(let dt=0,et=p+x*2;dt<et;dt++){let St=K*dt,gt=K*(dt+1),Et=Te+We+St,V=Te+Ue+St,Xt=Te+Ue+gt,_t=Te+We+gt;_e(Et,V,Xt,_t)}}}function je(pe,Te,Re){u.push(pe),u.push(Te),u.push(Re)}function Ft(pe,Te,Re){Ne(pe),Ne(Te),Ne(Re);let We=r.length/3,Ue=L.generateTopUV(n,r,We-3,We-2,We-1);At(Ue[0]),At(Ue[1]),At(Ue[2])}function _e(pe,Te,Re,We){Ne(pe),Ne(Te),Ne(We),Ne(Te),Ne(Re),Ne(We);let Ue=r.length/3,dt=L.generateSideWallUV(n,r,Ue-6,Ue-3,Ue-2,Ue-1);At(dt[0]),At(dt[1]),At(dt[3]),At(dt[1]),At(dt[2]),At(dt[3])}function Ne(pe){r.push(u[pe*3+0]),r.push(u[pe*3+1]),r.push(u[pe*3+2])}function At(pe){a.push(pe.x),a.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return By(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,l=e.shapes.length;a<l;a++){let c=t[e.shapes[a]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Il[r.type]().fromJSON(r)),new i(n,e.options)}},Oy={generateTopUV:function(i,e,t,n,r){let a=e[t*3],l=e[t*3+1],c=e[n*3],u=e[n*3+1],d=e[r*3],p=e[r*3+1];return[new Ce(a,l),new Ce(c,u),new Ce(d,p)]},generateSideWallUV:function(i,e,t,n,r,a){let l=e[t*3],c=e[t*3+1],u=e[t*3+2],d=e[n*3],p=e[n*3+1],_=e[n*3+2],v=e[r*3],g=e[r*3+1],M=e[r*3+2],A=e[a*3],x=e[a*3+1],y=e[a*3+2];return Math.abs(c-p)<Math.abs(l-d)?[new Ce(l,1-u),new Ce(d,1-_),new Ce(v,1-M),new Ce(A,1-y)]:[new Ce(c,1-u),new Ce(p,1-_),new Ce(g,1-M),new Ce(x,1-y)]}};function By(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rs=class i extends xn{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bt(r,0,Math.PI*2);let a=[],l=[],c=[],u=[],d=[],p=1/t,_=new G,v=new Ce,g=new G,M=new G,A=new G,x=0,y=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,A.copy(g),g.normalize(),u.push(g.x,g.y,g.z);break;case e.length-1:A.normalize(),u.push(A.x,A.y,A.z);break;default:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,M.copy(g),g.x+=A.x,g.y+=A.y,g.z+=A.z,g.normalize(),u.push(g.x,g.y,g.z),A.copy(M)}for(let L=0;L<=t;L++){let F=n+L*p*r,I=Math.sin(F),O=Math.cos(F);for(let D=0;D<=e.length-1;D++){_.x=e[D].x*I,_.y=e[D].y,_.z=e[D].x*O,l.push(_.x,_.y,_.z),v.x=L/t,v.y=D/(e.length-1),c.push(v.x,v.y);let b=u[3*D+0]*I,T=u[3*D+1],X=u[3*D+0]*O;d.push(b,T,X)}}for(let L=0;L<t;L++)for(let F=0;F<e.length-1;F++){let I=F+L*e.length,O=I,D=I+e.length,b=I+e.length+1,T=I+1;a.push(O,D,T),a.push(b,T,D)}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("uv",new zt(c,2)),this.setAttribute("normal",new zt(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Yi=class i extends xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,l=t/2,c=Math.floor(n),u=Math.floor(r),d=c+1,p=u+1,_=e/c,v=t/u,g=[],M=[],A=[],x=[];for(let y=0;y<p;y++){let L=y*v-l;for(let F=0;F<d;F++){let I=F*_-a;M.push(I,-L,0),A.push(0,0,1),x.push(F/c),x.push(1-y/u)}}for(let y=0;y<u;y++)for(let L=0;L<c;L++){let F=L+d*y,I=L+d*(y+1),O=L+1+d*(y+1),D=L+1+d*y;g.push(F,I,D),g.push(I,O,D)}this.setIndex(g),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cs=class i extends xn{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:l,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(l+c,Math.PI),d=0,p=[],_=new G,v=new G,g=[],M=[],A=[],x=[];for(let y=0;y<=n;y++){let L=[],F=y/n,I=l+F*c,O=e*Math.cos(I),D=Math.sqrt(e*e-O*O),b=0;y===0&&l===0?b=.5/t:y===n&&u===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let X=T/t,k=r+X*a;_.x=-D*Math.cos(k),_.y=O,_.z=D*Math.sin(k),M.push(_.x,_.y,_.z),v.copy(_).normalize(),A.push(v.x,v.y,v.z),x.push(X+b,1-F),L.push(d++)}p.push(L)}for(let y=0;y<n;y++)for(let L=0;L<t;L++){let F=p[y][L+1],I=p[y][L],O=p[y+1][L],D=p[y+1][L+1];(y!==0||l>0)&&g.push(F,I,D),(y!==n-1||u<Math.PI)&&g.push(I,O,D)}this.setIndex(g),this.setAttribute("position",new zt(M,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class i extends xn{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:l,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let u=[],d=[],p=[],_=[],v=new G,g=new G,M=new G;for(let A=0;A<=n;A++){let x=l+A/n*c;for(let y=0;y<=r;y++){let L=y/r*a;g.x=(e+t*Math.cos(x))*Math.cos(L),g.y=(e+t*Math.cos(x))*Math.sin(L),g.z=t*Math.sin(x),d.push(g.x,g.y,g.z),v.x=e*Math.cos(L),v.y=e*Math.sin(L),M.subVectors(g,v).normalize(),p.push(M.x,M.y,M.z),_.push(y/r),_.push(A/n)}}for(let A=1;A<=n;A++)for(let x=1;x<=r;x++){let y=(r+1)*A+x-1,L=(r+1)*(A-1)+x-1,F=(r+1)*(A-1)+x,I=(r+1)*A+x;u.push(y,L,I),u.push(L,F,I)}this.setIndex(u),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var za=class i extends xn{constructor(e=new Na(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let l=e.computeFrenetFrames(t,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let c=new G,u=new G,d=new Ce,p=new G,_=[],v=[],g=[],M=[];A(),this.setIndex(M),this.setAttribute("position",new zt(_,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(g,2));function A(){for(let F=0;F<t;F++)x(F);x(a===!1?t:0),L(),y()}function x(F){p=e.getPointAt(F/t,p);let I=l.normals[F],O=l.binormals[F];for(let D=0;D<=r;D++){let b=D/r*Math.PI*2,T=Math.sin(b),X=-Math.cos(b);u.x=X*I.x+T*O.x,u.y=X*I.y+T*O.y,u.z=X*I.z+T*O.z,u.normalize(),v.push(u.x,u.y,u.z),c.x=p.x+n*u.x,c.y=p.y+n*u.y,c.z=p.z+n*u.z,_.push(c.x,c.y,c.z)}}function y(){for(let F=1;F<=t;F++)for(let I=1;I<=r;I++){let O=(r+1)*(F-1)+(I-1),D=(r+1)*F+(I-1),b=(r+1)*F+I,T=(r+1)*(F-1)+I;M.push(O,D,T),M.push(D,b,T)}}function L(){for(let F=0;F<=t;F++)for(let I=0;I<=r;I++)d.x=F/t,d.y=I/r,g.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(If(r))r.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(If(r[0])){let a=[];for(let l=0,c=r.length;l<c;l++)a[l]=r[l].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let r in n)e[r]=n[r]}return e}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ky(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Ep={clone:Wr,merge:Tn},zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zy,this.fragmentShader=Gy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"v3":this.uniforms[n].value=new G().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ps=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends Ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fl=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ll(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var lr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];e:{t:{let l;n:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(a=r,r=t[++n],e<r)break t}l=t.length;break n}if(!(e>=a)){let c=t[1];e<c&&(n=2,a=c);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=t[--n-1],e>=a)break t}l=n,n=0;break n}break e}for(;n<l;){let c=n+l>>>1;e<t[c]?l=c:n=c+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let l=0;l!==r;++l)t[l]=n[a+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends lr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,l=e+1,c=r[a],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case Kh:a=e,c=2*t-n;break;case jh:a=r.length-2,c=t+r[a]-r[a+1];break;default:a=e,c=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Kh:l=e,u=2*n-t;break;case jh:l=1,u=n+r[1]-r[0];break;default:l=e-1,u=t}let d=(n-t)*.5,p=this.valueSize;this._weightPrev=d/(t-c),this._weightNext=d/(u-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this._offsetPrev,_=this._offsetNext,v=this._weightPrev,g=this._weightNext,M=(n-t)/(r-t),A=M*M,x=A*M,y=-v*x+2*v*A-v*M,L=(1+v)*x+(-1.5-2*v)*A+(-.5+v)*M+1,F=(-1-g)*x+(1.5+g)*A+.5*M,I=g*x-g*A;for(let O=0;O!==c;++O)a[O]=y*l[p+O]+L*l[d+O]+F*l[u+O]+I*l[_+O];return a}},Ol=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=(n-t)/(r-t),_=1-p;for(let v=0;v!==c;++v)a[v]=l[d+v]*_+l[u+v]*p;return a}},Bl=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kl=class extends lr{interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=e*c,d=u-c,p=this.inTangents,_=this.outTangents;if(!p||!_){let M=(n-t)/(r-t),A=1-M;for(let x=0;x!==c;++x)a[x]=l[d+x]*A+l[u+x]*M;return a}let v=c*2,g=e-1;for(let M=0;M!==c;++M){let A=l[d+M],x=l[u+M],y=g*v+M*2,L=_[y],F=_[y+1],I=e*v+M*2,O=p[I],D=p[I+1],b=Hy(n,t,L,O,r);a[M]=Tp(b,A,F,D,x)}return a}};function Tp(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function Vy(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function Hy(i,e,t,n,r){let a=(i-e)/(r-e);for(let l=0;l<8;l++){let c=Tp(a,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let u=Vy(a,e,t,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-c/u))}return a}var Vn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ll(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case Ml:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ll(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ll(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<e;)++a;for(;l!==-1&&n[l]>t;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let c=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*c,l*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let c=0;c!==a;c++){let u=n[c];if(typeof u=="number"&&isNaN(u)){lt("KeyframeTrack: Time is not a valid number.",this,c,u),e=!1;break}if(l!==null&&l>u){lt("KeyframeTrack: Out of order keys.",this,c,u,l),e=!1;break}l=u}if(r!==void 0&&Hv(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){lt("KeyframeTrack: Value is not a valid number.",this,c,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dl,a=e.length-1,l=1;for(let c=1;c<a;++c){let u=!1,d=e[c],p=e[c+1];if(d!==p&&(c!==1||d!==e[0]))if(r)u=!0;else{let _=c*n,v=_-n,g=_+n;for(let M=0;M!==n;++M){let A=t[_+M];if(A!==t[v+M]||A!==t[g+M]){u=!0;break}}}if(u){if(c!==l){e[l]=e[c];let _=c*n,v=l*n;for(let g=0;g!==n;++g)t[v+g]=t[_+g]}++l}}if(a>0){e[l]=e[a];for(let c=a*n,u=l*n,d=0;d!==n;++d)t[u+d]=t[c+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ll(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Ml;var cr=class extends Vn{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=fa;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}};zl.prototype.ValueTypeName="color";var Gl=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}};Gl.prototype.ValueTypeName="number";var Vl=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(n-t)/(r-t),d=e*c;for(let p=d+c;d!==p;d+=4)Kn.slerpFlat(a,0,l,d-c,l,d,u);return a}},Va=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Vn{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=fa;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Vn{constructor(e,t,n,r){super(e,t,n,r)}};Hl.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,n){let r=this,a=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){c++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,c),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,c),l===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,_){return d.push(p,_),this},this.removeHandler=function(p){let _=d.indexOf(p);return _!==-1&&d.splice(_,2),this},this.getHandler=function(p){for(let _=0,v=d.length;_<v;_+=2){let g=d[_],M=d[_+1];if(g.global&&(g.lastIndex=0),g.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ap=new Wl,Xl=class{constructor(e){this.manager=e!==void 0?e:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Yh=new kt,Ff=new G,Nf=new G,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,c=r?r.w/a.y:1,u=r?r.x/a.x:0,d=r?r.y/a.y:0;e.coordinateSystem===ys||e.reversedDepth?t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),t.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new G,hl=new Kn,Si=new G,Ha=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cl,hl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Si.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ar=new G,Uf=new Ce,Of=new Ce,yn=class extends Ha{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Of),t.subVectors(Of,Uf)}setViewOffset(e,t,n,r,a,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mh*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,t-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iu=class extends Ls{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_a*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ds=class extends Is{constructor(e,t,n=0,r=Math.PI/3,a=0,l=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=r,this.penumbra=a,this.decay=l,this.map=null,this.shadow=new iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends Ls{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Is{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wa=class extends Ha{constructor(e=-1,t=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,l=n+e,c=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,c-=p*this.view.offsetY,u=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends Ls{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,Fs=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new yn(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new yn(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new yn(ps,ms,e,t);c.layers=this.layers,this.add(c);let u=new yn(ps,ms,e,t);u.layers=this.layers,this.add(u);let d=new yn(ps,ms,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,l,c,u]=t;for(let d of t)this.remove(d);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,l,c,u,d,p]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(_,v,g),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},$l=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Wy=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",Xy="[^"+Uu.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Ou),qy=/(WCOD+)?/.source.replace("WCOD",Xy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Zy=new RegExp("^"+$y+qy+Yy+Jy+"$"),Ky=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],au=class{constructor(e,t,n){let r=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wy,"")}static parseTrackName(e){let t=Zy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Ky.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let l=0;l<a.length;l++){let c=a[l];if(c.name===t||c.uuid===t)return c;let u=n(c.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(t.objectIndex)||ul.includes(r)||ul.includes(a)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===d){d=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[r];if(l===void 0){let d=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(l[a]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=au;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a1=new Float32Array(1);var ou=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};function Bu(i,e,t,n){let r=jy(n);switch(t){case Tu:return i*e;case Ql:return i*e/r.components*r.byteLength;case ec:return i*e/r.components*r.byteLength;case fr:return i*e*2/r.components*r.byteLength;case tc:return i*e*2/r.components*r.byteLength;case Au:return i*e*3/r.components*r.byteLength;case ui:return i*e*4/r.components*r.byteLength;case nc:return i*e*4/r.components*r.byteLength;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case ic:case sc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:case eo:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jy(i){switch(i){case Nn:case Mu:return{byteLength:1,components:1};case Os:case bu:case hi:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case ci:case Zl:case Wn:return{byteLength:4,components:1};case wu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jp(){let i=null,e=!1,t=null,n=null;function r(a,l){n=i.requestAnimationFrame(r),t(a,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function ex(i){let e=new WeakMap;function t(u,d){let p=u.array,_=u.usage,v=p.byteLength,g=i.createBuffer();i.bindBuffer(d,g),i.bufferData(d,p,_),u.onUploadCallback();let M;if(p instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=i.HALF_FLOAT;else if(p instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=i.SHORT;else if(p instanceof Uint32Array)M=i.UNSIGNED_INT;else if(p instanceof Int32Array)M=i.INT;else if(p instanceof Int8Array)M=i.BYTE;else if(p instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:v}}function n(u,d,p){let _=d.array,v=d.updateRanges;if(i.bindBuffer(p,u),v.length===0)i.bufferSubData(p,0,_);else{v.sort(r);let g=0;for(let M=1;M<v.length;M++){let A=v[g],x=v[M];x.start<=A.start+A.count+1?A.count=Math.max(A.count,x.start+x.count-A.start):(++g,v[g]=x)}v.length=g+1;for(let M=0,A=v.length;M<A;M++){let x=v[M];i.bufferSubData(p,x.start*_.BYTES_PER_ELEMENT,_,x.start,x.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let _=e.get(u);(!_||_.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,d));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,d),p.version=u.version}}return{get:a,remove:l,update:c}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$x=`#ifdef USE_ANISOTROPY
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`uniform sampler2D dfgLUT;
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
}`,Qx=`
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
#endif`,rS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,dS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fS=`#ifdef USE_INSTANCING_MORPH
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
#endif`,_S=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,yS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bS=`#ifdef USE_NORMALMAP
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
}`,PS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,US=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,zS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GS=`#ifdef USE_SKINNING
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
#endif`,VS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HS=`#ifdef USE_SKINNING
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
#endif`,XS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YS=`#ifdef USE_TRANSMISSION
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
#endif`,JS=`#ifdef USE_TRANSMISSION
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tM=`uniform sampler2D t2D;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`uniform float backgroundBlurriness;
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
}`,lM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#define LAMBERT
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
}`,_M=`#define LAMBERT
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
}`,vM=`#define MATCAP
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
}`,yM=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,SM=`#define NORMAL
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
}`,MM=`#define PHONG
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
}`,bM=`#define PHONG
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
}`,wM=`#define STANDARD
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
}`,EM=`#define STANDARD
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
}`,TM=`#define TOON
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
}`,AM=`#define TOON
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
}`,RM=`uniform float size;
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
}`,CM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,IM=`uniform vec3 color;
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
}`,LM=`uniform float rotation;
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
}`,DM=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:rx,alphatest_fragment:sx,alphatest_pars_fragment:ax,aomap_fragment:ox,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:dx,bsdfs:fx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:_x,clipping_planes_pars_vertex:vx,clipping_planes_vertex:yx,color_fragment:xx,color_pars_fragment:Sx,color_pars_vertex:Mx,color_vertex:bx,common:wx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Fx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:$x,envmap_vertex:Ux,fog_vertex:Ox,fog_pars_vertex:Bx,fog_fragment:kx,fog_pars_fragment:zx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:eS,lights_fragment_end:tS,lightprobes_pars_fragment:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:aS,map_fragment:oS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:hS,metalnessmap_fragment:uS,metalnessmap_pars_fragment:dS,morphinstance_vertex:fS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:gS,morphtarget_vertex:_S,normal_fragment_begin:vS,normal_fragment_maps:yS,normal_pars_fragment:xS,normal_pars_vertex:SS,normal_vertex:MS,normalmap_pars_fragment:bS,clearcoat_normal_fragment_begin:wS,clearcoat_normal_fragment_maps:ES,clearcoat_pars_fragment:TS,iridescence_pars_fragment:AS,opaque_fragment:RS,packing:CS,premultiplied_alpha_fragment:PS,project_vertex:IS,dithering_fragment:LS,dithering_pars_fragment:DS,roughnessmap_fragment:FS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:US,shadowmap_pars_vertex:OS,shadowmap_vertex:BS,shadowmask_pars_fragment:kS,skinbase_vertex:zS,skinning_pars_vertex:GS,skinning_vertex:VS,skinnormal_vertex:HS,specularmap_fragment:WS,specularmap_pars_fragment:XS,tonemapping_fragment:$S,tonemapping_pars_fragment:qS,transmission_fragment:YS,transmission_pars_fragment:JS,uv_pars_fragment:ZS,uv_pars_vertex:KS,uv_vertex:jS,worldpos_vertex:QS,background_vert:eM,background_frag:tM,backgroundCube_vert:nM,backgroundCube_frag:iM,cube_vert:rM,cube_frag:sM,depth_vert:aM,depth_frag:oM,distance_vert:lM,distance_frag:cM,equirect_vert:hM,equirect_frag:uM,linedashed_vert:dM,linedashed_frag:fM,meshbasic_vert:pM,meshbasic_frag:mM,meshlambert_vert:gM,meshlambert_frag:_M,meshmatcap_vert:vM,meshmatcap_frag:yM,meshnormal_vert:xM,meshnormal_frag:SM,meshphong_vert:MM,meshphong_frag:bM,meshphysical_vert:wM,meshphysical_frag:EM,meshtoon_vert:TM,meshtoon_frag:AM,points_vert:RM,points_frag:CM,shadow_vert:PM,shadow_frag:IM,sprite_vert:LM,sprite_frag:DM},so=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ra(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),a=new Pi({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:zr});a.uniforms.tEquirect.value=t;let l=new Gt(r,a),c=t.minFilter;return t.minFilter===Vr&&(t.minFilter=Pn),new Fs(1,10,this).update(e,l),t.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,r);e.setRenderTarget(a)}},Uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Gt(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,e,t){return new so(i,{minFilter:Vr,generateMipmaps:e,type:hi,colorSpace:pa,depthBuffer:t})}function Gs(i,e,t){return new Pi({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Sn,blending:zr,depthTest:!1,depthWrite:!1})}function Rp(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cp(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var FM=256,Pp=256,NM=512,Gu=class{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Dc(6/a),16),FM),c=Math.min(2*l,Pp),u=2/c,d=2/l,p=Math.max(Math.sqrt(Math.max(a*a-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Oc(l,!1,!1),n.texture.minFilter=Pn);let _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=UM());let v=this._blurMaterial.uniforms;return v.envMap.value=_.texture,v.falloff.value=-.5/(p*p),v.level.value=Math.log2(_.width/c),v.sourceSize.value=c,v.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ji||e.mapping===dr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Dc(r),Pp),NM);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function UM(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Fi={basic:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Tn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Tn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Tn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ft(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Tn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Tn([He.points,He.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Tn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Tn([He.common,He.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Tn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Tn([He.sprite,He.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Tn([He.common,He.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Tn([He.lights,He.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Fi.physical={uniforms:Tn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Fc={r:0,b:0,g:0},OM=new kt,Zp=new pt;Zp.set(-1,0,0,0,1,0,0,0,1);function BM(i,e,t,n,r,a){let l=new ft(0),c=r===!0?0:1,u,d,p=null,_=0,v=null,g=new WeakMap,M=null;function A(O){let D=O.isScene===!0?O.background:null;if(D&&D.isTexture){let b=D.mapping;(b===Ji||b===dr||b===Ya||b===Ja)&&O.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=x(O):D=e.get(D)}return D}function x(O){let D=O.background,b=g.get(O);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},g.set(O,b));let T=O.backgroundBlurriness;if(b.texture!==D||b.version!==D.pmremVersion||b.blurriness!==T){let X=D.image;if(!(X&&(D.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;M===null&&(M=new Gu(i)),b.renderTarget=M.fromTexture(D,T,b.renderTarget),b.texture!==D&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),D.addEventListener("dispose",b.onTextureDispose),b.texture=D),b.version=D.pmremVersion,b.blurriness=T}return b.renderTarget.texture}function y(O){let D=!1,b=A(O);b===null?F(l,c):b&&b.isColor&&(F(b,1),D=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function L(O,D){let b=A(D);b&&b.isCubeTexture?(d===void 0&&(d=new Gt(new Ri(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Wr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,X,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=b,d.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(OM.makeRotationFromEuler(D.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Zp),d.material.toneMapped=Pt.getTransfer(b.colorSpace)!==Wt,(p!==b||_!==b.version||v!==i.toneMapping)&&(d.material.needsUpdate=!0,p=b,_=b.version,v=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(u===void 0&&(u=new Gt(new Yi(2,2),new Pi({name:"BackgroundMaterial",uniforms:Wr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=b,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.toneMapped=Pt.getTransfer(b.colorSpace)!==Wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),u.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||_!==b.version||v!==i.toneMapping)&&(u.material.needsUpdate=!0,p=b,_=b.version,v=i.toneMapping),u.layers.enableAll(),O.unshift(u,u.geometry,u.material,0,0,null))}function F(O,D){O.getRGB(Fc,Nu(i)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,D,a)}function I(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),g=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return l},setClearColor:function(O,D=1){l.set(O),c=D,F(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(O){c=O,F(l,c)},render:y,addToRenderList:L,dispose:I}}function kM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=v(null),a=r,l=!1;function c(J,B,$,Q,ie){let oe=!1,K=_(J,Q,$,B);a!==K&&(a=K,d(a.object)),oe=g(J,Q,$,ie),oe&&M(J,Q,$,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(oe||l)&&(l=!1,I(J,B,$,Q),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function u(){return i.createVertexArray()}function d(J){return i.bindVertexArray(J)}function p(J){return i.deleteVertexArray(J)}function _(J,B,$,Q){let ie=Q.wireframe===!0,oe=n[B.id];oe===void 0&&(oe={},n[B.id]=oe);let K=J.isInstancedMesh===!0?J.id:0,me=oe[K];me===void 0&&(me={},oe[K]=me);let se=me[$.id];se===void 0&&(se={},me[$.id]=se);let ge=se[ie];return ge===void 0&&(ge=v(u()),se[ie]=ge),ge}function v(J){let B=[],$=[],Q=[];for(let ie=0;ie<t;ie++)B[ie]=0,$[ie]=0,Q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:Q,object:J,attributes:{},index:null}}function g(J,B,$,Q){let ie=a.attributes,oe=B.attributes,K=0,me=$.getAttributes();for(let se in me)if(me[se].location>=0){let Fe=ie[se],Xe=oe[se];if(Xe===void 0&&(se==="instanceMatrix"&&J.instanceMatrix&&(Xe=J.instanceMatrix),se==="instanceColor"&&J.instanceColor&&(Xe=J.instanceColor)),Fe===void 0||Fe.attribute!==Xe||Xe&&Fe.data!==Xe.data)return!0;K++}return a.attributesNum!==K||a.index!==Q}function M(J,B,$,Q){let ie={},oe=B.attributes,K=0,me=$.getAttributes();for(let se in me)if(me[se].location>=0){let Fe=oe[se];Fe===void 0&&(se==="instanceMatrix"&&J.instanceMatrix&&(Fe=J.instanceMatrix),se==="instanceColor"&&J.instanceColor&&(Fe=J.instanceColor));let Xe={};Xe.attribute=Fe,Fe&&Fe.data&&(Xe.data=Fe.data),ie[se]=Xe,K++}a.attributes=ie,a.attributesNum=K,a.index=Q}function A(){let J=a.newAttributes;for(let B=0,$=J.length;B<$;B++)J[B]=0}function x(J){y(J,0)}function y(J,B){let $=a.newAttributes,Q=a.enabledAttributes,ie=a.attributeDivisors;$[J]=1,Q[J]===0&&(i.enableVertexAttribArray(J),Q[J]=1),ie[J]!==B&&(i.vertexAttribDivisor(J,B),ie[J]=B)}function L(){let J=a.newAttributes,B=a.enabledAttributes;for(let $=0,Q=B.length;$<Q;$++)B[$]!==J[$]&&(i.disableVertexAttribArray($),B[$]=0)}function F(J,B,$,Q,ie,oe,K){K===!0?i.vertexAttribIPointer(J,B,$,ie,oe):i.vertexAttribPointer(J,B,$,Q,ie,oe)}function I(J,B,$,Q){A();let ie=Q.attributes,oe=$.getAttributes(),K=B.defaultAttributeValues;for(let me in oe){let se=oe[me];if(se.location>=0){let ge=ie[me];if(ge===void 0&&(me==="instanceMatrix"&&J.instanceMatrix&&(ge=J.instanceMatrix),me==="instanceColor"&&J.instanceColor&&(ge=J.instanceColor)),ge!==void 0){let Fe=ge.normalized,Xe=ge.itemSize,ut=e.get(ge);if(ut===void 0)continue;let le=ut.buffer,ze=ut.type,$e=ut.bytesPerElement,qe=ze===i.INT||ze===i.UNSIGNED_INT||ge.gpuType===Zl;if(ge.isInterleavedBufferAttribute){let Ae=ge.data,je=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Ft=ge.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let _e=0;_e<se.locationSize;_e++)y(se.location+_e,Ae.meshPerAttribute);J.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let _e=0;_e<se.locationSize;_e++)x(se.location+_e);i.bindBuffer(i.ARRAY_BUFFER,le);for(let _e=0;_e<se.locationSize;_e++)F(se.location+_e,Xe/se.locationSize,ze,Fe,je*$e,(Ft+Xe/se.locationSize*_e)*$e,qe)}else{if(ge.isInstancedBufferAttribute){for(let Ae=0;Ae<se.locationSize;Ae++)y(se.location+Ae,ge.meshPerAttribute);J.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ae=0;Ae<se.locationSize;Ae++)x(se.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ae=0;Ae<se.locationSize;Ae++)F(se.location+Ae,Xe/se.locationSize,ze,Fe,Xe*$e,Xe/se.locationSize*Ae*$e,qe)}}else if(K!==void 0){let Fe=K[me];if(Fe!==void 0)switch(Fe.length){case 2:i.vertexAttrib2fv(se.location,Fe);break;case 3:i.vertexAttrib3fv(se.location,Fe);break;case 4:i.vertexAttrib4fv(se.location,Fe);break;default:i.vertexAttrib1fv(se.location,Fe)}}}}L()}function O(){X();for(let J in n){let B=n[J];for(let $ in B){let Q=B[$];for(let ie in Q){let oe=Q[ie];for(let K in oe)p(oe[K].object),delete oe[K];delete Q[ie]}}delete n[J]}}function D(J){if(n[J.id]===void 0)return;let B=n[J.id];for(let $ in B){let Q=B[$];for(let ie in Q){let oe=Q[ie];for(let K in oe)p(oe[K].object),delete oe[K];delete Q[ie]}}delete n[J.id]}function b(J){for(let B in n){let $=n[B];for(let Q in $){let ie=$[Q];if(ie[J.id]===void 0)continue;let oe=ie[J.id];for(let K in oe)p(oe[K].object),delete oe[K];delete ie[J.id]}}}function T(J){for(let B in n){let $=n[B],Q=J.isInstancedMesh===!0?J.id:0,ie=$[Q];if(ie!==void 0){for(let oe in ie){let K=ie[oe];for(let me in K)p(K[me].object),delete K[me];delete ie[oe]}delete $[Q],Object.keys($).length===0&&delete n[B]}}}function X(){k(),l=!0,a!==r&&(a=r,d(a.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:X,resetDefaultState:k,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:A,enableAttribute:x,disableUnusedAttributes:L}}function zM(i,e,t){let n;function r(u){n=u}function a(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawArraysInstanced(n,u,d,p),t.update(d,n,p))}function c(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];t.update(v,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function GM(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(b){return!(b!==ui&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(b){let T=b===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Nn&&b!==Wn&&!T&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",p=u(d);p!==d&&(ht("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:L,maxVaryings:F,maxFragmentUniforms:I,maxSamples:O,samples:D}}function VM(i){let e=this,t=null,n=0,r=!1,a=!1,l=new oi,c=new pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){let g=_.length!==0||v||n!==0||r;return r=v,n=_.length,g},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,v){t=p(_,v,0)},this.setState=function(_,v,g){let M=_.clippingPlanes,A=_.clipIntersection,x=_.clipShadows,y=i.get(_);if(!r||M===null||M.length===0||a&&!x)a?p(null):d();else{let L=a?0:n,F=L*4,I=y.clippingState||null;u.value=I,I=p(M,v,F,g);for(let O=0;O!==F;++O)I[O]=t[O];y.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(_,v,g,M){let A=_!==null?_.length:0,x=null;if(A!==0){if(x=u.value,M!==!0||x===null){let y=g+A*4,L=v.matrixWorldInverse;c.getNormalMatrix(L),(x===null||x.length<y)&&(x=new Float32Array(y));for(let F=0,I=g;F!==A;++F,I+=4)l.copy(_[F]).applyMatrix4(L,c),l.normal.toArray(x,I),x[I+3]=l.constant}u.value=x,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}var Ip=256,HM=3,WM=20,Kp=256,jp=16,XM=3,$M=new G,qM=new ft,zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:l=256,position:c=$M}=a,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,v=u.autoClearColor,g=u.autoClearDepth,M=u.autoClearStencil,A=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,A===null&&(e.background=u.getClearColor(qM));let x=new Fs(n,r,p);return x.position.copy(c),x.update(u,e),u.autoClear=_,u.autoClearColor=v,u.autoClearDepth=g,u.autoClearStencil=M,e.background=A,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ip,Dc(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===dr?this._setSize(e.image.length===0?Ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oc(e,!1,!1),n=Math.log2(e)-HM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YM(),this._integrationMaterial=JM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/jp);for(let l=0;l<=n;l++){let c=i.lodToRoughness(l,n);if(l>n-XM)a.roughness.value=c,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let u=c>0?Math.log2(t)+.5*Math.log2(6/(Kp*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ZM());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function YM(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function JM(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jp}},`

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
	`)}function ZM(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WM}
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
	`)}function KM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(v,g=!1){return v==null?null:g?l(v):a(v)}function a(v){if(v&&v.isTexture){let g=v.mapping;if(g===Ya||g===Ja)if(e.has(v)){let M=e.get(v).texture;return c(M,v.mapping)}else{let M=v.image;if(M&&M.height>0){let A=new so(M.height);return A.fromEquirectangularTexture(i,v),e.set(v,A),v.addEventListener("dispose",d),c(A.texture,v.mapping)}else return null}}return v}function l(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){let g=v.mapping,M=g===Ya||g===Ja,A=g===Ji||g===dr;if(M||A){let x=t.get(v),y=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return n===null&&(n=new zs(i)),x=M?n.fromEquirectangular(v,x):n.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),x.texture;if(x!==void 0)return x.texture;{let L=v.image;return M&&L&&L.height>0||A&&L&&u(L)?(n===null&&(n=new zs(i)),x=M?n.fromEquirectangular(v):n.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),v.addEventListener("dispose",p),x.texture):null}}}return v}function c(v,g){return g===Ya?v.mapping=Ji:g===Ja&&(v.mapping=dr),v}function u(v){let g=0,M=6;for(let A=0;A<M;A++)v[A]!==void 0&&g++;return g===M}function d(v){let g=v.target;g.removeEventListener("dispose",d);let M=e.get(g);M!==void 0&&(e.delete(g),M.dispose())}function p(v){let g=v.target;g.removeEventListener("dispose",p);let M=t.get(g);M!==void 0&&(t.delete(g),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:_}}function jM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Zn("WebGLRenderer: "+n+" extension not supported."),r}}}function QM(i,e,t,n){let r={},a=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function c(M){u(M.target)}function u(M){M.index!==null&&e.remove(M.index);for(let x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",c),delete r[M.id],l.unregister(M);let A=a.get(M);A&&(e.remove(A),a.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function d(M,A){return r[A.id]!==void 0||(A.addEventListener("dispose",c),r[A.id]=new WeakRef(A),l.register(A,A.id,A),t.memory.geometries++),A}function p(M){let A=M.attributes;for(let x in A)e.update(A[x],i.ARRAY_BUFFER)}function _(M){let A=M.index,x=M.attributes.position,y=0;if(x===void 0)return;let L=A!==null?A.count:x.count-1,F=x.count>=65535?ba:Ma,I=new F(Math.ceil(L/3)*6,1),O=I.array;if(A!==null){let b=A.array;y=A.version;for(let T=0,X=0;T<L;T+=3){let k=b[T+0],J=b[T+1],B=b[T+2];O[X++]=k,O[X++]=J,O[X++]=J,O[X++]=B,O[X++]=B,O[X++]=k}}else{y=x.version;for(let b=0,T=0;b<L;b+=3){let X=b+0,k=b+1,J=b+2;O[T++]=X,O[T++]=k,O[T++]=k,O[T++]=J,O[T++]=J,O[T++]=X}}I.version=y;let D=a.get(M);D&&e.remove(D),a.set(M,I)}function v(M){let A=a.get(M);if(A){let x=M.index;x!==null&&A.version<x.version&&_(M)}else _(M);return a.get(M)}function g(){for(let M in r){let A=r[M].deref();A!==void 0&&u(A)}}return{get:d,update:p,getWireframeAttribute:v,dispose:g}}function eb(i,e,t){let n;function r(_){n=_}let a,l;function c(_){a=_.type,l=_.bytesPerElement}function u(_,v){i.drawElements(n,v,a,_*l),t.update(v,n,1)}function d(_,v,g){g!==0&&(i.drawElementsInstanced(n,v,a,_*l,g),t.update(v,n,g))}function p(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,a,_,0,g);let A=0;for(let x=0;x<g;x++)A+=v[x];t.update(A,n,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function tb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,c){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=c*(a/3);break;case i.LINES:t.lines+=c*(a/2);break;case i.LINE_STRIP:t.lines+=c*(a-1);break;case i.LINE_LOOP:t.lines+=c*a;break;case i.POINTS:t.points+=c*a;break;default:lt("WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function nb(i,e,t){let n=new WeakMap,r=new Yt;function a(l,c,u){let d=l.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0,v=n.get(c);if(v===void 0||v.count!==_){let X=function(){b.dispose(),n.delete(c),c.removeEventListener("dispose",X)};v!==void 0&&v.texture.dispose();let g=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,A=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],y=c.morphAttributes.normal||[],L=c.morphAttributes.color||[],F=0;g===!0&&(F=1),M===!0&&(F=2),A===!0&&(F=3);let I=c.attributes.position.count*F,O=1;I>e.maxTextureSize&&(O=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let D=new Float32Array(I*O*4*_),b=new va(D,I,O,_);b.type=Wn,b.needsUpdate=!0;let T=F*4;for(let k=0;k<_;k++){let J=x[k],B=y[k],$=L[k],Q=I*O*4*k;for(let ie=0;ie<J.count;ie++){let oe=ie*T;g===!0&&(r.fromBufferAttribute(J,ie),D[Q+oe+0]=r.x,D[Q+oe+1]=r.y,D[Q+oe+2]=r.z,D[Q+oe+3]=0),M===!0&&(r.fromBufferAttribute(B,ie),D[Q+oe+4]=r.x,D[Q+oe+5]=r.y,D[Q+oe+6]=r.z,D[Q+oe+7]=0),A===!0&&(r.fromBufferAttribute($,ie),D[Q+oe+8]=r.x,D[Q+oe+9]=r.y,D[Q+oe+10]=r.z,D[Q+oe+11]=$.itemSize===4?r.w:1)}}v={count:_,texture:b,size:new Ce(I,O)},n.set(c,v),c.addEventListener("dispose",X)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let g=0;for(let A=0;A<d.length;A++)g+=d[A];let M=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",M),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}return{update:a}}function ib(i,e,t,n,r){let a=new WeakMap;function l(d){let p=r.render.frame,_=d.geometry,v=e.get(d,_);if(a.get(v)!==p&&(e.update(v),a.set(v,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==p&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){let g=d.skeleton;a.get(g)!==p&&(g.update(),a.set(g,p))}return v}function c(){a=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:c}}var rb={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function sb(i,e,t,n,r,a){let l=new zn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,p=new xn;p.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new zt([0,2,0,0,2,0],2));let _=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Gt(p,_),g=new Wa(-1,1,1,-1,0,1),M=null,A=null,x=!1,y,L=null,F=[],I=!1,O=performance.now();this.setSize=function(D,b){l.setSize(D,b),c!==null&&c.setSize(D,b),u!==null&&u.setSize(D,b);for(let T=0;T<F.length;T++){let X=F[T];X.setSize&&X.setSize(D,b)}},this.setEffects=function(D){F=D,I=F.length>0&&F[0].isRenderPass===!0;let b=l.width,T=l.height;F.length>0&&c===null&&(c=new zn(b,T,{type:hi,depthBuffer:!1,stencilBuffer:!1}),u=new zn(b,T,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let X=r===!0&&F.some(k=>k.needsDepthTexture===!0);X!==(l.depthTexture!==null)&&(X===!0&&d===null&&(d=new qi(b,T),a===!0&&(d.format=Li,d.type=Hr)),l.dispose(),l.depthTexture=X?d:null,l.resolveDepthBuffer=X,l.storeMultisampledDepthBuffer=X);for(let k=0;k<F.length;k++){let J=F[k];J.setSize&&J.setSize(b,T),X&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(d)}},this.begin=function(D,b){if(x||D.toneMapping===Ii&&F.length===0)return!1;if(L=b,b!==null){let T=b.width,X=b.height;(l.width!==T||l.height!==X)&&this.setSize(T,X)}return I===!1&&D.setRenderTarget(l),y=D.toneMapping,D.toneMapping=Ii,!0},this.hasRenderPass=function(){return I},this.end=function(D){D.toneMapping=y,x=!0;let b=performance.now(),T=(b-O)/1e3;O=b;let X=l,k=c;for(let J=0;J<F.length;J++){let B=F[J];B.enabled!==!1&&(B.render(D,k,X,T),B.needsSwap!==!1&&(X=k,k=k===c?u:c))}if(M!==D.outputColorSpace||A!==D.toneMapping){M=D.outputColorSpace,A=D.toneMapping,_.defines={},Pt.getTransfer(M)===Wt&&(_.defines.SRGB_TRANSFER="");let J=rb[A];J&&(_.defines[J]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=X.texture,D.setRenderTarget(L),D.render(v,g),L=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),_.dispose()}}var Qp=new In,em=new qi(1,1),tm=new Pa(1),nm=new va,im=new El,rm=new Ra,Lp=[],Dp=[],Fp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Lp[r];if(a===void 0&&(a=new Float32Array(r),Lp[r]=a),e!==0){n.toArray(a,0);for(let l=1,c=0;l!==e;++l)c+=t,i[l].toArray(a,c)}return a}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ab(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function cb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function hb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),un(t,n)}}function ub(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),un(t,n)}}function db(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;Fp.set(n),i.uniformMatrix4fv(this.addr,!1,Fp),un(t,n)}}function fb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function mb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function _b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function zc(i){return i.version===0&&(i.compareFunction=Pu,i.needsUpdate=!0),i}function Sb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=zc(em):a=Qp,t.setTexture2D(e||a,r)}function Mb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||im,r)}function bb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zc(tm):a=rm,t.setTextureCube(e||a,r)}function wb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||nm,r)}function Eb(i){switch(i){case 5126:return ab;case 35664:return ob;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return _b;case 36294:return vb;case 36295:return yb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return wb}}function Tb(i,e){i.uniform1fv(this.addr,e)}function Ab(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Rb(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Cb(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Pb(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ib(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lb(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Db(i,e){i.uniform1iv(this.addr,e)}function Fb(i,e){i.uniform2iv(this.addr,e)}function Nb(i,e){i.uniform3iv(this.addr,e)}function Ub(i,e){i.uniform4iv(this.addr,e)}function Ob(i,e){i.uniform1uiv(this.addr,e)}function Bb(i,e){i.uniform2uiv(this.addr,e)}function kb(i,e){i.uniform3uiv(this.addr,e)}function zb(i,e){i.uniform4uiv(this.addr,e)}function Gb(i,e,t){let n=this.cache,r=e.length,a=kc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));let l;this.type===i.SAMPLER_2D_SHADOW?l=zc(em):l=Qp;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||l,a[c])}function Vb(i,e,t){let n=this.cache,r=e.length,a=kc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||im,a[l])}function Hb(i,e,t){let n=this.cache,r=e.length,a=kc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=zc(tm):l=rm;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||l,a[c])}function Wb(i,e,t){let n=this.cache,r=e.length,a=kc(t,r);hn(n,a)||(i.uniform1iv(this.addr,a),un(n,a));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||nm,a[l])}function Xb(i){switch(i){case 5126:return Tb;case 35664:return Ab;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Ib;case 35676:return Lb;case 5124:case 35670:return Db;case 35667:case 35671:return Fb;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return Ob;case 36294:return Bb;case 36295:return kb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Wb}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eb(t.type)}},Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xb(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let c=r[a];c.setValue(e,t[c.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function Op(i,e){i.seq.push(e),i.map[e.id]=e}function $b(i,e,t){let n=i.name,r=n.length;for(ku.lastIndex=0;;){let a=ku.exec(n),l=ku.lastIndex,c=a[1],u=a[2]==="]",d=a[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){Op(t,d===void 0?new Vu(c,i,e):new Hu(c,i,e));break}else{let _=t.map[c];_===void 0&&(_=new Wu(c),Op(t,_)),t=_}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let c=e.getActiveUniform(t,l),u=e.getUniformLocation(t,c.name);$b(c,u,this)}let r=[],a=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,l=t.length;a!==l;++a){let c=t[a],u=n[c.id];u.needsUpdate!==!1&&c.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let l=e[r];l.id in t&&n.push(l)}return n}};function Bp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qb=37297,Yb=0;function Jb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let l=r;l<a;l++){let c=l+1;n.push(`${c===e?">":" "} ${c}: ${t[l]}`)}return n.join(`
`)}var kp=new pt;function Zb(i){Pt._getMatrix(kp,Pt.workingColorSpace,i);let e=`mat3( ${kp.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+Jb(i.getShaderSource(e),c)}else return a}function Kb(i,e){let t=Zb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jb={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[qa]:"ACESFilmic",[vu]:"AgX",[yu]:"Neutral",[_u]:"Custom"};function Qb(i,e){let t=jb[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new G;function ew(){Pt.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function nw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),l=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),t[l]={type:a.type,location:i.getAttribLocation(e,l),locationSize:c}}return t}function ro(i){return i!==""}function Gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(rw,sw)}function sw(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}var aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(aw,ow)}function ow(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Wp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lw={[$a]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function cw(i){return lw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hw={[dr]:"ENVMAP_MODE_REFRACTION"};function uw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dw={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function fw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dw[i.combine]||"ENVMAP_BLENDING_NONE"}function pw(i,e,t,n){let r=i.getContext(),a=t.defines,l=t.vertexShader,c=t.fragmentShader,u=cw(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=uw(t),_=fw(t),v=tw(t),g=nw(a),M=r.createProgram(),A,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),A.length>0&&(A+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),x.length>0&&(x+=`
`)):(A=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),x=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?wt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?Qb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Kb("linearToOutputTexel",t.outputColorSpace),ew(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),l=Xu(l),l=Gp(l,t),l=Vp(l,t),c=Xu(c),c=Gp(c,t),c=Vp(c,t),l=Hp(l),c=Hp(c),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,A=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,x=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let L=y+A+l,F=y+x+c,I=Bp(r,r.VERTEX_SHADER,L),O=Bp(r,r.FRAGMENT_SHADER,F);r.attachShader(M,I),r.attachShader(M,O),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function D(k){if(i.debug.checkShaderErrors){let J=r.getProgramInfoLog(M)||"",B=r.getShaderInfoLog(I)||"",$=r.getShaderInfoLog(O)||"",Q=J.trim(),ie=B.trim(),oe=$.trim(),K=!0,me=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,I,O);else{let se=zp(r,I,"vertex"),ge=zp(r,O,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Q+`
`+se+`
`+ge)}else Q!==""?ht("WebGLProgram: Program Info Log:",Q):(ie===""||oe==="")&&(me=!1);me&&(k.diagnostics={runnable:K,programLog:Q,vertexShader:{log:ie,prefix:A},fragmentShader:{log:oe,prefix:x}})}r.deleteShader(I),r.deleteShader(O),b=new ks(r,M),T=iw(r,M)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(M,qb)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=O,this}var mw=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=mw++,this.code=e,this.usedTimes=0}};function gw(i){return i===fr||i===eo||i===to}function _w(i,e,t,n,r,a){let l=new ya,c=new $u,u=new Set,d=[],p=new Map,_=n.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return u.add(b),b===0?"uv":`uv${b}`}function M(b,T,X,k,J,B){let $=k.fog,Q=J.geometry,ie=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,K=e.get(b.envMap||ie,oe),me=v[b.type],se=n.precision;b.precision!==null&&(se=n.getMaxPrecision(b.precision),se!==b.precision&&ht("WebGLProgram.getParameters:",b.precision,"not supported, using",se,"instead."));let ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Fe=ge!==void 0?ge.length:0,Xe=0;Q.morphAttributes.position!==void 0&&(Xe=1),Q.morphAttributes.normal!==void 0&&(Xe=2),Q.morphAttributes.color!==void 0&&(Xe=3);let ut,le,ze,$e;if(me){let Ie=Fi[me];ut=Ie.vertexShader,le=Ie.fragmentShader}else{ut=b.vertexShader,le=b.fragmentShader;let Ie=c.getVertexShaderStage(b),mt=c.getFragmentShaderStage(b);c.update(b,Ie,mt),ze=Ie.id,$e=mt.id}let qe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),je=J.isInstancedMesh===!0,Ft=J.isBatchedMesh===!0,_e=!!b.map,Ne=!!b.matcap,At=!!K,pe=At&&K.isPMREMTexture===!0,Te=!!b.aoMap,Re=!!b.lightMap,We=!!b.bumpMap&&b.wireframe===!1,Ue=!!b.normalMap,dt=!!b.displacementMap,et=!!b.emissiveMap,St=!!b.metalnessMap,gt=!!b.roughnessMap,Et=b.anisotropy>0,V=b.clearcoat>0,Xt=b.diffuseRoughness>0,_t=b.dispersion>0,Ut=b.retroreflectivity>0,Me=b.iridescence>0,Rt=b.sheen>0,tt=b.transmission>0,ct=Et&&!!b.anisotropyMap,N=V&&!!b.clearcoatMap,C=V&&!!b.clearcoatNormalMap,te=V&&!!b.clearcoatRoughnessMap,Se=Xt&&!!b.diffuseRoughnessMap,fe=Me&&!!b.iridescenceMap,Pe=Me&&!!b.iridescenceThicknessMap,Oe=Rt&&!!b.sheenColorMap,ce=Rt&&!!b.sheenRoughnessMap,he=!!b.specularMap,Le=!!b.specularColorMap,Je=!!b.specularIntensityMap,z=tt&&!!b.transmissionMap,ae=tt&&!!b.thicknessMap,ve=!!b.gradientMap,Y=!!b.alphaMap,Z=b.alphaTest>0,De=!!b.alphaHash,rt=!!b.extensions,ye=Ii;b.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ye=i.toneMapping);let at=pe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Qe={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:le,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:$e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:se,batching:Ft,batchingColor:Ft&&J._colorsTexture!==null,instancing:je,instancingColor:je&&J.instanceColor!==null,instancingMorph:je&&J.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:_e,matcap:Ne,envMap:At,envMapMode:At&&K.mapping,envMapPMREM:pe,envMapMaxLod:pe?at.length-1:null,envMapSize:pe?at[0].width:null,aoMap:Te,lightMap:Re,bumpMap:We,normalMap:Ue,displacementMap:dt,emissiveMap:et,normalMapObjectSpace:Ue&&b.normalMapType===lp,normalMapTangentSpace:Ue&&b.normalMapType===no,packedNormalMap:Ue&&b.normalMapType===no&&gw(b.normalMap.format),metalnessMap:St,roughnessMap:gt,anisotropy:Et,anisotropyMap:ct,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:te,diffuseRoughness:Xt,diffuseRoughnessMap:Se,dispersion:_t,retroreflection:Ut,iridescence:Me,iridescenceMap:fe,iridescenceThicknessMap:Pe,sheen:Rt,sheenColorMap:Oe,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Le,specularIntensityMap:Je,transmission:tt,transmissionMap:z,thicknessMap:ae,gradientMap:ve,opaque:b.transparent===!1&&b.blending===Us&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:Z,alphaHash:De,combine:b.combine,mapUv:_e&&g(b.map.channel),aoMapUv:Te&&g(b.aoMap.channel),lightMapUv:Re&&g(b.lightMap.channel),bumpMapUv:We&&g(b.bumpMap.channel),normalMapUv:Ue&&g(b.normalMap.channel),displacementMapUv:dt&&g(b.displacementMap.channel),emissiveMapUv:et&&g(b.emissiveMap.channel),metalnessMapUv:St&&g(b.metalnessMap.channel),roughnessMapUv:gt&&g(b.roughnessMap.channel),anisotropyMapUv:ct&&g(b.anisotropyMap.channel),clearcoatMapUv:N&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:C&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&g(b.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(b.sheenRoughnessMap.channel),specularMapUv:he&&g(b.specularMap.channel),specularColorMapUv:Le&&g(b.specularColorMap.channel),specularIntensityMapUv:Je&&g(b.specularIntensityMap.channel),transmissionMapUv:z&&g(b.transmissionMap.channel),thicknessMapUv:ae&&g(b.thicknessMap.channel),alphaMapUv:Y&&g(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ue||Et),vertexNormals:!!Q.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!Q.attributes.uv&&(_e||Y),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||Q.attributes.normal===void 0&&Ue===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ae,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Xe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:_e&&b.map.isVideoTexture===!0&&Pt.getTransfer(b.map.colorSpace)===Wt,decodeVideoTextureEmissive:et&&b.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(b.emissiveMap.colorSpace)===Wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Hn,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:rt&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&b.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qe.vertexUv1s=u.has(1),Qe.vertexUv2s=u.has(2),Qe.vertexUv3s=u.has(3),u.clear(),Qe}function A(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let X in b.defines)T.push(X),T.push(b.defines[X]);return b.isRawShaderMaterial===!1&&(x(T,b),y(T,b)),T.push(b.customProgramCacheKey),T.join()}function x(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function y(b,T){l.disableAll(),T.instancing&&l.enable(0),T.instancingColor&&l.enable(1),T.instancingMorph&&l.enable(2),T.matcap&&l.enable(3),T.envMap&&l.enable(4),T.normalMapObjectSpace&&l.enable(5),T.normalMapTangentSpace&&l.enable(6),T.clearcoat&&l.enable(7),T.iridescence&&l.enable(8),T.alphaTest&&l.enable(9),T.vertexColors&&l.enable(10),T.vertexAlphas&&l.enable(11),T.vertexUv1s&&l.enable(12),T.vertexUv2s&&l.enable(13),T.vertexUv3s&&l.enable(14),T.vertexTangents&&l.enable(15),T.anisotropy&&l.enable(16),T.alphaHash&&l.enable(17),T.batching&&l.enable(18),T.dispersion&&l.enable(19),T.retroreflection&&l.enable(24),T.diffuseRoughness&&l.enable(25),T.batchingColor&&l.enable(20),T.gradientMap&&l.enable(21),T.packedNormalMap&&l.enable(22),T.vertexNormals&&l.enable(23),b.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),T.numLightProbeGrids>0&&l.enable(22),T.hasPositionAttribute&&l.enable(23),b.push(l.mask)}function L(b){let T=v[b.type],X;if(T){let k=Fi[T];X=Ep.clone(k.uniforms)}else X=b.uniforms;return X}function F(b,T){let X=p.get(T);return X!==void 0?++X.usedTimes:(X=new pw(i,T,b,r),d.push(X),p.set(T,X)),X}function I(b){if(--b.usedTimes===0){let T=d.indexOf(b);d[T]=d[d.length-1],d.pop(),p.delete(b.cacheKey),b.destroy()}}function O(b){c.remove(b)}function D(){c.dispose()}return{getParameters:M,getProgramCacheKey:A,getUniforms:L,acquireProgram:F,releaseProgram:I,releaseShaderCache:O,programs:d,dispose:D}}function vw(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let c=i.get(l);return c===void 0&&(c={},i.set(l,c)),c}function n(l){i.delete(l)}function r(l,c,u){i.get(l)[c]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function yw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $p(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function l(v){let g=0;return v.isInstancedMesh&&(g+=2),v.isSkinnedMesh&&(g+=1),g}function c(v,g,M,A,x,y){let L=i[e];return L===void 0?(L={id:v.id,object:v,geometry:g,material:M,materialVariant:l(v),groupOrder:A,renderOrder:v.renderOrder,z:x,group:y},i[e]=L):(L.id=v.id,L.object=v,L.geometry=g,L.material=M,L.materialVariant=l(v),L.groupOrder=A,L.renderOrder=v.renderOrder,L.z=x,L.group=y),e++,L}function u(v,g,M,A,x,y,L){L.reversedDepth===!0&&(x=-x);let F=c(v,g,M,A,x,y);M.transmission>0?n.push(F):M.transparent===!0?r.push(F):t.push(F)}function d(v,g,M,A,x,y){let L=c(v,g,M,A,x,y);M.transmission>0?n.unshift(L):M.transparent===!0?r.unshift(L):t.unshift(L)}function p(v,g){t.length>1&&t.sort(v||yw),n.length>1&&n.sort(g||Xp),r.length>1&&r.sort(g||Xp)}function _(){for(let v=e,g=i.length;v<g;v++){let M=i[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:u,unshift:d,finish:_,sort:p}}function xw(){let i=new WeakMap;function e(n,r){let a=i.get(n),l;return a===void 0?(l=new $p,i.set(n,[l])):r>=a.length?(l=new $p,a.push(l)):l=a[r],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new ft};break;case"SpotLight":t={position:new G,direction:new G,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Mw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bw=0;function ww(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ew(i){let e=new Sw,t=Mw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new G,a=new kt,l=new kt;function c(d){let p=0,_=0,v=0,g=0,M=0,A=0,x=0,y=0,L=0,F=0,I=0,O=0,D=0,b=0,T=0,X=0;d.sort(ww);for(let J=0,B=d.length;J<B;J++){let $=d[J],Q=$.color,ie=$.intensity,oe=$.distance,K=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===fr?K=$.shadow.map.texture:K=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)p+=Q.r*ie,_+=Q.g*ie,v+=Q.b*ie;else if($.isSunLight){let me=e.get($);if(me.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let se=$.shadow,ge=t.get($);ge.shadowIntensity=se.intensity,ge.shadowBias=se.bias,ge.shadowNormalBias=se.normalBias,ge.shadowRadius=se.radius,ge.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[M]=ge,n.sunShadowMap[M]=K;let Fe=se.getViewportCount();for(let Xe=0;Xe<Fe;Xe++)n.sunShadowMatrix[A+Xe]=se.getMatrix(Xe),n.sunShadowCascade[A+Xe]=se._cascadeData[Xe];A+=Fe,M++}n.sun[g]=me,g++}else if($.isDirectionalLight){let me=e.get($);if(me.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let se=$.shadow,ge=t.get($);ge.shadowIntensity=se.intensity,ge.shadowBias=se.bias,ge.shadowNormalBias=se.normalBias,ge.shadowRadius=se.radius,ge.shadowMapSize=se.mapSize,n.directionalShadow[x]=ge,n.directionalShadowMap[x]=K,n.directionalShadowMatrix[x]=$.shadow.matrix,O++}n.directional[x]=me,x++}else if($.isSpotLight){let me=e.get($);me.position.setFromMatrixPosition($.matrixWorld),me.color.copy(Q).multiplyScalar(ie),me.distance=oe,me.coneCos=Math.cos($.angle),me.penumbraCos=Math.cos($.angle*(1-$.penumbra)),me.decay=$.decay,n.spot[L]=me;let se=$.shadow;if($.map&&(n.spotLightMap[T]=$.map,T++,se.updateMatrices($),$.castShadow&&X++),n.spotLightMatrix[L]=se.matrix,$.castShadow){let ge=t.get($);ge.shadowIntensity=se.intensity,ge.shadowBias=se.bias,ge.shadowNormalBias=se.normalBias,ge.shadowRadius=se.radius,ge.shadowMapSize=se.mapSize,n.spotShadow[L]=ge,n.spotShadowMap[L]=K,b++}L++}else if($.isRectAreaLight){let me=e.get($);me.color.copy(Q).multiplyScalar(ie),me.halfWidth.set($.width*.5,0,0),me.halfHeight.set(0,$.height*.5,0),n.rectArea[F]=me,F++}else if($.isPointLight){let me=e.get($);if(me.color.copy($.color).multiplyScalar($.intensity),me.distance=$.distance,me.decay=$.decay,$.castShadow){let se=$.shadow,ge=t.get($);ge.shadowIntensity=se.intensity,ge.shadowBias=se.bias,ge.shadowNormalBias=se.normalBias,ge.shadowRadius=se.radius,ge.shadowMapSize=se.mapSize,ge.shadowCameraNear=se.camera.near,ge.shadowCameraFar=se.camera.far,n.pointShadow[y]=ge,n.pointShadowMap[y]=K,n.pointShadowMatrix[y]=$.shadow.matrix,D++}n.point[y]=me,y++}else if($.isHemisphereLight){let me=e.get($);me.skyColor.copy($.color).multiplyScalar(ie),me.groundColor.copy($.groundColor).multiplyScalar(ie),n.hemi[I]=me,I++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=_,n.ambient[2]=v;let k=n.hash;(k.sunLength!==g||k.directionalLength!==x||k.pointLength!==y||k.spotLength!==L||k.rectAreaLength!==F||k.hemiLength!==I||k.numSunShadows!==M||k.numDirectionalShadows!==O||k.numPointShadows!==D||k.numSpotShadows!==b||k.numSpotMaps!==T)&&(n.sun.length=g,n.directional.length=x,n.spot.length=L,n.rectArea.length=F,n.point.length=y,n.hemi.length=I,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-X,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=X,k.sunLength=g,k.directionalLength=x,k.pointLength=y,k.spotLength=L,k.rectAreaLength=F,k.hemiLength=I,k.numSunShadows=M,k.numDirectionalShadows=O,k.numPointShadows=D,k.numSpotShadows=b,k.numSpotMaps=T,n.version=bw++)}function u(d,p){let _=0,v=0,g=0,M=0,A=0,x=0,y=p.matrixWorldInverse;for(let L=0,F=d.length;L<F;L++){let I=d[L];if(I.isSunLight){let O=n.sun[_];O.direction.setFromMatrixPosition(I.matrixWorld),O.direction.transformDirection(y),_++}else if(I.isDirectionalLight){let O=n.directional[v];O.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),v++}else if(I.isSpotLight){let O=n.spot[M];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(y),M++}else if(I.isRectAreaLight){let O=n.rectArea[A];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(y),l.identity(),a.copy(I.matrixWorld),a.premultiply(y),l.extractRotation(a),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),O.halfWidth.applyMatrix4(l),O.halfHeight.applyMatrix4(l),A++}else if(I.isPointLight){let O=n.point[g];O.position.setFromMatrixPosition(I.matrixWorld),O.position.applyMatrix4(y),g++}else if(I.isHemisphereLight){let O=n.hemi[x];O.direction.setFromMatrixPosition(I.matrixWorld),O.direction.transformDirection(y),x++}}}return{setup:c,setupView:u,state:n}}function qp(i){let e=new Ew(i),t=[],n=[],r=[];function a(_){p.camera=_,t.length=0,n.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):t.push(_)}function c(_){n.push(_)}function u(){e.setup(t),r.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function d(_){e.setupView(t,_)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function Tw(i){let e=new WeakMap;function t(r,a=0){let l=e.get(r),c;return l===void 0?(c=new qp(i),e.set(r,[c])):a>=l.length?(c=new qp(i),l.push(c)):c=l[a],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rw=`uniform sampler2D shadow_pass;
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
}`,Cw=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Pw=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Yp=new kt,io=new G,zu=new G;function Iw(i,e,t){let n=new or,r=new Ce,a=new Ce,l=new Yt,c=new Fl,u=new Nl,d={},p=t.maxTextureSize,_={[ur]:Sn,[Sn]:ur,[Hn]:Hn},v=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Aw,fragmentShader:Rw}),g=v.clone();g.defines.HORIZONTAL_PASS=1;let M=new xn;M.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Gt(M,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let y=this.type;this.render=function(D,b,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===ql&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$a);let X=i.getRenderTarget(),k=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),B=i.state;B.setBlending(zr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let $=y!==this.type;$&&b.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(ie=>ie.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,ie=D.length;Q<ie;Q++){let oe=D[Q],K=oe.shadow;if(K===void 0){ht("WebGLShadowMap:",oe,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let me=K.getFrameExtents();r.multiply(me),a.copy(K.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/me.x),r.x=a.x*me.x,K.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/me.y),r.y=a.y*me.y,K.mapSize.y=a.y));let se=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=se,K.map===null||$===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ns){if(oe.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new zn(r.x,r.y,{format:fr,type:hi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),K.map.texture.name=oe.name+".shadowMap",K.map.depthTexture=new qi(r.x,r.y,Wn),K.map.depthTexture.name=oe.name+".shadowMapDepth",K.map.depthTexture.format=bi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=jt,K.map.depthTexture.magFilter=jt}else oe.isPointLight?(K.map=new so(r.x),K.map.depthTexture=new Pa(r.x,ci)):(K.map=new zn(r.x,r.y),K.map.depthTexture=new qi(r.x,r.y,ci)),K.map.depthTexture.name=oe.name+".shadowMap",K.map.depthTexture.format=bi,this.type===$a?(K.map.depthTexture.compareFunction=se?Cu:Ru,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=jt,K.map.depthTexture.magFilter=jt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ge=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();oe.isPointLight!==!0&&K.updateMatrices(oe,T);let Fe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:T.layers;for(let Xe=0;Xe<ge;Xe++){let ut=K.getCamera(Xe);if(oe.isPointLight){let le=K.camera,ze=K.matrix,$e=oe.distance||le.far;$e!==le.far&&(le.far=$e,le.updateProjectionMatrix()),io.setFromMatrixPosition(oe.matrixWorld),le.position.copy(io),zu.copy(le.position),zu.add(Cw[Xe]),le.up.copy(Pw[Xe]),le.lookAt(zu),le.updateMatrixWorld(),ze.makeTranslation(-io.x,-io.y,-io.z),Yp.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Yp,le.coordinateSystem,le.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Xe),i.clear();else{Xe===0&&(i.setRenderTarget(K.map),i.clear());let le=K.getViewport(Xe);l.set(a.x*le.x,a.y*le.y,a.x*le.z,a.y*le.w),B.viewport(l)}n=K.getFrustum(Xe),I(b,T,ut,oe,Fe,this.type)}K.isPointLightShadow!==!0&&this.type===Ns&&L(K,T),K.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(X,k,J)};function L(D,b){let T=e.update(A);v.defines.VSM_SAMPLES!==D.blurSamples&&(v.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,v.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null?D.mapPass=new zn(r.x,r.y,{format:fr,type:hi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),v.uniforms.shadow_pass.value=D.map.depthTexture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,T,v,A,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,T,g,A,null)}function F(D,b,T,X){let k=null,J=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(J!==void 0)k=J;else if(k=T.isPointLight===!0?u:c,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=k.uuid,$=b.uuid,Q=d[B];Q===void 0&&(Q={},d[B]=Q);let ie=Q[$];ie===void 0&&(ie=k.clone(),Q[$]=ie,b.addEventListener("dispose",O)),k=ie}if(k.visible=b.visible,k.wireframe=b.wireframe,X===Ns?k.side=b.shadowSide!==null?b.shadowSide:b.side:k.side=b.shadowSide!==null?b.shadowSide:_[b.side],k.alphaMap=b.alphaMap,k.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,k.map=b.map,k.clipShadows=b.clipShadows,k.clippingPlanes=b.clippingPlanes,k.clipIntersection=b.clipIntersection,k.displacementMap=b.displacementMap,k.displacementScale=b.displacementScale,k.displacementBias=b.displacementBias,k.wireframeLinewidth=b.wireframeLinewidth,k.linewidth=b.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let B=i.properties.get(k);B.light=T}return k}function I(D,b,T,X,k,J){if(D.visible===!1)return;if(D.layers.test(k)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&J===Ns)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);let Q=e.update(D),ie=D.material;if(Array.isArray(ie)){let oe=Q.groups;for(let K=0,me=oe.length;K<me;K++){let se=oe[K],ge=ie[se.materialIndex];if(ge&&ge.visible){let Fe=F(D,ge,X,J);D.onBeforeShadow(i,D,b,T,Q,Fe,se),i.renderBufferDirect(T,null,Q,Fe,D,se),D.onAfterShadow(i,D,b,T,Q,Fe,se)}}}else if(ie.visible){let oe=F(D,ie,X,J);D.onBeforeShadow(i,D,b,T,Q,oe,null),i.renderBufferDirect(T,null,Q,oe,D,null),D.onAfterShadow(i,D,b,T,Q,oe,null)}}let $=D.children;for(let Q=0,ie=$.length;Q<ie;Q++)I($[Q],b,T,X,k,J)}function O(D){D.target.removeEventListener("dispose",O);for(let T in d){let X=d[T],k=D.target.uuid;k in X&&(X[k].dispose(),delete X[k])}}}function Lw(i,e){function t(){let z=!1,ae=new Yt,ve=null,Y=new Yt(0,0,0,0);return{setMask:function(Z){ve!==Z&&!z&&(i.colorMask(Z,Z,Z,Z),ve=Z)},setLocked:function(Z){z=Z},setClear:function(Z,De,rt,ye,at){at===!0&&(Z*=ye,De*=ye,rt*=ye),ae.set(Z,De,rt,ye),Y.equals(ae)===!1&&(i.clearColor(Z,De,rt,ye),Y.copy(ae))},reset:function(){z=!1,ve=null,Y.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,ve=null,Y=null,Z=null;return{setReversed:function(De){if(ae!==De){let rt=e.get("EXT_clip_control");De?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ae=De;let ye=Z;Z=null,this.setClear(ye)}},getReversed:function(){return ae},setTest:function(De){De?Ae(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(De){ve!==De&&!z&&(i.depthMask(De),ve=De)},setFunc:function(De){if(ae&&(De=yp[De]),Y!==De){switch(De){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=De}},setLocked:function(De){z=De},setClear:function(De){Z!==De&&(Z=De,ae&&(De=1-De),i.clearDepth(De))},reset:function(){z=!1,ve=null,Y=null,Z=null,ae=!1}}}function r(){let z=!1,ae=null,ve=null,Y=null,Z=null,De=null,rt=null,ye=null,at=null;return{setTest:function(Qe){z||(Qe?Ae(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function(Qe){ae!==Qe&&!z&&(i.stencilMask(Qe),ae=Qe)},setFunc:function(Qe,Ie,mt){(ve!==Qe||Y!==Ie||Z!==mt)&&(i.stencilFunc(Qe,Ie,mt),ve=Qe,Y=Ie,Z=mt)},setOp:function(Qe,Ie,mt){(De!==Qe||rt!==Ie||ye!==mt)&&(i.stencilOp(Qe,Ie,mt),De=Qe,rt=Ie,ye=mt)},setLocked:function(Qe){z=Qe},setClear:function(Qe){at!==Qe&&(i.clearStencil(Qe),at=Qe)},reset:function(){z=!1,ae=null,ve=null,Y=null,Z=null,De=null,rt=null,ye=null,at=null}}}let a=new t,l=new n,c=new r,u={},d=new WeakMap,p={},_={},v={},g=new WeakMap,M=[],A=null,x=!1,y=null,L=null,F=null,I=null,O=null,D=null,b=null,T=new ft(0,0,0),X=0,k=!1,J=null,B=null,$=null,Q=null,ie=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,me=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(se)[1]),K=me>=1):se.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),K=me>=2);let ge=null,Fe={},Xe=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),le=new Yt().fromArray(Xe),ze=new Yt().fromArray(ut);function $e(z,ae,ve,Y){let Z=new Uint8Array(4),De=i.createTexture();i.bindTexture(z,De),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<ve;rt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(ae+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return De}let qe={};qe[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ae(i.DEPTH_TEST),l.setFunc(_s),Ue(!1),dt(lu),Ae(i.CULL_FACE),Re(zr);function Ae(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function je(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function Ft(z,ae){return z===i.FRAMEBUFFER?v[i.DRAW_FRAMEBUFFER]===ae&&v[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),v[i.DRAW_FRAMEBUFFER]=ae,v[i.READ_FRAMEBUFFER]=ae,!0):v[z]===ae?!1:(i.bindFramebuffer(z,ae),v[z]=ae,!0)}function _e(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),v[z]||null}function Ne(z,ae){let ve=M,Y=!1;if(z){ve=g.get(ae),ve===void 0&&(ve=[],g.set(ae,ve));let Z=z.textures;if(ve.length!==Z.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let De=0,rt=Z.length;De<rt;De++)ve[De]=i.COLOR_ATTACHMENT0+De;ve.length=Z.length,Y=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Y=!0);Y&&i.drawBuffers(ve)}function At(z){return A!==z?(i.useProgram(z),A=z,!0):!1}let pe={[Gr]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};pe[Hf]=i.MIN,pe[Wf]=i.MAX;let Te={[Xf]:i.ZERO,[$f]:i.ONE,[qf]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[fu]:i.ONE_MINUS_SRC_ALPHA,[jf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(z,ae,ve,Y,Z,De,rt,ye,at,Qe){if(z===zr){x===!0&&(je(i.BLEND),x=!1);return}if(x===!1&&(Ae(i.BLEND),x=!0),z!==zf){if(z!==y||Qe!==k){if((L!==Gr||O!==Gr)&&(i.blendEquation(i.FUNC_ADD),L=Gr,O=Gr),Qe)switch(z){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",z);break}else switch(z){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",z);break}F=null,I=null,D=null,b=null,T.set(0,0,0),X=0,y=z,k=Qe}return}Z=Z||ae,De=De||ve,rt=rt||Y,(ae!==L||Z!==O)&&(i.blendEquationSeparate(pe[ae],pe[Z]),L=ae,O=Z),(ve!==F||Y!==I||De!==D||rt!==b)&&(i.blendFuncSeparate(Te[ve],Te[Y],Te[De],Te[rt]),F=ve,I=Y,D=De,b=rt),(ye.equals(T)===!1||at!==X)&&(i.blendColor(ye.r,ye.g,ye.b,at),T.copy(ye),X=at),y=z,k=!1}function We(z,ae){z.side===Hn?je(i.CULL_FACE):Ae(i.CULL_FACE);let ve=z.side===Sn;ae&&(ve=!ve),Ue(ve),z.blending===Us&&z.transparent===!1?Re(zr):Re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Y=z.stencilWrite;c.setTest(Y),Y&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),St(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){J!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),J=z)}function dt(z){z!==Bf?(Ae(i.CULL_FACE),z!==B&&(z===lu?i.cullFace(i.BACK):z===kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),B=z}function et(z){z!==$&&(K&&i.lineWidth(z),$=z)}function St(z,ae,ve){z?(Ae(i.POLYGON_OFFSET_FILL),(Q!==ae||ie!==ve)&&(Q=ae,ie=ve,l.getReversed()&&(ae=-ae,ve=-ve),i.polygonOffset(ae,ve))):je(i.POLYGON_OFFSET_FILL)}function gt(z){z?Ae(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function Et(z){z===void 0&&(z=i.TEXTURE0+oe-1),ge!==z&&(i.activeTexture(z),ge=z)}function V(z,ae,ve){ve===void 0&&(ge===null?ve=i.TEXTURE0+oe-1:ve=ge);let Y=Fe[ve];Y===void 0&&(Y={type:void 0,texture:void 0},Fe[ve]=Y),(Y.type!==z||Y.texture!==ae)&&(ge!==ve&&(i.activeTexture(ve),ge=ve),i.bindTexture(z,ae||qe[z]),Y.type=z,Y.texture=ae)}function Xt(){let z=Fe[ge];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function Me(){try{i.texSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function ct(){try{i.compressedTexSubImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function te(){try{i.texImage2D(...arguments)}catch(z){lt("WebGLState:",z)}}function Se(){try{i.texImage3D(...arguments)}catch(z){lt("WebGLState:",z)}}function fe(z){return _[z]!==void 0?_[z]:i.getParameter(z)}function Pe(z,ae){_[z]!==ae&&(i.pixelStorei(z,ae),_[z]=ae)}function Oe(z){le.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),le.copy(z))}function ce(z){ze.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ze.copy(z))}function he(z,ae){let ve=d.get(ae);ve===void 0&&(ve=new WeakMap,d.set(ae,ve));let Y=ve.get(z);Y===void 0&&(Y=i.getUniformBlockIndex(ae,z.name),i.uniformBlockBinding(ae,Y,Y),ve.set(z,Y))}function Le(z,ae,ve){let Z=d.get(ae).get(z);u[Z]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,Z,ve),u[Z]=ve)}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},_={},ge=null,Fe={},v={},u={},g=new WeakMap,M=[],A=null,x=!1,y=null,L=null,F=null,I=null,O=null,D=null,b=null,T=new ft(0,0,0),X=0,k=!1,J=null,B=null,$=null,Q=null,ie=null,le.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ae,disable:je,bindFramebuffer:Ft,getBoundFramebuffer:_e,drawBuffers:Ne,useProgram:At,setBlending:Re,setMaterial:We,setFlipSided:Ue,setCullFace:dt,setLineWidth:et,setPolygonOffset:St,setScissorTest:gt,activeTexture:Et,bindTexture:V,unbindTexture:Xt,compressedTexImage2D:_t,compressedTexImage3D:Ut,texImage2D:te,texImage3D:Se,pixelStorei:Pe,getParameter:fe,updateUBOMapping:he,uniformBlockBinding:Le,texStorage2D:N,texStorage3D:C,texSubImage2D:Me,texSubImage3D:Rt,compressedTexSubImage2D:tt,compressedTexSubImage3D:ct,scissor:Oe,viewport:ce,reset:Je}}function Dw(i,e,t,n,r,a,l){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ce,p=new WeakMap,_=new Set,v,g=new WeakMap,M=new Set,A=new FinalizationRegistry(N=>M.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,C){return x?new OffscreenCanvas(N,C):ga("canvas")}function L(N,C,te){let Se=1,fe=ct(N);if((fe.width>te||fe.height>te)&&(Se=te/Math.max(fe.width,fe.height)),Se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Pe=Math.floor(Se*fe.width),Oe=Math.floor(Se*fe.height);v===void 0&&(v=y(Pe,Oe));let ce=C?y(Pe,Oe):v;return ce.width=Pe,ce.height=Oe,ce.getContext("2d").drawImage(N,0,0,Pe,Oe),ht("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Pe+"x"+Oe+")."),ce}else return"data"in N&&ht("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function F(N){return N.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function I(N){i.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(N,C,te,Se,fe,Pe=!1){if(N!==null){if(i[N]!==void 0)return i[N];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe;Se&&(Oe=e.get("EXT_texture_norm16"),Oe||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=C;if(C===i.RED&&(te===i.FLOAT&&(ce=i.R32F),te===i.HALF_FLOAT&&(ce=i.R16F),te===i.UNSIGNED_BYTE&&(ce=i.R8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.R16_EXT),te===i.SHORT&&Oe&&(ce=Oe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.R8UI),te===i.UNSIGNED_SHORT&&(ce=i.R16UI),te===i.UNSIGNED_INT&&(ce=i.R32UI),te===i.BYTE&&(ce=i.R8I),te===i.SHORT&&(ce=i.R16I),te===i.INT&&(ce=i.R32I)),C===i.RG&&(te===i.FLOAT&&(ce=i.RG32F),te===i.HALF_FLOAT&&(ce=i.RG16F),te===i.UNSIGNED_BYTE&&(ce=i.RG8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RG16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RG8UI),te===i.UNSIGNED_SHORT&&(ce=i.RG16UI),te===i.UNSIGNED_INT&&(ce=i.RG32UI),te===i.BYTE&&(ce=i.RG8I),te===i.SHORT&&(ce=i.RG16I),te===i.INT&&(ce=i.RG32I)),C===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),te===i.UNSIGNED_INT&&(ce=i.RGB32UI),te===i.BYTE&&(ce=i.RGB8I),te===i.SHORT&&(ce=i.RGB16I),te===i.INT&&(ce=i.RGB32I)),C===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),te===i.UNSIGNED_INT&&(ce=i.RGBA32UI),te===i.BYTE&&(ce=i.RGBA8I),te===i.SHORT&&(ce=i.RGBA16I),te===i.INT&&(ce=i.RGBA32I)),C===i.RGB&&(te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGB16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),C===i.RGBA){let he=Pe?ma:Pt.getTransfer(fe);te===i.FLOAT&&(ce=i.RGBA32F),te===i.HALF_FLOAT&&(ce=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ce=he===Wt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGBA16_EXT),te===i.SHORT&&Oe&&(ce=Oe.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function b(N,C){let te;return N?C===null||C===ci||C===Hr?te=i.DEPTH24_STENCIL8:C===Wn?te=i.DEPTH32F_STENCIL8:C===Os&&(te=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ci||C===Hr?te=i.DEPTH_COMPONENT24:C===Wn?te=i.DEPTH_COMPONENT32F:C===Os&&(te=i.DEPTH_COMPONENT16),te}function T(N,C){return F(N)===!0||N.isFramebufferTexture&&N.minFilter!==jt&&N.minFilter!==Pn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function X(N){let C=new WeakRef(N);n.get(N).__ref=C,M.add(C),A.register(N,C,C)}function k(N){let C=n.get(N).__ref;C!==void 0&&(M.delete(C),A.unregister(C))}function J(N){$(N.target)}function B(N){Q(N.target)}function $(N){N.removeEventListener("dispose",J),k(N),oe(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&_.delete(N)}function Q(N){N.removeEventListener("dispose",B),k(N),me(N)}function ie(){for(let N of M){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?Q(C):$(C))}M.clear(),_.clear()}function oe(N){let C=n.get(N);if(C.__webglInit===void 0)return;let te=N.source,Se=g.get(te);if(Se){let fe=Se[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&K(N),Object.keys(Se).length===0&&g.delete(te)}n.remove(N)}function K(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let te=N.source,Se=g.get(te);delete Se[C.__cacheKey],l.memory.textures--}function me(N){let C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let te=N.depthTexture;if(te&&te.renderTarget===N&&$(te),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(C.__webglFramebuffer[fe]))for(let Pe=0;Pe<C.__webglFramebuffer[fe].length;Pe++)i.deleteFramebuffer(C.__webglFramebuffer[fe][Pe]);else i.deleteFramebuffer(C.__webglFramebuffer[fe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let fe=0;fe<C.__webglFramebuffer.length;fe++)i.deleteFramebuffer(C.__webglFramebuffer[fe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let fe=0;fe<C.__webglColorRenderbuffer.length;fe++)C.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[fe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Se=N.textures;for(let fe=0,Pe=Se.length;fe<Pe;fe++){let Oe=n.get(Se[fe]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),l.memory.textures--),n.remove(Se[fe])}n.remove(N)}let se=0;function ge(){se=0}function Fe(){return se}function Xe(N){se=N}function ut(){let N=se;return N>=r.maxTextures&&ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),se+=1,N}function le(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function ze(N,C){let te=n.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&te.__version!==N.version){let Se=N.image;if(Se===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(te,N,C);return}}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+C)}function $e(N,C){let te=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){Re(te,N,C);return}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+C)}function qe(N,C){let te=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){Re(te,N,C);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+C)}function Ae(N,C){let te=n.get(N);if(N.version>0&&te.__version!==N.version){We(te,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+C)}let je={[vs]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},Ft={[jt]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[Su]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[ap]:i.LINEAR_MIPMAP_NEAREST,[Vr]:i.LINEAR_MIPMAP_LINEAR},_e={[hp]:i.NEVER,[Pu]:i.ALWAYS,[up]:i.LESS,[Ru]:i.LEQUAL,[dp]:i.EQUAL,[Cu]:i.GEQUAL,[fp]:i.GREATER,[pp]:i.NOTEQUAL};function Ne(N,C){let te=C.magFilter,Se=C.minFilter;if(C.type===Wn&&C.format!==bi&&C.format!==Li&&e.has("OES_texture_float_linear")===!1&&((te!==jt||Se!==jt&&Se!==Jl)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=jt,Se=Se!==jt&&Se!==Pn&&C.mipmaps.length>0?Jl:jt),i.texParameteri(N,i.TEXTURE_WRAP_S,je[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,je[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,je[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ft[te]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ft[Se]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,_e[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===jt||C.minFilter!==Su&&C.minFilter!==Vr||C.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function At(N,C){let te=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",J),X(C));let Se=C.source,fe=g.get(Se);fe===void 0&&(fe={},g.set(Se,fe));let Pe=le(C);if(Pe!==N.__cacheKey){fe[Pe]===void 0&&(fe[Pe]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,te=!0),fe[Pe].usedTimes++;let Oe=fe[N.__cacheKey];Oe!==void 0&&(fe[N.__cacheKey].usedTimes--,Oe.usedTimes===0&&K(C)),N.__cacheKey=Pe,N.__webglTexture=fe[Pe].texture}return te}function pe(N,C,te){return Math.floor(Math.floor(N/te)/C)}function Te(N,C,te,Se){let Pe=N.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,te,Se,C.data);else{Pe.sort((Je,z)=>Je.start-z.start);let Oe=0;for(let Je=1;Je<Pe.length;Je++){let z=Pe[Oe],ae=Pe[Je],ve=z.start+z.count,Y=pe(ae.start,C.width,4),Z=pe(z.start,C.width,4);ae.start<=ve+1&&Y===Z&&pe(ae.start+ae.count-1,C.width,4)===Y?z.count=Math.max(z.count,ae.start+ae.count-z.start):(++Oe,Pe[Oe]=ae)}Pe.length=Oe+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Je=0,z=Pe.length;Je<z;Je++){let ae=Pe[Je],ve=Math.floor(ae.start/4),Y=Math.ceil(ae.count/4),Z=ve%C.width,De=Math.floor(ve/C.width),rt=Y,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Z,De,rt,ye,te,Se,C.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Re(N,C,te){let Se=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Se=i.TEXTURE_3D);let fe=At(N,C),Pe=C.source;t.bindTexture(Se,N.__webglTexture,i.TEXTURE0+te);let Oe=n.get(Pe);if(Pe.version!==Oe.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ye=Pt.getPrimaries(Pt.workingColorSpace),at=C.colorSpace===Zi?null:Pt.getPrimaries(C.colorSpace),Qe=C.colorSpace===Zi||ye===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let he=L(C.image,!1,r.maxTextureSize);he=tt(C,he);let Le=a.convert(C.format,C.colorSpace),Je=a.convert(C.type),z=D(C.internalFormat,Le,Je,C.normalized,C.colorSpace,C.isVideoTexture);Ne(Se,C);let ae,ve=C.mipmaps,Y=C.isVideoTexture!==!0,Z=Oe.__version===void 0||fe===!0,De=Pe.dataReady,rt=T(C,he);if(C.isDepthTexture)z=b(C.format===Li,C.type),Z&&(Y?t.texStorage2D(i.TEXTURE_2D,1,z,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,z,he.width,he.height,0,Le,Je,null));else if(C.isDataTexture)if(ve.length>0){Y&&Z&&t.texStorage2D(i.TEXTURE_2D,rt,z,ve[0].width,ve[0].height);for(let ye=0,at=ve.length;ye<at;ye++)ae=ve[ye],Y?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ae.width,ae.height,Le,Je,ae.data):t.texImage2D(i.TEXTURE_2D,ye,z,ae.width,ae.height,0,Le,Je,ae.data);C.generateMipmaps=!1}else Y?(Z&&t.texStorage2D(i.TEXTURE_2D,rt,z,he.width,he.height),De&&Te(C,he,Le,Je)):t.texImage2D(i.TEXTURE_2D,0,z,he.width,he.height,0,Le,Je,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,ve[0].width,ve[0].height,he.depth);for(let ye=0,at=ve.length;ye<at;ye++)if(ae=ve[ye],C.format!==ui)if(Le!==null)if(Y){if(De)if(C.layerUpdates.size>0){let Qe=Bu(ae.width,ae.height,C.format,C.type);for(let Ie of C.layerUpdates){let mt=ae.data.subarray(Ie*Qe/ae.data.BYTES_PER_ELEMENT,(Ie+1)*Qe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ie,ae.width,ae.height,1,Le,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,he.depth,Le,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,z,ae.width,ae.height,he.depth,0,ae.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,he.depth,Le,Je,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,z,ae.width,ae.height,he.depth,0,Le,Je,ae.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&Z&&t.texStorage2D(i.TEXTURE_2D,rt,z,ve[0].width,ve[0].height);for(let ye=0,at=ve.length;ye<at;ye++)ae=ve[ye],C.format!==ui?Le!==null?Y?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ae.width,ae.height,Le,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,z,ae.width,ae.height,0,ae.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ae.width,ae.height,Le,Je,ae.data):t.texImage2D(i.TEXTURE_2D,ye,z,ae.width,ae.height,0,Le,Je,ae.data)}else if(C.isDataArrayTexture)if(Y){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,he.width,he.height,he.depth),De)if(C.layerUpdates.size>0){let ye=Bu(he.width,he.height,C.format,C.type);for(let at of C.layerUpdates){let Qe=he.data.subarray(at*ye/he.data.BYTES_PER_ELEMENT,(at+1)*ye/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,he.width,he.height,1,Le,Je,Qe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Le,Je,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,he.width,he.height,he.depth,0,Le,Je,he.data);else if(C.isData3DTexture)Y?(Z&&t.texStorage3D(i.TEXTURE_3D,rt,z,he.width,he.height,he.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Le,Je,he.data)):t.texImage3D(i.TEXTURE_3D,0,z,he.width,he.height,he.depth,0,Le,Je,he.data);else if(C.isFramebufferTexture){if(Z)if(Y)t.texStorage2D(i.TEXTURE_2D,rt,z,he.width,he.height);else{let ye=he.width,at=he.height;for(let Qe=0;Qe<rt;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,z,ye,at,0,Le,Je,null),ye>>=1,at>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==ye){ye.appendChild(he),_.add(C),ye.onpaint=mt=>{let Qt=mt.changedElements;for(let On of _)Qt.includes(On.image)&&(On.needsUpdate=!0)},ye.requestPaint();return}let at;try{at=ye.getElementImageDefaultSize(he)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;ye.requestPaint();return}let Qe=Math.ceil(at.width),Ie=Math.ceil(at.height);if(Qe===0||Ie===0)return;(Z||N.__width!==Qe||N.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Qe,N.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:Qe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Y&&Z){let ye=ct(ve[0]);t.texStorage2D(i.TEXTURE_2D,rt,z,ye.width,ye.height)}for(let ye=0,at=ve.length;ye<at;ye++)ae=ve[ye],Y?De&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Le,Je,ae):t.texImage2D(i.TEXTURE_2D,ye,z,Le,Je,ae);C.generateMipmaps=!1}else if(Y){if(Z){let ye=ct(he);t.texStorage2D(i.TEXTURE_2D,rt,z,ye.width,ye.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Je,he)}else t.texImage2D(i.TEXTURE_2D,0,z,Le,Je,he);F(C)&&C.mipmapsAutoUpdate===!0&&I(Se),Oe.__version=Pe.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function We(N,C,te){if(C.image.length!==6)return;let Se=At(N,C),fe=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+te);let Pe=n.get(fe);if(fe.version!==Pe.__version||Se===!0){t.activeTexture(i.TEXTURE0+te);let Oe=Pt.getPrimaries(Pt.workingColorSpace),ce=C.colorSpace===Zi?null:Pt.getPrimaries(C.colorSpace),he=C.colorSpace===Zi||Oe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Le=C.isCompressedTexture||C.image[0].isCompressedTexture,Je=C.image[0]&&C.image[0].isDataTexture,z=[];for(let Ie=0;Ie<6;Ie++)!Le&&!Je?z[Ie]=L(C.image[Ie],!0,r.maxCubemapSize):z[Ie]=Je?C.image[Ie].image:C.image[Ie],z[Ie]=tt(C,z[Ie]);let ae=z[0],ve=a.convert(C.format,C.colorSpace),Y=a.convert(C.type),Z=D(C.internalFormat,ve,Y,C.normalized,C.colorSpace),De=C.isVideoTexture!==!0,rt=Pe.__version===void 0||Se===!0,ye=fe.dataReady,at=T(C,ae);Ne(i.TEXTURE_CUBE_MAP,C);let Qe;if(C.isDepthTexture){if(Z=b(C.format===Li,C.type),rt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,ae.width,ae.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Z,ae.width,ae.height,0,ve,Y,null)}else if(Le){De&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Z,ae.width,ae.height);for(let Ie=0;Ie<6;Ie++){Qe=z[Ie].mipmaps;for(let mt=0;mt<Qe.length;mt++){let Qt=Qe[mt];C.format!==ui?ve!==null?De?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt,0,0,Qt.width,Qt.height,ve,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt,Z,Qt.width,Qt.height,0,Qt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt,0,0,Qt.width,Qt.height,ve,Y,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt,Z,Qt.width,Qt.height,0,ve,Y,Qt.data)}}}else{if(Qe=C.mipmaps,De&&rt){Qe.length>0&&at++;let Ie=ct(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Z,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Je){De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,z[Ie].width,z[Ie].height,ve,Y,z[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Z,z[Ie].width,z[Ie].height,0,ve,Y,z[Ie].data);for(let mt=0;mt<Qe.length;mt++){let On=Qe[mt].image[Ie].image;De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt+1,0,0,On.width,On.height,ve,Y,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt+1,Z,On.width,On.height,0,ve,Y,On.data)}}else{De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ve,Y,z[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Z,ve,Y,z[Ie]);for(let mt=0;mt<Qe.length;mt++){let Qt=Qe[mt];De?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt+1,0,0,ve,Y,Qt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,mt+1,Z,ve,Y,Qt.image[Ie])}}}F(C)&&C.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Pe.__version=fe.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Ue(N,C,te,Se,fe,Pe){let Oe=a.convert(te.format,te.colorSpace),ce=a.convert(te.type),he=D(te.internalFormat,Oe,ce,te.normalized,te.colorSpace),Le=n.get(C),Je=n.get(te);if(Je.__renderTarget=C,!Le.__hasExternalTextures){let z=Math.max(1,C.width>>Pe),ae=Math.max(1,C.height>>Pe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Pe,he,z,ae,C.depth,0,Oe,ce,null):t.texImage2D(fe,Pe,he,z,ae,0,Oe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Me(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,fe,Je.__webglTexture,0,Ut(C)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,fe,Je.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(N,C,te){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let Se=C.depthTexture,fe=Se&&Se.isDepthTexture?Se.type:null,Pe=b(C.stencilBuffer,fe),Oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(C),Pe,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(C),Pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,N)}else{let Se=C.textures;for(let fe=0;fe<Se.length;fe++){let Pe=Se[fe],Oe=a.convert(Pe.format,Pe.colorSpace),ce=a.convert(Pe.type),he=D(Pe.internalFormat,Oe,ce,Pe.normalized,Pe.colorSpace);Me(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(C),he,C.width,C.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(C),he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(N,C,te){let Se=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(C.depthTexture);fe.__renderTarget=C;let Pe=Se?C.depthTexture.image[0]:C.depthTexture.image;(!fe.__webglTexture||Pe.width!==C.width||Pe.height!==C.height)&&(Pe.width=C.width,Pe.height=C.height,C.depthTexture.needsUpdate=!0),Se?Ae(C.depthTexture,0):ze(C.depthTexture,0);let Oe=fe.__webglTexture,ce=Ut(C),he=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Le=C.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===bi)Me(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,he,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Le,he,Oe,0);else if(C.depthTexture.format===Li)Me(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,he,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Le,he,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(N){let C=n.get(N),te=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let Se=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Se){let fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Se.removeEventListener("dispose",fe)};Se.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=Se}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(te)for(let Se=0;Se<6;Se++)et(C.__webglFramebuffer[Se],N,Se);else N.texture.mipmaps.length>0?et(C.__webglFramebuffer[0],N,0):et(C.__webglFramebuffer,N,0);else if(te){C.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Se]),C.__webglDepthbuffer[Se]===void 0)C.__webglDepthbuffer[Se]=i.createRenderbuffer(),dt(C.__webglDepthbuffer[Se],N,!1);else{let fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Pe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),dt(C.__webglDepthbuffer,N,!1);else{let fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,C,te){let Se=n.get(N);C!==void 0&&Ue(Se.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&St(N)}function Et(N){let C=N.texture,te=n.get(N),Se=n.get(C);N.addEventListener("dispose",B),X(N);let fe=N.textures,Pe=N.isWebGLCubeRenderTarget===!0,Oe=fe.length>1;if(Oe||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=C.version,l.memory.textures++),Pe){te.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0){te.__webglFramebuffer[ce]=[];for(let he=0;he<C.mipmaps.length;he++)te.__webglFramebuffer[ce][he]=i.createFramebuffer()}else te.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(C.mipmaps.length>0){te.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)te.__webglFramebuffer[ce]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ce=0,he=fe.length;ce<he;ce++){let Le=n.get(fe[ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),l.memory.textures++)}if(N.samples>0&&Me(N)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ce=0;ce<fe.length;ce++){let he=fe[ce];te.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[ce]);let Le=a.convert(he.format,he.colorSpace),Je=a.convert(he.type),z=D(he.internalFormat,Le,Je,he.normalized,he.colorSpace,N.isXRRenderTarget===!0),ae=Ut(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,te.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(te.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)Ue(te.__webglFramebuffer[ce][he],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Ue(te.__webglFramebuffer[ce],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);F(C)?I(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ce=0,he=fe.length;ce<he;ce++){let Le=fe[ce],Je=n.get(Le),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Je.__webglTexture),Ne(z,Le),Ue(te.__webglFramebuffer,N,Le,i.COLOR_ATTACHMENT0+ce,z,0),F(Le)&&I(z)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ce=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),Ne(ce,C),C.mipmaps.length>0)for(let he=0;he<C.mipmaps.length;he++)Ue(te.__webglFramebuffer[he],N,C,i.COLOR_ATTACHMENT0,ce,he);else Ue(te.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,ce,0);F(C)?I(ce):C.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&St(N)}function V(N){let C=N.textures;for(let te=0,Se=C.length;te<Se;te++){let fe=C[te];if(F(fe)&&fe.mipmapsAutoUpdate===!0){let Pe=O(N),Oe=n.get(fe).__webglTexture;t.bindTexture(Pe,Oe),I(Pe),t.unbindTexture()}}}let Xt=[];function _t(N){if(N.samples>0){if(Me(N)===!1){let C=N.textures,te=N.width,Se=N.height,fe=i.COLOR_BUFFER_BIT,Pe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(N),ce=C.length>1;if(ce)for(let Le=0;Le<C.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Le]);let Je=n.get(C[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,te,Se,0,0,te,Se,fe,i.NEAREST),u===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Le),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Xt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Le=0;Le<C.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Le]);let Je=n.get(C[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ut(N){return Math.min(r.maxSamples,N.samples)}function Me(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Rt(N){let C=l.render.frame;p.get(N)!==C&&(p.set(N,C),N.update())}function tt(N,C){let te=N.colorSpace,Se=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||te!==pa&&te!==Zi&&(Pt.getTransfer(te)===Wt?(Se!==ui||fe!==Nn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",te)),C}function ct(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=ut,this.resetTextureUnits=ge,this.getTextureUnits=Fe,this.setTextureUnits=Xe,this.setTexture2D=ze,this.setTexture2DArray=$e,this.setTexture3D=qe,this.setTextureCube=Ae,this.rebindTextures=gt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Me,this.dispose=ie}function Fw(i,e){function t(n,r=Zi){let a,l=Pt.getTransfer(r);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===ui)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===fr)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Za||n===Ka||n===ja||n===Qa)if(l===Wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Za)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Za)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===rc||n===sc||n===ac)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc||n===hc||n===uc||n===eo||n===dc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===oc||n===lc)return l===Wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return a.COMPRESSED_R11_EAC;if(n===uc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return a.COMPRESSED_RG11_EAC;if(n===dc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===yc||n===xc||n===Sc||n===Mc||n===bc||n===wc||n===Ec||n===Tc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===fc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return l===Wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ac)return l===Wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===to||n===Lc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Pc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uw=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pi({vertexShader:Nw,fragmentShader:Uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends wi{constructor(e,t){super();let n=this,r=null,a=1,l=null,c="local-floor",u=1,d=null,p=null,_=null,v=null,g=null,M=null,A=typeof XRWebGLBinding<"u",x=new Yu,y={},L=t.getContextAttributes(),F=null,I=null,O=[],D=[],b=new Ce,T=null,X=null,k=new yn;k.viewport=new Yt;let J=new yn;J.viewport=new Yt;let B=[k,J],$=new $l,Q=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ze=O[le];return ze===void 0&&(ze=new Ms,O[le]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(le){let ze=O[le];return ze===void 0&&(ze=new Ms,O[le]=ze),ze.getGripSpace()},this.getHand=function(le){let ze=O[le];return ze===void 0&&(ze=new Ms,O[le]=ze),ze.getHandSpace()};function oe(le){let ze=D.indexOf(le.inputSource);if(ze===-1)return;let $e=O[ze];$e!==void 0&&($e.update(le.inputSource,le.frame,d||l),$e.dispatchEvent({type:le.type,data:le.inputSource}))}function K(){r.removeEventListener("select",oe),r.removeEventListener("selectstart",oe),r.removeEventListener("selectend",oe),r.removeEventListener("squeeze",oe),r.removeEventListener("squeezestart",oe),r.removeEventListener("squeezeend",oe),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",me);for(let le=0;le<O.length;le++){let ze=D[le];ze!==null&&(D[le]=null,O[le].disconnect(ze))}Q=null,ie=null,x.reset();for(let le in y)delete y[le];if(e.setRenderTarget(F),g=null,v=null,_=null,r=null,I=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),X!==null){let le=X.camera;le.fov=X.fov,le.zoom=X.zoom,le.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){a=le,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){c=le,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(le){d=le},this.getBaseLayer=function(){return v!==null?v:g},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(r,t)),_},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(F=e.getRenderTarget(),r.addEventListener("select",oe),r.addEventListener("selectstart",oe),r.addEventListener("selectend",oe),r.addEventListener("squeeze",oe),r.addEventListener("squeezestart",oe),r.addEventListener("squeezeend",oe),r.addEventListener("end",K),r.addEventListener("inputsourceschange",me),L.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let $e=null,qe=null,Ae=null;L.depth&&(Ae=L.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$e=L.stencil?Li:bi,qe=L.stencil?Hr:ci);let je={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};_=this.getBinding(),v=_.createProjectionLayer(je),r.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new zn(v.textureWidth,v.textureHeight,{format:ui,type:Nn,depthTexture:new qi(v.textureWidth,v.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,$e),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{let $e={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,t,$e),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),I=new zn(g.framebufferWidth,g.framebufferHeight,{format:ui,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function me(le){for(let ze=0;ze<le.removed.length;ze++){let $e=le.removed[ze],qe=D.indexOf($e);qe>=0&&(D[qe]=null,O[qe].disconnect($e))}for(let ze=0;ze<le.added.length;ze++){let $e=le.added[ze],qe=D.indexOf($e);if(qe===-1){for(let je=0;je<O.length;je++)if(je>=D.length){D.push($e),qe=je;break}else if(D[je]===null){D[je]=$e,qe=je;break}if(qe===-1)break}let Ae=O[qe];Ae&&Ae.connect($e)}}function se(le,ze){ze===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ze.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let ze=le.near,$e=le.far;x.texture!==null&&(x.depthNear>0&&(ze=x.depthNear),x.depthFar>0&&($e=x.depthFar)),$.near=J.near=k.near=ze,$.far=J.far=k.far=$e,(Q!==$.near||ie!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),Q=$.near,ie=$.far),$.layers.mask=le.layers.mask|6,k.layers.mask=$.layers.mask&-5,J.layers.mask=$.layers.mask&-3;let qe=le.parent,Ae=$.cameras;se($,qe);for(let je=0;je<Ae.length;je++)se(Ae[je],qe);$.projectionMatrix.copy(k.projectionMatrix),$.projectionMatrixInverse.copy(k.projectionMatrixInverse),X===null&&le.isPerspectiveCamera&&(X={camera:le,fov:le.fov,zoom:le.zoom}),ge(le,$,qe)};function ge(le,ze,$e){$e===null?le.matrix.copy(ze.matrixWorld):(le.matrix.copy($e.matrixWorld),le.matrix.invert(),le.matrix.multiply(ze.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ze.projectionMatrix),le.projectionMatrixInverse.copy(ze.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=_a*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(v===null&&g===null))return u},this.setFoveation=function(le){u=le,v!==null&&(v.fixedFoveation=le),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh($)},this.getCameraTexture=function(le){return y[le]};let Fe=null;function Xe(le,ze){if(p=ze.getViewerPose(d||l),M=ze,p!==null){let $e=p.views;g!==null&&(e.setRenderTargetFramebuffer(I,g.framebuffer),e.setRenderTarget(I));let qe=!1;$e.length!==$.cameras.length&&($.cameras.length=0,qe=!0);for(let _e=0;_e<$e.length;_e++){let Ne=$e[_e],At=null;if(g!==null)At=g.getViewport(Ne);else{let Te=_.getViewSubImage(v,Ne);At=Te.viewport,_e===0&&(e.setRenderTargetTextures(I,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(I))}let pe=B[_e];pe===void 0&&(pe=new yn,pe.layers.enable(_e),pe.viewport=new Yt,B[_e]=pe),pe.matrix.fromArray(Ne.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Ne.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(At.x,At.y,At.width,At.height),_e===0&&($.matrix.copy(pe.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),qe===!0&&$.cameras.push(pe)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){_=n.getBinding();let _e=_.getDepthInformation($e[0]);_e&&_e.isValid&&_e.texture&&x.init(_e,r.renderState)}if(Ae&&Ae.includes("camera-access")&&A){e.state.unbindTexture(),_=n.getBinding();for(let _e=0;_e<$e.length;_e++){let Ne=$e[_e].camera;if(Ne){let At=y[Ne];At||(At=new Ia,y[Ne]=At);let pe=_.getCameraImage(Ne);At.sourceTexture=pe}}}}for(let $e=0;$e<O.length;$e++){let qe=D[$e],Ae=O[$e];qe!==null&&Ae!==void 0&&Ae.update(qe,ze,d||l)}Fe&&Fe(le,ze),ze.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ze}),M=null}let ut=new Jp;ut.setAnimationLoop(Xe),this.setAnimationLoop=function(le){Fe=le},this.dispose=function(){}}},Ow=new kt,sm=new pt;sm.set(-1,0,0,0,1,0,0,0,1);function Bw(i,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,Nu(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,L,F,I){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(x,y):y.isMeshLambertMaterial?(a(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(x,y),_(x,y)):y.isMeshPhongMaterial?(a(x,y),p(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(x,y),v(x,y),y.isMeshPhysicalMaterial&&g(x,y,I)):y.isMeshMatcapMaterial?(a(x,y),M(x,y)):y.isMeshDepthMaterial?a(x,y):y.isMeshDistanceMaterial?(a(x,y),A(x,y)):y.isMeshNormalMaterial?a(x,y):y.isLineBasicMaterial?(l(x,y),y.isLineDashedMaterial&&c(x,y)):y.isPointsMaterial?u(x,y,L,F):y.isSpriteMaterial?d(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Sn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Sn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let L=e.get(y),F=L.envMap,I=L.envMapRotation;F&&(x.envMap.value=F,x.envMapRotation.value.setFromMatrix4(Ow.makeRotationFromEuler(I)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(sm),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function l(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function c(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function u(x,y,L,F){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*L,x.scale.value=F*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function d(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function _(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,L){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Sn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,y){y.matcap&&(x.matcap.value=y.matcap)}function A(x,y){let L=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function kw(i,e,t,n){let r={},a={};function l(L,F){let I=F.program;n.uniformBlockBinding(L,I,r[L.id])}function c(L,F){let I=r[L.id];I===void 0&&(M(L),I=u(L),r[L.id]=I,L.addEventListener("dispose",x));let O=F.program;n.updateUBOMapping(L,O);let D=e.render.frame;a[L.id]!==D&&(d(L),a[L.id]=D)}function u(L){let F=i.createBuffer(),I=L.__size,O=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,I,O),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function d(L){let F=r[L.id],I=L.uniforms,O=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let D=0,b=I.length;D<b;D++){let T=I[D];if(Array.isArray(T))for(let X=0,k=T.length;X<k;X++)p(T[X],D,X,O);else p(T,D,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(L,F,I,O){if(v(L,F,I,O)===!0){let D=L.__offset,b=L.value;if(Array.isArray(b)){let T=0;for(let X=0;X<b.length;X++){let k=b[X],J=A(k,!0);_(k,L.__data,T),T+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,L.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}function _(L,F,I){typeof L=="number"||typeof L=="boolean"?F[I]=L:L.isMatrix3?(F[I]=L.elements[0],F[I+1]=L.elements[1],F[I+2]=L.elements[2],F[I+3]=0,F[I+4]=L.elements[3],F[I+5]=L.elements[4],F[I+6]=L.elements[5],F[I+7]=0,F[I+8]=L.elements[6],F[I+9]=L.elements[7],F[I+10]=L.elements[8],F[I+11]=0):ArrayBuffer.isView(L)?F.set(L.subarray(0,F.length-I),I):L.toArray(F,I)}function v(L,F,I,O){let D=L.value,b=F+"_"+I;if(Array.isArray(D)){O[b]===void 0&&(O[b]=[]);let T=O[b],X=!1;for(let k=0;k<D.length;k++)g(D[k],T,k)===!0&&(X=!0);return X}return g(D,O,b)}function g(L,F,I){if(F[I]===void 0)return typeof L=="number"||typeof L=="boolean"?F[I]=L:ArrayBuffer.isView(L)?F[I]=L.slice():F[I]=L.clone(),!0;{let O=F[I];if(typeof L=="number"||typeof L=="boolean"){if(O!==L)return F[I]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(O.equals(L)===!1)return O.copy(L),!0}}return!1}function M(L){let F=L.uniforms,I=0,O=16;for(let b=0,T=F.length;b<T;b++){let X=Array.isArray(F[b])?F[b]:[F[b]];for(let k=0,J=X.length;k<J;k++){let B=X[k],$=Array.isArray(B.value)?B.value:[B.value],Q=Array.isArray(F[b])||Array.isArray(B.value),ie=I;for(let K=0,me=$.length;K<me;K++){let se=$[K],ge=A(se,Q),Fe=I%O,Xe=Fe%ge.boundary,ut=Fe+Xe;I+=Xe,ut!==0&&O-ut<ge.storage&&(I+=O-ut),K===0&&(ie=I),I+=ge.storage}let oe=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new oe((I-ie)/Float32Array.BYTES_PER_ELEMENT),B.__offset=ie}}let D=I%O;return D>0&&(I+=O-D),L.__size=I,L.__cache={},this}function A(L,F){let I={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(I.boundary=4,I.storage=4):L.isVector2?(I.boundary=8,I.storage=8):L.isVector3||L.isColor?(I.boundary=16,I.storage=12):L.isVector4?(I.boundary=16,I.storage=16):L.isMatrix3?(I.boundary=16,I.storage=48):L.isMatrix4?(I.boundary=16,I.storage=64):L.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(I.boundary=16,I.storage=L.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",L),F===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function x(L){let F=L.target;F.removeEventListener("dispose",x),i.deleteBuffer(r[F.id]),delete r[F.id],delete a[F.id]}function y(){for(let L in r)i.deleteBuffer(r[L]);r={},a={}}return{bind:l,update:c,dispose:y}}var zw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Gw(){return Di===null&&(Di=new Ea(zw,16,16,fr,hi),Di.name="DFG_LUT",Di.minFilter=Pn,Di.magFilter=Pn,Di.wrapS=Mi,Di.wrapT=Mi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Bc=class{constructor(e={}){let{canvas:t=gp(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:g=Nn}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=l;let A=g,x=new Set([nc,tc,ec]),y=new Set([Nn,ci,Os,Hr,Kl,jl]),L=new Uint32Array(4),F=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,D=null,b=[],T=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,J=!1,B=null,$=null,Q=null,ie=null;this._outputColorSpace=Cn;let oe=0,K=0,me=null,se=-1,ge=null,Fe=new Yt,Xe=new Yt,ut=null,le=new ft(0),ze=0,$e=t.width,qe=t.height,Ae=1,je=null,Ft=null,_e=new Yt(0,0,$e,qe),Ne=new Yt(0,0,$e,qe),At=!1,pe=new or,Te=new Al,Re=!1,We=!1,Ue=new kt,dt=new G,et=new Yt,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Et(){return me===null?Ae:1}let V=n;function Xt(P,H){return t.getContext(P,H)}let _t,Ut,Me,Rt,tt,ct,N,C,te,Se,fe,Pe,Oe,ce,he,Le,Je,z,ae,ve,Y,Z,De;try{let P={alpha:!0,depth:r,stencil:a,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),V===null){let H="webgl2";if(V=Xt(H,P),V===null)throw Xt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(P){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),lt("WebGLRenderer: "+P.message),P}function rt(){_t=new jM(V),_t.init(),Y=new Fw(V,_t),Ut=new GM(V,_t,e,Y),Me=new Lw(V,_t),Ut.reversedDepthBuffer&&v&&Me.buffers.depth.setReversed(!0),$=V.createFramebuffer(),Q=V.createFramebuffer(),ie=V.createFramebuffer(),Rt=new tb(V),tt=new vw,ct=new Dw(V,_t,Me,tt,Ut,Y,Rt),N=new KM(k),C=new ex(V),Z=new kM(V,C),te=new QM(V,C,Rt,Z),Se=new ib(V,te,C,Z,Rt),z=new nb(V,Ut,ct),he=new VM(tt),fe=new _w(k,N,_t,Ut,Z,he),Pe=new Bw(k,tt),Oe=new xw,ce=new Tw(_t),Je=new BM(k,N,Me,Se,M,u),Le=new Iw(k,Se,Ut),De=new kw(V,Rt,Ut,Me),ae=new zM(V,_t,Rt),ve=new eb(V,_t,Rt),Rt.programs=fe.programs,k.capabilities=Ut,k.extensions=_t,k.properties=tt,k.renderLists=Oe,k.shadowMap=Le,k.state=Me,k.info=Rt}A!==Nn&&(X=new sb(A,t.width,t.height,c,r,a));let ye=new Ju(k,V);this.xr=ye,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=_t.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=_t.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(P){P===void 0||P===Ae||(Ae=P,this.setSize($e,qe,!1))},this.getSize=function(P){return P.set($e,qe)},this.setSize=function(P,H,ne=!0){if(ye.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=P,qe=H,t.width=Math.floor(P*Ae),t.height=Math.floor(H*Ae),ne===!0&&(t.style.width=P+"px",t.style.height=H+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set($e*Ae,qe*Ae).floor()},this.setDrawingBufferSize=function(P,H,ne){$e=P,qe=H,Ae=ne,t.width=Math.floor(P*ne),t.height=Math.floor(H*ne),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(A===Nn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Fe)},this.getViewport=function(P){return P.copy(_e)},this.setViewport=function(P,H,ne,ee){P.isVector4?_e.set(P.x,P.y,P.z,P.w):_e.set(P,H,ne,ee),Me.viewport(Fe.copy(_e).multiplyScalar(Et()).round())},this.getScissor=function(P){return P.copy(Ne)},this.setScissor=function(P,H,ne,ee){P.isVector4?Ne.set(P.x,P.y,P.z,P.w):Ne.set(P,H,ne,ee),Me.scissor(Xe.copy(Ne).multiplyScalar(Et()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(P){Me.setScissorTest(At=P)},this.setOpaqueSort=function(P){je=P},this.setTransparentSort=function(P){Ft=P},this.getClearColor=function(P){return P.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,ne=!0){let ee=0;if(P){let W=!1;if(me!==null){let Be=me.texture.format;W=x.has(Be)}if(W){let Be=me.texture.type,Ze=y.has(Be),ke=Je.getClearColor(),Ve=Je.getClearAlpha(),nt=ke.r,ot=ke.g,Tt=ke.b;Ze?(L[0]=nt,L[1]=ot,L[2]=Tt,L[3]=Ve,V.clearBufferuiv(V.COLOR,0,L)):(F[0]=nt,F[1]=ot,F[2]=Tt,F[3]=Ve,V.clearBufferiv(V.COLOR,0,F))}else ee|=V.COLOR_BUFFER_BIT}H&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),B=P},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),X!==null&&X.dispose(),Je.dispose(),Oe.dispose(),ce.dispose(),ct.dispose(),tt.dispose(),N.dispose(),Se.dispose(),te.dispose(),Z.dispose(),De.dispose(),fe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Mr),ye.removeEventListener("sessionend",Qr),Oi.stop()};function at(P){P.preventDefault(),Lu("WebGLRenderer: Context Lost."),J=!0}function Qe(){Lu("WebGLRenderer: Context Restored."),J=!1;let P=Rt.autoReset,H=Le.enabled,ne=Le.autoUpdate,ee=Le.needsUpdate,W=Le.type;rt(),Rt.autoReset=P,Le.enabled=H,Le.autoUpdate=ne,Le.needsUpdate=ee,Le.type=W}function Ie(P){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function mt(P){let H=P.target;H.removeEventListener("dispose",mt),Qt(H)}function Qt(P){On(P),tt.remove(P)}function On(P){let H=tt.get(P).programs;H!==void 0&&(H.forEach(function(ne){fe.releaseProgram(ne)}),(P.isShaderMaterial||P.isNodeMaterial)&&fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,ne,ee,W,Be){H===null&&(H=St);let Ze=W.isMesh&&W.matrixWorld.determinantAffine()<0,ke=er(P,H,ne,ee,W);Me.setMaterial(ee,Ze);let Ve=ne.index,nt=1;if(ee.wireframe===!0){if(Ve=te.getWireframeAttribute(ne),Ve===void 0)return;nt=2}let ot=ne.drawRange,Tt=ne.attributes.position,Ke=ot.start*nt,Mt=(ot.start+ot.count)*nt;Be!==null&&(Ke=Math.max(Ke,Be.start*nt),Mt=Math.min(Mt,(Be.start+Be.count)*nt)),Ve!==null?(Ke=Math.max(Ke,0),Mt=Math.min(Mt,Ve.count)):Tt!=null&&(Ke=Math.max(Ke,0),Mt=Math.min(Mt,Tt.count));let Jt=Mt-Ke;if(Jt<0||Jt===1/0)return;Z.setup(W,ee,ke,ne,Ve);let w,st=ae;if(Ve!==null&&(w=C.get(Ve),st=ve,st.setIndex(w)),W.isMesh)ee.wireframe===!0?(Me.setLineWidth(ee.wireframeLinewidth*Et()),st.setMode(V.LINES)):st.setMode(V.TRIANGLES);else if(W.isLine){let fn=ee.linewidth;fn===void 0&&(fn=1),Me.setLineWidth(fn*Et()),W.isLineSegments?st.setMode(V.LINES):W.isLineLoop?st.setMode(V.LINE_LOOP):st.setMode(V.LINE_STRIP)}else W.isPoints?st.setMode(V.POINTS):W.isSprite&&st.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))st.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fn=W._multiDrawStarts,Ye=W._multiDrawCounts,en=W._multiDrawCount,Nt=Ve?C.get(Ve).bytesPerElement:1,Bi=tt.get(ee).currentProgram.getUniforms();for(let pn=0;pn<en;pn++)Bi.setValue(V,"_gl_DrawID",pn),st.render(fn[pn]/Nt,Ye[pn])}else if(W.isInstancedMesh)st.renderInstances(Ke,Jt,W.count);else if(ne.isInstancedBufferGeometry){let fn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ye=Math.min(ne.instanceCount,fn);st.renderInstances(Ke,Jt,Ye)}else st.render(Ke,Jt)};function $n(P,H,ne,ee){B!==null&&P.isNodeMaterial&&B.setObject(ee,P),Re===!0&&he.setState(P,ne,!1),P.transparent===!0&&P.side===Hn&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,br(P,H,ee),P.side=ur,P.needsUpdate=!0,br(P,H,ee),P.side=Hn):br(P,H,ee)}this.compile=function(P,H,ne=null){ne===null&&(ne=P),B!==null&&B.renderStart(P,H,ne),D=ce.get(ne),D.init(H),T.push(D),ne.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(D.pushLight(W),W.castShadow&&D.pushShadow(W))}),P!==ne&&P.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(D.pushLight(W),W.castShadow&&D.pushShadow(W))}),D.setupLights(),B!==null&&B.updateLights(D.state.lightsArray),We=this.localClippingEnabled,Re=he.init(this.clippingPlanes,We),Re===!0&&he.setGlobalState(this.clippingPlanes,H),B!==null&&Le.render(D.state.shadowsArray,ne,H);let ee=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Be=W.material;if(Be)if(Array.isArray(Be))for(let Ze=0;Ze<Be.length;Ze++){let ke=Be[Ze];$n(ke,ne,H,W),ee.add(ke)}else $n(Be,ne,H,W),ee.add(Be)}),D=T.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(P,H,ne=null){let ee=this.compile(P,H,ne);return new Promise(W=>{function Be(){if(ee.forEach(function(Ze){let Ve=tt.get(Ze).currentProgram;(Ve===void 0||Ve.isReady())&&ee.delete(Ze)}),ee.size===0){W(P);return}setTimeout(Be,10)}_t.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Js=null;function jr(P){Js&&Js(P)}function Mr(){Oi.stop()}function Qr(){Oi.start()}let Oi=new Jp;Oi.setAnimationLoop(jr),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){Js=P,ye.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},ye.addEventListener("sessionstart",Mr),ye.addEventListener("sessionend",Qr),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;B!==null&&B.renderStart(P,H);let ne=ye.enabled===!0&&ye.isPresenting===!0,ee=X!==null&&(me===null||ne)&&X.begin(k,me);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(k,P,H,me),D=ce.get(P,T.length),D.init(H),D.state.textureUnits=ct.getTextureUnits(),T.push(D),Ue.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Te.setFromArrayCamera(H):pe.setFromProjectionMatrix(Ue,Jn,H.reversedDepth),We=this.localClippingEnabled,Re=he.init(this.clippingPlanes,We),O=Oe.get(P,b.length),O.init(),b.push(O),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Ze=k.xr.getDepthSensingMesh();Ze!==null&&Zs(Ze,H,-1/0,k.sortObjects)}Zs(P,H,0,k.sortObjects),O.finish(),B!==null&&B.updateLights(D.state.lightsArray),k.sortObjects===!0&&O.sort(je,Ft),gt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,gt&&Je.addToRenderList(O,P),this.info.autoReset===!0&&this.info.reset(),Re===!0&&he.beginShadows();let W=D.state.shadowsArray;if(Le.render(W,P,H),Re===!0&&he.endShadows(),(ee&&X.hasRenderPass())===!1){let Ze=O.opaque,ke=O.transmissive;if(D.setupLights(),H.isArrayCamera){let Ve=H.cameras;if(ke.length>0)for(let nt=0,ot=Ve.length;nt<ot;nt++){let Tt=Ve[nt];Ks(Ze,ke,P,Tt)}gt&&Je.render(P);for(let nt=0,ot=Ve.length;nt<ot;nt++){let Tt=Ve[nt];_o(O,P,Tt,Tt.viewport)}}else ke.length>0&&Ks(Ze,ke,P,H),gt&&Je.render(P),_o(O,P,H)}me!==null&&K===0&&(ct.updateMultisampleRenderTarget(me),ct.updateRenderTargetMipmap(me)),ee&&X.end(k),P.isScene===!0&&P.onAfterRender(k,P,H),Z.resetDefaultState(),se=-1,ge=null,T.pop(),T.length>0?(D=T[T.length-1],ct.setTextureUnits(D.state.textureUnits),Re===!0&&he.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?O=b[b.length-1]:O=null,B!==null&&B.renderEnd()};function Zs(P,H,ne,ee){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)D.pushLight(P),P.castShadow&&D.pushShadow(P);else if(P.isSprite){let Ze=H.isArrayCamera?Te:pe;if(!P.frustumCulled||P.intersectsFrustum(Ze)){ee&&et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ue);let ke=Se.update(P),Ve=P.material;Ve.visible&&O.push(P,ke,Ve,ne,et.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Ze=H.isArrayCamera?Te:pe;if(!P.frustumCulled||P.intersectsFrustum(Ze)){let ke=Se.update(P),Ve=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),et.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),et.copy(ke.boundingSphere.center)),et.applyMatrix4(P.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ve)){let nt=ke.groups;for(let ot=0,Tt=nt.length;ot<Tt;ot++){let Ke=nt[ot],Mt=Ve[Ke.materialIndex];Mt&&Mt.visible&&O.push(P,ke,Mt,ne,et.z,Ke,H)}}else Ve.visible&&O.push(P,ke,Ve,ne,et.z,null,H)}}}let Be=P.children;for(let Ze=0,ke=Be.length;Ze<ke;Ze++)Zs(Be[Ze],H,ne,ee)}function _o(P,H,ne,ee){let{opaque:W,transmissive:Be,transparent:Ze}=P;D.setupLightsView(ne),Re===!0&&he.setGlobalState(k.clippingPlanes,ne),ee&&Me.viewport(Fe.copy(ee)),W.length>0&&es(W,H,ne),Be.length>0&&es(Be,H,ne),Ze.length>0&&es(Ze,H,ne),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ks(P,H,ne,ee){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ee.id]===void 0){let Ke=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:Ke?hi:Nn,minFilter:Vr,samples:Math.max(4,Ut.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Be=D.state.transmissionRenderTarget[ee.id],Ze=ee.viewport||Fe;Be.setSize(Ze.z*k.transmissionResolutionScale,Ze.w*k.transmissionResolutionScale);let ke=k.getRenderTarget(),Ve=k.getActiveCubeFace(),nt=k.getActiveMipmapLevel();k.setRenderTarget(Be),k.getClearColor(le),ze=k.getClearAlpha(),ze<1&&k.setClearColor(16777215,.5),k.clear(),gt&&Je.render(ne);let ot=k.toneMapping;k.toneMapping=Ii;let Tt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),D.setupLightsView(ee),Re===!0&&he.setGlobalState(k.clippingPlanes,ee),es(P,ne,ee),ct.updateMultisampleRenderTarget(Be),ct.updateRenderTargetMipmap(Be),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Mt=0,Jt=H.length;Mt<Jt;Mt++){let w=H[Mt],{object:st,geometry:fn,material:Ye,group:en}=w;if(Ye.side===Hn&&st.layers.test(ee.layers)){let Nt=Ye.side;Ye.side=Sn,Ye.needsUpdate=!0,vo(st,ne,ee,fn,Ye,en),Ye.side=Nt,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(ct.updateMultisampleRenderTarget(Be),ct.updateRenderTargetMipmap(Be))}k.setRenderTarget(ke,Ve,nt),k.setClearColor(le,ze),Tt!==void 0&&(ee.viewport=Tt),k.toneMapping=ot}function es(P,H,ne){let ee=H.isScene===!0?H.overrideMaterial:null;for(let W=0,Be=P.length;W<Be;W++){let Ze=P[W],{object:ke,geometry:Ve,group:nt}=Ze,ot=Ze.material;ot.allowOverride===!0&&ee!==null&&(ot=ee),ke.layers.test(ne.layers)&&vo(ke,H,ne,Ve,ot,nt)}}function vo(P,H,ne,ee,W,Be){B!==null&&W.isNodeMaterial&&B.setObject(P,W),P.onBeforeRender(k,H,ne,ee,W,Be),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(k,H,ne,ee,P,Be),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,k.renderBufferDirect(ne,H,ee,W,P,Be),W.side=ur,W.needsUpdate=!0,k.renderBufferDirect(ne,H,ee,W,P,Be),W.side=Hn):k.renderBufferDirect(ne,H,ee,W,P,Be),P.onAfterRender(k,H,ne,ee,W,Be)}function yo(P){let H=0;for(let ne of P)ne.texture!==null&&H++;return H}function br(P,H,ne){H.isScene!==!0&&(H=St);let ee=tt.get(P),W=D.state.lights,Be=D.state.shadowsArray,Ze=W.state.version,ke=fe.getParameters(P,W.state,Be,H,ne,D.state.lightProbeGridArray),Ve=fe.getProgramCacheKey(ke),nt=ee.programs;ee.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ee.envMap=N.get(P.envMap||ee.environment,ot),ee.envMapRotation=ee.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",mt),nt=new Map,ee.programs=nt,ee.programVariants=new Map);let Tt=nt.get(Ve);if(Tt!==void 0){if(ee.currentProgram===Tt&&ee.lightsStateVersion===Ze)return js(P,ke),Tt}else ke.uniforms=fe.getUniforms(P),B!==null&&P.isNodeMaterial&&B.build(P,ne,ke),P.onBeforeCompile(ke,k),Tt=fe.acquireProgram(ke,Ve),nt.set(Ve,Tt),ee.uniforms=ke.uniforms;let Ke=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=he.uniform),js(P,ke),ee.needsLights=tr(P),ee.lightsStateVersion=Ze,ee.needsLights&&(Ke.ambientLightColor.value=W.state.ambient,Ke.sunLights.value=W.state.sun,Ke.sunLightShadows.value=W.state.sunShadow,Ke.directionalLights.value=W.state.directional,Ke.directionalLightShadows.value=W.state.directionalShadow,Ke.spotLights.value=W.state.spot,Ke.spotLightShadows.value=W.state.spotShadow,Ke.rectAreaLights.value=W.state.rectArea,Ke.ltc_1.value=W.state.rectAreaLTC1,Ke.ltc_2.value=W.state.rectAreaLTC2,Ke.pointLights.value=W.state.point,Ke.pointLightShadows.value=W.state.pointShadow,Ke.hemisphereLights.value=W.state.hemi,Ke.sunShadowMatrix.value=W.state.sunShadowMatrix,Ke.sunShadowCascade.value=W.state.sunShadowCascade,Ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ke.spotLightMatrix.value=W.state.spotLightMatrix,Ke.spotLightMap.value=W.state.spotLightMap,Ke.pointShadowMatrix.value=W.state.pointShadowMatrix),ee.numLightProbeGrids=yo(D.state.lightProbeGridArray),ee.currentProgram=Tt,ee.uniformsList=null,Tt}function Vt(P,H,ne,ee,W){let Be=tt.get(P),Ze=Be.currentProgram.id+","+ee+","+W,ke=Be.programVariants.get(Ze);return ke===void 0?(ke=br(P,H,ne),Be.programVariants.set(Ze,ke)):(Be.currentProgram=ke,Be.uniformsList=null,Be.outputColorSpace=ee,Be.toneMapping=W),ke}function xo(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=ks.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function js(P,H){let ne=tt.get(P);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function er(P,H,ne,ee,W){H.isScene!==!0&&(H=St),ct.resetTextureUnits();let Be=H.fog,Ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,ke=me===null?k.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Pt.workingColorSpace,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,nt=N.get(ee.envMap||Ze,Ve),ot=ee.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Tt=!!ne.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!ne.morphAttributes.position,Mt=!!ne.morphAttributes.normal,Jt=!!ne.morphAttributes.color,w=Ii;ee.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(w=k.toneMapping);let st=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,fn=st!==void 0?st.length:0,Ye=tt.get(ee),en=D.state.lights;if(Re===!0&&(We===!0||P!==ge)){let Ot=P===ge&&ee.id===se;he.setState(ee,P,Ot)}let Nt=!1,Bi=!1;ee.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==en.state.version||W.isBatchedMesh&&Ye.batching===!1||!W.isBatchedMesh&&Ye.batching===!0||W.isBatchedMesh&&Ye.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ye.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||W.isInstancedMesh&&Ye.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ye.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ye.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ye.instancingMorph===!1&&W.morphTexture!==null||Ye.envMap!==nt||ee.fog===!0&&Ye.fog!==Be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==he.numPlanes||Ye.numIntersection!==he.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==Tt||Ye.morphTargets!==Ke||Ye.morphNormals!==Mt||Ye.morphColors!==Jt||Ye.morphTargetsCount!==fn||Ye.numLightProbeGrids!==yo(D.state.lightProbeGridArray)?Nt=!0:(Ye.outputColorSpace!==ke||Ye.toneMapping!==w)&&(Bi=!0):(Nt=!0,Ye.__version=ee.version);let pn=Ye.currentProgram;(Nt===!0||Bi===!0)&&(pn=Bi===!0?Vt(ee,H,W,ke,w):br(ee,H,W),B&&ee.isNodeMaterial&&B.onUpdateProgram(ee,pn,Ye));let ts=!1,mi=!1,ki=!1,It=pn.getUniforms(),rn=Ye.uniforms;if(Me.useProgram(pn.program)&&(ts=!0,mi=!0,ki=!0),ee.id!==se&&(se=ee.id,mi=!0),ts||ge!==P){Me.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),It.setValue(V,"projectionMatrix",P.projectionMatrix),It.setValue(V,"viewMatrix",P.matrixWorldInverse);let qt=It.map.cameraPosition;qt!==void 0&&qt.setValue(V,dt.setFromMatrixPosition(P.matrixWorld)),Ut.logarithmicDepthBuffer&&It.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),ge!==P&&(ge=P,mi=!0,ki=!0)}if(Ye.needsLights&&(en.state.sunShadowMap.length>0&&It.setValue(V,"sunShadowMap",en.state.sunShadowMap,ct),en.state.directionalShadowMap.length>0&&It.setValue(V,"directionalShadowMap",en.state.directionalShadowMap,ct),en.state.spotShadowMap.length>0&&It.setValue(V,"spotShadowMap",en.state.spotShadowMap,ct),en.state.pointShadowMap.length>0&&It.setValue(V,"pointShadowMap",en.state.pointShadowMap,ct)),W.isSkinnedMesh){It.setOptional(V,W,"bindMatrix"),It.setOptional(V,W,"bindMatrixInverse");let Ot=W.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),It.setValue(V,"boneTexture",Ot.boneTexture,ct))}W.isBatchedMesh&&(It.setOptional(V,W,"batchingTexture"),It.setValue(V,"batchingTexture",W._matricesTexture,ct),It.setOptional(V,W,"batchingIdTexture"),It.setValue(V,"batchingIdTexture",W._indirectTexture,ct),It.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&It.setValue(V,"batchingColorTexture",W._colorsTexture,ct));let Bt=ne.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&z.update(W,ne,pn),(mi||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,It.setValue(V,"receiveShadow",W.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(rn.envMapIntensity.value=H.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Gw()),mi){if(It.setValue(V,"toneMappingExposure",k.toneMappingExposure),Ye.needsLights&&Qs(rn,ki),Be&&ee.fog===!0&&Pe.refreshFogUniforms(rn,Be),Pe.refreshMaterialUniforms(rn,ee,Ae,qe,D.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Ot=I,qt=0;for(let Rn of D.state.lightProbeGridArray)Rn.texture!==null&&(Ot.textures[qt]=Rn.texture,Ot.min[qt]=Rn.boundingBox.min,Ot.max[qt]=Rn.boundingBox.max,Ot.resolution[qt]=Rn.resolution,Ot.intensity[qt]=Rn.intensity,qt++);for(let Rn in Ot)Ot[Rn].length=qt;rn.probesSH.value=Ot.textures,rn.probesMin.value=Ot.min,rn.probesMax.value=Ot.max,rn.probesResolution.value=Ot.resolution,rn.probesIntensity.value=Ot.intensity}ks.upload(V,xo(Ye),rn,ct)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ks.upload(V,xo(Ye),rn,ct),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(V,"center",W.center),It.setValue(V,"modelViewMatrix",W.modelViewMatrix),It.setValue(V,"normalMatrix",W.normalMatrix),It.setValue(V,"modelMatrix",W.matrixWorld),ee.uniformsGroups!==void 0){let Ot=ee.uniformsGroups;for(let qt=0,Rn=Ot.length;qt<Rn;qt++){let nr=Ot[qt];De.update(nr,pn),De.bind(nr,pn)}}return pn}function Qs(P,H){P.ambientLightColor.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function tr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(P,H,ne){let ee=tt.get(P);ee.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),tt.get(P.texture).__webglTexture=H,tt.get(P.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ne,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let ne=tt.get(P);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,ne=0){me=P,oe=H,K=ne;let ee=null,W=!1,Be=!1;if(P){let ke=tt.get(P);if(ke.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(V.FRAMEBUFFER,ke.__webglFramebuffer),Fe.copy(P.viewport),Xe.copy(P.scissor),ut=P.scissorTest,Me.viewport(Fe),Me.scissor(Xe),Me.setScissorTest(ut),se=-1;return}else if(ke.__webglFramebuffer===void 0)ct.setupRenderTarget(P);else if(ke.__hasExternalTextures)ct.rebindTextures(P,tt.get(P.texture).__webglTexture,tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(ke.__boundDepthTexture!==ot){if(ot!==null&&tt.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(P)}}let Ve=P.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Be=!0);let nt=tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[H])?ee=nt[H][ne]:ee=nt[H],W=!0):P.samples>0&&ct.useMultisampledRTT(P)===!1?ee=tt.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?ee=nt[ne]:ee=nt,Fe.copy(P.viewport),Xe.copy(P.scissor),ut=P.scissorTest}else Fe.copy(_e).multiplyScalar(Ae).round(),Xe.copy(Ne).multiplyScalar(Ae).round(),ut=At;if(ne!==0&&(ee=$),Me.bindFramebuffer(V.FRAMEBUFFER,ee)&&Me.drawBuffers(P,ee),Me.viewport(Fe),Me.scissor(Xe),Me.setScissorTest(ut),W){let ke=tt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,ke.__webglTexture,ne)}else if(Be){let ke=H;for(let Ve=0;Ve<P.textures.length;Ve++){let nt=tt.get(P.textures[Ve]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ve,nt.__webglTexture,ne,ke)}}else if(P!==null&&ne!==0){let ke=tt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ke.__webglTexture,ne)}se=-1};function ea(P){let H=tt.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=Ut.textureFormatReadable(P.format),H.__typeReadable=Ut.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,ne,ee,W,Be,Ze,ke=0){if(!(P&&P.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let nt=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);try{let ot=P.textures[ke],Tt=ot.format,Ke=ot.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke);let Mt=ea(ot);if(Mt.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-ee&&ne>=0&&ne<=P.height-W&&V.readPixels(H,ne,ee,W,Y.convert(Tt),Y.convert(Ke),Be)}finally{Me.bindFramebuffer(V.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(P,H,ne,ee,W,Be,Ze,ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(H>=0&&H<=P.width-ee&&ne>=0&&ne<=P.height-W){let nt=Me.getBoundFramebuffer(V.READ_FRAMEBUFFER);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);let ot=P.textures[ke],Tt=ot.format,Ke=ot.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ke);let Mt=ea(ot);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.bufferData(V.PIXEL_PACK_BUFFER,Be.byteLength,V.STREAM_READ),V.readPixels(H,ne,ee,W,Y.convert(Tt),Y.convert(Ke),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(V.READ_FRAMEBUFFER,nt);let w=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await vp(V,w,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Be),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Jt),V.deleteSync(w),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,ne=0){let ee=Math.pow(2,-ne),W=Math.floor(P.image.width*ee),Be=Math.floor(P.image.height*ee),Ze=H!==null?H.x:0,ke=H!==null?H.y:0;ct.setTexture2D(P,0),Me.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Ze,ke,W,Be),Me.unbindTexture()},this.copyTextureToTexture=function(P,H,ne=null,ee=null,W=0,Be=0){let Ze,ke,Ve,nt,ot,Tt,Ke,Mt,Jt,w=P.isCompressedTexture?P.mipmaps[Be]:P.image;if(ne!==null)Ze=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,Ve=ne.isBox3?ne.max.z-ne.min.z:1,nt=ne.min.x,ot=ne.min.y,Tt=ne.isBox3?ne.min.z:0;else{let It=Math.pow(2,-W);Ze=Math.floor(P.width*It),ke=Math.floor(P.height*It),P.isDataArrayTexture?Ve=w.depth:P.isData3DTexture?Ve=Math.floor(w.depth*It):Ve=1,nt=0,ot=0,Tt=0}ee!==null?(Ke=ee.x,Mt=ee.y,Jt=ee.z):(Ke=0,Mt=0,Jt=0);let st=Y.convert(H.format),fn=Y.convert(H.type),Ye;H.isData3DTexture?(ct.setTexture3D(H,0),Ye=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ct.setTexture2DArray(H,0),Ye=V.TEXTURE_2D_ARRAY):(ct.setTexture2D(H,0),Ye=V.TEXTURE_2D),Me.activeTexture(V.TEXTURE0),Me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),Me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Me.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let en=Me.getParameter(V.UNPACK_ROW_LENGTH),Nt=Me.getParameter(V.UNPACK_IMAGE_HEIGHT),Bi=Me.getParameter(V.UNPACK_SKIP_PIXELS),pn=Me.getParameter(V.UNPACK_SKIP_ROWS),ts=Me.getParameter(V.UNPACK_SKIP_IMAGES);Me.pixelStorei(V.UNPACK_ROW_LENGTH,w.width),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,w.height),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),Me.pixelStorei(V.UNPACK_SKIP_ROWS,ot),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,Tt);let mi=P.isDataArrayTexture||P.isData3DTexture,ki=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let It=tt.get(P),rn=tt.get(H),Bt=tt.get(It.__renderTarget),Ot=tt.get(rn.__renderTarget);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let qt=0;qt<Ve;qt++)mi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tt.get(P).__webglTexture,W,Tt+qt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tt.get(H).__webglTexture,Be,Jt+qt)),V.blitFramebuffer(nt,ot,nt+Ze,ot+ke,Ke,Mt,Ke+Ze,Mt+ke,V.DEPTH_BUFFER_BIT,V.NEAREST);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||tt.has(P)){let It=tt.get(P),rn=tt.get(H);Me.bindFramebuffer(V.READ_FRAMEBUFFER,Q),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,ie);for(let Bt=0;Bt<Ve;Bt++)mi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,W,Tt+Bt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,It.__webglTexture,W),ki?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,Be,Jt+Bt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,Be),W!==0?V.blitFramebuffer(nt,ot,nt+Ze,ot+ke,Ke,Mt,Ke+Ze,Mt+ke,V.COLOR_BUFFER_BIT,V.NEAREST):ki?V.copyTexSubImage3D(Ye,Be,Ke,Mt,Jt+Bt,nt,ot,Ze,ke):V.copyTexSubImage2D(Ye,Be,Ke,Mt,nt,ot,Ze,ke);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ki?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Ye,Be,Ke,Mt,Jt,Ze,ke,Ve,st,fn,w.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Ye,Be,Ke,Mt,Jt,w.width,w.height,Ve,st,w.data):V.texSubImage3D(Ye,Be,Ke,Mt,Jt,Ze,ke,Ve,st,fn,w):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Be,Ke,Mt,Ze,ke,st,fn,w.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Be,Ke,Mt,w.width,w.height,st,w.data):V.texSubImage2D(V.TEXTURE_2D,Be,Ke,Mt,Ze,ke,st,fn,w);Me.pixelStorei(V.UNPACK_ROW_LENGTH,en),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Nt),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,Bi),Me.pixelStorei(V.UNPACK_SKIP_ROWS,pn),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,ts),Be===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Ye),Me.unbindTexture()},this.initRenderTarget=function(P){tt.get(P).__webglFramebuffer===void 0&&ct.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ct.setTextureCube(P,0):P.isData3DTexture?ct.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ct.setTexture2DArray(P,0):ct.setTexture2D(P,0),Me.unbindTexture()},this.resetState=function(){oe=0,K=0,me=null,Me.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Gc=class extends Fr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ri;e.deleteAttribute("uv");let t=new En({side:Sn}),n=new En,r=new kr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Gt(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Nr(e,n,6),c=new gn;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),l.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),l.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),l.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),l.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),l.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),l.setMatrixAt(5,c.matrix),this.add(l);let u=new Gt(e,Hs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Gt(e,Hs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new Gt(e,Hs(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new Gt(e,Hs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let v=new Gt(e,Hs(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let g=new Gt(e,Hs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Hs(i){return new Ga({color:0,emissive:16777215,emissiveIntensity:i})}var Vw=(async function(i={}){var e,t=i,n=typeof window=="object",r=typeof WorkerGlobalScope<"u",a=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!a&&!r;if(a){let{createRequire:s}=await import("module");var c=s(import.meta.url)}var u=[],d="./this.program",p=(s,o)=>{throw o},_=import.meta.url,v="";function g(s){return t.locateFile?t.locateFile(s,v):v+s}var M,A;if(a){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var x=process.versions.node,y=x.split(".").slice(0,3);if(y=y[0]*1e4+y[1]*100+y[2].split("-")[0]*1,y<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+x+")");var L=c("fs");_.startsWith("file:")&&(v=c("path").dirname(c("url").fileURLToPath(_))+"/"),A=o=>{o=X(o)?new URL(o):o;var h=L.readFileSync(o);return T(Buffer.isBuffer(h)),h},M=async(o,h=!0)=>{o=X(o)?new URL(o):o;var f=L.readFileSync(o,h?void 0:"utf8");return T(h?Buffer.isBuffer(f):typeof f=="string"),f},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),u=process.argv.slice(2),p=(o,h)=>{throw process.exitCode=o,h}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||r){try{v=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");r&&(A=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),M=async s=>{if(X(s))return new Promise((h,f)=>{var m=new XMLHttpRequest;m.open("GET",s,!0),m.responseType="arraybuffer",m.onload=()=>{if(m.status==200||m.status==0&&m.response){h(m.response);return}f(m.status)},m.onerror=f,m.send(null)});var o=await fetch(s,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}else throw new Error("environment detection error");var F=console.log.bind(console),I=console.error.bind(console);T(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var O;typeof WebAssembly!="object"&&I("no native wasm support detected");var D=!1,b;function T(s,o){s||Me("Assertion failed"+(o?": "+o:""))}var X=s=>s.startsWith("file://");function k(){var s=yh();T((s&3)==0),s==0&&(s+=4),Ne[s>>2]=34821223,Ne[s+4>>2]=2310721022,Ne[0]=1668509029}function J(){if(!D){var s=yh();s==0&&(s+=4);var o=Ne[s>>2],h=Ne[s+4>>2];(o!=34821223||h!=2310721022)&&Me(`Stack overflow! Stack cookie has been overwritten at ${ve(s)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ve(h)} ${ve(o)}`),Ne[0]!=1668509029&&Me("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class $ extends B{}class Q extends B{constructor(o){super(o),this.excPtr=o;let h=zd(o);this.name=h[0],this.message=h[1]}}var ie=!0;(()=>{var s=new Int16Array(1),o=new Int8Array(s.buffer);if(s[0]=25459,o[0]!==115||o[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function oe(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,set(){Me(`Attempt to set \`Module.${s}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function K(s){return()=>T(!1,`call to '${s}' via reference taken before Wasm module initialization`)}function me(s){Object.getOwnPropertyDescriptor(t,s)&&Me(`\`Module.${s}\` was supplied but \`${s}\` not included in INCOMING_MODULE_JS_API`)}function se(s){return s==="FS_createPath"||s==="FS_createDataFile"||s==="FS_createPreloadedFile"||s==="FS_unlink"||s==="addRunDependency"||s==="FS_createLazyFile"||s==="FS_createDevice"||s==="removeRunDependency"}function ge(s,o){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,s)&&Object.defineProperty(globalThis,s,{configurable:!0,get(){o()}})}function Fe(s,o){ge(s,()=>{De(`\`${s}\` is not longer defined by emscripten. ${o}`)})}Fe("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Fe("asm","Please use wasmExports instead");function Xe(s){ge(s,()=>{var o=`\`${s}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,h=s;h.startsWith("_")||(h="$"+s),o+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${h}')`,se(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),De(o)}),ut(s)}function ut(s){Object.getOwnPropertyDescriptor(t,s)||Object.defineProperty(t,s,{configurable:!0,get(){var o=`'${s}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;se(s)&&(o+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Me(o)}})}var le,ze,$e,qe,Ae,je,Ft,_e,Ne,At,pe,Te,Re,We=!1;function Ue(){var s=$e.buffer;qe=new Int8Array(s),je=new Int16Array(s),Ae=new Uint8Array(s),Ft=new Uint16Array(s),_e=new Int32Array(s),Ne=new Uint32Array(s),At=new Float32Array(s),pe=new Float64Array(s),Te=new BigInt64Array(s),Re=new BigUint64Array(s)}T(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function dt(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)z(t.preRun.shift());oe("preRun"),ce(Je)}function et(){T(!We),We=!0,J(),!t.noFSInit&&!w.initialized&&w.init(),ne.init(),Ar.__wasm_call_ctors(),w.ignorePermissions=!1}function St(){if(J(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Le(t.postRun.shift());oe("postRun"),ce(he)}var gt=0,Et=null,V={},Xt=null;function _t(s){gt++,t.monitorRunDependencies?.(gt),s?(T(!V[s]),V[s]=1,Xt===null&&typeof setInterval<"u"&&(Xt=setInterval(()=>{if(D){clearInterval(Xt),Xt=null;return}var o=!1;for(var h in V)o||(o=!0,I("still waiting on run dependencies:")),I(`dependency: ${h}`);o&&I("(end of list)")},1e4))):I("warning: run dependency added without ID")}function Ut(s){if(gt--,t.monitorRunDependencies?.(gt),s?(T(V[s]),delete V[s]):I("warning: run dependency removed without ID"),gt==0&&(Xt!==null&&(clearInterval(Xt),Xt=null),Et)){var o=Et;Et=null,o()}}function Me(s){t.onAbort?.(s),s="Aborted("+s+")",I(s),D=!0;var o=new WebAssembly.RuntimeError(s);throw ze?.(o),o}function Rt(s,o){return(...h)=>{T(We,`native function \`${s}\` called before runtime initialization`);var f=Ar[s];return T(f,`exported native function \`${s}\` not found`),T(h.length<=o,`native function \`${s}\` called with ${h.length} args but expects ${o}`),f(...h)}}var tt;function ct(){return t.locateFile?g("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function N(s){if(s==tt&&O)return new Uint8Array(O);if(A)return A(s);throw"both async and sync fetching of the wasm failed"}async function C(s){if(!O)try{var o=await M(s);return new Uint8Array(o)}catch{}return N(s)}async function te(s,o){try{var h=await C(s),f=await WebAssembly.instantiate(h,o);return f}catch(m){I(`failed to asynchronously prepare wasm: ${m}`),X(tt)&&I(`warning: Loading from a file URI (${tt}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Me(m)}}async function Se(s,o,h){if(!s&&typeof WebAssembly.instantiateStreaming=="function"&&!X(o)&&!a)try{var f=fetch(o,{credentials:"same-origin"}),m=await WebAssembly.instantiateStreaming(f,h);return m}catch(S){I(`wasm streaming compile failed: ${S}`),I("falling back to ArrayBuffer instantiation")}return te(o,h)}function fe(){return{env:jd,wasi_snapshot_preview1:jd}}async function Pe(){function s(E,R){return Ar=E.exports,$e=Ar.memory,T($e,"memory not found in wasm exports"),Ue(),Co=Ar.__indirect_function_table,T(Co,"table not found in wasm exports"),W0(Ar),Ut("wasm-instantiate"),Ar}_t("wasm-instantiate");var o=t;function h(E){return T(t===o,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),o=null,s(E.instance)}var f=fe();if(t.instantiateWasm)return new Promise((E,R)=>{try{t.instantiateWasm(f,(U,q)=>{E(s(U,q))})}catch(U){I(`Module.instantiateWasm callback failed with error: ${U}`),R(U)}});tt??=ct();var m=await Se(O,tt,f),S=h(m);return S}class Oe{name="ExitStatus";constructor(o){this.message=`Program terminated with exit(${o})`,this.status=o}}var ce=s=>{for(;s.length>0;)s.shift()(t)},he=[],Le=s=>he.push(s),Je=[],z=s=>Je.push(s),ae=!0,ve=s=>(T(typeof s=="number"),s>>>=0,"0x"+s.toString(16).padStart(8,"0")),Y=s=>$d(s),Z=()=>Yd(),De=s=>{De.shown||={},De.shown[s]||(De.shown[s]=1,a&&(s="warning: "+s),I(s))},rt=typeof TextDecoder<"u"?new TextDecoder:void 0,ye=(s,o=0,h=NaN)=>{for(var f=o+h,m=o;s[m]&&!(m>=f);)++m;if(m-o>16&&s.buffer&&rt)return rt.decode(s.subarray(o,m));for(var S="";o<m;){var E=s[o++];if(!(E&128)){S+=String.fromCharCode(E);continue}var R=s[o++]&63;if((E&224)==192){S+=String.fromCharCode((E&31)<<6|R);continue}var U=s[o++]&63;if((E&240)==224?E=(E&15)<<12|R<<6|U:((E&248)!=240&&De("Invalid UTF-8 leading byte "+ve(E)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),E=(E&7)<<18|R<<12|U<<6|s[o++]&63),E<65536)S+=String.fromCharCode(E);else{var q=E-65536;S+=String.fromCharCode(55296|q>>10,56320|q&1023)}}return S},at=(s,o)=>(T(typeof s=="number",`UTF8ToString expects a number (got ${typeof s})`),s?ye(Ae,s,o):""),Qe=(s,o,h,f)=>Me(`Assertion failed: ${at(s)}, at: `+[o?at(o):"unknown filename",h,f?at(f):"unknown function"]),Ie=[],mt=0,Qt=s=>{var o=new jr(s);return o.get_caught()||(o.set_caught(!0),mt--),o.set_rethrown(!1),Ie.push(o),No(s),Kd(s)},On=()=>{if(!Ie.length)return 0;var s=Ie[Ie.length-1];return No(s.excPtr),s.excPtr},$n=0,Js=()=>{be(0,0),T(Ie.length>0);var s=Ie.pop();xh(s.excPtr),$n=0};class jr{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){Ne[this.ptr+4>>2]=o}get_type(){return Ne[this.ptr+4>>2]}set_destructor(o){Ne[this.ptr+8>>2]=o}get_destructor(){return Ne[this.ptr+8>>2]}set_caught(o){o=o?1:0,qe[this.ptr+12]=o}get_caught(){return qe[this.ptr+12]!=0}set_rethrown(o){o=o?1:0,qe[this.ptr+13]=o}get_rethrown(){return qe[this.ptr+13]!=0}init(o,h){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(h)}set_adjusted_ptr(o){Ne[this.ptr+16>>2]=o}get_adjusted_ptr(){return Ne[this.ptr+16>>2]}}var Mr=s=>Wd(s),Qr=s=>{var o=$n?.excPtr;if(!o)return Mr(0),0;var h=new jr(o);h.set_adjusted_ptr(o);var f=h.get_type();if(!f)return Mr(0),o;for(var m of s){if(m===0||m===f)break;var S=h.ptr+16;if(Zd(m,f,S))return Mr(m),o}return Mr(f),o},Oi=()=>Qr([]),Zs=s=>Qr([s]),_o=(s,o)=>Qr([s,o]),Ks=()=>{var s=Ie.pop();s||Me("no exception to throw");var o=s.excPtr;throw s.get_rethrown()||(Ie.push(s),s.set_rethrown(!0),s.set_caught(!1),mt++),$n=new Q(o),$n},es=s=>{if(s){var o=new jr(s);Ie.push(o),o.set_rethrown(!0),Ks()}},vo=(s,o,h)=>{var f=new jr(s);throw f.init(o,h),$n=new Q(s),mt++,$n},yo=()=>mt,br=s=>{throw $n||($n=new Q(s)),$n},Vt={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(s).slice(1)},normalizeArray:(s,o)=>{for(var h=0,f=s.length-1;f>=0;f--){var m=s[f];m==="."?s.splice(f,1):m===".."?(s.splice(f,1),h++):h&&(s.splice(f,1),h--)}if(o)for(;h;h--)s.unshift("..");return s},normalize:s=>{var o=Vt.isAbs(s),h=s.slice(-1)==="/";return s=Vt.normalizeArray(s.split("/").filter(f=>!!f),!o).join("/"),!s&&!o&&(s="."),s&&h&&(s+="/"),(o?"/":"")+s},dirname:s=>{var o=Vt.splitPath(s),h=o[0],f=o[1];return!h&&!f?".":(f&&(f=f.slice(0,-1)),h+f)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>Vt.normalize(s.join("/")),join2:(s,o)=>Vt.normalize(s+"/"+o)},xo=()=>{if(a){var s=c("crypto");return o=>s.randomFillSync(o)}return o=>crypto.getRandomValues(o)},js=s=>{(js=xo())(s)},er={resolve:(...s)=>{for(var o="",h=!1,f=s.length-1;f>=-1&&!h;f--){var m=f>=0?s[f]:w.cwd();if(typeof m!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!m)return"";o=m+"/"+o,h=Vt.isAbs(m)}return o=Vt.normalizeArray(o.split("/").filter(S=>!!S),!h).join("/"),(h?"/":"")+o||"."},relative:(s,o)=>{s=er.resolve(s).slice(1),o=er.resolve(o).slice(1);function h(q){for(var j=0;j<q.length&&q[j]==="";j++);for(var re=q.length-1;re>=0&&q[re]==="";re--);return j>re?[]:q.slice(j,re-j+1)}for(var f=h(s.split("/")),m=h(o.split("/")),S=Math.min(f.length,m.length),E=S,R=0;R<S;R++)if(f[R]!==m[R]){E=R;break}for(var U=[],R=E;R<f.length;R++)U.push("..");return U=U.concat(m.slice(E)),U.join("/")}},Qs=[],tr=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.charCodeAt(h);f<=127?o++:f<=2047?o+=2:f>=55296&&f<=57343?(o+=4,++h):o+=3}return o},ea=(s,o,h,f)=>{if(T(typeof s=="string",`stringToUTF8Array expects a string (got ${typeof s})`),!(f>0))return 0;for(var m=h,S=h+f-1,E=0;E<s.length;++E){var R=s.codePointAt(E);if(R<=127){if(h>=S)break;o[h++]=R}else if(R<=2047){if(h+1>=S)break;o[h++]=192|R>>6,o[h++]=128|R&63}else if(R<=65535){if(h+2>=S)break;o[h++]=224|R>>12,o[h++]=128|R>>6&63,o[h++]=128|R&63}else{if(h+3>=S)break;R>1114111&&De("Invalid Unicode code point "+ve(R)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),o[h++]=240|R>>18,o[h++]=128|R>>12&63,o[h++]=128|R>>6&63,o[h++]=128|R&63,E++}}return o[h]=0,h-m},P=(s,o,h)=>{var f=h>0?h:tr(s)+1,m=new Array(f),S=ea(s,m,0,m.length);return o&&(m.length=S),m},H=()=>{if(!Qs.length){var s=null;if(a){var o=256,h=Buffer.alloc(o),f=0,m=process.stdin.fd;try{f=L.readSync(m,h,0,o)}catch(S){if(S.toString().includes("EOF"))f=0;else throw S}f>0&&(s=h.slice(0,f).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;Qs=P(s,!0)}return Qs.shift()},ne={ttys:[],init(){},shutdown(){},register(s,o){ne.ttys[s]={input:[],output:[],ops:o},w.registerDevice(s,ne.stream_ops)},stream_ops:{open(s){var o=ne.ttys[s.node.rdev];if(!o)throw new w.ErrnoError(43);s.tty=o,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,o,h,f,m){if(!s.tty||!s.tty.ops.get_char)throw new w.ErrnoError(60);for(var S=0,E=0;E<f;E++){var R;try{R=s.tty.ops.get_char(s.tty)}catch{throw new w.ErrnoError(29)}if(R===void 0&&S===0)throw new w.ErrnoError(6);if(R==null)break;S++,o[h+E]=R}return S&&(s.node.atime=Date.now()),S},write(s,o,h,f,m){if(!s.tty||!s.tty.ops.put_char)throw new w.ErrnoError(60);try{for(var S=0;S<f;S++)s.tty.ops.put_char(s.tty,o[h+S])}catch{throw new w.ErrnoError(29)}return f&&(s.node.mtime=s.node.ctime=Date.now()),S}},default_tty_ops:{get_char(s){return H()},put_char(s,o){o===null||o===10?(F(ye(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(F(ye(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,o,h){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,o){o===null||o===10?(I(ye(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(I(ye(s.output)),s.output=[])}}},ee=s=>{Me("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},W={ops_table:null,mount(s){return W.createNode(null,"/",16895,0)},createNode(s,o,h,f){if(w.isBlkdev(h)||w.isFIFO(h))throw new w.ErrnoError(63);W.ops_table||={dir:{node:{getattr:W.node_ops.getattr,setattr:W.node_ops.setattr,lookup:W.node_ops.lookup,mknod:W.node_ops.mknod,rename:W.node_ops.rename,unlink:W.node_ops.unlink,rmdir:W.node_ops.rmdir,readdir:W.node_ops.readdir,symlink:W.node_ops.symlink},stream:{llseek:W.stream_ops.llseek}},file:{node:{getattr:W.node_ops.getattr,setattr:W.node_ops.setattr},stream:{llseek:W.stream_ops.llseek,read:W.stream_ops.read,write:W.stream_ops.write,mmap:W.stream_ops.mmap,msync:W.stream_ops.msync}},link:{node:{getattr:W.node_ops.getattr,setattr:W.node_ops.setattr,readlink:W.node_ops.readlink},stream:{}},chrdev:{node:{getattr:W.node_ops.getattr,setattr:W.node_ops.setattr},stream:w.chrdev_stream_ops}};var m=w.createNode(s,o,h,f);return w.isDir(m.mode)?(m.node_ops=W.ops_table.dir.node,m.stream_ops=W.ops_table.dir.stream,m.contents={}):w.isFile(m.mode)?(m.node_ops=W.ops_table.file.node,m.stream_ops=W.ops_table.file.stream,m.usedBytes=0,m.contents=null):w.isLink(m.mode)?(m.node_ops=W.ops_table.link.node,m.stream_ops=W.ops_table.link.stream):w.isChrdev(m.mode)&&(m.node_ops=W.ops_table.chrdev.node,m.stream_ops=W.ops_table.chrdev.stream),m.atime=m.mtime=m.ctime=Date.now(),s&&(s.contents[o]=m,s.atime=s.mtime=s.ctime=m.atime),m},getFileDataAsTypedArray(s){return s.contents?s.contents.subarray?s.contents.subarray(0,s.usedBytes):new Uint8Array(s.contents):new Uint8Array(0)},expandFileStorage(s,o){var h=s.contents?s.contents.length:0;if(!(h>=o)){var f=1024*1024;o=Math.max(o,h*(h<f?2:1.125)>>>0),h!=0&&(o=Math.max(o,256));var m=s.contents;s.contents=new Uint8Array(o),s.usedBytes>0&&s.contents.set(m.subarray(0,s.usedBytes),0)}},resizeFileStorage(s,o){if(s.usedBytes!=o)if(o==0)s.contents=null,s.usedBytes=0;else{var h=s.contents;s.contents=new Uint8Array(o),h&&s.contents.set(h.subarray(0,Math.min(o,s.usedBytes))),s.usedBytes=o}},node_ops:{getattr(s){var o={};return o.dev=w.isChrdev(s.mode)?s.id:1,o.ino=s.id,o.mode=s.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=s.rdev,w.isDir(s.mode)?o.size=4096:w.isFile(s.mode)?o.size=s.usedBytes:w.isLink(s.mode)?o.size=s.link.length:o.size=0,o.atime=new Date(s.atime),o.mtime=new Date(s.mtime),o.ctime=new Date(s.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(s,o){for(let h of["mode","atime","mtime","ctime"])o[h]!=null&&(s[h]=o[h]);o.size!==void 0&&W.resizeFileStorage(s,o.size)},lookup(s,o){throw new w.ErrnoError(44)},mknod(s,o,h,f){return W.createNode(s,o,h,f)},rename(s,o,h){var f;try{f=w.lookupNode(o,h)}catch{}if(f){if(w.isDir(s.mode))for(var m in f.contents)throw new w.ErrnoError(55);w.hashRemoveNode(f)}delete s.parent.contents[s.name],o.contents[h]=s,s.name=h,o.ctime=o.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,o){delete s.contents[o],s.ctime=s.mtime=Date.now()},rmdir(s,o){var h=w.lookupNode(s,o);for(var f in h.contents)throw new w.ErrnoError(55);delete s.contents[o],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,o,h){var f=W.createNode(s,o,41471,0);return f.link=h,f},readlink(s){if(!w.isLink(s.mode))throw new w.ErrnoError(28);return s.link}},stream_ops:{read(s,o,h,f,m){var S=s.node.contents;if(m>=s.node.usedBytes)return 0;var E=Math.min(s.node.usedBytes-m,f);if(T(E>=0),E>8&&S.subarray)o.set(S.subarray(m,m+E),h);else for(var R=0;R<E;R++)o[h+R]=S[m+R];return E},write(s,o,h,f,m,S){if(T(!(o instanceof ArrayBuffer)),o.buffer===qe.buffer&&(S=!1),!f)return 0;var E=s.node;if(E.mtime=E.ctime=Date.now(),o.subarray&&(!E.contents||E.contents.subarray)){if(S)return T(m===0,"canOwn must imply no weird position inside the file"),E.contents=o.subarray(h,h+f),E.usedBytes=f,f;if(E.usedBytes===0&&m===0)return E.contents=o.slice(h,h+f),E.usedBytes=f,f;if(m+f<=E.usedBytes)return E.contents.set(o.subarray(h,h+f),m),f}if(W.expandFileStorage(E,m+f),E.contents.subarray&&o.subarray)E.contents.set(o.subarray(h,h+f),m);else for(var R=0;R<f;R++)E.contents[m+R]=o[h+R];return E.usedBytes=Math.max(E.usedBytes,m+f),f},llseek(s,o,h){var f=o;if(h===1?f+=s.position:h===2&&w.isFile(s.node.mode)&&(f+=s.node.usedBytes),f<0)throw new w.ErrnoError(28);return f},mmap(s,o,h,f,m){if(!w.isFile(s.node.mode))throw new w.ErrnoError(43);var S,E,R=s.node.contents;if(!(m&2)&&R&&R.buffer===qe.buffer)E=!1,S=R.byteOffset;else{if(E=!0,S=ee(o),!S)throw new w.ErrnoError(48);R&&((h>0||h+o<R.length)&&(R.subarray?R=R.subarray(h,h+o):R=Array.prototype.slice.call(R,h,h+o)),qe.set(R,S))}return{ptr:S,allocated:E}},msync(s,o,h,f,m){return W.stream_ops.write(s,o,0,f,h,!1),0}}},Be=async s=>{var o=await M(s);return T(o,`Loading data file "${s}" failed (no arrayBuffer).`),new Uint8Array(o)},Ze=(...s)=>w.createDataFile(...s),ke=s=>{for(var o=s;;){if(!V[s])return s;s=o+Math.random()}},Ve=[],nt=(s,o,h,f)=>{typeof Browser<"u"&&Browser.init();var m=!1;return Ve.forEach(S=>{m||S.canHandle(o)&&(S.handle(s,o,h,f),m=!0)}),m},ot=(s,o,h,f,m,S,E,R,U,q)=>{var j=o?er.resolve(Vt.join2(s,o)):s,re=ke(`cp ${j}`);function ue(de){function xe(it){q?.(),R||Ze(s,o,it,f,m,U),S?.(),Ut(re)}nt(de,j,xe,()=>{E?.(),Ut(re)})||xe(de)}_t(re),typeof h=="string"?Be(h).then(ue,E):ue(h)},Tt=s=>{var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=o[s];if(typeof h>"u")throw new Error(`Unknown file open mode: ${s}`);return h},Ke=(s,o)=>{var h=0;return s&&(h|=365),o&&(h|=146),h},Mt=s=>at(Hd(s)),Jt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},w={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(s){super(We?Mt(s):""),this.errno=s;for(var o in Jt)if(Jt[o]===s){this.code=o;break}}},FSStream:class{shared={};get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(s,o,h,f){s||(s=this),this.parent=s,this.mount=s.mount,this.id=w.nextInode++,this.name=o,this.mode=h,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return w.isDir(this.mode)}get isDevice(){return w.isChrdev(this.mode)}},lookupPath(s,o={}){if(!s)throw new w.ErrnoError(44);o.follow_mount??=!0,Vt.isAbs(s)||(s=w.cwd()+"/"+s);e:for(var h=0;h<40;h++){for(var f=s.split("/").filter(q=>!!q),m=w.root,S="/",E=0;E<f.length;E++){var R=E===f.length-1;if(R&&o.parent)break;if(f[E]!=="."){if(f[E]===".."){if(S=Vt.dirname(S),w.isRoot(m)){s=S+"/"+f.slice(E+1).join("/");continue e}else m=m.parent;continue}S=Vt.join2(S,f[E]);try{m=w.lookupNode(m,f[E])}catch(q){if(q?.errno===44&&R&&o.noent_okay)return{path:S};throw q}if(w.isMountpoint(m)&&(!R||o.follow_mount)&&(m=m.mounted.root),w.isLink(m.mode)&&(!R||o.follow)){if(!m.node_ops.readlink)throw new w.ErrnoError(52);var U=m.node_ops.readlink(m);Vt.isAbs(U)||(U=Vt.dirname(S)+"/"+U),s=U+"/"+f.slice(E+1).join("/");continue e}}}return{path:S,node:m}}throw new w.ErrnoError(32)},getPath(s){for(var o;;){if(w.isRoot(s)){var h=s.mount.mountpoint;return o?h[h.length-1]!=="/"?`${h}/${o}`:h+o:h}o=o?`${s.name}/${o}`:s.name,s=s.parent}},hashName(s,o){for(var h=0,f=0;f<o.length;f++)h=(h<<5)-h+o.charCodeAt(f)|0;return(s+h>>>0)%w.nameTable.length},hashAddNode(s){var o=w.hashName(s.parent.id,s.name);s.name_next=w.nameTable[o],w.nameTable[o]=s},hashRemoveNode(s){var o=w.hashName(s.parent.id,s.name);if(w.nameTable[o]===s)w.nameTable[o]=s.name_next;else for(var h=w.nameTable[o];h;){if(h.name_next===s){h.name_next=s.name_next;break}h=h.name_next}},lookupNode(s,o){var h=w.mayLookup(s);if(h)throw new w.ErrnoError(h);for(var f=w.hashName(s.id,o),m=w.nameTable[f];m;m=m.name_next){var S=m.name;if(m.parent.id===s.id&&S===o)return m}return w.lookup(s,o)},createNode(s,o,h,f){T(typeof s=="object");var m=new w.FSNode(s,o,h,f);return w.hashAddNode(m),m},destroyNode(s){w.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o},nodePermissions(s,o){return w.ignorePermissions?0:o.includes("r")&&!(s.mode&292)||o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!w.isDir(s.mode))return 54;var o=w.nodePermissions(s,"x");return o||(s.node_ops.lookup?0:2)},mayCreate(s,o){if(!w.isDir(s.mode))return 54;try{var h=w.lookupNode(s,o);return 20}catch{}return w.nodePermissions(s,"wx")},mayDelete(s,o,h){var f;try{f=w.lookupNode(s,o)}catch(S){return S.errno}var m=w.nodePermissions(s,"wx");if(m)return m;if(h){if(!w.isDir(f.mode))return 54;if(w.isRoot(f)||w.getPath(f)===w.cwd())return 10}else if(w.isDir(f.mode))return 31;return 0},mayOpen(s,o){return s?w.isLink(s.mode)?32:w.isDir(s.mode)&&(w.flagsToPermissionString(o)!=="r"||o&576)?31:w.nodePermissions(s,w.flagsToPermissionString(o)):44},checkOpExists(s,o){if(!s)throw new w.ErrnoError(o);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=w.MAX_OPEN_FDS;s++)if(!w.streams[s])return s;throw new w.ErrnoError(33)},getStreamChecked(s){var o=w.getStream(s);if(!o)throw new w.ErrnoError(8);return o},getStream:s=>w.streams[s],createStream(s,o=-1){return T(o>=-1),s=Object.assign(new w.FSStream,s),o==-1&&(o=w.nextfd()),s.fd=o,w.streams[o]=s,s},closeStream(s){w.streams[s]=null},dupStream(s,o=-1){var h=w.createStream(s,o);return h.stream_ops?.dup?.(h),h},doSetAttr(s,o,h){var f=s?.stream_ops.setattr,m=f?s:o;f??=o.node_ops.setattr,w.checkOpExists(f,63),f(m,h)},chrdev_stream_ops:{open(s){var o=w.getDevice(s.node.rdev);s.stream_ops=o.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new w.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,o)=>s<<8|o,registerDevice(s,o){w.devices[s]={stream_ops:o}},getDevice:s=>w.devices[s],getMounts(s){for(var o=[],h=[s];h.length;){var f=h.pop();o.push(f),h.push(...f.mounts)}return o},syncfs(s,o){typeof s=="function"&&(o=s,s=!1),w.syncFSRequests++,w.syncFSRequests>1&&I(`warning: ${w.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=w.getMounts(w.root.mount),f=0;function m(E){return T(w.syncFSRequests>0),w.syncFSRequests--,o(E)}function S(E){if(E)return S.errored?void 0:(S.errored=!0,m(E));++f>=h.length&&m(null)}h.forEach(E=>{if(!E.type.syncfs)return S(null);E.type.syncfs(E,s,S)})},mount(s,o,h){if(typeof s=="string")throw s;var f=h==="/",m=!h,S;if(f&&w.root)throw new w.ErrnoError(10);if(!f&&!m){var E=w.lookupPath(h,{follow_mount:!1});if(h=E.path,S=E.node,w.isMountpoint(S))throw new w.ErrnoError(10);if(!w.isDir(S.mode))throw new w.ErrnoError(54)}var R={type:s,opts:o,mountpoint:h,mounts:[]},U=s.mount(R);return U.mount=R,R.root=U,f?w.root=U:S&&(S.mounted=R,S.mount&&S.mount.mounts.push(R)),U},unmount(s){var o=w.lookupPath(s,{follow_mount:!1});if(!w.isMountpoint(o.node))throw new w.ErrnoError(28);var h=o.node,f=h.mounted,m=w.getMounts(f);Object.keys(w.nameTable).forEach(E=>{for(var R=w.nameTable[E];R;){var U=R.name_next;m.includes(R.mount)&&w.destroyNode(R),R=U}}),h.mounted=null;var S=h.mount.mounts.indexOf(f);T(S!==-1),h.mount.mounts.splice(S,1)},lookup(s,o){return s.node_ops.lookup(s,o)},mknod(s,o,h){var f=w.lookupPath(s,{parent:!0}),m=f.node,S=Vt.basename(s);if(!S)throw new w.ErrnoError(28);if(S==="."||S==="..")throw new w.ErrnoError(20);var E=w.mayCreate(m,S);if(E)throw new w.ErrnoError(E);if(!m.node_ops.mknod)throw new w.ErrnoError(63);return m.node_ops.mknod(m,S,o,h)},statfs(s){return w.statfsNode(w.lookupPath(s,{follow:!0}).node)},statfsStream(s){return w.statfsNode(s.node)},statfsNode(s){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:w.nextInode,ffree:w.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(o,s.node_ops.statfs(s.mount.opts.root)),o},create(s,o=438){return o&=4095,o|=32768,w.mknod(s,o,0)},mkdir(s,o=511){return o&=1023,o|=16384,w.mknod(s,o,0)},mkdirTree(s,o){var h=s.split("/"),f="";for(var m of h)if(m){(f||Vt.isAbs(s))&&(f+="/"),f+=m;try{w.mkdir(f,o)}catch(S){if(S.errno!=20)throw S}}},mkdev(s,o,h){return typeof h>"u"&&(h=o,o=438),o|=8192,w.mknod(s,o,h)},symlink(s,o){if(!er.resolve(s))throw new w.ErrnoError(44);var h=w.lookupPath(o,{parent:!0}),f=h.node;if(!f)throw new w.ErrnoError(44);var m=Vt.basename(o),S=w.mayCreate(f,m);if(S)throw new w.ErrnoError(S);if(!f.node_ops.symlink)throw new w.ErrnoError(63);return f.node_ops.symlink(f,m,s)},rename(s,o){var h=Vt.dirname(s),f=Vt.dirname(o),m=Vt.basename(s),S=Vt.basename(o),E,R,U;if(E=w.lookupPath(s,{parent:!0}),R=E.node,E=w.lookupPath(o,{parent:!0}),U=E.node,!R||!U)throw new w.ErrnoError(44);if(R.mount!==U.mount)throw new w.ErrnoError(75);var q=w.lookupNode(R,m),j=er.relative(s,f);if(j.charAt(0)!==".")throw new w.ErrnoError(28);if(j=er.relative(o,h),j.charAt(0)!==".")throw new w.ErrnoError(55);var re;try{re=w.lookupNode(U,S)}catch{}if(q!==re){var ue=w.isDir(q.mode),de=w.mayDelete(R,m,ue);if(de)throw new w.ErrnoError(de);if(de=re?w.mayDelete(U,S,ue):w.mayCreate(U,S),de)throw new w.ErrnoError(de);if(!R.node_ops.rename)throw new w.ErrnoError(63);if(w.isMountpoint(q)||re&&w.isMountpoint(re))throw new w.ErrnoError(10);if(U!==R&&(de=w.nodePermissions(R,"w"),de))throw new w.ErrnoError(de);w.hashRemoveNode(q);try{R.node_ops.rename(q,U,S),q.parent=U}catch(xe){throw xe}finally{w.hashAddNode(q)}}},rmdir(s){var o=w.lookupPath(s,{parent:!0}),h=o.node,f=Vt.basename(s),m=w.lookupNode(h,f),S=w.mayDelete(h,f,!0);if(S)throw new w.ErrnoError(S);if(!h.node_ops.rmdir)throw new w.ErrnoError(63);if(w.isMountpoint(m))throw new w.ErrnoError(10);h.node_ops.rmdir(h,f),w.destroyNode(m)},readdir(s){var o=w.lookupPath(s,{follow:!0}),h=o.node,f=w.checkOpExists(h.node_ops.readdir,54);return f(h)},unlink(s){var o=w.lookupPath(s,{parent:!0}),h=o.node;if(!h)throw new w.ErrnoError(44);var f=Vt.basename(s),m=w.lookupNode(h,f),S=w.mayDelete(h,f,!1);if(S)throw new w.ErrnoError(S);if(!h.node_ops.unlink)throw new w.ErrnoError(63);if(w.isMountpoint(m))throw new w.ErrnoError(10);h.node_ops.unlink(h,f),w.destroyNode(m)},readlink(s){var o=w.lookupPath(s),h=o.node;if(!h)throw new w.ErrnoError(44);if(!h.node_ops.readlink)throw new w.ErrnoError(28);return h.node_ops.readlink(h)},stat(s,o){var h=w.lookupPath(s,{follow:!o}),f=h.node,m=w.checkOpExists(f.node_ops.getattr,63);return m(f)},fstat(s){var o=w.getStreamChecked(s),h=o.node,f=o.stream_ops.getattr,m=f?o:h;return f??=h.node_ops.getattr,w.checkOpExists(f,63),f(m)},lstat(s){return w.stat(s,!0)},doChmod(s,o,h,f){w.doSetAttr(s,o,{mode:h&4095|o.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(s,o,h){var f;if(typeof s=="string"){var m=w.lookupPath(s,{follow:!h});f=m.node}else f=s;w.doChmod(null,f,o,h)},lchmod(s,o){w.chmod(s,o,!0)},fchmod(s,o){var h=w.getStreamChecked(s);w.doChmod(h,h.node,o,!1)},doChown(s,o,h){w.doSetAttr(s,o,{timestamp:Date.now(),dontFollow:h})},chown(s,o,h,f){var m;if(typeof s=="string"){var S=w.lookupPath(s,{follow:!f});m=S.node}else m=s;w.doChown(null,m,f)},lchown(s,o,h){w.chown(s,o,h,!0)},fchown(s,o,h){var f=w.getStreamChecked(s);w.doChown(f,f.node,!1)},doTruncate(s,o,h){if(w.isDir(o.mode))throw new w.ErrnoError(31);if(!w.isFile(o.mode))throw new w.ErrnoError(28);var f=w.nodePermissions(o,"w");if(f)throw new w.ErrnoError(f);w.doSetAttr(s,o,{size:h,timestamp:Date.now()})},truncate(s,o){if(o<0)throw new w.ErrnoError(28);var h;if(typeof s=="string"){var f=w.lookupPath(s,{follow:!0});h=f.node}else h=s;w.doTruncate(null,h,o)},ftruncate(s,o){var h=w.getStreamChecked(s);if(o<0||(h.flags&2097155)===0)throw new w.ErrnoError(28);w.doTruncate(h,h.node,o)},utime(s,o,h){var f=w.lookupPath(s,{follow:!0}),m=f.node,S=w.checkOpExists(m.node_ops.setattr,63);S(m,{atime:o,mtime:h})},open(s,o,h=438){if(s==="")throw new w.ErrnoError(44);o=typeof o=="string"?Tt(o):o,o&64?h=h&4095|32768:h=0;var f,m;if(typeof s=="object")f=s;else{m=s.endsWith("/");var S=w.lookupPath(s,{follow:!(o&131072),noent_okay:!0});f=S.node,s=S.path}var E=!1;if(o&64)if(f){if(o&128)throw new w.ErrnoError(20)}else{if(m)throw new w.ErrnoError(31);f=w.mknod(s,h|511,0),E=!0}if(!f)throw new w.ErrnoError(44);if(w.isChrdev(f.mode)&&(o&=-513),o&65536&&!w.isDir(f.mode))throw new w.ErrnoError(54);if(!E){var R=w.mayOpen(f,o);if(R)throw new w.ErrnoError(R)}o&512&&!E&&w.truncate(f,0),o&=-131713;var U=w.createStream({node:f,path:w.getPath(f),flags:o,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return U.stream_ops.open&&U.stream_ops.open(U),E&&w.chmod(f,h&511),t.logReadFiles&&!(o&1)&&(s in w.readFiles||(w.readFiles[s]=1)),U},close(s){if(w.isClosed(s))throw new w.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(o){throw o}finally{w.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,o,h){if(w.isClosed(s))throw new w.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new w.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new w.ErrnoError(28);return s.position=s.stream_ops.llseek(s,o,h),s.ungotten=[],s.position},read(s,o,h,f,m){if(T(h>=0),f<0||m<0)throw new w.ErrnoError(28);if(w.isClosed(s))throw new w.ErrnoError(8);if((s.flags&2097155)===1)throw new w.ErrnoError(8);if(w.isDir(s.node.mode))throw new w.ErrnoError(31);if(!s.stream_ops.read)throw new w.ErrnoError(28);var S=typeof m<"u";if(!S)m=s.position;else if(!s.seekable)throw new w.ErrnoError(70);var E=s.stream_ops.read(s,o,h,f,m);return S||(s.position+=E),E},write(s,o,h,f,m,S){if(T(h>=0),f<0||m<0)throw new w.ErrnoError(28);if(w.isClosed(s))throw new w.ErrnoError(8);if((s.flags&2097155)===0)throw new w.ErrnoError(8);if(w.isDir(s.node.mode))throw new w.ErrnoError(31);if(!s.stream_ops.write)throw new w.ErrnoError(28);s.seekable&&s.flags&1024&&w.llseek(s,0,2);var E=typeof m<"u";if(!E)m=s.position;else if(!s.seekable)throw new w.ErrnoError(70);var R=s.stream_ops.write(s,o,h,f,m,S);return E||(s.position+=R),R},mmap(s,o,h,f,m){if((f&2)!==0&&(m&2)===0&&(s.flags&2097155)!==2)throw new w.ErrnoError(2);if((s.flags&2097155)===1)throw new w.ErrnoError(2);if(!s.stream_ops.mmap)throw new w.ErrnoError(43);if(!o)throw new w.ErrnoError(28);return s.stream_ops.mmap(s,o,h,f,m)},msync(s,o,h,f,m){return T(h>=0),s.stream_ops.msync?s.stream_ops.msync(s,o,h,f,m):0},ioctl(s,o,h){if(!s.stream_ops.ioctl)throw new w.ErrnoError(59);return s.stream_ops.ioctl(s,o,h)},readFile(s,o={}){if(o.flags=o.flags||0,o.encoding=o.encoding||"binary",o.encoding!=="utf8"&&o.encoding!=="binary")throw new Error(`Invalid encoding type "${o.encoding}"`);var h=w.open(s,o.flags),f=w.stat(s),m=f.size,S=new Uint8Array(m);return w.read(h,S,0,m,0),o.encoding==="utf8"&&(S=ye(S)),w.close(h),S},writeFile(s,o,h={}){h.flags=h.flags||577;var f=w.open(s,h.flags,h.mode);if(typeof o=="string"&&(o=new Uint8Array(P(o,!0))),ArrayBuffer.isView(o))w.write(f,o,0,o.byteLength,void 0,h.canOwn);else throw new Error("Unsupported data type");w.close(f)},cwd:()=>w.currentPath,chdir(s){var o=w.lookupPath(s,{follow:!0});if(o.node===null)throw new w.ErrnoError(44);if(!w.isDir(o.node.mode))throw new w.ErrnoError(54);var h=w.nodePermissions(o.node,"x");if(h)throw new w.ErrnoError(h);w.currentPath=o.path},createDefaultDirectories(){w.mkdir("/tmp"),w.mkdir("/home"),w.mkdir("/home/web_user")},createDefaultDevices(){w.mkdir("/dev"),w.registerDevice(w.makedev(1,3),{read:()=>0,write:(f,m,S,E,R)=>E,llseek:()=>0}),w.mkdev("/dev/null",w.makedev(1,3)),ne.register(w.makedev(5,0),ne.default_tty_ops),ne.register(w.makedev(6,0),ne.default_tty1_ops),w.mkdev("/dev/tty",w.makedev(5,0)),w.mkdev("/dev/tty1",w.makedev(6,0));var s=new Uint8Array(1024),o=0,h=()=>(o===0&&(js(s),o=s.byteLength),s[--o]);w.createDevice("/dev","random",h),w.createDevice("/dev","urandom",h),w.mkdir("/dev/shm"),w.mkdir("/dev/shm/tmp")},createSpecialDirectories(){w.mkdir("/proc");var s=w.mkdir("/proc/self");w.mkdir("/proc/self/fd"),w.mount({mount(){var o=w.createNode(s,"fd",16895,73);return o.stream_ops={llseek:W.stream_ops.llseek},o.node_ops={lookup(h,f){var m=+f,S=w.getStreamChecked(m),E={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>S.path},id:m+1};return E.parent=E,E},readdir(){return Array.from(w.streams.entries()).filter(([h,f])=>f).map(([h,f])=>h.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(s,o,h){s?w.createDevice("/dev","stdin",s):w.symlink("/dev/tty","/dev/stdin"),o?w.createDevice("/dev","stdout",null,o):w.symlink("/dev/tty","/dev/stdout"),h?w.createDevice("/dev","stderr",null,h):w.symlink("/dev/tty1","/dev/stderr");var f=w.open("/dev/stdin",0),m=w.open("/dev/stdout",1),S=w.open("/dev/stderr",1);T(f.fd===0,`invalid handle for stdin (${f.fd})`),T(m.fd===1,`invalid handle for stdout (${m.fd})`),T(S.fd===2,`invalid handle for stderr (${S.fd})`)},staticInit(){w.nameTable=new Array(4096),w.mount(W,{},"/"),w.createDefaultDirectories(),w.createDefaultDevices(),w.createSpecialDirectories(),w.filesystems={MEMFS:W}},init(s,o,h){T(!w.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),w.initialized=!0,s??=t.stdin,o??=t.stdout,h??=t.stderr,w.createStandardStreams(s,o,h)},quit(){w.initialized=!1,vh(0);for(var s of w.streams)s&&w.close(s)},findObject(s,o){var h=w.analyzePath(s,o);return h.exists?h.object:null},analyzePath(s,o){try{var h=w.lookupPath(s,{follow:!o});s=h.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=w.lookupPath(s,{parent:!0});f.parentExists=!0,f.parentPath=h.path,f.parentObject=h.node,f.name=Vt.basename(s),h=w.lookupPath(s,{follow:!o}),f.exists=!0,f.path=h.path,f.object=h.node,f.name=h.node.name,f.isRoot=h.path==="/"}catch(m){f.error=m.errno}return f},createPath(s,o,h,f){s=typeof s=="string"?s:w.getPath(s);for(var m=o.split("/").reverse();m.length;){var S=m.pop();if(S){var E=Vt.join2(s,S);try{w.mkdir(E)}catch(R){if(R.errno!=20)throw R}s=E}}return E},createFile(s,o,h,f,m){var S=Vt.join2(typeof s=="string"?s:w.getPath(s),o),E=Ke(f,m);return w.create(S,E)},createDataFile(s,o,h,f,m,S){var E=o;s&&(s=typeof s=="string"?s:w.getPath(s),E=o?Vt.join2(s,o):s);var R=Ke(f,m),U=w.create(E,R);if(h){if(typeof h=="string"){for(var q=new Array(h.length),j=0,re=h.length;j<re;++j)q[j]=h.charCodeAt(j);h=q}w.chmod(U,R|146);var ue=w.open(U,577);w.write(ue,h,0,h.length,0,S),w.close(ue),w.chmod(U,R)}},createDevice(s,o,h,f){var m=Vt.join2(typeof s=="string"?s:w.getPath(s),o),S=Ke(!!h,!!f);w.createDevice.major??=64;var E=w.makedev(w.createDevice.major++,0);return w.registerDevice(E,{open(R){R.seekable=!1},close(R){f?.buffer?.length&&f(10)},read(R,U,q,j,re){for(var ue=0,de=0;de<j;de++){var xe;try{xe=h()}catch{throw new w.ErrnoError(29)}if(xe===void 0&&ue===0)throw new w.ErrnoError(6);if(xe==null)break;ue++,U[q+de]=xe}return ue&&(R.node.atime=Date.now()),ue},write(R,U,q,j,re){for(var ue=0;ue<j;ue++)try{f(U[q+ue])}catch{throw new w.ErrnoError(29)}return j&&(R.node.mtime=R.node.ctime=Date.now()),ue}}),w.mkdev(m,S,E)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{s.contents=A(s.url),s.usedBytes=s.contents.length}catch{throw new w.ErrnoError(29)}},createLazyFile(s,o,h,f,m){class S{lengthKnown=!1;chunks=[];get(de){if(!(de>this.length-1||de<0)){var xe=de%this.chunkSize,it=de/this.chunkSize|0;return this.getter(it)[xe]}}setDataGetter(de){this.getter=de}cacheLength(){var de=new XMLHttpRequest;if(de.open("HEAD",h,!1),de.send(null),!(de.status>=200&&de.status<300||de.status===304))throw new Error("Couldn't load "+h+". Status: "+de.status);var xe=Number(de.getResponseHeader("Content-length")),it,xt=(it=de.getResponseHeader("Accept-Ranges"))&&it==="bytes",vt=(it=de.getResponseHeader("Content-Encoding"))&&it==="gzip",$t=1024*1024;xt||($t=xe);var Lt=(tn,vn)=>{if(tn>vn)throw new Error("invalid range ("+tn+", "+vn+") or no bytes requested!");if(vn>xe-1)throw new Error("only "+xe+" bytes available! programmer error!");var Ht=new XMLHttpRequest;if(Ht.open("GET",h,!1),xe!==$t&&Ht.setRequestHeader("Range","bytes="+tn+"-"+vn),Ht.responseType="arraybuffer",Ht.overrideMimeType&&Ht.overrideMimeType("text/plain; charset=x-user-defined"),Ht.send(null),!(Ht.status>=200&&Ht.status<300||Ht.status===304))throw new Error("Couldn't load "+h+". Status: "+Ht.status);return Ht.response!==void 0?new Uint8Array(Ht.response||[]):P(Ht.responseText||"",!0)},mn=this;mn.setDataGetter(tn=>{var vn=tn*$t,Ht=(tn+1)*$t-1;if(Ht=Math.min(Ht,xe-1),typeof mn.chunks[tn]>"u"&&(mn.chunks[tn]=Lt(vn,Ht)),typeof mn.chunks[tn]>"u")throw new Error("doXHR failed!");return mn.chunks[tn]}),(vt||!xe)&&($t=xe=1,xe=this.getter(0).length,$t=xe,F("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=xe,this._chunkSize=$t,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!r)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var E=new S,R={isDevice:!1,contents:E}}else var R={isDevice:!1,url:h};var U=w.createFile(s,o,R,f,m);R.contents?U.contents=R.contents:R.url&&(U.contents=null,U.url=R.url),Object.defineProperties(U,{usedBytes:{get:function(){return this.contents.length}}});var q={},j=Object.keys(U.stream_ops);j.forEach(ue=>{var de=U.stream_ops[ue];q[ue]=(...xe)=>(w.forceLoadFile(U),de(...xe))});function re(ue,de,xe,it,xt){var vt=ue.node.contents;if(xt>=vt.length)return 0;var $t=Math.min(vt.length-xt,it);if(T($t>=0),vt.slice)for(var Lt=0;Lt<$t;Lt++)de[xe+Lt]=vt[xt+Lt];else for(var Lt=0;Lt<$t;Lt++)de[xe+Lt]=vt.get(xt+Lt);return $t}return q.read=(ue,de,xe,it,xt)=>(w.forceLoadFile(U),re(ue,de,xe,it,xt)),q.mmap=(ue,de,xe,it,xt)=>{w.forceLoadFile(U);var vt=ee(de);if(!vt)throw new w.ErrnoError(48);return re(ue,qe,vt,de,xe),{ptr:vt,allocated:!0}},U.stream_ops=q,U},absolutePath(){Me("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Me("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Me("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Me("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Me("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Me("FS.standardizePath has been removed; use PATH.normalize instead")}},st={DEFAULT_POLLMASK:5,calculateAt(s,o,h){if(Vt.isAbs(o))return o;var f;if(s===-100)f=w.cwd();else{var m=st.getStreamFromFD(s);f=m.path}if(o.length==0){if(!h)throw new w.ErrnoError(44);return f}return f+"/"+o},writeStat(s,o){_e[s>>2]=o.dev,_e[s+4>>2]=o.mode,Ne[s+8>>2]=o.nlink,_e[s+12>>2]=o.uid,_e[s+16>>2]=o.gid,_e[s+20>>2]=o.rdev,Te[s+24>>3]=BigInt(o.size),_e[s+32>>2]=4096,_e[s+36>>2]=o.blocks;var h=o.atime.getTime(),f=o.mtime.getTime(),m=o.ctime.getTime();return Te[s+40>>3]=BigInt(Math.floor(h/1e3)),Ne[s+48>>2]=h%1e3*1e3*1e3,Te[s+56>>3]=BigInt(Math.floor(f/1e3)),Ne[s+64>>2]=f%1e3*1e3*1e3,Te[s+72>>3]=BigInt(Math.floor(m/1e3)),Ne[s+80>>2]=m%1e3*1e3*1e3,Te[s+88>>3]=BigInt(o.ino),0},writeStatFs(s,o){_e[s+4>>2]=o.bsize,_e[s+40>>2]=o.bsize,_e[s+8>>2]=o.blocks,_e[s+12>>2]=o.bfree,_e[s+16>>2]=o.bavail,_e[s+20>>2]=o.files,_e[s+24>>2]=o.ffree,_e[s+28>>2]=o.fsid,_e[s+44>>2]=o.flags,_e[s+36>>2]=o.namelen},doMsync(s,o,h,f,m){if(!w.isFile(o.node.mode))throw new w.ErrnoError(43);if(f&2)return 0;var S=Ae.slice(s,s+h);w.msync(o,S,m,h,f)},getStreamFromFD(s){var o=w.getStreamChecked(s);return o},varargs:void 0,getStr(s){var o=at(s);return o}};function fn(s,o,h){try{var f=st.getStreamFromFD(s);if(T(!h),f.fd===o)return-28;if(o<0||o>=w.MAX_OPEN_FDS)return-8;var m=w.getStream(o);return m&&w.close(m),w.dupStream(f,o).fd}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}var Ye=()=>{T(st.varargs!=null);var s=_e[+st.varargs>>2];return st.varargs+=4,s},en=Ye;function Nt(s,o,h){st.varargs=h;try{var f=st.getStreamFromFD(s);switch(o){case 0:{var m=Ye();if(m<0)return-28;for(;w.streams[m];)m++;var S;return S=w.dupStream(f,m),S.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var m=Ye();return f.flags|=m,0}case 12:{var m=en(),E=0;return je[m+E>>1]=2,0}case 13:case 14:return 0}return-28}catch(R){if(typeof w>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function Bi(s,o){try{return st.writeStat(o,w.fstat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function pn(s,o,h){st.varargs=h;try{var f=st.getStreamFromFD(s);switch(o){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var m=f.tty.ops.ioctl_tcgets(f),S=en();_e[S>>2]=m.c_iflag||0,_e[S+4>>2]=m.c_oflag||0,_e[S+8>>2]=m.c_cflag||0,_e[S+12>>2]=m.c_lflag||0;for(var E=0;E<32;E++)qe[S+E+17]=m.c_cc[E]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var S=en(),R=_e[S>>2],U=_e[S+4>>2],q=_e[S+8>>2],j=_e[S+12>>2],re=[],E=0;E<32;E++)re.push(qe[S+E+17]);return f.tty.ops.ioctl_tcsets(f.tty,o,{c_iflag:R,c_oflag:U,c_cflag:q,c_lflag:j,c_cc:re})}return 0}case 21519:{if(!f.tty)return-59;var S=en();return _e[S>>2]=0,0}case 21520:return f.tty?-28:-59;case 21531:{var S=en();return w.ioctl(f,o,S)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var ue=f.tty.ops.ioctl_tiocgwinsz(f.tty),S=en();je[S>>1]=ue[0],je[S+2>>1]=ue[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(de){if(typeof w>"u"||de.name!=="ErrnoError")throw de;return-de.errno}}function ts(s,o){try{return s=st.getStr(s),st.writeStat(o,w.lstat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function mi(s,o,h,f){try{o=st.getStr(o);var m=f&256,S=f&4096;return f=f&-6401,T(!f,`unknown flags in __syscall_newfstatat: ${f}`),o=st.calculateAt(s,o,S),st.writeStat(h,m?w.lstat(o):w.stat(o))}catch(E){if(typeof w>"u"||E.name!=="ErrnoError")throw E;return-E.errno}}function ki(s,o,h,f){st.varargs=f;try{o=st.getStr(o),o=st.calculateAt(s,o);var m=f?Ye():0;return w.open(o,h,m).fd}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}function It(s,o){try{return s=st.getStr(s),st.writeStat(o,w.stat(s))}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var rn=()=>Me("native code called abort()"),Bt=s=>{for(var o="";;){var h=Ae[s++];if(!h)return o;o+=String.fromCharCode(h)}},Ot={},qt={},Rn={},nr=class extends Error{constructor(o){super(o),this.name="BindingError"}},Ct=s=>{throw new nr(s)};function Um(s,o,h={}){var f=o.name;if(s||Ct(`type "${f}" must have a positive integer typeid pointer`),qt.hasOwnProperty(s)){if(h.ignoreDuplicateRegistrations)return;Ct(`Cannot register type '${f}' twice`)}if(qt[s]=o,delete Rn[s],Ot.hasOwnProperty(s)){var m=Ot[s];delete Ot[s],m.forEach(S=>S())}}function qn(s,o,h={}){if(o.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Um(s,o,h)}var pd=(s,o,h)=>{switch(o){case 1:return h?f=>qe[f]:f=>Ae[f];case 2:return h?f=>je[f>>1]:f=>Ft[f>>1];case 4:return h?f=>_e[f>>2]:f=>Ne[f>>2];case 8:return h?f=>Te[f>>3]:f=>Re[f>>3];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},wr=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s},md=(s,o,h,f)=>{if(o<h||o>f)throw new TypeError(`Passing a number "${wr(o)}" from JS side to C/C++ side to an argument of type "${s}", which is outside the valid range [${h}, ${f}]!`)},Om=(s,o,h,f,m)=>{o=Bt(o);let S=f===0n,E=R=>R;if(S){let R=h*8;E=U=>BigInt.asUintN(R,U),m=E(m)}qn(s,{name:o,fromWireType:E,toWireType:(R,U)=>{if(typeof U=="number")U=BigInt(U);else if(typeof U!="bigint")throw new TypeError(`Cannot convert "${wr(U)}" to ${this.name}`);return md(o,U,f,m),U},argPackAdvance:gi,readValueFromPointer:pd(o,h,!S),destructorFunction:null})},gi=8,Bm=(s,o,h,f)=>{o=Bt(o),qn(s,{name:o,fromWireType:function(m){return!!m},toWireType:function(m,S){return S?h:f},argPackAdvance:gi,readValueFromPointer:function(m){return this.fromWireType(Ae[m])},destructorFunction:null})},km=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),oh=s=>{function o(h){return h.$$.ptrType.registeredClass.name}Ct(o(s)+" instance already deleted")},lh=!1,gd=s=>{},zm=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},_d=s=>{s.count.value-=1;var o=s.count.value===0;o&&zm(s)},vd=(s,o,h)=>{if(o===h)return s;if(h.baseClass===void 0)return null;var f=vd(s,o,h.baseClass);return f===null?null:h.downcast(f)},yd={},Gm={},Vm=(s,o)=>{for(o===void 0&&Ct("ptr should not be undefined");s.baseClass;)o=s.upcast(o),s=s.baseClass;return o},Hm=(s,o)=>(o=Vm(s,o),Gm[o]),Wm=class extends Error{constructor(o){super(o),this.name="InternalError"}},So=s=>{throw new Wm(s)},Mo=(s,o)=>{(!o.ptrType||!o.ptr)&&So("makeClassHandle requires ptr and ptrType");var h=!!o.smartPtrType,f=!!o.smartPtr;return h!==f&&So("Both smartPtrType and smartPtr must be specified"),o.count={value:1},ta(Object.create(s,{$$:{value:o,writable:!0}}))};function xd(s){var o=this.getPointee(s);if(!o)return this.destructor(s),null;var h=Hm(this.registeredClass,o);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=o,h.$$.smartPtr=s,h.clone();var f=h.clone();return this.destructor(s),f}function m(){return this.isSmartPointer?Mo(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:s}):Mo(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var S=this.registeredClass.getActualType(o),E=yd[S];if(!E)return m.call(this);var R;this.isConst?R=E.constPointerType:R=E.pointerType;var U=vd(o,this.registeredClass,R.registeredClass);return U===null?m.call(this):this.isSmartPointer?Mo(R.registeredClass.instancePrototype,{ptrType:R,ptr:U,smartPtrType:this,smartPtr:s}):Mo(R.registeredClass.instancePrototype,{ptrType:R,ptr:U})}var ta=s=>typeof FinalizationRegistry>"u"?(ta=o=>o,s):(lh=new FinalizationRegistry(o=>{console.warn(o.leakWarning),_d(o.$$)}),ta=o=>{var h=o.$$,f=!!h.smartPtr;if(f){var m={$$:h},S=h.ptrType.registeredClass,E=new Error(`Embind found a leaked C++ instance ${S.name} <${ve(h.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(E,xd),m.leakWarning=E.stack.replace(/^Error: /,""),lh.register(o,m,o)}return o},gd=o=>lh.unregister(o),ta(s)),bo=[],Xm=()=>{for(;bo.length;){var s=bo.pop();s.$$.deleteScheduled=!1,s.delete()}},Sd,$m=()=>{let s=wo.prototype;Object.assign(s,{isAliasOf(h){if(!(this instanceof wo)||!(h instanceof wo))return!1;var f=this.$$.ptrType.registeredClass,m=this.$$.ptr;h.$$=h.$$;for(var S=h.$$.ptrType.registeredClass,E=h.$$.ptr;f.baseClass;)m=f.upcast(m),f=f.baseClass;for(;S.baseClass;)E=S.upcast(E),S=S.baseClass;return f===S&&m===E},clone(){if(this.$$.ptr||oh(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=ta(Object.create(Object.getPrototypeOf(this),{$$:{value:km(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||oh(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ct("Object already scheduled for deletion"),gd(this),_d(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||oh(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ct("Object already scheduled for deletion"),bo.push(this),bo.length===1&&Sd&&Sd(Xm),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(s[o]=s.delete)};function wo(){}var Eo=(s,o)=>Object.defineProperty(o,"name",{value:s}),ch=(s,o,h)=>{if(s[o].overloadTable===void 0){var f=s[o];s[o]=function(...m){return s[o].overloadTable.hasOwnProperty(m.length)||Ct(`Function '${h}' called with an invalid number of arguments (${m.length}) - expects one of (${s[o].overloadTable})!`),s[o].overloadTable[m.length].apply(this,m)},s[o].overloadTable=[],s[o].overloadTable[f.argCount]=f}},hh=(s,o,h)=>{t.hasOwnProperty(s)?((h===void 0||t[s].overloadTable!==void 0&&t[s].overloadTable[h]!==void 0)&&Ct(`Cannot register public name '${s}' twice`),ch(t,s,s),t[s].overloadTable.hasOwnProperty(h)&&Ct(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),t[s].overloadTable[h]=o):(t[s]=o,t[s].argCount=h)},qm=48,Ym=57,Jm=s=>{T(typeof s=="string"),s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return o>=qm&&o<=Ym?`_${s}`:s};function Zm(s,o,h,f,m,S,E,R){this.name=s,this.constructor=o,this.instancePrototype=h,this.rawDestructor=f,this.baseClass=m,this.getActualType=S,this.upcast=E,this.downcast=R,this.pureVirtualFunctions=[]}var To=(s,o,h)=>{for(;o!==h;)o.upcast||Ct(`Expected null or instance of ${h.name}, got an instance of ${o.name}`),s=o.upcast(s),o=o.baseClass;return s};function Km(s,o){if(o===null)return this.isReference&&Ct(`null is not a valid ${this.name}`),0;o.$$||Ct(`Cannot pass "${wr(o)}" as a ${this.name}`),o.$$.ptr||Ct(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=To(o.$$.ptr,h,this.registeredClass);return f}function jm(s,o){var h;if(o===null)return this.isReference&&Ct(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,h),h):0;(!o||!o.$$)&&Ct(`Cannot pass "${wr(o)}" as a ${this.name}`),o.$$.ptr||Ct(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&Ct(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var f=o.$$.ptrType.registeredClass;if(h=To(o.$$.ptr,f,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&Ct("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?h=o.$$.smartPtr:Ct(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)h=o.$$.smartPtr;else{var m=o.clone();h=this.rawShare(h,sn.toHandle(()=>m.delete())),s!==null&&s.push(this.rawDestructor,h)}break;default:Ct("Unsupporting sharing policy")}return h}function Qm(s,o){if(o===null)return this.isReference&&Ct(`null is not a valid ${this.name}`),0;o.$$||Ct(`Cannot pass "${wr(o)}" as a ${this.name}`),o.$$.ptr||Ct(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&Ct(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var h=o.$$.ptrType.registeredClass,f=To(o.$$.ptr,h,this.registeredClass);return f}function Ao(s){return this.fromWireType(Ne[s>>2])}var eg=()=>{Object.assign(Ro.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},argPackAdvance:gi,readValueFromPointer:Ao,fromWireType:xd})};function Ro(s,o,h,f,m,S,E,R,U,q,j){this.name=s,this.registeredClass=o,this.isReference=h,this.isConst=f,this.isSmartPointer=m,this.pointeeType=S,this.sharingPolicy=E,this.rawGetPointee=R,this.rawConstructor=U,this.rawShare=q,this.rawDestructor=j,!m&&o.baseClass===void 0?f?(this.toWireType=Km,this.destructorFunction=null):(this.toWireType=Qm,this.destructorFunction=null):this.toWireType=jm}var Md=(s,o,h)=>{t.hasOwnProperty(s)||So("Replacing nonexistent public symbol"),t[s].overloadTable!==void 0&&h!==void 0?t[s].overloadTable[h]=o:(t[s]=o,t[s].argCount=h)},bd=[],Co,we=s=>{var o=bd[s];return o||(bd[s]=o=Co.get(s)),T(Co.get(s)==o,"JavaScript-side Wasm function table mirror is out of date!"),o},_i=(s,o,h=!1)=>{T(!h,"Async bindings are only supported with JSPI."),s=Bt(s);function f(){var S=we(o);return S}var m=f();return typeof m!="function"&&Ct(`unknown function pointer with signature ${s}: ${o}`),m};class tg extends Error{}var wd=s=>{var o=Vd(s),h=Bt(o);return ni(o),h},Er=(s,o)=>{var h=[],f={};function m(S){if(!f[S]&&!qt[S]){if(Rn[S]){Rn[S].forEach(m);return}h.push(S),f[S]=!0}}throw o.forEach(m),new tg(`${s}: `+h.map(wd).join([", "]))},ti=(s,o,h)=>{s.forEach(R=>Rn[R]=o);function f(R){var U=h(R);U.length!==s.length&&So("Mismatched type converter count");for(var q=0;q<s.length;++q)qn(s[q],U[q])}var m=new Array(o.length),S=[],E=0;o.forEach((R,U)=>{qt.hasOwnProperty(R)?m[U]=qt[R]:(S.push(R),Ot.hasOwnProperty(R)||(Ot[R]=[]),Ot[R].push(()=>{m[U]=qt[R],++E,E===S.length&&f(m)}))}),S.length===0&&f(m)},ng=(s,o,h,f,m,S,E,R,U,q,j,re,ue)=>{j=Bt(j),S=_i(m,S),R&&=_i(E,R),q&&=_i(U,q),ue=_i(re,ue);var de=Jm(j);hh(de,function(){Er(`Cannot construct ${j} due to unbound types`,[f])}),ti([s,o,h],f?[f]:[],xe=>{xe=xe[0];var it,xt;f?(it=xe.registeredClass,xt=it.instancePrototype):xt=wo.prototype;var vt=Eo(j,function(...Ht){if(Object.getPrototypeOf(this)!==$t)throw new nr(`Use 'new' to construct ${j}`);if(Lt.constructor_body===void 0)throw new nr(`${j} has no accessible constructor`);var yi=Lt.constructor_body[Ht.length];if(yi===void 0)throw new nr(`Tried to invoke ctor of ${j} with invalid number of parameters (${Ht.length}) - expected (${Object.keys(Lt.constructor_body).toString()}) parameters instead!`);return yi.apply(this,Ht)}),$t=Object.create(xt,{constructor:{value:vt}});vt.prototype=$t;var Lt=new Zm(j,vt,$t,ue,it,S,R,q);Lt.baseClass&&(Lt.baseClass.__derivedClasses??=[],Lt.baseClass.__derivedClasses.push(Lt));var mn=new Ro(j,Lt,!0,!1,!1),tn=new Ro(j+"*",Lt,!1,!1,!1),vn=new Ro(j+" const*",Lt,!1,!0,!1);return yd[s]={pointerType:tn,constPointerType:vn},Md(de,vt),[mn,tn,vn]})},uh=s=>{for(;s.length;){var o=s.pop(),h=s.pop();h(o)}};function Ed(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].destructorFunction===void 0)return!0;return!1}function ig(s,o,h,f,m){if(s<o||s>h){var S=o==h?o:`${o} to ${h}`;m(`function ${f} called with ${s} arguments, expected ${S}`)}}function rg(s,o,h,f){var m=Ed(s),S=s.length-2,E=[],R=["fn"];o&&R.push("thisWired");for(var U=0;U<S;++U)E.push(`arg${U}`),R.push(`arg${U}Wired`);E=E.join(","),R=R.join(",");var q=`return function (${E}) {
`;q+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,m&&(q+=`var destructors = [];
`);var j=m?"destructors":"null",re=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];o&&(q+=`var thisWired = classParam['toWireType'](${j}, this);
`);for(var U=0;U<S;++U)q+=`var arg${U}Wired = argType${U}['toWireType'](${j}, arg${U});
`,re.push(`argType${U}`);if(q+=(h||f?"var rv = ":"")+`invoker(${R});
`,m)q+=`runDestructors(destructors);
`;else for(var U=o?1:2;U<s.length;++U){var ue=U===1?"thisWired":"arg"+(U-2)+"Wired";s[U].destructorFunction!==null&&(q+=`${ue}_dtor(${ue});
`,re.push(`${ue}_dtor`))}return h&&(q+=`var ret = retType['fromWireType'](rv);
return ret;
`),q+=`}
`,re.push("checkArgCount","minArgs","maxArgs"),q=`if (arguments.length !== ${re.length}){ throw new Error(humanName + "Expected ${re.length} closure arguments " + arguments.length + " given."); }
${q}`,[re,q]}function sg(s){for(var o=s.length-2,h=s.length-1;h>=2&&s[h].optional;--h)o--;return o}function Po(s,o,h,f,m,S){var E=o.length;E<2&&Ct("argTypes array size mismatch! Must at least get return value and 'this' types!"),T(!S,"Async bindings are only supported with JSPI.");for(var R=o[1]!==null&&h!==null,U=Ed(o),q=o[0].name!=="void",j=E-2,re=sg(o),ue=[s,Ct,f,m,uh,o[0],o[1]],de=0;de<E-2;++de)ue.push(o[de+2]);if(!U)for(var de=R?1:2;de<o.length;++de)o[de].destructorFunction!==null&&ue.push(o[de].destructorFunction);ue.push(ig,re,j);let[xe,it]=rg(o,R,q,S);var xt=new Function(...xe,it)(...ue);return Eo(s,xt)}var Io=(s,o)=>{for(var h=[],f=0;f<s;f++)h.push(Ne[o+f*4>>2]);return h},dh=s=>{s=s.trim();let o=s.indexOf("(");return o===-1?s:(T(s.endsWith(")"),"Parentheses for argument names should match."),s.slice(0,o))},ag=(s,o,h,f,m,S,E,R,U)=>{var q=Io(h,f);o=Bt(o),o=dh(o),S=_i(m,S,R),ti([],[s],j=>{j=j[0];var re=`${j.name}.${o}`;function ue(){Er(`Cannot call ${re} due to unbound types`,q)}o.startsWith("@@")&&(o=Symbol[o.substring(2)]);var de=j.registeredClass.constructor;return de[o]===void 0?(ue.argCount=h-1,de[o]=ue):(ch(de,o,re),de[o].overloadTable[h-1]=ue),ti([],q,xe=>{var it=[xe[0],null].concat(xe.slice(1)),xt=Po(re,it,null,S,E,R);if(de[o].overloadTable===void 0?(xt.argCount=h-1,de[o]=xt):de[o].overloadTable[h-1]=xt,j.registeredClass.__derivedClasses)for(let vt of j.registeredClass.__derivedClasses)vt.constructor.hasOwnProperty(o)||(vt.constructor[o]=xt);return[]}),[]})},og=(s,o,h,f,m,S)=>{T(o>0);var E=Io(o,h);m=_i(f,m),ti([],[s],R=>{R=R[0];var U=`constructor ${R.name}`;if(R.registeredClass.constructor_body===void 0&&(R.registeredClass.constructor_body=[]),R.registeredClass.constructor_body[o-1]!==void 0)throw new nr(`Cannot register multiple constructors with identical number of parameters (${o-1}) for class '${R.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return R.registeredClass.constructor_body[o-1]=()=>{Er(`Cannot construct ${R.name} due to unbound types`,E)},ti([],E,q=>(q.splice(1,0,null),R.registeredClass.constructor_body[o-1]=Po(U,q,null,m,S),[])),[]})},lg=(s,o,h,f,m,S,E,R,U,q)=>{var j=Io(h,f);o=Bt(o),o=dh(o),S=_i(m,S,U),ti([],[s],re=>{re=re[0];var ue=`${re.name}.${o}`;o.startsWith("@@")&&(o=Symbol[o.substring(2)]),R&&re.registeredClass.pureVirtualFunctions.push(o);function de(){Er(`Cannot call ${ue} due to unbound types`,j)}var xe=re.registeredClass.instancePrototype,it=xe[o];return it===void 0||it.overloadTable===void 0&&it.className!==re.name&&it.argCount===h-2?(de.argCount=h-2,de.className=re.name,xe[o]=de):(ch(xe,o,ue),xe[o].overloadTable[h-2]=de),ti([],j,xt=>{var vt=Po(ue,xt,re,S,E,U);return xe[o].overloadTable===void 0?(vt.argCount=h-2,xe[o]=vt):xe[o].overloadTable[h-2]=vt,[]}),[]})},Td=(s,o,h)=>(s instanceof Object||Ct(`${h} with invalid "this": ${s}`),s instanceof o.registeredClass.constructor||Ct(`${h} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||Ct(`cannot call emscripten binding method ${h} on deleted object`),To(s.$$.ptr,s.$$.ptrType.registeredClass,o.registeredClass)),cg=(s,o,h,f,m,S,E,R,U,q)=>{o=Bt(o),m=_i(f,m),ti([],[s],j=>{j=j[0];var re=`${j.name}.${o}`,ue={get(){Er(`Cannot access ${re} due to unbound types`,[h,E])},enumerable:!0,configurable:!0};return U?ue.set=()=>Er(`Cannot access ${re} due to unbound types`,[h,E]):ue.set=de=>Ct(re+" is a read-only property"),Object.defineProperty(j.registeredClass.instancePrototype,o,ue),ti([],U?[h,E]:[h],de=>{var xe=de[0],it={get(){var vt=Td(this,j,re+" getter");return xe.fromWireType(m(S,vt))},enumerable:!0};if(U){U=_i(R,U);var xt=de[1];it.set=function(vt){var $t=Td(this,j,re+" setter"),Lt=[];U(q,$t,xt.toWireType(Lt,vt)),uh(Lt)}}return Object.defineProperty(j.registeredClass.instancePrototype,o,it),[]}),[]})},hg=(s,o,h)=>{s=Bt(s),ti([],[o],f=>(f=f[0],t[s]=f.fromWireType(h),[]))},Ad=[],vi=[0,1,,1,null,1,!0,1,!1,1],fh=s=>{s>9&&--vi[s+1]===0&&(T(vi[s]!==void 0,"Decref for unallocated handle."),vi[s]=void 0,Ad.push(s))},sn={toValue:s=>(s||Ct(`Cannot use deleted val. handle = ${s}`),T(s===2||vi[s]!==void 0&&s%2===0,`invalid handle: ${s}`),vi[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=Ad.pop()||vi.length;return vi[o]=s,vi[o+1]=1,o}}}},Rd={name:"emscripten::val",fromWireType:s=>{var o=sn.toValue(s);return fh(s),o},toWireType:(s,o)=>sn.toHandle(o),argPackAdvance:gi,readValueFromPointer:Ao,destructorFunction:null},Cd=s=>qn(s,Rd),ug=(s,o,h)=>{switch(o){case 1:return h?function(f){return this.fromWireType(qe[f])}:function(f){return this.fromWireType(Ae[f])};case 2:return h?function(f){return this.fromWireType(je[f>>1])}:function(f){return this.fromWireType(Ft[f>>1])};case 4:return h?function(f){return this.fromWireType(_e[f>>2])}:function(f){return this.fromWireType(Ne[f>>2])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},dg=(s,o,h,f)=>{o=Bt(o);function m(){}m.values={},qn(s,{name:o,constructor:m,fromWireType:function(S){return this.constructor.values[S]},toWireType:(S,E)=>E.value,argPackAdvance:gi,readValueFromPointer:ug(o,h,f),destructorFunction:null}),hh(o,m)},na=(s,o)=>{var h=qt[s];return h===void 0&&Ct(`${o} has unknown type ${wd(s)}`),h},fg=(s,o,h)=>{var f=na(s,"enum");o=Bt(o);var m=f.constructor,S=Object.create(f.constructor.prototype,{value:{value:h},constructor:{value:Eo(`${f.name}_${o}`,function(){})}});m.values[h]=S,m[o]=S},pg=(s,o)=>{switch(o){case 4:return function(h){return this.fromWireType(At[h>>2])};case 8:return function(h){return this.fromWireType(pe[h>>3])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},mg=(s,o,h)=>{o=Bt(o),qn(s,{name:o,fromWireType:f=>f,toWireType:(f,m)=>{if(typeof m!="number"&&typeof m!="boolean")throw new TypeError(`Cannot convert ${wr(m)} to ${this.name}`);return m},argPackAdvance:gi,readValueFromPointer:pg(o,h),destructorFunction:null})},gg=(s,o,h,f,m,S,E,R)=>{var U=Io(o,h);s=Bt(s),s=dh(s),m=_i(f,m,E),hh(s,function(){Er(`Cannot call ${s} due to unbound types`,U)},o-1),ti([],U,q=>{var j=[q[0],null].concat(q.slice(1));return Md(s,Po(s,j,null,m,S,E),o-1),[]})},_g=(s,o,h,f,m)=>{o=Bt(o);let S=f===0,E=U=>U;if(S){var R=32-8*h;E=U=>U<<R>>>R,m=E(m)}qn(s,{name:o,fromWireType:E,toWireType:(U,q)=>{if(typeof q!="number"&&typeof q!="boolean")throw new TypeError(`Cannot convert "${wr(q)}" to ${o}`);return md(o,q,f,m),q},argPackAdvance:gi,readValueFromPointer:pd(o,h,f!==0),destructorFunction:null})},vg=(s,o,h)=>{var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],m=f[o];function S(E){var R=Ne[E>>2],U=Ne[E+4>>2];return new m(qe.buffer,U,R)}h=Bt(h),qn(s,{name:h,fromWireType:S,argPackAdvance:gi,readValueFromPointer:S},{ignoreDuplicateRegistrations:!0})},yg=Object.assign({optional:!0},Rd),xg=(s,o)=>{qn(s,yg)},Tr=(s,o,h)=>(T(typeof h=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),ea(s,Ae,o,h)),Sg=(s,o)=>{o=Bt(o);var h=!0;qn(s,{name:o,fromWireType(f){var m=Ne[f>>2],S=f+4,E;if(h)for(var R=S,U=0;U<=m;++U){var q=S+U;if(U==m||Ae[q]==0){var j=q-R,re=at(R,j);E===void 0?E=re:(E+="\0",E+=re),R=q+1}}else{for(var ue=new Array(m),U=0;U<m;++U)ue[U]=String.fromCharCode(Ae[S+U]);E=ue.join("")}return ni(f),E},toWireType(f,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var S,E=typeof m=="string";E||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1||Ct("Cannot pass non-string to std::string"),h&&E?S=tr(m):S=m.length;var R=_h(4+S+1),U=R+4;if(Ne[R>>2]=S,E)if(h)Tr(m,U,S+1);else for(var q=0;q<S;++q){var j=m.charCodeAt(q);j>255&&(ni(R),Ct("String has UTF-16 code units that do not fit in 8 bits")),Ae[U+q]=j}else Ae.set(m,U);return f!==null&&f.push(ni,R),R},argPackAdvance:gi,readValueFromPointer:Ao,destructorFunction(f){ni(f)}})},Pd=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Mg=(s,o)=>{T(s%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var h=s>>1,f=h+o/2,m=h;!(m>=f)&&Ft[m];)++m;if(m-h>16&&Pd)return Pd.decode(Ft.subarray(h,m));for(var S="",E=h;!(E>=f);++E){var R=Ft[E];if(R==0)break;S+=String.fromCharCode(R)}return S},bg=(s,o,h)=>{if(T(o%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),T(typeof h=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<2)return 0;h-=2;for(var f=o,m=h<s.length*2?h/2:s.length,S=0;S<m;++S){var E=s.charCodeAt(S);je[o>>1]=E,o+=2}return je[o>>1]=0,o-f},wg=s=>s.length*2,Eg=(s,o)=>{T(s%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var h="",f=0;!(f>=o/4);f++){var m=_e[s+f*4>>2];if(!m)break;h+=String.fromCodePoint(m)}return h},Tg=(s,o,h)=>{if(T(o%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),T(typeof h=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),h??=2147483647,h<4)return 0;for(var f=o,m=f+h-4,S=0;S<s.length;++S){var E=s.codePointAt(S);if(E>65535&&S++,_e[o>>2]=E,o+=4,o+4>m)break}return _e[o>>2]=0,o-f},Ag=s=>{for(var o=0,h=0;h<s.length;++h){var f=s.codePointAt(h);f>65535&&h++,o+=4}return o},Rg=(s,o,h)=>{h=Bt(h);var f,m,S,E;o===2?(f=Mg,m=bg,E=wg,S=R=>Ft[R>>1]):o===4&&(f=Eg,m=Tg,E=Ag,S=R=>Ne[R>>2]),qn(s,{name:h,fromWireType:R=>{for(var U=Ne[R>>2],q,j=R+4,re=0;re<=U;++re){var ue=R+4+re*o;if(re==U||S(ue)==0){var de=ue-j,xe=f(j,de);q===void 0?q=xe:(q+="\0",q+=xe),j=ue+o}}return ni(R),q},toWireType:(R,U)=>{typeof U!="string"&&Ct(`Cannot pass non-string to C++ string type ${h}`);var q=E(U),j=_h(4+q+o);return Ne[j>>2]=q/o,m(U,j+4,q+o),R!==null&&R.push(ni,j),j},argPackAdvance:gi,readValueFromPointer:Ao,destructorFunction(R){ni(R)}})},Cg=(s,o)=>{Cd(s)},Pg=(s,o)=>{o=Bt(o),qn(s,{isVoid:!0,name:o,argPackAdvance:0,fromWireType:()=>{},toWireType:(h,f)=>{}})},Ig=()=>{throw new $},Id=(s,o,h)=>{var f=[],m=s.toWireType(f,h);return f.length&&(Ne[o>>2]=sn.toHandle(f)),m},Lg=(s,o,h)=>(s=sn.toValue(s),o=na(o,"emval::as"),Id(o,h,s)),Dg=(s,o)=>(s=sn.toValue(s),o=na(o,"emval::as"),o.toWireType(null,s)),Lo=[],Fg=(s,o,h,f)=>(s=Lo[s],o=sn.toValue(o),s(null,o,h,f)),Ng={},ph=s=>{var o=Ng[s];return o===void 0?Bt(s):o},Ug=(s,o,h,f,m)=>(s=Lo[s],o=sn.toValue(o),h=ph(h),s(o,o[h],f,m)),Ld=()=>globalThis,Og=s=>s===0?sn.toHandle(Ld()):(s=ph(s),sn.toHandle(Ld()[s])),Bg=s=>{var o=Lo.length;return Lo.push(s),o},kg=(s,o)=>{for(var h=new Array(s),f=0;f<s;++f)h[f]=na(Ne[o+f*4>>2],`parameter ${f}`);return h},zg=(s,o,h)=>{var f=kg(s,o),m=f.shift();s--;var S=`return function (obj, func, destructorsRef, args) {
`,E=0,R=[];h===0&&R.push("obj");for(var U=["retType"],q=[m],j=0;j<s;++j)R.push(`arg${j}`),U.push(`argType${j}`),q.push(f[j]),S+=`  var arg${j} = argType${j}.readValueFromPointer(args${E?"+"+E:""});
`,E+=f[j].argPackAdvance;var re=h===1?"new func":"func.call";S+=`  var rv = ${re}(${R.join(", ")});
`,m.isVoid||(U.push("emval_returnValue"),q.push(Id),S+=`  return emval_returnValue(retType, destructorsRef, rv);
`),S+=`};
`;var ue=new Function(...U,S)(...q),de=`methodCaller<(${f.map(xe=>xe.name).join(", ")}) => ${m.name}>`;return Bg(Eo(de,ue))},Gg=(s,o)=>(s=sn.toValue(s),o=sn.toValue(o),sn.toHandle(s[o])),Vg=s=>{s>9&&(vi[s+1]+=1)},Hg=s=>(s=sn.toValue(s),typeof s=="number"),Wg=s=>(s=sn.toValue(s),typeof s=="string"),Xg=()=>sn.toHandle([]),$g=s=>sn.toHandle(ph(s)),qg=s=>{var o=sn.toValue(s);uh(o),fh(s)},Yg=(s,o)=>{s=na(s,"_emval_take_value");var h=s.readValueFromPointer(o);return sn.toHandle(h)},Jg=s=>{throw s=sn.toValue(s),s},Zg=s=>s%4===0&&(s%100!==0||s%400===0),Kg=[0,31,60,91,121,152,182,213,244,274,305,335],jg=[0,31,59,90,120,151,181,212,243,273,304,334],Dd=s=>{var o=Zg(s.getFullYear()),h=o?Kg:jg,f=h[s.getMonth()]+s.getDate()-1;return f},Qg=9007199254740992,e0=-9007199254740992,mh=s=>s<e0||s>Qg?NaN:Number(s);function t0(s,o){s=mh(s);var h=new Date(s*1e3);_e[o>>2]=h.getSeconds(),_e[o+4>>2]=h.getMinutes(),_e[o+8>>2]=h.getHours(),_e[o+12>>2]=h.getDate(),_e[o+16>>2]=h.getMonth(),_e[o+20>>2]=h.getFullYear()-1900,_e[o+24>>2]=h.getDay();var f=Dd(h)|0;_e[o+28>>2]=f,_e[o+36>>2]=-(h.getTimezoneOffset()*60);var m=new Date(h.getFullYear(),0,1),S=new Date(h.getFullYear(),6,1).getTimezoneOffset(),E=m.getTimezoneOffset(),R=(S!=E&&h.getTimezoneOffset()==Math.min(E,S))|0;_e[o+32>>2]=R}var n0=function(s){var o=(()=>{var h=new Date(_e[s+20>>2]+1900,_e[s+16>>2],_e[s+12>>2],_e[s+8>>2],_e[s+4>>2],_e[s>>2],0),f=_e[s+32>>2],m=h.getTimezoneOffset(),S=new Date(h.getFullYear(),0,1),E=new Date(h.getFullYear(),6,1).getTimezoneOffset(),R=S.getTimezoneOffset(),U=Math.min(R,E);if(f<0)_e[s+32>>2]=+(E!=R&&U==m);else if(f>0!=(U==m)){var q=Math.max(R,E),j=f>0?U:q;h.setTime(h.getTime()+(j-m)*6e4)}_e[s+24>>2]=h.getDay();var re=Dd(h)|0;_e[s+28>>2]=re,_e[s>>2]=h.getSeconds(),_e[s+4>>2]=h.getMinutes(),_e[s+8>>2]=h.getHours(),_e[s+12>>2]=h.getDate(),_e[s+16>>2]=h.getMonth(),_e[s+20>>2]=h.getYear();var ue=h.getTime();return isNaN(ue)?-1:ue/1e3})();return BigInt(o)},i0=(s,o,h,f)=>{var m=new Date().getFullYear(),S=new Date(m,0,1),E=new Date(m,6,1),R=S.getTimezoneOffset(),U=E.getTimezoneOffset(),q=Math.max(R,U);Ne[s>>2]=q*60,_e[o>>2]=+(R!=U);var j=de=>{var xe=de>=0?"-":"+",it=Math.abs(de),xt=String(Math.floor(it/60)).padStart(2,"0"),vt=String(it%60).padStart(2,"0");return`UTC${xe}${xt}${vt}`},re=j(R),ue=j(U);T(re),T(ue),T(tr(re)<=16,`timezone name truncated to fit in TZNAME_MAX (${re})`),T(tr(ue)<=16,`timezone name truncated to fit in TZNAME_MAX (${ue})`),U<R?(Tr(re,h,17),Tr(ue,f,17)):(Tr(re,f,17),Tr(ue,h,17))},Fd=()=>performance.now(),Nd=()=>Date.now(),r0=1,s0=s=>s>=0&&s<=3;function a0(s,o,h){if(o=mh(o),!s0(s))return 28;var f;if(s===0)f=Nd();else if(r0)f=Fd();else return 52;var m=Math.round(f*1e3*1e3);return Te[h>>3]=BigInt(m),0}var Do=[],o0=(s,o)=>{T(Array.isArray(Do)),T(o%16==0),Do.length=0;for(var h;h=Ae[s++];){var f=String.fromCharCode(h),m=["d","f","i","p"];m.push("j"),T(m.includes(f),`Invalid character ${h}("${f}") in readEmAsmArgs! Use only [${m}], and do not specify "v" for void return argument.`);var S=h!=105;S&=h!=112,o+=S&&o%8?4:0,Do.push(h==112?Ne[o>>2]:h==106?Te[o>>3]:h==105?_e[o>>2]:pe[o>>3]),o+=S?8:4}return Do},l0=(s,o,h)=>{var f=o0(o,h);return T(Gd.hasOwnProperty(s),`No EM_ASM constant found at address ${s}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Gd[s](...f)},c0=(s,o,h)=>l0(s,o,h),Ud=()=>2147483648,h0=()=>Ud(),u0=(s,o)=>(T(o,"alignment argument is required"),Math.ceil(s/o)*o),d0=s=>{var o=$e.buffer,h=(s-o.byteLength+65535)/65536|0;try{return $e.grow(h),Ue(),1}catch(f){I(`growMemory: Attempted to grow heap from ${o.byteLength} bytes to ${s} bytes, but got error: ${f}`)}},f0=s=>{var o=Ae.length;s>>>=0,T(s>o);var h=Ud();if(s>h)return I(`Cannot enlarge memory, requested ${s} bytes, but the limit is ${h} bytes!`),!1;for(var f=1;f<=4;f*=2){var m=o*(1+.2/f);m=Math.min(m,s+100663296);var S=Math.min(h,u0(Math.max(s,m),65536)),E=d0(S);if(E)return!0}return I(`Failed to grow the heap from ${o} bytes to ${S} bytes, not enough memory!`),!1},gh={},p0=()=>d||"./this.program",ia=()=>{if(!ia.strings){var s=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:p0()};for(var h in gh)gh[h]===void 0?delete o[h]:o[h]=gh[h];var f=[];for(var h in o)f.push(`${h}=${o[h]}`);ia.strings=f}return ia.strings},m0=(s,o)=>{var h=0,f=0;for(var m of ia()){var S=o+h;Ne[s+f>>2]=S,h+=Tr(m,S,1/0)+1,f+=4}return 0},g0=(s,o)=>{var h=ia();Ne[s>>2]=h.length;var f=0;for(var m of h)f+=tr(m)+1;return Ne[o>>2]=f,0},Od=0,Bd=()=>ae||Od>0,_0=s=>{b=s,Bd()||(t.onExit?.(s),D=!0),p(s,new Oe(s))},v0=(s,o)=>{if(b=s,kv(),Bd()&&!o){var h=`program exited (with status: ${s}), but keepRuntimeAlive() is set (counter=${Od}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;ze?.(h),I(h)}_0(s)},y0=v0;function x0(s){try{var o=st.getStreamFromFD(s);return w.close(o),0}catch(h){if(typeof w>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var S0=(s,o,h,f)=>{for(var m=0,S=0;S<h;S++){var E=Ne[o>>2],R=Ne[o+4>>2];o+=8;var U=w.read(s,qe,E,R,f);if(U<0)return-1;if(m+=U,U<R)break;typeof f<"u"&&(f+=U)}return m};function M0(s,o,h,f){try{var m=st.getStreamFromFD(s),S=S0(m,o,h);return Ne[f>>2]=S,0}catch(E){if(typeof w>"u"||E.name!=="ErrnoError")throw E;return E.errno}}function b0(s,o,h,f){o=mh(o);try{if(isNaN(o))return 61;var m=st.getStreamFromFD(s);return w.llseek(m,o,h),Te[f>>3]=BigInt(m.position),m.getdents&&o===0&&h===0&&(m.getdents=null),0}catch(S){if(typeof w>"u"||S.name!=="ErrnoError")throw S;return S.errno}}var w0=(s,o,h,f)=>{for(var m=0,S=0;S<h;S++){var E=Ne[o>>2],R=Ne[o+4>>2];o+=8;var U=w.write(s,qe,E,R,f);if(U<0)return-1;if(m+=U,U<R)break;typeof f<"u"&&(f+=U)}return m};function E0(s,o,h,f){try{var m=st.getStreamFromFD(s),S=w0(m,o,h);return Ne[f>>2]=S,0}catch(E){if(typeof w>"u"||E.name!=="ErrnoError")throw E;return E.errno}}var T0=s=>s,A0=s=>{var o=t["_"+s];return T(o,"Cannot call unknown function "+s+", make sure it is exported"),o},R0=(s,o)=>{T(s.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),qe.set(s,o)},Fo=s=>qd(s),C0=s=>{var o=tr(s)+1,h=Fo(o);return Tr(s,h,o),h},kd=(s,o,h,f,m)=>{var S={string:xe=>{var it=0;return xe!=null&&xe!==0&&(it=C0(xe)),it},array:xe=>{var it=Fo(xe.length);return R0(xe,it),it}};function E(xe){return o==="string"?at(xe):o==="boolean"?!!xe:xe}var R=A0(s),U=[],q=0;if(T(o!=="array",'Return type should not be "array".'),f)for(var j=0;j<f.length;j++){var re=S[h[j]];re?(q===0&&(q=Z()),U[j]=re(f[j])):U[j]=f[j]}var ue=R(...U);function de(xe){return q!==0&&Y(q),E(xe)}return ue=de(ue),ue},P0=(s,o,h,f)=>(...m)=>kd(s,o,h,m,f),I0=(...s)=>w.createPath(...s),L0=(...s)=>w.unlink(...s),D0=(...s)=>w.createLazyFile(...s),F0=(...s)=>w.createDevice(...s),N0=s=>No(s),U0=s=>xh(s),O0=s=>{var o=Z(),h=Fo(4),f=Fo(4);Jd(s,h,f);var m=Ne[h>>2],S=Ne[f>>2],E=at(m);ni(m);var R;return S&&(R=at(S),ni(S)),Y(o),[E,R]},zd=s=>O0(s);w.createPreloadedFile=ot,w.staticInit(),$m(),eg(),T(vi.length===10),t.noExitRuntime&&(ae=t.noExitRuntime),t.preloadPlugins&&(Ve=t.preloadPlugins),t.print&&(F=t.print),t.printErr&&(I=t.printErr),t.wasmBinary&&(O=t.wasmBinary),z0(),t.arguments&&(u=t.arguments),t.thisProgram&&(d=t.thisProgram),T(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),T(typeof t.read>"u","Module.read option was removed"),T(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),T(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),T(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),T(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),T(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),T(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),T(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),T(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=_t,t.removeRunDependency=Ut,t.ccall=kd,t.cwrap=P0,t.FS_createPreloadedFile=ot,t.FS_unlink=L0,t.FS_createPath=I0,t.FS_createDevice=F0,t.FS=w,t.FS_createDataFile=Ze,t.FS_createLazyFile=D0,t.MEMFS=W;var B0=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];B0.forEach(Xe);var k0=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];k0.forEach(ut),t.incrementExceptionRefcount=N0,t.decrementExceptionRefcount=U0,t.getExceptionMessage=zd;function z0(){me("fetchSettings")}var Gd={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(s){Object.defineProperty(t,s,{get:function(){return t["get_"+s]()},set:function(o){},enumerable:!0,configurable:!0})})}},Vd=K("___getTypeName"),_h=K("_malloc"),G0=K("___cxa_free_exception"),vh=K("_fflush"),ni=K("_free"),yh=K("_emscripten_stack_get_end"),V0=K("_emscripten_stack_get_base"),Hd=K("_strerror"),be=K("_setThrew"),Wd=K("__emscripten_tempret_set"),Xd=K("_emscripten_stack_init"),H0=K("_emscripten_stack_get_free"),$d=K("__emscripten_stack_restore"),qd=K("__emscripten_stack_alloc"),Yd=K("_emscripten_stack_get_current"),xh=K("___cxa_decrement_exception_refcount"),No=K("___cxa_increment_exception_refcount"),Jd=K("___get_exception_message"),Zd=K("___cxa_can_catch"),Kd=K("___cxa_get_exception_ptr");function W0(s){Vd=Rt("__getTypeName",1),_h=Rt("malloc",1),G0=Rt("__cxa_free_exception",1),vh=Rt("fflush",1),ni=Rt("free",1),yh=s.emscripten_stack_get_end,V0=s.emscripten_stack_get_base,Hd=Rt("strerror",1),be=Rt("setThrew",2),Wd=Rt("_emscripten_tempret_set",1),Xd=s.emscripten_stack_init,H0=s.emscripten_stack_get_free,$d=s._emscripten_stack_restore,qd=s._emscripten_stack_alloc,Yd=s.emscripten_stack_get_current,xh=Rt("__cxa_decrement_exception_refcount",1),No=Rt("__cxa_increment_exception_refcount",1),Jd=Rt("__get_exception_message",3),Zd=Rt("__cxa_can_catch",3),Kd=Rt("__cxa_get_exception_ptr",1)}var jd={__assert_fail:Qe,__cxa_begin_catch:Qt,__cxa_current_primary_exception:On,__cxa_end_catch:Js,__cxa_find_matching_catch_2:Oi,__cxa_find_matching_catch_3:Zs,__cxa_find_matching_catch_4:_o,__cxa_rethrow:Ks,__cxa_rethrow_primary_exception:es,__cxa_throw:vo,__cxa_uncaught_exceptions:yo,__resumeException:br,__syscall_dup3:fn,__syscall_fcntl64:Nt,__syscall_fstat64:Bi,__syscall_ioctl:pn,__syscall_lstat64:ts,__syscall_newfstatat:mi,__syscall_openat:ki,__syscall_stat64:It,_abort_js:rn,_embind_register_bigint:Om,_embind_register_bool:Bm,_embind_register_class:ng,_embind_register_class_class_function:ag,_embind_register_class_constructor:og,_embind_register_class_function:lg,_embind_register_class_property:cg,_embind_register_constant:hg,_embind_register_emval:Cd,_embind_register_enum:dg,_embind_register_enum_value:fg,_embind_register_float:mg,_embind_register_function:gg,_embind_register_integer:_g,_embind_register_memory_view:vg,_embind_register_optional:xg,_embind_register_std_string:Sg,_embind_register_std_wstring:Rg,_embind_register_user_type:Cg,_embind_register_void:Pg,_emscripten_throw_longjmp:Ig,_emval_as:Lg,_emval_as_int64:Dg,_emval_call:Fg,_emval_call_method:Ug,_emval_decref:fh,_emval_get_global:Og,_emval_get_method_caller:zg,_emval_get_property:Gg,_emval_incref:Vg,_emval_is_number:Hg,_emval_is_string:Wg,_emval_new_array:Xg,_emval_new_cstring:$g,_emval_run_destructors:qg,_emval_take_value:Yg,_emval_throw:Jg,_localtime_js:t0,_mktime_js:n0,_tzset_js:i0,clock_time_get:a0,emscripten_asm_const_int:c0,emscripten_date_now:Nd,emscripten_get_heap_max:h0,emscripten_get_now:Fd,emscripten_resize_heap:f0,environ_get:m0,environ_sizes_get:g0,exit:y0,fd_close:x0,fd_read:M0,fd_seek:b0,fd_write:E0,invoke_ddd:Tv,invoke_dddi:U_,invoke_dddidi:O_,invoke_ddidi:N_,invoke_di:B_,invoke_didd:gv,invoke_dii:T_,invoke_diii:s_,invoke_diiii:F_,invoke_diiiidd:L_,invoke_diiiidi:l_,invoke_diiiii:Q0,invoke_diiiiii:p_,invoke_diiiiiii:k_,invoke_diiiiiiiii:d_,invoke_diiiiiiiiiiii:f_,invoke_fiii:Nv,invoke_i:e_,invoke_id:Q_,invoke_ii:q0,invoke_iid:Z_,invoke_iidiii:b_,invoke_iidiiid:S_,invoke_iidiiiiidi:w_,invoke_iif:Cv,invoke_iii:X0,invoke_iiid:E_,invoke_iiididdddddd:M_,invoke_iiidiiiiiiii:x_,invoke_iiii:Z0,invoke_iiiidddiiiii:G_,invoke_iiiii:r_,invoke_iiiiid:pv,invoke_iiiiii:rv,invoke_iiiiiii:j_,invoke_iiiiiiii:J_,invoke_iiiiiiiidd:uv,invoke_iiiiiiiii:I_,invoke_iiiiiiiiid:Ev,invoke_iiiiiiiiii:nv,invoke_iiiiiiiiiidddiiiiiiiii:v_,invoke_iiiiiiiiiidddiiiiiiiiii:y_,invoke_iiiiiiiiiii:ev,invoke_iiiiiiiiiiii:Uv,invoke_iiiiiiiiiiiii:Fv,invoke_iiij:iv,invoke_iiji:tv,invoke_j:Lv,invoke_ji:wv,invoke_jiiii:sv,invoke_jij:yv,invoke_v:J0,invoke_vi:Y0,invoke_vid:K_,invoke_viddd:av,invoke_vidddd:ov,invoke_vidi:D_,invoke_vidiii:g_,invoke_vif:Pv,invoke_vii:j0,invoke_viid:C_,invoke_viiddii:z_,invoke_viidi:R_,invoke_viidii:o_,invoke_viidiii:q_,invoke_viidiiid:X_,invoke_viidiiiii:__,invoke_viidiiiiidi:Y_,invoke_viidiiiiiiii:m_,invoke_viii:$0,invoke_viiid:h_,invoke_viiidd:cv,invoke_viiidi:A_,invoke_viiididdddddd:$_,invoke_viiidiiiiiiii:W_,invoke_viiii:n_,invoke_viiiid:dv,invoke_viiiiddddii:fv,invoke_viiiidi:Av,invoke_viiiifi:Rv,invoke_viiiii:K0,invoke_viiiiid:c_,invoke_viiiiidd:mv,invoke_viiiiii:t_,invoke_viiiiiii:a_,invoke_viiiiiiii:P_,invoke_viiiiiiiii:hv,invoke_viiiiiiiiii:_v,invoke_viiiiiiiiiidddiiiiiiiii:V_,invoke_viiiiiiiiiidddiiiiiiiiii:H_,invoke_viiiiiiiiiiid:u_,invoke_viiiiiiiiiiii:Sv,invoke_viiiiiiiiiiiii:Mv,invoke_viiiiiiiiiiiiii:xv,invoke_viiiiiiiiiiiiiii:Ov,invoke_viiiiiiiiiiiiiiiiii:bv,invoke_viiij:i_,invoke_viij:Iv,invoke_viijii:Dv,invoke_vij:vv,invoke_vijji:lv,llvm_eh_typeid_for:T0},Ar=await Pe();function X0(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function $0(s,o,h,f){var m=Z();try{we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function q0(s,o){var h=Z();try{return we(s)(o)}catch(f){if(Y(h),!(f instanceof B))throw f;be(1,0)}}function Y0(s,o){var h=Z();try{we(s)(o)}catch(f){if(Y(h),!(f instanceof B))throw f;be(1,0)}}function J0(s){var o=Z();try{we(s)()}catch(h){if(Y(o),!(h instanceof B))throw h;be(1,0)}}function Z0(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function K0(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function j0(s,o,h){var f=Z();try{we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function Q0(s,o,h,f,m,S){var E=Z();try{return we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function e_(s){var o=Z();try{return we(s)()}catch(h){if(Y(o),!(h instanceof B))throw h;be(1,0)}}function t_(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function n_(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function i_(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function r_(s,o,h,f,m){var S=Z();try{return we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function s_(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function a_(s,o,h,f,m,S,E,R){var U=Z();try{we(s)(o,h,f,m,S,E,R)}catch(q){if(Y(U),!(q instanceof B))throw q;be(1,0)}}function o_(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function l_(s,o,h,f,m,S,E){var R=Z();try{return we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function c_(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function h_(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function u_(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function d_(s,o,h,f,m,S,E,R,U,q){var j=Z();try{return we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function f_(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function p_(s,o,h,f,m,S,E){var R=Z();try{return we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function m_(s,o,h,f,m,S,E,R,U,q,j,re){var ue=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re)}catch(de){if(Y(ue),!(de instanceof B))throw de;be(1,0)}}function g_(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function __(s,o,h,f,m,S,E,R,U){var q=Z();try{we(s)(o,h,f,m,S,E,R,U)}catch(j){if(Y(q),!(j instanceof B))throw j;be(1,0)}}function v_(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn){var vn=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn)}catch(Ht){if(Y(vn),!(Ht instanceof B))throw Ht;be(1,0)}}function y_(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn){var Ht=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn)}catch(yi){if(Y(Ht),!(yi instanceof B))throw yi;be(1,0)}}function x_(s,o,h,f,m,S,E,R,U,q,j,re){var ue=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re)}catch(de){if(Y(ue),!(de instanceof B))throw de;be(1,0)}}function S_(s,o,h,f,m,S,E){var R=Z();try{return we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function M_(s,o,h,f,m,S,E,R,U,q,j,re){var ue=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re)}catch(de){if(Y(ue),!(de instanceof B))throw de;be(1,0)}}function b_(s,o,h,f,m,S){var E=Z();try{return we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function w_(s,o,h,f,m,S,E,R,U,q){var j=Z();try{return we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function E_(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function T_(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function A_(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function R_(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function C_(s,o,h,f){var m=Z();try{we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function P_(s,o,h,f,m,S,E,R,U){var q=Z();try{we(s)(o,h,f,m,S,E,R,U)}catch(j){if(Y(q),!(j instanceof B))throw j;be(1,0)}}function I_(s,o,h,f,m,S,E,R,U){var q=Z();try{return we(s)(o,h,f,m,S,E,R,U)}catch(j){if(Y(q),!(j instanceof B))throw j;be(1,0)}}function L_(s,o,h,f,m,S,E){var R=Z();try{return we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function D_(s,o,h,f){var m=Z();try{we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function F_(s,o,h,f,m){var S=Z();try{return we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function N_(s,o,h,f,m){var S=Z();try{return we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function U_(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function O_(s,o,h,f,m,S){var E=Z();try{return we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function B_(s,o){var h=Z();try{return we(s)(o)}catch(f){if(Y(h),!(f instanceof B))throw f;be(1,0)}}function k_(s,o,h,f,m,S,E,R){var U=Z();try{return we(s)(o,h,f,m,S,E,R)}catch(q){if(Y(U),!(q instanceof B))throw q;be(1,0)}}function z_(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function G_(s,o,h,f,m,S,E,R,U,q,j,re){var ue=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re)}catch(de){if(Y(ue),!(de instanceof B))throw de;be(1,0)}}function V_(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn){var Ht=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn)}catch(yi){if(Y(Ht),!(yi instanceof B))throw yi;be(1,0)}}function H_(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn,Ht){var yi=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t,Lt,mn,tn,vn,Ht)}catch(ef){if(Y(yi),!(ef instanceof B))throw ef;be(1,0)}}function W_(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function X_(s,o,h,f,m,S,E,R){var U=Z();try{we(s)(o,h,f,m,S,E,R)}catch(q){if(Y(U),!(q instanceof B))throw q;be(1,0)}}function $_(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function q_(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function Y_(s,o,h,f,m,S,E,R,U,q,j){var re=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j)}catch(ue){if(Y(re),!(ue instanceof B))throw ue;be(1,0)}}function J_(s,o,h,f,m,S,E,R){var U=Z();try{return we(s)(o,h,f,m,S,E,R)}catch(q){if(Y(U),!(q instanceof B))throw q;be(1,0)}}function Z_(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function K_(s,o,h){var f=Z();try{we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function j_(s,o,h,f,m,S,E){var R=Z();try{return we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function Q_(s,o){var h=Z();try{return we(s)(o)}catch(f){if(Y(h),!(f instanceof B))throw f;be(1,0)}}function ev(s,o,h,f,m,S,E,R,U,q,j){var re=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j)}catch(ue){if(Y(re),!(ue instanceof B))throw ue;be(1,0)}}function tv(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function nv(s,o,h,f,m,S,E,R,U,q){var j=Z();try{return we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function iv(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function rv(s,o,h,f,m,S){var E=Z();try{return we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function sv(s,o,h,f,m){var S=Z();try{return we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;return be(1,0),0n}}function av(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function ov(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function lv(s,o,h,f,m){var S=Z();try{we(s)(o,h,f,m)}catch(E){if(Y(S),!(E instanceof B))throw E;be(1,0)}}function cv(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function hv(s,o,h,f,m,S,E,R,U,q){var j=Z();try{we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function uv(s,o,h,f,m,S,E,R,U,q){var j=Z();try{return we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function dv(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function fv(s,o,h,f,m,S,E,R,U,q,j){var re=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j)}catch(ue){if(Y(re),!(ue instanceof B))throw ue;be(1,0)}}function pv(s,o,h,f,m,S){var E=Z();try{return we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function mv(s,o,h,f,m,S,E,R){var U=Z();try{we(s)(o,h,f,m,S,E,R)}catch(q){if(Y(U),!(q instanceof B))throw q;be(1,0)}}function gv(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function _v(s,o,h,f,m,S,E,R,U,q,j){var re=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j)}catch(ue){if(Y(re),!(ue instanceof B))throw ue;be(1,0)}}function vv(s,o,h){var f=Z();try{we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function yv(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;return be(1,0),0n}}function xv(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe){var it=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe)}catch(xt){if(Y(it),!(xt instanceof B))throw xt;be(1,0)}}function Sv(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function Mv(s,o,h,f,m,S,E,R,U,q,j,re,ue,de){var xe=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de)}catch(it){if(Y(xe),!(it instanceof B))throw it;be(1,0)}}function bv(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t){var Lt=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it,xt,vt,$t)}catch(mn){if(Y(Lt),!(mn instanceof B))throw mn;be(1,0)}}function wv(s,o){var h=Z();try{return we(s)(o)}catch(f){if(Y(h),!(f instanceof B))throw f;return be(1,0),0n}}function Ev(s,o,h,f,m,S,E,R,U,q){var j=Z();try{return we(s)(o,h,f,m,S,E,R,U,q)}catch(re){if(Y(j),!(re instanceof B))throw re;be(1,0)}}function Tv(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function Av(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function Rv(s,o,h,f,m,S,E){var R=Z();try{we(s)(o,h,f,m,S,E)}catch(U){if(Y(R),!(U instanceof B))throw U;be(1,0)}}function Cv(s,o,h){var f=Z();try{return we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function Pv(s,o,h){var f=Z();try{we(s)(o,h)}catch(m){if(Y(f),!(m instanceof B))throw m;be(1,0)}}function Iv(s,o,h,f){var m=Z();try{we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function Lv(s){var o=Z();try{return we(s)()}catch(h){if(Y(o),!(h instanceof B))throw h;return be(1,0),0n}}function Dv(s,o,h,f,m,S){var E=Z();try{we(s)(o,h,f,m,S)}catch(R){if(Y(E),!(R instanceof B))throw R;be(1,0)}}function Fv(s,o,h,f,m,S,E,R,U,q,j,re,ue){var de=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re,ue)}catch(xe){if(Y(de),!(xe instanceof B))throw xe;be(1,0)}}function Nv(s,o,h,f){var m=Z();try{return we(s)(o,h,f)}catch(S){if(Y(m),!(S instanceof B))throw S;be(1,0)}}function Uv(s,o,h,f,m,S,E,R,U,q,j,re){var ue=Z();try{return we(s)(o,h,f,m,S,E,R,U,q,j,re)}catch(de){if(Y(ue),!(de instanceof B))throw de;be(1,0)}}function Ov(s,o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it){var xt=Z();try{we(s)(o,h,f,m,S,E,R,U,q,j,re,ue,de,xe,it)}catch(vt){if(Y(xt),!(vt instanceof B))throw vt;be(1,0)}}var Qd;function Bv(){Xd(),k()}function Sh(){if(gt>0){Et=Sh;return}if(Bv(),dt(),gt>0){Et=Sh;return}function s(){T(!Qd),Qd=!0,t.calledRun=!0,!D&&(et(),le?.(t),t.onRuntimeInitialized?.(),oe("onRuntimeInitialized"),T(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),St())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),s()},1)):s(),J()}function kv(){var s=F,o=I,h=!1;F=I=f=>{h=!0};try{vh(0),["stdout","stderr"].forEach(f=>{var m=w.analyzePath("/dev/"+f);if(m){var S=m.object,E=S.rdev,R=ne.ttys[E];R?.output?.length&&(h=!0)}})}catch{}F=s,I=o,h&&De("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function zv(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();oe("preInit")}zv(),Sh(),We?e=t:e=new Promise((s,o)=>{le=s,ze=o});for(let s of Object.keys(t))s in i||Object.defineProperty(i,s,{configurable:!0,get(){Me(`Access to module property ('${s}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),om=Vw;var Ni=i=>(+i).toFixed(4),Ln=["headL","headR","shL","shR","seat","handL","handR","kneeL","kneeR"];var lm={headL:[0,.05,.57],headR:[0,-.05,.57],shL:[0,.075,.44],shR:[0,-.075,.44],seat:[-.05,0,.3],handL:[.02,.13,.22],handR:[.02,-.13,.22],kneeL:[.035,.04,.15],kneeR:[.035,-.04,.15]},Zu=lm;function cm(){let i=(r,a,l)=>`<site name="${r}" pos="${Ni(a[0]-l[0])} ${Ni(a[1]-l[1])} ${Ni(a[2]-l[2])}" size=".004"/>`,e=(r,a)=>{let l=[0,a,.43];return`<body name="arm${r}" pos="0 ${Ni(a)} .15"><joint name="sh${r}y" axis="0 1 0" range="-170 60"/><joint name="sh${r}x" axis="1 0 0" range="${r==="L"?"-15 110":"-110 15"}"/><geom type="capsule" fromto="0 0 0 0 ${Ni(Math.sign(a)*.02)} -.10" size=".013" mass=".03"/>
    <body name="fore${r}" pos="0 ${Ni(Math.sign(a)*.02)} -.105"><joint name="el${r}" axis="0 1 0" range="-140 0"/><geom type="capsule" fromto="0 0 0 0 0 -.085" size=".011" mass=".022"/><geom name="hand${r}" type="sphere" pos="0 0 -.105" size=".018" mass=".025"/><site name="hand${r}" pos=".015 0 -.105" size=".004"/></body></body>`},t=(r,a)=>`<body name="leg${r}" pos="0 ${Ni(a)} -.02"><joint name="hip${r}y" axis="0 1 0" range="-110 35"/><joint name="hip${r}x" axis="1 0 0" range="-12 12"/><geom type="capsule" fromto="0 0 -.01 0 0 -.115" size=".018" mass=".06"/><site name="knee${r}" pos=".02 0 -.11" size=".004"/>
    <body name="shin${r}" pos="0 0 -.125"><joint name="kn${r}" axis="0 1 0" range="0 125"/><geom type="capsule" fromto="0 0 -.012 0 0 -.10" size=".014" mass=".045"/><geom name="foot${r}" type="box" pos=".018 0 -.122" size=".042 .02 .012" mass=".07"/></body></body>`,n=Ln.map((r,a)=>{let l=lm[r];return`<body name="w_${r}" pos="${Ni(l[0])} ${Ni(l[1]*1.5)} 1"><joint name="c_${r}" type="slide" axis="0 0 1" damping="6" range="-.6 .6"/><geom type="sphere" size=".008" mass=".05" contype="0" conaffinity="0"/><site name="t_${r}" size=".004"/></body>`}).join("");return`<mujoco><option timestep=".004" integrator="implicitfast" iterations="12" ls_iterations="12"/><default><joint damping=".004" armature=".00004"/><geom friction=".9 .02 .001" condim="3" contype="1" conaffinity="2" solref=".01 1"/></default><worldbody>
  <geom name="stage" type="plane" size="0 0 1" contype="2" conaffinity="1"/>
  <body name="bar" pos="0 0 0"><joint name="barx" type="slide" axis="1 0 0" damping="30"/><joint name="bary" type="slide" axis="0 1 0" damping="30"/><joint name="yaw" axis="0 0 1" damping="4"/><geom type="box" size=".05 .05 .01" pos="0 0 ${1+.1}" mass="1.5" contype="0" conaffinity="0"/>${n}</body>
  <body name="hips" pos="0 0 .285"><freejoint/><geom type="ellipsoid" size=".04 .055 .035" mass=".11"/><site name="seat" pos="-.045 0 .01" size=".004"/>
    <body name="chest" pos="0 0 .03"><joint name="wy" axis="0 1 0" range="-25 60"/><joint name="wx" axis="1 0 0" range="-20 20"/><joint name="wz" axis="0 0 1" range="-30 30"/><geom type="ellipsoid" pos="0 0 .075" size=".04 .062 .075" mass=".15"/><site name="shL" pos="0 .07 .14" size=".004"/><site name="shR" pos="0 -.07 .14" size=".004"/>
      ${e("L",.085).replace('pos="0 0.0850 .15"','pos="0 0.0850 .13"')}${e("R",-.085).replace('pos="0 -0.0850 .15"','pos="0 -0.0850 .13"')}
      <body name="head" pos="0 0 .165"><joint name="nky" axis="0 1 0" range="-35 45"/><joint name="nkx" axis="1 0 0" range="-25 25"/><joint name="nkz" axis="0 0 1" range="-50 50"/><geom type="ellipsoid" pos=".004 0 .055" size=".045 .042 .055" mass=".09"/><site name="headL" pos="0 .045 .065" size=".004"/><site name="headR" pos="0 -.045 .065" size=".004"/></body></body>
    ${t("L",.035)}${t("R",-.035)}</body></worldbody>
  <tendon>${Ln.map(r=>`<spatial name="${r}" limited="true" range="0 ${Ni(Xr[r])}" solreflimit=".012 1" solimplimit=".9 .98 .002"><site site="t_${r}"/><site site="${r}"/></spatial>`).join("")}</tendon>
  <actuator><position joint="barx" kp="900" dampratio="1"/><position joint="bary" kp="900" dampratio="1"/><position joint="yaw" kp="60" dampratio="1"/>${Ln.map(r=>`<position joint="c_${r}" kp="700" dampratio="1" ctrlrange="-.6 .6" forcerange="-40 40"/>`).join("")}</actuator></mujoco>`}var Xr=Object.fromEntries(Object.entries({headL:.945,headR:.945,shL:1.065,shR:1.065,seat:1.235,handL:1.27,handR:1.27,kneeL:1.375,kneeR:1.375}).map(([i,e])=>[i,e-(1.55-1)]));var $r=.004,ao=5,Vc=class{constructor(e){this.mj=e,this.m=e.MjModel.from_xml_string(cm()),this.d=new e.MjData(this.m);let t=n=>e.mj_name2id(this.m,e.mjtObj.mjOBJ_BODY.value,n);this.b=Object.fromEntries(["bar","hips","chest","head","armL","armR","foreL","foreR","legL","legR","shinL","shinR"].map(n=>[n,t(n)])),this.reset()}cut(e){let t=this.gone||[];this.gone=e,this.slack||={},Ln.forEach((n,r)=>{let a=t.includes(n)&&!e.includes(n);a&&(this.slack[n]=Math.max(0,this.d.ten_length[r]-Xr[n])+.02),this.m.tendon_range[r*2+1]=e.includes(n)?50:Xr[n]+(a?this.slack[n]:0)})}wind(){for(let e in this.slack){let t=Ln.indexOf(e),n=this.slack[e]=this.slack[e]-.35*$r;this.gone.includes(e)?delete this.slack[e]:(this.m.tendon_range[t*2+1]=Xr[e]+Math.max(0,n),n<=0&&delete this.slack[e])}}reset(){this.mj.mj_resetData(this.m,this.d),this.t=0,this.mj.mj_forward(this.m,this.d)}step(e){let t=this.d.ctrl;for(let n=0;n<12;n++)t[n]=e[n];for(let n=0;n<ao;n++)this.slack&&this.wind(),this.mj.mj_step(this.m,this.d);this.t+=$r*ao}tick(e){let t=this.d.ctrl;for(let n=0;n<12;n++)t[n]=e[n];this.slack&&this.wind(),this.mj.mj_step(this.m,this.d),this.t+=$r}pos(e){let t=this.b[e]*3;return[this.d.xpos[t],this.d.xpos[t+1],this.d.xpos[t+2]]}up(e){return this.d.xmat[this.b[e]*9+8]}fwd(e){let t=this.b[e]*9;return[this.d.xmat[t],this.d.xmat[t+3],this.d.xmat[t+6]]}free(){this.d.delete?.(),this.m.delete?.()}};var um=[.03,.03,.03,.04,.6,.03,.04,.8,.025,.6,.02,.8,.2,.05,.02,.03,.6,.05,.05,.04,.04],Hw=(i,e)=>{let t=Math.sin(i);return e?Math.max(0,t):t};function dm(i,e,t=1){let n=Math.min(2.2,Math.max(.5,i[12])),r=2*Math.PI*n*e,a=Math.min(1,e/.6),l=i[13]*t,c=new Array(12).fill(0),u=[0,Math.PI];c[0]=l*Math.max(0,e-.3)+a*i[14]*Math.sin(2*r+i[16]),c[1]=a*i[8]*Math.sin(r+i[9]),c[3]=c[4]=i[0]+a*i[10]*Math.sin(2*r+i[11]),c[5]=i[0]+i[1]*.5,c[6]=c[5],c[7]=i[0]+i[2]+0;for(let g of[0,1])c[10+g]=i[0]+i[5]+a*i[3]*Hw(r+u[g]+i[4],!0),c[8+g]=i[0]+i[15]+a*i[6]*(.5+.5*Math.sin(r+u[1-g]+i[7]));let[d=0,p=0,_=0,v=0]=i.slice(17);return c[3]+=_,c[4]-=_,c[5]+=d,c[6]-=d,c[7]+=v,c[10]+=p,c[11]-=p,c}var Hc=class{constructor(e,t=0){Object.assign(this,{st:e,x0:t,t:0,slip:0,air:0,steps:0,up:0,lag:0,hz:0,n:0,on:[1,1],prev:null})}see(e){let{st:t}=this;if(this.t+=e,this.t<1.2)return;this.n++;let n=hm(t,"shinL"),r=hm(t,"shinR"),a=t.pos("hips");this.up+=t.up("chest")*t.up("head"),this.hz+=a[2];let l=n[2]<.012,c=r[2]<.012;if(!l&&!c&&this.air++,this.prev){let[u,d]=this.prev;l&&(this.slip+=Math.hypot(n[0]-u[0],n[1]-u[1])),c&&(this.slip+=Math.hypot(r[0]-d[0],r[1]-d[1]))}l&&!this.on[0]&&n[0]>r[0]+.015&&this.steps++,c&&!this.on[1]&&r[0]>n[0]+.015&&this.steps++,this.on=[l,c],this.prev=[n,r],this.lag+=Math.abs(a[0]-t.pos("bar")[0])}result(){let e=Math.max(1,this.n),t={dist:this.st.pos("hips")[0]-this.x0,slip:this.slip,air:this.air/e,steps:this.steps,up:this.up/e,lag:this.lag/e,hips:this.hz/e};return isFinite(t.dist)?(t.score=4*Math.min(t.dist,1.1)-2.2*t.slip-2.5*t.air+.16*Math.min(t.steps,14)+1.5*t.up-2*t.lag-8*Math.max(0,.275-t.hips),t):{score:-99,...t}}},oo=6;var Wc=class{constructor(e={}){Object.assign(this,{x:0,v:0,kl:0,kr:0,lift:.096,speed:.25,rise:16,base:-.07,arm:.05,...e})}u(e,t,n){let r=Math.min(1,n*this.rise),a=this.base;this.kl+=((e?1:0)-this.kl)*r,this.kr+=((t?1:0)-this.kr)*r;let l=e!==t&&(e||t)?this.speed:0;return this.v+=(l-this.v)*Math.min(1,n*7),this.x+=this.v*n,[this.x,0,0,a,a,a,a,a,a+this.arm*this.kr,a+this.arm*this.kl,a+this.lift*this.kl,a+this.lift*this.kr]}};function hm(i,e){let t=i.b[e]*3,n=i.b[e]*9,r=i.d.xpos,a=i.d.xmat,l=[.018,0,-.134];return[0,1,2].map(c=>r[t+c]+a[n+3*c]*l[0]+a[n+3*c+1]*l[1]+a[n+3*c+2]*l[2])}var Xc=class{constructor(e,t,{pop:n=48,keep:r=10,rnd:a=Math.random,also:l=[]}={}){Object.assign(this,{also:l,mu:[...e],sig:[...t],sig0:t,pop:n,keep:r,rnd:a,g:0,best:{score:-1e9}})}n(){return Math.sqrt(-2*Math.log(1-this.rnd()))*Math.cos(6.28318*this.rnd())}ask(){return Array.from({length:this.pop},(e,t)=>t===0&&this.best.w?this.best.w:t===1?[...this.mu]:this.g===0&&this.also[t-2]?[...this.also[t-2]]:this.mu.map((n,r)=>n+this.sig[r]*this.n()))}tell(e){let{keep:t,sig0:n}=this,r=[...e].sort((a,l)=>l.score-a.score).slice(0,t);return this.mu=this.mu.map((a,l)=>r.reduce((c,u)=>c+u.w[l],0)/t),this.sig=this.sig.map((a,l)=>Math.max(n[l]*.06,.75*Math.sqrt(r.reduce((c,u)=>c+(u.w[l]-this.mu[l])**2,0)/t)+.23*a)),r[0].score>this.best.score&&(this.best=r[0]),this.g++,this.best}};var Ku=[-.055,0,0,0,0,0,0,0,0,0,0,0,.9,.03,0,0,0,0,0,0,0],fm=[.02,.02,.02,.06,1.6,.03,.05,1.6,.025,1.6,.015,1.6,.35,.12,.02,.02,1.6,.002,.002,.002,.002];function pm({pace:i,speed:e}){let t=[...Ku];return t[0]=-.07,t[3]=.1,t[6]=.05,t[7]=Math.PI/2,t[12]=Math.min(2.2,Math.max(.5,i)),t[13]=e,t}var mm={x:0,y:1,yaw:2,...Object.fromEntries(Ln.map((i,e)=>[i,e+3]))},gm={headL:-.058,headR:-.058,shL:-.045,shR:-.045,seat:-.04,handL:-.06,handR:-.06,kneeL:-.06,kneeR:-.06,x:0,y:0,yaw:0},_m={wave:[[0,{}],[.5,{handR:.34}],[.8,{handR:.22}],[1.1,{handR:.36,x:0}],[1.4,{handR:.22}],[1.7,{handR:.36,x:0}],[2,{handR:.22}],[2.6,{}]],bow:[[0,{}],[.9,{headL:-.24,headR:-.24,shL:-.17,shR:-.17,seat:0}],[1.7,{headL:-.25,headR:-.25,shL:-.17,shR:-.17,seat:0}],[2.7,{}]],sit:[[0,{}],[1,{headL:-.26,headR:-.26,shL:-.25,shR:-.25,seat:-.27,kneeL:-.02,kneeR:-.02}],[3,{headL:-.26,headR:-.26,shL:-.25,shR:-.25,seat:-.27,kneeL:-.02,kneeR:-.02}],[4.2,{}]],cheer:[[0,{}],[.4,{handL:.34,handR:.34}],[.6,{handL:.34,handR:.34,headL:.02,headR:.02,shL:.03,shR:.03,seat:.04,kneeL:.04,kneeR:.04}],[.85,{handL:.28,handR:.28}],[1.1,{handL:.34,handR:.34,headL:.02,headR:.02,shL:.03,shR:.03,seat:.04,kneeL:.04,kneeR:.04}],[1.35,{handL:.28,handR:.28}],[2,{}]],no:[[0,{}],[.3,{headL:-.03,headR:-.09,yaw:.25}],[.7,{headL:-.09,headR:-.03,yaw:-.25}],[1.1,{headL:-.03,headR:-.09,yaw:.25}],[1.5,{headL:-.09,headR:-.03,yaw:-.25}],[2,{}]],lookup:[[0,{}],[1.2,{headL:-.02,headR:-.02,shL:-.09,shR:-.09,seat:-.02,handL:.16,handR:.16}],[3.2,{headL:-.02,headR:-.02,shL:-.09,shR:-.09,seat:-.02,handL:.2,handR:.2}],[4.2,{}]]};function $c(i,e){let t=i[0],n=i[i.length-1];for(let d=0;d+1<i.length;d++)e>=i[d][0]&&e<i[d+1][0]&&(t=i[d],n=i[d+1]);e>=n[0]&&(t=n);let r=n===t?1:(e-t[0])/(n[0]-t[0]),a=r*r*(3-2*r),l={...gm,...t[1]},c={...gm,...n[1]},u=new Array(12);for(let d in mm)u[mm[d]]=l[d]+(c[d]-l[d])*a;return u}var vm=i=>i[i.length-1][0];var lo=new G;function jn(i,e,t,n,r,a){let l=2*Math.PI*r/4,c=Math.max(a-2*r,0),u=Math.PI/4;lo.copy(e),lo[n]=0,lo.normalize();let d=.5*l/(l+c),p=1-lo.angleTo(i)/u;return Math.sign(lo[t])===1?p*d:c/(l+c)+d+d*(1-p)}var pr=class i extends Ri{constructor(e=1,t=1,n=1,r=2,a=.1){let l=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},l===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let u=new G,d=new G,p=new G(e,t,n).divideScalar(2).subScalar(a),_=this.attributes.position.array,v=this.attributes.normal.array,g=this.attributes.uv.array,M=_.length/6,A=new G,x=.5/l;for(let y=0,L=0;y<_.length;y+=3,L+=2)switch(u.fromArray(_,y),d.copy(u),d.x-=Math.sign(d.x)*x,d.y-=Math.sign(d.y)*x,d.z-=Math.sign(d.z)*x,d.normalize(),_[y+0]=p.x*Math.sign(u.x)+d.x*a,_[y+1]=p.y*Math.sign(u.y)+d.y*a,_[y+2]=p.z*Math.sign(u.z)+d.z*a,v[y+0]=d.x,v[y+1]=d.y,v[y+2]=d.z,Math.floor(y/M)){case 0:A.set(1,0,0),g[L+0]=jn(A,d,"z","y",a,n),g[L+1]=1-jn(A,d,"y","z",a,t);break;case 1:A.set(-1,0,0),g[L+0]=1-jn(A,d,"z","y",a,n),g[L+1]=1-jn(A,d,"y","z",a,t);break;case 2:A.set(0,1,0),g[L+0]=1-jn(A,d,"x","z",a,e),g[L+1]=jn(A,d,"z","x",a,n);break;case 3:A.set(0,-1,0),g[L+0]=1-jn(A,d,"x","z",a,e),g[L+1]=1-jn(A,d,"z","x",a,n);break;case 4:A.set(0,0,1),g[L+0]=1-jn(A,d,"x","y",a,e),g[L+1]=1-jn(A,d,"y","x",a,t);break;case 5:A.set(0,0,-1),g[L+0]=jn(A,d,"x","y",a,e),g[L+1]=1-jn(A,d,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ge=10,ym=(i,e)=>new Ce(i*Ge,e*Ge),Dn=Ge,td=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new Ca(n);return r.colorSpace=Cn,r.anisotropy=8,r},ju=5,on=(i=0,e=1)=>(ju=ju*1664525+1013904223>>>0,i+(e-i)*ju/4294967296),Qu=(i,e,t=90)=>td(256,512,(n,r,a)=>{n.fillStyle=i,n.fillRect(0,0,r,a);for(let l=0;l<t;l++){n.strokeStyle=e,n.globalAlpha=on(.05,.28),n.lineWidth=on(.5,2.4);let c=on(0,r),u=on(2,9),d=on(0,6);n.beginPath();for(let p=0;p<=a;p+=16)n.lineTo(c+Math.sin(p/90+d)*u,p);n.stroke()}}),ed=(i,e)=>td(256,256,(t,n,r)=>{t.fillStyle=i,t.fillRect(0,0,n,r),t.fillStyle=e;for(let a=0;a<2600;a++)t.globalAlpha=on(.03,.12),t.fillRect(on(0,n),on(0,r),on(1,3),1)}),Qn=i=>new En({roughness:.62,...i});function xm(){let i=Qu("#e3b98a","#8a5530"),e=Qu("#7a4226","#2e150b",130);return{wood:Qn({map:i,roughness:.5}),coat:new Ps({map:ed("#f2b21b","#a96a00"),roughness:.42,clearcoat:.45,clearcoatRoughness:.38,side:Hn}),trim:Qn({color:"#b87a08",roughness:.5}),boot:new Ps({color:"#c8352b",roughness:.3,clearcoat:.8,clearcoatRoughness:.2}),sock:Qn({map:ed("#ece4d2","#8d8271")}),hair:Qn({map:Qu("#40231a","#120806",150),roughness:.55}),ink:Qn({color:"#1b1210",roughness:.25}),white:Qn({color:"#fbf5ea",roughness:.35}),cheek:Qn({color:"#e0745c",roughness:.7,transparent:!0,opacity:.55}),brass:Qn({color:"#d6a04a",metalness:.95,roughness:.26}),steel:Qn({color:"#9aa1ab",metalness:.95,roughness:.32}),iron:Qn({color:"#2c2b33",metalness:.7,roughness:.42}),body:Qn({map:e,roughness:.45}),lamp:new En({color:"#ffd9a0",emissive:"#ffb45a",emissiveIntensity:5}),eye:new En({color:"#7fe3ff",emissive:"#58cfff",emissiveIntensity:4})}}var nn=(i,e,t=0,n=0,r=0)=>{let a=new Gt(i,e);return a.position.set(t*Ge,n*Ge,r*Ge),a.castShadow=a.receiveShadow=!0,a},dn=(i,e,t,n,r,a=1,l=1,c=1)=>{let u=nn(new Cs(i*Ge,40,28),e,t,n,r);return u.scale.set(a,l,c),u},mr=(i,e,t=40)=>{let n=new Rs(new Ur(i.map(r=>ym(r[0],r[1]))).getPoints(48),t);return n.rotateX(Math.PI/2),nn(n,e)},Ws=(i,e,t,n,r=14)=>{let a=new G(...i).multiplyScalar(Ge),l=new G(...e).multiplyScalar(Ge),c=new Gt(new wn(t*Ge,t*Ge,a.distanceTo(l),r),n);return c.position.copy(a).lerp(l,.5),c.quaternion.setFromUnitVectors(new G(0,1,0),l.clone().sub(a).normalize()),c.castShadow=c.receiveShadow=!0,c},Sm=(i,e,t,n,r,a)=>nn(new Ci(i*Ge,e*Ge,12,28),t,n,r,a),co=(i,e,t,n,r)=>{let a=Sm(.005,.0013,e.brass,t,n,r+.003);a.rotation.y=Math.PI/2,i.add(a)};function Mm(i){let e={},t=n=>e[n]=new cn;{let n=t("hips");n.add(dn(.05,i.wood,0,0,0,.82,1.05,.72));for(let a of[0,1]){let l=[[.046,.03],[.056,0],[.07,-.035],[.084,-.072]],c=new Rs(l.map(d=>ym(...d)),40,a*Math.PI+.13,Math.PI-.2);c.rotateX(Math.PI/2);let u=nn(c,i.coat);u.scale.x=.86,n.add(u)}let r=nn(new Ci(.0838*Ge,.0026*Ge,8,60),i.trim,0,0,-.072);r.scale.x=.86,n.add(r),co(n,i,-.045,0,.012)}{let n=t("chest"),r=mr([[0,-.03],[.045,-.028],[.053,0],[.062,.05],[.066,.1],[.05,.135],[.026,.148],[0,.15]],i.coat);r.scale.x=.74,n.add(r);for(let[l,c]of[[.018,.0425],[.055,.0465],[.092,.0487]]){let u=nn(new wn(.0078*Ge,.0078*Ge,.005*Ge,26),i.ink,c,0,l);u.rotation.z=Math.PI/2,u.rotation.y=0,n.add(u)}for(let l of[1,-1]){let c=nn(new pr(.005*Ge,.03*Ge,.024*Ge,3,.002*Ge),i.trim,.042,l*.031,0);c.rotation.z=l*.4,n.add(c),co(n,i,0,l*.07,.137)}let a=nn(new Ci(.034*Ge,.009*Ge,12,40),i.coat,.002,0,.138);a.scale.set(.95,1.05,.8),n.add(a),n.add(Ws([0,0,.14],[0,0,.175],.013,i.wood))}{let n=t("head");n.add(dn(.05,i.wood,.004,0,.05,.92,.88,1.06)),n.add(dn(.0105,i.wood,.051,0,.046,1.15,.85,.85));for(let d of[1,-1]){n.add(dn(.0088,i.ink,.0435,d*.0175,.059,.6,.82,1.15)),n.add(dn(.0024,i.white,.0488,d*.0175+.0022,.0628));let p=dn(.0095,i.cheek,.0385,d*.0265,.036,.45,1,.8);p.castShadow=!1,n.add(p);let _=Ws([.0465,d*.011,.0755],[.043,d*.025,.0765],.0014,i.hair,8);n.add(_),n.add(dn(.007,i.wood,.002,d*.046,.048,.8,.5,1.1)),[[-.012,d*.044,.03],[-.016,d*.054,.008],[-.014,d*.058,-.014],[-.012,d*.059,-.034]].forEach((g,M)=>n.add(dn(.0125-M*.0017,i.hair,...g,1,.85,1.05))),n.add(dn(.0068,i.boot,-.011,d*.059,-.047,1,1,.6))}let r=(d,p)=>new G((.0045+.046*Math.sqrt(Math.max(0,1-(d/.044)**2-((p-.05)/.053)**2)))*Ge,d*Ge,p*Ge),a=Array.from({length:11},(d,p)=>{let _=(p/10-.5)*.021;return r(_,.0268+42*_*_)});n.add(new Gt(new za(new Es(a),24,.0013*Ge,8),i.boot));let l=nn(new Cs(.0525*Ge,40,24,0,6.283,0,1.9),i.hair,-.004,0,.052);l.geometry.rotateX(Math.PI/2),l.scale.set(.93,.92,1.05),l.rotation.y=-.55,n.add(l);let c=mr([[0,.052],[.02,.05],[.036,.038],[.046,.016],[.05,-.002],[.062,-.012],[.082,-.021],[.084,-.024],[.08,-.024],[.05,-.008],[.044,-.004]],i.coat,56);c.position.set(-.006*Ge,0,.083*Ge),c.rotation.y=-.13,n.add(c);let u=nn(new Ci(.0495*Ge,.0028*Ge,8,48),i.trim,-.0065,0,.085);u.rotation.y=-.13,n.add(u);for(let d of[1,-1])co(n,i,0,d*.046,.1);n.userData.hat=c}for(let[n,r]of[["L",1],["R",-1]]){{let a=t("arm"+n),l=mr([[0,.018],[.014,.014],[.019,0],[.0175,-.04],[.0205,-.09],[.0195,-.1],[0,-.098]],i.coat,28);l.rotation.x=r*.2,a.add(l)}{let a=t("fore"+n);a.add(dn(.0125,i.wood,0,0,0)),a.add(mr([[0,-.004],[.0165,-.008],[.018,-.03],[.0225,-.07],[.0205,-.074],[0,-.07]],i.coat,28));let l=nn(new Ci(.0215*Ge,.0024*Ge,8,30),i.trim,0,0,-.071);a.add(l),a.add(Ws([0,0,-.07],[0,0,-.092],.0085,i.wood)),a.add(dn(.0165,i.wood,.001,0,-.105,.72,.95,1.12));let c=dn(.0062,i.wood,.011,r*-.006,-.1,.8,.8,1.5);c.rotation.y=-.5,a.add(c),co(a,i,.013,0,-.103)}{let a=t("leg"+n);a.add(mr([[0,.012],[.014,.008],[.019,-.01],[.0165,-.06],[.0135,-.1],[.0155,-.113],[0,-.121]],i.wood,28)),co(a,i,.019,0,-.111)}{let a=t("shin"+n);a.add(dn(.0135,i.wood,0,0,0)),a.add(mr([[0,-.008],[.0135,-.014],[.0155,-.034],[.0145,-.05],[0,-.05]],i.sock,28)),a.add(mr([[0,-.042],[.0205,-.043],[.0215,-.05],[.0195,-.085],[.021,-.118],[0,-.122]],i.boot,32));let l=dn(.0235,i.boot,.03,0,-.121,1.22,.92,.62);a.add(l);let c=nn(new pr(.08*Ge,.043*Ge,.008*Ge,4,.0035*Ge),i.ink,.02,0,-.1305);a.add(c);let u=nn(new Ci(.0205*Ge,.0026*Ge,8,30),i.boot,0,0,-.044);a.add(u)}}return e}function bm(i,e,t){let n=new cn,r=new cn,a={};n.add(r);let l=t+.13,c=nn(new pr(.17*Ge,.4*Ge,.045*Ge,5,.018*Ge),i.body,0,0,l);r.add(c);for(let v of[-.2,.2]){let g=nn(new pr(.176*Ge,.018*Ge,.052*Ge,4,.006*Ge),i.brass,0,v*.93,l);r.add(g)}for(let v of[-1,1])for(let g of[-.15,-.05,.05,.15])r.add(dn(.0045,i.brass,v*.085,g,l));let u=nn(new wn(.03*Ge,.045*Ge,.07*Ge,32),i.iron,0,0,l+.05);u.rotation.x=Math.PI/2,r.add(u);let d=nn(new pr(.2*Ge,.12*Ge,.06*Ge,5,.02*Ge),i.body,0,0,l+.115);r.add(d);let p=new cn,_=nn(new wn(.034*Ge,.04*Ge,.05*Ge,36),i.brass,.1,0,l+.05);_.rotation.z=-Math.PI/2,_.rotation.y=0,p.add(_),p.add(dn(.027,i.eye,.122,0,l+.05,.55,1,1)),r.add(p);for(let v of[-.055,.055]){let g=nn(new wn(.03*Ge,.03*Ge,.022*Ge,32),i.steel,-.06,v,l+.16);r.add(g);let M=g.clone();M.position.x=.06*Ge,r.add(M),g.userData.wheel=M.userData.wheel=!0}for(let[v,g]of Object.entries(e)){let M=new cn;M.position.set(g[0]*Ge,g[1]*Ge,t*Ge),M.add(Ws([0,0,.012],[0,0,.34],.0048,i.brass)),M.add(dn(.0085,i.brass,0,0,.012));let A=Sm(.0062,.0017,i.brass,0,0,0);A.rotation.y=Math.PI/2,M.add(A),M.add(dn(.0078,i.boot,0,0,.345)),a[v]=M,r.add(M);let x=nn(new wn(.011*Ge,.012*Ge,.05*Ge,22),i.steel,g[0],g[1],l);x.rotation.x=Math.PI/2,r.add(x)}return{g:n,car:r,fingers:a}}function wm(i){let e=new cn,t=[],n=3.2,r=(l,c,u,d)=>{let p=new ka(l,{depth:.012*Ge,bevelEnabled:!1,curveSegments:20});p.rotateX(Math.PI/2);let _=new Gt(p,Qn({map:ed(c,"#00000055"),roughness:.95}));return _.castShadow=_.receiveShadow=!0,_},a=[["#3b4770","#4a5686","#55517f","#3f5a7c"],["#28335a","#303a66","#352f5e","#273f60"]];for(let[l,c]of[[0,.62],[1,1.05]])for(let u=0;u<8;u++){let d=on(.28,.36),p=l?on(.95,1.3):on(.55,.85),_=new Ts,v=u%4,g=Ge;if(_.moveTo(-d/2*g,0),_.lineTo(-d/2*g,p*g),v===0)_.lineTo(0,(p+.17)*g);else if(v===1)for(let x=0;x<4;x++){let y=-d/2+x*d/4;_.lineTo(y*g,(p+.05)*g),_.lineTo((y+d/8)*g,(p+.05)*g),_.lineTo((y+d/8)*g,p*g),_.lineTo((y+d/4)*g,p*g)}else v===2?_.absarc(0,p*g,d/2*g,Math.PI,0,!0):(_.lineTo(-.03*g,(p+.1)*g),_.lineTo(-.03*g,(p+.22)*g),_.lineTo(.03*g,(p+.22)*g),_.lineTo(.03*g,(p+.1)*g));_.lineTo(d/2*g,p*g),_.lineTo(d/2*g,0),_.closePath();let M=[];for(let x=0;x<3;x++)for(let y=0;y*.16+.22<p-.06;y++){let L=-d/2+(x+.5)*d/3,F=.2+y*.16,I=.032,O=.046,D=new Or;D.moveTo((L-I)*g,F*g),D.lineTo((L+I)*g,F*g),D.lineTo((L+I)*g,(F+O*1.7)*g),D.lineTo((L-I)*g,(F+O*1.7)*g),D.closePath(),_.holes.push(D),M.push([L,F+O*.85,I,O*.85])}let A=new cn;A.add(r(_,a[l][v]));for(let[x,y,L,F]of M){let I=on()<(l?.42:.55),O=new Gt(new Yi(L*2*g,F*2*g),new En({color:I?"#7a4a1c":"#141c38",emissive:I?["#ffa63d","#ff8f35","#ffc266"][Math.floor(on(0,3))]:"#000",emissiveIntensity:I?on(.32,.78):0,side:Hn}));O.rotation.x=Math.PI/2,O.position.set(x*g,.02*g,y*g),A.add(O)}A.position.set((u/8*n+(l?.2:0))*g,c*g,0),A.rotation.z=on(-.05,.05),A.userData.x=A.position.x,t.push(A),e.add(A)}for(let l=0;l<2;l++){let c=new cn,u=l*n/2+.55;c.add(Ws([0,0,0],[0,0,.62],.009,i.iron)),c.add(Ws([0,0,.62],[0,-.13,.67],.007,i.iron)),c.add(mr([[0,.05],[.026,.035],[.05,0],[.044,0],[0,.03]],i.iron).translateX(0)),c.children[2].position.set(0,-.14*Ww(),.635*Ge),c.add(dn(.024,i.lamp,0,-.14,.632)),c.add(nn(new wn(.03*Ge,.036*Ge,.03*Ge,24).rotateX(Math.PI/2),i.iron,0,0,.015)),c.position.set(u*Ge,.42*Ge,0),c.userData.x=c.position.x,c.userData.lamp=!0,t.push(c),e.add(c)}return{g:e,cards:t,loop:n*Ge}}var Ww=()=>Ge,Em=()=>td(1024,1024,(i,e,t)=>{for(let r=0;r<8;r++){let a=r*t/8;i.globalAlpha=1,i.fillStyle=["#6b4430","#744a33","#63402c","#7b5038"][r*5%4],i.fillRect(0,a,e,t/8);for(let c=0;c<34;c++){i.strokeStyle="#2b150c",i.globalAlpha=on(.05,.22),i.lineWidth=on(.6,2.2);let u=a+on(4,t/8-4),d=on(0,6),p=2*Math.PI/e;i.beginPath();for(let _=0;_<=e;_+=32)i.lineTo(_,u+Math.sin(_*p+d)*3);i.stroke()}i.globalAlpha=.9,i.fillStyle="#1c0d08",i.fillRect(0,a,e,3);let l=r*389%e;i.fillRect(l,a,3,t/8),i.globalAlpha=.8,i.fillStyle="#20100a";for(let[c,u]of[[14,24],[14,t/8-24],[-14,24],[-14,t/8-24]])i.beginPath(),i.arc((l+c+e)%e,a+u,4,0,7),i.fill()}});var ho=class{constructor(){let e=this.C=new AudioContext,t=this.out=e.createGain();t.gain.value=.55;let n=e.createDynamicsCompressor();t.connect(n).connect(e.destination);let r=e.sampleRate*1.6,a=e.createBuffer(2,r,e.sampleRate);for(let d=0;d<2;d++){let p=a.getChannelData(d);for(let _=0;_<r;_++)p[_]=(Math.random()*2-1)*(1-_/r)**3.2}this.room=e.createConvolver(),this.room.buffer=a;let l=e.createGain();l.gain.value=.28,this.room.connect(l).connect(t),this.next=e.currentTime+.3,this.i=0,this.play=0;let c=this.noise=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),u=c.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=Math.random()*2-1}tone(e,t,n,r=1.6){let a=this.C;for(let[l,c,u]of[[1,1,1],[3.98,.22,.4],[9.1,.07,.16]]){let d=a.createOscillator(),p=a.createGain();d.frequency.value=e*l,p.gain.setValueAtTime(0,t),p.gain.linearRampToValueAtTime(n*c,t+.003),p.gain.exponentialRampToValueAtTime(1e-4,t+r*u),d.connect(p),p.connect(this.out),p.connect(this.room),d.start(t),d.stop(t+r*u+.05)}}hit(e,t,n=.07){let r=this.C,a=r.currentTime,l=r.createBufferSource(),c=r.createBiquadFilter(),u=r.createGain();l.buffer=this.noise,c.type="bandpass",c.frequency.value=e,c.Q.value=3.2,u.gain.setValueAtTime(t,a),u.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c).connect(u),u.connect(this.out),u.connect(this.room),l.start(a),l.stop(a+n+.02)}foot(e){this.hit(520,Math.min(.9,e)),this.hit(1350,Math.min(.35,e*.4),.03)}snip(){this.hit(5200,.9,.05),setTimeout(()=>this.hit(3600,.8,.07),70),this.tone(740,this.C.currentTime+.1,.06,.9)}music(e,t=0){let n=this.C,r=.36,a={c:523.25,d:587.33,e:659.26,f:698.46,g:783.99,a:880,b:987.77,C:1046.5,G:392,A:440,F:349.23,E:329.63,D:293.66,B:246.94},l="e-gb a-g- e-d- c--- d-fa g-f- d-e- ---- e-gb C-b- a-g- f-e- d-f- e-d- c--- ----".replace(/ /g,""),c="C2.G...";for(this.next<n.currentTime&&(this.next=n.currentTime+.05);this.next<n.currentTime+.25;){let u=this.i%l.length,d=l[u],p=(u>>3)%8;if(e){a[d]&&!(t&&this.i*7%9<t)&&this.tone(a[d]*1,this.next,.1);let _=[a.A/2,a.E/2,a.F/2,a.G/2,a.A/2,a.F/2,a.D/2,a.E/2][p];u%4===0?this.tone(_,this.next,.085,1.2):u%2===0&&this.tone(_*(u%4===2?3:2),this.next,.03,.7)}this.next+=r*(.98+(u%2?.04:0)),this.i++}}step(){let e=[659.26,783.99,987.77,880,783.99,659.26,587.33,523.25,587.33,698.46,880,783.99,698.46,587.33,659.26],t=[220,329.63,349.23,392],n=this.k=(this.k??-1)+1,r=this.C.currentTime+.005;this.tone(e[n%e.length],r,.13),n%2===0&&this.tone(t[(n>>2)%4],r,.08,1.1)}};var yt=i=>document.querySelector(i),Kr=matchMedia("(pointer:coarse)").matches,Pm=matchMedia("(prefers-reduced-motion:reduce)").matches,fi=new Bc({canvas:yt("#gl"),antialias:!0,powerPreference:"high-performance"});fi.setPixelRatio(Math.min(devicePixelRatio,Kr?1.6:2));fi.shadowMap.enabled=!0;fi.shadowMap.type=ql;fi.toneMapping=qa;fi.toneMappingExposure=1.02;var Fn=new Fr;Fn.background=new ft("#1a2145");Fn.fog=new xa("#1a2145",27,62);Fn.environment=new zs(fi).fromScene(new Gc,.04).texture;Fn.environmentIntensity=.34;var ei=new yn(32,1,.1,120);ei.up.set(0,0,1);var Ys=xm(),fo=Mm(Ys),Xw=Object.fromEntries(Ln.map(i=>[i,[Zu[i][0],Zu[i][1]*1.5]])),$s=bm(Ys,Xw,1),po=wm(Ys);for(let i of Object.values(fo))Fn.add(i);Fn.add($s.g,po.g);var ji=new Ds("#ffe0ae",620,40,.34,.55,1.7);ji.castShadow=!0;ji.shadow.mapSize.set(Kr?1024:2048,Kr?1024:2048);ji.shadow.bias=-4e-4;ji.shadow.normalBias=.02;ji.shadow.radius=5;Fn.add(ji,ji.target);var Kc=new Xa("#8fb0ff",.9);Fn.add(Kc,Kc.target);var jc=new Ds("#9fc0ff",260,30,.5,.8,1.7);Fn.add(jc,jc.target);var GA=po.cards.filter(i=>i.userData.lamp).map(i=>{let e=new kr("#ffb765",9,7,1.8);return e.position.set(0,-1.7,6),i.add(e),i}),Qc=Em();Qc.wrapS=Qc.wrapT=vs;var od=new Gt(new Yi(80,64),new En({map:Qc,roughness:.5}));Qc.repeat.set(80/8,64/8);od.receiveShadow=!0;Fn.add(od);var go=new cn,Im=new Gt(new wn(1.5,1.5,.08,64),new En({color:"#fff0c9",emissive:"#ffe2a0",emissiveIntensity:.95}));Im.position.set(6.4,17,13.4);go.add(Im);go.add(...[0,1].map(i=>{let e=new Gt(new wn(.012,.012,14),Ys.steel);return e.rotation.x=Math.PI/2,e.position.set(6.4+(i?.7:-.7),17,21.6),e}));{let i=new xn,e=[],t=3,n=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<230;r++)e.push((n()-.5)*44,18.5,5+n()*17);i.setAttribute("position",new zt(e,3)),go.add(new Aa(i,new bs({color:"#ffeec4",size:.075,fog:!1})))}Fn.add(go);var ld=new cn;for(let i of[-.055,.055]){let e=new Gt(new wn(.1,.1,80,16),Ys.iron);e.rotation.z=Math.PI/2,e.position.set(0,i*Dn,(1+.32)*Dn),e.castShadow=!0,ld.add(e)}Fn.add(ld);var di=10,cd=Ln.length,vr=new Nr(new wn(.0085,.0085,1,5),new En({color:"#fff6e0",roughness:.6,emissive:"#fff0cc",emissiveIntensity:.28}),cd*di*2);vr.castShadow=!0;vr.frustumCulled=!1;Fn.add(vr);var Lm=new ft;for(let i=0;i<cd*di*2;i++)vr.setColorAt(i,Lm.set("#fff"));var Ee=window.__s={mode:"title",gone:[],w:null,tries:0,t:0,hist:[],shot:null,cam:ei,P:fo,W:Fn},ln,Ui,qc,Ki,yr=new Array(12).fill(0),VA=new Array(12).fill(0),sh={},uo=0,Yr=0,Zr=null,Jr=0,eh=new Array(12).fill(0),Un=null,qr=0;var xr=!1,rd=null,_n=(i,e="",t=0)=>{let n=yt("#say");n.replaceChildren(i,...e?[Object.assign(document.createElement("small"),{textContent:e})]:[]),n.classList.toggle("v",!!i),clearTimeout(_n.t),t&&(_n.t=setTimeout(()=>n.classList.remove("v"),t*1e3))},sd=[],$w=Math.max(2,Math.min(Kr?3:7,(navigator.hardwareConcurrency||4)-1)),qw=0,ad={};for(let i=0;i<$w;i++){let e=new Worker("worker.js",{type:"module"});e.onmessage=t=>{ad[t.data.id]?.(t.data.out),delete ad[t.data.id]},sd.push(e)}var Tm=i=>Promise.all(sd.map((e,t)=>{let n=i.filter((a,l)=>l%sd.length===t),r=++qw;return n.length?new Promise(a=>{ad[r]=a,e.postMessage({id:r,ws:n,gone:Ee.gone})}):[]})).then(e=>e.flat()),pi=i=>{eh=[...yr],Jr=0,Yr=0,uo=yr[0],Ee.mode=i},Yw={headL:"left head string",headR:"right head string",shL:"left shoulder string",shR:"right shoulder string",seat:"back string",handL:"left hand string",handR:"right hand string",kneeL:"left knee string",kneeR:"right knee string"};async function ah(i,e=!1){let t=Un={};Zr=null;let n=new Xc(i?Ku:e?pm(Ee.seen):Ee.w,i?fm:um,{pop:Kr?36:48,also:e?[Ee.w]:[]}),r=i?26:22;Ee.hist=[];let a=0;yt("#chart").classList.add("v"),yt("#walk").disabled=!0;let l=null;if(!i){let c=Ee.best?.score,[u]=await Tm([Ee.w]);if(Un!==t)return;l=u,e?_n("It watched you.",`You changed legs ${(Ee.seen.pace*2).toFixed(1)} times a second. It copies that rhythm and tries near it.`):_n(c-u.score>.25?"The old walk no longer fits.":"She hardly needed that one.",c-u.score>.25?"The hand starts trying again, from the walk it knows.":"The hand looks for a better walk anyway.")}for(;n.g<r&&Un===t&&!(e&&n.best.score>Ee.mine+.05);){let c=performance.now(),u=n.ask(),d=await Tm(u);if(Un!==t)return;let p=n.best.score,_=n.tell(d);a+=u.length,Ee.tries=a,Ee.hist.push(_.score),Ee.w=_.w,(_.score>p+.02||Ee.mode!=="walk")&&pi("walk"),yt("#n").textContent=a,yt("#st").textContent=`score ${_.score.toFixed(1)}: ${_.steps} steps, ${_.dist.toFixed(1)} m`;let v=Math.min(i?3:l.score,...Ee.hist)-.2,g=Math.max(...Ee.hist)+.3,M=i?Ee.hist:[l.score,...Ee.hist];yt("#chart path").setAttribute("d",M.map((x,y)=>`${y?"L":"M"}${(y/(r-(i?1:0))*300).toFixed(1)} ${(82-(x-v)/(g-v)*76).toFixed(1)}`).join("")),i&&(n.g===1&&_n("It knows nothing yet.",`It tries ${n.pop} ways of pulling, keeps the best ten, and tries again near those.`),n.g===10&&_n("Now it pulls one knee, then the other.","It gets points for real steps. It loses points when her feet slide or she hangs in the air."));let A=Pm?0:(i?1050:850)-(performance.now()-c);A>0&&await new Promise(x=>setTimeout(x,A))}if(Un===t){if(Un=null,Ee.best=n.best,yt("#walk").disabled=!1,yt("#walk").setAttribute("aria-pressed","true"),yt("#turn").disabled=!1,e){Ee.gone.length||(Ee.whole=Ee.w,Ee.wholeScore=n.best.score);let c=n.best.score,u=Ee.mine;_n(c>u+.05?`It passed you: ${c.toFixed(2)} to ${u.toFixed(2)}.`:`You still hold the record: ${u.toFixed(2)}.`,c>u+.05?`That took ${a.toLocaleString("en")} more tries. Your turn again?`:`It tried ${a.toLocaleString("en")} more times and got to ${c.toFixed(2)}.`,14)}else i?(Ee.race={hist:[...Ee.hist],pop:n.pop},Ee.whole=Ee.w,Ee.wholeScore=n.best.score,_n(`${a.toLocaleString("en")} tries later, she walks.`,"Ask her for something. Or cut a string, and see what the hand does.",12)):_n(`It found another way with ${Jw(9-Ee.gone.length)}.`,`Its score was ${l.score.toFixed(1)} after the cut and is ${n.best.score.toFixed(1)} now. Whole, she had ${Ee.wholeScore.toFixed(1)}.`,12);setTimeout(()=>Un||yt("#chart").classList.remove("v"),12e3)}}var Jw=i=>["no strings","one string","two strings","three strings","four strings","five strings","six strings","seven strings","eight strings","nine strings"][i];function Dm(i){if(!Ee.gone.includes(i)){if(Ee.gone.push(i),Ee.mine=void 0,ln.cut(Ee.gone),Ui?.snip(),navigator.vibrate?.(40),ih(!1),yt("#mend").hidden=!1,sh[i]=0,nh[i]=performance.now()/1e3,Un=null,yt("#turn").disabled=!0,["headL","headR","shL","shR"].every(e=>Ee.gone.includes(e))||Ee.gone.length>6){pi("rest"),yt("#walk").disabled=!0,yt("#walk").setAttribute("aria-pressed","false"),yt("#chart").classList.remove("v"),_n("There is too little left to hold her.","The hand waits. You can mend the strings.");return}_n(`You cut the ${Yw[i]}.`,"Can the old walk still work without it?"),setTimeout(()=>{Ee.gone.includes(i)&&!Un&&ah(!1)},1900)}}var Dt=null,Qi=[0,0];function hd(){Un||!Ee.best||(ih(!1),Zr=null,Dt={p:new Wc,J:null,t:0,n:0,over:!1},Ui&&(Ui.k=-1),Ee.you=Dt,Qi[0]=Qi[1]=0,document.body.classList.add("play"),yt("#chart").classList.remove("v"),document.body.classList.remove("over","won"),pi("play"),_n("Your turn to walk her.",Kr?"Hold one knee, then the other. You have six seconds, and they start when you do.":"Hold \u2190 for one knee, then \u2192 for the other. You have six seconds, and they start when you do."))}function qs(i,e){!Dt||Dt.over||Qi[i]===e||(Qi[i]=e,document.querySelectorAll(".pad")[i].classList.toggle("dn",!!e),e&&(!Dt.J&&Jr>=1&&(Dt.J=new Hc(ln,ln.pos("hips")[0]),_n("Left, right, left, right.")),Dt.J&&(Dt.k=(Dt.k||0)+1,Ui?.step())))}function Zw(){let i=Dt.J.result(),e=i.score.toFixed(2);Dt.over=!0,Dt.s=i,i.score<=Ee.mine||(Ee.seen={pace:Dt.k/2/oo,speed:i.dist/oo}),Qi[0]=Qi[1]=0,document.querySelectorAll(".pad").forEach(c=>c.classList.remove("dn")),yt("#time").style.transform="scaleX(0)",document.body.classList.add("over"),pi("rest"),yt("#walk").setAttribute("aria-pressed","false");let t=Math.max(Ee.mine??-99,i.score),n=Ee.mine!==void 0&&i.score>Ee.mine;Ee.mine=t;let r=Ee.gone.length?-1:Ee.race.hist.findIndex(c=>c>i.score),a=i.score>=Ee.best.score,l=i.steps<5?"Change legs more often: she took too few steps.":i.air>.45?"She hung in the air too long. Let each boot come down.":i.slip>.6?"Her boots slid. Try a quicker, even rhythm.":"Good rhythm.";document.body.classList.toggle("won",Ee.mine>Ee.best.score),_n(a?`You beat the robot: ${e} to ${Ee.best.score.toFixed(2)}.`:`You scored ${e}. The robot has ${Ee.best.score.toFixed(2)}.`,[`${i.steps} steps, ${i.dist.toFixed(1)} m.`,a?"Now it can practise and answer you, or you can go again.":l,r>=0&&!a?`It needed ${((r+1)*Ee.race.pop).toLocaleString("en")} tries to do better than you.`:"",n?"That is your best so far.":""].filter(Boolean).join(" "))}var ud=()=>{Dt=null,document.body.classList.remove("play","over","won"),yt("#time").style.transform="scaleX(0)",pi("walk"),yt("#walk").setAttribute("aria-pressed","true"),yt("#say").classList.remove("v")};yt("#turn").onclick=hd;yt("#again").onclick=hd;yt("#done").onclick=ud;yt("#rival").onclick=()=>{ud(),ah(!1,!0)};document.querySelectorAll(".pad").forEach((i,e)=>{i.onpointerdown=t=>{i.setPointerCapture(t.pointerId),qs(e,1)},i.onpointerup=i.onpointercancel=()=>qs(e,0),i.oncontextmenu=t=>t.preventDefault()});var th={ArrowLeft:0,a:0,A:0,ArrowRight:1,d:1,D:1};onkeydown=i=>{Dt&&i.key in th?(i.preventDefault(),qs(th[i.key],1)):Dt&&i.key==="Escape"&&ud()};onkeyup=i=>{i.key in th&&qs(th[i.key],0)};onblur=()=>{qs(0,0),qs(1,0)};var Kw=1.1,nh={},ih=i=>{xr=i,yt("#scissors").setAttribute("aria-pressed",i),document.body.style.cursor=i?"crosshair":"",i&&_n("Which one?","Tap a string to cut it.")};yt("#start").onclick=async()=>{ln&&(document.body.classList.add("on"),Ui||=new ho,Ui.C.resume(),Ee.start=performance.now(),ah(!0))};yt("#walk").onclick=()=>{Ee.mode==="walk"?(pi("rest"),yt("#walk").setAttribute("aria-pressed","false")):(pi("walk"),yt("#walk").setAttribute("aria-pressed","true"))};for(let i of document.querySelectorAll("[data-act]"))i.onclick=()=>{if(Un){_n("It is still rehearsing.","",3);return}Zr=_m[i.dataset.act],pi("act"),yt("#walk").setAttribute("aria-pressed","false"),yt("#say").classList.remove("v")};yt("#scissors").onclick=()=>{xr?(ih(!1),yt("#say").classList.remove("v")):ih(!0)};yt("#mend").onclick=()=>{Un=null,Ee.gone=[],Ee.mine=void 0,ln.cut([]),Ee.w=Ee.whole||Ee.w,Ee.best&&(Ee.best={...Ee.best,score:Ee.wholeScore}),pi("walk"),yt("#walk").disabled=!1,yt("#walk").setAttribute("aria-pressed","true"),yt("#mend").hidden=!0,yt("#turn").disabled=!Ee.best,yt("#chart").classList.remove("v"),_n("Nine strings again.","It still remembers the first walk.",6);for(let i in nh)delete nh[i]};var rh=new Array(cd).fill(0).map(()=>[new G,new G]),mo=new G,jw=new G;function Fm(i){let e=i.clientX,t=i.clientY,n=null,r=Kr?34:20;return Ln.forEach((a,l)=>{if(Ee.gone.includes(a))return;let c=x=>(mo.copy(x).project(ei),[(mo.x+1)/2*innerWidth,(1-mo.y)/2*innerHeight]),[u,d]=c(rh[l][0]),[p,_]=c(rh[l][1]),v=p-u,g=_-d,M=Math.max(0,Math.min(1,((e-u)*v+(t-d)*g)/(v*v+g*g))),A=Math.hypot(u+v*M-e,d+g*M-t);A<r&&(r=A,n=a)}),n}var Xn=null,Sr=fi.domElement,dd=-.02,fd=0;Sr.onpointerdown=i=>{if(!ln||Ee.mode==="title")return;let e=Dt?null:Fm(i);if(xr&&e)return Dm(e);Xn={n:xr?null:e,x:i.clientX,y:i.clientY,o:dd,t:fd},Sr.setPointerCapture(i.pointerId),e&&!xr&&Ui?.hit(300,.2)};Sr.onpointermove=i=>{Xn?.n?sh[Xn.n]=Math.max(-.25,Math.min(.3,(Xn.y-i.clientY)/innerHeight*.9)):Xn?(dd=Math.max(-.95,Math.min(.95,Xn.o-(i.clientX-Xn.x)/innerWidth*2.2)),fd=Math.max(-.1,Math.min(.5,Xn.t+(i.clientY-Xn.y)/innerHeight))):(rd=Dt?null:Fm(i),Sr.style.cursor=xr?"crosshair":rd?"ns-resize":"grab")};Sr.onpointerup=Sr.onpointercancel=()=>{Xn?.n&&(sh[Xn.n]=0),Xn=null};var Qw=new Kn,e1=new G(0,1,0),Am=new kt,t1=new G,gr=new G,_r=new G,Xs={shinL:1,shinR:1};function n1(i){Yr+=i,Jr=Math.min(1,Jr+i/.55);let e=Jr*Jr*(3-2*Jr),t;if(Ee.mode==="walk"&&Ee.w)t=dm(Ee.w,Yr),t[0]+=uo;else if(Ee.mode==="act"&&Zr)t=$c(Zr,Yr),t[0]+=uo,Yr>vm(Zr)+.2&&(pi("rest"),Zr=null);else if(Ee.mode==="play"&&Dt){if(t=Dt.p.u(Dt.J&&Qi[0],Dt.J&&Qi[1],i),t[0]+=uo,Dt.J){if(Dt.t+=i,++Dt.n%ao===0){let n=Dt.J.steps;Dt.J.see(i*ao),Dt.J.steps!==n&&_n(`${Dt.J.steps} step${Dt.J.steps>1?"s":""}`)}yt("#time").style.transform=`scaleX(${1-Dt.t/oo})`,Dt.t>=oo&&Zw()}}else if(t=$c([[0,{}]],0),t[0]=uo,Ee.mode==="title"&&!Pm){let n=Math.sin(Yr*.9);t[2]=.12*Math.sin(Yr*.45),t[9]+=.02+.02*n}Ee.mode!=="walk"&&Ee.mode!=="play"&&(t[2]-=Kw);for(let n=0;n<12;n++){let r=eh[n]+(t[n]-eh[n])*e;n>2&&(r+=sh[Ln[n-3]]||0,r=Math.max(-.5,Math.min(.5,r))),yr[n]+=(r-yr[n])*Math.min(1,i*60)}}function nd(i,e,t){let n=mo.copy(t).sub(e).length()||1e-4;Am.compose(jw.copy(e).lerp(t,.5),Qw.setFromUnitVectors(e1,mo.divideScalar(n)),t1.set(1,n,1)),vr.setMatrixAt(i,Am)}var i1=(i,e,t)=>{let n=Ki[i],r=ln.d.xpos,a=ln.d.xmat;return t.set(...[0,1,2].map(l=>(r[n*3+l]+a[n*9+3*l]*e[0]+a[n*9+3*l+1]*e[1]+a[n*9+3*l+2]*e[2])*Dn))},r1={headL:["head",[0,.045,.068]],headR:["head",[0,-.045,.068]],shL:["chest",[0,.07,.143]],shR:["chest",[0,-.07,.143]],seat:["hips",[-.045,0,.015]],handL:["foreL",[.015,0,-.1]],handR:["foreR",[.015,0,-.1]],kneeL:["legL",[.02,0,-.108]],kneeR:["legR",[.02,0,-.108]]};function s1(i){let e=ln.d.xquat,t=ln.d.xpos;for(let r in fo){let a=Ki[r];fo[r].position.set(t[a*3]*Dn,t[a*3+1]*Dn,t[a*3+2]*Dn),fo[r].quaternion.set(e[a*4+1],e[a*4+2],e[a*4+3],e[a*4])}let n=Ki.bar;$s.car.position.set(t[n*3]*Dn,t[n*3+1]*Dn,0),$s.car.quaternion.set(e[n*4+1],e[n*4+2],e[n*4+3],e[n*4]),Ln.forEach((r,a)=>{let l=Ki["w_"+r],[c,u]=r1[r];gr.set(t[l*3]*Dn,t[l*3+1]*Dn,t[l*3+2]*Dn),$s.fingers[r].position.z=t[l*3+2]*Dn,i1(c,u,_r),rh[a][0].copy(gr),rh[a][1].copy(_r);let d=a*di*2,p=Ee.gone.includes(r)?i-nh[r]:-1,_=r===rd||r===Xn?.n?xr?"#ff5a4a":"#7fe3ff":xr?"#ffb3a8":"#ffffff";for(let M=0;M<di*2;M++)vr.setColorAt(d+M,Lm.set(_));let v=new G,g=new G;if(p<0){let M=Math.max(0,Xr[r]*Dn-gr.distanceTo(_r)),A=Math.sqrt(M*gr.distanceTo(_r)*.16),x=Math.sign(u[1]||-1)*.5;for(let y=0;y<di*2;y++){let L=F=>{let I=F?g:v,O=(y+F)/(di*2),D=4*O*(1-O)*A;return I.copy(gr).lerp(_r,O),I.y+=D*x,I.x-=D*.55,I};nd(d+y,L(0),L(1))}}else{let M=Math.exp(-p*1.5)*1.1,A=Math.sin(p*7)*M;for(let y=0;y<di;y++){let L=F=>{let I=F?g:v,O=(y+F)/di;return I.set(gr.x+A*O*O*.9+Math.sin(O*9)*.05*O,gr.y+Math.cos(O*7)*.06*O,gr.z-O*4.2*(1-M*.35))};nd(d+y,L(0),L(1))}let x=u[1]?Math.sign(u[1]):0;for(let y=0;y<di;y++){let L=F=>{let I=F?g:v,O=(y+F)/di,D=Math.min(1,p*2.2);return I.set(_r.x-.5*O*(x?.3:1)+Math.sin(O*8)*.05,_r.y+x*(.55*Math.sin(Math.min(1,O*2.2)*1.57)),Math.max(.03,_r.z+(1-D)*O*3+D*(.18*Math.sin(Math.min(1,O*3)*3.14)-O*1.9)))};nd(d+di+y,L(0),L(1))}}}),vr.instanceMatrix.needsUpdate=vr.instanceColor.needsUpdate=!0}var Rm=0,Yc=0,An=0,Jc=24,Zc=0,id=new G;function Nm(i){requestAnimationFrame(Nm);let e=i/1e3,t=Math.min(.05,e-Rm||.016);Rm=e;let n=innerWidth,r=innerHeight;if((Sr.width!==Math.floor(n*fi.getPixelRatio())||Sr.height!==Math.floor(r*fi.getPixelRatio()))&&fi.setSize(n,r,!1),ei.aspect=n/r,!ln)return;Yc+=Ee.freeze?0:t;let a=0;for(;Yc>=$r&&a++<14;)n1($r),ln.tick(yr),Yc-=$r;a>=14&&(Yc=0);for(let g of["shinL","shinR"]){let M=ln.d.xpos[Ki[g]*3+2],A=ln.d.xmat,x=Ki[g]*9,y=M+A[x+6]*.018-A[x+8]*.134;y<.008&&Xs[g]>.014&&Ui?.foot(Math.min(.8,Xs[g+"h"]*9||.3)),Xs[g+"h"]=y<.008?0:Math.max(Xs[g+"h"]||0,y),Xs[g]=y<.008?0:Math.max(Xs[g],y)}s1(e),Ui?.music(Ee.mode==="walk"&&!Un,Ee.gone.length);let l=ln.d.xpos[Ki.hips*3]*Dn;An+=(l-An)*Math.min(1,t*3);for(let g of po.cards)g.position.x=g.userData.x+Math.round((An-g.userData.x)/po.loop)*po.loop;od.position.x=Math.round(An/8)*8,ld.position.x=An,go.position.x=An;for(let g of $s.car.children)g.userData.wheel&&(g.rotation.y=-$s.car.position.x/.3);ji.position.set(An-5,-13,19),ji.target.position.set(An,0,2.2),Kc.position.set(An+6,-8,12),Kc.target.position.set(An,0,2),jc.position.set(An+5,9,15),jc.target.position.set(An,0,3.5),Ys.eye.emissiveIntensity=Un?3.2+1.8*Math.sin(e*9):4;let c=Ee.mode==="title",u=ei.aspect<.8;qr+=((c?1:0)-qr)*Math.min(1,t*1.6);let d=u?1.5:1,p=dd+(c?.16*Math.sin(e*.22):0);Zc+=((Dt&&!Dt.over?1:0)-Zc)*Math.min(1,t*2.2),Jc=20.5*d*(1-qr*.15)*(1-Zc*(u?.2:.3));let _=(u?6.2:6.25)-Zc*(u?1.1:1.75),v=u?0:-qr*3.4;id.set(An+v,0,u?_+.1-qr*1.1:_-.3-qr*1.2),ei.position.set(An+v+Math.sin(p)*Jc*.98,-Math.cos(p)*Jc,_-1.2+fd*Jc*.6-qr*1.2),ei.fov=40,Ee.shot&&(ei.position.set(An+Ee.shot.p[0],Ee.shot.p[1],Ee.shot.p[2]),id.set(An+Ee.shot.l[0],Ee.shot.l[1],Ee.shot.l[2]),ei.fov=Ee.shot.fov||32),ei.lookAt(id),ei.updateProjectionMatrix(),fi.render(Fn,ei)}om({locateFile:i=>i}).then(i=>{qc=i,ln=new Vc(qc),Ee.st=ln,Ki={...ln.b};for(let t of Ln)Ki["w_"+t]=qc.mj_name2id(ln.m,qc.mjtObj.mjOBJ_BODY.value,"w_"+t);let e=$c([[0,{}]],0);yr.splice(0,12,...e),eh=[...e];for(let t=0;t<500;t++)ln.tick(yr);Ee.ready=!0,Ee.cut=Dm,Ee.rehearse=ah,Ee.change=pi,Ee.turn=hd,Ee.sound=()=>Ui||=new ho,Ee.keys=Qi,Ee.u=yr,requestAnimationFrame(Nm)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
