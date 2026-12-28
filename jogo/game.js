(()=>{var Fu=0,cc=1,Uu=2;var ha=1,Ou=2,Fr=3,Ws=0,wi=1,vi=2,rr=0,Ur=1,uc=2,hc=3,dc=4,Pi=5;var As=100,Bu=101,zu=102,Hu=103,Vu=104,Oi=200,si=201,ku=202,Gu=203,fc=204,qi=205,Wu=206,qu=207,Fo=208,Xu=209,Yu=210,Zu=211,Ku=212,$u=213,Ju=214,no=0,io=1,so=2,zs=3,ro=4,ao=5,oo=6,lo=7,pc=0,Qu=1,ju=2,Xi=0,mc=1,gc=2,xc=3,vc=4,_c=5,yc=6,Mc=7;var bc=300,Rs=301,qs=302,da=303,fa=304,er=1e3,Fi=1001,co=1002,$n=1003,Uo=1004;var Sc=1005;var ni=1006,eh=1007;var _i=1008;var Si=1009,Ec=1010,Tc=1011,Or=1012,Oo=1013,Ii=1014,Yi=1015,Ai=1016,Bo=1017,zo=1018,ar=1020,wc=35902,Ac=35899,Rc=1021,Cc=1022,Bi=1023,cs=1026,fs=1027,pa=1028,Ho=1029,Xs=1030,Vo=1031;var ko=1033,ma=33776,ga=33777,xa=33778,va=33779,Go=35840,Wo=35841,qo=35842,Xo=35843,Yo=36196,Zo=37492,Ko=37496,$o=37488,Jo=37489,_a=37490,Qo=37491,jo=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,ul=37819,hl=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,xl=36284,ya=36285,vl=36286;var Kr=2300,uo=2301,eo=2302,nc=2303,ic=2400,sc=2401,rc=2402;var th=3200;var Pc=0,nh=1,ts="",ui="srgb",tr="srgb-linear",$r="linear",Wn="srgb";var to=7680;var ih=519,sh=512,rh=513,ah=514,Ic=515,oh=516,lh=517,Lc=518,Nc=519,ch=35044,Dc=35048;var ns="300 es",Hi=2e3,Jr=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Td={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Td.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){let i=Qr("canvas");return i.style.display="block",i}var ru={},Ar=null;function Fc(...i){let e="THREE."+i.shift();Ar?Ar("log",e,...i):console.log(e,...i)}function hh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function sn(...i){i=hh(i);let e="THREE."+i.shift();if(Ar)Ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function on(...i){i=hh(i);let e="THREE."+i.shift();if(Ar)Ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){let e=i.join(" ");e in ru||(ru[e]=!0,sn(...i))}function dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fh={[no]:no,[so]:oo,[ro]:ro,[zs]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:zs},us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,ho=180/Math.PI;function Ma(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]+"-"+Mi[e&255]+Mi[e>>8&255]+"-"+Mi[e>>16&15|64]+Mi[e>>24&255]+"-"+Mi[t&63|128]+Mi[t>>8&255]+"-"+Mi[t>>16&255]+Mi[t>>24&255]+Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]).toLowerCase()}function Pn(i,e,t){return Math.max(e,Math.min(t,i))}function Ad(i,e){return(i%e+e)%e}function Nl(i,e,t){return(1-t)*i+t*e}function _l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Jt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],u=r[a+0],x=r[a+1],y=r[a+2],b=r[a+3];if(g!==b||l!==u||c!==x||h!==y){let v=l*u+c*x+h*y+g*b;v<0&&(u=-u,x=-x,y=-y,b=-b,v=-v);let p=1-o;if(v<.9995){let S=Math.acos(v),I=Math.sin(S);p=Math.sin(p*S)/I,o=Math.sin(o*S)/I,l=l*p+u*o,c=c*p+x*o,h=h*p+y*o,g=g*p+b*o}else{l=l*p+u*o,c=c*p+x*o,h=h*p+y*o,g=g*p+b*o;let S=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=S,c*=S,h*=S,g*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],u=r[a+1],x=r[a+2],y=r[a+3];return e[t]=o*y+h*g+l*x-c*u,e[t+1]=l*y+h*u+c*g-o*x,e[t+2]=c*y+h*x+o*u-l*g,e[t+3]=h*y-o*g-l*u-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),u=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*h*g+c*x*y,this._y=c*x*g-u*h*y,this._z=c*h*y+u*x*g,this._w=c*h*g-u*x*y;break;case"YXZ":this._x=u*h*g+c*x*y,this._y=c*x*g-u*h*y,this._z=c*h*y-u*x*g,this._w=c*h*g+u*x*y;break;case"ZXY":this._x=u*h*g-c*x*y,this._y=c*x*g+u*h*y,this._z=c*h*y+u*x*g,this._w=c*h*g-u*x*y;break;case"ZYX":this._x=u*h*g-c*x*y,this._y=c*x*g+u*h*y,this._z=c*h*y-u*x*g,this._w=c*h*g+u*x*y;break;case"YZX":this._x=u*h*g+c*x*y,this._y=c*x*g+u*h*y,this._z=c*h*y-u*x*g,this._w=c*h*g-u*x*y;break;case"XZY":this._x=u*h*g-c*x*y,this._y=c*x*g-u*h*y,this._z=c*h*y+u*x*g,this._w=c*h*g+u*x*y;break;default:sn("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],u=n+o+g;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new ae,au=new qn,hn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],u=n[2],x=n[5],y=n[8],b=s[0],v=s[3],p=s[6],S=s[1],I=s[4],w=s[7],L=s[2],T=s[5],f=s[8];return r[0]=a*b+o*S+l*L,r[3]=a*v+o*I+l*T,r[6]=a*p+o*w+l*f,r[1]=c*b+h*S+g*L,r[4]=c*v+h*I+g*T,r[7]=c*p+h*w+g*f,r[2]=u*b+x*S+y*L,r[5]=u*v+x*I+y*T,r[8]=u*p+x*w+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,u=o*l-h*r,x=c*r-a*l,y=t*g+n*u+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return e[0]=g*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=x*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new hn,ou=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Wn&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Wn&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Wn,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}var Cn=Pd();function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Qr("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return sn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Id=0,Rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(sn("Texture: Unable to serialize Texture."),{})}var Ld=0,Ol=new ae,gi=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=ni,a=_i,o=Bi,l=Si,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ma(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){sn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){sn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=bc;gi.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],u=l[1],x=l[5],y=l[9],b=l[2],v=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(c+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,w=(x+1)/2,L=(p+1)/2,T=(h+u)/4,f=(g+b)/4,E=(y+v)/4;return I>w&&I>L?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=f/n):w>L?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=E/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=f/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(v-y)/S,this.y=(g-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+x+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pn(this.x,e.x,t.x),this.y=Pn(this.y,e.y,t.y),this.z=Pn(this.z,e.z,t.z),this.w=Pn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pn(this.x,e,t),this.y=Pn(this.y,e,t),this.z=Pn(this.z,e,t),this.w=Pn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nr=class extends gi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,g,u,x,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,u,x,y,b,v)}set(e,t,n,s,r,a,o,l,c,h,g,u,x,y,b,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=g,p[14]=u,p[3]=x,p[7]=y,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*h,x=a*g,y=o*h,b=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=x+y*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=y+x*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,x=l*g,y=c*h,b=c*g;t[0]=u+b*o,t[4]=y*o-x,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=x*o-y,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,x=l*g,y=c*h,b=c*g;t[0]=u-b*o,t[4]=-a*g,t[8]=y+x*o,t[1]=x+y*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,x=a*g,y=o*h,b=o*g;t[0]=l*h,t[4]=y*c-x,t[8]=u*c+b,t[1]=l*g,t[5]=b*c+u,t[9]=x*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,x=a*c,y=o*l,b=o*c;t[0]=l*h,t[4]=b-u*g,t[8]=y*g+x,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=x*g+y,t[10]=u-b*g}else if(e.order==="XZY"){let u=a*l,x=a*c,y=o*l,b=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=u*g+b,t[5]=a*h,t[9]=x*g-y,t[2]=y*g-x,t[6]=o*h,t[10]=b*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Dd)}lookAt(e,t,n){let s=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Fs.crossVectors(n,Ni),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Fs.crossVectors(n,Ni)),Fs.normalize(),Ta.crossVectors(Ni,Fs),s[0]=Fs.x,s[4]=Ta.x,s[8]=Ni.x,s[1]=Fs.y,s[5]=Ta.y,s[9]=Ni.y,s[2]=Fs.z,s[6]=Ta.z,s[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],u=n[9],x=n[13],y=n[2],b=n[6],v=n[10],p=n[14],S=n[3],I=n[7],w=n[11],L=n[15],T=s[0],f=s[4],E=s[8],q=s[12],O=s[1],B=s[5],X=s[9],F=s[13],Q=s[2],D=s[6],V=s[10],Y=s[14],oe=s[3],Z=s[7],se=s[11],Le=s[15];return r[0]=a*T+o*O+l*Q+c*oe,r[4]=a*f+o*B+l*D+c*Z,r[8]=a*E+o*X+l*V+c*se,r[12]=a*q+o*F+l*Y+c*Le,r[1]=h*T+g*O+u*Q+x*oe,r[5]=h*f+g*B+u*D+x*Z,r[9]=h*E+g*X+u*V+x*se,r[13]=h*q+g*F+u*Y+x*Le,r[2]=y*T+b*O+v*Q+p*oe,r[6]=y*f+b*B+v*D+p*Z,r[10]=y*E+b*X+v*V+p*se,r[14]=y*q+b*F+v*Y+p*Le,r[3]=S*T+I*O+w*Q+L*oe,r[7]=S*f+I*B+w*D+L*Z,r[11]=S*E+I*X+w*V+L*se,r[15]=S*q+I*F+w*Y+L*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],u=e[10],x=e[14],y=e[3],b=e[7],v=e[11],p=e[15],S=l*x-c*u,I=o*x-c*g,w=o*u-l*g,L=a*x-c*h,T=a*u-l*h,f=a*g-o*h;return t*(b*S-v*I+p*w)-n*(y*S-v*L+p*T)+s*(y*I-b*L+p*f)-r*(y*w-b*T+v*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],u=e[10],x=e[11],y=e[12],b=e[13],v=e[14],p=e[15],S=t*o-n*a,I=t*l-s*a,w=t*c-r*a,L=n*l-s*o,T=n*c-r*o,f=s*c-r*l,E=h*b-g*y,q=h*v-u*y,O=h*p-x*y,B=g*v-u*b,X=g*p-x*b,F=u*p-x*v,Q=S*F-I*X+w*B+L*O-T*q+f*E;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/Q;return e[0]=(o*F-l*X+c*B)*D,e[1]=(s*X-n*F-r*B)*D,e[2]=(b*f-v*T+p*L)*D,e[3]=(u*T-g*f-x*L)*D,e[4]=(l*O-a*F-c*q)*D,e[5]=(t*F-s*O+r*q)*D,e[6]=(v*w-y*f-p*I)*D,e[7]=(h*f-u*w+x*I)*D,e[8]=(a*X-o*O+c*E)*D,e[9]=(n*O-t*X-r*E)*D,e[10]=(y*T-b*w+p*S)*D,e[11]=(g*w-h*T-x*S)*D,e[12]=(o*q-a*B-l*E)*D,e[13]=(t*B-n*q+s*E)*D,e[14]=(b*I-y*L-v*S)*D,e[15]=(h*L-g*I+u*S)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,u=r*c,x=r*h,y=r*g,b=a*h,v=a*g,p=o*g,S=l*c,I=l*h,w=l*g,L=n.x,T=n.y,f=n.z;return s[0]=(1-(b+p))*L,s[1]=(x+w)*L,s[2]=(y-I)*L,s[3]=0,s[4]=(x-w)*T,s[5]=(1-(u+p))*T,s[6]=(v+S)*T,s[7]=0,s[8]=(y+I)*f,s[9]=(v-S)*f,s[10]=(1-(u+b))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ki.copy(this);let c=1/a,h=1/o,g=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=g,Ki.elements[9]*=g,Ki.elements[10]*=g,t.setFromRotationMatrix(Ki),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Hi,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),x=(n+s)/(n-s),y,b;if(l)y=r/(a-r),b=a*r/(a-r);else if(o===Hi)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Jr)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hi,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),x=-(n+s)/(n-s),y,b;if(l)y=1/(a-r),b=a/(a-r);else if(o===Hi)y=-2/(a-r),b=-(a+r)/(a-r);else if(o===Jr)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new ae,Ki=new ut,Nd=new ae(0,0,0),Dd=new ae(1,1,1),Fs=new ae,Ta=new ae,Ni=new ae,cu=new ut,uu=new qn,hs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],u=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:sn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,hu=new ae,mr=new qn,vs=new ut,wa=new ae,Wr=new ae,Ud=new ae,Od=new qn,du=new ae(1,0,0),fu=new ae(0,1,0),pu=new ae(0,0,1),mu={type:"added"},Bd={type:"removed"},gr={type:"childadded",child:null},Bl={type:"childremoved",child:null},zl=!0,Hl=!0,Vi=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new hs,n=new qn,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new hn}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(pu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(Wr,wa,this.up):vs.lookAt(wa,Wr,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(vs),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(on("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mu),gr.child=e,this.dispatchEvent(gr),gr.child=null):on("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bd),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mu),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),u=a(e.skeletons),x=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=e}};Vi.DEFAULT_UP=new ae(0,1,0);var Yn=class extends Vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let v=t.getJointPose(b,n),p=this._getHandJoint(c,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=h.position.distanceTo(g.position),x=.02,y=.005;c.inputState.pinching&&u>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Nn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Cn.workingColorSpace){if(e=Ad(e,1),t=Pn(t,0,1),n=Pn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vl(a,r,e+1/3),this.g=Vl(a,r,e),this.b=Vl(a,r,e-1/3)}return Cn.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function n(r){r!==void 0&&parseFloat(r)<1&&sn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:sn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);sn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):sn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return Cn.workingToColorSpace(bi.copy(this),e),Math.round(Pn(bi.r*255,0,255))*65536+Math.round(Pn(bi.g*255,0,255))*256+Math.round(Pn(bi.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(bi.copy(this),t);let n=bi.r,s=bi.g,r=bi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ui){Cn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,s=bi.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ks),$i.s===0&&($i.h=Ks.h),Ks.s===0&&(Ks.h=$i.h);let n=Nl($i.h,Ks.h,t),s=Nl($i.s,Ks.s,t),r=Nl($i.l,Ks.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new Nn;Nn.NAMES=ph;var ki=class extends Vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new ae,_s=new ae,kl=new ae,ys=new ae,xr=new ae,vr=new ae,gu=new ae,Gl=new ae,Wl=new ae,ql=new ae,Xl=new tn,Yl=new tn,Zl=new tn,ta=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ji.subVectors(s,t),_s.subVectors(n,t),kl.subVectors(e,t);let a=Ji.dot(Ji),o=Ji.dot(_s),l=Ji.dot(kl),c=_s.dot(_s),h=_s.dot(kl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,x=(c*l-o*h)*u,y=(a*h-o*l)*u;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xl.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),Xl.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xl,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(e,t,n,s){return Ji.subVectors(n,t),_s.subVectors(e,t),Ji.cross(_s).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Ji.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,n),vr.subVectors(r,n),Gl.subVectors(e,n);let l=xr.dot(Gl),c=vr.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,s);let h=xr.dot(Wl),g=vr.dot(Wl);if(h>=0&&g<=h)return t.copy(s);let u=l*g-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(xr,a);ql.subVectors(e,r);let x=xr.dot(ql),y=vr.dot(ql);if(y>=0&&x<=y)return t.copy(r);let b=x*c-l*y;if(b<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(vr,o);let v=h*y-x*g;if(v<=0&&g-h>=0&&x-y>=0)return gu.subVectors(r,s),o=(g-h)/(g-h+(x-y)),t.copy(s).addScaledVector(gu,o);let p=1/(v+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(xr,a).addScaledVector(vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hs=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),Ra.subVectors(this.max,qr),_r.subVectors(e.a,qr),yr.subVectors(e.b,qr),Mr.subVectors(e.c,qr),!Kl(Hd,_r,yr,Mr,Ra)))return!1;Us.subVectors(yr,_r),Os.subVectors(Mr,yr),$s.subVectors(_r,Mr);let t=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-$s.z,$s.y,Us.z,0,-Us.x,Os.z,0,-Os.x,$s.z,0,-$s.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-$s.y,$s.x,0];return Kl(t,_r,yr,Mr,Ra)?(Ca.crossVectors(Us,Os),t=[Ca.x,Ca.y,Ca.z],Kl(t,_r,yr,Mr,Ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Qi=new ae,Aa=new Hs,_r=new ae,yr=new ae,Mr=new ae,Us=new ae,Os=new ae,$s=new ae,qr=new ae,Ra=new ae,Ca=new ae,Js=new ae,Hd=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Js.fromArray(i,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ci=new ae,Pa=new Jt,Vd=0,Ft=class extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cd(e,this.array)}};var na=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var On=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new Hs,Xr=new ae,$l=new ae,Gi=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add($l)),this.expandByPoint(Xr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gd=0,zi=new ut,Jl=new Vi,br=new ae,Di=new Hs,Yr=new Hs,as=new ae,Ia=new ae,La=new ae,Xn=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new hn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,n){return zi.makeTranslation(e,t,n),this.applyMatrix4(zi),this}scale(e,t,n){return zi.makeScale(e,t,n),this.applyMatrix4(zi),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new On(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&sn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){on("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Di.min),La.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){on("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(Di.min,Yr.min),La.addVectors(Di.max,Yr.max),Di.expandByPoint(Ia),Di.expandByPoint(La)):(Di.expandByPoint(Yr.min),Di.expandByPoint(Yr.max))}Di.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)as.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(as));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)as.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),as.add(br)),s=Math.max(s,n.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&on('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){on("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new ae,l[q]=new ae;let h=new ae,g=new ae,u=new ae,x=new Jt,y=new Jt,b=new Jt,v=new ae,p=new ae;function S(q,O,B){c[q]=c[O]=c[B]=1,h.fromBufferAttribute(n,q),g.fromBufferAttribute(n,O),u.fromBufferAttribute(n,B),x.fromBufferAttribute(r,q),y.fromBufferAttribute(r,O),b.fromBufferAttribute(r,B),g.sub(h),u.sub(h),y.sub(x),b.sub(x);let X=1/(y.x*b.y-b.x*y.y);isFinite(X)&&(v.copy(g).multiplyScalar(b.y).addScaledVector(u,-y.y).multiplyScalar(X),p.copy(u).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(X),o[q].add(v),o[O].add(v),o[B].add(v),l[q].add(p),l[O].add(p),l[B].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let q=0,O=I.length;q<O;++q){let B=I[q],X=B.start,F=B.count;for(let Q=X,D=Math.min(e.count,X+F);Q<D;Q+=3)S(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let w=new ae,L=new ae,T=new ae,f=new ae;function E(q){T.fromBufferAttribute(s,q),f.copy(T);let O=o[q];w.copy(O),w.sub(T.multiplyScalar(T.dot(O))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),L.crossVectors(f,O);let X=L.dot(l[q])<0?-1:1;a.setXYZW(q,w.x,w.y,w.z,X)}for(let q=0,O=n.count;q<O;++q)c[q]&&E(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,x=n.count;u<x;u++)n.setXYZ(u,0,0,0);let s=new ae,r=new ae,a=new ae,o=new ae,l=new ae,c=new ae,h=new ae,g=new ae;if(e)for(let u=0,x=e.count;u<x;u+=3){let y=e.getX(u+0),b=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,v),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,x=t.count;u<x;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)as.fromBufferAttribute(e,t),as.normalize(),e.setXYZ(t,as.x,as.y,as.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,u=new c.constructor(l.length*h),x=0,y=0;for(let b=0,v=l.length;b<v;b++){o.isInterleavedBufferAttribute?x=l[b]*o.data.stride+o.offset:x=l[b]*h;for(let p=0;p<h;p++)u[y++]=c[x++]}return new Ft(u,h,g)}if(this.index===null)return sn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let u=c[h],x=e(u,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,u=c.length;g<u;g++){let x=c[g];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let u=0,x=g.length;u<x;u++)h.push(g[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new ae,Wd=new ae,qd=new hn,ji=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(Wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xd=0,Es=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ma(),this.name="",this.type="Material",this.blending=Ur,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=qi,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nn(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){sn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){sn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ji().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bs=new ae,jl=new ae,Na=new ae,Da=new ae,Pr=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Da.dot(this.direction),l=-Da.dot(Na),c=Da.lengthSq(),h=Math.abs(1-a*a),g,u,x,y;if(h>0)if(g=a*l-o,u=a*o-l,y=r*h,g>=0)if(u>=-y)if(u<=y){let b=1/h;g*=b,u*=b,x=g*(g+a*u+2*o)+u*(a*g+u+2*l)+c}else u=r,g=Math.max(0,-(a*u+o)),x=-g*g+u*(u+2*l)+c;else u=-r,g=Math.max(0,-(a*u+o)),x=-g*g+u*(u+2*l)+c;else u<=-y?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+u*(u+2*l)+c):u<=y?(g=0,u=Math.min(Math.max(-r,-l),r),x=u*(u+2*l)+c):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+u*(u+2*l)+c);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),x=-g*g+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(jl).addScaledVector(Na,u),x}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-u.z)*g,l=(e.max.z-u.z)*g):(o=(e.max.z-u.z)*g,l=(e.min.z-u.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,u=e.y-a.y,x=e.z-a.z,y=t.x-a.x,b=t.y-a.y,v=t.z-a.z,p=n.x-a.x,S=n.y-a.y,I=n.z-a.z,w=Math.abs(l),L=Math.abs(c),T=Math.abs(h),f,E,q,O,B,X,F,Q,D,V,Y,oe;if(w>=L&&w>=T?(q=l,X=g,D=y,oe=p,l>=0?(f=c,E=h,O=u,B=x,F=b,Q=v,V=S,Y=I):(f=h,E=c,O=x,B=u,F=v,Q=b,V=I,Y=S)):L>=T?(q=c,X=u,D=b,oe=S,c>=0?(f=h,E=l,O=x,B=g,F=v,Q=y,V=I,Y=p):(f=l,E=h,O=g,B=x,F=y,Q=v,V=p,Y=I)):(q=h,X=x,D=v,oe=I,h>=0?(f=l,E=c,O=g,B=u,F=y,Q=b,V=p,Y=S):(f=c,E=l,O=u,B=g,F=b,Q=y,V=S,Y=p)),q===0)return null;let Z=f/q,se=E/q,Le=1/q,ye=O-Z*X,Me=B-se*X,J=F-Z*D,We=Q-se*D,De=V-Z*oe,Ge=Y-se*oe,Be=De*We-Ge*J,yt=ye*Ge-Me*De,Kt=J*Me-We*ye;if(s){if(Be<0||yt<0||Kt<0)return null}else if((Be<0||yt<0||Kt<0)&&(Be>0||yt>0||Kt>0))return null;let xt=Be+yt+Kt;if(xt===0)return null;let Ut=Le*(Be*X+yt*D+Kt*oe);return(xt>0?Ut<0:Ut>0)?null:this.at(Ut/xt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xu=new ut,Qs=new Pr,Fa=new Gi,vu=new ae,Ua=new ae,Oa=new ae,Ba=new ae,_u=new ae,yu=new ae,Mu=new ae,za=new Jt,Ha=new Jt,Va=new Jt,ec=new tn,ka=new tn,bu=new ae,Ga=new ae,bn=class extends Vi{constructor(e=new Xn,t=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ka.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(ec.fromBufferAttribute(a[c],t),o?ka.addScaledVector(ec,g):ka.addScaledVector(ec.sub(n),g))}n.add(ka)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Fa.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Fa,vu)===null||Qs.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(xu.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(xu),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,u=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let v=u[y],p=a[v.materialIndex],S=Math.max(v.start,x.start),I=Math.min(o.count,Math.min(v.start+v.count,x.start+x.count));for(let w=S,L=I;w<L;w+=3){let T=o.getX(w),f=o.getX(w+1),E=o.getX(w+2);s=Wa(this,p,e,n,c,h,g,T,f,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(o.count,x.start+x.count);for(let v=y,p=b;v<p;v+=3){let S=o.getX(v),I=o.getX(v+1),w=o.getX(v+2);s=Wa(this,a,e,n,c,h,g,S,I,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let v=u[y],p=a[v.materialIndex],S=Math.max(v.start,x.start),I=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let w=S,L=I;w<L;w+=3){let T=w,f=w+1,E=w+2;s=Wa(this,p,e,n,c,h,g,T,f,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let v=y,p=b;v<p;v+=3){let S=v,I=v+1,w=v+2;s=Wa(this,a,e,n,c,h,g,S,I,w),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Yd(i,e,t,n,s,r,a,o){let l;if(e.side===wi?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ws,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ua),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let h=Yd(i,e,t,n,Ua,Oa,Ba,bu);if(h){let g=new ae;ta.getBarycoord(bu,Ua,Oa,Ba,g),s&&(i.getVertexAttribute("uv",o,za),i.getVertexAttribute("uv",l,Ha),i.getVertexAttribute("uv",c,Va),h.uv=new Jt().addScaledVector(za,g.x).addScaledVector(Ha,g.y).addScaledVector(Va,g.z)),r&&(i.getVertexAttribute("uv1",o,za),i.getVertexAttribute("uv1",l,Ha),i.getVertexAttribute("uv1",c,Va),h.uv1=new Jt().addScaledVector(za,g.x).addScaledVector(Ha,g.y).addScaledVector(Va,g.z)),a&&(i.getVertexAttribute("normal",o,_u),i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,Mu),h.normal=new ae().addScaledVector(_u,g.x).addScaledVector(yu,g.y).addScaledVector(Mu,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new ae,materialIndex:0};ta.getNormal(Ua,Oa,Ba,u.normal),h.face=u,h.barycoord=g}return h}var ir=class extends gi{constructor(e=null,t=1,n=1,s,r,a,o,l,c=$n,h=$n,g,u){super(null,a,o,l,c,h,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var js=new Gi,Zd=new Jt(.5,.5),qa=new ae,Ts=class{constructor(e=new ji,t=new ji,n=new ji,s=new ji,r=new ji,a=new ji){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],u=r[6],x=r[7],y=r[8],b=r[9],v=r[10],p=r[11],S=r[12],I=r[13],w=r[14],L=r[15];if(s[0].setComponents(c-a,x-h,p-y,L-S).normalize(),s[1].setComponents(c+a,x+h,p+y,L+S).normalize(),s[2].setComponents(c+o,x+g,p+b,L+I).normalize(),s[3].setComponents(c-o,x-g,p-b,L-I).normalize(),n)s[4].setComponents(l,u,v,w).normalize(),s[5].setComponents(c-l,x-u,p-v,L-w).normalize();else if(s[4].setComponents(c-l,x-u,p-v,L-w).normalize(),t===Hi)s[5].setComponents(c+l,x+u,p+v,L+w).normalize();else if(t===Jr)s[5].setComponents(l,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Zd.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new ut,go=class i{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ir=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xo=new ae,vo=new ae,Eu=new ut,Zr=new Pr,Xa=new Gi,tc=new ae,Tu=new ae,_o=class extends Vi{constructor(e=new Xn,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xo.fromBufferAttribute(t,s-1),vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xo.distanceTo(vo);e.setAttribute("lineDistance",new On(n,1))}else sn("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Eu.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(Eu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),y=Math.min(h.count,a.start+a.count);for(let b=x,v=y-1;b<v;b+=c){let p=h.getX(b),S=h.getX(b+1),I=Ya(this,e,Zr,l,p,S,b);I&&t.push(I)}if(this.isLineLoop){let b=h.getX(y-1),v=h.getX(x),p=Ya(this,e,Zr,l,b,v,y-1);p&&t.push(p)}}else{let x=Math.max(0,a.start),y=Math.min(u.count,a.start+a.count);for(let b=x,v=y-1;b<v;b+=c){let p=Ya(this,e,Zr,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Ya(this,e,Zr,l,y-1,x,y-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),vo.fromBufferAttribute(o,r),t.distanceSqToSegment(xo,vo,tc,Tu)>n)return;tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tc);if(!(c<e.near||c>e.far))return{distance:c,point:Tu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wu=new ae,Au=new ae,sa=class extends _o{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wu.fromBufferAttribute(t,s),Au.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wu.distanceTo(Au);e.setAttribute("lineDistance",new On(n,1))}else sn("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ru=new ut,ac=new Pr,Za=new Gi,Ka=new ae,Lr=class extends Vi{constructor(e=new Xn,t=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Ru.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Ru);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let y=u,b=x;y<b;y++){let v=c.getX(y);Ka.fromBufferAttribute(g,v),Cu(Ka,v,l,s,e,t,this)}}else{let u=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let y=u,b=x;y<b;y++)Ka.fromBufferAttribute(g,y),Cu(Ka,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cu(i,e,t,n,s,r,a){let o=ac.distanceSqToPoint(i);if(o<t){let l=new ae;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends gi{constructor(e=[],t=Rs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sr=class extends gi{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends gi{constructor(e,t,n=Ii,s,r,a,o=$n,l=$n,c,h=cs,g=1){if(h!==cs&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends Wi{constructor(e,t=Ii,n=Rs,s,r,a=$n,o=$n,l,c=cs){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nr=class i extends Xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],u=0,x=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new On(c,3)),this.setAttribute("normal",new On(h,3)),this.setAttribute("uv",new On(g,2));function y(b,v,p,S,I,w,L,T,f,E,q){let O=w/f,B=L/E,X=w/2,F=L/2,Q=T/2,D=f+1,V=E+1,Y=0,oe=0,Z=new ae;for(let se=0;se<V;se++){let Le=se*B-F;for(let ye=0;ye<D;ye++){let Me=ye*O-X;Z[b]=Me*S,Z[v]=Le*I,Z[p]=Q,c.push(Z.x,Z.y,Z.z),Z[b]=0,Z[v]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),g.push(ye/f),g.push(1-se/E),Y+=1}}for(let se=0;se<E;se++)for(let Le=0;Le<f;Le++){let ye=u+Le+D*se,Me=u+Le+D*(se+1),J=u+(Le+1)+D*(se+1),We=u+(Le+1)+D*se;l.push(ye,Me,We),l.push(Me,J,We),oe+=6}o.addGroup(x,oe,q),x+=oe,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ws=class i extends Xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,u=t/l,x=[],y=[],b=[],v=[];for(let p=0;p<h;p++){let S=p*u-a;for(let I=0;I<c;I++){let w=I*g-r;y.push(w,-S,0),b.push(0,0,1),v.push(I/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let I=S+c*p,w=S+c*(p+1),L=S+1+c*(p+1),T=S+1+c*p;x.push(I,w,T),x.push(w,L,T)}this.setIndex(x),this.setAttribute("position",new On(y,3)),this.setAttribute("normal",new On(b,3)),this.setAttribute("uv",new On(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var la=class i extends Xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],g=new ae,u=new ae,x=[],y=[],b=[],v=[];for(let p=0;p<=n;p++){let S=[],I=p/n,w=a+I*o,L=e*Math.cos(w),T=Math.sqrt(e*e-L*L),f=0;p===0&&a===0?f=.5/t:p===n&&l===Math.PI&&(f=-.5/t);for(let E=0;E<=t;E++){let q=E/t,O=s+q*r;g.x=-T*Math.cos(O),g.y=L,g.z=T*Math.sin(O),y.push(g.x,g.y,g.z),u.copy(g).normalize(),b.push(u.x,u.y,u.z),v.push(q+f,1-I),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let I=h[p][S+1],w=h[p][S],L=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&x.push(I,w,T),(p!==n-1||l<Math.PI)&&x.push(w,L,T)}this.setIndex(x),this.setAttribute("position",new On(y,3)),this.setAttribute("normal",new On(b,3)),this.setAttribute("uv",new On(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pu(s))s.isRenderTargetTexture?(sn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ei(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Cn.workingColorSpace}var mh={clone:or,merge:Ei},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Nn().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new hn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bo=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=e,o=2*t-n;break;case rc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=e,l=2*n-t;break;case rc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),b=y*y,v=b*y,p=-u*v+2*u*b-u*y,S=(1+u)*v+(-1.5-2*u)*b+(-.5+u)*y+1,I=(-1-x)*v+(1.5+x)*b+.5*y,w=x*v-x*b;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+S*a[c+L]+I*a[l+L]+w*a[g+L];return r}},To=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*g+a[l+u]*h;return r}},wo=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Vs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let y=(n-t)/(s-t),b=1-y;for(let v=0;v!==o;++v)r[v]=a[c+v]*b+a[l+v]*y;return r}let u=o*2,x=e-1;for(let y=0;y!==o;++y){let b=a[c+y],v=a[l+y],p=x*u+y*2,S=g[p],I=g[p+1],w=e*u+y*2,L=h[w],T=h[w+1],f=jd(n,t,S,L,s);r[y]=gh(f,b,I,T,v)}return r}};function gh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=gh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$a(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return sn("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$a(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$a(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(on("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(on("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){on("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){on("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){on("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,u=g-n,x=g+n;for(let y=0;y!==n;++y){let b=t[g+y];if(b!==t[u+y]||b!==t[x+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,u=a*n;for(let x=0;x!==n;++x)t[u+x]=t[g+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=uo;var ks=class extends Ui{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Kr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Po=class extends Vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Ui{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Kr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,u=c.length;g<u;g+=2){let x=c[g],y=c[g+1];if(x.global&&(x.lastIndex=0),x.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xh=new Lo,No=class{constructor(e){this.manager=e!==void 0?e:xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=new ae,Qa=new qn,os=new ae,ua=class extends Vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Qa,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,os.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ja,Qa,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,os.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new ae,Nu=new Jt,Du=new Jt,ai=class extends ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Du),t.subVectors(Du,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dr=class extends ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var es=class extends Xn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Er=-90,Tr=1,ds=class extends Vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Er,Tr,e,t);s.layers=this.layers,this.add(s);let r=new ai(Er,Tr,e,t);r.layers=this.layers,this.add(r);let a=new ai(Er,Tr,e,t);a.layers=this.layers,this.add(a);let o=new ai(Er,Tr,e,t);o.layers=this.layers,this.add(o);let l=new ai(Er,Tr,e,t);l.layers=this.layers,this.add(l);let c=new ai(Er,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,u,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Do=class extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bc="\\[\\]\\.:\\/",ef=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",tf="[^"+Bc.replace("\\.","")+"]",nf=/((?:WC+[\/:])*)/.source.replace("WC",zc),sf=/(WCOD+)?/.source.replace("WCOD",tf),rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),of=new RegExp("^"+nf+sf+rf+af+"$"),lf=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],oc=class{constructor(e,t,n){let s=n||jn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ef,"")}static parseTrackName(e){let t=of.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){sn("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(t.objectIndex)||ja.includes(s)||ja.includes(r)){on("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){on("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){on("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){on("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){on("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){on("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;on("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){on("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jn.Composite=oc;jn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jn.prototype.GetterByBindingType=[jn.prototype._getValue_direct,jn.prototype._getValue_array,jn.prototype._getValue_arrayElement,jn.prototype._getValue_toArray];jn.prototype.SetterByBindingTypeAndVersioning=[[jn.prototype._setValue_direct,jn.prototype._setValue_direct_setNeedsUpdate,jn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_array,jn.prototype._setValue_array_setNeedsUpdate,jn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_arrayElement,jn.prototype._setValue_arrayElement_setNeedsUpdate,jn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jn.prototype._setValue_fromArray,jn.prototype._setValue_fromArray_setNeedsUpdate,jn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hc(i,e,t,n){let s=cf(n);switch(t){case Rc:return i*e;case pa:return i*e/s.components*s.byteLength;case Ho:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case Cc:return i*e*3/s.components*s.byteLength;case Bi:return i*e*4/s.components*s.byteLength;case ko:return i*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case qo:return Math.max(i,8)*Math.max(e,8)/2;case Yo:case Zo:case $o:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case _a:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case Si:case Ec:return{byteLength:1,components:1};case Or:case Tc:case Ai:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Ii:case Oo:case Yi:return{byteLength:4,components:1};case wc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?sn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,u=h.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,h,g),l.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=i.HALF_FLOAT;else if(h instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let g=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,g);else{u.sort(s);let x=0;for(let y=1;y<u.length;y++){let b=u[x],v=u[y];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++x,u[x]=v)}u.length=x+1;for(let y=0,b=u.length;y<b;y++){let v=u[y];i.bufferSubData(h,v.start*g.BYTES_PER_ELEMENT,g,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ANISOTROPY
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,yn={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:bf,beginnormal_vertex:Sf,bsdfs:Ef,iridescence_fragment:Tf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Nf,color_vertex:Df,common:Ff,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:kf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:qf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:$f,fog_pars_fragment:Jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:jf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:wp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Np,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:kp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Kp,shadowmask_pars_fragment:$p,skinbase_vertex:Jp,skinning_pars_vertex:Qp,skinning_vertex:jp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:um,background_vert:hm,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:vm,distance_vert:_m,distance_frag:ym,equirect_vert:Mm,equirect_frag:bm,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:wm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Nm,meshphong_frag:Dm,meshphysical_vert:Fm,meshphysical_frag:Um,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:Hm,shadow_vert:Vm,shadow_frag:km,sprite_vert:Gm,sprite_frag:Wm},Ys=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wi,blending:rr});r.uniforms.tEquirect.value=t;let a=new bn(s,r),o=t.minFilter;return t.minFilter===_i&&(t.minFilter=ni),new ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ds(1,10,null),this._boxMesh=new bn(new Nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Rs||e.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sl(i,e,t){return new Ys(i,{minFilter:_i,generateMipmaps:e,type:Ai,colorSpace:tr,depthBuffer:t})}function zr(i,e,t){return new mi({name:i,uniforms:e,vertexShader:yn.cube_vert,fragmentShader:t,side:wi,blending:rr,depthTest:!1,depthWrite:!1})}function vh(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _h(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qm=256,yh=256,Xm=512,Gc=class{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_l(6/r),16),qm),o=Math.min(2*a,yh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sl(a,!1,!1),n.texture.minFilter=ni);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ym());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(g.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Rs||e.mapping===qs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_l(s),yh),Xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ym(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Nn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new Nn(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},ms={basic:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:yn.meshbasic_vert,fragmentShader:yn.meshbasic_frag},lambert:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nn(0)},envMapIntensity:{value:1}}]),vertexShader:yn.meshlambert_vert,fragmentShader:yn.meshlambert_frag},phong:{uniforms:Ei([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Nn(0)},specular:{value:new Nn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yn.meshphong_vert,fragmentShader:yn.meshphong_frag},standard:{uniforms:Ei([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Nn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag},toon:{uniforms:Ei([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Nn(0)}}]),vertexShader:yn.meshtoon_vert,fragmentShader:yn.meshtoon_frag},matcap:{uniforms:Ei([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:yn.meshmatcap_vert,fragmentShader:yn.meshmatcap_frag},points:{uniforms:Ei([St.points,St.fog]),vertexShader:yn.points_vert,fragmentShader:yn.points_frag},dashed:{uniforms:Ei([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yn.linedashed_vert,fragmentShader:yn.linedashed_frag},depth:{uniforms:Ei([St.common,St.displacementmap]),vertexShader:yn.depth_vert,fragmentShader:yn.depth_frag},normal:{uniforms:Ei([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:yn.meshnormal_vert,fragmentShader:yn.meshnormal_frag},sprite:{uniforms:Ei([St.sprite,St.fog]),vertexShader:yn.sprite_vert,fragmentShader:yn.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yn.background_vert,fragmentShader:yn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:yn.backgroundCube_vert,fragmentShader:yn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yn.cube_vert,fragmentShader:yn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yn.equirect_vert,fragmentShader:yn.equirect_frag},distance:{uniforms:Ei([St.common,St.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yn.distance_vert,fragmentShader:yn.distance_frag},shadow:{uniforms:Ei([St.lights,St.fog,{color:{value:new Nn(0)},opacity:{value:1}}]),vertexShader:yn.shadow_vert,fragmentShader:yn.shadow_frag}};ms.physical={uniforms:Ei([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new hn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new Nn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new Nn(0)},specularColor:{value:new Nn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:yn.meshphysical_vert,fragmentShader:yn.meshphysical_frag};var yl={r:0,b:0,g:0},Zm=new ut,Hh=new hn;Hh.set(-1,0,0,0,1,0,0,0,1);function Km(i,e,t,n,s,r){let a=new Nn(0),o=s===!0?0:1,l,c,h=null,g=0,u=null,x=new WeakMap,y=null;function b(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){let f=T.mapping;(f===Rs||f===qs||f===da||f===fa)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=v(L):T=e.get(T)}return T}function v(L){let T=L.background,f=x.get(L);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(L,f));let E=L.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==E){let q=T.image;if(!(q&&(T.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;y===null&&(y=new Gc(i)),f.renderTarget=y.fromTexture(T,E,f.renderTarget),f.texture!==T&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),T.addEventListener("dispose",f.onTextureDispose),f.texture=T),f.version=T.pmremVersion,f.blurriness=E}return f.renderTarget.texture}function p(L){let T=!1,f=b(L);f===null?I(a,o):f&&f.isColor&&(I(f,1),T=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(L,T){let f=b(T);f&&f.isCubeTexture?(c===void 0&&(c=new bn(new Nr(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:or(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,q,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=Cn.getTransfer(f.colorSpace)!==Wn,(h!==f||g!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new bn(new ws(2,2),new mi({name:"BackgroundMaterial",uniforms:or(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Cn.getTransfer(f.colorSpace)!==Wn,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||g!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function I(L,T){L.getRGB(yl,Oc(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(L,T=1){a.set(L),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,I(a,o)},render:p,addToRenderList:S,dispose:w}}function $m(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,X,F,Q,D){let V=!1,Y=g(B,Q,F,X);r!==Y&&(r=Y,c(r.object)),V=x(B,Q,F,D),V&&y(B,Q,F,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,w(B,X,F,Q),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function g(B,X,F,Q){let D=Q.wireframe===!0,V=n[X.id];V===void 0&&(V={},n[X.id]=V);let Y=B.isInstancedMesh===!0?B.id:0,oe=V[Y];oe===void 0&&(oe={},V[Y]=oe);let Z=oe[F.id];Z===void 0&&(Z={},oe[F.id]=Z);let se=Z[D];return se===void 0&&(se=u(l()),Z[D]=se),se}function u(B){let X=[],F=[],Q=[];for(let D=0;D<t;D++)X[D]=0,F[D]=0,Q[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:F,attributeDivisors:Q,object:B,attributes:{},index:null}}function x(B,X,F,Q){let D=r.attributes,V=X.attributes,Y=0,oe=F.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let Le=D[Z],ye=V[Z];if(ye===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor)),Le===void 0||Le.attribute!==ye||ye&&Le.data!==ye.data)return!0;Y++}return r.attributesNum!==Y||r.index!==Q}function y(B,X,F,Q){let D={},V=X.attributes,Y=0,oe=F.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let Le=V[Z];Le===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(Le=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(Le=B.instanceColor));let ye={};ye.attribute=Le,Le&&Le.data&&(ye.data=Le.data),D[Z]=ye,Y++}r.attributes=D,r.attributesNum=Y,r.index=Q}function b(){let B=r.newAttributes;for(let X=0,F=B.length;X<F;X++)B[X]=0}function v(B){p(B,0)}function p(B,X){let F=r.newAttributes,Q=r.enabledAttributes,D=r.attributeDivisors;F[B]=1,Q[B]===0&&(i.enableVertexAttribArray(B),Q[B]=1),D[B]!==X&&(i.vertexAttribDivisor(B,X),D[B]=X)}function S(){let B=r.newAttributes,X=r.enabledAttributes;for(let F=0,Q=X.length;F<Q;F++)X[F]!==B[F]&&(i.disableVertexAttribArray(F),X[F]=0)}function I(B,X,F,Q,D,V,Y){Y===!0?i.vertexAttribIPointer(B,X,F,D,V):i.vertexAttribPointer(B,X,F,Q,D,V)}function w(B,X,F,Q){b();let D=Q.attributes,V=F.getAttributes(),Y=X.defaultAttributeValues;for(let oe in V){let Z=V[oe];if(Z.location>=0){let se=D[oe];if(se===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(se=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(se=B.instanceColor)),se!==void 0){let Le=se.normalized,ye=se.itemSize,Me=e.get(se);if(Me===void 0)continue;let J=Me.buffer,We=Me.type,De=Me.bytesPerElement,Ge=We===i.INT||We===i.UNSIGNED_INT||se.gpuType===Oo;if(se.isInterleavedBufferAttribute){let Be=se.data,yt=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,Kt=se.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)p(Z.location+xt,Be.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let xt=0;xt<Z.locationSize;xt++)v(Z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let xt=0;xt<Z.locationSize;xt++)I(Z.location+xt,ye/Z.locationSize,We,Le,yt*De,(Kt+ye/Z.locationSize*xt)*De,Ge)}else{if(se.isInstancedBufferAttribute){for(let Be=0;Be<Z.locationSize;Be++)p(Z.location+Be,se.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Be=0;Be<Z.locationSize;Be++)v(Z.location+Be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Be=0;Be<Z.locationSize;Be++)I(Z.location+Be,ye/Z.locationSize,We,Le,ye*De,ye/Z.locationSize*Be*De,Ge)}}else if(Y!==void 0){let Le=Y[oe];if(Le!==void 0)switch(Le.length){case 2:i.vertexAttrib2fv(Z.location,Le);break;case 3:i.vertexAttrib3fv(Z.location,Le);break;case 4:i.vertexAttrib4fv(Z.location,Le);break;default:i.vertexAttrib1fv(Z.location,Le)}}}}S()}function L(){q();for(let B in n){let X=n[B];for(let F in X){let Q=X[F];for(let D in Q){let V=Q[D];for(let Y in V)h(V[Y].object),delete V[Y];delete Q[D]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let X=n[B.id];for(let F in X){let Q=X[F];for(let D in Q){let V=Q[D];for(let Y in V)h(V[Y].object),delete V[Y];delete Q[D]}}delete n[B.id]}function f(B){for(let X in n){let F=n[X];for(let Q in F){let D=F[Q];if(D[B.id]===void 0)continue;let V=D[B.id];for(let Y in V)h(V[Y].object),delete V[Y];delete D[B.id]}}}function E(B){for(let X in n){let F=n[X],Q=B.isInstancedMesh===!0?B.id:0,D=F[Q];if(D!==void 0){for(let V in D){let Y=D[V];for(let oe in Y)h(Y[oe].object),delete Y[oe];delete D[V]}delete F[Q],Object.keys(F).length===0&&delete n[X]}}}function q(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:O,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:v,disableUnusedAttributes:S}}function Jm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let x=0;x<h;x++)u+=c[x];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Bi&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let E=f===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Si&&f!==Yi&&!E&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(sn("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&sn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&sn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:w,maxSamples:L,samples:T}}function jm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ji,o=new hn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let x=g.length!==0||u||n!==0||s;return s=u,n=g.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=h(g,u,0)},this.setState=function(g,u,x){let y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,p=i.get(g);if(!s||y===null||y.length===0||r&&!v)r?h(null):c();else{let S=r?0:n,I=S*4,w=p.clippingState||null;l.value=w,w=h(y,u,I,x);for(let L=0;L!==I;++L)w[L]=t[L];p.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,u,x,y){let b=g!==null?g.length:0,v=null;if(b!==0){if(v=l.value,y!==!0||v===null){let p=x+b*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<p)&&(v=new Float32Array(p));for(let I=0,w=x;I!==b;++I,w+=4)a.copy(g[I]).applyMatrix4(S,o),a.normal.toArray(v,w),v[w+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,v}}var Mh=256,e0=3,t0=20,Vh=256,kh=16,n0=3,i0=new ae,s0=new Nn,El=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=i0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,u=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(s0));let v=new ds(n,s,h);return v.position.copy(o),v.update(l,e),l.autoClear=g,l.autoClearColor=u,l.autoClearDepth=x,l.autoClearStencil=y,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mh,_l(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===qs?this._setSize(e.image.length===0?Mh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sl(e,!1,!1),n=Math.log2(e)-e0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=a0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function r0(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function a0(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function o0(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t0}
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
	`)}function l0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,x=!1){return u==null?null:x?a(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===da||x===fa)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let b=new Ys(y.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,y=x===da||x===fa,b=x===Rs||x===qs;if(y||b){let v=t.get(u),p=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new El(i)),v=y?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let S=u.image;return y&&S&&S.height>0||b&&S&&l(S)?(n===null&&(n=new El(i)),v=y?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function o(u,x){return x===da?u.mapping=Rs:x===fa&&(u.mapping=qs),u}function l(u){let x=0,y=6;for(let b=0;b<y;b++)u[b]!==void 0&&x++;return x===y}function c(u){let x=u.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function h(u){let x=u.target;x.removeEventListener("dispose",h);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function c0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function u0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let v in y.attributes)e.remove(y.attributes[v]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(e.remove(b),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(y){let b=y.attributes;for(let v in b)e.update(b[v],i.ARRAY_BUFFER)}function g(y){let b=y.index,v=y.attributes.position,p=0;if(v===void 0)return;let S=b!==null?b.count:v.count-1,I=v.count>=65535?ia:na,w=new I(Math.ceil(S/3)*6,1),L=w.array;if(b!==null){let f=b.array;p=b.version;for(let E=0,q=0;E<S;E+=3){let O=f[E+0],B=f[E+1],X=f[E+2];L[q++]=O,L[q++]=B,L[q++]=B,L[q++]=X,L[q++]=X,L[q++]=O}}else{p=v.version;for(let f=0,E=0;f<S;f+=3){let q=f+0,O=f+1,B=f+2;L[E++]=q,L[E++]=O,L[E++]=O,L[E++]=B,L[E++]=B,L[E++]=q}}w.version=p;let T=r.get(y);T&&e.remove(T),r.set(y,w)}function u(y){let b=r.get(y);if(b){let v=y.index;v!==null&&b.version<v.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let b=s[y].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:x}}function h0(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,u){i.drawElements(n,u,r,g*a),t.update(u,n,1)}function c(g,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,g*a,x),t.update(u,n,x))}function h(g,u,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,x);let b=0;for(let v=0;v<x;v++)b+=u[v];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:on("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,e,t){let n=new WeakMap,s=new tn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==g){let q=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",q)};u!==void 0&&u.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;x===!0&&(I=1),y===!0&&(I=2),b===!0&&(I=3);let w=o.attributes.position.count*I,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*L*4*g),f=new jr(T,w,L,g);f.type=Yi,f.needsUpdate=!0;let E=I*4;for(let O=0;O<g;O++){let B=v[O],X=p[O],F=S[O],Q=w*L*4*O;for(let D=0;D<B.count;D++){let V=D*E;x===!0&&(s.fromBufferAttribute(B,D),T[Q+V+0]=s.x,T[Q+V+1]=s.y,T[Q+V+2]=s.z,T[Q+V+3]=0),y===!0&&(s.fromBufferAttribute(X,D),T[Q+V+4]=s.x,T[Q+V+5]=s.y,T[Q+V+6]=s.z,T[Q+V+7]=0),b===!0&&(s.fromBufferAttribute(F,D),T[Q+V+8]=s.x,T[Q+V+9]=s.y,T[Q+V+10]=s.z,T[Q+V+11]=F.itemSize===4?s.w:1)}}u={count:g,texture:f,size:new Jt(w,L)},n.set(o,u),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let b=0;b<c.length;b++)x+=c[b];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,u=e.get(c,g);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var m0={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function g0(i,e,t,n,s,r){let a=new pi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xn;h.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new On([0,2,0,0,2,0],2));let g=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new bn(h,g),x=new Dr(-1,1,1,-1,0,1),y=null,b=null,v=!1,p,S=null,I=[],w=!1,L=performance.now();this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let E=0;E<I.length;E++){let q=I[E];q.setSize&&q.setSize(T,f)}},this.setEffects=function(T){I=T,w=I.length>0&&I[0].isRenderPass===!0;let f=a.width,E=a.height;I.length>0&&o===null&&(o=new pi(f,E,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new pi(f,E,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&I.some(O=>O.needsDepthTexture===!0);q!==(a.depthTexture!==null)&&(q===!0&&c===null&&(c=new Wi(f,E),r===!0&&(c.format=fs,c.type=ar)),a.dispose(),a.depthTexture=q?c:null,a.resolveDepthBuffer=q,a.storeMultisampledDepthBuffer=q);for(let O=0;O<I.length;O++){let B=I[O];B.setSize&&B.setSize(f,E),q&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,f){if(v||T.toneMapping===Xi&&I.length===0)return!1;if(S=f,f!==null){let E=f.width,q=f.height;(a.width!==E||a.height!==q)&&this.setSize(E,q)}return w===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Xi,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=p,v=!0;let f=performance.now(),E=(f-L)/1e3;L=f;let q=a,O=o;for(let B=0;B<I.length;B++){let X=I[B];X.enabled!==!1&&(X.render(T,O,q,E),X.needsSwap!==!1&&(q=O,O=O===o?l:o))}if(y!==T.outputColorSpace||b!==T.toneMapping){y=T.outputColorSpace,b=T.toneMapping,g.defines={},Cn.getTransfer(y)===Wn&&(g.defines.SRGB_TRANSFER="");let B=m0[b];B&&(g.defines[B]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=q.texture,T.setRenderTarget(S),T.render(u,x),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var Gh=new gi,Wh=new Wi(1,1),qh=new aa(1),Xh=new jr,Yh=new nr,Zh=new ra,bh=[],Sh=[],Eh=new Float32Array(16),Th=new Float32Array(9),wh=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hi(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function di(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;i.uniform2fv(this.addr,e),di(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hi(t,e))return;i.uniform3fv(this.addr,e),di(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;i.uniform4fv(this.addr,e),di(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hi(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),di(t,e)}else{if(hi(t,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),di(t,n)}}function b0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hi(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),di(t,e)}else{if(hi(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),di(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hi(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),di(t,e)}else{if(hi(t,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),di(t,n)}}function E0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;i.uniform2iv(this.addr,e),di(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;i.uniform3iv(this.addr,e),di(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;i.uniform4iv(this.addr,e),di(t,e)}}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;i.uniform2uiv(this.addr,e),di(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;i.uniform3uiv(this.addr,e),di(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;i.uniform4uiv(this.addr,e),di(t,e)}}function Al(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function L0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Al(Wh):r=Gh,t.setTexture2D(e||r,s)}function N0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yh,s)}function D0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Al(qh):r=Zh,t.setTextureCube(e||r,s)}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xh,s)}function U0(i){switch(i){case 5126:return x0;case 35664:return v0;case 35665:return _0;case 35666:return y0;case 35674:return M0;case 35675:return b0;case 35676:return S0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return w0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return F0}}function O0(i,e){i.uniform1fv(this.addr,e)}function B0(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function z0(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function H0(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function V0(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k0(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G0(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W0(i,e){i.uniform1iv(this.addr,e)}function q0(i,e){i.uniform2iv(this.addr,e)}function X0(i,e){i.uniform3iv(this.addr,e)}function Y0(i,e){i.uniform4iv(this.addr,e)}function Z0(i,e){i.uniform1uiv(this.addr,e)}function K0(i,e){i.uniform2uiv(this.addr,e)}function $0(i,e){i.uniform3uiv(this.addr,e)}function J0(i,e){i.uniform4uiv(this.addr,e)}function Q0(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);hi(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Al(Wh):a=Gh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function j0(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);hi(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yh,r[a])}function eg(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);hi(n,r)||(i.uniform1iv(this.addr,r),di(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Al(qh):a=Zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function tg(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);hi(n,r)||(i.uniform1iv(this.addr,r),di(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xh,r[a])}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return H0;case 35674:return V0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return q0;case 35668:case 35672:return X0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return K0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ng(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function ig(i,e,t){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ah(t,c===void 0?new Wc(o,i,e):new qc(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Xc(o),Ah(t,g)),t=g}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sg=37297,rg=0;function ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ch=new hn;function og(i){Cn._getMatrix(Ch,Cn.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch(Cn.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case Wn:return[e,"sRGBTransferOETF"];default:return sn("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(e),o)}else return r}function lg(i,e){let t=og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cg={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function ug(i,e){let t=cg[e];return t===void 0?(sn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new ae;function hg(){Cn.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(mg,gg)}function gg(i,e){let t=yn[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(xg,vg)}function vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _g={[ha]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function yg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[qs]:"ENVMAP_MODE_REFRACTION"};function bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sg={[pc]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sg[i.combine]||"ENVMAP_BLENDING_NONE"}function Tg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bg(t),g=Eg(t),u=dg(t),x=fg(r),y=s.createProgram(),b,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sa).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sa).join(`
`),v.length>0&&(v+=`
`)):(b=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),v=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?yn.tonemapping_pars_fragment:"",t.toneMapping!==Xi?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yn.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Yc(a),a=Ih(a,t),a=Lh(a,t),o=Yc(o),o=Ih(o,t),o=Lh(o,t),a=Nh(a),o=Nh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",t.glslVersion===ns?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ns?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=p+b+a,I=p+v+o,w=Rh(s,s.VERTEX_SHADER,S),L=Rh(s,s.FRAGMENT_SHADER,I);s.attachShader(y,w),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(O){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(L)||"",Q=B.trim(),D=X.trim(),V=F.trim(),Y=!0,oe=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,L);else{let Z=Ph(s,w,"vertex"),se=Ph(s,L,"fragment");on("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Q+`
`+Z+`
`+se)}else Q!==""?sn("WebGLProgram: Program Info Log:",Q):(D===""||V==="")&&(oe=!1);oe&&(O.diagnostics={runnable:Y,programLog:Q,vertexShader:{log:D,prefix:b},fragmentShader:{log:V,prefix:v}})}s.deleteShader(w),s.deleteShader(L),f=new Br(s,y),E=pg(s,y)}let f;this.getUniforms=function(){return f===void 0&&T(this),f};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(y,sg)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=L,this}var wg=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=wg++,this.code=e,this.usedTimes=0}};function Ag(i){return i===Xs||i===_a||i===ya}function Rg(i,e,t,n,s,r){let a=new ea,o=new Zc,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function y(f,E,q,O,B,X){let F=O.fog,Q=B.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?O.environment:null,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,Y=e.get(f.envMap||D,V),oe=u[f.type],Z=n.precision;f.precision!==null&&(Z=n.getMaxPrecision(f.precision),Z!==f.precision&&sn("WebGLProgram.getParameters:",f.precision,"not supported, using",Z,"instead."));let se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Le=se!==void 0?se.length:0,ye=0;Q.morphAttributes.position!==void 0&&(ye=1),Q.morphAttributes.normal!==void 0&&(ye=2),Q.morphAttributes.color!==void 0&&(ye=3);let Me,J,We,De;if(oe){let be=ms[oe];Me=be.vertexShader,J=be.fragmentShader}else{Me=f.vertexShader,J=f.fragmentShader;let be=o.getVertexShaderStage(f),ct=o.getFragmentShaderStage(f);o.update(f,be,ct),We=be.id,De=ct.id}let Ge=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),yt=B.isInstancedMesh===!0,Kt=B.isBatchedMesh===!0,xt=!!f.map,Ut=!!f.matcap,Qt=!!Y,Rt=Qt&&Y.isPMREMTexture===!0,$t=!!f.aoMap,re=!!f.lightMap,ce=!!f.bumpMap&&f.wireframe===!1,le=!!f.normalMap,vt=!!f.displacementMap,ze=!!f.emissiveMap,it=!!f.metalnessMap,Qe=!!f.roughnessMap,lt=f.anisotropy>0,U=f.clearcoat>0,nt=f.diffuseRoughness>0,dt=f.dispersion>0,Ke=f.retroreflectivity>0,Ue=f.iridescence>0,Wt=f.sheen>0,Se=f.transmission>0,_t=lt&&!!f.anisotropyMap,_=U&&!!f.clearcoatMap,m=U&&!!f.clearcoatNormalMap,H=U&&!!f.clearcoatRoughnessMap,fe=nt&&!!f.diffuseRoughnessMap,ne=Ue&&!!f.iridescenceMap,Re=Ue&&!!f.iridescenceThicknessMap,Fe=Wt&&!!f.sheenColorMap,G=Wt&&!!f.sheenRoughnessMap,de=!!f.specularMap,He=!!f.specularColorMap,et=!!f.specularIntensityMap,C=Se&&!!f.transmissionMap,ie=Se&&!!f.thicknessMap,Ae=!!f.gradientMap,Ce=!!f.alphaMap,Pe=f.alphaTest>0,Ve=!!f.alphaHash,ot=!!f.extensions,W=Xi;f.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(W=i.toneMapping);let _e=Rt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,ge={shaderID:oe,shaderType:f.type,shaderName:f.name,vertexShader:Me,fragmentShader:J,defines:f.defines,customVertexShaderID:We,customFragmentShaderID:De,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Z,batching:Kt,batchingColor:Kt&&B._colorsTexture!==null,instancing:yt,instancingColor:yt&&B.instanceColor!==null,instancingMorph:yt&&B.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:xt,matcap:Ut,envMap:Qt,envMapMode:Qt&&Y.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?_e.length-1:null,envMapSize:Rt?_e[0].width:null,aoMap:$t,lightMap:re,bumpMap:ce,normalMap:le,displacementMap:vt,emissiveMap:ze,normalMapObjectSpace:le&&f.normalMapType===nh,normalMapTangentSpace:le&&f.normalMapType===Pc,packedNormalMap:le&&f.normalMapType===Pc&&Ag(f.normalMap.format),metalnessMap:it,roughnessMap:Qe,anisotropy:lt,anisotropyMap:_t,clearcoat:U,clearcoatMap:_,clearcoatNormalMap:m,clearcoatRoughnessMap:H,diffuseRoughness:nt,diffuseRoughnessMap:fe,dispersion:dt,retroreflection:Ke,iridescence:Ue,iridescenceMap:ne,iridescenceThicknessMap:Re,sheen:Wt,sheenColorMap:Fe,sheenRoughnessMap:G,specularMap:de,specularColorMap:He,specularIntensityMap:et,transmission:Se,transmissionMap:C,thicknessMap:ie,gradientMap:Ae,opaque:f.transparent===!1&&f.blending===Ur&&f.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Pe,alphaHash:Ve,combine:f.combine,mapUv:xt&&x(f.map.channel),aoMapUv:$t&&x(f.aoMap.channel),lightMapUv:re&&x(f.lightMap.channel),bumpMapUv:ce&&x(f.bumpMap.channel),normalMapUv:le&&x(f.normalMap.channel),displacementMapUv:vt&&x(f.displacementMap.channel),emissiveMapUv:ze&&x(f.emissiveMap.channel),metalnessMapUv:it&&x(f.metalnessMap.channel),roughnessMapUv:Qe&&x(f.roughnessMap.channel),anisotropyMapUv:_t&&x(f.anisotropyMap.channel),clearcoatMapUv:_&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:m&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:G&&x(f.sheenRoughnessMap.channel),specularMapUv:de&&x(f.specularMap.channel),specularColorMapUv:He&&x(f.specularColorMap.channel),specularIntensityMapUv:et&&x(f.specularIntensityMap.channel),transmissionMapUv:C&&x(f.transmissionMap.channel),thicknessMapUv:ie&&x(f.thicknessMap.channel),alphaMapUv:Ce&&x(f.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(le||lt),vertexNormals:!!Q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(xt||Ce),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||Q.attributes.normal===void 0&&le===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Be,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:xt&&f.map.isVideoTexture===!0&&Cn.getTransfer(f.map.colorSpace)===Wn,decodeVideoTextureEmissive:ze&&f.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(f.emissiveMap.colorSpace)===Wn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===vi,flipSided:f.side===wi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ot&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&f.extensions.multiDraw===!0||Kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function b(f){let E=[];if(f.shaderID?E.push(f.shaderID):(E.push(f.customVertexShaderID),E.push(f.customFragmentShaderID)),f.defines!==void 0)for(let q in f.defines)E.push(q),E.push(f.defines[q]);return f.isRawShaderMaterial===!1&&(v(E,f),p(E,f)),E.push(f.customProgramCacheKey),E.join()}function v(f,E){f.push(E.precision),f.push(E.outputColorSpace),f.push(E.envMapMode),f.push(E.envMapPMREM),f.push(E.envMapMaxLod),f.push(E.envMapSize),f.push(E.mapUv),f.push(E.alphaMapUv),f.push(E.lightMapUv),f.push(E.aoMapUv),f.push(E.bumpMapUv),f.push(E.normalMapUv),f.push(E.displacementMapUv),f.push(E.emissiveMapUv),f.push(E.metalnessMapUv),f.push(E.roughnessMapUv),f.push(E.anisotropyMapUv),f.push(E.clearcoatMapUv),f.push(E.clearcoatNormalMapUv),f.push(E.clearcoatRoughnessMapUv),f.push(E.diffuseRoughnessMapUv),f.push(E.iridescenceMapUv),f.push(E.iridescenceThicknessMapUv),f.push(E.sheenColorMapUv),f.push(E.sheenRoughnessMapUv),f.push(E.specularMapUv),f.push(E.specularColorMapUv),f.push(E.specularIntensityMapUv),f.push(E.transmissionMapUv),f.push(E.thicknessMapUv),f.push(E.combine),f.push(E.fogExp2),f.push(E.sizeAttenuation),f.push(E.morphTargetsCount),f.push(E.numSunLights),f.push(E.numDirLights),f.push(E.numPointLights),f.push(E.numSpotLights),f.push(E.numSpotLightMaps),f.push(E.numHemiLights),f.push(E.numRectAreaLights),f.push(E.numSunLightShadows),f.push(E.numDirLightShadows),f.push(E.numPointLightShadows),f.push(E.numSpotLightShadows),f.push(E.numSpotLightShadowsWithMaps),f.push(E.numLightProbeGrids),f.push(E.shadowMapType),f.push(E.toneMapping),f.push(E.numClippingPlanes),f.push(E.numClipIntersection),f.push(E.depthPacking)}function p(f,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){let E=u[f.type],q;if(E){let O=ms[E];q=mh.clone(O.uniforms)}else q=f.uniforms;return q}function I(f,E){let q=h.get(E);return q!==void 0?++q.usedTimes:(q=new Tg(i,E,f,s),c.push(q),h.set(E,q)),q}function w(f){if(--f.usedTimes===0){let E=c.indexOf(f);c[E]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function L(f){o.remove(f)}function T(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:S,acquireProgram:I,releaseProgram:w,releaseShaderCache:L,programs:c,dispose:T}}function Cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function o(u,x,y,b,v,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:x,material:y,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:v,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=x,S.material=y,S.materialVariant=a(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=v,S.group=p),e++,S}function l(u,x,y,b,v,p,S){S.reversedDepth===!0&&(v=-v);let I=o(u,x,y,b,v,p);y.transmission>0?n.push(I):y.transparent===!0?s.push(I):t.push(I)}function c(u,x,y,b,v,p){let S=o(u,x,y,b,v,p);y.transmission>0?n.unshift(S):y.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,x){t.length>1&&t.sort(u||Pg),n.length>1&&n.sort(x||Fh),s.length>1&&s.sort(x||Fh)}function g(){for(let u=e,x=i.length;u<x;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function Ig(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uh,i.set(n,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new Nn};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Nn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Nn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Nn,groundColor:new Nn};break;case"RectAreaLight":t={color:new Nn,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dg=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ug(i){let e=new Lg,t=Ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ae,r=new ut,a=new ut;function o(c){let h=0,g=0,u=0,x=0,y=0,b=0,v=0,p=0,S=0,I=0,w=0,L=0,T=0,f=0,E=0,q=0;c.sort(Fg);for(let B=0,X=c.length;B<X;B++){let F=c[B],Q=F.color,D=F.intensity,V=F.distance,Y=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Xs?Y=F.shadow.map.texture:Y=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Q.r*D,g+=Q.g*D,u+=Q.b*D;else if(F.isSunLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,se=t.get(F);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[y]=se,n.sunShadowMap[y]=Y;let Le=Z.getViewportCount();for(let ye=0;ye<Le;ye++)n.sunShadowMatrix[b+ye]=Z.getMatrix(ye),n.sunShadowCascade[b+ye]=Z._cascadeData[ye];b+=Le,y++}n.sun[x]=oe,x++}else if(F.isDirectionalLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,se=t.get(F);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.directionalShadow[v]=se,n.directionalShadowMap[v]=Y,n.directionalShadowMatrix[v]=F.shadow.matrix,L++}n.directional[v]=oe,v++}else if(F.isSpotLight){let oe=e.get(F);oe.position.setFromMatrixPosition(F.matrixWorld),oe.color.copy(Q).multiplyScalar(D),oe.distance=V,oe.coneCos=Math.cos(F.angle),oe.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),oe.decay=F.decay,n.spot[S]=oe;let Z=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,Z.updateMatrices(F),F.castShadow&&q++),n.spotLightMatrix[S]=Z.matrix,F.castShadow){let se=t.get(F);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.spotShadow[S]=se,n.spotShadowMap[S]=Y,f++}S++}else if(F.isRectAreaLight){let oe=e.get(F);oe.color.copy(Q).multiplyScalar(D),oe.halfWidth.set(F.width*.5,0,0),oe.halfHeight.set(0,F.height*.5,0),n.rectArea[I]=oe,I++}else if(F.isPointLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),oe.distance=F.distance,oe.decay=F.decay,F.castShadow){let Z=F.shadow,se=t.get(F);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,se.shadowCameraNear=Z.camera.near,se.shadowCameraFar=Z.camera.far,n.pointShadow[p]=se,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=F.shadow.matrix,T++}n.point[p]=oe,p++}else if(F.isHemisphereLight){let oe=e.get(F);oe.skyColor.copy(F.color).multiplyScalar(D),oe.groundColor.copy(F.groundColor).multiplyScalar(D),n.hemi[w]=oe,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=u;let O=n.hash;(O.sunLength!==x||O.directionalLength!==v||O.pointLength!==p||O.spotLength!==S||O.rectAreaLength!==I||O.hemiLength!==w||O.numSunShadows!==y||O.numDirectionalShadows!==L||O.numPointShadows!==T||O.numSpotShadows!==f||O.numSpotMaps!==E)&&(n.sun.length=x,n.directional.length=v,n.spot.length=S,n.rectArea.length=I,n.point.length=p,n.hemi.length=w,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+E-q,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=q,O.sunLength=x,O.directionalLength=v,O.pointLength=p,O.spotLength=S,O.rectAreaLength=I,O.hemiLength=w,O.numSunShadows=y,O.numDirectionalShadows=L,O.numPointShadows=T,O.numSpotShadows=f,O.numSpotMaps=E,n.version=Dg++)}function l(c,h){let g=0,u=0,x=0,y=0,b=0,v=0,p=h.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let w=c[S];if(w.isSunLight){let L=n.sun[g];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(p),g++}else if(w.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),u++}else if(w.isSpotLight){let L=n.spot[y];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),y++}else if(w.isRectAreaLight){let L=n.rectArea[b];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let L=n.point[x];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(p),x++}else if(w.isHemisphereLight){let L=n.hemi[v];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Oh(i){let e=new Ug(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Og(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Oh(i),e.set(s,[o])):r>=a.length?(o=new Oh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`,Hg=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],Vg=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],Bh=new ut,ba=new ae,kc=new ae;function kg(i,e,t){let n=new Ts,s=new Jt,r=new Jt,a=new tn,o=new bo,l=new So,c={},h=t.maxTextureSize,g={[Ws]:wi,[wi]:Ws,[vi]:vi},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Bg,fragmentShader:zg}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let y=new Xn;y.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new bn(y,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let p=this.type;this.render=function(T,f,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Ou&&(sn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let q=i.getRenderTarget(),O=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),X=i.state;X.setBlending(rr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let F=p!==this.type;F&&f.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(D=>D.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,D=T.length;Q<D;Q++){let V=T[Q],Y=V.shadow;if(Y===void 0){sn("WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let oe=Y.getFrameExtents();s.multiply(oe),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||F===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Fr){if(V.isPointLight){sn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new pi(s.x,s.y,{format:Xs,type:Ai,minFilter:ni,magFilter:ni,generateMipmaps:!1}),Y.map.texture.name=V.name+".shadowMap",Y.map.depthTexture=new Wi(s.x,s.y,Yi),Y.map.depthTexture.name=V.name+".shadowMapDepth",Y.map.depthTexture.format=cs,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$n,Y.map.depthTexture.magFilter=$n}else V.isPointLight?(Y.map=new Ys(s.x),Y.map.depthTexture=new aa(s.x,Ii)):(Y.map=new pi(s.x,s.y),Y.map.depthTexture=new Wi(s.x,s.y,Ii)),Y.map.depthTexture.name=V.name+".shadowMap",Y.map.depthTexture.format=cs,this.type===ha?(Y.map.depthTexture.compareFunction=Z?Lc:Ic,Y.map.depthTexture.minFilter=ni,Y.map.depthTexture.magFilter=ni):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$n,Y.map.depthTexture.magFilter=$n);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let se=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();V.isPointLight!==!0&&Y.updateMatrices(V,E);let Le=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let ye=0;ye<se;ye++){let Me=Y.getCamera(ye);if(V.isPointLight){let J=Y.camera,We=Y.matrix,De=V.distance||J.far;De!==J.far&&(J.far=De,J.updateProjectionMatrix()),ba.setFromMatrixPosition(V.matrixWorld),J.position.copy(ba),kc.copy(J.position),kc.add(Hg[ye]),J.up.copy(Vg[ye]),J.lookAt(kc),J.updateMatrixWorld(),We.makeTranslation(-ba.x,-ba.y,-ba.z),Bh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Bh,J.coordinateSystem,J.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(Y.map),i.clear());let J=Y.getViewport(ye);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),X.viewport(a)}n=Y.getFrustum(ye),w(f,E,Me,V,Le,this.type)}Y.isPointLightShadow!==!0&&this.type===Fr&&S(Y,E),Y.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(q,O,B)};function S(T,f){let E=e.update(b);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new pi(s.x,s.y,{format:Xs,type:Ai}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(f,null,E,u,b,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(f,null,E,x,b,null)}function I(T,f,E,q){let O=null,B=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)O=B;else if(O=E.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let X=O.uuid,F=f.uuid,Q=c[X];Q===void 0&&(Q={},c[X]=Q);let D=Q[F];D===void 0&&(D=O.clone(),Q[F]=D,f.addEventListener("dispose",L)),O=D}if(O.visible=f.visible,O.wireframe=f.wireframe,q===Fr?O.side=f.shadowSide!==null?f.shadowSide:f.side:O.side=f.shadowSide!==null?f.shadowSide:g[f.side],O.alphaMap=f.alphaMap,O.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,O.map=f.map,O.clipShadows=f.clipShadows,O.clippingPlanes=f.clippingPlanes,O.clipIntersection=f.clipIntersection,O.displacementMap=f.displacementMap,O.displacementScale=f.displacementScale,O.displacementBias=f.displacementBias,O.wireframeLinewidth=f.wireframeLinewidth,O.linewidth=f.linewidth,E.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let X=i.properties.get(O);X.light=E}return O}function w(T,f,E,q,O,B){if(T.visible===!1)return;if(T.layers.test(O)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Fr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let Q=e.update(T),D=T.material;if(Array.isArray(D)){let V=Q.groups;for(let Y=0,oe=V.length;Y<oe;Y++){let Z=V[Y],se=D[Z.materialIndex];if(se&&se.visible){let Le=I(T,se,q,B);T.onBeforeShadow(i,T,f,E,Q,Le,Z),i.renderBufferDirect(E,null,Q,Le,T,Z),T.onAfterShadow(i,T,f,E,Q,Le,Z)}}}else if(D.visible){let V=I(T,D,q,B);T.onBeforeShadow(i,T,f,E,Q,V,null),i.renderBufferDirect(E,null,Q,V,T,null),T.onAfterShadow(i,T,f,E,Q,V,null)}}let F=T.children;for(let Q=0,D=F.length;Q<D;Q++)w(F[Q],f,E,q,O,B)}function L(T){T.target.removeEventListener("dispose",L);for(let E in c){let q=c[E],O=T.target.uuid;O in q&&(q[O].dispose(),delete q[O])}}}function Gg(i,e){function t(){let C=!1,ie=new tn,Ae=null,Ce=new tn(0,0,0,0);return{setMask:function(Pe){Ae!==Pe&&!C&&(i.colorMask(Pe,Pe,Pe,Pe),Ae=Pe)},setLocked:function(Pe){C=Pe},setClear:function(Pe,Ve,ot,W,_e){_e===!0&&(Pe*=W,Ve*=W,ot*=W),ie.set(Pe,Ve,ot,W),Ce.equals(ie)===!1&&(i.clearColor(Pe,Ve,ot,W),Ce.copy(ie))},reset:function(){C=!1,Ae=null,Ce.set(-1,0,0,0)}}}function n(){let C=!1,ie=!1,Ae=null,Ce=null,Pe=null;return{setReversed:function(Ve){if(ie!==Ve){let ot=e.get("EXT_clip_control");Ve?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ie=Ve;let W=Pe;Pe=null,this.setClear(W)}},getReversed:function(){return ie},setTest:function(Ve){Ve?Be(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Ve){Ae!==Ve&&!C&&(i.depthMask(Ve),Ae=Ve)},setFunc:function(Ve){if(ie&&(Ve=fh[Ve]),Ce!==Ve){switch(Ve){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Ve}},setLocked:function(Ve){C=Ve},setClear:function(Ve){Pe!==Ve&&(Pe=Ve,ie&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){C=!1,Ae=null,Ce=null,Pe=null,ie=!1}}}function s(){let C=!1,ie=null,Ae=null,Ce=null,Pe=null,Ve=null,ot=null,W=null,_e=null;return{setTest:function(ge){C||(ge?Be(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ge){ie!==ge&&!C&&(i.stencilMask(ge),ie=ge)},setFunc:function(ge,be,ct){(Ae!==ge||Ce!==be||Pe!==ct)&&(i.stencilFunc(ge,be,ct),Ae=ge,Ce=be,Pe=ct)},setOp:function(ge,be,ct){(Ve!==ge||ot!==be||W!==ct)&&(i.stencilOp(ge,be,ct),Ve=ge,ot=be,W=ct)},setLocked:function(ge){C=ge},setClear:function(ge){_e!==ge&&(i.clearStencil(ge),_e=ge)},reset:function(){C=!1,ie=null,Ae=null,Ce=null,Pe=null,Ve=null,ot=null,W=null,_e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},u={},x=new WeakMap,y=[],b=null,v=!1,p=null,S=null,I=null,w=null,L=null,T=null,f=null,E=new Nn(0,0,0),q=0,O=!1,B=null,X=null,F=null,Q=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=oe>=2);let se=null,Le={},ye=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),J=new tn().fromArray(ye),We=new tn().fromArray(Me);function De(C,ie,Ae,Ce){let Pe=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(C,Ve),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Ae;ot++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ie+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ve}let Ge={};Ge[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(i.DEPTH_TEST),a.setFunc(zs),le(!1),vt(cc),Be(i.CULL_FACE),re(rr);function Be(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function yt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Kt(C,ie){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ie&&u[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),u[i.DRAW_FRAMEBUFFER]=ie,u[i.READ_FRAMEBUFFER]=ie,!0):u[C]===ie?!1:(i.bindFramebuffer(C,ie),u[C]=ie,!0)}function xt(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Ut(C,ie){let Ae=y,Ce=!1;if(C){Ae=x.get(ie),Ae===void 0&&(Ae=[],x.set(ie,Ae));let Pe=C.textures;if(Ae.length!==Pe.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,ot=Pe.length;Ve<ot;Ve++)Ae[Ve]=i.COLOR_ATTACHMENT0+Ve;Ae.length=Pe.length,Ce=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Ae)}function Qt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Rt={[As]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Rt[Hu]=i.MIN,Rt[Vu]=i.MAX;let $t={[Oi]:i.ZERO,[si]:i.ONE,[ku]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Fo]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[qi]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function re(C,ie,Ae,Ce,Pe,Ve,ot,W,_e,ge){if(C===rr){v===!0&&(yt(i.BLEND),v=!1);return}if(v===!1&&(Be(i.BLEND),v=!0),C!==Pi){if(C!==p||ge!==O){if((S!==As||L!==As)&&(i.blendEquation(i.FUNC_ADD),S=As,L=As),ge)switch(C){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:on("WebGLState: Invalid blending: ",C);break}else switch(C){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:on("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:on("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:on("WebGLState: Invalid blending: ",C);break}I=null,w=null,T=null,f=null,E.set(0,0,0),q=0,p=C,O=ge}return}Pe=Pe||ie,Ve=Ve||Ae,ot=ot||Ce,(ie!==S||Pe!==L)&&(i.blendEquationSeparate(Rt[ie],Rt[Pe]),S=ie,L=Pe),(Ae!==I||Ce!==w||Ve!==T||ot!==f)&&(i.blendFuncSeparate($t[Ae],$t[Ce],$t[Ve],$t[ot]),I=Ae,w=Ce,T=Ve,f=ot),(W.equals(E)===!1||_e!==q)&&(i.blendColor(W.r,W.g,W.b,_e),E.copy(W),q=_e),p=C,O=!1}function ce(C,ie){C.side===vi?yt(i.CULL_FACE):Be(i.CULL_FACE);let Ae=C.side===wi;ie&&(Ae=!Ae),le(Ae),C.blending===Ur&&C.transparent===!1?re(rr):re(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let Ce=C.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),it(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(C){B!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),B=C)}function vt(C){C!==Fu?(Be(i.CULL_FACE),C!==X&&(C===cc?i.cullFace(i.BACK):C===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),X=C}function ze(C){C!==F&&(Y&&i.lineWidth(C),F=C)}function it(C,ie,Ae){C?(Be(i.POLYGON_OFFSET_FILL),(Q!==ie||D!==Ae)&&(Q=ie,D=Ae,a.getReversed()&&(ie=-ie,Ae=-Ae),i.polygonOffset(ie,Ae))):yt(i.POLYGON_OFFSET_FILL)}function Qe(C){C?Be(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function lt(C){C===void 0&&(C=i.TEXTURE0+V-1),se!==C&&(i.activeTexture(C),se=C)}function U(C,ie,Ae){Ae===void 0&&(se===null?Ae=i.TEXTURE0+V-1:Ae=se);let Ce=Le[Ae];Ce===void 0&&(Ce={type:void 0,texture:void 0},Le[Ae]=Ce),(Ce.type!==C||Ce.texture!==ie)&&(se!==Ae&&(i.activeTexture(Ae),se=Ae),i.bindTexture(C,ie||Ge[C]),Ce.type=C,Ce.texture=ie)}function nt(){let C=Le[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(C){on("WebGLState:",C)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(C){on("WebGLState:",C)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(C){on("WebGLState:",C)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(C){on("WebGLState:",C)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(C){on("WebGLState:",C)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(C){on("WebGLState:",C)}}function _(){try{i.texStorage2D(...arguments)}catch(C){on("WebGLState:",C)}}function m(){try{i.texStorage3D(...arguments)}catch(C){on("WebGLState:",C)}}function H(){try{i.texImage2D(...arguments)}catch(C){on("WebGLState:",C)}}function fe(){try{i.texImage3D(...arguments)}catch(C){on("WebGLState:",C)}}function ne(C){return g[C]!==void 0?g[C]:i.getParameter(C)}function Re(C,ie){g[C]!==ie&&(i.pixelStorei(C,ie),g[C]=ie)}function Fe(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function G(C){We.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),We.copy(C))}function de(C,ie){let Ae=c.get(ie);Ae===void 0&&(Ae=new WeakMap,c.set(ie,Ae));let Ce=Ae.get(C);Ce===void 0&&(Ce=i.getUniformBlockIndex(ie,C.name),i.uniformBlockBinding(ie,Ce,Ce),Ae.set(C,Ce))}function He(C,ie,Ae){let Pe=c.get(ie).get(C);l[Pe]!==Ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,Ae),l[Pe]=Ae)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},se=null,Le={},u={},l={},x=new WeakMap,y=[],b=null,v=!1,p=null,S=null,I=null,w=null,L=null,T=null,f=null,E=new Nn(0,0,0),q=0,O=!1,B=null,X=null,F=null,Q=null,D=null,J.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:yt,bindFramebuffer:Kt,getBoundFramebuffer:xt,drawBuffers:Ut,useProgram:Qt,setBlending:re,setMaterial:ce,setFlipSided:le,setCullFace:vt,setLineWidth:ze,setPolygonOffset:it,setScissorTest:Qe,activeTexture:lt,bindTexture:U,unbindTexture:nt,compressedTexImage2D:dt,compressedTexImage3D:Ke,texImage2D:H,texImage3D:fe,pixelStorei:Re,getParameter:ne,updateUBOMapping:de,uniformBlockBinding:He,texStorage2D:_,texStorage3D:m,texSubImage2D:Ue,texSubImage3D:Wt,compressedTexSubImage2D:Se,compressedTexSubImage3D:_t,scissor:Fe,viewport:G,reset:et}}function Wg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,g=new Set,u,x=new WeakMap,y=new Set,b=new FinalizationRegistry(_=>y.delete(_)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(_,m){return v?new OffscreenCanvas(_,m):Qr("canvas")}function S(_,m,H){let fe=1,ne=_t(_);if((ne.width>H||ne.height>H)&&(fe=H/Math.max(ne.width,ne.height)),fe<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Re=Math.floor(fe*ne.width),Fe=Math.floor(fe*ne.height);u===void 0&&(u=p(Re,Fe));let G=m?p(Re,Fe):u;return G.width=Re,G.height=Fe,G.getContext("2d").drawImage(_,0,0,Re,Fe),sn("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Re+"x"+Fe+")."),G}else return"data"in _&&sn("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),_;return _}function I(_){return _.type===Yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function w(_){i.generateMipmap(_)}function L(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(_,m,H,fe,ne,Re=!1){if(_!==null){if(i[_]!==void 0)return i[_];sn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let Fe;fe&&(Fe=e.get("EXT_texture_norm16"),Fe||sn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=m;if(m===i.RED&&(H===i.FLOAT&&(G=i.R32F),H===i.HALF_FLOAT&&(G=i.R16F),H===i.UNSIGNED_BYTE&&(G=i.R8),H===i.UNSIGNED_SHORT&&Fe&&(G=Fe.R16_EXT),H===i.SHORT&&Fe&&(G=Fe.R16_SNORM_EXT)),m===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.R8UI),H===i.UNSIGNED_SHORT&&(G=i.R16UI),H===i.UNSIGNED_INT&&(G=i.R32UI),H===i.BYTE&&(G=i.R8I),H===i.SHORT&&(G=i.R16I),H===i.INT&&(G=i.R32I)),m===i.RG&&(H===i.FLOAT&&(G=i.RG32F),H===i.HALF_FLOAT&&(G=i.RG16F),H===i.UNSIGNED_BYTE&&(G=i.RG8),H===i.UNSIGNED_SHORT&&Fe&&(G=Fe.RG16_EXT),H===i.SHORT&&Fe&&(G=Fe.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RG8UI),H===i.UNSIGNED_SHORT&&(G=i.RG16UI),H===i.UNSIGNED_INT&&(G=i.RG32UI),H===i.BYTE&&(G=i.RG8I),H===i.SHORT&&(G=i.RG16I),H===i.INT&&(G=i.RG32I)),m===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RGB8UI),H===i.UNSIGNED_SHORT&&(G=i.RGB16UI),H===i.UNSIGNED_INT&&(G=i.RGB32UI),H===i.BYTE&&(G=i.RGB8I),H===i.SHORT&&(G=i.RGB16I),H===i.INT&&(G=i.RGB32I)),m===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),H===i.UNSIGNED_INT&&(G=i.RGBA32UI),H===i.BYTE&&(G=i.RGBA8I),H===i.SHORT&&(G=i.RGBA16I),H===i.INT&&(G=i.RGBA32I)),m===i.RGB&&(H===i.UNSIGNED_SHORT&&Fe&&(G=Fe.RGB16_EXT),H===i.SHORT&&Fe&&(G=Fe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),m===i.RGBA){let de=Re?$r:Cn.getTransfer(ne);H===i.FLOAT&&(G=i.RGBA32F),H===i.HALF_FLOAT&&(G=i.RGBA16F),H===i.UNSIGNED_BYTE&&(G=de===Wn?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Fe&&(G=Fe.RGBA16_EXT),H===i.SHORT&&Fe&&(G=Fe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function f(_,m){let H;return _?m===null||m===Ii||m===ar?H=i.DEPTH24_STENCIL8:m===Yi?H=i.DEPTH32F_STENCIL8:m===Or&&(H=i.DEPTH24_STENCIL8,sn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Ii||m===ar?H=i.DEPTH_COMPONENT24:m===Yi?H=i.DEPTH_COMPONENT32F:m===Or&&(H=i.DEPTH_COMPONENT16),H}function E(_,m){return I(_)===!0||_.isFramebufferTexture&&_.minFilter!==$n&&_.minFilter!==ni?Math.log2(Math.max(m.width,m.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?m.mipmaps.length:1}function q(_){let m=new WeakRef(_);n.get(_).__ref=m,y.add(m),b.register(_,m,m)}function O(_){let m=n.get(_).__ref;m!==void 0&&(y.delete(m),b.unregister(m))}function B(_){F(_.target)}function X(_){Q(_.target)}function F(_){_.removeEventListener("dispose",B),O(_),V(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&g.delete(_)}function Q(_){_.removeEventListener("dispose",X),O(_),oe(_)}function D(){for(let _ of y){let m=_.deref();m!==void 0&&(m.isRenderTarget===!0?Q(m):F(m))}y.clear(),g.clear()}function V(_){let m=n.get(_);if(m.__webglInit===void 0)return;let H=_.source,fe=x.get(H);if(fe){let ne=fe[m.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&Y(_),Object.keys(fe).length===0&&x.delete(H)}n.remove(_)}function Y(_){let m=n.get(_);i.deleteTexture(m.__webglTexture);let H=_.source,fe=x.get(H);delete fe[m.__cacheKey],a.memory.textures--}function oe(_){let m=n.get(_);m.__depthDisposeCallback&&m.__depthDisposeCallback();let H=_.depthTexture;if(H&&H.renderTarget===_&&F(H),_.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(m.__webglFramebuffer[ne]))for(let Re=0;Re<m.__webglFramebuffer[ne].length;Re++)i.deleteFramebuffer(m.__webglFramebuffer[ne][Re]);else i.deleteFramebuffer(m.__webglFramebuffer[ne]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[ne])}else{if(Array.isArray(m.__webglFramebuffer))for(let ne=0;ne<m.__webglFramebuffer.length;ne++)i.deleteFramebuffer(m.__webglFramebuffer[ne]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let ne=0;ne<m.__webglColorRenderbuffer.length;ne++)m.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[ne]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let fe=_.textures;for(let ne=0,Re=fe.length;ne<Re;ne++){let Fe=n.get(fe[ne]);Fe.__webglTexture&&(i.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(fe[ne])}n.remove(_)}let Z=0;function se(){Z=0}function Le(){return Z}function ye(_){Z=_}function Me(){let _=Z;return _>=s.maxTextures&&sn("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,_}function J(_){let m=[];return m.push(_.wrapS),m.push(_.wrapT),m.push(_.wrapR||0),m.push(_.magFilter),m.push(_.minFilter),m.push(_.anisotropy),m.push(_.internalFormat),m.push(_.format),m.push(_.type),m.push(_.generateMipmaps),m.push(_.mipmapsAutoUpdate),m.push(_.premultiplyAlpha),m.push(_.flipY),m.push(_.unpackAlignment),m.push(_.colorSpace),m.join()}function We(_,m){let H=n.get(_);if(_.isVideoTexture&&Wt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&H.__version!==_.version){let fe=_.image;if(fe===null)sn("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)sn("WebGLRenderer: Texture marked for update but image is incomplete");else{re(H,_,m);return}}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+m)}function De(_,m){let H=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){re(H,_,m);return}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+m)}function Ge(_,m){let H=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){re(H,_,m);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+m)}function Be(_,m){let H=n.get(_);if(_.version>0&&H.__version!==_.version){ce(H,_,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+m)}let yt={[er]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Kt={[$n]:i.NEAREST,[Uo]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[eh]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},xt={[sh]:i.NEVER,[Nc]:i.ALWAYS,[rh]:i.LESS,[Ic]:i.LEQUAL,[ah]:i.EQUAL,[Lc]:i.GEQUAL,[oh]:i.GREATER,[lh]:i.NOTEQUAL};function Ut(_,m){let H=m.magFilter,fe=m.minFilter;if(m.type===Yi&&m.format!==cs&&m.format!==fs&&e.has("OES_texture_float_linear")===!1&&((H!==$n||fe!==$n&&fe!==Uo)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=$n,fe=fe!==$n&&fe!==ni&&m.mipmaps.length>0?Uo:$n),i.texParameteri(_,i.TEXTURE_WRAP_S,yt[m.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,yt[m.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,yt[m.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,Kt[H]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,Kt[fe]),m.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,xt[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===$n||m.minFilter!==Sc&&m.minFilter!==_i||m.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Qt(_,m){let H=!1;_.__webglInit===void 0&&(_.__webglInit=!0,m.addEventListener("dispose",B),q(m));let fe=m.source,ne=x.get(fe);ne===void 0&&(ne={},x.set(fe,ne));let Re=J(m);if(Re!==_.__cacheKey){ne[Re]===void 0&&(ne[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[Re].usedTimes++;let Fe=ne[_.__cacheKey];Fe!==void 0&&(ne[_.__cacheKey].usedTimes--,Fe.usedTimes===0&&Y(m)),_.__cacheKey=Re,_.__webglTexture=ne[Re].texture}return H}function Rt(_,m,H){return Math.floor(Math.floor(_/H)/m)}function $t(_,m,H,fe){let Re=_.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,H,fe,m.data);else{Re.sort((et,C)=>et.start-C.start);let Fe=0;for(let et=1;et<Re.length;et++){let C=Re[Fe],ie=Re[et],Ae=C.start+C.count,Ce=Rt(ie.start,m.width,4),Pe=Rt(C.start,m.width,4);ie.start<=Ae+1&&Ce===Pe&&Rt(ie.start+ie.count-1,m.width,4)===Ce?C.count=Math.max(C.count,ie.start+ie.count-C.start):(++Fe,Re[Fe]=ie)}Re.length=Fe+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let et=0,C=Re.length;et<C;et++){let ie=Re[et],Ae=Math.floor(ie.start/4),Ce=Math.ceil(ie.count/4),Pe=Ae%m.width,Ve=Math.floor(Ae/m.width),ot=Ce,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Ve,ot,W,H,fe,m.data)}_.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function re(_,m,H){let fe=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(fe=i.TEXTURE_3D);let ne=Qt(_,m),Re=m.source;t.bindTexture(fe,_.__webglTexture,i.TEXTURE0+H);let Fe=n.get(Re);if(Re.version!==Fe.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let W=Cn.getPrimaries(Cn.workingColorSpace),_e=m.colorSpace===ts?null:Cn.getPrimaries(m.colorSpace),ge=m.colorSpace===ts||W===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let de=S(m.image,!1,s.maxTextureSize);de=Se(m,de);let He=r.convert(m.format,m.colorSpace),et=r.convert(m.type),C=T(m.internalFormat,He,et,m.normalized,m.colorSpace,m.isVideoTexture);Ut(fe,m);let ie,Ae=m.mipmaps,Ce=m.isVideoTexture!==!0,Pe=Fe.__version===void 0||ne===!0,Ve=Re.dataReady,ot=E(m,de);if(m.isDepthTexture)C=f(m.format===fs,m.type),Pe&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,C,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,C,de.width,de.height,0,He,et,null));else if(m.isDataTexture)if(Ae.length>0){Ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,ot,C,Ae[0].width,Ae[0].height);for(let W=0,_e=Ae.length;W<_e;W++)ie=Ae[W],Ce?Ve&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ie.width,ie.height,He,et,ie.data):t.texImage2D(i.TEXTURE_2D,W,C,ie.width,ie.height,0,He,et,ie.data);m.generateMipmaps=!1}else Ce?(Pe&&t.texStorage2D(i.TEXTURE_2D,ot,C,de.width,de.height),Ve&&$t(m,de,He,et)):t.texImage2D(i.TEXTURE_2D,0,C,de.width,de.height,0,He,et,de.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Ce&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,C,Ae[0].width,Ae[0].height,de.depth);for(let W=0,_e=Ae.length;W<_e;W++)if(ie=Ae[W],m.format!==Bi)if(He!==null)if(Ce){if(Ve)if(m.layerUpdates.size>0){let ge=Hc(ie.width,ie.height,m.format,m.type);for(let be of m.layerUpdates){let ct=ie.data.subarray(be*ge/ie.data.BYTES_PER_ELEMENT,(be+1)*ge/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,be,ie.width,ie.height,1,He,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ie.width,ie.height,de.depth,He,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,C,ie.width,ie.height,de.depth,0,ie.data,0,0);else sn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ie.width,ie.height,de.depth,He,et,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,C,ie.width,ie.height,de.depth,0,He,et,ie.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{Ce&&Pe&&t.texStorage2D(i.TEXTURE_2D,ot,C,Ae[0].width,Ae[0].height);for(let W=0,_e=Ae.length;W<_e;W++)ie=Ae[W],m.format!==Bi?He!==null?Ce?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,ie.width,ie.height,He,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,W,C,ie.width,ie.height,0,ie.data):sn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Ve&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ie.width,ie.height,He,et,ie.data):t.texImage2D(i.TEXTURE_2D,W,C,ie.width,ie.height,0,He,et,ie.data)}else if(m.isDataArrayTexture)if(Ce){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,C,de.width,de.height,de.depth),Ve)if(m.layerUpdates.size>0){let W=Hc(de.width,de.height,m.format,m.type);for(let _e of m.layerUpdates){let ge=de.data.subarray(_e*W/de.data.BYTES_PER_ELEMENT,(_e+1)*W/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,de.width,de.height,1,He,et,ge)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,He,et,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,de.width,de.height,de.depth,0,He,et,de.data);else if(m.isData3DTexture)Ce?(Pe&&t.texStorage3D(i.TEXTURE_3D,ot,C,de.width,de.height,de.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,He,et,de.data)):t.texImage3D(i.TEXTURE_3D,0,C,de.width,de.height,de.depth,0,He,et,de.data);else if(m.isFramebufferTexture){if(Pe)if(Ce)t.texStorage2D(i.TEXTURE_2D,ot,C,de.width,de.height);else{let W=de.width,_e=de.height;for(let ge=0;ge<ot;ge++)t.texImage2D(i.TEXTURE_2D,ge,C,W,_e,0,He,et,null),W>>=1,_e>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let W=i.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==W){W.appendChild(de),g.add(m),W.onpaint=ct=>{let Mt=ct.changedElements;for(let nn of g)Mt.includes(nn.image)&&(nn.needsUpdate=!0)},W.requestPaint();return}let _e;try{_e=W.getElementImageDefaultSize(de)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;W.requestPaint();return}let ge=Math.ceil(_e.width),be=Math.ceil(_e.height);if(ge===0||be===0)return;(Pe||_.__width!==ge||_.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,be,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=ge,_.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:ge,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Ce&&Pe){let W=_t(Ae[0]);t.texStorage2D(i.TEXTURE_2D,ot,C,W.width,W.height)}for(let W=0,_e=Ae.length;W<_e;W++)ie=Ae[W],Ce?Ve&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,He,et,ie):t.texImage2D(i.TEXTURE_2D,W,C,He,et,ie);m.generateMipmaps=!1}else if(Ce){if(Pe){let W=_t(de);t.texStorage2D(i.TEXTURE_2D,ot,C,W.width,W.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,et,de)}else t.texImage2D(i.TEXTURE_2D,0,C,He,et,de);I(m)&&m.mipmapsAutoUpdate===!0&&w(fe),Fe.__version=Re.version,m.onUpdate&&m.onUpdate(m)}_.__version=m.version}function ce(_,m,H){if(m.image.length!==6)return;let fe=Qt(_,m),ne=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+H);let Re=n.get(ne);if(ne.version!==Re.__version||fe===!0){t.activeTexture(i.TEXTURE0+H);let Fe=Cn.getPrimaries(Cn.workingColorSpace),G=m.colorSpace===ts?null:Cn.getPrimaries(m.colorSpace),de=m.colorSpace===ts||Fe===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let He=m.isCompressedTexture||m.image[0].isCompressedTexture,et=m.image[0]&&m.image[0].isDataTexture,C=[];for(let be=0;be<6;be++)!He&&!et?C[be]=S(m.image[be],!0,s.maxCubemapSize):C[be]=et?m.image[be].image:m.image[be],C[be]=Se(m,C[be]);let ie=C[0],Ae=r.convert(m.format,m.colorSpace),Ce=r.convert(m.type),Pe=T(m.internalFormat,Ae,Ce,m.normalized,m.colorSpace),Ve=m.isVideoTexture!==!0,ot=Re.__version===void 0||fe===!0,W=ne.dataReady,_e=E(m,ie);Ut(i.TEXTURE_CUBE_MAP,m);let ge;if(m.isDepthTexture){if(Pe=f(m.format===fs,m.type),ot)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ie.width,ie.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Pe,ie.width,ie.height,0,Ae,Ce,null)}else if(He){Ve&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Pe,ie.width,ie.height);for(let be=0;be<6;be++){ge=C[be].mipmaps;for(let ct=0;ct<ge.length;ct++){let Mt=ge[ct];m.format!==Bi?Ae!==null?Ve?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Mt.width,Mt.height,Ae,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,Pe,Mt.width,Mt.height,0,Mt.data):sn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,0,0,Mt.width,Mt.height,Ae,Ce,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct,Pe,Mt.width,Mt.height,0,Ae,Ce,Mt.data)}}}else{if(ge=m.mipmaps,Ve&&ot){ge.length>0&&_e++;let be=_t(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Pe,be.width,be.height)}for(let be=0;be<6;be++)if(et){Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,C[be].width,C[be].height,Ae,Ce,C[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Pe,C[be].width,C[be].height,0,Ae,Ce,C[be].data);for(let ct=0;ct<ge.length;ct++){let nn=ge[ct].image[be].image;Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,nn.width,nn.height,Ae,Ce,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,Pe,nn.width,nn.height,0,Ae,Ce,nn.data)}}else{Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Ae,Ce,C[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Pe,Ae,Ce,C[be]);for(let ct=0;ct<ge.length;ct++){let Mt=ge[ct];Ve?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,0,0,Ae,Ce,Mt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,ct+1,Pe,Ae,Ce,Mt.image[be])}}}I(m)&&m.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Re.__version=ne.version,m.onUpdate&&m.onUpdate(m)}_.__version=m.version}function le(_,m,H,fe,ne,Re){let Fe=r.convert(H.format,H.colorSpace),G=r.convert(H.type),de=T(H.internalFormat,Fe,G,H.normalized,H.colorSpace),He=n.get(m),et=n.get(H);if(et.__renderTarget=m,!He.__hasExternalTextures){let C=Math.max(1,m.width>>Re),ie=Math.max(1,m.height>>Re);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Re,de,C,ie,m.depth,0,Fe,G,null):t.texImage2D(ne,Re,de,C,ie,0,Fe,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),Ue(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ne,et.__webglTexture,0,Ke(m)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ne,et.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(_,m,H){if(i.bindRenderbuffer(i.RENDERBUFFER,_),m.depthBuffer){let fe=m.depthTexture,ne=fe&&fe.isDepthTexture?fe.type:null,Re=f(m.stencilBuffer,ne),Fe=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(m),Re,m.width,m.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(m),Re,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,Re,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,_)}else{let fe=m.textures;for(let ne=0;ne<fe.length;ne++){let Re=fe[ne],Fe=r.convert(Re.format,Re.colorSpace),G=r.convert(Re.type),de=T(Re.internalFormat,Fe,G,Re.normalized,Re.colorSpace);Ue(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(m),de,m.width,m.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(m),de,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,de,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(_,m,H){let fe=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(m.depthTexture);ne.__renderTarget=m;let Re=fe?m.depthTexture.image[0]:m.depthTexture.image;(!ne.__webglTexture||Re.width!==m.width||Re.height!==m.height)&&(Re.width=m.width,Re.height=m.height,m.depthTexture.needsUpdate=!0),fe?Be(m.depthTexture,0):We(m.depthTexture,0);let Fe=ne.__webglTexture,G=Ke(m),de=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,He=m.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===cs)Ue(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,de,Fe,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,He,de,Fe,0);else if(m.depthTexture.format===fs)Ue(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,de,Fe,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,He,de,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(_){let m=n.get(_),H=_.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==_.depthTexture){let fe=_.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),fe){let ne=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,fe.removeEventListener("dispose",ne)};fe.addEventListener("dispose",ne),m.__depthDisposeCallback=ne}m.__boundDepthTexture=fe}if(_.depthTexture&&!m.__autoAllocateDepthBuffer)if(H)for(let fe=0;fe<6;fe++)ze(m.__webglFramebuffer[fe],_,fe);else _.texture.mipmaps.length>0?ze(m.__webglFramebuffer[0],_,0):ze(m.__webglFramebuffer,_,0);else if(H){m.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[fe]),m.__webglDepthbuffer[fe]===void 0)m.__webglDepthbuffer[fe]=i.createRenderbuffer(),vt(m.__webglDepthbuffer[fe],_,!1);else{let ne=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=m.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Re)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),vt(m.__webglDepthbuffer,_,!1);else{let ne=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(_,m,H){let fe=n.get(_);m!==void 0&&le(fe.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&it(_)}function lt(_){let m=_.texture,H=n.get(_),fe=n.get(m);_.addEventListener("dispose",X),q(_);let ne=_.textures,Re=_.isWebGLCubeRenderTarget===!0,Fe=ne.length>1;if(Fe||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=m.version,a.memory.textures++),Re){H.__webglFramebuffer=[];for(let G=0;G<6;G++)if(m.mipmaps.length>0){H.__webglFramebuffer[G]=[];for(let de=0;de<m.mipmaps.length;de++)H.__webglFramebuffer[G][de]=i.createFramebuffer()}else H.__webglFramebuffer[G]=i.createFramebuffer()}else{if(m.mipmaps.length>0){H.__webglFramebuffer=[];for(let G=0;G<m.mipmaps.length;G++)H.__webglFramebuffer[G]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let G=0,de=ne.length;G<de;G++){let He=n.get(ne[G]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&Ue(_)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let G=0;G<ne.length;G++){let de=ne[G];H.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);let He=r.convert(de.format,de.colorSpace),et=r.convert(de.type),C=T(de.internalFormat,He,et,de.normalized,de.colorSpace,_.isXRRenderTarget===!0),ie=Ke(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,C,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,H.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(H.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,m);for(let G=0;G<6;G++)if(m.mipmaps.length>0)for(let de=0;de<m.mipmaps.length;de++)le(H.__webglFramebuffer[G][de],_,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,de);else le(H.__webglFramebuffer[G],_,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);I(m)?w(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let G=0,de=ne.length;G<de;G++){let He=ne[G],et=n.get(He),C=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(C=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,et.__webglTexture),Ut(C,He),le(H.__webglFramebuffer,_,He,i.COLOR_ATTACHMENT0+G,C,0),I(He)&&w(C)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(G=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,fe.__webglTexture),Ut(G,m),m.mipmaps.length>0)for(let de=0;de<m.mipmaps.length;de++)le(H.__webglFramebuffer[de],_,m,i.COLOR_ATTACHMENT0,G,de);else le(H.__webglFramebuffer,_,m,i.COLOR_ATTACHMENT0,G,0);I(m)?w(G):m.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&it(_)}function U(_){let m=_.textures;for(let H=0,fe=m.length;H<fe;H++){let ne=m[H];if(I(ne)&&ne.mipmapsAutoUpdate===!0){let Re=L(_),Fe=n.get(ne).__webglTexture;t.bindTexture(Re,Fe),w(Re),t.unbindTexture()}}}let nt=[];function dt(_){if(_.samples>0){if(Ue(_)===!1){let m=_.textures,H=_.width,fe=_.height,ne=i.COLOR_BUFFER_BIT,Re=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(_),G=m.length>1;if(G)for(let He=0;He<m.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let He=0;He<m.length;He++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[He]);let et=n.get(m[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,H,fe,0,0,H,fe,ne,i.NEAREST),l===!0&&(nt.length=0,nt.push(i.COLOR_ATTACHMENT0+He),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&nt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let He=0;He<m.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[He]);let et=n.get(m[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let m=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function Ke(_){return Math.min(s.maxSamples,_.samples)}function Ue(_){let m=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Wt(_){let m=a.render.frame;h.get(_)!==m&&(h.set(_,m),_.update())}function Se(_,m){let H=_.colorSpace,fe=_.format,ne=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||H!==tr&&H!==ts&&(Cn.getTransfer(H)===Wn?(fe!==Bi||ne!==Si)&&sn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):on("WebGLTextures: Unsupported texture color space:",H)),m}function _t(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Me,this.resetTextureUnits=se,this.getTextureUnits=Le,this.setTextureUnits=ye,this.setTexture2D=We,this.setTexture2DArray=De,this.setTexture3D=Ge,this.setTextureCube=Be,this.rebindTextures=Qe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ue,this.dispose=D}function qg(i,e){function t(n,s=ts){let r,a=Cn.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===Bi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===pa)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===va)if(a===Wn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===qo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===Ko||n===$o||n===Jo||n===_a||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return a===Wn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$o)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return a===Wn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===Wn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===ya||n===vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:Xg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends us{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,u=null,x=null,y=null,b=typeof XRWebGLBinding<"u",v=new $c,p={},S=t.getContextAttributes(),I=null,w=null,L=[],T=[],f=new Jt,E=null,q=null,O=new ai;O.viewport=new tn;let B=new ai;B.viewport=new tn;let X=[O,B],F=new Do,Q=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let We=L[J];return We===void 0&&(We=new Cr,L[J]=We),We.getTargetRaySpace()},this.getControllerGrip=function(J){let We=L[J];return We===void 0&&(We=new Cr,L[J]=We),We.getGripSpace()},this.getHand=function(J){let We=L[J];return We===void 0&&(We=new Cr,L[J]=We),We.getHandSpace()};function V(J){let We=T.indexOf(J.inputSource);if(We===-1)return;let De=L[We];De!==void 0&&(De.update(J.inputSource,J.frame,c||a),De.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",oe);for(let J=0;J<L.length;J++){let We=T[J];We!==null&&(T[J]=null,L[J].disconnect(We))}Q=null,D=null,v.reset();for(let J in p)delete p[J];if(e.setRenderTarget(I),x=null,u=null,g=null,s=null,w=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(f.width,f.height,!1),q!==null){let J=q.camera;J.fov=q.fov,J.zoom=q.zoom,J.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&sn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&sn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(f),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ge=null,Be=null;S.depth&&(Be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=S.stencil?fs:cs,Ge=S.stencil?ar:Ii);let yt={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new pi(u.textureWidth,u.textureHeight,{format:Bi,type:Si,depthTexture:new Wi(u.textureWidth,u.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new pi(x.framebufferWidth,x.framebufferHeight,{format:Bi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function oe(J){for(let We=0;We<J.removed.length;We++){let De=J.removed[We],Ge=T.indexOf(De);Ge>=0&&(T[Ge]=null,L[Ge].disconnect(De))}for(let We=0;We<J.added.length;We++){let De=J.added[We],Ge=T.indexOf(De);if(Ge===-1){for(let yt=0;yt<L.length;yt++)if(yt>=T.length){T.push(De),Ge=yt;break}else if(T[yt]===null){T[yt]=De,Ge=yt;break}if(Ge===-1)break}let Be=L[Ge];Be&&Be.connect(De)}}function Z(J,We){We===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(We.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let We=J.near,De=J.far;v.texture!==null&&(v.depthNear>0&&(We=v.depthNear),v.depthFar>0&&(De=v.depthFar)),F.near=B.near=O.near=We,F.far=B.far=O.far=De,(Q!==F.near||D!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Q=F.near,D=F.far),F.layers.mask=J.layers.mask|6,O.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let Ge=J.parent,Be=F.cameras;Z(F,Ge);for(let yt=0;yt<Be.length;yt++)Z(Be[yt],Ge);F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse),q===null&&J.isPerspectiveCamera&&(q={camera:J,fov:J.fov,zoom:J.zoom}),se(J,F,Ge)};function se(J,We,De){De===null?J.matrix.copy(We.matrixWorld):(J.matrix.copy(De.matrixWorld),J.matrix.invert(),J.matrix.multiply(We.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(We.projectionMatrix),J.projectionMatrixInverse.copy(We.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ho*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&x===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let Le=null;function ye(J,We){if(h=We.getViewerPose(c||a),y=We,h!==null){let De=h.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let Ge=!1;De.length!==F.cameras.length&&(F.cameras.length=0,Ge=!0);for(let xt=0;xt<De.length;xt++){let Ut=De[xt],Qt=null;if(x!==null)Qt=x.getViewport(Ut);else{let $t=g.getViewSubImage(u,Ut);Qt=$t.viewport,xt===0&&(e.setRenderTargetTextures(w,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(w))}let Rt=X[xt];Rt===void 0&&(Rt=new ai,Rt.layers.enable(xt),Rt.viewport=new tn,X[xt]=Rt),Rt.matrix.fromArray(Ut.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Ut.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),xt===0&&(F.matrix.copy(Rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ge===!0&&F.cameras.push(Rt)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=n.getBinding();let xt=g.getDepthInformation(De[0]);xt&&xt.isValid&&xt.texture&&v.init(xt,s.renderState)}if(Be&&Be.includes("camera-access")&&b){e.state.unbindTexture(),g=n.getBinding();for(let xt=0;xt<De.length;xt++){let Ut=De[xt].camera;if(Ut){let Qt=p[Ut];Qt||(Qt=new oa,p[Ut]=Qt);let Rt=g.getCameraImage(Ut);Qt.sourceTexture=Rt}}}}for(let De=0;De<L.length;De++){let Ge=T[De],Be=L[De];Ge!==null&&Be!==void 0&&Be.update(Ge,We,c||a)}Le&&Le(J,We),We.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:We}),y=null}let Me=new zh;Me.setAnimationLoop(ye),this.setAnimationLoop=function(J){Le=J},this.dispose=function(){}}},Zg=new ut,Kh=new hn;Kh.set(-1,0,0,0,1,0,0,0,1);function Kg(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,Oc(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,S,I,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(v,p):p.isMeshLambertMaterial?(r(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(v,p),g(v,p)):p.isMeshPhongMaterial?(r(v,p),h(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(v,p),u(v,p),p.isMeshPhysicalMaterial&&x(v,p,w)):p.isMeshMatcapMaterial?(r(v,p),y(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,S,I):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===wi&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===wi&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let S=e.get(p),I=S.envMap,w=S.envMapRotation;I&&(v.envMap.value=I,v.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Kh),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,S,I){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*S,v.scale.value=I*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function g(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function x(v,p,S){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wi&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let S=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,e,t,n){let s={},r={};function a(S,I){let w=I.program;n.uniformBlockBinding(S,w,s[S.id])}function o(S,I){let w=s[S.id];w===void 0&&(y(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",v));let L=I.program;n.updateUBOMapping(S,L);let T=e.render.frame;r[S.id]!==T&&(c(S),r[S.id]=T)}function l(S){let I=i.createBuffer(),w=S.__size,L=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,w,L),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(S){let I=s[S.id],w=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,f=w.length;T<f;T++){let E=w[T];if(Array.isArray(E))for(let q=0,O=E.length;q<O;q++)h(E[q],T,q,L);else h(E,T,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,I,w,L){if(u(S,I,w,L)===!0){let T=S.__offset,f=S.value;if(Array.isArray(f)){let E=0;for(let q=0;q<f.length;q++){let O=f[q],B=b(O,!0);g(O,S.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function g(S,I,w){typeof S=="number"||typeof S=="boolean"?I[w]=S:S.isMatrix3?(I[w]=S.elements[0],I[w+1]=S.elements[1],I[w+2]=S.elements[2],I[w+3]=0,I[w+4]=S.elements[3],I[w+5]=S.elements[4],I[w+6]=S.elements[5],I[w+7]=0,I[w+8]=S.elements[6],I[w+9]=S.elements[7],I[w+10]=S.elements[8],I[w+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-w),w):S.toArray(I,w)}function u(S,I,w,L){let T=S.value,f=I+"_"+w;if(Array.isArray(T)){L[f]===void 0&&(L[f]=[]);let E=L[f],q=!1;for(let O=0;O<T.length;O++)x(T[O],E,O)===!0&&(q=!0);return q}return x(T,L,f)}function x(S,I,w){if(I[w]===void 0)return typeof S=="number"||typeof S=="boolean"?I[w]=S:ArrayBuffer.isView(S)?I[w]=S.slice():I[w]=S.clone(),!0;{let L=I[w];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return I[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(L.equals(S)===!1)return L.copy(S),!0}}return!1}function y(S){let I=S.uniforms,w=0,L=16;for(let f=0,E=I.length;f<E;f++){let q=Array.isArray(I[f])?I[f]:[I[f]];for(let O=0,B=q.length;O<B;O++){let X=q[O],F=Array.isArray(X.value)?X.value:[X.value],Q=Array.isArray(I[f])||Array.isArray(X.value),D=w;for(let Y=0,oe=F.length;Y<oe;Y++){let Z=F[Y],se=b(Z,Q),Le=w%L,ye=Le%se.boundary,Me=Le+ye;w+=ye,Me!==0&&L-Me<se.storage&&(w+=L-Me),Y===0&&(D=w),w+=se.storage}let V=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new V((w-D)/Float32Array.BYTES_PER_ELEMENT),X.__offset=D}}let T=w%L;return T>0&&(w+=L-T),S.__size=w,S.__cache={},this}function b(S,I){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?sn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):sn("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(S){let I=S.target;I.removeEventListener("dispose",v),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var Jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Qg(){return ps===null&&(ps=new ir(Jg,16,16,Xs,Ai),ps.name="DFG_LUT",ps.minFilter=ni,ps.magFilter=ni,ps.wrapS=Fi,ps.wrapT=Fi,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var Tl=class{constructor(e={}){let{canvas:t=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:x=Si}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let b=x,v=new Set([ko,Vo,Ho]),p=new Set([Si,Ii,Or,ar,Bo,zo]),S=new Uint32Array(4),I=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,T=null,f=[],E=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,B=!1,X=null,F=null,Q=null,D=null;this._outputColorSpace=ui;let V=0,Y=0,oe=null,Z=-1,se=null,Le=new tn,ye=new tn,Me=null,J=new Nn(0),We=0,De=t.width,Ge=t.height,Be=1,yt=null,Kt=null,xt=new tn(0,0,De,Ge),Ut=new tn(0,0,De,Ge),Qt=!1,Rt=new Ts,$t=new go,re=!1,ce=!1,le=new ut,vt=new ae,ze=new tn,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function lt(){return oe===null?Be:1}let U=n;function nt(M,z){return t.getContext(M,z)}let dt,Ke,Ue,Wt,Se,_t,_,m,H,fe,ne,Re,Fe,G,de,He,et,C,ie,Ae,Ce,Pe,Ve;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let z="webgl2";if(U=nt(z,M),U===null)throw nt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(M){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",be,!1),on("WebGLRenderer: "+M.message),M}function ot(){dt=new c0(U),dt.init(),Ce=new qg(U,dt),Ke=new Qm(U,dt,e,Ce),Ue=new Gg(U,dt),Ke.reversedDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),F=U.createFramebuffer(),Q=U.createFramebuffer(),D=U.createFramebuffer(),Wt=new d0(U),Se=new Cg,_t=new Wg(U,dt,Ue,Se,Ke,Ce,Wt),_=new l0(O),m=new hf(U),Pe=new $m(U,m),H=new u0(U,m,Wt,Pe),fe=new p0(U,H,m,Pe,Wt),C=new f0(U,Ke,_t),de=new jm(Se),ne=new Rg(O,_,dt,Ke,Pe,de),Re=new Kg(O,Se),Fe=new Ig,G=new Og(dt),et=new Km(O,_,Ue,fe,y,l),He=new kg(O,fe,Ke),Ve=new $g(U,Wt,Ke,Ue),ie=new Jm(U,dt,Wt),Ae=new h0(U,dt,Wt),Wt.programs=ne.programs,O.capabilities=Ke,O.extensions=dt,O.properties=Se,O.renderLists=Fe,O.shadowMap=He,O.state=Ue,O.info=Wt}b!==Si&&(q=new g0(b,t.width,t.height,o,s,r));let W=new Jc(O,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=dt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=dt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(M){M===void 0||M===Be||(Be=M,this.setSize(De,Ge,!1))},this.getSize=function(M){return M.set(De,Ge)},this.setSize=function(M,z,pe=!0){if(W.isPresenting){sn("WebGLRenderer: Can't change size while VR device is presenting.");return}De=M,Ge=z,t.width=Math.floor(M*Be),t.height=Math.floor(z*Be),pe===!0&&(t.style.width=M+"px",t.style.height=z+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(De*Be,Ge*Be).floor()},this.setDrawingBufferSize=function(M,z,pe){De=M,Ge=z,Be=pe,t.width=Math.floor(M*pe),t.height=Math.floor(z*pe),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(b===Si){on("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){sn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Le)},this.getViewport=function(M){return M.copy(xt)},this.setViewport=function(M,z,pe,j){M.isVector4?xt.set(M.x,M.y,M.z,M.w):xt.set(M,z,pe,j),Ue.viewport(Le.copy(xt).multiplyScalar(lt()).round())},this.getScissor=function(M){return M.copy(Ut)},this.setScissor=function(M,z,pe,j){M.isVector4?Ut.set(M.x,M.y,M.z,M.w):Ut.set(M,z,pe,j),Ue.scissor(ye.copy(Ut).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(M){Ue.setScissorTest(Qt=M)},this.setOpaqueSort=function(M){yt=M},this.setTransparentSort=function(M){Kt=M},this.getClearColor=function(M){return M.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,pe=!0){let j=0;if(M){let ue=!1;if(oe!==null){let Oe=oe.texture.format;ue=v.has(Oe)}if(ue){let Oe=oe.texture.type,rt=p.has(Oe),ke=et.getClearColor(),qe=et.getClearAlpha(),pt=ke.r,Ht=ke.g,kt=ke.b;rt?(S[0]=pt,S[1]=Ht,S[2]=kt,S[3]=qe,U.clearBufferuiv(U.COLOR,0,S)):(I[0]=pt,I[1]=Ht,I[2]=kt,I[3]=qe,U.clearBufferiv(U.COLOR,0,I))}else j|=U.COLOR_BUFFER_BIT}z&&(j|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",be,!1),q!==null&&q.dispose(),et.dispose(),Fe.dispose(),G.dispose(),_t.dispose(),Se.dispose(),_.dispose(),fe.dispose(),H.dispose(),Pe.dispose(),Ve.dispose(),ne.dispose(),W.dispose(),W.removeEventListener("sessionstart",xn),W.removeEventListener("sessionend",Yt),Dn.stop()};function _e(M){M.preventDefault(),Fc("WebGLRenderer: Context Lost."),B=!0}function ge(){Fc("WebGLRenderer: Context Restored."),B=!1;let M=Wt.autoReset,z=He.enabled,pe=He.autoUpdate,j=He.needsUpdate,ue=He.type;ot(),Wt.autoReset=M,He.enabled=z,He.autoUpdate=pe,He.needsUpdate=j,He.type=ue}function be(M){on("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ct(M){let z=M.target;z.removeEventListener("dispose",ct),Mt(z)}function Mt(M){nn(M),Se.remove(M)}function nn(M){let z=Se.get(M).programs;z!==void 0&&(z.forEach(function(pe){ne.releaseProgram(pe)}),(M.isShaderMaterial||M.isNodeMaterial)&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,pe,j,ue,Oe){z===null&&(z=it);let rt=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,ke=It(M,z,pe,j,ue);Ue.setMaterial(j,rt);let qe=pe.index,pt=1;if(j.wireframe===!0){if(qe=H.getWireframeAttribute(pe),qe===void 0)return;pt=2}let Ht=pe.drawRange,kt=pe.attributes.position,At=Ht.start*pt,jt=(Ht.start+Ht.count)*pt;Oe!==null&&(At=Math.max(At,Oe.start*pt),jt=Math.min(jt,(Oe.start+Oe.count)*pt)),qe!==null?(At=Math.max(At,0),jt=Math.min(jt,qe.count)):kt!=null&&(At=Math.max(At,0),jt=Math.min(jt,kt.count));let mn=jt-At;if(mn<0||mn===1/0)return;Pe.setup(ue,j,ke,pe,qe);let gn,rn=ie;if(qe!==null&&(gn=m.get(qe),rn=Ae,rn.setIndex(gn)),ue.isMesh)j.wireframe===!0?(Ue.setLineWidth(j.wireframeLinewidth*lt()),rn.setMode(U.LINES)):rn.setMode(U.TRIANGLES);else if(ue.isLine){let dn=j.linewidth;dn===void 0&&(dn=1),Ue.setLineWidth(dn*lt()),ue.isLineSegments?rn.setMode(U.LINES):ue.isLineLoop?rn.setMode(U.LINE_LOOP):rn.setMode(U.LINE_STRIP)}else ue.isPoints?rn.setMode(U.POINTS):ue.isSprite&&rn.setMode(U.TRIANGLES);if(ue.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))rn.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let dn=ue._multiDrawStarts,st=ue._multiDrawCounts,Vn=ue._multiDrawCount,Ye=qe?m.get(qe).bytesPerElement:1,Fn=Se.get(j).currentProgram.getUniforms();for(let _n=0;_n<Vn;_n++)Fn.setValue(U,"_gl_DrawID",_n),rn.render(dn[_n]/Ye,st[_n])}else if(ue.isInstancedMesh)rn.renderInstances(At,mn,ue.count);else if(pe.isInstancedBufferGeometry){let dn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,st=Math.min(pe.instanceCount,dn);rn.renderInstances(At,mn,st)}else rn.render(At,mn)};function he(M,z,pe,j){X!==null&&M.isNodeMaterial&&X.setObject(j,M),re===!0&&de.setState(M,pe,!1),M.transparent===!0&&M.side===vi&&M.forceSinglePass===!1?(M.side=wi,M.needsUpdate=!0,ee(M,z,j),M.side=Ws,M.needsUpdate=!0,ee(M,z,j),M.side=vi):ee(M,z,j)}this.compile=function(M,z,pe=null){pe===null&&(pe=M),X!==null&&X.renderStart(M,z,pe),T=G.get(pe),T.init(z),E.push(T),pe.traverseVisible(function(ue){ue.isLight&&ue.layers.test(z.layers)&&(T.pushLight(ue),ue.castShadow&&T.pushShadow(ue))}),M!==pe&&M.traverseVisible(function(ue){ue.isLight&&ue.layers.test(z.layers)&&(T.pushLight(ue),ue.castShadow&&T.pushShadow(ue))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,re=de.init(this.clippingPlanes,ce),re===!0&&de.setGlobalState(this.clippingPlanes,z),X!==null&&He.render(T.state.shadowsArray,pe,z);let j=new Set;return M.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Oe=ue.material;if(Oe)if(Array.isArray(Oe))for(let rt=0;rt<Oe.length;rt++){let ke=Oe[rt];he(ke,pe,z,ue),j.add(ke)}else he(Oe,pe,z,ue),j.add(Oe)}),T=E.pop(),X!==null&&X.renderEnd(),j},this.compileAsync=function(M,z,pe=null){let j=this.compile(M,z,pe);return new Promise(ue=>{function Oe(){if(j.forEach(function(rt){let qe=Se.get(rt).currentProgram;(qe===void 0||qe.isReady())&&j.delete(rt)}),j.size===0){ue(M);return}setTimeout(Oe,10)}dt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Bt=null;function Vt(M){Bt&&Bt(M)}function xn(){Dn.stop()}function Yt(){Dn.start()}let Dn=new zh;Dn.setAnimationLoop(Vt),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(M){Bt=M,W.setAnimationLoop(M),M===null?Dn.stop():Dn.start()},W.addEventListener("sessionstart",xn),W.addEventListener("sessionend",Yt),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){on("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;X!==null&&X.renderStart(M,z);let pe=W.enabled===!0&&W.isPresenting===!0,j=q!==null&&(oe===null||pe)&&q.begin(O,oe);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(z),z=W.getCamera()),M.isScene===!0&&M.onBeforeRender(O,M,z,oe),T=G.get(M,E.length),T.init(z),T.state.textureUnits=_t.getTextureUnits(),E.push(T),le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?$t.setFromArrayCamera(z):Rt.setFromProjectionMatrix(le,Hi,z.reversedDepth),ce=this.localClippingEnabled,re=de.init(this.clippingPlanes,ce),L=Fe.get(M,f.length),L.init(),f.push(L),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let rt=O.xr.getDepthSensingMesh();rt!==null&&Hn(rt,z,-1/0,O.sortObjects)}Hn(M,z,0,O.sortObjects),L.finish(),X!==null&&X.updateLights(T.state.lightsArray),O.sortObjects===!0&&L.sort(yt,Kt),Qe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Qe&&et.addToRenderList(L,M),this.info.autoReset===!0&&this.info.reset(),re===!0&&de.beginShadows();let ue=T.state.shadowsArray;if(He.render(ue,M,z),re===!0&&de.endShadows(),(j&&q.hasRenderPass())===!1){let rt=L.opaque,ke=L.transmissive;if(T.setupLights(),z.isArrayCamera){let qe=z.cameras;if(ke.length>0)for(let pt=0,Ht=qe.length;pt<Ht;pt++){let kt=qe[pt];Tt(rt,ke,M,kt)}Qe&&et.render(M);for(let pt=0,Ht=qe.length;pt<Ht;pt++){let kt=qe[pt];tt(L,M,kt,kt.viewport)}}else ke.length>0&&Tt(rt,ke,M,z),Qe&&et.render(M),tt(L,M,z)}oe!==null&&Y===0&&(_t.updateMultisampleRenderTarget(oe),_t.updateRenderTargetMipmap(oe)),j&&q.end(O),M.isScene===!0&&M.onAfterRender(O,M,z),Pe.resetDefaultState(),Z=-1,se=null,E.pop(),E.length>0?(T=E[E.length-1],_t.setTextureUnits(T.state.textureUnits),re===!0&&de.setGlobalState(O.clippingPlanes,T.state.camera)):T=null,f.pop(),f.length>0?L=f[f.length-1]:L=null,X!==null&&X.renderEnd()};function Hn(M,z,pe,j){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)pe=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let rt=z.isArrayCamera?$t:Rt;if(!M.frustumCulled||M.intersectsFrustum(rt)){j&&ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);let ke=fe.update(M),qe=M.material;qe.visible&&L.push(M,ke,qe,pe,ze.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let rt=z.isArrayCamera?$t:Rt;if(!M.frustumCulled||M.intersectsFrustum(rt)){let ke=fe.update(M),qe=M.material;if(j&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ze.copy(M.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ze.copy(ke.boundingSphere.center)),ze.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(qe)){let pt=ke.groups;for(let Ht=0,kt=pt.length;Ht<kt;Ht++){let At=pt[Ht],jt=qe[At.materialIndex];jt&&jt.visible&&L.push(M,ke,jt,pe,ze.z,At,z)}}else qe.visible&&L.push(M,ke,qe,pe,ze.z,null,z)}}}let Oe=M.children;for(let rt=0,ke=Oe.length;rt<ke;rt++)Hn(Oe[rt],z,pe,j)}function tt(M,z,pe,j){let{opaque:ue,transmissive:Oe,transparent:rt}=M;T.setupLightsView(pe),re===!0&&de.setGlobalState(O.clippingPlanes,pe),j&&Ue.viewport(Le.copy(j)),ue.length>0&&Sn(ue,z,pe),Oe.length>0&&Sn(Oe,z,pe),rt.length>0&&Sn(rt,z,pe),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Tt(M,z,pe,j){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let At=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new pi(1,1,{generateMipmaps:!0,type:At?Ai:Si,minFilter:_i,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let Oe=T.state.transmissionRenderTarget[j.id],rt=j.viewport||Le;Oe.setSize(rt.z*O.transmissionResolutionScale,rt.w*O.transmissionResolutionScale);let ke=O.getRenderTarget(),qe=O.getActiveCubeFace(),pt=O.getActiveMipmapLevel();O.setRenderTarget(Oe),O.getClearColor(J),We=O.getClearAlpha(),We<1&&O.setClearColor(16777215,.5),O.clear(),Qe&&et.render(pe);let Ht=O.toneMapping;O.toneMapping=Xi;let kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),re===!0&&de.setGlobalState(O.clippingPlanes,j),Sn(M,pe,j),_t.updateMultisampleRenderTarget(Oe),_t.updateRenderTargetMipmap(Oe),dt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let jt=0,mn=z.length;jt<mn;jt++){let gn=z[jt],{object:rn,geometry:dn,material:st,group:Vn}=gn;if(st.side===vi&&rn.layers.test(j.layers)){let Ye=st.side;st.side=wi,st.needsUpdate=!0,pn(rn,pe,j,dn,st,Vn),st.side=Ye,st.needsUpdate=!0,At=!0}}At===!0&&(_t.updateMultisampleRenderTarget(Oe),_t.updateRenderTargetMipmap(Oe))}O.setRenderTarget(ke,qe,pt),O.setClearColor(J,We),kt!==void 0&&(j.viewport=kt),O.toneMapping=Ht}function Sn(M,z,pe){let j=z.isScene===!0?z.overrideMaterial:null;for(let ue=0,Oe=M.length;ue<Oe;ue++){let rt=M[ue],{object:ke,geometry:qe,group:pt}=rt,Ht=rt.material;Ht.allowOverride===!0&&j!==null&&(Ht=j),ke.layers.test(pe.layers)&&pn(ke,z,pe,qe,Ht,pt)}}function pn(M,z,pe,j,ue,Oe){X!==null&&ue.isNodeMaterial&&X.setObject(M,ue),M.onBeforeRender(O,z,pe,j,ue,Oe),M.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),ue.onBeforeRender(O,z,pe,j,M,Oe),ue.transparent===!0&&ue.side===vi&&ue.forceSinglePass===!1?(ue.side=wi,ue.needsUpdate=!0,O.renderBufferDirect(pe,z,j,ue,M,Oe),ue.side=Ws,ue.needsUpdate=!0,O.renderBufferDirect(pe,z,j,ue,M,Oe),ue.side=vi):O.renderBufferDirect(pe,z,j,ue,M,Oe),M.onAfterRender(O,z,pe,j,ue,Oe)}function vn(M){let z=0;for(let pe of M)pe.texture!==null&&z++;return z}function ee(M,z,pe){z.isScene!==!0&&(z=it);let j=Se.get(M),ue=T.state.lights,Oe=T.state.shadowsArray,rt=ue.state.version,ke=ne.getParameters(M,ue.state,Oe,z,pe,T.state.lightProbeGridArray),qe=ne.getProgramCacheKey(ke),pt=j.programs;j.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;j.envMap=_.get(M.envMap||j.environment,Ht),j.envMapRotation=j.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,pt===void 0&&(M.addEventListener("dispose",ct),pt=new Map,j.programs=pt,j.programVariants=new Map);let kt=pt.get(qe);if(kt!==void 0){if(j.currentProgram===kt&&j.lightsStateVersion===rt)return Zt(M,ke),kt}else ke.uniforms=ne.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,pe,ke),M.onBeforeCompile(ke,O),kt=ne.acquireProgram(ke,qe),pt.set(qe,kt),j.uniforms=ke.uniforms;let At=j.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=de.uniform),Zt(M,ke),j.needsLights=oi(M),j.lightsStateVersion=rt,j.needsLights&&(At.ambientLightColor.value=ue.state.ambient,At.sunLights.value=ue.state.sun,At.sunLightShadows.value=ue.state.sunShadow,At.directionalLights.value=ue.state.directional,At.directionalLightShadows.value=ue.state.directionalShadow,At.spotLights.value=ue.state.spot,At.spotLightShadows.value=ue.state.spotShadow,At.rectAreaLights.value=ue.state.rectArea,At.ltc_1.value=ue.state.rectAreaLTC1,At.ltc_2.value=ue.state.rectAreaLTC2,At.pointLights.value=ue.state.point,At.pointLightShadows.value=ue.state.pointShadow,At.hemisphereLights.value=ue.state.hemi,At.sunShadowMatrix.value=ue.state.sunShadowMatrix,At.sunShadowCascade.value=ue.state.sunShadowCascade,At.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,At.spotLightMatrix.value=ue.state.spotLightMatrix,At.spotLightMap.value=ue.state.spotLightMap,At.pointShadowMatrix.value=ue.state.pointShadowMatrix),j.numLightProbeGrids=vn(T.state.lightProbeGridArray),j.currentProgram=kt,j.uniformsList=null,kt}function wn(M,z,pe,j,ue){let Oe=Se.get(M),rt=Oe.currentProgram.id+","+j+","+ue,ke=Oe.programVariants.get(rt);return ke===void 0?(ke=ee(M,z,pe),Oe.programVariants.set(rt,ke)):(Oe.currentProgram=ke,Oe.uniformsList=null,Oe.outputColorSpace=j,Oe.toneMapping=ue),ke}function ft(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Br.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Zt(M,z){let pe=Se.get(M);pe.outputColorSpace=z.outputColorSpace,pe.batching=z.batching,pe.batchingColor=z.batchingColor,pe.instancing=z.instancing,pe.instancingColor=z.instancingColor,pe.instancingMorph=z.instancingMorph,pe.skinning=z.skinning,pe.morphTargets=z.morphTargets,pe.morphNormals=z.morphNormals,pe.morphColors=z.morphColors,pe.morphTargetsCount=z.morphTargetsCount,pe.numClippingPlanes=z.numClippingPlanes,pe.numIntersection=z.numClipIntersection,pe.vertexAlphas=z.vertexAlphas,pe.vertexTangents=z.vertexTangents,pe.toneMapping=z.toneMapping}function It(M,z,pe,j,ue){z.isScene!==!0&&(z=it),_t.resetTextureUnits();let Oe=z.fog,rt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,ke=oe===null?O.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Cn.workingColorSpace,qe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,pt=_.get(j.envMap||rt,qe),Ht=j.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,kt=!!pe.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),At=!!pe.morphAttributes.position,jt=!!pe.morphAttributes.normal,mn=!!pe.morphAttributes.color,gn=Xi;j.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(gn=O.toneMapping);let rn=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,dn=rn!==void 0?rn.length:0,st=Se.get(j),Vn=T.state.lights;if(re===!0&&(ce===!0||M!==se)){let Rn=M===se&&j.id===Z;de.setState(j,M,Rn)}let Ye=!1,Fn=!1;j.version===st.__version?st.needsLights&&st.lightsStateVersion!==Vn.state.version||ue.isBatchedMesh&&st.batching===!1||!ue.isBatchedMesh&&st.batching===!0||ue.isBatchedMesh&&st.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&st.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&st.instancing===!1||!ue.isInstancedMesh&&st.instancing===!0||ue.isSkinnedMesh&&st.skinning===!1||!ue.isSkinnedMesh&&st.skinning===!0||ue.isInstancedMesh&&st.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&st.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&st.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&st.instancingMorph===!1&&ue.morphTexture!==null||st.envMap!==pt||j.fog===!0&&st.fog!==Oe||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==de.numPlanes||st.numIntersection!==de.numIntersection)||st.vertexAlphas!==Ht||st.vertexTangents!==kt||st.morphTargets!==At||st.morphNormals!==jt||st.morphColors!==mn||st.morphTargetsCount!==dn||st.numLightProbeGrids!==vn(T.state.lightProbeGridArray)?Ye=!0:(st.outputColorSpace!==ke||st.toneMapping!==gn)&&(Fn=!0):(Ye=!0,st.__version=j.version);let _n=st.currentProgram;(Ye===!0||Fn===!0)&&(_n=Fn===!0?wn(j,z,ue,ke,gn):ee(j,z,ue),X&&j.isNodeMaterial&&X.onUpdateProgram(j,_n,st));let kn=!1,Gn=!1,An=!1,Lt=_n.getUniforms(),En=st.uniforms;if(Ue.useProgram(_n.program)&&(kn=!0,Gn=!0,An=!0),j.id!==Z&&(Z=j.id,Gn=!0),kn||se!==M){Ue.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Lt.setValue(U,"projectionMatrix",M.projectionMatrix),Lt.setValue(U,"viewMatrix",M.matrixWorldInverse);let zn=Lt.map.cameraPosition;zn!==void 0&&zn.setValue(U,vt.setFromMatrixPosition(M.matrixWorld)),Ke.logarithmicDepthBuffer&&Lt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Lt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,Gn=!0,An=!0)}if(st.needsLights&&(Vn.state.sunShadowMap.length>0&&Lt.setValue(U,"sunShadowMap",Vn.state.sunShadowMap,_t),Vn.state.directionalShadowMap.length>0&&Lt.setValue(U,"directionalShadowMap",Vn.state.directionalShadowMap,_t),Vn.state.spotShadowMap.length>0&&Lt.setValue(U,"spotShadowMap",Vn.state.spotShadowMap,_t),Vn.state.pointShadowMap.length>0&&Lt.setValue(U,"pointShadowMap",Vn.state.pointShadowMap,_t)),ue.isSkinnedMesh){Lt.setOptional(U,ue,"bindMatrix"),Lt.setOptional(U,ue,"bindMatrixInverse");let Rn=ue.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Lt.setValue(U,"boneTexture",Rn.boneTexture,_t))}ue.isBatchedMesh&&(Lt.setOptional(U,ue,"batchingTexture"),Lt.setValue(U,"batchingTexture",ue._matricesTexture,_t),Lt.setOptional(U,ue,"batchingIdTexture"),Lt.setValue(U,"batchingIdTexture",ue._indirectTexture,_t),Lt.setOptional(U,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Lt.setValue(U,"batchingColorTexture",ue._colorsTexture,_t));let Kn=pe.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&C.update(ue,pe,_n),(Gn||st.receiveShadow!==ue.receiveShadow)&&(st.receiveShadow=ue.receiveShadow,Lt.setValue(U,"receiveShadow",ue.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=Qg()),Gn){if(Lt.setValue(U,"toneMappingExposure",O.toneMappingExposure),st.needsLights&&Bn(En,An),Oe&&j.fog===!0&&Re.refreshFogUniforms(En,Oe),Re.refreshMaterialUniforms(En,j,Be,Ge,T.state.transmissionRenderTarget[M.id]),st.needsLights&&st.numLightProbeGrids>0){let Rn=w,zn=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(Rn.textures[zn]=In.texture,Rn.min[zn]=In.boundingBox.min,Rn.max[zn]=In.boundingBox.max,Rn.resolution[zn]=In.resolution,Rn.intensity[zn]=In.intensity,zn++);for(let In in Rn)Rn[In].length=zn;En.probesSH.value=Rn.textures,En.probesMin.value=Rn.min,En.probesMax.value=Rn.max,En.probesResolution.value=Rn.resolution,En.probesIntensity.value=Rn.intensity}Br.upload(U,ft(st),En,_t)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Br.upload(U,ft(st),En,_t),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Lt.setValue(U,"center",ue.center),Lt.setValue(U,"modelViewMatrix",ue.modelViewMatrix),Lt.setValue(U,"normalMatrix",ue.normalMatrix),Lt.setValue(U,"modelMatrix",ue.matrixWorld),j.uniformsGroups!==void 0){let Rn=j.uniformsGroups;for(let zn=0,In=Rn.length;zn<In;zn++){let Qn=Rn[zn];Ve.update(Qn,_n),Ve.bind(Qn,_n)}}return _n}function Bn(M,z){M.ambientLightColor.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function oi(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(M,z,pe){let j=Se.get(M);j.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Se.get(M.texture).__webglTexture=z,Se.get(M.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:pe,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let pe=Se.get(M);pe.__webglFramebuffer=z,pe.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,pe=0){oe=M,V=z,Y=pe;let j=null,ue=!1,Oe=!1;if(M){let ke=Se.get(M);if(ke.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(U.FRAMEBUFFER,ke.__webglFramebuffer),Le.copy(M.viewport),ye.copy(M.scissor),Me=M.scissorTest,Ue.viewport(Le),Ue.scissor(ye),Ue.setScissorTest(Me),Z=-1;return}else if(ke.__webglFramebuffer===void 0)_t.setupRenderTarget(M);else if(ke.__hasExternalTextures)_t.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(ke.__boundDepthTexture!==Ht){if(Ht!==null&&Se.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(M)}}let qe=M.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);let pt=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(pt[z])?j=pt[z][pe]:j=pt[z],ue=!0):M.samples>0&&_t.useMultisampledRTT(M)===!1?j=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(pt)?j=pt[pe]:j=pt,Le.copy(M.viewport),ye.copy(M.scissor),Me=M.scissorTest}else Le.copy(xt).multiplyScalar(Be).round(),ye.copy(Ut).multiplyScalar(Be).round(),Me=Qt;if(pe!==0&&(j=F),Ue.bindFramebuffer(U.FRAMEBUFFER,j)&&Ue.drawBuffers(M,j),Ue.viewport(Le),Ue.scissor(ye),Ue.setScissorTest(Me),ue){let ke=Se.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,ke.__webglTexture,pe)}else if(Oe){let ke=z;for(let qe=0;qe<M.textures.length;qe++){let pt=Se.get(M.textures[qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qe,pt.__webglTexture,pe,ke)}}else if(M!==null&&pe!==0){let ke=Se.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,pe)}Z=-1};function qt(M){let z=Se.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Ke.textureFormatReadable(M.format),z.__typeReadable=Ke.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,pe,j,ue,Oe,rt,ke=0){if(!(M&&M.isWebGLRenderTarget)){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(qe=qe[rt]),Array.isArray(qe)&&(qe=qe[0]),qe){let pt=Ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,qe);try{let Ht=M.textures[ke],kt=Ht.format,At=Ht.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke);let jt=qt(Ht);if(jt.__formatReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-j&&pe>=0&&pe<=M.height-ue&&U.readPixels(z,pe,j,ue,Ce.convert(kt),Ce.convert(At),Oe)}finally{Ue.bindFramebuffer(U.READ_FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(M,z,pe,j,ue,Oe,rt,ke=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&rt!==void 0&&(qe=qe[rt]),Array.isArray(qe)&&(qe=qe[0]),qe)if(z>=0&&z<=M.width-j&&pe>=0&&pe<=M.height-ue){let pt=Ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,qe);let Ht=M.textures[ke],kt=Ht.format,At=Ht.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke);let jt=qt(Ht);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.bufferData(U.PIXEL_PACK_BUFFER,Oe.byteLength,U.STREAM_READ),U.readPixels(z,pe,j,ue,Ce.convert(kt),Ce.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Ue.bindFramebuffer(U.READ_FRAMEBUFFER,pt);let gn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dh(U,gn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(mn),U.deleteSync(gn),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,pe=0){let j=Math.pow(2,-pe),ue=Math.floor(M.image.width*j),Oe=Math.floor(M.image.height*j),rt=z!==null?z.x:0,ke=z!==null?z.y:0;_t.setTexture2D(M,0),Ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,pe,0,0,rt,ke,ue,Oe),Ue.unbindTexture()},this.copyTextureToTexture=function(M,z,pe=null,j=null,ue=0,Oe=0){let rt,ke,qe,pt,Ht,kt,At,jt,mn,gn=M.isCompressedTexture?M.mipmaps[Oe]:M.image;if(pe!==null)rt=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,qe=pe.isBox3?pe.max.z-pe.min.z:1,pt=pe.min.x,Ht=pe.min.y,kt=pe.isBox3?pe.min.z:0;else{let Lt=Math.pow(2,-ue);rt=Math.floor(M.width*Lt),ke=Math.floor(M.height*Lt),M.isDataArrayTexture?qe=gn.depth:M.isData3DTexture?qe=Math.floor(gn.depth*Lt):qe=1,pt=0,Ht=0,kt=0}j!==null?(At=j.x,jt=j.y,mn=j.z):(At=0,jt=0,mn=0);let rn=Ce.convert(z.format),dn=Ce.convert(z.type),st;z.isData3DTexture?(_t.setTexture3D(z,0),st=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(_t.setTexture2DArray(z,0),st=U.TEXTURE_2D_ARRAY):(_t.setTexture2D(z,0),st=U.TEXTURE_2D),Ue.activeTexture(U.TEXTURE0),Ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),Ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ue.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Vn=Ue.getParameter(U.UNPACK_ROW_LENGTH),Ye=Ue.getParameter(U.UNPACK_IMAGE_HEIGHT),Fn=Ue.getParameter(U.UNPACK_SKIP_PIXELS),_n=Ue.getParameter(U.UNPACK_SKIP_ROWS),kn=Ue.getParameter(U.UNPACK_SKIP_IMAGES);Ue.pixelStorei(U.UNPACK_ROW_LENGTH,gn.width),Ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gn.height),Ue.pixelStorei(U.UNPACK_SKIP_PIXELS,pt),Ue.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),Ue.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let Gn=M.isDataArrayTexture||M.isData3DTexture,An=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Lt=Se.get(M),En=Se.get(z),Kn=Se.get(Lt.__renderTarget),Rn=Se.get(En.__renderTarget);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let zn=0;zn<qe;zn++)Gn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,ue,kt+zn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Se.get(z).__webglTexture,Oe,mn+zn)),U.blitFramebuffer(pt,Ht,pt+rt,Ht+ke,At,jt,At+rt,jt+ke,U.DEPTH_BUFFER_BIT,U.NEAREST);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ue!==0||M.isRenderTargetTexture||Se.has(M)){let Lt=Se.get(M),En=Se.get(z);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,Q),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let Kn=0;Kn<qe;Kn++)Gn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,ue,kt+Kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Lt.__webglTexture,ue),An?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,En.__webglTexture,Oe,mn+Kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,En.__webglTexture,Oe),ue!==0?U.blitFramebuffer(pt,Ht,pt+rt,Ht+ke,At,jt,At+rt,jt+ke,U.COLOR_BUFFER_BIT,U.NEAREST):An?U.copyTexSubImage3D(st,Oe,At,jt,mn+Kn,pt,Ht,rt,ke):U.copyTexSubImage2D(st,Oe,At,jt,pt,Ht,rt,ke);Ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else An?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(st,Oe,At,jt,mn,rt,ke,qe,rn,dn,gn.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(st,Oe,At,jt,mn,gn.width,gn.height,qe,rn,gn.data):U.texSubImage3D(st,Oe,At,jt,mn,rt,ke,qe,rn,dn,gn):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Oe,At,jt,rt,ke,rn,dn,gn.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Oe,At,jt,gn.width,gn.height,rn,gn.data):U.texSubImage2D(U.TEXTURE_2D,Oe,At,jt,rt,ke,rn,dn,gn);Ue.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),Ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye),Ue.pixelStorei(U.UNPACK_SKIP_PIXELS,Fn),Ue.pixelStorei(U.UNPACK_SKIP_ROWS,_n),Ue.pixelStorei(U.UNPACK_SKIP_IMAGES,kn),Oe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(st),Ue.unbindTexture()},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&_t.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?_t.setTextureCube(M,0):M.isData3DTexture?_t.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?_t.setTexture2DArray(M,0):_t.setTexture2D(M,0),Ue.unbindTexture()},this.resetState=function(){V=0,Y=0,oe=null,Ue.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}};var fi=`
precision highp float;precision highp int;precision highp sampler3D;
uniform float uT,uFe,uFi;uniform vec3 uCam;
uniform sampler3D vExtA,vExtB,vIntA,vIntB,uNoise,vDirE,vDirI;uniform vec4 uVE,uVI;uniform vec3 uVEn,uVIn;uniform vec4 uVS;
uniform vec4 uFlash;uniform vec3 uFlashP,uFlashD;uniform mat4 uFlashM;uniform highp sampler2D uFlashT;
// coordenadas do mundo three -> blender: (x,-z,y)
vec3 bl(vec3 p){return vec3(p.x,-p.z,p.y);}
bool inBld(vec3 b){return abs(b.x)<13.0&&b.y>0.0&&b.y<23.2&&b.z<3.5;}
vec3 dec(vec3 c,float m){return c*c*m;}
vec3 airLight(vec3 b,bool ins){
 if(ins){vec3 q=(b-uVI.xyz)/(uVI.w*uVIn);return dec(texture(vIntA,q).rgb,uVS.z)+dec(texture(vIntB,q).rgb,uVS.w)*uFi;}
 vec3 q=(b-uVE.xyz)/(uVE.w*uVEn);vec3 c=dec(texture(vExtA,q).rgb,uVS.x)+dec(texture(vExtB,q).rgb,uVS.y)*uFe;vec3 e=smoothstep(vec3(-.12),vec3(.02),q)*smoothstep(vec3(1.12),vec3(.98),q);return mix(vec3(.0042,.0066,.0110),c,e.x*e.y*step(q.z,1.0)+0.0);}
// direcao dominante da luz no ar (mundo three) e quanto ela domina
vec4 dom(vec3 b,bool ins){vec3 q=ins?(b-uVI.xyz)/(uVI.w*uVIn):(b-uVE.xyz)/(uVE.w*uVEn);vec4 d=ins?texture(vDirI,q):texture(vDirE,q);vec3 v=d.rgb*2.-1.;return vec4(normalize(vec3(v.x,v.z,-v.y)+vec3(0.,1e-4,0.)),d.a);}
float flashSh(vec3 p){vec4 s=uFlashM*vec4(p,1.);vec3 q=s.xyz/s.w*.5+.5;if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.)))||q.z>1.)return 0.;float a=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;a+=step(q.z-.0009,texture(uFlashT,clamp(q.xy+o/900.,.001,.999)*.5).r);}return a*.25;}
vec3 flashAt(vec3 p){vec3 d=p-uFlashP;float r=length(d);float c=dot(d/r,uFlashD);float s=smoothstep(.86,.97,c)*.75+smoothstep(.965,.993,c)*1.15;return vec3(1.,.93,.80)*uFlash.x*s*.95/(r*r+1.1);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
uniform mat4 uCI,uFM,uSM;uniform vec4 uLz,uSK;uniform vec3 uSP;uniform vec4 uPes,uPej;uniform vec4 uSol;
// uLz: farol, lanterna, freio, teto | uSK: ligado, sombra, -, porta | carro: x frente, y esquerda, z cima
vec3 farAt(vec3 l){if(uLz.x<=0.||l.x<2.27)return vec3(0.);float s=0.;for(int i=0;i<2;i++){vec3 d=l-vec3(2.24,i==0?.735:-.735,.875);float r2=dot(d,d);float ay=d.y/d.x,az=d.z/d.x+.012;float v=smoothstep(.075,-.02,az)*exp(-max(-az-.02,0.)*4.2)+.030*exp(-abs(az)*2.2);float h=exp(-ay*ay*3.);float hot=exp(-(ay*ay*20.+(az+.035)*(az+.035)*360.))*2.6;s+=(v*h+hot)/(r2+.9);}return vec3(1.,.79,.50)*uLz.x*s;}
float farSh(vec3 p){vec4 s=uFM*vec4(p,1.);if(s.w<=0.)return 1.;vec3 q=s.xyz/s.w*.5+.5;if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q.xy,vec2(1.)))||q.z>1.)return 1.;float a=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;a+=step(q.z-.0012,texture(uFlashT,clamp(q.xy+o/760.,.001,.999)*.5+vec2(.5,0.)).r);}return a*.25;}
vec3 lanAt(vec3 l,vec3 n){if(uLz.y+uLz.z<=0.||l.x>-2.6)return vec3(0.);float s=0.;for(int i=0;i<2;i++){vec3 d=vec3(-2.74,i==0?.878:-.878,.74)-l;float r2=dot(d,d);vec3 u=d/sqrt(r2);s+=max(u.x+.18,0.)*(dot(n,n)>0.?max(dot(u,n),0.):.6)/(r2+.12);}return vec3(1.,.035,.02)*(uLz.y*.30+uLz.z*1.1)*s;}
vec3 tetAt(vec3 l,vec3 n){if(uLz.w<=0.)return vec3(0.);vec3 d=vec3(-.04,0.,1.70)-l;float r2=dot(d,d);vec3 u=d/sqrt(r2);float k=1.;if(l.y>.93)k=uSK.w*smoothstep(1.7,.2,abs(l.x-.3+(l.y-.9)*.1))*step(l.z,1.66);else if(l.y<-.93||l.x<-.45||l.z>1.72)k=0.;else if(l.x>.98)k=.25;return vec3(1.,.72,.40)*uLz.w*k*max(dot(u,n),0.)/(r2+.10);}
#ifndef VERTICE
float somAt(vec3 p,float e){vec4 s=uSM*vec4(p,1.);if(s.w<=0.)return 1.;vec3 q=s.xyz/s.w*.5+.5;if(any(lessThan(q.xy,vec2(.01)))||any(greaterThan(q.xy,vec2(.99))))return 1.;float a=0.;float j=ign(gl_FragCoord.xy+fract(uT*3.7)*61.)*6.283;mat2 mr=mat2(cos(j),sin(j),-sin(j),cos(j));for(int i=0;i<9;i++){vec2 o=mr*(vec2(i%3,i/3)-1.);a+=step(q.z-e,texture(uFlashT,(q.xy+o/430.)*.5+vec2(0.,.5)).r);}return a/9.;}
// escurece o chao e as paredes perto do carro e do motorista
float carSom(vec3 p,vec3 b,vec3 N){float k=1.;if(uSK.x>.5){vec3 l=(uCI*vec4(p,1.)).xyz;if(abs(l.x)<7.&&abs(l.y)<5.){vec2 q=max(abs(l.xy-vec2(-.22,0.))-vec2(2.50,.88),0.);float d=length(q);k*=1.-.84*exp(-d*3.4)*smoothstep(1.1,.0,l.z);}if(uSK.y>0.){vec3 d=uSP-p;float r2=dot(d,d);float c=max(normalize(d).y,0.);float w=c*c*25./r2*max(dot(normalize(d),N),0.);if(w>.02)k*=1.-uSK.y*(1.-somAt(p+N*.02,.0016))*(.92*w/(w+.20));}}
 if(uPes.x>-900.&&b.z<.6){vec2 a=b.xy-uPes.xy,c=b.xy-uPes.zw;k*=1.-.50*(exp(-dot(a,a)*34.)+exp(-dot(c,c)*34.))*smoothstep(.6,.0,b.z);vec2 m=b.xy-(uPes.xy+uPes.zw)*.5;k*=1.-.22*exp(-dot(m,m)*4.);}
 if(uPej.x>-900.){float z0=b.z-(abs(b.x)<14.6&&b.y>-2.3&&b.y<24.6?.15:0.);if(z0<.5){vec2 a=b.xy-uPej.xy,c=b.xy-uPej.zw,m=b.xy-(uPej.xy+uPej.zw)*.5;k*=1.-(.46*(exp(-dot(a,a)*60.)+exp(-dot(c,c)*60.))+.30*exp(-dot(m,m)*4.5))*smoothstep(.5,.0,z0);}}return k;}
#endif
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`,Qc=`
in vec3 aN;in vec4 aC;
#ifdef INST
in vec4 iA,iB,iC;in float iN;flat out int vI;out float vH;uniform vec2 uHt;
#elif defined(VLIT)
in vec4 aLa;in vec3 aLb;
#else
in vec2 aU2;
#endif
out vec3 vW,vN,vC,vLa,vLb;out vec2 vU,vU2;out float vE,vF,vEd;
void main(){vEd=0.;vU2=vec2(0.);vLa=vLb=vec3(0.);
#ifdef INST
vec4 p=vec4(position,1.);vec3 q=vec3(dot(iA,p),dot(iB,p),dot(iC,p));vec3 n=vec3(dot(iA.xyz,aN),dot(iB.xyz,aN),dot(iC.xyz,aN));vec4 w=vec4(q.x,q.z,-q.y,1.);vW=w.xyz;vN=vec3(n.x,n.z,-n.y)/max(length(n),1e-6);vI=int(iN+.5);vH=clamp((position.z-uHt.x)/uHt.y,0.,1.);float e=aC.a*255.;vEd=e/127.;vE=0.;vF=0.;
#else
vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*aN;float e=aC.a*255.;vF=step(127.5,e);e-=vF*128.;vE=e*e/1240.;
#ifdef VLIT
vLa=aLa.rgb;vLb=aLb;vEd=aLa.a;
#else
vU2=aU2;
#endif
#endif
vC=pow(aC.rgb,vec3(2.2));vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,$h=fi+`
in vec3 vW,vN,vC,vLa,vLb;in vec2 vU,vU2;in float vE,vF,vEd;out vec4 o;
#ifdef INST
#define PKO float(vI&15)*.13
#else
#define PKO 0.
#endif
#ifdef INST
flat in int vI;in float vH;uniform sampler2D uPr;uniform vec2 uPs;
vec4 pr(int k){int i=vI*12+k;return texelFetch(uPr,ivec2(i&1023,i>>10),0);}
vec3 cube(vec3 n,out vec3 dm){vec3 q=n*n;vec3 L=vec3(0.);dm=vec3(0.);for(int a=0;a<3;a++){for(int g=0;g<2;g++){vec4 lo=pr(a*2+g),hi=pr(6+a*2+g);vec4 c=mix(lo*lo,hi*hi,vH);vec3 l=c.rgb*uPs.x+vec3(.8,1.,.8)*c.a*uPs.y*uFi;bool on=(g==0)==(n[a]>=0.);if(on)L+=q[a]*l;dm[a]+=(g==0?1.:-1.)*dot(l,vec3(.3,.6,.1));}}return L;}
#endif
uniform sampler2D map,nmap,arm,lmA,lmB,uRef,det,detn,rust;uniform vec4 uDet;uniform samplerCube eA,eB,eC;uniform vec2 uLm;uniform vec3 uPB;/*rough,metal,nscale*/uniform float uGain,uEnv,uRefl,uRough;uniform vec4 uClip;uniform vec2 uRes;uniform float uSimple;uniform float uExtSet;
uniform vec4 uPlane;
vec3 pert(vec3 N,vec3 m){vec3 q0=dFdx(vW),q1=dFdy(vW);vec2 s0=dFdx(vU),s1=dFdy(vU);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(T,T),dot(B,B));float s=d==0.?0.:inversesqrt(d);return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z);}
float nz(vec3 p){return texture(uNoise,p).r;}
vec3 tri3(sampler2D t,vec3 p,vec3 w){return texture(t,p.yz).rgb*w.x+texture(t,p.xz).rgb*w.y+texture(t,p.xy).rgb*w.z;}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
void main(){
 if(dot(vec4(vW,1.),uClip)<0.)discard;
 vec3 alb=vC;float rough=uPB.x,metal=uPB.y;vec3 N=dot(vN,vN)>1e-5?normalize(vN):normalize(cross(dFdx(vW),dFdy(vW)));if(dot(N,uCam-vW)<0.)N=-N;vec3 Ng=N;vec3 b=bl(vW);
 float ao=1.;
#ifdef MAP
 vec4 tx=texture(map,vU);
 #ifdef DESAT
 alb*=min(vec3(1.3),vec3(dot(tx.rgb,vec3(.3,.6,.1)))*uGain);
 #else
 alb*=tx.rgb*uGain;
 #endif
#endif
#ifdef EMIT
 vec3 em=alb*vE*(vF>.5?(uExtSet>.5?uFe:uFi):1.);
 #ifdef CCTV
  vec2 q=vU;q=q*2.-1.;q*=1.+.06*dot(q.yx,q.yx);q=q*.5+.5;float gl=step(.985,hash(vec2(floor(uT*9.),floor(q.y*18.))))*.04;vec3 cc=texture(map,vec2(q.x+gl,q.y)).rgb;float g=dot(cc,vec3(.3,.59,.11));g=pow(max(g*5.5,0.),.75);g=g/(1.+g*.55);g+=(hash(gl_FragCoord.xy+fract(uT)*91.)-.5)*.10;g*=1.-.22*(.5+.5*sin(q.y*680.))*smoothstep(.9,.25,fwidth(q.y)*108.);g*=.92+.10*sin(uT*3.+q.y*7.);em=vec3(.62,.92,.86)*max(g,.015)*1.1*step(0.,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
 #endif
 #ifdef SLUSH
 {vec3 V=normalize(uCam-vW);float nv=clamp(dot(N,V),0.,1.);float n1=nz(b*2.3+vec3(0.,0.,uT*.004)),n2=nz(b*7.7),n3=nz(b*19.);float lv=.80+(n1-.5)*.10;float fl=smoothstep(lv+.012,lv-.012,vU.y);
  float ice=smoothstep(.42,.70,n2*.55+n3*.45);float h=(vU.y-.42)/.30;float au=smoothstep(.35,.95,sin(vU.x*22.+h*1.6-uT*.55))*exp(-h*h*1.3)*smoothstep(1.,.86,vU.x);
  vec3 sl=alb*(.16+.62*smoothstep(0.,1.,vU.y)*(.6+.8*n1));sl=mix(sl,sl*1.5+vec3(.10,.11,.12)*(.3+vU.y),ice*.45);sl*=1.-.55*au;sl*=.45+.55*nv;
  vec3 gl=alb*.035+vec3(.012,.014,.018)+alb*smoothstep(.62,.72,n2)*.05;vec3 R=reflect(-V,N);vec3 hh=normalize(normalize(vec3(.75,.65,.0))+V);
  em=mix(gl,sl*.62,fl)+alb*.25*exp(-abs(vU.y-lv)*60.);float fr=.04+.96*pow(1.-nv,5.);em+=vec3(.20,.22,.26)*fr*.8+vec3(.55,.60,.75)*pow(max(dot(N,hh),0.),220.)*.8;if(uEnv>.5){vec3 q=bl(R);em+=textureLod(eB,R,1.).rgb*fr*.7;}}
 #endif
 o=vec4(em,1.);
#else
#ifdef NMAP
 vec3 nt=texture(nmap,vU).xyz*2.-1.;nt.xy*=uPB.z;
#endif
#ifdef ARM
 vec3 ar=texture(arm,vU).rgb;rough=ar.g;metal=ar.b;ao=ar.r;
 #ifdef NOMET
 metal=0.;rough=max(rough,.30);
 #endif
#endif
 float wet=0.;
#ifdef WET
 float n1=nz(vec3(b.xy*.031,.3)),n2=nz(vec3(b.xy*.117,.7)),n3=nz(vec3(b.xy*.37,.1));float dry=smoothstep(-21.5,-19.,b.y)*smoothstep(-7.4,-9.5,b.y)*smoothstep(13.4,11.4,abs(b.x))*.75;
 wet=smoothstep(.50,.60,n1*.55+n2*.33+n3*.12+(1.-tx.g*1.6)*.10-dry*.16);float damp=mix(.62,.40,1.-dry);alb*=mix(1.,damp,1.);alb*=mix(1.,.55,wet);rough=mix(mix(.42,.62,dry),.03,wet);nt=mix(nt,vec3(0.,0.,1.),wet*.96);
 vec2 rp=vec2(nz(vec3(b.xy*.9,uT*.05)),nz(vec3(b.yx*.9,uT*.05+.5)))-.5;nt.xy*=1./(1.+max(0.,length(uCam-vW)-2.)*.22);nt.xy+=rp*.012*wet;
#endif
#ifdef GRIME
 float g1=nz(b*vec3(.07,.07,.11)+.2),g2=nz(b*.31);float gr=smoothstep(.38,.72,g1*.62+g2*.38);alb*=mix(vec3(1.),vec3(.60,.53,.42),gr*GRIME);
 #ifdef WALL
  float lo=smoothstep(1.0,.0,b.z-.15);alb*=mix(1.,.62,lo*(.4+.9*g2));
 #endif
 #ifdef FLOOR
  rough=clamp(rough*.55+gr*.32+.02,.09,1.);
 #endif
#endif
#ifdef NMAP
 N=pert(N,nt);
#endif
#ifdef DET
 {vec3 nb=bl(N);vec3 w=pow(abs(nb),vec3(5.));w/=w.x+w.y+w.z;vec3 pw=b*uDet.w;vec3 d=tri3(det,pw,w);float sc=d.r,sm=d.g,ch=d.b;
  vec2 nx=texture(detn,pw.yz).xy*2.-1.,ny=texture(detn,pw.xz).xy*2.-1.,nzz=texture(detn,pw.xy).xy*2.-1.;float fade=1./(1.+max(0.,length(uCam-vW)-3.)*.15);
  float t=uDet.x;float x=ch+vEd*.30*(.55+.9*sm);
 #ifdef RUST
  x+=smoothstep(.55,.0,b.z)*.10;float stk=smoothstep(.52,.78,nz(vec3((b.x+b.y)*.9,b.x*.21,b.z*.055)));alb*=1.-.22*stk;alb*=mix(vec3(1.),vec3(.80,.58,.38),smoothstep(t-.13,t,x)*.8);alb*=.80+.34*sm;
  float wr=smoothstep(t,t+.025,x);vec3 rc=(w.x>w.y&&w.x>w.z?texture(rust,pw.yz*1.4).rgb:w.y>w.z?texture(rust,pw.xz*1.4).rgb:texture(rust,pw.xy*1.4).rgb)*vec3(.85,.62,.48);alb=mix(alb,rc,wr);rough=mix(rough+(sm-.5)*.35,.92,wr);metal*=1.-wr;
 #elif defined(STEEL)
  rough=clamp(rough+(sm-.45)*.42+sc*.10,.10,.8);alb*=.78+.36*sm;alb=mix(alb,alb*vec3(.74,.66,.56),smoothstep(.62,.98,x)*.5);float wr=0.;
 #else
  alb*=.86+.24*sm;alb=mix(alb,alb*.62,sc*uDet.y*.6);float wr=smoothstep(t,t+.03,x);alb=mix(alb,vec3(.17,.155,.14),wr*.85);rough=clamp(rough+(sm-.5)*.34+wr*.2,.06,1.);
 #endif
  float am=uDet.z*fade*(1.+wr*2.5);nb=normalize(nb+(vec3(0.,nx.x,nx.y)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nzz.x,nzz.y,0.)*w.z)*am);N=normalize(vec3(nb.x,nb.z,-nb.y));if(dot(N,uCam-vW)<0.)N=Ng;}
#endif
#ifdef PACK
 {float q=nz(vW*vec3(4.1,3.3,4.7)+PKO);alb=mix(alb,vec3(.42,.33,.23),clamp(vEd*1.6,0.,1.)*smoothstep(.50,.66,q)*.75);alb*=.80+.20*q;}
#endif
 vec4 D=vec4(0.,1.,0.,0.);vec3 L,Lt=vec3(0.);bool insB=inBld(b+bl(Ng)*.12);
#ifdef INST
 vec3 dm;L=cube(normalize(bl(N)),dm);float dl_=length(dm)+1e-6;D=vec4(vec3(dm.x,dm.z,-dm.y)/dl_,clamp(dl_/(dot(L,vec3(.4))+dl_+1e-5)*1.1,0.,.9));
 #ifdef PET
 vec3 d2;Lt=cube(normalize(bl(normalize(vW-uCam))),d2);
 #endif
#elif defined(VLIT)
 L=vLa*vLa*uLm.x+vLb*vLb*uLm.y*(uExtSet>.5?uFe:uFi);
#else
 vec3 la=texture(lmA,vU2).rgb,lb=texture(lmB,vU2).rgb;L=la*la*uLm.x+lb*lb*uLm.y*(uExtSet>.5?uFe:uFi);
#endif
 {float cs_=carSom(vW,b,Ng);L*=cs_;}
 vec3 V=normalize(uCam-vW);vec3 Lsp=L*D.w*1.7;
#ifndef INST
 D=dom(b+bl(Ng)*.16,insB);D.w=clamp(D.w*1.05,0.,.93);{float g=(1.-D.w)+D.w*1.8*max(dot(Ng,D.xyz),0.);L*=clamp(((1.-D.w)+D.w*1.8*max(dot(N,D.xyz),0.))/max(g,.12),.30,2.1);Lsp=L*D.w*1.8/max(g,.35);}
#endif

 if(insB)L+=vec3(.0080,.0092,.0095)*mix(.45,1.,ao);
 vec3 F0=mix(vec3(.04),alb,metal);vec3 dif=alb*(1.-metal*.22)*L*mix(1.,ao,.6);
 float nv=clamp(dot(N,V),.001,1.);vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
 vec3 R=reflect(-V,N);float lod=rough*(1.7-.7*rough)*6.;vec3 rb=bl(R);vec3 spec;bool ins=insB;
 if(uEnv>.5){
  if(ins){bool cold=b.y>15.05&&b.x<3.15&&b.y<20.05;vec3 lo=cold?vec3(-13.,15.,.15):vec3(-13.,0.,.15),hi=cold?vec3(3.15,20.05,2.9):vec3(13.,15.,3.5),pc=cold?vec3(-4.5,17.9,1.7):vec3(1.2,7.4,1.9);
   vec3 bb=clamp(b,lo,hi);vec3 f=max((hi-bb)/(rb+1e-5),(lo-bb)/(rb+1e-5));float t=min(min(f.x,f.y),f.z);vec3 hv=bb+rb*t-pc;hv=vec3(hv.x,hv.z,-hv.y);spec=cold?textureLod(eC,hv,lod).rgb:textureLod(eB,hv,lod).rgb;}
  else spec=textureLod(eA,R,lod).rgb;
 }else spec=vec3(0.);
 float l=dot(L,vec3(.33));float occ=ins?clamp(l*2.6+.02,0.,1.):clamp(l*3.5+.10,0.,1.);spec*=occ;spec=mix(spec,L*(metal>.5?1.15:.8),smoothstep(.12,.55,rough)*.55);if(ins&&b.y>15.05&&!(b.x<3.15&&b.y<20.05))spec*=.3;
#ifdef PLANAR
 if(uRefl>.5&&abs(dot(vec4(vW,1.),uPlane))<.03){vec2 s=gl_FragCoord.xy/uRes;vec2 of=N.xz*vec2(.35,.55)*(1.-.6*rough);float dl=length(uCam-vW);float ml=clamp(log2(1.+rough*46.),0.,5.);vec3 r=vec3(0.);float w=0.;float jt=ign(gl_FragCoord.xy)-.5;for(int i=-2;i<=2;i++){float k=exp(-float(i*i)*.35);vec2 u=s+of*.35+vec2(jt*rough*.03,(float(i)+jt)*rough*.05);r+=k*min(textureLod(uRef,clamp(u,.002,.998),ml).rgb,vec3(14.));w+=k;}spec=r/w;
  #ifdef FLOOR
  F=F0*2.6+(1.-rough)*pow(1.-nv,3.5)*.95;
  #endif
 }
#endif
 vec3 c=dif+spec*F;
 {vec3 H=normalize(D.xyz+V);float nl=max(dot(N,D.xyz),0.),nh=clamp(dot(N,H),0.,1.),rg=rough,a=0.;
  #ifdef FLOOR
  rg=max(rough,.55);
  #endif
  a=max(rg*rg,.012);vec3 Fh=F0+(1.-F0)*pow(1.-clamp(dot(V,H),0.,1.),5.);
  #ifdef FOIL
  Fh=mix(vec3(.16),alb*1.4+.05,.45);
  #endif
  c+=Fh*min(ggx(nh,a),34.)*nl*.5/max(mix(2.*nl*nv,nl+nv,a),.08)*Lsp*3.1416*.5;}
#ifdef FOIL
 c+=spec*mix(vec3(.10),alb*.6,.6)*(.4+pow(1.-nv,2.));
#endif
#ifdef PET
 c=mix(c*.55,c,.35)+alb*Lt*1.15*(1.-F.x)+Lt*pow(1.-nv,3.)*.25;
#endif
#ifdef GELO
 c+=L*.18*(1.-nv);
#endif
 c+=vC*vE;
 if(uFlash.x>0.){vec3 fl=flashAt(vW+N*.0);if(dot(fl,fl)>1e-8){vec3 l2=normalize(uFlashP-vW);float nl=max(dot(N,l2),0.);float sh=flashSh(vW+Ng*(.012+.011*length(uFlashP-vW)));vec3 H=normalize(l2+V);float a=max(rough*rough,.02);float nh=max(dot(N,H),0.);float d=nh*nh*(a*a-1.)+1.;float D=a*a/(3.1416*d*d);c+=fl*sh*nl*(alb*(1.-metal)+F0*min(D,24.)*.25);}}
if(uLz.x+uLz.y+uLz.z>0.){vec3 l=(uCI*vec4(vW,1.)).xyz;vec3 n3=mat3(uCI)*N;vec3 f=farAt(l);if(dot(f,f)>1e-8){vec3 dl=vec3(2.24,0.,.875)-l;float dr=length(dl);dl/=dr;float nl=max(dot(dl,n3),0.);vec3 v3=mat3(uCI)*V;vec3 H=normalize(dl+v3);float a=max(rough*rough,.03);float nh=max(dot(n3,H),0.);float q=nh*nh*(a*a-1.)+1.;f*=farSh(vW+Ng*(.015+.004*dr));c+=f*nl*(alb*(1.-metal)+F0*min(a*a/(3.1416*q*q),18.)*.25);}c+=lanAt(l,n3)*alb;}
#ifdef ALPHA
 float fr=.10+.5*pow(1.-nv,3.);o=vec4(c*.9+spec*.1,mix(.32,.6,fr));
#else
 o=vec4(c,1.);
#endif
#endif
 if(!all(greaterThanEqual(o.rgb,vec3(0.))))o.rgb=vec3(0.);
 if(uSimple>.5){float d=length(vW-uCam);float k=exp(-d*(inBld(b)?.012:.034));o.rgb=mix(vec3(.010,.0135,.018),o.rgb,k);}
}`,jc="in float aK;out vec3 vW,vN;out vec2 vU;out float vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vU=uv;vK=aK;gl_Position=projectionMatrix*viewMatrix*w;}",eu=fi+`in vec3 vW,vN;in vec2 vU;in float vK;out vec4 o;uniform samplerCube eA,eB,eC;uniform sampler2D uRef;uniform float uMir;uniform vec2 uRes;uniform float uSimple;uniform vec4 uClip;uniform sampler2D uHerT;uniform vec4 uHerP;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec3 V=normalize(uCam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=bl(vW);
 if(vK>1.5){float n=texture(uNoise,b*vec3(1.,.5,.9)).r*.6+texture(uNoise,b*2.7).r*.4;float d=smoothstep(.60,.95,n)*.8;vec3 c=vec3(.01);if(uMir>.5){vec2 s=gl_FragCoord.xy/uRes;c=textureLod(uRef,vec2(s.x,s.y)+(n-.5)*.004,d*3.).rgb*vec3(.80,.88,.82);}else c=textureLod(eB,reflect(-V,N),3.).rgb*.05;vec2 e=min(vU,1.-vU);c*=mix(.25,1.,smoothstep(0.,.05,min(e.x*1.6,e.y)));c=mix(c,vec3(.03,.032,.028),d*.55);o=vec4(c,1.);return;}
 vec3 R=reflect(-V,N);bool camIn=inBld(bl(uCam));vec3 r=camIn?textureLod(eB,vec3(R.x,R.y,R.z),.5).rgb*.8:textureLod(eA,R,.5).rgb;float F=.05+.95*pow(1.-nv,5.);
 float n=texture(uNoise,b*vec3(.33,.33,.21)).r*.65+texture(uNoise,b*vec3(1.7,1.7,.6)).r*.35;float dirt=smoothstep(.42,.85,n);vec3 al=airLight(b+bl(N)*.35,camIn);
 if(uHerP.z>.5&&uSimple<.5&&abs(b.y-uHerP.x)<uHerP.y){vec4 h=texture(uHerT,gl_FragCoord.xy/uRes);r=mix(r,h.rgb*(uHerP.x>5.?6.5:8.)+.004,h.a);F=mix(F,max(F,uHerP.x>5.?.34:.30),h.a);}
 float a=F*.9;vec3 c=r*F;
 if(vK>.5){float fog=smoothstep(.30,.0,vU.y)*.5+smoothstep(.55,.9,n)*.55+smoothstep(.12,.0,min(vU.x,1.-vU.x))*.18;fog=clamp(fog*.55,0.,.6);if(vK<.9){vec2 e_=min(vU,1.-vU);fog=smoothstep(.10,.0,min(e_.x*2.4,e_.y))*.38+smoothstep(.62,.9,n)*.16;}c+=vec3(.42,.52,.58)*(al*1.2+.05)*fog;a=max(a,fog*.75);}
 else{float k=dirt*.08+.015;c+=al*vec3(.8,.8,.7)*k*1.5;a=max(a,k);}
 if(uFlash.x>0.){vec3 l=normalize(uFlashP-vW);float s=pow(max(dot(reflect(-l,N),V),0.),900.);c+=flashAt(vW)*(s*3.+dirt*.04);}
 o=vec4(c,a);if(uSimple>.5)o.rgb*=.8;}`,Jh=fi+"in vec3 vW,vN,vC;in vec2 vU;out vec4 o;uniform sampler2D map;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);vec3 c=t.rgb*vC;float l=dot(c,vec3(.33));vec3 f=l>.28?c*3.6:c*1.9;o=vec4(mix(vec3(1.),f,t.a),1.);}";var ky=fi+"in vec3 vW;in vec2 vU;in float vR;out vec4 o;uniform sampler2D map;uniform float uSimple;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);if(t.a<.42)discard;vec3 b=bl(vW);b.z=min(b.z,8.5);vec3 a=airLight(b,false);vec3 c=pow(t.rgb,vec3(1.))*(a*1.7+vec3(.004,.006,.009))*mix(.6,1.1,vR);if(uFlash.x>0.)c+=t.rgb*flashAt(vW)*.6;if(uLz.x+uLz.y+uLz.z>0.){vec3 l=(uCI*vec4(vW,1.)).xyz;c+=t.rgb*(farAt(l)*.5+lanAt(l,vec3(0.))*.5);}o=vec4(c,1.);if(uSimple>.5)o.rgb=mix(vec3(.010,.0135,.018),o.rgb,exp(-length(vW-uCam)*.034));}",Qh=fi+"in vec3 vW;out vec4 o;void main(){vec3 d=normalize(vW-uCam);float h=max(d.y,0.);vec2 p=d.xz/(h+.18)*.055+uT*.0006;float n=texture(uNoise,vec3(p,.2)).r*.6+texture(uNoise,vec3(p*2.9,.6)).r*.28+texture(uNoise,vec3(p*7.,.9)).r*.12;vec3 m=normalize(vec3(-.45,.42,-.8));float g=pow(max(dot(d,m),0.),10.);float cl=smoothstep(.36,.68,n);vec3 c=mix(vec3(.0055,.0085,.0145),vec3(.0145,.019,.027),cl*(1.-h*.4));c+=vec3(.055,.068,.085)*g*(1.-cl*.75);c+=vec3(.030,.016,.008)*exp(-h*7.)*.5;o=vec4(c,1.);}",jh="out vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",ed=fi+`in vec2 vU;out vec4 o;uniform highp sampler2D tD;uniform mat4 uIV;uniform float uFr,uDens;uniform vec2 uFres;
float dens(vec3 b,bool ins){if(ins){float c=b.y>15.05&&b.x<3.15&&b.y<20.05?1.:0.;return .0135+c*(.030+.16*smoothstep(1.1,.15,b.z))*(.6+.8*texture(uNoise,b*.22+vec3(uT*.01,0.,-uT*.012)).r);}
 vec3 w=vec3(uT*.010,uT*.0035,0.);float n=texture(uNoise,b*vec3(.028,.028,.06)+w).r*.62+texture(uNoise,b*vec3(.085,.085,.14)-w*1.7).r*.38;float hg=exp(-max(b.z,0.)*.13);float low=smoothstep(1.5,.0,b.z)*.7;float road=smoothstep(-15.,-34.,b.y)*.35+smoothstep(18.,40.,abs(b.x))*.5+smoothstep(20.,34.,b.y)*.4;return (.0165*hg+.021*low*hg)*(.18+2.1*smoothstep(.30,.74,n))*(1.+road*1.6);}
void main(){float z=texture(tD,vU).r;vec4 q=uIV*vec4(vU*2.-1.,z*2.-1.,1.);vec3 P=q.xyz/q.w;vec3 d=P-uCam;float D=length(d);d/=D;bool sky=z>.99999;float M=min(sky?1e3:D,62.);const int S=30;float j=fract(ign(gl_FragCoord.xy)+uFr*.61803);float T=1.;vec3 I=vec3(0.);float pt=0.;
 for(int i=0;i<S;i++){float a=(float(i)+1.)/float(S);float t1=M*pow(a,1.55);float t=mix(pt,t1,j);float dt=t1-pt;pt=t1;vec3 p=uCam+d*t;vec3 b=bl(p);bool ins=inBld(b);float s=dens(b,ins)*uDens;vec3 L=min(airLight(b,ins),vec3(ins?.9:3.2));if(!ins)L+=vec3(.0016,.0022,.0032);if(uFlash.x>0.){vec3 f=flashAt(p);if(dot(f,f)>1e-7)L+=f*.055*flashSh(p);}if(uLz.x+uLz.y+uLz.z>0.){vec3 l=(uCI*vec4(p,1.)).xyz;vec3 f=farAt(l);if(dot(f,f)>1e-6)L+=min(f*.050,vec3(2.2))*farSh(p);L+=lanAt(l,vec3(0.))*.055;}float e=exp(-s*dt);I+=T*L*(1.-e)*(ins?.82:1.55);T*=e;if(T<.01)break;}
 if(sky||D>62.){float e=exp(-(sky?90.:D-62.)*.034*uDens*(sky?exp(-max(d.y,0.)*9.):1.));I+=T*(1.-e)*vec3(.0098,.0118,.0150);T*=e;}
 o=vec4(I,T);}`,td="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tF;uniform highp sampler2D tD;uniform vec2 uD;uniform vec2 uNF;float lz(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}void main(){float c=lz(texture(tD,vU).r);vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){vec2 u=vU+uD*float(i);float k=exp(-float(i*i)*.16)*exp(-abs(lz(texture(tD,u).r)-c)/(c*.06+.05));s+=texture(tF,u)*k;w+=k;}o=s/w;}",nd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tF,tO;uniform highp sampler2D tD;uniform vec2 uNF,uFres;float lz(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}void main(){vec3 c=texture(tC,vU).rgb;c=all(greaterThanEqual(c,vec3(0.)))?min(c,vec3(60.)):vec3(0.);float d=lz(texture(tD,vU).r);vec2 p=vU*uFres-.5;vec2 f=fract(p);vec2 b=(floor(p)+.5)/uFres;vec4 s=vec4(0.);float w=0.,ao=0.;for(int i=0;i<4;i++){vec2 q=vec2(i&1,i>>1);vec2 u=b+q/uFres;float k=(q.x>.5?f.x:1.-f.x)*(q.y>.5?f.y:1.-f.y)+.02;float dz=abs(lz(texture(tD,u).r)-d)/(d*.08+.05);k*=1./(1.+dz*dz*dz)+1e-4;s+=texture(tF,u)*k;ao+=texture(tO,u).r*k;w+=k;}s/=w;ao/=w;float l=dot(c,vec3(.3,.6,.1));ao=mix(ao,1.,smoothstep(.9,2.6,l));c*=mix(vec3(ao),vec3(1.)-(1.-ao)*(1.-clamp(c*.8,0.,.35)),.6);o=vec4(c*s.a+s.rgb,1.);}",id="precision highp float;in vec2 vU;out vec4 o;uniform highp sampler2D tD;uniform mat4 uIP,uP;uniform float uFr;uniform vec2 uFres;vec3 vp(vec2 u){float z=texture(tD,u).r;vec4 q=uIP*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){float z0=texture(tD,vU).r;if(z0>.99999){o=vec4(1.);return;}vec3 p=vp(vU);vec2 e=1./uFres;vec3 a=vp(vU+vec2(e.x,0.))-p,b=p-vp(vU-vec2(e.x,0.)),c=vp(vU+vec2(0.,e.y))-p,d=p-vp(vU-vec2(0.,e.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 n=normalize(cross(dx,dy));float r1=fract(ign(gl_FragCoord.xy)+uFr*.61803);float occ=0.;const int S=16;for(int i=0;i<S;i++){float t=(float(i)+r1)/float(S);float ph=float(i)*2.39996+r1*6.2832;float cz=sqrt(1.-t*.96);float sz=sqrt(1.-cz*cz);vec3 h=vec3(cos(ph)*sz,sin(ph)*sz,cz);vec3 up=abs(n.z)<.9?vec3(0.,0.,1.):vec3(1.,0.,0.);vec3 tx=normalize(cross(up,n)),ty=cross(n,tx);float R=mix(.035,.42,fract(t*7.13+r1));vec3 q=p+n*(.004-p.z*.0016)+(tx*h.x+ty*h.y+n*h.z)*R;vec4 s=uP*vec4(q,1.);vec2 u=s.xy/s.w*.5+.5;if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))continue;float zs=vp(u).z;float df=zs-q.z;occ+=step(.0,df)*smoothstep(R*2.6,R*.6,df);}float v=1.-occ/float(S);v=pow(clamp(v*1.10,0.,1.),1.55);v=mix(v,1.,smoothstep(18.,40.,-p.z));o=vec4(v,v,v,1.);}",sd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tH;uniform highp sampler2D tD;uniform mat4 uIVj,uCu,uPu;uniform vec2 uPx;uniform float uK;vec3 tm(vec3 c){return c/(1.+max(c.r,max(c.g,c.b)));}vec3 it(vec3 c){return c/max(1e-4,1.-max(c.r,max(c.g,c.b)));}void main(){vec3 c=tm(texture(tC,vU).rgb),mn=c,mx=c,av=c;float zc=1.;vec2 zu=vU;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 u=vU+vec2(x,y)*uPx;float z=texture(tD,u).r;if(z<zc){zc=z;zu=u;}if(x==0&&y==0)continue;vec3 q=tm(texture(tC,u).rgb);mn=min(mn,q);mx=max(mx,q);av+=q;}av/=9.;vec4 w=uIVj*vec4(vec3(vU,zc)*2.-1.,1.);w/=w.w;vec4 a=uCu*w,b=uPu*w;vec2 v=(a.xy/a.w-b.xy/b.w)*.5;vec2 h=vU-v;float k=uK;if(any(lessThan(h,vec2(0.)))||any(greaterThan(h,vec2(1.))))k=1.;vec3 H=tm(texture(tH,h).rgb);vec3 e=(mx-mn)*.12;H=clamp(H,mix(mn,av,.0)-e,mix(mx,av,.0)+e);float mv=length(v/uPx);k=max(k,min(.22,mv*.012));vec3 z_=it(mix(H,c,k));o=vec4(all(greaterThanEqual(z_,vec3(0.)))?z_:vec3(0.),1.);}",rd="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uP;uniform float uFirst;vec3 g(vec2 a){return texture(tC,vU+a*uP).rgb;}void main(){vec3 a=g(vec2(-2,2)),b=g(vec2(0,2)),c=g(vec2(2,2)),d=g(vec2(-2,0)),e=g(vec2(0)),f=g(vec2(2,0)),h=g(vec2(-2,-2)),i=g(vec2(0,-2)),j=g(vec2(2,-2)),k=g(vec2(-1,1)),l=g(vec2(1,1)),m=g(vec2(-1,-1)),n=g(vec2(1,-1));vec3 r=e*.125+(a+c+h+j)*.03125+(b+d+f+i)*.0625+(k+l+m+n)*.125;if(uFirst>.5){r=min(r,vec3(22.));float q=max(max(r.r,r.g),r.b);r*=smoothstep(.0,1.3,q);}o=vec4(r,1.);}",ad="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uP;uniform float uK;void main(){vec3 s=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);s+=texture(tC,vU+vec2(x,y)*uP).rgb*w;}o=vec4(s/16.*uK,1.);}",od=`precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC,tB;uniform float uT,uExp,uCold,uFade;uniform vec2 uRes;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*v;v=clamp(log2(max(v,1e-10)),-12.47393,4.026069);v=(v+12.47393)/(4.026069+12.47393);vec3 x2=v*v,x4=x2*x2;return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;}
vec3 agxO(vec3 v){const mat3 A=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return A*v;}
void main(){vec2 c=vU-.5;float r2=dot(c,c);vec2 ca=c*r2*.010;vec3 s=vec3(texture(tC,vU-ca).r,texture(tC,vU).g,texture(tC,vU+ca).b);vec3 b=texture(tB,vU).rgb;s=s+b*.052*vec3(1.12,1.,.92);s*=uExp;s*=1.-smoothstep(.16,.62,r2)*.62;
 vec3 v=agx(s);float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.34));l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.32;v=agxO(v);v=max(v,0.);
 vec3 sh=vec3(.95,1.01,1.06);vec3 hi=vec3(1.05,1.005,.93);float t=smoothstep(0.,.65,l);v*=mix(sh,hi,t);v+=vec3(-.003,.001,.004)*(1.-t);
 o=vec4(v*uFade,dot(v,vec3(.299,.587,.114)));}`,ld="precision highp float;in vec2 vU;out vec4 o;uniform sampler2D tC;uniform vec2 uRes;uniform float uT;float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){vec2 p=1./uRes;vec3 m=texture(tC,vU).rgb;const vec3 L=vec3(.299,.587,.114);float a=dot(texture(tC,vU+vec2(-1,-1)*p).rgb,L),b=dot(texture(tC,vU+vec2(1,-1)*p).rgb,L),c=dot(texture(tC,vU+vec2(-1,1)*p).rgb,L),d=dot(texture(tC,vU+vec2(1,1)*p).rgb,L),e=dot(m,L);float mn=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d)));vec3 r=m;if(mx-mn>max(.035,mx*.12)){vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+k),-8.,8.)*p;vec3 u=.5*(texture(tC,vU-g/6.).rgb+texture(tC,vU+g/6.).rgb),v=u*.5+.25*(texture(tC,vU-g*.5).rgb+texture(tC,vU+g*.5).rgb);float lv=dot(v,L);r=lv<mn||lv>mx?u:v;}float n=hash(gl_FragCoord.xy+fract(uT*7.31)*517.)+hash(gl_FragCoord.xy*1.37+fract(uT*3.7)*311.)-1.;r+=n*.022*(1.-.55*smoothstep(0.,.65,dot(r,L)));o=vec4(r,1.);}",Zi=`#define VERTICE
`+fi+`
in vec4 aN,aC;out vec3 vW,vN,vO,vP,vC;out float vA;out vec2 vU;
#ifdef OSSO
in vec4 aK,aW;in vec3 aB;uniform vec4 uB[159];uniform float uPisca;out vec3 vF;
void main(){vec4 p=vec4(position,1.);
#ifdef CABELO
 vF=vec3(0.);
#elif !defined(FIOS)
 p.xyz+=aB*uPisca;vF=vec3(0.);
#else
 vF=aB;
#endif
 vec3 q=vec3(0.),n=vec3(0.);float ws=1./(aW.x+aW.y+aW.z+aW.w);for(int i=0;i<4;i++){int k=int(aK[i]*255.+.5)*3;float w=aW[i]*ws;q+=w*vec3(dot(uB[k],p),dot(uB[k+1],p),dot(uB[k+2],p));n+=w*vec3(dot(uB[k].xyz,aN.xyz),dot(uB[k+1].xyz,aN.xyz),dot(uB[k+2].xyz,aN.xyz));}
 vW=vec3(q.x,q.z,-q.y);vN=vec3(n.x,n.z,-n.y);vec4 w=vec4(vW,1.);
#ifdef CABELO
 {int k=int(aK.x*255.+.5)*3;vec3 t=vec3(dot(uB[k].xyz,aB),dot(uB[k+1].xyz,aB),dot(uB[k+2].xyz,aB));vF=vec3(t.x,t.z,-t.y);}
#endif
#else
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*aN.xyz;
#endif
 vO=position;vP=aN.xyz;vC=pow(aC.rgb,vec3(2.2));vA=aN.w;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,gs=fi+`
in vec3 vW,vN,vO,vP,vC;in float vA;in vec2 vU;out vec4 o;
#ifdef OSSO
in vec3 vF;
#endif
uniform sampler2D map,nmap,det,detn;
#ifdef REALCE
uniform float uRealce;
#endif
uniform samplerCube eA,eB,eP;uniform vec4 uMt;uniform vec3 uEm;uniform float uPk,uEnv,uSimple,uSeta;uniform vec4 uClip;
#ifdef HEROI
uniform vec4 uRic;uniform vec2 uTil;
#endif
float nz(vec3 p){return texture(uNoise,p).r;}
vec3 tri3(sampler2D t,vec3 p,vec3 w){return texture(t,p.yz).rgb*w.x+texture(t,p.xz).rgb*w.y+texture(t,p.xy).rgb*w.z;}
vec3 pert(vec3 N,vec3 m){vec3 q0=dFdx(vW),q1=dFdy(vW);vec2 s0=dFdx(vU),s1=dFdy(vU);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(T,T),dot(B,B));float s=d==0.?0.:inversesqrt(d);return normalize(T*(m.x*s)+B*(m.y*s)+N*m.z);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
vec3 amb(vec3 R,float lod,bool ins){return ins?textureLod(eB,R,lod).rgb:mix(textureLod(eA,R,lod).rgb,textureLod(eP,R,lod).rgb,uPk);}
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;
 vec3 N=normalize(vN);if(dot(N,uCam-vW)<0.)N=-N;vec3 Ng=N,alb=vC;vec3 aCv=pow(max(vC,vec3(0.)),vec3(1./2.2));
#ifdef CABELO
 alb=vec3(1.);
#endif
 float rough=uMt.x,metal=uMt.y,coat=uMt.z,ao=vA;vec3 b=bl(vW);bool ins=inBld(b);float sss=0.,esp=1.;
#ifdef MAPA
 vec4 tx=texture(map,vU);
 #ifdef RECORTE
 if(tx.a<RECORTE)discard;
 #endif
 alb*=tx.rgb;
#endif
#ifdef LATA
 {vec3 p=vO;float A_=smoothstep(.7105,.7115,p.z)*smoothstep(.9015,.9005,p.z)+step(1.700,p.z);
 #ifdef LISA
 A_=0.;
 #endif
 vec3 az=vec3(.060,.165,.225),cr=vec3(.60,.53,.385);alb=vC*mix(az,cr,clamp(A_,0.,1.));
 vec3 w=pow(abs(vP),vec3(5.));w/=w.x+w.y+w.z+1e-5;vec3 d=tri3(det,p*1.05,w);float n1=nz(p*vec3(.21,.33,.37)),n2=nz(p*1.13),n3=nz(p*3.1);
 float sol=smoothstep(.55,1.,vP.z)*smoothstep(.35,.75,n1*.7+n2*.3);alb=mix(alb,vec3(dot(alb,vec3(.33)))*1.15+.02,sol*.38);
 float lama=smoothstep(.86,.38,p.z+(n2-.5)*.30)*(.55+.6*n3)+exp(-pow((min(abs(p.x-1.46),abs(p.x+1.53))-.52)*7.,2.))*smoothstep(1.0,.4,p.z)*.45*(.5+n3);lama=clamp(lama,0.,1.);
 float esc=smoothstep(.42,.7,nz(vec3(p.x*1.7,p.y*.9,p.z*.055)))*smoothstep(1.7,.9,p.z)*step(abs(vP.z),.6)*.28;
 float bor=smoothstep(.60,.38,p.z)*.30+(exp(-pow((min(length(vec2(p.x-1.46,p.z-.385)),length(vec2(p.x+1.53,p.z-.385)))-.47)*16.,2.))*.24)*step(.75,abs(p.y));float gr=nz(p*vec3(6.1,5.3,7.3))*.5+nz(p*vec3(15.,13.,17.))*.5;float fc=d.b*.26+n2*.24+n3*.16+gr*.26+bor;float fer=smoothstep(.655,.70,fc),bol=smoothstep(.60,.66,fc)*(1.-fer);
 alb*=1.-esc;alb=mix(alb,vec3(.105,.085,.062)*(.6+.8*n3),lama*.80);alb=mix(alb,alb*vec3(.80,.52,.34),bol*.75);alb=mix(alb,mix(vec3(.075,.030,.014),vec3(.20,.085,.032),gr)*(.55+n3*.8),fer);alb*=1.-d.r*.22;
 rough=mix(rough+(d.g-.45)*.22+sol*.18,.82,max(lama*.9,fer));coat*=1.-max(lama*.92,fer)-sol*.45;coat=max(coat,0.);
 vec2 g1_=vec2(nz(p*17.),nz(p.zxy*17.+.3))-.5;N=normalize(N+(vec3(g1_.x,g1_.y,-g1_.x)*.018)*(1.+2.*lama));}
#elif defined(CROMO)
 {vec3 w=pow(abs(vP),vec3(5.));w/=w.x+w.y+w.z+1e-5;vec3 d=tri3(det,vO*1.6,w);float n=nz(vO*2.7);rough=clamp(rough+(d.g-.45)*(rough>.3?.05:.12)+smoothstep(.45,.95,n)*.08,.05,.7);float g=nz(vO*21.);float f=smoothstep(.80,.92,d.b*.45+n*.35+g*.30);f*=1.-step(.3,uMt.x);alb=mix(alb*(.93+.1*d.g),vec3(.20,.13,.08),f*.30);metal*=1.-f*.25;}
#elif defined(DETALHE)
 {vec3 w=pow(abs(vP),vec3(5.));w/=w.x+w.y+w.z+1e-5;vec3 d=tri3(det,vO*2.1,w);vec2 n=tri3(detn,vO*2.6,w).xy*2.-1.;float g=nz(vO*1.9);alb*=.72+.5*d.g;alb=mix(alb,vec3(.075,.062,.047)*(.6+g),smoothstep(.52,.80,g+smoothstep(.55,.2,vO.z)*.25*uMt.w)*.55);rough=clamp(rough+(d.g-.5)*.3,.08,1.);N=normalize(N+mat3(1.)*(vec3(n.x,n.y,-n.x)*.05));}
#endif
#ifdef NMAPA
 {vec3 t=texture(nmap,vU).xyz*2.-1.;t.xy*=.95;N=pert(N,t);float g=nz(vO*9.)*.6+nz(vO*23.)*.4;N=normalize(N+(vec3(nz(vO*31.),nz(vO.yzx*31.),nz(vO.zxy*31.))-.5)*.045);alb*=.88+.24*g;}
#endif
#ifdef NTIL
 {vec3 t=texture(nmap,vU*uTil).xyz*2.-1.;t.xy*=NTIL;N=pert(N,normalize(t));}
#endif
#ifdef PELEH
 {sss=1.;vec3 q=vO;float ole=exp(-dot((q-vec3(0.,-.165,1.62))*vec3(18.,14.,11.),(q-vec3(0.,-.165,1.62))*vec3(18.,14.,11.)));float lab=exp(-pow(q.x*30.,4.)-pow((q.z-1.5665)*95.,2.))*step(q.y,-.145);float g=nz(vO*26.);rough=.55-.13*ole-.14*lab+.10*g;alb=mix(vec3(dot(alb,vec3(.33))),alb,.80)*vec3(.99,1.,1.03)*(.94+.10*g);coat=.12*lab;}
#elif defined(PELE)
 sss=1.;alb=mix(vec3(dot(alb,vec3(.33))),alb,.84)*vec3(.92,.94,.96);{float g=nz(vO*26.);rough=.56+.16*g;N=normalize(N+(vec3(nz(vO*37.),nz(vO.yzx*37.),nz(vO.zxy*37.))-.5)*.16);}
#endif
#ifdef OLHO
 alb=min(alb*1.7,vec3(.92));ao=mix(ao,1.,.35);
#endif
#ifdef CABELO
 {vec4 f=texture(map,vU);float a=f.a*(1.+.35*max(0.,.5*log2(max(dot(dFdx(vU*512.),dFdx(vU*512.)),dot(dFdy(vU*512.),dFdy(vU*512.))))));if(a<.30+.38*ign(gl_FragCoord.xy+fract(uT*7.13)*57.))discard;float tn=aCv.r,oc=aCv.g;alb=mix(vec3(.013,.0082,.0058),vec3(.074,.046,.030),clamp(f.r*.62+tn*.45-.10,0.,1.))*(.45+.75*oc);rough=.5;esp=.25;sss=.55;ao*=.55+.45*f.g;}
#endif
#ifdef FIOS
 {vec2 f=texture(map,vU*7.7).rg;float h=vF.x;if(vF.y<.05||f.x*(.35+.75*vF.y)<h*.96||f.x<.03)discard;alb=mix(vec3(.13,.108,.090),vec3(.46,.43,.39),smoothstep(.25,.85,f.y+(vF.z>.5?-.18:.05)))*(.62+.5*h);rough=.7;esp=.35;sss=.8;}
#endif
 vec3 V=normalize(uCam-vW);float nv=clamp(dot(N,V),.001,1.);
#ifdef EMITE
 {vec3 em=alb*uEm;
 #ifdef SETA
 em*=step(0.,vO.y*uSeta)*step(.1,abs(uSeta));
 #endif
 #ifdef LENTE
 vec3 v3=mat3(uCI)*V;float f=max(v3.x,0.);float rn=length(vec2(vO.y-sign(vO.y)*.735,vO.z-.8775))/.1;em=vec3(1.,.83,.56)*uEm.x*(.35+pow(f,3.)*2.+pow(f,40.)*26.)*(1.-.35*rn*rn);alb=vec3(.10,.11,.115);
 #endif
 o=vec4(em,1.);}
#endif
 vec3 A0=airLight(b+bl(N)*.12,ins)+(ins?vec3(.004):vec3(.0032,.0046,.0070));vec4 D=dom(b,ins);D.w=clamp(D.w,0.,.93);float sh=1.;
 if(uSK.y>0.){vec3 sd=normalize(uSP-vW);float k=uSK.y*smoothstep(.1,.6,dot(sd,D.xyz));if(k>.01)sh=1.-k*(1.-somAt(vW+Ng*.022,.0011));}
 float nd=dot(N,D.xyz);vec3 wrap=mix(vec3(max(nd,0.)),vec3(max((nd+.24)/1.24,0.)*.88,max((nd+.17)/1.17,0.)*.90,max((nd+.13)/1.13,0.)*.92),sss);
#ifdef HEROI
 float hemi=.80+.20*N.y;
#else
 float hemi=.62+.38*N.y;
#endif
 vec3 L=A0*((1.-D.w)*hemi*ao+D.w*3.6*wrap*sh*mix(1.,ao,.45));
 vec3 F0=mix(vec3(.04),alb,metal);vec3 c=alb*(1.-metal)*L;
 vec3 l3=(uCI*vec4(vW,1.)).xyz,n3=mat3(uCI)*N;
 vec3 R=reflect(-V,N);float lod=rough*(1.7-.7*rough)*6.;vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
 float so=clamp(ao*1.25,0.,1.);so*=so;if(uEnv>.5){vec3 e=amb(R,lod,ins);c+=e*F*so*esp;if(coat>.01){float fc=(.045+.955*pow(1.-nv,5.))*coat;c=c*(1.-fc)+amb(reflect(-V,normalize(mix(Ng,N,.5))),.7,ins)*fc*so;}}
 {vec3 H=normalize(D.xyz+V);float nl=max(nd,0.),nh=clamp(dot(N,H),0.,1.),a=max(rough*rough,.02);vec3 fs=F0*min(ggx(nh,a),30.)*.25;if(coat>.01)fs+=.04*coat*min(ggx(nh,.02),60.)*.25;c+=fs*nl*A0*D.w*4.*3.1416*sh*esp;}
#ifdef CABELO
 {vec3 T=normalize(vF+N*(aCv.r-.5)*.22);vec3 h1=normalize(D.xyz+V);float th=dot(T,h1),s1=sqrt(max(0.,1.-th*th));float th2=dot(normalize(T+N*.16),h1),s2=sqrt(max(0.,1.-th2*th2));float vis_=smoothstep(-.25,.35,dot(N,D.xyz));vec3 k=vec3(.045)*pow(s1,90.)+alb*1.1*pow(s2,22.);c+=k*vis_*A0*D.w*5.*sh*ao;vec3 e=amb(normalize(reflect(-V,N)+vec3(0.,.35,0.)),4.5,ins);float te=dot(T,V);c+=e*(alb*.9+.012)*pow(max(0.,1.-te*te),6.)*ao*.55;}
#endif
#ifdef HEROI
 if(uRic.w>0.){float d=dot(N,uRic.xyz);float w=mix(max(d,0.),max((d+.35)/1.35,0.),.7);vec3 h=normalize(uRic.xyz+V);c+=vec3(1.,.93,.80)*uRic.w*(alb*(1.-metal)*w*mix(.5,1.,ao)+F0*min(ggx(clamp(dot(N,h),0.,1.),max(rough*rough,.05)),14.)*.25*max(d,0.)*esp);}
#endif
 c+=tetAt(l3,n3)*alb*mix(.35,1.,ao)*(1.-metal*.6);c+=lanAt(l3,n3)*alb;
 {vec3 f=farAt(l3);if(dot(f,f)>1e-8){vec3 dl=normalize(vec3(2.24,0.,.875)-l3);c+=f*max(dot(dl,n3),0.)*alb*farSh(vW+Ng*.03);}}
 if(uFlash.x>0.){vec3 fl=flashAt(vW);if(dot(fl,fl)>1e-8){vec3 l2=normalize(uFlashP-vW);float nl=max(dot(N,l2),0.);float s2=flashSh(vW+Ng*(.014+.011*length(uFlashP-vW)));vec3 H=normalize(l2+V);float nh=max(dot(N,H),0.);float a=max(rough*rough,.02);c+=fl*s2*nl*(alb*(1.-metal)+F0*min(ggx(nh,a),24.)*.25+.04*coat*min(ggx(nh,.02),60.)*.25);}}
#ifdef EMITE
 o.rgb+=c*.6;
#else
 o=vec4(c,1.);
#endif
#ifdef REALCE
 o.rgb+=(alb*.035+vec3(.0016,.0013,.0009))*uRealce*(.6+.4*pow(1.-nv,2.));
#endif
 if(!all(greaterThanEqual(o.rgb,vec3(0.))))o.rgb=vec3(0.);
 if(uSimple>.5){float k=exp(-length(vW-uCam)*(ins?.012:.034));o.rgb=mix(vec3(.010,.0135,.018),o.rgb,k);}
}`,cd=fi+`in vec3 vW,vN,vO,vP,vC;in float vA;in vec2 vU;out vec4 o;uniform samplerCube eA,eB,eP;uniform float uPk,uSimple;uniform vec4 uClip;uniform float uPara;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec3 V=normalize(uCam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=bl(vW);vec3 R=reflect(-V,N);vec3 r=mix(textureLod(eA,R,.6).rgb,textureLod(eP,R,.6).rgb,uPk);float F=.055+.945*pow(1.-nv,5.);
 float n=texture(uNoise,vO*vec3(.35,.35,.22)).r*.5+texture(uNoise,vO*vec3(3.9,3.9,1.1)).r*.3+texture(uNoise,vO*11.).r*.2;float suj=smoothstep(.30,.95,n);suj=mix(suj,1.,smoothstep(1.32,1.16,vO.z)*.6);
 if(uPara>.5){float a=min(length(vO.yz-vec2(.50,1.10))*.0+abs(length(vec2(vO.y-.46,(vO.z-1.12)*1.25))-.34),abs(length(vec2(vO.y+.22,(vO.z-1.12)*1.25))-.34));float lim=smoothstep(.36,.22,a);suj=mix(suj*.9+.25,suj*.10,lim);}
 vec3 A=airLight(b+bl(N)*.3,inBld(b))+vec3(.003,.0045,.006);float k=suj*(uPara>.5?.085:.045)+.012;vec3 c=r*F+A*vec3(.75,.72,.62)*k*1.6;float a=max(F*.9,k)+.05;
 vec3 l3=(uCI*vec4(vW,1.)).xyz;c+=tetAt(l3,-(mat3(uCI)*N))*.02+lanAt(l3,vec3(0.))*.02;
 if(uFlash.x>0.){vec3 l=normalize(uFlashP-vW);c+=flashAt(vW)*(pow(max(dot(reflect(-l,N),V),0.),700.)*2.5+suj*.05);}
 o=vec4(c,clamp(a,0.,1.));if(uSimple>.5)o.rgb*=.8;}`,Rl="in vec4 aK,aW;uniform vec4 uB[159];void main(){vec4 p=vec4(position,1.);vec3 q=vec3(0.);float ws=1./(aW.x+aW.y+aW.z+aW.w);for(int i=0;i<4;i++){int k=int(aK[i]*255.+.5)*3;q+=aW[i]*ws*vec3(dot(uB[k],p),dot(uB[k+1],p),dot(uB[k+2],p));}gl_Position=projectionMatrix*viewMatrix*vec4(q.x,q.z,-q.y,1.);}",tu=`uniform float uT;in vec4 iP,iQ;in vec4 aN,aC;out vec3 vW,vN,vC;out vec2 vU;out float vT;
void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position*iQ.x;p.xy+=iQ.zw*p.z;float w=sin(uT*.9+iP.x*.35+iP.z*.22+p.z*.25)*.6+sin(uT*2.3+iP.x+p.x*2.)*.25;p.xy+=vec2(w,w*.6)*aC.y*.22*iQ.x;p.z+=w*aC.y*.10;p.xy+=vec2(w,.4*w)*.0011*p.z*p.z*.35;
vec2 q=vec2(c*p.x-s*p.y,s*p.x+c*p.y);vec3 n=aN.xyz;vec2 m=vec2(c*n.x-s*n.y,s*n.x+c*n.y);vW=iP.xyz+vec3(q.x,p.z,-q.y);vN=vec3(m.x,n.z,-m.y);vU=uv;vC=aC.xyz;vT=iQ.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,nu=fi+`in vec3 vW,vN,vC;in vec2 vU;in float vT;out vec4 o;uniform sampler2D map;uniform float uSimple;uniform vec4 uClip;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec4 t=texture(map,vU);
#ifdef FOLHA
 float lod=textureQueryLodX(map,vU);
 if(t.a*(1.+max(lod,0.)*.22)<.42)discard;
 if(vC.z>.5){float dn=length(vW-uCam);if(dn<1.5&&fract(ign(gl_FragCoord.xy)+fract(uT*7.3)*.618)>smoothstep(.7,1.5,dn))discard;}
#endif
 vec3 N=normalize(vN);if(!gl_FrontFacing&&vC.z<.5)N=-N;vec3 b=bl(vW);b.z=min(b.z,8.8);vec3 a=airLight(b,false);vec4 D=dom(b,false);float nl=dot(N,D.xyz);float wr=vC.z>.5?.45:.15;
 float dif=mix(1.,max((nl+wr)/(1.+wr),0.)*2.1+.12,D.a*.9);vec3 V=normalize(uCam-vW);
 vec3 alb=t.rgb*vT;vec3 ceu=vec3(.0040,.0058,.0088)*(.45+.55*N.y);
 vec3 c=alb*(a*1.9*dif+ceu)*vC.x;
 if(uFlash.x>0.){vec3 f=flashAt(vW);if(dot(f,f)>1e-7){vec3 l=normalize(uFlashP-vW);float k=max((dot(N,l)+wr)/(1.+wr),0.);if(vC.z>.5)k=mix(k,.75,.45);c+=alb*f*k*flashSh(vW+N*.03)*(.35+.65*vC.x);}}
 if(uLz.x+uLz.y+uLz.z>0.){vec3 l=(uCI*vec4(vW,1.)).xyz;vec3 f=farAt(l);if(dot(f,f)>1e-6){vec3 fd=normalize((inverse(uCI)*vec4(2.24,0.,.875,1.)).xyz-vW);c+=alb*f*farSh(vW)*mix(max(dot(N,fd),0.),.6,vC.z*.6)*(.4+.6*vC.x);}c+=alb*lanAt(l,vec3(0.))*.5;}
 o=vec4(c,1.);if(uSimple>.5)o.rgb=mix(vec3(.010,.0135,.018),o.rgb,exp(-length(vW-uCam)*.034));}`.replace("textureQueryLodX(map,vU)",".5*log2(max(dot(dFdx(vU),dFdx(vU))*16777216.,dot(dFdy(vU),dFdy(vU))*4194304.)+1e-6)");function iu(i={},e){let t=e||new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),n=()=>t.currentTime,s=Math.random,r=re=>Math.pow(10,re/20),a=(re,ce,le)=>Math.max(ce,Math.min(le,re)),o=re=>re[Math.floor(s()*re.length)],l=t.createGain();l.gain.value=0;let c=t.createBiquadFilter();c.type="highpass",c.frequency.value=24,c.Q.value=.6;let h=t.createDynamicsCompressor();h.threshold.value=-20,h.knee.value=8,h.ratio.value=2.2,h.attack.value=.025,h.release.value=.3;let g=t.createDynamicsCompressor();g.threshold.value=-4,g.knee.value=0,g.ratio.value=20,g.attack.value=.002,g.release.value=.12;let u=t.createGain();u.gain.value=r(3);let x=t.createWaveShaper();{let ce=new Float32Array(2049);for(let le=0;le<2049;le++){let vt=le/1024-1,ze=Math.abs(vt);ce[le]=Math.sign(vt)*(ze<.8?ze:.8+.2*Math.tanh((ze-.8)/.2))}x.curve=ce,x.oversample="2x"}l.connect(c).connect(h).connect(u).connect(g).connect(x).connect(t.destination);let y=["loja","banheiro","corredor","camara","estoque","escritorio","fora"],b={};for(let re of y){let ce=t.createGain(),le=t.createGain(),vt=t.createConvolver(),ze=t.createGain(),it=t.createBiquadFilter(),Qe=t.createGain();it.type="lowpass",it.frequency.value=2e4,it.Q.value=.5,Qe.gain.value=1,ze.gain.value=re==="fora"?.9:1,ce.connect(it),le.connect(vt).connect(ze).connect(it),it.connect(Qe).connect(l),b[re]={dry:ce,rev:le,cv:vt,occ:it,og:Qe,T:1,lig:!0}}let v=t.createGain();v.connect(l);let p=(re,ce)=>Math.abs(re)<13.05&&ce>0&&ce<15.05?"loja":ce>=15.05&&ce<23.3&&Math.abs(re)<13.1?re>5.3&&ce<19.1?"banheiro":re>=3.15&&re<=5.3?"corredor":re<3.15?ce<20.05?"camara":"estoque":"escritorio":"fora",S=[["loja","fora","E",.16],["loja","corredor","func",.05],["loja","banheiro","men",.05],["corredor","camara","camara",.02],["corredor","estoque","estoque",.05],["corredor","escritorio","escr",.06],["camara","estoque","quadro",.04],["corredor","fora","saida",.03],["banheiro","corredor",null,.02],["escritorio","fora",null,.03],["estoque","fora",null,.03]],I=[],w={x:0,y:-20,z:1.6},L="fora",T=re=>{for(let ce of I)if(ce.n===re)return ce.o||0;return 0};function f(){let re={};for(let ce of y)re[ce]=0;re[L]=1;for(let ce=0;ce<4;ce++)for(let[le,vt,ze,it]of S){let Qe=ze?T(ze):0,lt=Math.max(it,Qe*(ze==="E"?.95:.9));re[le]*lt>re[vt]&&(re[vt]=re[le]*lt),re[vt]*lt>re[le]&&(re[le]=re[vt]*lt)}return re}function E(){let re=f(),ce=n();for(let le of y){let vt=re[le];b[le].T=vt,b[le].og.gain.setTargetAtTime(Math.max(5e-4,vt<.999?Math.pow(vt,.85)*.9:1),ce,.12),b[le].occ.frequency.setTargetAtTime(vt>.999?2e4:280*Math.pow(55,Math.pow(vt,.6)),ce,.12);let ze=b[le],it=vt>.004;it!==ze.lig&&(ze.lig=it,it?ze.rev.connect(ze.cv):ze.rev.disconnect())}}let q={},O=!1,B=[];(async()=>{await Promise.all(Object.keys(i).map(async re=>{try{let ce=i[re],le=ce.buffer?ce.buffer.slice(ce.byteOffset,ce.byteOffset+ce.byteLength):ce;q[re]=await t.decodeAudioData(le)}catch(ce){console.warn("som",re,ce)}})),O=!0;try{De()}catch(re){console.error("inicia",re.stack)}for(let re of B.splice(0))re()})();let X=re=>Object.keys(q).filter(ce=>ce.startsWith(re)).sort(),F={},Q=re=>F[re]||(F[re]=X(re)),D={};function V(re){let ce=Q(re);if(!ce.length)return null;let le=o(ce);return ce.length>1&&le===D[re]&&(le=ce[(ce.indexOf(le)+1)%ce.length]),D[re]=le,q[le]}function Y(re,ce=1.5,le=1.2,vt=400,ze=!0){let it=t.createPanner();return it.panningModel=ze?"HRTF":"equalpower",it.distanceModel="inverse",it.refDistance=ce,it.rolloffFactor=le,it.maxDistance=vt,it.coneInnerAngle=360,oe(it,re),it}function oe(re,ce,le){re.positionX?le?(re.positionX.setTargetAtTime(ce[0],le,.05),re.positionY.setTargetAtTime(ce[1],le,.05),re.positionZ.setTargetAtTime(ce[2],le,.05)):(re.positionX.value=ce[0],re.positionY.value=ce[1],re.positionZ.value=ce[2]):re.setPosition(ce[0],ce[1],ce[2])}let Z=re=>p(re[0],-re[2]);function se(re,{p:ce=null,g:le=0,ref:vt=1.6,roll:ze=1.15,rev:it=.3,zona:Qe=null,taxa:lt=1,atraso:U=0,ar:nt=!0}={}){if(!re)return null;let dt=t.createBufferSource();dt.buffer=re,dt.playbackRate.value=lt;let Ke=t.createGain();Ke.gain.value=r(le);let Ue=Ke;if(ce){let Wt=Math.hypot(ce[0]-w.x,ce[1]-w.y,ce[2]-w.z);if(nt&&Wt>8){let m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=a(22e3*Math.exp(-Wt/55),900,2e4),m.Q.value=.5,Ke.connect(m),Ue=m}let Se=Y(ce,vt,ze);Ue.connect(Se);let _t=b[Qe||Z(ce)];Se.connect(_t.dry);let _=t.createGain();_.gain.value=it*(1+a(Wt/12,0,1.5)),Se.connect(_).connect(_t.rev)}else{let Wt=b[Qe||L];Ke.connect(v);let Se=t.createGain();Se.gain.value=it,Ke.connect(Se).connect(Wt.rev)}return dt.connect(Ke),dt.start(n()+U),dt}let Le=(re,ce,le)=>O?se(V(ce),le):B.length<20&&B.push(()=>se(V(ce),le));function ye(re,ce,{g:le=0,ref:vt=1.5,roll:ze=1.3,rev:it=.25,zona:Qe=null,taxa:lt=1,mul:U=null,hrtf:nt=!1}={}){let dt=q[re];if(!dt)return null;let Ke=t.createBufferSource();Ke.buffer=dt,Ke.loop=!0,Ke.playbackRate.value=lt;let Ue=t.createGain();if(Ue.gain.value=r(le),Ke.connect(Ue),U){let _t=t.createGain();_t.gain.value=1/.07,Ue.connect(U).connect(_t),Ue=_t}let Wt=null,Se=b[Qe||(ce?Z(ce):"fora")];if(ce){Wt=Y(ce,vt,ze,400,nt),Ue.connect(Wt),Wt.connect(Se.dry);let _t=t.createGain();_t.gain.value=it,Wt.connect(_t).connect(Se.rev)}else{Ue.connect(Se.dry);let _t=t.createGain();_t.gain.value=it,Ue.connect(_t).connect(Se.rev)}return Ke.start(n(),s()*dt.duration),{s:Ke,v:Ue,pn:Wt}}let Me={C:t,master:l};Me.fl=t.createGain(),Me.fl.gain.value=.07,Me.canF=t.createGain(),Me.canF.gain.value=.1,Me.can=t.createGain();let J={},We=null;function De(){let re={loja:"ir_loja",banheiro:"ir_banheiro",corredor:"ir_corredor",camara:"ir_camara",estoque:"ir_estoque",escritorio:"ir_escritorio",fora:"ir_fora"};for(let dt in re)q[re[dt]]&&(b[dt].cv.buffer=q[re[dt]]);ye("amb_noite",null,{g:-6,zona:"fora",rev:0}),ye("amb_loja",null,{g:-6,zona:"loja",rev:0});for(let dt of["corredor","estoque","camara"])ye("amb_fundos",null,{g:dt==="corredor"?-8:-12,zona:dt,rev:0});ye("amb_loja",null,{g:-15,zona:"escritorio",rev:0}),ye("amb_fundos",null,{g:-16,zona:"banheiro",rev:0}),ye("lp_fluor",[-6.1,3.85,-12.9],{g:-16,ref:.8,roll:1.6,rev:.15,mul:Me.fl});for(let[dt,Ke]of[[-8,4],[0,4],[8,4],[0,10.5],[8,10.5]])ye("lp_fluor",[dt,3.85,-Ke],{g:-17,ref:.8,roll:1.6,rev:.15,taxa:.98+s()*.04});ye("lp_fluor",[4.2,2.9,-19],{g:-14,ref:.8,roll:1.5,rev:.2}),ye("lp_fluor",[7.3,2.9,-17.1],{g:-15,ref:.8,roll:1.5,rev:.25,taxa:1.03}),ye("lp_fluor",[-5,2.6,-21.7],{g:-16,ref:.8,roll:1.5});for(let dt of[-10.5,-5,.5])ye("lp_gela",[dt,.4,-15.2],{g:-13,ref:1.2,roll:1.6,rev:.2,taxa:.93+s()*.14});ye("lp_gela",[-4.5,2.4,-18],{g:-8,ref:1.5,roll:1.4,rev:.3,taxa:.82,zona:"camara"}),ye("lp_gelo",[-11.5,.6,-1.6],{g:-17,ref:1,roll:1.6}),ye("lp_marq",[0,5.1,14.3],{g:-15,ref:2.5,roll:1.4,rev:.3}),ye("lp_marq",[8,5.1,14.3],{g:-17,ref:2.5,roll:1.4,rev:.3,taxa:1.04,mul:Me.canF}),ye("lp_neon",[5.6,2.25,.25],{g:-15,ref:1,roll:1.5,rev:.2}),ye("lp_neon",[-19.5,6.5,22.2],{g:-19,ref:2,roll:1.3,rev:.3,taxa:.96}),We=ye("radio",[10.35,1.3,-7.1],{g:-9,ref:1.1,roll:1.35,rev:.35,zona:"loja",hrtf:!0});let ce=Y([0,1,0],2.5,1.15,400),le=Y([0,.3,0],2,1.2,400),vt=Y([0,.2,0],2.5,1.2,400),ze=t.createGain(),it=t.createBiquadFilter();it.type="lowpass",it.frequency.value=1800,it.Q.value=.6,ze.connect(it);let Qe=t.createGain(),lt=t.createGain();Qe.gain.value=.55,lt.gain.value=.8,it.connect(Qe).connect(ce),it.connect(lt).connect(le);for(let dt of[ce,le,vt]){dt.connect(b.fora.dry);let Ke=t.createGain();Ke.gain.value=.35,dt.connect(Ke).connect(b.fora.rev)}J.rpms=[650,1100,1700,2500,3400],J.src=J.rpms.map(dt=>{let Ke=t.createBufferSource();Ke.buffer=q["car_m"+dt],Ke.loop=!0;let Ue=t.createGain();return Ue.gain.value=0,Ke.connect(Ue).connect(ze),Ke.start(n(),s()*2),{s:Ke,g:Ue,r:dt}});let U=t.createBufferSource();U.buffer=q.car_rodas,U.loop=!0;let nt=t.createGain();nt.gain.value=0,U.connect(nt).connect(vt),U.start(),Object.assign(J,{M:ce,E:le,Pn:vt,bus:ze,f:it,rd:U,rg:nt,rpm:0,on:!1}),J.bomba=ye("car_bomba",[7.7,1.2,11.3],{g:-60,ref:1.4,roll:1.5,rev:.25}),J.fluxo=ye("car_fluxo",[8.75,1,9.95],{g:-60,ref:1,roll:1.6,rev:.2})}let Ge=0,Be=0,yt={loja:"pe_piso",banheiro:"pe_azul",corredor:"pe_conc",camara:"pe_conc",estoque:"pe_conc",escritorio:"pe_tapete"};Me.step=(re,ce)=>{if(!O)return;let le=w.x,vt=w.y,ze;L!=="fora"?ze=yt[L]:ze=Math.abs(le)>24||vt>28.5||vt<-27?"pe_mata":"pe_asf";let it=n();if(it-Be<.12)return;Be=it,Ge++;let Qe=(ce?-11:-15)+(s()-.5)*2.5,lt=L==="banheiro"?.55:L==="fora"?.18:.3;se(V(ze),{g:Qe,taxa:.95+s()*.1,rev:lt}),ze==="pe_piso"&&s()<(ce?.12:.05)&&se(V("pe_range"),{g:-22+s()*4,taxa:.9+s()*.25,rev:.4,atraso:.02}),(ce||s()<.25)&&se(V("pe_roupa"),{g:ce?-22:-28,taxa:.9+s()*.2,rev:.05})};let Kt={men:"mad",escr:"mad",func:"mad",estoque:"mad",camara:"cam",saida:"met",quadro:"met"};Me.slide=(re=1)=>{Le(0,re?"porta_auto_abre":"porta_auto_fecha",{p:[2,2.4,-.05],g:-9,ref:2,rev:.35,zona:L==="fora"?"fora":"loja"})},Me.chime=()=>Le(0,"porta_sino",{p:[2,2.6,-.35],g:-10,ref:2.5,rev:.45,zona:"loja"}),Me.creak=(re,ce)=>{let le=Kt[ce]||"mad";Le(0,"porta_"+le+"_abre",{p:re,g:-9,ref:1.8,rev:.4,zona:L})},Me.latch=(re,ce)=>{let le=Kt[ce]||"mad";Le(0,"porta_"+le+"_fecha",{p:re,g:le==="mad"?-8:-6,ref:1.8,rev:.5,zona:Z(re)})};let xt=[[-8.2,.3,-11.75],[5.7,.85,-17.4],[-1,.2,-24.2]];Me.drip=()=>{let re=o(xt);Le(0,"ev_pingo",{p:re,g:-12+s()*5,ref:.7,roll:1.5,rev:.6,taxa:.85+s()*.35})},Me.phone=()=>{for(let re=0;re<4;re++)setTimeout(()=>Le(0,"tel_toque",{p:[-.05,1.5,.35],g:-6,ref:2,roll:1.15,rev:.4,zona:"fora"}),re*6e3)};function Ut(re,ce,le){for(let vt=0;vt<30;vt++){let ze=Math.atan2(-w.fx,w.fz)+(s()-.5)*2.4,it=re+s()*(ce-re),Qe=w.x+Math.sin(ze)*it,lt=w.y+Math.cos(ze)*it;if(le(Qe,lt))return[Qe,lt]}return null}let Qt=(re,ce)=>Math.abs(re)<12.8&&ce>.3&&ce<23;Me.event=re=>{if(!O)return;let ce=s();if(L!=="fora"){let le=[["ev_teto",3.75,.16],["ev_duto",3.4,.16],["ev_lata",.3,.16],["ev_garrafa",.4,.1],["ev_caixa",.5,.1],["ev_range",2.8,.12],["ev_porta_longe",1.2,.1],["ev_zap",3.8,.1]],vt=s(),ze=le[0];for(let lt of le)if(vt-=lt[2],vt<=0){ze=lt;break}let it=Ut(4,11,Qt);if(!it)return;let Qe=[it[0],ze[1],-it[1]];if(ze[0]==="ev_porta_longe"){Le(0,"ev_porta_longe",{p:[o([3.5,-8]),1.2,-o([22.5,21])],g:-6,ref:2,rev:.9});return}Le(0,ze[0],{p:Qe,g:ze[0]==="ev_teto"?-5:-7,ref:1.5,roll:1.1,rev:.7,taxa:.92+s()*.16})}else if(ce<.22)Le(0,"ev_trem",{p:[o([-380,380]),20,-o([150,260])],g:-14,ref:150,roll:1,rev:.6,ar:!1});else if(ce<.42){let le=Ut(35,60,(vt,ze)=>Math.abs(vt)>26||ze>30);le&&Le(0,"ev_coruja",{p:[le[0],9,-le[1]],g:-5,ref:12,roll:1,rev:.8,taxa:.95+s()*.1})}else if(ce<.62)Le(0,"ev_caminhao",{p:[0,2,40],g:-8,ref:30,roll:1,rev:.4,ar:!1,zona:"fora"});else{let le=Ut(24,34,(vt,ze)=>Math.abs(vt)>25||ze>29);le&&Le(0,"ev_galho",{p:[le[0],.3,-le[1]],g:-4,ref:6,roll:1.1,rev:.6})}},Me.cliente=re=>{if(!O||!J.src)return;let ce=n();if(!re){for(let Ue of J.src)Ue.g.gain.setTargetAtTime(0,ce,.35);J.rg.gain.setTargetAtTime(0,ce,.3),J.bomba&&J.bomba.v.gain.setTargetAtTime(0,ce,.2),J.fluxo&&J.fluxo.v.gain.setTargetAtTime(0,ce,.2),J.rpm=0;return}oe(J.M,re.p,ce),oe(J.Pn,re.p,ce),oe(J.E,re.pt,ce);let le=re.v,vt=le<4.2?1:le<8.6?2:3,ze=!re.lig||re.part?0:Math.max(680,le*[0,430,235,152][vt]*(1+Math.max(0,re.a)*.1)+(re.a>.3?260:0));J.rpm+=(ze-J.rpm)*(ze>J.rpm?.09:.05);let it=Math.max(450,J.rpm),Qe=a(.35+re.a*.45,0,1),lt=J.rpms,U=0;for(;U<lt.length-2&&it>lt[U+1];)U++;let nt=a((it-lt[U])/(lt[U+1]-lt[U]),0,1),dt=re.lig&&!re.part&&J.rpm>300?1:0;J.src.forEach((Ue,Wt)=>{let Se=Wt===U?Math.cos(nt*Math.PI/2):Wt===U+1?Math.sin(nt*Math.PI/2):0;Ue.g.gain.setTargetAtTime(Se*dt*r(-13+Qe*4),ce,.06),Ue.s.playbackRate.setTargetAtTime(a(it/Ue.r,.6,1.5),ce,.05)}),J.f.frequency.setTargetAtTime(900+Qe*2200+it*.3,ce,.08);let Ke=Math.min(1,le/12);J.rg.gain.setTargetAtTime(Ke*Ke*r(-11)+Math.min(1,le/1.5)*r(-26),ce,.12),J.rd.playbackRate.setTargetAtTime(.7+.45*Ke,ce,.1),J.bomba&&J.bomba.v.gain.setTargetAtTime(re.bomba?r(-8):0,ce,.15),J.fluxo&&J.fluxo.v.gain.setTargetAtTime(re.fluxo?r(-9):0,ce,.1)},Me.buzina=re=>Le(0,"car_buzina",{p:re,g:-2,ref:6,roll:1.05,rev:.5,zona:"fora"});let Rt={passo:["pe_asf",-10,1.4],trinco:["car_trinco",-6,1.5],range:["car_range",-8,1.5],bate:["car_bate",-8,2],desliga:["car_desliga",-4,2.5],chaveluz:["car_chave",-10,1.2],marcha:["car_marcha",-8,1.8],partida:["car_partida",-6,2.5],tampa:["car_tampa",-8,1.2],tampaf:["car_tampaf",-7,1.2],rosca:["car_rosca",-10,1],poe:["car_tampa",-9,1.1],tira:["car_tira",-11,1.3],pendura:["car_pendura",-10,1.4],encaixa:["car_encaixa",-7,1.2],tiraenc:["car_encaixa",-8,1.2],trava:["car_trava",-9,1.1],corta:["car_corta",-10,1.3],motor:["ui_bip",-14,1],motoroff:["car_trava",-12,1],passa:["ui_passa",-12,1],tecla:["ui_tecla",-12,1],bip:["ui_bip",-12,1],ok:["ui_ok",-12,1]};Me.fx=(re,ce)=>{let le=Rt[re];!le||!ce||Le(0,le[0],{p:ce,g:le[1],ref:le[2],rev:(Z(ce)==="fora",.3),taxa:re==="passo"?.9+s()*.15:.97+s()*.06})},Me.portas=re=>{I=re||[]};let $t=0;return Me.zone=()=>{let re=n();re-$t<.05||($t=re,L=p(w.x,w.y),E())},Me.listen=(re,ce)=>{w={x:re.x,y:-re.z,z:re.y,fx:ce.x,fz:ce.z};let le=t.listener,vt=n();if(le.positionX){let ze=(it,Qe)=>it.setTargetAtTime(Qe,vt,.035);ze(le.positionX,re.x),ze(le.positionY,re.y),ze(le.positionZ,re.z),ze(le.forwardX,ce.x),ze(le.forwardY,ce.y),ze(le.forwardZ,ce.z),Me._up||(le.upX.value=0,le.upY.value=1,le.upZ.value=0,Me._up=1)}else le.setPosition(re.x,re.y,re.z),le.setOrientation(ce.x,ce.y,ce.z,0,1,0)},Me.radio=()=>{},Me.vol=re=>l.gain.setTargetAtTime(re,n(),.35),Me.click=()=>Le(0,"ui_clique",{g:-8,rev:0}),Me.som=(re,ce,le={})=>Le(0,re,{p:ce,g:le.g||0,ref:le.ref||1.2,roll:1.2,rev:.28}),Me.pronto=()=>O,Me.forca=re=>{let ce=Math.random,le=0;Math.random=()=>le++===0?re:ce()},Me.Z=b,Me.lim=x,Me.zona=()=>L,Me}var Mn=(i,e,t)=>new ae(i,e,t),Ti=()=>new ut,Jn=i=>({value:i}),jg=30,ex=8;async function ud({H:i,blob:e,gun:t,TX:n,G:s,zones:r,M:a,R:o,mk:l,EA:c,EB:h,NILC:g,flashRT:u,ground:x,cubeRT:y}){let b=i.npc,v=b.anim,p=v.fps,S=v.nb,I=v.nc,w=v.TS,L=v.TP,T=new Int16Array((await t(e("n:rot"))).buffer),f=new Float32Array((await t(e("n:canais"))).buffer),E=Jn(0),q=Jn(0),O=Jn(0),B=Jn(g),X=Jn(0),F=y(256),Q=Ti().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),D=Q.clone().invert(),V=Jn(new ae),Y={farol:Jn(Mn(0,0,0)),lampada:Jn(Mn(0,0,0)),lant:Jn(Mn(0,0,0)),freio:Jn(Mn(0,0,0)),ambar:Jn(Mn(0,0,0)),re:Jn(Mn(0,0,0)),painelE:Jn(Mn(0,0,0)),luzteto:Jn(Mn(0,0,0)),luzplaca:Jn(Mn(0,0,0))},oe={lata:[.34,0,1,0],latai:[.36,0,.8,0],estampa:[.4,0,.7,0],cromo:[.09,1,0,0],espelho:[.04,1,0,0],farolr:[.1,1,0,0],pneu:[.74,0,0,1],rodabr:[.45,0,.35,1],vinil:[.48,0,0,0],plas:[.42,0,0,0],borr:[.66,0,0,.4],ferro:[.62,.5,0,1],fundo:[.9,0,0,0],tapete:[.95,0,0,.5],teto:[.85,0,0,0],carro:[.4,0,.3,0],metal:[.4,1,0,0],escape:[.65,.7,0,1],paint:[.55,0,0,0],pext:[.45,0,.4,.6],corda:[.95,0,0,.4],madeira:[.8,0,0,.5],tecido:[.95,0,0,0],tela:[.8,0,0,0],cartao:[.3,0,.6,0]},Z=(te,Ie={})=>({uMt:Jn(new tn(...oe[te]||[.5,0,0,0])),uEm:Y[te]||V,uPk:E,eP:B,uSeta:X,det:Jn(n.det),detn:Jn(n.detn),...Ie}),se={};function Le(te){if(se[te])return se[te];let Ie={},me=Z(te);return te==="lata"||te==="latai"?(Ie.LATA=1,te==="latai"&&(Ie.LISA=1)):["cromo","metal","farolr"].includes(te)?Ie.CROMO=1:["carro","espelho","fundo","cartao"].includes(te)||(Ie.DETALHE=1),(te==="carro"||te==="painelE")&&(Ie.MAPA=1,me.map=Jn(n.n_carro)),Y[te]&&(Ie.EMITE=1,te==="ambar"&&(Ie.SETA=1),te==="farol"&&(Ie.LENTE=1)),te==="vidro"||te==="vidrop"?se[te]=l(Zi,cd,{...me,uPara:Jn(te==="vidrop"?1:0)},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}):se[te]=l(Zi,gs,me,{defines:Ie})}let ye=Array.from({length:S*3},()=>new tn),Me=Jn(ye),J={pele:[{PELE:1,MAPA:1},"n_pele",[.52,0,0,0]],roupa:[{MAPA:1,NMAPA:1},"n_roupa",[.86,0,0,0]],bone:[{MAPA:1},"n_bone",[.9,0,0,0]],bota:[{MAPA:1,DETALHE:1},"n_bota",[.55,0,.15,1]],olho:[{MAPA:1,RECORTE:".5"},"n_olho",[.08,0,.8,0]],sobranc:[{MAPA:1,RECORTE:".35"},"n_sobr",[.8,0,0,0]],cilio:[{MAPA:1,RECORTE:".35"},"n_cil",[.8,0,0,0]],fios:[{FIOS:1},"n_fios",[.6,0,0,0]]};function We(te){let[Ie,me,at]=J[te],gt={...Z(te),uMt:Jn(new tn(...at)),map:Jn(n[me]),uB:Me,uPisca:O};return te==="roupa"&&(gt.nmap=Jn(n.n_roupan)),l(Zi,gs,gt,{defines:{OSSO:1,...Ie}})}async function De(te,Ie){let me=await t(e(te.b)),at=0,gt=(xe,k)=>{let Ee=new xe(me.buffer,me.byteOffset+at,k);return at+=Ee.byteLength,at=at+3&-4,Ee},wt=te.nv,fn=gt(Uint16Array,wt*3),R=new Float32Array(wt*3);for(let xe=0;xe<wt;xe++)for(let k=0;k<3;k++)R[xe*3+k]=te.lo[k]+fn[xe*3+k]/65535*te.sz[k];let N=new Xn;return N.setAttribute("position",new Ft(R,3)),N.setAttribute("aN",new Ft(gt(Int8Array,wt*4),4,!0)),N.setAttribute("aC",new Ft(gt(Uint8Array,wt*4),4,!0)),N.setAttribute("uv",te.uv?new Ft(gt(Float32Array,wt*2),2):new Ft(new Float32Array(wt*2),2)),Ie&&(N.setAttribute("aK",new Ft(gt(Uint8Array,wt*4),4,!0)),N.setAttribute("aW",new Ft(gt(Uint8Array,wt*4),4,!0)),N.setAttribute("aB",new Ft(gt(Float32Array,wt*3),3))),N.setIndex(new Ft(gt(Uint32Array,te.ni),1)),N.computeBoundingSphere(),N}let Ge=new Yn;Ge.matrixAutoUpdate=!1,Ge.visible=!1,r.ext.add(Ge);let Be={},yt=te=>(Be[te]||(Be[te]=new Yn,Be[te].matrixAutoUpdate=!1),Be[te]),Kt=yt("corpo");Ge.add(Kt);for(let te of["porta","portaD","tampa","rosca","volante","alavanca","chave","pendulo"])Kt.add(yt(te));let xt=0,Ut=[],Qt=te=>te.m==="vidro"||te.m==="vidrop";for(let te of b.carro){let Ie=await De(te),me=Le(te.m),at=gt=>{let wt=new bn(Ie,me);wt.matrixAutoUpdate=!1,Qt(te)&&(wt.layers.set(1),wt.renderOrder=5.5,wt.userData.vidro=1),gt.add(wt),xt+=te.ni/3};if(te.g==="roda")for(let gt=0;gt<4;gt++)Ut[gt]||(Ut[gt]=new Yn,Ut[gt].matrixAutoUpdate=!1,Ge.add(Ut[gt])),at(Ut[gt]);else at(yt(te.g))}let Rt=new Yn;Rt.matrixAutoUpdate=!1,r.ext.add(Rt);let $t=yt("bico"),re=yt("cartao");Rt.add($t),$t.add(yt("gatilho")),Rt.add(re),re.visible=!1,Rt.add(yt("suporte")),Be.suporte.matrix.copy(Q);for(let te of b.pecas){let Ie=new bn(await De(te),Le(te.m));Ie.matrixAutoUpdate=!1,yt(te.g).add(Ie),xt+=te.ni/3}let ce=new Yn;ce.visible=!1,r.ext.add(ce);let le=new ki,vt=new mi({glslVersion:ns,vertexShader:Rl,fragmentShader:"precision highp float;out vec4 o;void main(){o=vec4(1.);}",uniforms:{uB:Me},side:vi,colorWrite:!1});for(let te of b.homem){let Ie=await De(te,!0),me=new bn(Ie,We(te.m));if(me.frustumCulled=!1,ce.add(me),xt+=te.ni/3,["pele","roupa","bone","bota"].includes(te.m)){let at=new bn(Ie,vt);at.frustumCulled=!1,le.add(at)}}let ze=30,it=2.72,Qe=10,lt=[],U=[],nt=Mn(8.15,1.88,11.33);for(let te=0;te<ze;te++){{let Ie=te/(ze-1);lt.push(Mn(8.15+.3*Ie+.1*Math.sin(Ie*3.14),1.88-Math.sin(Ie*3.14)*1.18-.42*Ie,11.33-.1*Ie-.05*Math.sin(Ie*3.14)))}U.push(lt[te].clone())}let dt=new Xn,Ke=(ze-1)*3+1,Ue=new Float32Array(Ke*Qe*3),Wt=new Int8Array(Ke*Qe*4),Se=new Uint8Array(Ke*Qe*4).fill(38);{let te=[];for(let Ie=0;Ie<Ke-1;Ie++)for(let me=0;me<Qe;me++){let at=Ie*Qe+me,gt=Ie*Qe+(me+1)%Qe;te.push(at,gt,gt+Qe,at,gt+Qe,at+Qe)}dt.setIndex(te),dt.setAttribute("position",new Ft(Ue,3)),dt.setAttribute("aN",new Ft(Wt,4,!0)),dt.setAttribute("aC",new Ft(Se,4,!0)),dt.setAttribute("uv",new Ft(new Float32Array(Ke*Qe*2),2))}let _t=new bn(dt,Le("borr"));_t.frustumCulled=!1,_t.matrixAutoUpdate=!1,_t.matrix.copy(Q),Rt.add(_t);let _=Mn(),m=Mn(),H=Mn(),fe=Mn(),ne=Mn(),Re=[["thigh_l","calf_l",.095],["calf_l","foot_l",.07],["thigh_r","calf_r",.095],["calf_r","foot_r",.07],["pelvis","spine_03",.18],["spine_03","neck_01",.15],["upperarm_l","lowerarm_l",.055],["lowerarm_l","hand_l",.045],["upperarm_r","lowerarm_r",.055],["lowerarm_r","hand_r",.045]],Fe=Re.map(()=>[Mn(),Mn(),0]),G=0;function de(){if(G=0,!(!ft.on||!ce.visible))for(let[te,Ie,me]of Re){let at=pn[wn[te]],gt=pn[wn[Ie]];if(!at||!gt)continue;let wt=Fe[G++];wt[0].set(at.x,at.z,-at.y),wt[1].set(gt.x,gt.z,-gt.y),wt[2]=me+.016}}function He(te){for(let Ie=0;Ie<G;Ie++){let[me,at,gt]=Fe[Ie];fe.copy(at).sub(me);let wt=fe.lengthSq()||1e-9,fn=ne.copy(te).sub(me).dot(fe)/wt;fn=fn<0?0:fn>1?1:fn,ne.copy(me).addScaledVector(fe,fn),_.copy(te).sub(ne);let R=_.length();R<gt&&(R<1e-5?_.set(1,0,0):_.multiplyScalar(1/R),te.copy(ne).addScaledVector(_,gt))}}let et=0,C=Mn(1e9,0,0),ie=Mn(),Ae=!1;function Ce(te,Ie,me){let at=it/(ze-1);!Ae&&G===0&&(ie.copy(Ie),Ae=!0);let gt=G>0&&(!Ae||Ie.distanceToSquared(ie)>.03),wt=C.distanceToSquared(Ie)>1e-8;if(C.copy(Ie),!wt&&et>40&&G===0)return;let fn=4,R=Math.min(te,1/30)/fn,N=0;for(let Ee=0;Ee<fn;Ee++){for(let Xe=2;Xe<ze-2;Xe++){let Te=lt[Xe],we=U[Xe];_.copy(Te).sub(we).multiplyScalar(.86),we.copy(Te),Te.add(_),Te.y-=9.8*R*R}for(let Xe=0;Xe<24;Xe++){lt[0].copy(nt),lt[1].copy(nt).add(m.set(0,-at,0)),lt[ze-1].copy(Ie),lt[ze-2].copy(Ie).addScaledVector(me,at);for(let Te=0;Te<ze-1;Te++){let we=lt[Te],je=lt[Te+1];_.copy(je).sub(we);let Et=_.length()||1e-6,Ze=(Et-at)/Et,$e=Te>1,Nt=Te<ze-3;$e&&Nt?(we.addScaledVector(_,Ze*.5),je.addScaledVector(_,-Ze*.5)):$e?we.addScaledVector(_,Ze):Nt&&je.addScaledVector(_,-Ze)}if(Xe%6===5){for(let Te=1;Te<ze-3;Te++){let we=lt[Te],je=lt[Te+3];_.copy(je).sub(we);let Et=_.length()||1e-6,Ze=at*2.2;if(Et<Ze){let $e=(Et-Ze)/Et*.5;Te>1&&we.addScaledVector(_,$e*.5),Te+3<ze-2&&je.addScaledVector(_,-$e*.5)}}for(let Te=2;Te<ze-2;Te++)_.copy(lt[Te-1]).add(lt[Te+1]).multiplyScalar(.5).sub(lt[Te]),lt[Te].addScaledVector(_,.03)}for(let Te=2;Te<ze-2;Te++){let we=lt[Te],je=we.z>10.83&&we.z<11.97&&we.x>5.78&&we.x<10.22?.165:.016;if(we.y<je&&(we.y=je,U[Te].x=we.x,U[Te].z=we.z,U[Te].y=Math.min(U[Te].y,we.y)),we.x>7.16&&we.x<8.145&&we.z>11.1&&we.z<11.7&&we.y<2.1&&(we.x>7.9?we.x=8.145:we.z=11.1),gt&&Te<ze-6&&Te>2){let Et=lt[Te].distanceTo(lt[Te-1]),Ze=lt[Te+1].distanceTo(lt[Te]);Math.max(Et,Ze)<at*1.06&&He(we)}}}}for(let Ee=2;Ee<ze-2;Ee++)N=Math.max(N,lt[Ee].distanceToSquared(U[Ee]));et=N<4e-9?et+1:0;let xe=0,k=H.set(0,1,0).clone();for(let Ee=0;Ee<ze-1;Ee++){let Xe=lt[Math.max(0,Ee-1)],Te=lt[Ee],we=lt[Ee+1],je=lt[Math.min(ze-1,Ee+2)];for(let Et=0;Et<(Ee===ze-2?4:3);Et++){let Ze=Et/3,$e=Ze*Ze,Nt=$e*Ze,Dt=Ot=>.5*(2*Te[Ot]+(we[Ot]-Xe[Ot])*Ze+(2*Xe[Ot]-5*Te[Ot]+4*we[Ot]-je[Ot])*$e+(3*Te[Ot]-Xe[Ot]-3*we[Ot]+je[Ot])*Nt),en=Ot=>.5*(we[Ot]-Xe[Ot]+2*(2*Xe[Ot]-5*Te[Ot]+4*we[Ot]-je[Ot])*Ze+3*(3*Te[Ot]-Xe[Ot]-3*we[Ot]+je[Ot])*$e);_.set(Dt("x"),Dt("y"),Dt("z")),m.set(en("x"),en("y"),en("z")).normalize(),k.addScaledVector(m,-k.dot(m)),k.lengthSq()<1e-6&&k.set(1,0,0),k.normalize(),fe.crossVectors(m,k);for(let Ot=0;Ot<Qe;Ot++){let li=Ot/Qe*6.28318,ei=Math.cos(li),un=Math.sin(li),Tn=k.x*ei+fe.x*un,ti=k.y*ei+fe.y*un,Zn=k.z*ei+fe.z*un,Un=xe*Qe+Ot,Ci=_.x+Tn*.0142,rs=_.y+ti*.0142,ur=_.z+Zn*.0142;Ue[Un*3]=Ci,Ue[Un*3+1]=-ur,Ue[Un*3+2]=rs,Wt[Un*4]=Tn*127,Wt[Un*4+1]=-Zn*127,Wt[Un*4+2]=ti*127,Wt[Un*4+3]=118}xe++}}dt.attributes.position.needsUpdate=!0,dt.attributes.aN.needsUpdate=!0}let Pe=document.createElement("canvas");Pe.width=560,Pe.height=400;let Ve=Pe.getContext("2d"),ot=new sr(Pe);ot.colorSpace=ui,ot.generateMipmaps=!0,ot.minFilter=_i,ot.anisotropy=8;let W="",_e={0:["111","101","101","101","101","101","111"],1:["010","110","010","010","010","010","111"],2:["111","001","001","111","100","100","111"],3:["111","001","001","111","001","001","111"],4:["101","101","101","111","001","001","001"],5:["111","100","100","111","001","001","111"],6:["111","100","100","111","101","101","111"],7:["111","001","001","010","010","010","010"],8:["111","101","101","111","101","101","111"],9:["111","101","101","111","001","001","111"],".":["0","0","0","0","0","0","1"]};function ge(te,Ie){let me=te+"|"+Ie;me!==W&&(W=me,Ve.fillStyle="#0c0f12",Ve.fillRect(0,0,560,400),[[te,"THIS SALE  $",16],[Ie,"GALLONS",206]].forEach(([at,gt,wt])=>{Ve.fillStyle="#808e6e",Ve.fillRect(16,wt+22,528,154),Ve.fillStyle="#e6e6dc",Ve.font="600 25px Oswald,Arial Narrow,sans-serif",Ve.fillText(gt,18,wt+17);let fn=520,R=14;for(let N=at.length-1;N>=0;N--){let xe=_e[at[N]],k=xe[0].length*R;fn-=k,xe.forEach((Ee,Xe)=>{for(let Te=0;Te<Ee.length;Te++)Ee[Te]==="1"&&(Ve.fillStyle="#0d130b",Ve.fillRect(fn+Te*R,wt+46+Xe*16,R-1.5,14.5))}),fn-=17}}),ot.needsUpdate=!0)}ge("00.00","0.000");{let te=new ws(.375,.268),Ie=te.attributes.position.count;te.setAttribute("aN",new Ft(new Int8Array(Ie*4).map((gt,wt)=>[0,0,127,110][wt%4]),4,!0)),te.setAttribute("aC",new Ft(new Uint8Array(Ie*4).fill(255),4,!0));let me=Jn(Mn(.78,.8,.74)),at=new bn(te,l(Zi,gs,{...Z("carro"),map:Jn(ot),uEm:me},{defines:{MAPA:1,EMITE:1}}));at.position.set(7.65+.0745,.15+1.395+.134,11.1042),at.rotation.y=Math.PI,at.updateMatrix(),at.matrixAutoUpdate=!1,Rt.add(at)}let be=46,ct=[],Mt=new es;Mt.setAttribute("position",new On([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),Mt.setIndex([0,1,2,0,2,3]);let nn=new xi(new Float32Array(be*4),4),he=new xi(new Float32Array(be),1);Mt.setAttribute("iA",nn),Mt.setAttribute("iB",he),Mt.instanceCount=be;for(let te=0;te<be;te++)ct.push({t:9,v:1,p:Mn(),q:Mn(),s:.1,a:0});let Bt=0,Vt=0,xn=0,Yt=new bn(Mt,l(`#define VERTICE
`+fi+"in vec4 iA;in float iB;out vec2 vQ;out vec3 vW;out float vA;void main(){vec4 v=viewMatrix*vec4(iA.xyz,1.);float r=iB*3.1+uT*.15;vec2 q=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy;v.xy+=q*iA.w;vQ=position.xy;vA=fract(iB);vW=iA.xyz;gl_Position=projectionMatrix*v;}",fi+"in vec2 vQ;in vec3 vW;in float vA;out vec4 o;uniform vec4 uClip;void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;float r=length(vQ);float n=texture(uNoise,vec3(vQ*.13+vW.xz*.2,uT*.03)).r;float a=pow(clamp(1.-r,0.,1.),1.5)*clamp(.35+n*1.3,0.,1.)*vA*.8;vec3 b=bl(vW);vec3 l=(uCI*vec4(vW,1.)).xyz;vec3 c=(airLight(b,inBld(b))+vec3(.004,.006,.008))*1.15+lanAt(l,vec3(0.))*.35+farAt(l)*.12+flashAt(vW)*.18;o=vec4(c*a,a);}",{},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}));Yt.frustumCulled=!1,Yt.layers.set(1),Yt.renderOrder=7,r.ext.add(Yt);function Dn(te,Ie,me,at,gt){let wt=ct[Bt=(Bt+1)%be];wt.t=0,wt.v=gt,wt.p.copy(te),wt.q.copy(Ie),wt.s=me,wt.a=at}function Hn(te){for(let Ie=0;Ie<be;Ie++){let me=ct[Ie];me.t+=te;let at=me.t/me.v;if(at>=1){nn.array[Ie*4+3]=0,he.array[Ie]=0;continue}me.p.addScaledVector(me.q,te),me.q.multiplyScalar(Math.exp(-te*1.6)),me.q.y+=te*.1,nn.array[Ie*4]=me.p.x,nn.array[Ie*4+1]=me.p.y,nn.array[Ie*4+2]=me.p.z,nn.array[Ie*4+3]=me.s*(1+at*4.2),he.array[Ie]=Ie%7+Math.min(.98,me.a*Math.min(1,at*8)*(1-at)*(1-at))}nn.needsUpdate=he.needsUpdate=!0}let tt=new Float32Array(I),Tt=new Float32Array(S*4),Sn=Array.from({length:S},()=>Ti()),pn=Array.from({length:S},()=>Mn()),vn=b.osso.head.map(te=>Mn(...te)),ee=b.osso.par,wn=Object.fromEntries(b.osso.nm.map((te,Ie)=>[te,Ie])),ft={t:-ex,taxa:1,on:!1,buz:0,parado:0,olha:0,pisca:0,prox:2,fala:null,ts:-99,ev:0},Zt=Ti(),It=Ti(),Bn=new qn,oi=new qn,qt=Mn(),M=Mn(),z=Mn(),pe=Mn(1,1,1),j=(te,Ie,me)=>{let at=Math.cos(me),gt=Math.sin(me);return Ti().set(at,-gt,0,te-at*te+gt*Ie,gt,at,0,Ie-gt*te-at*Ie,0,0,1,0,0,0,0,1)};function ue(te){let Ie=Math.max(0,Math.min(v.n-1.001,te*p)),me=Ie|0,at=Ie-me,gt=me*I,wt=(me+1)*I;for(let N=0;N<I;N++)tt[N]=f[gt+N]+(f[wt+N]-f[gt+N])*at;let fn=me*S*4,R=fn+S*4;for(let N=0;N<S;N++){let xe=0;for(let Xe=0;Xe<4;Xe++)xe+=T[fn+N*4+Xe]*T[R+N*4+Xe];let k=xe<0?-1:1,Ee=0;for(let Xe=0;Xe<4;Xe++){let Te=T[fn+N*4+Xe]*(1-at)+k*T[R+N*4+Xe]*at;Tt[N*4+Xe]=Te,Ee+=Te*Te}Ee=1/Math.sqrt(Ee);for(let Xe=0;Xe<4;Xe++)Tt[N*4+Xe]*=Ee}for(let N of[6,22]){let xe=N===6?6:22,k=Math.hypot(tt[xe],tt[xe+1],tt[xe+2],tt[xe+3])||1;for(let Ee=0;Ee<4;Ee++)tt[xe+Ee]/=k}}let Oe=Mn(.455,.36,1.035),rt=Mn(.86,0,-.5).normalize(),ke=.372,qe={a:0,b:0,va:0,vb:0};function pt(te,Ie){for(let k=0;k<S;k++)Sn[k].makeRotationFromQuaternion(Bn.set(Tt[k*4],Tt[k*4+1],Tt[k*4+2],Tt[k*4+3]));let me=ft.t-w,at=wn.pelvis,gt=wn.head,wt=wn.neck_01,fn=wn.spine_03;if(Ie){let k=me>25.6&&me<34.4||me>41.2&&me<43||me>54.2&&me<55.6;qt.set(Ie.x-tt[0],Ie.y-tt[1],Ie.z+1.6-tt[2]-.68);let Ee=Math.hypot(qt.x,qt.y),Xe=Sn[fn].elements,Te=-Xe[4],we=-Xe[5],je=Math.atan2(qt.y,qt.x)-Math.atan2(we,Te);je=Math.atan2(Math.sin(je),Math.cos(je));let Et=k&&Ee<4.6&&Ee>.5&&Math.abs(je)<2?1:0;if(ft.olha+=(Et-ft.olha)*(1-Math.exp(-te*(Et?1.7:2.4))),ft.olha>.002){let Ze=Sn[gt].elements,$e=Math.atan2(-Ze[5],-Ze[4])-Math.atan2(we,Te);$e=Math.atan2(Math.sin($e),Math.cos($e));let Nt=Math.max(-1.3,Math.min(1.3,je)),Dt=ft.olha*ft.olha*(3-2*ft.olha),en=(Nt-$e)*Dt;It.makeRotationZ(en),Sn[gt].premultiply(It),It.makeRotationZ(en*.45),Sn[wt].premultiply(It)}}pn[at].set(tt[0],tt[1],tt[2]);for(let k=0;k<S;k++){if(k===at)continue;let Ee=ee[k];if(Ee<0){qt.copy(vn[k]).sub(vn[at]).applyMatrix4(Sn[k]),pn[k].copy(pn[at]).add(qt);continue}qt.copy(vn[k]).sub(vn[Ee]).applyMatrix4(Sn[Ee]),pn[k].copy(pn[Ee]).add(qt)}for(let k=0;k<S;k++){let Ee=Sn[k].elements,Xe=vn[k],Te=pn[k];for(let we=0;we<3;we++){let je=Ee[we],Et=Ee[4+we],Ze=Ee[8+we];ye[k*3+we].set(je,Et,Ze,(we===0?Te.x:we===1?Te.y:Te.z)-(je*Xe.x+Et*Xe.y+Ze*Xe.z))}}let R=pn[wn.ball_l],N=pn[wn.ball_r];me>5.4&&me<63.6?s.uPes.value.set(R.x,R.y,N.x,N.y):s.uPes.value.set(-999,0,-999,0),ft.pisca+=te;let xe=0;if(ft.pisca>ft.prox){let k=(ft.pisca-ft.prox)/.17;xe=k<1?Math.sin(k*Math.PI):0,k>=1&&(ft.pisca=0,ft.prox=1.6+Math.random()*4.2)}O.value=.1+.88*xe}let Ht=[[2.2,"desliga"],[2.62,"chaveluz"],[3.72,"trinco"],[3.95,"range"],[10.5,"bate"],[12.72,"tampa"],[13.75,"rosca"],[14.17,"rosca"],[14.6,"rosca"],[15.3,"poe"],[18.32,"tira"],[18.75,"motor"],[22.2,"encaixa"],[22.7,"fluxo"],[23.2,"trava"],[34.7,"corta"],[36.75,"trava"],[37.3,"tiraenc"],[40.7,"pendura"],[41,"motoroff"],[44.5,"rosca"],[44.9,"rosca"],[45.3,"rosca"],[46.85,"tampaf"],[52.02,"passa"],[52.75,"bip"],[53.08,"tecla"],[53.48,"tecla"],[53.88,"tecla"],[54.35,"ok"],[58.72,"trinco"],[58.95,"range"],[65.95,"bate"],[66.3,"partida"],[67.45,"chaveluz"],[68,"marcha"],[.95,"marcha"]].concat(v.passos.map(te=>[te[0]-w,"passo",te[2],te[3],te[4]])).sort((te,Ie)=>te[0]-Ie[0]),kt=Array.from({length:6},()=>[1e4,1e4,1e4,1e4,9]);a.solids.push(...kt);let At=()=>kt.forEach(te=>{te[0]=te[1]=te[2]=te[3]=1e4}),jt=[[8,-10],[-8,-10]],mn=new ai(118,1,.3,14),gn=new ai(92,1,.25,46),rn=Mn(),dn=Mn(),st=null,Vn=(te,Ie,me)=>[te,me,-Ie];function Ye(te,Ie){let me=tt[26],at=te-tt[27],gt=Ie-tt[28];return[Math.cos(me)*at+Math.sin(me)*gt,-Math.sin(me)*at+Math.cos(me)*gt]}function Fn(te,Ie,me,at){if(st=at,!me){st&&st.cliente&&st.cliente(null),In(0);return}let gt=ft.t-w,wt=v.n/p;if(ft.t<0||ft.t>=wt-.06){ft.on&&(ft.on=!1,Ge.visible=ce.visible=!1,At(),kn(),st&&st.cliente&&st.cliente(null)),ft.t>=wt-.06&&(ft.t=-jg),ft.t+=te,ft.ev=0,In(te),Hn(te);return}ft.on||(ft.on=!0,Ge.visible=ce.visible=!0,ft.taxa=1,ge("00.00","0.000")),ue(ft.t);let fn=tt[15],[R,N]=Ye(Ie.x,Ie.y),xe=fn>.05||gt>L-1&&gt<L+3?R>1.9&&R<3.6+fn*1.15&&Math.abs(N)<1.35+Math.max(0,0)&&(gt<0||gt>L-.6):!1,k=xe?0:1;ft.taxa+=Math.max(-te*(fn>5?1.1:2.2),Math.min(te*.8,k-ft.taxa)),ft.taxa=Math.max(0,Math.min(1,ft.taxa)),xe&&ft.taxa<.05?(ft.parado+=te,ft.parado>2.2&&st&&st.buzina&&(st.buzina(Vn(tt[27],tt[28],.9)),ft.parado=-4.5)):xe||(ft.parado=0);let Ee=ft.t;for(ft.t+=te*ft.taxa,gt=ft.t-w,ue(ft.t);ft.ev<Ht.length&&Ht[ft.ev][0]<Ee-w-.001;)ft.ev++;for(;ft.ev<Ht.length&&Ht[ft.ev][0]<=gt;)_n(Ht[ft.ev]),ft.ev++;Kn(te,Ie)}function _n(te){if(!st||!st.fx)return;let Ie=te[1],me=Ie==="passo"?Vn(te[2],te[3],.05):["tampa","tampaf","rosca","poe","encaixa","fluxo","trava","corta","tiraenc"].includes(Ie)?Vn(8.75,-9.9,1):["tira","pendura","motor","motoroff","passa","bip","tecla","ok"].includes(Ie)?Vn(7.9,-11.1,1.4):Vn(7.4,-9.5,1.1);st.fx(Ie,me)}function kn(){s.uLz.value.set(0,0,0,0),s.uSK.value.set(0,0,0,0),s.uPes.value.set(-999,0,-999,0)}let Gn=0,An=0,Lt=0,En=0;function Kn(te,Ie){let me=ft.t-w;Kt.matrix.compose(qt.set(tt[3],tt[4],tt[5]),Bn.set(tt[6],tt[7],tt[8],tt[9]),pe).premultiply(Q);let at=tt[26];for(let Ze=0;Ze<4;Ze++){let $e=Ze<2,Nt=Ze%2?-1:1;if(Zt.makeRotationZ(at),Zt.setPosition(tt[27],tt[28],0),It.makeTranslation($e?1.46:-1.53,Nt*.8,ke-.004),Zt.multiply(It),$e){let en=tt[13],Ot=Math.abs(en)>.001?Math.atan(2.99/(2.99/Math.tan(en)-Nt*.8)):0;It.makeRotationZ(Ot),Zt.multiply(It)}let Dt=tt[14]/.3725;Nt<0?(It.makeRotationZ(Math.PI),Zt.multiply(It),It.makeRotationY(-Dt)):It.makeRotationY(Dt),Zt.multiply(It),Ut[Ze].matrix.copy(Q).multiply(Zt)}Be.porta.matrix.copy(j(.925,.9,-tt[10]*Math.PI/180)),Be.tampa.matrix.copy(j(-.712,.972,-tt[11]*Math.PI/180)),It.makeRotationAxis(rt,-tt[12]),qt.copy(Oe).applyMatrix4(It),Be.volante.matrix.copy(It).setPosition(Oe.x-qt.x,Oe.y-qt.y,Oe.z-qt.z);let gt=(Ze,$e,Nt,Dt)=>{It.makeRotationAxis(Nt,Dt),qt.copy($e).applyMatrix4(It),Ze.matrix.copy(It).setPosition($e.x-qt.x,$e.y-qt.y,$e.z-qt.z)};gt(Be.alavanca,M.copy(Oe).addScaledVector(rt,.075),rt,(tt[17]-.5)*.42),gt(Be.chave,M.copy(Oe).addScaledVector(rt,.1),Mn(0,1,0),(tt[18]-1)*.8),Be.chave.visible=!0;{let Ze=me>=13.62&&me<15.32?"m":me>=15.32&&me<43.6?"t":me>=43.6&&me<45.75?"m":"b";if(Ze==="b")Be.rosca.matrix.identity();else{let $e=me<20?me-13.62:45.75-me,Nt=me<20?Math.max(0,(me-14.95)/.37):Math.max(0,(44.42-me)/.8),Dt=Math.min(1,Nt),en=Dt*Dt*(3-2*Dt),Ot=Ti().copy(Be.tampa.matrix).multiply(Ti().makeTranslation(-.805,.905,.975)).multiply(Ti().makeRotationX(Math.PI/2+0)),li=Ti().makeTranslation(-.805,.892,.975).multiply(Ti().makeRotationX(-Math.PI/2+.35)),ei=Mn(),un=new qn,Tn=Mn();if(Ze==="t")Be.rosca.matrix.copy(Ot).multiply(Ti().makeTranslation(0,0,-.036)).multiply(li.clone().invert());else{Ti().copy(li).multiply(Ti().makeRotationZ((me<20?1:-1)*Math.max(0,Math.min(1.33,$e))*4.2)).multiply(Ti().makeTranslation(0,0,Math.min(.018,Math.max(0,$e)*.013))).decompose(ei,un,Tn);let Zn=Mn(),Un=new qn;Ot.clone().multiply(Ti().makeTranslation(0,0,-.036)).decompose(Zn,Un,Tn),ei.lerp(Zn,en),ei.y+=Math.sin(en*Math.PI)*.07,un.slerp(Un,en),Be.rosca.matrix.compose(ei,un,pe).multiply(li.clone().invert())}}}{for(let Nt=0;Nt<2;Nt++){let Dt=Math.min(te,.04)/2;qe.va+=(-70*qe.a-tt[16]*7-1.1*qe.va)*Dt,qe.vb+=(-70*qe.b+tt[15]*tt[15]*Math.tan(tt[13])/2.99*7-1.1*qe.vb)*Dt,qe.a+=qe.va*Dt,qe.b+=qe.vb*Dt}qe.a=Math.max(-.6,Math.min(.6,qe.a)),qe.b=Math.max(-.6,Math.min(.6,qe.b));let $e=M.set(.462,0,1.632);It.makeRotationX(qe.b).multiply(Ti().makeRotationY(-qe.a)),qt.copy($e).applyMatrix4(It),Be.pendulo.matrix.copy(It).setPosition($e.x-qt.x,$e.y-qt.y,$e.z-qt.z)}Ge.updateMatrixWorld(!0),s.uCI.value.copy(Kt.matrixWorld).invert(),pt(te,Ie);let wt=me<2.62||me>67.45?1:0;En+=(wt-En)*(1-Math.exp(-te*14));let fn=me>66.3&&me<67?.45:1,R=Math.min(1,Math.max(0,(tt[14]-0)/14))*(me>L+10?Math.max(0,1-(me-L-10)/8*0):1),N=En*fn*R,xe=me<1&&(tt[16]<-.35||tt[15]<.06)||me>67.7&&me<L+.15?1:0,k=tt[10]>1.5?1:Math.max(0,Lt-te*.9);Lt=k>Lt?Math.min(1,Lt+te*7):k,s.uLz.value.set(N*150,N*1,xe*Math.max(0,1),Lt*3),An=ft.t*1.45%1<.5?1:0,X.value=me>-12.5&&me<-5.8||me>L+8.5&&me<L+15?-1:me>-4.6&&me<-1.2||me>L+4.2&&me<L+8.3?1:0,Y.farol.value.setScalar(N*3.4),Y.lampada.value.setScalar(N*30),Y.lant.value.setScalar(.1+N*2.4+xe*7),Y.freio.value.setScalar(.1+N*1.2+xe*9),Y.ambar.value.setScalar(An*X.value!==0?7:0),Y.re.value.setScalar(.12),Y.painelE.value.setScalar((me<2.2||me>66.1?1:0)*.85),Y.luzteto.value.setScalar(.1+Lt*7),Y.luzplaca.value.setScalar(N*5);let Ee=99,Xe=jt[0];for(let Ze of jt){let $e=Math.hypot(tt[27]-Ze[0],tt[28]-Ze[1]);$e<Ee&&(Ee=$e,Xe=Ze)}let Te=Math.max(0,Math.min(1,(8.6-Ee)/3.2));s.uSP.value.set(Xe[0],5.08,-Xe[1]),s.uSK.value.set(1,Te,0,Math.min(1,tt[10]/35)),E.value=Math.max(0,Math.min(1,(9-Math.hypot(tt[27]-7.95,tt[28]+8.95))/5));for(let Ze=0;Ze<5;Ze++){let $e=-2.1+Ze*.93+.15,Nt=tt[27]+Math.cos(at)*$e,Dt=tt[28]+Math.sin(at)*$e,en=.8;kt[Ze][0]=Nt-en,kt[Ze][1]=Dt-en,kt[Ze][2]=Nt+en,kt[Ze][3]=Dt+en}if(me>6&&me<62.8){let Ze=tt[0],$e=tt[1];kt[5][0]=Ze-.16,kt[5][1]=$e-.16,kt[5][2]=Ze+.16,kt[5][3]=$e+.16}else kt[5][0]=kt[5][1]=kt[5][2]=kt[5][3]=1e4;let we=Math.max(0,Math.min(14.206,(me-22.7)/12*14.206)),je=(we*3.19).toFixed(2);if(ge(je.length<5?"0"+je:je,we.toFixed(3)),In(te),re.visible=me>50.55&&me<55.3,re.visible){if(me>52.3&&me<54.45)It.makeRotationZ(Math.PI),It.setPosition(7.465,-11.078,1.455);else{let Ze=wn.hand_r,$e=Sn[Ze],Nt=Mn(...b.osso.head[wn.middle_01_r]).sub(vn[Ze]).normalize(),Dt=pn[wn.index_03_r],en=pn[wn.thumb_03_r];M.copy(Dt).add(en).multiplyScalar(.5);let Ot=Nt.clone().applyMatrix4($e).normalize();z.copy(en).sub(Dt),z.addScaledVector(Ot,-z.dot(Ot)),z.lengthSq()<1e-8&&z.set(0,0,1),z.normalize(),qt.crossVectors(Ot,z),It.makeBasis(qt,Ot,z),M.addScaledVector(Ot,.03),It.setPosition(M)}re.matrix.copy(Q).multiply(It)}let Et=me<2.2||me>66.95;for(Vt+=te*(Et?me>66.95&&me<67.9?34:7+tt[15]*.8:0);Vt>1;){Vt--,qt.set(-2.9,-.7,.335).applyMatrix4(Kt.matrixWorld),M.set(-1.1-Math.random()*.6,(Math.random()-.5)*.3,.1).transformDirection(Kt.matrixWorld).multiplyScalar(.75);let Ze=z.set(1,0,0).transformDirection(Kt.matrixWorld);M.addScaledVector(Ze,tt[15]*.55),tt[15]<7&&Dn(qt,M,.05+Math.random()*.03,me>66.95&&me<67.9?.55:.26,1.7+Math.random()*1.1)}if(me>6.5&&me<62&&(xn-=te,xn<0&&(xn=3.7+Math.random()*.6,ft.sop=.7),ft.sop>0&&(ft.sop-=te,Math.random()<te*16))){let Ze=Sn[wn.head];qt.set(0,-1,-.12).applyMatrix4(Ze);let $e=M.copy(pn[wn.head]).addScaledVector(qt,.15);$e.z+=.035,Dn(z.set($e.x,$e.z,-$e.y),_.set(qt.x*.42,qt.z*.42+.02,-qt.y*.42),.022,.17,1.15)}Hn(te),st&&st.cliente&&st.cliente({p:Vn(tt[27]+Math.cos(at)*1.4,tt[28]+Math.sin(at)*1.4,.7),pt:Vn(tt[27]-Math.cos(at)*1,tt[28]-Math.sin(at)*1,.2),v:tt[15]*ft.taxa,a:tt[16],lig:Et,part:me>66.3&&me<67,bomba:me>18.75&&me<41,fluxo:me>22.7&&me<34.7})}let Rn=f.slice(19,26),zn=0;function In(te){let Ie=ft.on?tt.subarray(19,26):Rn;qt.set(Ie[0],Ie[1],Ie[2]),Bn.set(Ie[3],Ie[4],Ie[5],Ie[6]).normalize(),It.compose(qt,Bn,pe),$t.matrix.copy(Q).multiply(It);let me=ft.t-w,at=ft.on&&(me>22.45&&me<34.7||me>36.6&&me<36.8)?1:0;Be.gatilho.matrix.makeRotationY(-0).setPosition(0,0,at*.017),H.set(-.15,0,-.006).applyMatrix4(It),fe.set(-1,0,-.75).applyQuaternion(Bn).normalize();let gt=Mn(H.x,H.z,-H.y),wt=Mn(fe.x,fe.z,-fe.y);if(ft.on)zn=0;else{if(zn>2.5)return;zn+=te}de(),Ce(Math.max(te,1e-4),gt,wt),Rt.updateMatrixWorld(!0)}for(let te=0;te<260;te++)zn=0,In(1/60);let Qn={s:null};function yi(te,Ie,me){let at=u,gt=(wt,fn)=>{at.viewport.set(wt,fn,1024,1024),at.scissor.set(wt,fn,1024,1024),at.scissorTest=!0,o.setRenderTarget(at)};if(s.uLz.value.x>.5){qt.set(2.3,0,.86).applyMatrix4(Kt.matrixWorld),gn.position.copy(qt),M.set(9,0,.55).applyMatrix4(Kt.matrixWorld),gn.lookAt(M),gn.updateMatrixWorld(),s.uFM.value.multiplyMatrices(gn.projectionMatrix,gn.matrixWorldInverse),gt(1024,0),o.clear(),te.overrideMaterial=Ie;let wt=Ge.visible,fn=ce.visible,R=Rt.visible;Ge.visible=ce.visible=!1,Yt.visible=!1,me(!0),o.render(te,gn),me(!1),te.overrideMaterial=null,Ge.visible=wt,ce.visible=fn,Yt.visible=!0,ce.visible&&o.render(le,gn),Qn.s&&o.render(Qn.s,gn)}if(s.uSK.value.y>.01){mn.position.copy(s.uSP.value),mn.up.set(1,0,0),mn.lookAt(mn.position.x,0,mn.position.z),mn.updateMatrixWorld(),s.uSM.value.multiplyMatrices(mn.projectionMatrix,mn.matrixWorldInverse),gt(0,1024),o.clear();let wt=[];Ge.traverse(N=>{N.userData.vidro&&N.visible&&(N.visible=!1,wt.push(N))}),ii.overrideMaterial=Ie;let fn=Ge.parent,R=Rt.parent;ii.children=[Ge,Rt],o.render(ii,mn),ii.children=[],ii.overrideMaterial=null,wt.forEach(N=>N.visible=!0),ce.visible&&o.render(le,mn),Qn.s&&o.render(Qn.s,mn)}at.viewport.set(0,0,1024,1024),at.scissor.set(0,0,1024,1024)}let ii=new ki;ii.matrixWorldAutoUpdate=!1;function Ls(te){let Ie=new ds(.05,900,F);Ie.position.set(7.6,1.25,8.6),Ie.children.forEach(me=>me.layers.enable(1)),Ie.updateMatrixWorld(),s.uCam.value.copy(Ie.position),s.uCamB.value.copy(Ie.position),F.texture.generateMipmaps=!0,o.setRenderTarget(null),Ie.update(o,te),B.value=F.texture}return{extra:Qn,hp:lt,passo:Fn,sombras:yi,sonda:Ls,homem:ce,hSom:le,raiz:Ge,bomba:Rt,st:ft,tri:xt,desenha:Kn,le:ue,c:tt,TS:w,TP:L,AN:v,vai:te=>{ft.t=te,ft.on=!0,Ge.visible=ce.visible=!0,ue(te);let Ie=ft.taxa;Kn(1/60,null),Lt=tt[10]>1.5?1:0,En=te-w<2.62||te-w>67.45?1:0;for(let me=90;me>=0;me--)ue(Math.max(0,te-me/30)),In(1/30);ue(te),Kn(1/60,null)}}}var cn=(i,e,t)=>new ae(i,e,t),Ri=i=>({value:i}),hd=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),is=(i,e)=>1-Math.exp(-e*i),Zs=i=>Math.atan2(Math.sin(i),Math.cos(i));async function dd({H:i,blob:e,gun:t,TX:n,G:s,scene:r,mk:a,NILC:o,alto:l}){let c=i.heroi,h=c.osso.par,g=h.length,u=c.osso.head.map(W=>cn(...W)),x=Object.fromEntries(c.osso.nm.map((W,_e)=>[W,_e])),y=Array.from({length:g*3},()=>new tn),b=Ri(y),v=Ri(0),p=Ri(new tn),S=Ri(new tn(0,0,-1,0)),I=Ri(cn(0,0,0)),w=Ri(o),L=(W,_e)=>Ri(new Jt(W,_e)),T={camisa:[{MAPA:1,NTIL:".42"},"h_camisa",[.9,0,0,0],"h_pique",[52,24]],jeans:[{MAPA:1,NMAPA:1},"h_jeans",[.9,0,0,0],"h_jeansn"],tenis:[{MAPA:1},"h_tenis",[.62,0,.12,0]],mao:[{MAPA:1,PELE:1,PELEH:1,NTIL:".55"},"h_pele",[.52,0,0,0],"h_poros",[17,17]],cab:[{MAPA:1,PELE:1,PELEH:1,NTIL:".55"},"h_pele",[.48,0,0,0],"h_poros",[17,17]],acess:[{MAPA:1,RECORTE:".5"},"h_acess",[.72,0,.1,0]],cor:[{},null,[.42,0,.35,0]],lanterna:[{NTIL:".9"},null,[.38,.25,.5,0],"h_pique",[2.6,2.6]],refletor:[{EMITE:1},null,[.12,1,.6,0]],olho:[{MAPA:1,OLHO:1,RECORTE:".5"},"h_olho",[.07,0,1,0]],cil:[{MAPA:1,RECORTE:".35"},"n_cil",[.8,0,0,0]],cabelo:[{CABELO:1},"h_fios",[.5,0,0,0]],sobr:[{CABELO:1},"h_fios",[.6,0,0,0]]};function f(W){let[_e,ge,be,ct,Mt]=T[W],nn={uMt:Ri(new tn(...be)),uEm:W==="refletor"?I:Ri(cn(0,0,0)),uPk:Ri(0),eP:w,uSeta:Ri(0),det:Ri(n.det),detn:Ri(n.detn),uB:b,uPisca:v,uFlash:p,uRic:S};return ge&&(nn.map=Ri(n[ge])),ct&&(nn.nmap=Ri(n[ct])),Mt&&(nn.uTil=L(...Mt)),a(Zi,gs,nn,{defines:{OSSO:1,HEROI:1,..._e}})}async function E(W){let _e=await t(e(W.b)),ge=0,be=(Vt,xn)=>{let Yt=new Vt(_e.buffer,_e.byteOffset+ge,xn);return ge+=Yt.byteLength,ge=ge+3&-4,Yt},ct=W.nv,Mt=be(Uint16Array,ct*3),nn=new Float32Array(ct*3);for(let Vt=0;Vt<ct;Vt++)for(let xn=0;xn<3;xn++)nn[Vt*3+xn]=W.lo[xn]+Mt[Vt*3+xn]/65535*W.sz[xn];let he=new Xn,Bt=(Vt,xn,Yt,Dn)=>he.setAttribute(Vt,new Ft(xn,Yt,Dn));return Bt("position",nn,3),Bt("aN",be(Int8Array,ct*4),4,!0),Bt("aC",be(Uint8Array,ct*4),4,!0),Bt("uv",be(Float32Array,ct*2),2),Bt("aK",be(Uint8Array,ct*4),4,!0),Bt("aW",be(Uint8Array,ct*4),4,!0),Bt("aB",be(Float32Array,ct*3),3),he.setIndex(new Ft(be(Uint32Array,W.ni),1)),he}let q=new Yn,O=new Yn,B=new Yn;q.add(O,B),q.visible=!1,r.add(q);let X=new ki;X.visible=!1;let F=new mi({glslVersion:ns,vertexShader:Rl,fragmentShader:"precision highp float;out vec4 o;void main(){o=vec4(1.);}",uniforms:{uB:b},side:vi,colorWrite:!1}),Q=0,D=[];for(let W of c.malhas){let _e=await E(W),ge=new bn(_e,f(W.m));if((W.m==="lanterna"||W.m==="refletor")&&D.push(ge),ge.frustumCulled=!1,(["cab","olho","cil","cabelo","sobr"].includes(W.m)?B:O).add(ge),Q+=W.ni/3,["camisa","jeans","tenis","mao","cab","lanterna","cabelo"].includes(W.m)){let be=new bn(_e,F);be.frustumCulled=!1,X.add(be),W.m==="lanterna"&&D.push(be)}}let V=new ki,Y={};for(let W in c.cic){let _e=c.cic[W];Y[W]={n:_e.n,p:_e.p,q:new Int16Array((await t(e("n:jq_"+W))).buffer)}}let oe=new Float32Array(g*4),Z=new Float32Array(g*4),se=cn();function Le(W,_e,ge){if(ge<5e-4)return;_e=(_e%W.n+W.n)%W.n;let be=_e|0,ct=(be+1)%W.n,Mt=_e-be,nn=be*g*4,he=ct*g*4,Bt=W.q;for(let Yt=0;Yt<g*4;Yt+=4){let Dn=Bt[nn+Yt],Hn=Bt[nn+Yt+1],tt=Bt[nn+Yt+2],Tt=Bt[nn+Yt+3],Sn=Bt[he+Yt],pn=Bt[he+Yt+1],vn=Bt[he+Yt+2],ee=Bt[he+Yt+3],wn=Dn*Sn+Hn*pn+tt*vn+Tt*ee<0?-1:1,ft=Dn*(1-Mt)+Sn*Mt*wn,Zt=Hn*(1-Mt)+pn*Mt*wn,It=tt*(1-Mt)+vn*Mt*wn,Bn=Tt*(1-Mt)+ee*Mt*wn,oi=ge/Math.hypot(ft,Zt,It,Bn)*(Z[Yt]*ft+Z[Yt+1]*Zt+Z[Yt+2]*It+Z[Yt+3]*Bn<0?-1:1);Z[Yt]+=ft*oi,Z[Yt+1]+=Zt*oi,Z[Yt+2]+=It*oi,Z[Yt+3]+=Bn*oi}let Vt=W.p[be],xn=W.p[ct];se.x+=ge*(Vt[0]*(1-Mt)+xn[0]*Mt),se.y+=ge*(Vt[1]*(1-Mt)+xn[1]*Mt),se.z+=ge*(Vt[2]*(1-Mt)+xn[2]*Mt)}let ye=Array.from({length:g},()=>new qn),Me=Array.from({length:g},()=>cn()),J=new qn,We=new qn,De=new qn,Ge=cn(),Be=cn(),yt=cn(),Kt=cn(),xt=new ut,Ut=new ut,Qt=cn(0,0,1),Rt=cn(1,0,0),$t=Array.from({length:g},()=>[]);h.forEach((W,_e)=>W>=0&&$t[W].push(_e));let re=W=>{let _e=[],ge=be=>{_e.push(be),$t[be].forEach(ge)};return ge(x[W]),_e},ce=[...re("thigh_l"),...re("thigh_r"),x.pelvis,x.Root],le=re("hand_r").slice(1),vt={},ze={c:cn(...c.lant.c),d:cn(...c.lant.d),p:cn(...c.lant.p)},it=cn(0,-.128,1.637),Qe={a:u[x.upperarm_r].distanceTo(u[x.lowerarm_r]),b:u[x.lowerarm_r].distanceTo(u[x.hand_r])},lt=(W,_e,ge)=>{let be=Ge.copy(W).normalize(),ct=Be.copy(_e).addScaledVector(be,-_e.dot(be)).normalize(),Mt=yt.crossVectors(be,ct);return ge.makeBasis(be,ct,Mt)},U=new ut,nt=new ut,dt=u[x.lowerarm_r].clone().sub(u[x.upperarm_r]),Ke=u[x.hand_r].clone().sub(u[x.lowerarm_r]),Ue=cn().crossVectors(u[x.hand_r].clone().sub(u[x.upperarm_r]),dt).normalize(),Wt=new ut,Se=new ut;Wt.copy(lt(dt,Ue,U)).transpose(),Se.copy(lt(Ke,Ue,U)).transpose(),nt.copy(lt(ze.d,Ke,U)).transpose();let _t=ze.d.angleTo(Ke),_={on:!1,fase:0,ocio:0,anda:0,corre:0,by:null,gira:0,hy:0,lant:0,ext:1,pisca:0,prox:2,rx:0,ry:0,re:1,ol:cn(),pn:[.707,.707],pm:[.19,-.3,.32]},m=(W,_e,ge)=>{J.setFromAxisAngle(_e,ge),ye[W].premultiply(J)},H={l:{w:0,p:cn(),f:cn(0,1,0),n:cn(1,0,0),pole:cn(0,0,-1),curl:0,polegar:0},r:{w:0,p:cn(),f:cn(0,1,0),n:cn(-1,0,0),pole:cn(0,0,-1),curl:0,polegar:0},dobra:0},fe={};for(let W of["l","r"]){let _e=x["upperarm_"+W],ge=x["lowerarm_"+W],be=x["hand_"+W],ct=u[ge].clone().sub(u[_e]),Mt=u[be].clone().sub(u[ge]),nn=cn().crossVectors(u[be].clone().sub(u[_e]),ct).normalize(),he=new ut().copy(lt(ct,nn,U)).transpose(),Bt=new ut().copy(lt(Mt,nn,U)).transpose(),Vt=u[x["middle_01_"+W]].clone().sub(u[be]).normalize(),xn=cn();for(let Hn of["index","middle","ring"]){let tt=u[x[Hn+"_01_"+W]],Tt=u[x[Hn+"_03_"+W]],Sn=Tt.clone().sub(tt);xn.add(Sn.addScaledVector(Vt,-Sn.dot(Vt)))}xn.addScaledVector(Vt,-xn.dot(Vt)).normalize();let Yt=new ut().copy(lt(Vt,xn,U)).transpose(),Dn=cn().crossVectors(Vt,xn).normalize();fe[W]={ua:_e,la:ge,ha:be,a:ct.length(),b:Mt.length(),ia:he,ib:Bt,hb:Yt,F0:Vt,pn:xn,lat:Dn,mao:re("hand_"+W).slice(1),dedos:["index","middle","ring","pinky"].map(Hn=>[1,2,3].map(tt=>x[Hn+"_0"+tt+"_"+W])),pol:[2,3].map(Hn=>x["thumb_0"+Hn+"_"+W])}}_.mw={l:0,r:0},_.dob=0,_.dEye=cn();let ne=cn(),Re=cn(),Fe=cn(),G=cn(),de=new qn,He=new qn,et=new ut;function C(W,_e,ge){ye[W].premultiply(_e);for(let be of Ae(W))ye[be].premultiply(_e),Me[be].sub(ge).applyQuaternion(_e).add(ge)}let ie={},Ae=W=>ie[W]||(ie[W]=(()=>{let _e=[],ge=be=>{$t[be].forEach(ct=>{_e.push(ct),ge(ct)})};return ge(W),_e})());function Ce(W,_e){let ge=fe[W],be=H[W];if(_e<.002)return;let ct=Me[ge.ua];et.copy(lt(be.f,be.n,U)).multiply(ge.hb),de.setFromRotationMatrix(et);let Mt=ye[ge.ha].clone().slerp(de,_e),nn=Me[ge.ha].clone().lerp(be.p,_e),he=nn.clone().sub(ct),Bt=Math.min(he.length(),(ge.a+ge.b)*.997);he.normalize(),nn.copy(ct).addScaledVector(he,Bt);let Vt=(ge.a*ge.a-ge.b*ge.b+Bt*Bt)/(2*Bt),xn=Math.sqrt(Math.max(0,ge.a*ge.a-Vt*Vt)),Yt=be.pole.clone().addScaledVector(he,-be.pole.dot(he));Yt.lengthSq()<1e-6&&Yt.set(0,0,-1).addScaledVector(he,-he.z),Yt.normalize();let Dn=Me[ge.la].clone().sub(ct);Dn.addScaledVector(he,-Dn.dot(he)),Dn.lengthSq()>1e-8&&(Dn.normalize(),Yt.lerp(Dn,1-_e).normalize());let Hn=ct.clone().addScaledVector(he,Vt).addScaledVector(Yt,xn),tt=cn().crossVectors(he,Yt).normalize();et.copy(lt(Hn.clone().sub(ct),tt,U)).multiply(ge.ia);let Tt=new qn().setFromRotationMatrix(et);et.copy(lt(nn.clone().sub(Hn),tt,U)).multiply(ge.ib);let Sn=new qn().setFromRotationMatrix(et),pn=nn.clone().sub(Hn).normalize();He.copy(Mt).multiply(De.copy(Sn).invert()),He.w<0&&(He.x*=-1,He.y*=-1,He.z*=-1,He.w*=-1);let vn=2*Math.atan2(He.x*pn.x+He.y*pn.y+He.z*pn.z,He.w);De.setFromAxisAngle(pn,Zs(vn)*.5);let ee=De.clone().multiply(Sn),wn=ye[ge.ha].clone().invert();for(let It of ge.mao)ye[It].premultiply(wn).premultiply(Mt);ye[ge.ua].slerp(Tt,_e),ye[ge.la].slerp(ee,_e),ye[ge.ha].copy(Mt),Me[ge.la].copy(u[ge.la]).sub(u[ge.ua]).applyQuaternion(ye[ge.ua]).add(ct),Me[ge.ha].copy(u[ge.ha]).sub(u[ge.la]).applyQuaternion(ye[ge.la]).add(Me[ge.la]);for(let It of ge.mao){let Bn=h[It];Me[It].copy(u[It]).sub(u[Bn]).applyQuaternion(ye[Bn]).add(Me[Bn])}let ft=be.curl*_e;if(Math.abs(ft)>.001){let It=ge.lat.clone().applyQuaternion(ye[ge.ha]).normalize(),Bn=[.55,.85,.65];for(let oi of ge.dedos)for(let qt=0;qt<3;qt++)de.setFromAxisAngle(It,ft*Bn[qt]),C(oi[qt],de,Me[oi[qt]].clone())}let Zt=be.polegar*_e;if(Math.abs(Zt)>.001){let It=ge.F0.clone().applyQuaternion(ye[ge.ha]).normalize();for(let Bn of ge.pol)de.setFromAxisAngle(It,Zt*(W==="l"?-1:1)),C(Bn,de,Me[Bn].clone())}}function Pe(W,_e){let ge=fe[W];return _e=_e||new ut,ne.copy(ge.F0).applyQuaternion(ye[ge.ha]),Re.copy(ge.pn).applyQuaternion(ye[ge.ha]),Fe.crossVectors(ne,Re),_e.makeBasis(ne,Re,Fe),_e.setPosition(Me[ge.ha]),_e}function Ve(W,_e,ge,be,ct,Mt,nn){_.by===null&&(_.by=_e.yaw);let he=Math.hypot(_e.vx,_e.vy),Bt=Math.cos(_e.yaw),Vt=Math.sin(_e.yaw),xn=-Vt*_e.vx+Bt*_e.vy,Yt=Bt*_e.vx+Vt*_e.vy,Dn=hd(.12,.9,he),Hn=hd(2.2,3.4,he);_.anda+=(Dn-_.anda)*is(9,W),_.corre+=(Hn-_.corre)*is(6,W);let tt=Zs(_e.yaw-_.by);if(he>.25)_.by+=tt*is(11,W),_.gira=0;else if(Math.abs(tt)>.72&&(_.gira=1),_.gira){let Ye=Math.sign(tt)*Math.min(Math.abs(tt)*5+.6,4.2)*W;_.by+=Math.abs(Ye)>Math.abs(tt)?tt:Ye,_.fase+=Math.abs(Ye)/.95*.5,Math.abs(Zs(_e.yaw-_.by))<.06&&(_.gira=0)}{let Ye=Zs(_e.yaw-_.by);Math.abs(Ye)>1.15&&(_.by=_e.yaw-Math.sign(Ye)*1.15)}let Tt=xn<-.12?-1:xn>.02?1:_.re;_.re=Tt;let Sn=he>.2?Math.atan2(-Yt*Tt,Math.max(1e-4,xn*Tt)):0;Sn=Math.max(-1.2,Math.min(1.2,Sn)),_.hy+=(Sn-_.hy)*is(8,W);let pn=_e.bob/6.283185,vn=Tt<0?-pn:pn;_.ocio+=W/6.7;let ee=_.gira?.45:0;_.wg=(_.wg||0)+(ee-(_.wg||0))*is(8,W);let wn=Math.max(_.anda,_.wg),ft=wn*(1-_.corre),Zt=wn*_.corre;Z.fill(0),se.set(0,0,0);let It=_.anda>_.wg?vn:_.fase,Bn=Math.max(0,Math.min(1,_e.cr||0)),oi=Bn*Bn*(3-2*Bn),qt=1-oi;Le(Y.parado,_.ocio*Y.parado.n,(1-wn)*qt),Le(Y.anda,It*Y.anda.n,ft*qt),Le(Y.corre,It*Y.corre.n,Zt*qt),Le(Y.agacha,_.ocio*Y.agacha.n,(1-wn)*oi),Le(Y.agachado,It*Y.agachado.n,wn*oi);for(let Ye=0;Ye<g;Ye++)ye[Ye].set(Z[Ye*4],Z[Ye*4+1],Z[Ye*4+2],Z[Ye*4+3]).normalize();let M=Zs(_e.yaw-_.by),z=_e.pit;for(let Ye of ce)m(Ye,Qt,_.hy);let pe=(Ye,Fn,_n)=>{for(let kn of vt[Ye]||(vt[Ye]=re(Ye)))m(kn,Qt,Fn),_n&&m(kn,Rt,_n)};pe("spine_01",_.hy*.55+M*.15,0),pe("spine_02",-_.hy*.3+M*.22,-z*.05),pe("spine_03",-_.hy*.25+M*.28,-z*.1);{let Ye=M,Fn=.55;We.setFromAxisAngle(Qt,Ye),De.setFromAxisAngle(Rt,-z*Fn),ye[x.neck_01].copy(We).multiply(De),De.setFromAxisAngle(Rt,-z*.97),J.setFromAxisAngle(cn(0,1,0),Math.sin(_e.bob)*.012*_.anda),ye[x.head].copy(We).multiply(De).multiply(J)}if(ot(),Ge.copy(it).sub(u[x.head]).applyQuaternion(ye[x.head]).add(Me[x.head]),_.dob+=(H.dobra-_.dob)*is(H.dobra>_.dob?5.5:4.5,W),_.dob>.002){let Ye=Ge.clone(),Fn=_.dob<1?_.dob*_.dob*(3-2*_.dob):_.dob;pe("spine_01",0,.44*Fn),pe("spine_02",0,.3*Fn),pe("spine_03",0,.16*Fn);{let En=M;We.setFromAxisAngle(Qt,En),De.setFromAxisAngle(Rt,-z*.55),ye[x.neck_01].copy(We).multiply(De),De.setFromAxisAngle(Rt,-z*.97),ye[x.head].copy(We).multiply(De)}ot();let _n=cn().copy(it).sub(u[x.head]).applyQuaternion(ye[x.head]).add(Me[x.head]),kn=-Math.cos(_.by),Gn=-Math.sin(_.by),An=_n.x-Ye.x,Lt=_n.y-Ye.y;_.dEye.set(kn*An-Gn*Lt,Gn*An+kn*Lt,_n.z-Ye.z)}else _.dEye.set(0,0,0);let j=-Math.cos(_.by),ue=-Math.sin(_.by),Oe=j*Ge.x-ue*Ge.y,rt=ue*Ge.x+j*Ge.y,ke=_.ol.lengthSq()?is(10,W):1;_.ol.x+=(Oe-_.ol.x)*ke,_.ol.y+=(rt-_.ol.y)*ke;let qe=.035+.05*Math.max(0,-z),pt=_e.x-_.ol.x+Vt*qe,Ht=_e.y-_.ol.y-Bt*qe,kt=_e.z+.016;We.setFromAxisAngle(Qt,_.by+Math.PI);for(let Ye=0;Ye<g;Ye++)ye[Ye].premultiply(We),Me[Ye].applyQuaternion(We),Me[Ye].x+=pt,Me[Ye].y+=Ht,Me[Ye].z+=kt;if(_.lant+=((ct>.05?1:0)-_.lant)*is(ct>.05?9:7,W),_.lant>.003){let Ye=Kt.set(be.x,-be.z,be.y).normalize().clone(),Fn=De.setFromEuler(new hs(z*.86,0,_e.yaw,"ZXY")).clone(),_n=cn(1,0,0).applyQuaternion(Fn),kn=cn(0,1,0).applyQuaternion(Fn),Gn=cn(0,0,1).applyQuaternion(Fn),An=.75;for(let un=.24;un<.75;un+=.05)if(l(_e.x-Vt*un+Bt*.16,_e.y+Bt*un+Vt*.16)){An=un;break}_.ext+=(Math.max(.1,Math.min(1,(An-.2)/.42))-_.ext)*is(12,W);let Lt=Math.sin(_e.bob),En=_.anda*(1+_.corre*1.4),Kn=Math.max(-.62,Math.min(.5,z*.86)),Rn=Math.max(0,Math.min(1,-Kn/.62)),zn=cn(0,1,0).applyAxisAngle(cn(0,0,1),_e.yaw),In=cn(0,0,1),Qn=Me[x.upperarm_r].clone().addScaledVector(_n,.035+Lt*.008*En).addScaledVector(zn,.46-.12*Rn-(1-_.ext)*.12).addScaledVector(In,(Kn>0?.02+.2*Kn:.02-.27*Rn)-(1-_.ext)*.03+Math.abs(Math.cos(_e.bob))*.01*En),yi=Me[x.upperarm_r],ii=_.lant*_.lant*(3-2*_.lant),Ls=Me[x.hand_r].clone(),te=Qn.clone().sub(yi),Ie=Math.min(te.length(),(Qe.a+Qe.b)*.996);te.normalize(),Qn.copy(yi).addScaledVector(te,Ie);let me=(Qe.a*Qe.a-Qe.b*Qe.b+Ie*Ie)/(2*Ie),at=Math.sqrt(Math.max(0,Qe.a*Qe.a-me*me)),gt=yi.clone().addScaledVector(te,me),wt=cn(0,0,-1);wt.addScaledVector(te,-wt.dot(te)),wt.lengthSq()<1e-6&&wt.copy(_n),wt.normalize();let fn=cn().crossVectors(te,wt),R=1e9,N=_.th===void 0?0:_.th,xe=cn(),k=cn();for(let un=0;un<48;un++){let Tn=un/48*6.2832;xe.copy(gt).addScaledVector(wt,Math.cos(Tn)*at).addScaledVector(fn,Math.sin(Tn)*at),k.copy(Qn).sub(xe).normalize();let ti=Math.acos(Math.max(-1,Math.min(1,k.dot(Ye)))),Zn=xe.clone().sub(yi),Un=Math.abs(ti-(_t-.44))*3+Math.max(0,Zn.dot(Gn)-.02)*3+Math.max(0,-Zn.dot(_n)+.01)*4+Math.max(0,Zn.dot(_n)-.1)*3+Math.abs(Zs(Tn-N))*(_.th===void 0?0:.35);if(Un<R){R=Un;var At=Tn}}_.th=_.th===void 0?At:_.th+Zs(At-_.th)*is(14,W);let Ee=gt.clone().addScaledVector(wt,Math.cos(_.th)*at).addScaledVector(fn,Math.sin(_.th)*at),Xe=Qn.clone().sub(Ee).normalize();xt.copy(lt(Ye,Xe,U)).multiply(nt),J.setFromRotationMatrix(xt);let Te=J.clone(),we=Ls.lerp(Qn,ii),je=ye[x.hand_r].clone().slerp(Te,ii),Et=ye[x.hand_r].clone().invert();for(let un of le)ye[un].premultiply(Et).premultiply(je);{let un=we.clone().sub(yi),Tn=Math.min(un.length(),(Qe.a+Qe.b)*.996);un.normalize(),we.copy(yi).addScaledVector(un,Tn),te.copy(un);var jt=(Qe.a*Qe.a-Qe.b*Qe.b+Tn*Tn)/(2*Tn),mn=Math.sqrt(Math.max(0,Qe.a*Qe.a-jt*jt))}let Ze=Ee.clone().sub(gt),$e=Me[x.lowerarm_r].clone().sub(yi);$e.addScaledVector(te,-$e.dot(te)).normalize(),Ze.addScaledVector(te,-Ze.dot(te)).normalize(),Ze.lerp($e,1-ii).normalize();let Nt=yi.clone().addScaledVector(te,jt).addScaledVector(Ze,mn),Dt=cn().crossVectors(te,Ze).normalize();xt.copy(lt(Nt.clone().sub(yi),Dt,U)).multiply(Wt),J.setFromRotationMatrix(xt);let en=ii<1?ye[x.upperarm_r].clone().slerp(J,ii):J.clone();xt.copy(lt(we.clone().sub(Nt),Dt,U)).multiply(Se),J.setFromRotationMatrix(xt);let Ot=we.clone().sub(Nt).normalize();We.copy(je).multiply(De.copy(J).invert()),We.w<0&&(We.x*=-1,We.y*=-1,We.z*=-1,We.w*=-1);let li=2*Math.atan2(We.x*Ot.x+We.y*Ot.y+We.z*Ot.z,We.w);De.setFromAxisAngle(Ot,Zs(li)*.5);let ei=De.clone().multiply(J);ye[x.upperarm_r].copy(en),ye[x.lowerarm_r].slerp(ei,ii),ye[x.hand_r].copy(je),Me[x.lowerarm_r].copy(Nt),Me[x.hand_r].copy(we);for(let un of le){let Tn=h[un];Me[un].copy(u[un]).sub(u[Tn]).applyQuaternion(ye[Tn]).add(Me[Tn])}}for(let Ye of["l","r"]){_.mw[Ye]+=(H[Ye].w-_.mw[Ye])*is(H[Ye].w>_.mw[Ye]?10:7,W);let Fn=_.mw[Ye]*_.mw[Ye]*(3-2*_.mw[Ye]);Ce(Ye,Fn)}for(let Ye=0;Ye<g;Ye++){xt.makeRotationFromQuaternion(ye[Ye]);let Fn=xt.elements,_n=u[Ye],kn=Me[Ye];for(let Gn=0;Gn<3;Gn++){let An=Fn[Gn],Lt=Fn[4+Gn],En=Fn[8+Gn];y[Ye*3+Gn].set(An,Lt,En,(Gn===0?kn.x:Gn===1?kn.y:kn.z)-(An*_n.x+Lt*_n.y+En*_n.z))}}let gn=Me[x.ball_l],rn=Me[x.ball_r];q.visible?s.uPej.value.set(gn.x,gn.y,rn.x,rn.y):s.uPej.value.set(-999,0,-999,0);let dn=6;for(let Ye=.3;Ye<6;Ye+=.18)if(l(_e.x-Vt*Ye*Math.cos(z),_e.y+Bt*Ye*Math.cos(z))){dn=Ye;break}let st=ct*(nn?1.5:1)*Math.min(.55,.3/(dn*dn*.55+.22))+(Mt?nn?.12:.014:.002);S.value.set(be.x,be.y,be.z,st),I.value.set(1,.94,.8).multiplyScalar(.02+ct*26),_.pisca+=W;let Vn=0;if(_.pisca>_.prox){let Ye=(_.pisca-_.prox)/.16;Vn=Ye<1?Math.sin(Ye*Math.PI):0,Ye>=1&&(_.pisca=0,_.prox=1.4+Math.random()*4.6)}v.value=0+.96*Vn}function ot(){let W=x.pelvis;Me[W].copy(se);for(let _e=0;_e<g;_e++){if(_e===W)continue;let ge=h[_e];ge<0?Me[_e].copy(u[_e]).sub(u[W]).applyQuaternion(ye[_e]).add(Me[W]):Me[_e].copy(u[_e]).sub(u[ge]).applyQuaternion(ye[ge]).add(Me[ge])}}return{raiz:q,corpo:O,cabeca:B,som:X,so:V,passo:Ve,E:_,tri:Q,Pg:Me,B:x,FL:p,RIC:S,EML:I,alvo:H,maoM:Pe,LADO:fe,Rq:ye,lanterna:W=>{for(let _e of D)_e.visible=W}}}async function fd({H:i,blob:e,gun:t,TX:n,zones:s,mk:r}){let a=i.mata,o=[];for(let p=0;p<a.mesh.length;p++){let S=a.mesh[p],I=await t(e("f:"+p)),w=0,L=(T,f)=>{let E=new T(I.buffer,I.byteOffset+w,f);return w+=E.byteLength,E};o.push({...S,position:new Ft(L(Float32Array,S.nv*3),3),uv:new Ft(L(Float32Array,S.nv*2),2),aN:new Ft(L(Int8Array,S.nv*4),4,!0),aC:new Ft(L(Uint8Array,S.nv*4),4,!0),ix:new Ft(L(Uint32Array,S.ni),1)})}let l=new Float32Array((await t(e("f:i"))).buffer),c=r(tu,nu,{map:{value:n.mata}},{defines:{FOLHA:1}}),h=r(tu,nu,{map:{value:n.solo}}),g=13,u=new Map;for(let p=0;p<a.n;p++){let S=p*10,I=Math.floor(l[S+2]/g)+","+Math.floor(l[S+3]/g),w=u.get(I);w||u.set(I,w=[]),w.push(S)}let x=(p,S)=>{let I=o[p],w=new es;w.setAttribute("position",I.position),w.setAttribute("uv",I.uv),w.setAttribute("aN",I.aN),w.setAttribute("aC",I.aC),w.setIndex(I.ix);let L=new Float32Array(S.length*4),T=new Float32Array(S.length*4);return S.forEach((f,E)=>{L.set([l[f+2],l[f+4],-l[f+3],l[f+5]],E*4),T.set([l[f+6],l[f+7],l[f+8],l[f+9]],E*4)}),w.setAttribute("iP",new xi(L,4)),w.setAttribute("iQ",new xi(T,4)),w.instanceCount=S.length,w},y=[],b=0;for(let[p,S]of u){let[I,w]=p.split(",").map(F=>(+F+.5)*g),L=new ae(I,7,-w),T=new Gi(L,16),f={x:I,y:w,p:[],l:[],s:[]},E=new Map,q=new Map,O=new Map,B=(F,Q,D)=>{let V=F.get(Q);V||F.set(Q,V=[]),V.push(D)};for(let F of S)l[F+1]>=0?(B(E,l[F],F),B(q,l[F+1],F)):B(O,l[F],F);let X=(F,Q,D)=>{for(let[V,Y]of F){let oe=x(V,Y);oe.boundingSphere=T;let Z=new bn(oe,o[V].t==="a"?c:h);Z.matrixAutoUpdate=!1,Z.layers.set(D),Z.userData.mata=1,s.ext.add(Z),Q.push(Z),b+=0}};X(E,f.p,2),X(q,f.l,2),X(O,f.s,2),y.push(f)}function v(p,S){for(let I of y){let w=Math.hypot(Math.max(Math.abs(p-I.x)-g/2,0),Math.max(Math.abs(S-I.y)-g/2,0)),L=w<11;for(let T of I.p)T.visible=L;for(let T of I.l)T.visible=!L;for(let T of I.s)T.visible=w<30}}return{lod:v,refl(p){for(let S of y){for(let I of S.p)I.layers.set(p?31:2);for(let I of S.s)I.layers.set(p?31:2)}},blocos:y,malhas:s.ext.children.filter(p=>p.userData.mata)}}async function pd({H:i,gun:e,blob:t,scene:n,material:s,u:r}){let a=new Float32Array((await e(t("i:m"))).buffer),o=a.length/12,l={int:0,boh:1,ext:2},c=new Uint8Array(o),h=new Float32Array(o),g=new Float32Array(o),u=new Float32Array(o),x=new Float32Array(o),y=[],b=0,v=new Yn;n.add(v);let p=async(B,X,F)=>{let Q=await e(t(B)),D=0,V=(Y,oe)=>{let Z=new Y(Q.buffer,Q.byteOffset+D,oe);return D+=Z.byteLength,D=D+3&-4,Z};return{position:new Ft(V(Float32Array,X*3),3),uv:new Ft(V(Float32Array,X*2),2),aN:new Ft(V(Int8Array,X*4),4,!0),aC:new Ft(V(Uint8Array,X*4),4,!0),ix:new Ft(V(Uint32Array,F),1)}},S=B=>{let X={n:0,A:new xi(new Float32Array(B*4),4),B:new xi(new Float32Array(B*4),4),C:new xi(new Float32Array(B*4),4),D:new xi(new Float32Array(B),1),G:[]};for(let F of"ABCD")X[F].setUsage(Dc);return X},I=new Gi(new ae,1e4);for(let B=0;B<i.inst.mesh.length;B++){let X=i.inst.mesh[B],F=y[X.t];if(!F){let oe=[];for(let Z in X.z)for(let se of X.z[Z])c[se]=l[Z],oe.push(se);F=y[X.t]={L:Int32Array.from(oe),r:0,s:[S(oe.length),S(oe.length),S(oe.length)]}}let Q=await p("T:"+B,X.nv,X.ni),D=X.l?await p("L:"+B,...X.l):null;{let oe=Q.position.array;for(let Z=0;Z<oe.length;Z+=3)F.r=Math.max(F.r,Math.hypot(oe[Z],oe[Z+1],oe[Z+2]))}let V=s(X.m,"N",!1),Y=V.clone();for(let oe in V.uniforms)Y.uniforms[oe]=V.uniforms[oe];Y.uniforms.uHt=r(new Jt(X.h[0],X.h[1])),[Q,D,D].forEach((oe,Z)=>{if(!oe)return;let se=new es;for(let Me of["position","uv","aN","aC"])se.setAttribute(Me,oe[Me]);se.setIndex(oe.ix);let Le=F.s[Z];se.setAttribute("iA",Le.A),se.setAttribute("iB",Le.B),se.setAttribute("iC",Le.C),se.setAttribute("iN",Le.D),se.instanceCount=0,se.boundingSphere=I;let ye=new bn(se,Y);ye.matrixAutoUpdate=!1,ye.frustumCulled=!1,ye.layers.set(Z===2?5:4),ye.visible=!1,v.add(ye),Le.G.push(ye)}),b+=F.L.length*X.ni/3}for(let B of y)for(let X of B.L){let F=X*12,Q=Math.hypot(a[F],a[F+4],a[F+8]);h[X]=B.r*Q,g[X]=a[F+3],u[X]=a[F+11],x[X]=-a[F+7]}let w=(B,X)=>{let F=B.n++,Q=X*12,D=B.A.array,V=B.B.array,Y=B.C.array;for(let oe=0;oe<4;oe++)D[F*4+oe]=a[Q+oe],V[F*4+oe]=a[Q+4+oe],Y[F*4+oe]=a[Q+8+oe];B.D.array[F]=X},L=B=>{for(let X of B.G)X.geometry.instanceCount=B.n,X.visible=B.n>0;if(B.n)for(let X of"ABCD"){let F=B[X];F.clearUpdateRanges(),F.addUpdateRange(0,B.n*F.itemSize),F.needsUpdate=!0}},T=new Ts,f=new Float32Array(17).fill(9e9),E=new Float32Array(24),q="";function O(B,X,F,Q){let D=X.elements,V=0;for(let De=0;De<16;De++)V=Math.max(V,Math.abs(D[De]-f[De]));let Y=B.position.x,oe=B.position.y,Z=B.position.z,se=-Z,Le=F&&Y>4.8&&se>18.5,ye=""+F+Le+Q;if(V<1e-5&&ye===q)return;f.set(D),q=ye,T.setFromProjectionMatrix(X),T.planes.forEach((De,Ge)=>{E[Ge*4]=De.normal.x,E[Ge*4+1]=De.normal.y,E[Ge*4+2]=De.normal.z,E[Ge*4+3]=De.constant});let Me=se>11,J=!(F&&se>15.1&&!(Y>3&&Y<5.4)&&!(se<20&&Y<3.2)),We=4.6;for(let De of y){let[Ge,Be,yt]=De.s;Ge.n=Be.n=yt.n=0;let Kt=De.L;for(let xt=0;xt<Kt.length;xt++){let Ut=Kt[xt],Qt=c[Ut],Rt=g[Ut]-Y,$t=u[Ut]-oe,re=x[Ut]-Z,ce=Math.sqrt(Rt*Rt+$t*$t+re*re),le=h[Ut];if(Le&&w(yt,Ut),Qt===1&&!Me||Qt===2&&!J)continue;let vt=!0;for(let ze=0;ze<24;ze+=4)if(E[ze]*g[Ut]+E[ze+1]*u[Ut]+E[ze+2]*x[Ut]+E[ze+3]<-le){vt=!1;break}!Le&&ce<13&&(vt||ce<4)&&w(yt,Ut),!(!vt&&!(Q&&ce<2.5))&&(ce<We+le*4?w(Ge,Ut):ce<46&&w(Be,Ut))}L(Ge),L(Be),L(yt)}}for(let B of y){let X=B.s[2];for(let F of B.L)w(X,F);L(X)}return{atualiza:O,tri:b,grupo:v}}var Cs=(i,e,t)=>new ae(i,e,t),cr=i=>({value:i});async function md({H:i,blob:e,gun:t,TX:n,G:s,zones:r,mk:a,NILC:o,doors:l}){let c=i.extras;if(!c)return{passo(){},tri:0};let h=new ut().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),g={aco:[.3,1,0,0],latao:[.3,1,0,0],cromo:[.1,1,0,0],escuro:[.6,0,0,0],plast:[.45,0,.15,0],agua:[.1,0,.6,0],espuma:[.8,0,0,0],bolha:[.06,0,1,0],fio:[.95,0,0,.6],papelao:[.88,0,0,.35],fita:[.32,0,.45,0],madeira:[.62,0,.08,.2],papel:[.86,0,0,.1],pintado:[.36,0,.3,0],esmalte:[.42,0,.35,.15],aluminio:[.32,1,0,0],cobre:[.3,1,0,.2],gelo:[.45,0,.6,0],pvc:[.5,0,.2,.2],borr:[.8,0,0,.3]},u=cr(o),x=cr(Cs(0,0,0)),y=cr(0),b={};function v(m){if(b[m])return b[m];let H={};return["aco","latao","cromo","aluminio","cobre"].includes(m)?H.CROMO=1:["fio","esmalte","pvc","borr","espuma","madeira"].includes(m)&&(H.DETALHE=1),b[m]=a(Zi,gs,{uMt:cr(new tn(...g[m]||[.5,0,0,0])),uEm:x,uPk:y,eP:u,uSeta:y,det:cr(n.det),detn:cr(n.detn)},{defines:H})}async function p(m){let H=await t(e(m.b)),fe=0,ne=(He,et)=>{let C=new He(H.buffer,H.byteOffset+fe,et);return fe+=C.byteLength,fe=fe+3&-4,C},Re=m.nv,Fe=ne(Uint16Array,Re*3),G=new Float32Array(Re*3);for(let He=0;He<Re;He++)for(let et=0;et<3;et++)G[He*3+et]=m.lo[et]+Fe[He*3+et]/65535*m.sz[et];let de=new Xn;return de.setAttribute("position",new Ft(G,3)),de.setAttribute("aN",new Ft(ne(Int8Array,Re*4),4,!0)),de.setAttribute("aC",new Ft(ne(Uint8Array,Re*4),4,!0)),de.setAttribute("uv",new Ft(new Float32Array(Re*2),2)),de.setIndex(new Ft(ne(Uint32Array,m.ni),1)),de.computeBoundingSphere(),de}let S=0,I=[],w=Object.fromEntries(l.map(m=>[m.n,m]));for(let m of c.m){let H=new bn(await p(m),v(m.m));if(H.matrixAutoUpdate=!1,S+=m.ni/3,m.g.startsWith("dyn:")){let fe=w[m.g.slice(4)];if(!fe)continue;H.matrix.copy(h),fe.g.add(H)}else if(m.g.startsWith("fan")){let fe=c.fans[+m.g.slice(3)];H.frustumCulled=!1,r.int.add(H),I.push({m:H,c:fe.c,a:Math.random()*6})}else H.matrix.copy(h),r.int.add(H)}let L={};if(i.etapa1)for(let m of i.etapa1.m){let H=await p(m);if(S+=m.ni/3,m.g==="int"){let fe=new bn(H,v(m.m));fe.matrixAutoUpdate=!1,fe.matrix.copy(h),r.int.add(fe)}else m.g.startsWith("obj:")&&(L[m.g.slice(4)]||(L[m.g.slice(4)]=[])).push({g:H,m:m.m})}let T=new ut().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),f=new ut,E=new ut,q=c.cortina,O=q.n,B=14,X=.162,F=q.z1,Q=q.z0,D=(F-Q)/(B-1),V=[];for(let m=0;m<O;m++){let H=q.y0+m*((q.y1-q.y0-X)/(O-1))+X/2,fe=[],ne=[];for(let Re=0;Re<B;Re++)fe.push(Cs(q.x+(m%2?.004:-.004),H,F-Re*D)),ne.push(fe[Re].clone());V.push({yc:H,p:fe,o:ne,r:fe.map(Re=>Re.clone())})}let Y=O*B*2,oe=new Float32Array(Y*3),Z=new Int8Array(Y*4),se=new Uint8Array(Y*4),Le=new Float32Array(Y*2),ye=[];for(let m=0;m<O;m++)for(let H=0;H<B;H++)for(let fe=0;fe<2;fe++){let ne=(m*B+H)*2+fe;se.set([150,178,186,0],ne*4),Z[ne*4+3]=127,Le[ne*2]=fe,Le[ne*2+1]=H/(B-1)}for(let m=0;m<O;m++)for(let H=0;H<B-1;H++){let fe=(m*B+H)*2;ye.push(fe,fe+1,fe+3,fe,fe+3,fe+2)}let Me=new Xn;Me.setAttribute("position",new Ft(oe,3)),Me.setAttribute("aN",new Ft(Z,4,!0)),Me.setAttribute("aC",new Ft(se,4,!0)),Me.setAttribute("uv",new Ft(Le,2)),Me.setIndex(ye);let J=fi+`in vec3 vW,vN,vO,vP,vC;in float vA;in vec2 vU;out vec4 o;uniform samplerCube eA,eB,eP;uniform float uPk,uSimple;uniform vec4 uClip;
void main(){if(dot(vec4(vW,1.),uClip)<0.)discard;vec3 V=normalize(uCam-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.);vec3 b=bl(vW);bool ins=inBld(b);vec3 R=reflect(-V,N);vec3 r=ins?textureLod(eB,R,2.).rgb:textureLod(eA,R,2.).rgb;float F=.04+.96*pow(1.-nv,5.);
 float n=texture(uNoise,vO*vec3(1.1,1.1,.35)).r*.6+texture(uNoise,vO*vec3(9.,9.,2.)).r*.4;float suj=smoothstep(.35,1.,n)+smoothstep(.25,0.,vU.y)*.0+smoothstep(.82,1.,vU.y)*.35+smoothstep(.12,.0,min(vU.x,1.-vU.x))*.25;
 vec3 A=airLight(b,ins);vec3 tint=vec3(.55,.70,.75);vec3 c=r*F*.9+A*tint*(.34+suj*.30);float a=.40+suj*.22+F*.45;
 if(uFlash.x>0.){vec3 l=normalize(uFlashP-vW);vec3 fl=flashAt(vW);c+=fl*(pow(max(dot(reflect(-l,N),V),0.),300.)*1.6+tint*.10);}
 o=vec4(c*a,clamp(a,0.,1.));if(uSimple>.5)o.rgb*=.8;}`,We=a(Zi,J,{uMt:cr(new tn(.3,0,0,0)),uEm:x,uPk:y,eP:u,uSeta:y},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}),De=new bn(Me,We);De.matrixAutoUpdate=!1,De.matrix.copy(h),De.frustumCulled=!1,De.renderOrder=6,De.layers.set(1),r.int.add(De);let Ge=Cs(),Be=Cs(),yt=Cs(),Kt=Cs();function xt(m,H,fe){let Re=Math.min(m,.03333333333333333)/3,Fe=H.x,G=H.y,de=.3,He=H.z;if(fe)for(let C=0;C<3;C++)for(let ie of V){for(let Ae=1;Ae<B;Ae++){let Ce=ie.p[Ae],Pe=ie.o[Ae];Ge.copy(Ce).sub(Pe).multiplyScalar(.93),Pe.copy(Ce),Ce.add(Ge),Ce.z-=9.8*Re*Re,Ce.x+=(ie.r[Ae].x-Ce.x)*.01,Ce.y+=(ie.r[Ae].y-Ce.y)*.016}for(let Ae=0;Ae<6;Ae++){ie.p[0].copy(ie.r[0]);for(let Ce=0;Ce<B-1;Ce++){let Pe=ie.p[Ce],Ve=ie.p[Ce+1];Ge.copy(Ve).sub(Pe);let ot=Ge.length()||1e-6,W=(ot-D)/ot;Ce>0?(Pe.addScaledVector(Ge,W*.5),Ve.addScaledVector(Ge,-W*.5)):Ve.addScaledVector(Ge,-W)}for(let Ce=1;Ce<B;Ce++){let Pe=ie.p[Ce];if(Pe.z<He-.05||Pe.z>He+1.85)continue;let Ve=Pe.x-Fe,ot=Pe.y-G,W=Math.hypot(Ve,ot);if(W<de){let _e=W<1e-4?1:de/W;Pe.x=Fe+(W<1e-4?de:Ve*_e),Pe.y=G+(W<1e-4?0:ot*_e)}}for(let Ce=1;Ce<B;Ce++){let Pe=ie.p[Ce];Pe.z<Q-.02&&(Pe.z=Q-.02)}}}let et=0;for(let C of V)for(let ie=0;ie<B;ie++){let Ae=C.p[ie];Ge.copy(C.p[Math.min(B-1,ie+1)]).sub(C.p[Math.max(0,ie-1)]).normalize(),Kt.set(Ae.x-C.r[ie].x,Ae.y-C.r[ie].y,0);let Ce=Kt.length(),Pe=Math.max(-1.1,Math.min(1.1,(Ae.x-C.r[ie].x)*3*Math.sign(Ae.y-C.r[ie].y||1)));Kt.set(-Math.sin(Pe)*0,Math.cos(Pe),Math.sin(Pe)*0),Kt.set(Math.sin(Pe),Math.cos(Pe),0),Kt.addScaledVector(Ge,-Kt.dot(Ge)).normalize(),yt.crossVectors(Ge,Kt).normalize();for(let Ve=-1;Ve<=1;Ve+=2)oe[et*3]=Ae.x+Kt.x*X*.5*Ve,oe[et*3+1]=Ae.y+Kt.y*X*.5*Ve,oe[et*3+2]=Ae.z+Kt.z*X*.5*Ve,Z[et*4]=yt.x*127,Z[et*4+1]=yt.y*127,Z[et*4+2]=yt.z*127,et++}Me.attributes.position.needsUpdate=!0,Me.attributes.aN.needsUpdate=!0,Me.computeBoundingSphere()}let Ut=90,Qt=new Float32Array(Ut*3),Rt=new Float32Array(Ut*4),$t=new es;$t.setAttribute("position",new Ft(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),$t.setIndex([0,1,2,0,2,3]),$t.setAttribute("iC",new xi(Qt,3)),$t.setAttribute("iS",new xi(Rt,4)),$t.instanceCount=Ut;let re=`#define VERTICE
`+fi+`in vec3 iC;in vec4 iS;out vec3 vL;out vec2 vQ;out float vA,vR;
void main(){vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float c=cos(iS.z),s=sin(iS.z);vec2 q=vec2(c*position.x-s*position.y,s*position.x+c*position.y);vec3 w=iC+(R*q.x+U*q.y)*iS.x;vec3 b=bl(iC);bool ins=inBld(b);vL=min(airLight(b,ins),vec3(3.))+vec3(.004,.006,.008);vQ=position.xy;vR=iS.z;vec4 v=viewMatrix*vec4(w,1.);float dz=-v.z;vA=iS.y*smoothstep(.15,.9,dz);gl_Position=projectionMatrix*v;}`,ce=fi+"in vec3 vL;in vec2 vQ;in float vA,vR;out vec4 o;void main(){float r=length(vQ);if(r>1.)discard;float n=texture(uNoise,vec3(vQ*.35+vR*.13,vR*.07+uT*.01)).r*.7+texture(uNoise,vec3(vQ*.9,vR+uT*.02)).r*.3;float a=pow(1.-r,1.6)*smoothstep(.25,.8,n)*vA;o=vec4(vL*vec3(.80,.90,1.)*a*.9,a);}",le=a(re,ce,{},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}),vt=new bn($t,le);vt.frustumCulled=!1,vt.renderOrder=7,vt.layers.set(1),r.int.add(vt);let ze=-12.9,it=3,Qe=15.15,lt=19.95,U=.15,nt=(m,H)=>m>ze&&m<it&&H>Qe&&H<lt,dt=[],Ke=Math.random;for(let m=0;m<Ut;m++)dt.push({p:Cs(),v:Cs(),t:0,vida:1,sz:1,al:0,rot:Ke()*6,tipo:m<40?0:m<70?1:2,ativo:!1});function Ue(m){m.tipo===0?(m.p.set(ze+.6+Ke()*(it-ze-1.2),Qe+.5+Ke()*(lt-Qe-1),U+.12+Ke()*.35),m.v.set((Ke()-.5)*.05,(Ke()-.5)*.04,0),m.vida=14+Ke()*10,m.sz=.9+Ke()*1.1,m.al=.07+Ke()*.05):m.tipo===1&&(m.p.set(-4.2+(Ke()-.5)*1.9,17.55,2.45+Ke()*.25),m.v.set((Ke()-.5)*.04,-.18-Ke()*.12,-.05),m.vida=5+Ke()*3,m.sz=.25+Ke()*.2,m.al=.1+Ke()*.06),m.t=0,m.ativo=!0,m.rot=Ke()*6}let Wt=2.5,Se=Cs();function _t(m,H,fe,ne,Re){let Fe=0;for(let G of dt){if(G.tipo<2&&ne&&(!G.ativo||G.t>G.vida)&&Ue(G),G.ativo){G.t+=m,G.p.addScaledVector(G.v,m),G.tipo===1&&(G.v.z-=.03*m,G.v.multiplyScalar(1-.25*m),G.sz+=m*.18,G.p.z<U+.25&&(G.p.z=U+.25,G.v.z=0)),G.tipo===2&&(G.v.multiplyScalar(1-1.6*m),G.v.z+=.05*m,G.sz+=m*.16),G.tipo===0&&(G.p.x+=Math.sin(s.uT.value*.07+G.rot)*.01*m,(G.p.x<ze+.4||G.p.x>it-.4)&&(G.v.x*=-1),(G.p.y<Qe+.4||G.p.y>lt-.4)&&(G.v.y*=-1));let de=G.t/G.vida,He=Math.min(1,de*4)*Math.min(1,(1-de)*3);de>=1&&(G.ativo=!1),Qt[Fe*3]=G.p.x,Qt[Fe*3+1]=G.p.z,Qt[Fe*3+2]=-G.p.y,Rt[Fe*4]=G.sz,Rt[Fe*4+1]=G.ativo&&(ne||G.tipo===2)?G.al*Math.max(0,He):0,Rt[Fe*4+2]=G.rot+G.t*(G.tipo===2?.4:.03)}else Rt[Fe*4+1]=0;Fe++}if(Re){if(Wt-=m,Wt<0){Wt=2.8+Ke()*1.6,fe.getWorldDirection(Se);let G=0;for(let de of dt)de.tipo!==2||de.ativo||G>3||(G++,de.p.set(fe.position.x+Se.x*.16,-fe.position.z-Se.z*.16,fe.position.y-.07+Se.y*.16),de.v.set(Se.x*.55+(Ke()-.5)*.08,-Se.z*.55+(Ke()-.5)*.08,Se.y*.3-.03),de.t=-G*.05,de.vida=1.5+Ke()*.5,de.sz=.05+Ke()*.03,de.al=.22+Ke()*.08,de.ativo=!0)}}else Wt=Math.min(Wt,1.2);$t.attributes.iC.needsUpdate=!0,$t.attributes.iS.needsUpdate=!0}function _(m,H,fe){let ne=H.x>ze-2&&H.x<it+4&&H.y>Qe-3&&H.y<lt+2;if(vt.visible=ne,De.visible=ne||Math.hypot(H.x-3.1,H.y-18)<12,ne)for(let Re of I)Re.a+=m*14,E.makeRotationZ(Re.a),f.makeTranslation(Re.c[0],Re.c[1],Re.c[2]),Re.m.matrix.copy(h).multiply(f).multiply(T).multiply(E);De.visible&&xt(m,H,Math.hypot(H.x-3.06,H.y-18.05)<1.6),_t(m,H,fe,ne,nt(H.x,H.y))}xt(1/60,{x:99,y:99,z:0},!0);for(let m of I)f.makeTranslation(m.c[0],m.c[1],m.c[2]),m.m.matrix.copy(h).multiply(f).multiply(T);return{passo:_,tri:S,cort:De,neb:vt,OBJ:L,mat:v,MT:g,B2T:h}}var gd=Uint8Array.fromBase64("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");var xd=Uint8Array.fromBase64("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");var vd=Uint8Array.fromBase64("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");var _d=Uint8Array.fromBase64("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");var yd=Uint8Array.fromBase64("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");var mt=(i,e,t)=>new ae(i,e,t),xs=i=>({value:i}),Cl=(i,e,t)=>Math.max(e,Math.min(t,i)),ln=(i,e,t)=>(t=Cl((t-i)/(e-i),0,1),t*t*(3-2*t)),Md=(i,e)=>1-Math.exp(-e*i),ss=(i,e,t)=>i+(e-i)*t,kr=.15,bd="hc24.etapa1";async function Sd(i){let{H:e,ext:t,her:n,TX:s,G:r,zones:a,mk:o,NILC:l,P:c,key:h,cam:g,CM:u,CMd:x,doors:y,getA:b,ctl:v,look:p,ground:S}=i,I=e.etapa1;if(!I||!t.OBJ)return null;for(let[d,P,A]of[["HC Elite",gd,400],["HC Grafite",xd,400],["HC Patrao",vd,400],["HC Oswald",_d,500],["HC Oswald",yd,700]])try{let $=new FontFace(d,P,{weight:String(A)});await $.load(),document.fonts.add($)}catch($){console.warn("fonte",d,$)}let w=t.B2T,L=t.MT;function T(d,P,A,$={}){let K={REALCE:1};["aco","latao","cromo","aluminio","cobre"].includes(d)?K.CROMO=1:["fio","esmalte","pvc","borr","espuma","madeira"].includes(d)&&(K.DETALHE=1);let ve={uMt:xs(new tn(...L[d]||[.5,0,0,0])),uEm:xs(mt(0,0,0)),uPk:xs(0),eP:xs(l),uSeta:xs(0),det:xs(s.det),detn:xs(s.detn),uRealce:P||xs(0)};return A&&(ve.map=xs(A),K.MAPA=1,$.recorte&&(K.RECORTE=".5")),o(Zi,gs,ve,{defines:K})}function f(d,P,A=[228,224,214],$=1,K=1){let ve=new Xn,Ne=[],Je=[],ht=[],Gt=[],Ct=[];for(let bt=0;bt<=K;bt++)for(let Pt=0;Pt<=K;Pt++){let zt=Pt/K,an=bt/K;Ne.push((zt-.5)*d,(an-.5)*P,0),Je.push(zt,an),ht.push(0,0,127,Math.round($*127)),Gt.push(...A,255)}for(let bt=0;bt<K;bt++)for(let Pt=0;Pt<K;Pt++){let zt=bt*(K+1)+Pt;Ct.push(zt,zt+1,zt+K+2,zt,zt+K+2,zt+K+1)}return ve.setAttribute("position",new On(Ne,3)),ve.setAttribute("uv",new On(Je,2)),ve.setAttribute("aN",new Ft(new Int8Array(ht),4,!0)),ve.setAttribute("aC",new Ft(new Uint8Array(Gt),4,!0)),ve.setIndex(Ct),ve.computeBoundingSphere(),ve}function E(d,P=48){let A=new Xn,$=[0,0,0],K=[.5,.5],ve=[0,0,127,127],Ne=[255,255,255,255],Je=[];for(let ht=0;ht<=P;ht++){let Gt=ht/P*Math.PI*2;$.push(Math.cos(Gt)*d,Math.sin(Gt)*d,0),K.push(.5+.5*Math.cos(Gt),.5+.5*Math.sin(Gt)),ve.push(0,0,127,127),Ne.push(255,255,255,255),ht&&Je.push(0,ht,ht+1)}return A.setAttribute("position",new On($,3)),A.setAttribute("uv",new On(K,2)),A.setAttribute("aN",new Ft(new Int8Array(ve),4,!0)),A.setAttribute("aC",new Ft(new Uint8Array(Ne),4,!0)),A.setIndex(Je),A.computeBoundingSphere(),A}function q(d,P){let A=document.createElement("canvas");A.width=d,A.height=P;let $=new sr(A);return $.colorSpace=ui,$.anisotropy=8,$.minFilter=_i,$.generateMipmaps=!0,$.flipY=!0,{c:A,x:A.getContext("2d"),t:$}}let O=[];function B(d,P=[]){let A=xs(0),$=new Yn;$.matrixAutoUpdate=!1,a.int.add($);for(let ve of t.OBJ[d]||[]){let Ne=new bn(ve.g,T(ve.m,A));Ne.matrixAutoUpdate=!1,Ne.frustumCulled=!1,$.add(Ne)}let K={nome:d,g:$,R:A,M:new ut,partes:[],real:0,alvoReal:0};for(let ve of P)X(K,ve);return O.push(K),K}function X(d,P){let A=new bn(P.geo,T(P.mat||"papel",d.R,P.tex));return A.matrixAutoUpdate=!1,A.frustumCulled=!1,A.userData.L=P.L||new ut,d.g.add(A),d.partes.push(A),A}let F=new ut,Q=new ut,D=mt(0,0,0),V=mt(0,0,0),Y=new qn,oe=new qn,Z=mt(1,1,1);function se(d){d.g.matrix.copy(w).multiply(d.M);for(let P of d.g.children)P.matrix.copy(P.userData.L||F.identity());d.g.matrixWorldNeedsUpdate=!0}for(let d of[])se(d);let Le=(d,P,A,$,K=new ut)=>K.makeBasis(P,A,$).setPosition(d),ye=(d,P,A,$)=>{let K=A.clone().normalize(),ve=mt(0,0,0).crossVectors(P,K).normalize(),Ne=mt(0,0,0).crossVectors(K,ve);return Le(d,ve,Ne,K,$)};function Me(d,P,A,$){let K=mt(0,0,0),ve=mt(0,0,0),Ne=new qn,Je=new qn;return d.decompose(K,Ne,Z),P.decompose(ve,Je,Z),K.lerp(ve,A),Ne.slerp(Je,A),($||new ut).compose(K,Ne,mt(1,1,1))}let J={};try{J=JSON.parse(localStorage.getItem(bd)||"{}")}catch{J={}}let We=()=>{try{localStorage.setItem(bd,JSON.stringify(J))}catch{}},De=(d,P,A,$,K,ve=.5)=>{d.fillStyle=$,d.fillRect(0,0,P,A);let Ne=K*9301+49297,Je=()=>(Ne=(Ne*9301+49297)%233280)/233280;for(let Gt=0;Gt<900;Gt++){d.fillStyle=`rgba(${Je()<.5?"90,70,40":"255,250,235"},${.025+Je()*.04})`;let Ct=1+Je()*3;d.fillRect(Je()*P,Je()*A,Ct,Ct)}let ht=d.createRadialGradient(P/2,A/2,Math.min(P,A)*.2,P/2,A/2,Math.max(P,A)*.75);return ht.addColorStop(0,"rgba(0,0,0,0)"),ht.addColorStop(1,`rgba(90,60,20,${.18*ve})`),d.fillStyle=ht,d.fillRect(0,0,P,A),Je},Ge=["SEG","TER","QUA","QUI","SEX","S\xC1B","DOM"],Be=d=>(d=Math.floor((d%1440+1440)%1440),String(Math.floor(d/60)).padStart(2,"0")+":"+String(d%60).padStart(2,"0"));function yt(d,P){let A=d.x,$=d.c.width,K=d.c.height,ve=De(A,$,K,P.papel||"#e9dfc2",P.seed||1,P.velho?1.6:.6);if(P.velho){A.fillStyle="rgba(150,110,40,.18)",A.fillRect(0,0,$,K);for(let bt=0;bt<7;bt++)A.fillStyle=`rgba(110,70,20,${.05+ve()*.08})`,A.beginPath(),A.ellipse(ve()*$,ve()*K,20+ve()*70,14+ve()*50,ve()*3,0,7),A.fill()}let Ne=P.velho?"rgba(60,50,40,.75)":"#3b2f2a",Je=P.velho?"rgba(40,60,90,.55)":"#29426a";A.fillStyle=Ne,A.font='700 40px "HC Oswald"',A.textAlign="center",A.fillText("CART\xC3O DE PONTO",$/2,62),A.font='500 22px "HC Oswald"',A.fillText("HOLLOW CREEK 24H \xB7 GAS & GROCERY",$/2,94),A.textAlign="left",A.font='500 24px "HC Oswald"',A.fillText("N\xBA",28,148),A.fillText("NOME",28,204),A.fillText("SEMANA AT\xC9",28,258),A.strokeStyle=Ne,A.lineWidth=2;for(let[bt,Pt]of[[152,70],[208,104],[262,170]])A.beginPath(),A.moveTo(Pt,bt),A.lineTo($-28,bt),A.stroke();A.font='30px "HC Elite"',A.fillStyle="#26211e",A.fillText(P.num||"",76,146),A.fillText(P.semana||"",176,256),P.nome&&(P.mao?(A.font='52px "HC Grafite"',A.fillStyle="rgba(60,60,64,.88)",A.fillText(P.nome,112,204)):(A.font='30px "HC Elite"',A.fillText(P.nome,112,200)));let ht=300,Gt=92,Ct=[28,130,318,$-28];A.lineWidth=2.5,A.strokeRect(Ct[0],ht,Ct[3]-Ct[0],Gt*7+52),A.font='500 24px "HC Oswald"',A.textAlign="center",A.fillText("DIA",(Ct[0]+Ct[1])/2,ht+36),A.fillText("ENTRADA",(Ct[1]+Ct[2])/2,ht+36),A.fillText("SA\xCDDA",(Ct[2]+Ct[3])/2,ht+36),A.beginPath(),A.moveTo(Ct[0],ht+52),A.lineTo(Ct[3],ht+52);for(let bt of[Ct[1],Ct[2]])A.moveTo(bt,ht),A.lineTo(bt,ht+Gt*7+52);A.stroke(),A.lineWidth=1.2;for(let bt=1;bt<7;bt++)A.beginPath(),A.moveTo(Ct[0],ht+52+bt*Gt),A.lineTo(Ct[3],ht+52+bt*Gt),A.stroke();A.font='500 26px "HC Oswald"';for(let bt=0;bt<7;bt++)A.fillText(Ge[bt],(Ct[0]+Ct[1])/2,ht+52+bt*Gt+56);for(let bt of P.reg||[]){let Pt=ht+52+bt.d*Gt+60;for(let[zt,an]of[["e",bt.e],["s",bt.s]]){if(an==null)continue;let Xt=zt==="e"?(Ct[1]+Ct[2])/2:(Ct[2]+Ct[3])/2;A.save(),A.translate(Xt+(ve()-.5)*8,Pt+(ve()-.5)*6),A.rotate((ve()-.5)*.03);let Ln=(zt==="e"?bt.ev:bt.sv)?"rgba(170,30,34,":"rgba(78,44,110,";if(A.font='31px "HC Elite"',A.fillStyle=Ln+(P.velho?.45:.82)+")",A.fillText(Ge[bt.d].slice(0,2)+" "+an,0,0),A.fillStyle=Ln+".10)",A.fillText(Ge[bt.d].slice(0,2)+" "+an,1.5,1),A.restore(),bt.raspado&&zt==="s"){A.save(),A.strokeStyle="rgba(235,225,200,.95)",A.lineWidth=3;for(let Li=0;Li<40;Li++){let hr=Xt-80+ve()*160,Gr=Pt-34+ve()*44;A.beginPath(),A.moveTo(hr,Gr),A.lineTo(hr+6+ve()*22,Gr+(ve()-.5)*6),A.stroke()}A.fillStyle="rgba(200,185,150,.45)",A.fillRect(Xt-84,Pt-36,168,48),A.restore()}}}A.textAlign="left",A.font='500 22px "HC Oswald"',A.fillStyle=Ne,A.fillText("TOTAL DE HORAS",28,K-86),A.beginPath(),A.moveTo(214,K-90),A.lineTo($-28,K-90),A.stroke(),A.font='18px "HC Elite"',A.fillText("Bata o ponto na entrada e na sa\xEDda. Cart\xE3o rasurado n\xE3o vale.",28,K-42),P.obs&&(A.font='34px "HC Grafite"',A.fillStyle=Je,A.save(),A.translate(250,K-140),A.rotate(-.06),A.fillText(P.obs,0,0),A.restore()),A.fillStyle="rgba(40,30,20,.35)",A.beginPath(),A.arc($/2,18,7,0,7),A.fill(),d.t.needsUpdate=!0}function Kt(d,P,A){let $=d.x,K=d.c.width,ve=d.c.height;De($,K,ve,"#e3d8ba",P,A?1.6:.7),$.fillStyle="rgba(70,58,46,.55)",$.font='700 30px "HC Oswald"',$.textAlign="center",$.fillText("2\xAA SEMANA",K/2,60),$.lineWidth=1.5,$.strokeStyle="rgba(70,58,46,.4)",$.strokeRect(28,90,K-56,ve-180),A&&($.fillStyle="rgba(120,80,30,.16)",$.fillRect(0,0,K,ve)),d.t.needsUpdate=!0}let xt=.085,Ut=.185,Qt=f(xt,Ut),Rt=f(xt,Ut),$t=[{id:"walker",rot:"Walker",nome:"WALKER",num:"001",semana:"16/09/1979",velho:!0,papel:"#d8c393",seed:3,onde:"folga",bolso:0,reg:[{d:0,e:"23:59",s:"06:00"},{d:1,e:"23:58",s:"06:00"},{d:2,e:"23:59",s:"06:01"},{d:3,e:"23:57",s:"--:--",raspado:!0}]},{id:"daniel",rot:"Daniel Holt",nome:"DANIEL HOLT",num:"187",semana:"27/10/1991",papel:"#e2d6b4",seed:7,onde:"folga",bolso:2,reg:[{d:0,e:"23:56",s:"06:03"},{d:1,e:"00:12",ev:!0,s:"06:00"},{d:4,e:"23:58"}],obs:"r\xE1dio do carro?"},{id:"mary",rot:"Mary Ann",nome:"MARY ANN COLE",num:"402",semana:"06/11/1994",papel:"#ebe1c4",seed:11,onde:"servico",bolso:4,reg:[{d:0,e:"23:57",s:"06:02"},{d:1,e:"23:58",s:"06:01"},{d:2,e:"23:58"}]},{id:"jog",nome:"",num:"411",semana:"20/11/1994",papel:"#efe6cb",seed:19,onde:"folga",bolso:3,reg:[],mao:!0}],re={folga:I.rack_folga,servico:I.rack_servico},ce={folga:[0,0,0,0,0],servico:[0,0,0,0,0]};for(let d of $t){d.tx=q(512,1114),d.tv=q(256,557);let P=new ut().makeTranslation(0,0,3e-4),A=new ut().makeRotationY(Math.PI).setPosition(0,0,-3e-4);d.ob=B("",[{geo:Qt,tex:d.tx.t,L:P,mat:"papel"},{geo:Rt,tex:d.tv.t,L:A,mat:"papel"}]),yt(d.tx,d),Kt(d.tv,d.seed,d.velho),ce[d.onde][d.bolso]=d}let le=$t[3];function vt(d,P,A){let $=re[d].bolsos[P],K=mt($.p[0]+8e-4,$.p[1],$.p[2]+Ut/2);return ye(K,mt(-.012,0,1),mt(1,0,.012),A)}for(let d of $t)vt(d.onde,d.bolso,d.ob.M),se(d.ob);let ze=I.relogio_ponto,it=I.relogio_loja,Qe=I.ponto,lt=q(512,512);{let d=lt.x;d.fillStyle="#ece6d6",d.fillRect(0,0,512,512);let P=256,A=d.createRadialGradient(P,P,60,P,P,256);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(1,"rgba(80,60,30,.22)"),d.fillStyle=A,d.fillRect(0,0,512,512),d.strokeStyle="#1d1b19";for(let $=0;$<60;$++){let K=$/60*Math.PI*2,ve=$%5?232:214;d.lineWidth=$%5?3:8,d.beginPath(),d.moveTo(P+Math.sin(K)*ve,P-Math.cos(K)*ve),d.lineTo(P+Math.sin(K)*246,P-Math.cos(K)*246),d.stroke()}d.fillStyle="#1d1b19",d.textAlign="center",d.textBaseline="middle",d.font='700 50px "HC Oswald"';for(let $=1;$<=12;$++){let K=$/12*Math.PI*2;d.fillText(String($),P+Math.sin(K)*178,P-Math.cos(K)*178+2)}d.font='500 22px "HC Oswald"',d.fillStyle="#9a2420";for(let $=13;$<=24;$++){let K=($-12)/12*Math.PI*2;d.fillText(String($===24?"00":$),P+Math.sin(K)*128,P-Math.cos(K)*128)}d.fillStyle="#3a3532",d.font='500 20px "HC Oswald"',d.fillText("KEYSTONE",P,P+70),d.font='14px "HC Elite"',d.fillText("TIME RECORDER CO.",P,P+94),lt.t.needsUpdate=!0}let U=q(512,76);{let d=U.x,P=d.createLinearGradient(0,0,0,76);P.addColorStop(0,"#c9c4b8"),P.addColorStop(.5,"#f1efe8"),P.addColorStop(1,"#a8a398"),d.fillStyle=P,d.fillRect(0,0,512,76),d.fillStyle="#1e2a3a",d.fillRect(6,6,500,64),d.fillStyle="#e8dcb8",d.textAlign="center",d.textBaseline="middle",d.font='700 34px "HC Oswald"',d.fillText("K E Y S T O N E",256,30),d.font='500 16px "HC Oswald"',d.fillText("ENTRADA  \xB7  SA\xCDDA",256,56),U.t.needsUpdate=!0}let nt=B("",[]);{let d=mt(...I.ponto_mostrador.c),P=mt(...I.ponto_mostrador.n);X(nt,{geo:E(I.ponto_mostrador.r),tex:lt.t,mat:"plast",L:ye(d,mt(0,0,1),P)});let A=mt(...I.ponto_placa.c);X(nt,{geo:f(I.ponto_placa.w,I.ponto_placa.h),tex:U.t,mat:"plast",L:ye(A,mt(0,0,1),mt(1,0,0))});for(let $ of["folga","servico"]){let K=q(256,96),ve=K.x;ve.fillStyle="#d9d2bf",ve.fillRect(0,0,256,96),ve.strokeStyle="#2a2a26",ve.lineWidth=4,ve.strokeRect(5,5,246,86),ve.fillStyle="#262420",ve.textAlign="center",ve.textBaseline="middle",ve.font='700 36px "HC Oswald"',ve.fillText($==="folga"?"DE FOLGA":"EM SERVI\xC7O",128,50),K.t.needsUpdate=!0;let Ne=mt(...re[$].cab);Ne.x+=.0015,X(nt,{geo:f(.118,.044),tex:K.t,mat:"papel",L:ye(Ne,mt(0,0,1),mt(1,0,0))})}nt.M.identity(),se(nt)}function dt(d,P){let A=mt(...d.p),$=mt(...d.frente).normalize(),K=mt(0,0,1),ve=$.clone().negate(),Ne=mt(0,0,0).crossVectors(ve,K).normalize();return{p:A,x:Ne,y:ve,z:K,esc:P}}let Ke=[dt(it,it.esc),dt(ze,ze.esc)];Ke[0].ob=["horaB","minutoB","segundo"].map(d=>B(d)),Ke[1].ob=["hora","minuto","segundo"].map(d=>B(d));function Ue(d,P,A,$){let K=[(P%12+A/60)/12,A%60/60,$/60];d.ob.forEach((ve,Ne)=>{let Je=K[Ne]*Math.PI*2,ht=Math.cos(Je),Gt=Math.sin(Je),Ct=d.x.clone().multiplyScalar(ht).addScaledVector(d.z,-Gt),bt=d.z.clone().multiplyScalar(ht).addScaledVector(d.x,Gt),Pt=d.p.clone().addScaledVector(d.y,-(Ne*.0016+8e-4)*d.esc);Le(Pt,Ct.multiplyScalar(d.esc),d.y.clone().multiplyScalar(d.esc),bt.multiplyScalar(d.esc),ve.M),se(ve)})}let Wt=I.prancheta,Se=q(1024,1320),_t=[{id:"ponto",curto:"ponto de entrada",txt:"Bater o ponto na entrada."},{id:"regras",curto:"folha de regras lida",txt:"Ler a folha de regras do corredor dos fundos."},{id:"caixa",curto:"caixa no corredor 3",txt:"Levar a caixa do corredor 3 que est\xE1 no estoque at\xE9 o corredor 3."},{id:"saida",curto:"ponto de sa\xEDda",txt:"Bater o ponto na sa\xEDda. \xC0s 6h, nem antes, nem depois."}],_={},m=[];function H(){let d=Se.x,$=De(d,1024,1320,"#f1ead6",5,.5);d.fillStyle="#2a2622",d.textAlign="left",d.font='44px "HC Elite"',d.fillText("HOLLOW CREEK 24H",80,150),d.font='30px "HC Elite"',d.fillText("GAS & GROCERY  \xB7  RT. 9",80,194),d.font='34px "HC Elite"',d.fillText("TURNO DA NOITE  \u2014  NOITE 1",80,270),d.fillText("SEGUNDA, 14 DE NOVEMBRO DE 1994",80,316),d.font='32px "HC Elite"',d.fillText("Funcion\xE1rio:",80,392),d.strokeStyle="#2a2622",d.lineWidth=2,d.beginPath(),d.moveTo(310,398),d.lineTo(944,398),d.stroke(),J.apelido&&(d.font='64px "HC Grafite"',d.fillStyle="rgba(58,58,62,.9)",d.fillText(J.apelido,330,392)),d.fillStyle="#2a2622",d.font='32px "HC Elite"',d.fillText("Tarefas de hoje:",80,480);let K=556;for(let ve=0;ve<_t.length;ve++){let Ne=_t[ve];d.strokeStyle="#2a2622",d.lineWidth=3,d.strokeRect(86,K-34,40,40),d.fillStyle="#2a2622",d.font='31px "HC Elite"';let Je=Ne.txt.split(" "),ht="",Gt=K,Ct=0;for(let bt of Je){let Pt=ht?ht+" "+bt:bt;d.measureText(Pt).width>760&&ht?(d.fillText(ht,150,Gt),ht=bt,Gt+=44,Ct++):ht=Pt}d.fillText(ht,150,Gt),_[Ne.id]&&(d.save(),d.strokeStyle="rgba(62,62,66,.88)",d.lineWidth=7,d.lineCap="round",d.beginPath(),d.moveTo(90,K-14),d.quadraticCurveTo(100,K-2,106,K+6),d.quadraticCurveTo(122,K-30,146,K-58),d.stroke(),d.font='38px "HC Grafite"',d.fillStyle="rgba(70,70,74,.8)",d.fillText(Be(_[Ne.id]),860,K),d.restore()),K=Gt+84}d.fillStyle="#2a2622",d.font='29px "HC Elite"',K+=10;for(let ve of["Ningu\xE9m sai antes das seis. A loja n\xE3o fecha.","O cart\xE3o fica no rel\xF3gio. A prancheta volta","para o gancho."])d.fillText(ve,80,K),K+=42;d.font='78px "HC Patrao"',d.fillStyle="rgba(28,36,100,.92)",d.fillText("\u2014 O Patr\xE3o",560,K+70),d.fillStyle="rgba(60,60,60,.5)",d.fillRect(470,30,84,5),d.fillStyle="rgba(90,70,40,.06)",d.beginPath(),d.ellipse(880,1180,70,90,.4,0,7),d.fill(),Se.t.needsUpdate=!0}let fe=Wt.folha,ne=B("prancheta",[{geo:f(fe.w,fe.h,[255,255,255],1,2),tex:Se.t,mat:"papel",L:new ut().makeTranslation(...fe.c)}]);H();let Re=mt(...I.gancho.p);function Fe(d){let P=mt(...Wt.furo),A=ye(mt(0,0,0),mt(0,0,1),mt(1,0,.085),d||new ut),$=P.clone().applyMatrix4(A);return A.setPosition(Re.x-$.x+.004,Re.y-$.y,Re.z-$.z),A}Fe(ne.M),se(ne);let G=I.caixa,de=q(512,333),He=q(256,150);{let d=de.x;De(d,512,333,"#f3efe4",23,.3),d.strokeStyle="#1b1b1b",d.lineWidth=5,d.strokeRect(8,8,496,317),d.fillStyle="#1b1b1b",d.textAlign="left",d.font='700 30px "HC Oswald"',d.fillText("HOLLOW CREEK 24H \xB7 ESTOQUE",24,48),d.fillRect(8,62,496,4),d.font='700 96px "HC Oswald"',d.fillText("CORREDOR 3",24,160),d.font='500 34px "HC Oswald"',d.fillText("SOPAS E ENLATADOS \xB7 24 UN",24,212),d.font='26px "HC Elite"',d.fillText("LOTE 11-94  \xB7  CONFERIDO:",24,268),d.font='46px "HC Patrao"',d.fillStyle="rgba(28,36,100,.9)",d.fillText("R.",380,272);for(let A=0;A<34;A++){d.fillStyle="#1b1b1b";let $=2+A*7%5;d.fillRect(24+A*9,290,$,26)}de.t.needsUpdate=!0;let P=He.x;P.fillStyle="rgba(0,0,0,0)",P.clearRect(0,0,256,150),P.fillStyle="rgba(40,24,14,.82)",P.textAlign="center",P.font='700 30px "HC Oswald"',P.fillText("ESTE LADO",128,44),P.fillText("PARA CIMA",128,80);for(let A of[74,182])P.beginPath(),P.moveTo(A,96),P.lineTo(A-22,124),P.lineTo(A-8,124),P.lineTo(A-8,146),P.lineTo(A+8,146),P.lineTo(A+8,124),P.lineTo(A+22,124),P.closePath(),P.fill();He.t.needsUpdate=!0}let et=[];for(let d of G.etiqueta)et.push({geo:f(d.w,d.h),tex:de.t,mat:"papel",L:ye(mt(...d.c),mt(0,0,1),mt(...d.n))});for(let d of G.lado)et.push({geo:f(d.w,d.h),tex:He.t,mat:"papelao",L:ye(mt(...d.c),mt(0,0,1),mt(...d.n)),recorte:!0});let C=B("caixa",[]);for(let d of et){let P=new bn(d.geo,T(d.mat,C.R,d.tex,{recorte:d.recorte}));P.matrixAutoUpdate=!1,P.frustumCulled=!1,P.userData.L=d.L,C.g.add(P)}let ie={x:-.25,y:21.72,yaw:Math.PI/2+.07},Ae=(d,P,A,$)=>($||new ut).makeRotationZ(A).setPosition(d,P,kr);Ae(ie.x,ie.y,ie.yaw,C.M),se(C),C.chao={x:ie.x,y:ie.y,yaw:ie.yaw};let{CX:Ce,cx0:Pe,cy0:Ve,CC:ot}=x,W=new Map;function _e(d,P,A,$,K,ve,Ne){let Je=Math.cos(A),ht=Math.sin(A),Gt=Math.hypot($,K),Ct=[];for(let bt=P-Gt;bt<=P+Gt;bt+=ot)for(let Pt=d-Gt;Pt<=d+Gt;Pt+=ot){let zt=Pt-d,an=bt-P,Xt=Je*zt+ht*an,Ln=-ht*zt+Je*an;if(Math.abs(Xt)<=$&&Math.abs(Ln)<=K){let Li=Math.floor((bt-Ve)/ot)*Ce+Math.floor((Pt-Pe)/ot);Ct.push([Li,u[Li]]),u[Li]<ve&&(u[Li]=ve)}}W.set(Ne,Ct)}function ge(d){let P=W.get(d);if(P){for(let A=P.length-1;A>=0;A--)u[P[A][0]]=P[A][1];W.delete(d)}}let be=(d,P,A,$,K)=>{let ve=Math.cos(A),Ne=Math.sin(A);for(let Je=-1;Je<=1.001;Je+=.25)for(let ht=-1;ht<=1.001;ht+=.25){let Gt=Je*$,Ct=ht*K,bt=d+ve*Gt-Ne*Ct,Pt=P+Ne*Gt+ve*Ct,zt=Math.floor((Pt-Ve)/ot)*Ce+Math.floor((bt-Pe)/ot);if(u[zt])return!1}return!0};_e(Qe.p[0]+Qe.D/2,Qe.p[1],0,Qe.D/2+.01,Qe.W/2,2,"ponto"),_e(ie.x,ie.y,ie.yaw,G.w/2,G.d/2,2,"caixa");let ct=s.h_acess,Mt=null;async function nn(d){try{Mt||(Mt=await createImageBitmap(new Blob([i.blob("t:h_acess")],{type:"image/webp"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));let P=Mt,A=P.width,$=P.height,K=A/2048,ve=document.createElement("canvas");ve.width=A,ve.height=$;let Ne=ve.getContext("2d");Ne.drawImage(Mt,0,0),Ne.save(),Ne.translate(0,$),Ne.scale(1,-1);let Je=391*K,ht=1222*K,Gt=1759*K,Ct=1967*K;Ne.fillStyle="rgb(226,221,206)",Ne.fillRect(Je-6*K,Gt-6*K,ht-Je+12*K,Ct-Gt+12*K);let bt=(d||"").toUpperCase(),Pt=ht-Je,zt=(Ct-Gt)*.78,an=(Gt+Ct)/2,Xt=document.createElement("canvas");Xt.width=Math.ceil(Pt),Xt.height=Math.ceil(zt);let Ln=Xt.getContext("2d");Ln.fillStyle="#141518",Ln.fillRect(0,0,Xt.width,Xt.height);let Li=Ln.createLinearGradient(0,0,0,Xt.height);Li.addColorStop(0,"rgba(255,255,255,.10)"),Li.addColorStop(.12,"rgba(255,255,255,0)"),Li.addColorStop(.88,"rgba(0,0,0,0)"),Li.addColorStop(1,"rgba(255,255,255,.08)"),Ln.fillStyle=Li,Ln.fillRect(0,0,Xt.width,Xt.height);let hr=zt*.62;Ln.font=`700 ${hr}px "HC Oswald"`;let Gr=bt.length>1?Math.min(zt*.22,(Pt*.86-Ln.measureText(bt).width)/(bt.length-1)):0,Ea=Ln.measureText(bt).width+Gr*(bt.length-1);Ea>Pt*.9&&(hr*=Pt*.9/Ea,Ln.font=`700 ${hr}px "HC Oswald"`,Ea=Pt*.9);let Pl=(Pt-Ea)/2;Ln.textBaseline="middle";for(let Ds of bt)Ln.fillStyle="rgba(0,0,0,.6)",Ln.fillText(Ds,Pl+2*K,zt/2+3*K),Ln.fillStyle="rgba(236,236,230,.95)",Ln.fillText(Ds,Pl,zt/2),Pl+=Ln.measureText(Ds).width+Gr;let Ns=Pt/4,dr=9*K,Il=7;for(let Ds=0;Ds<4;Ds++){Il=(Il*9301+49297)%233280;let su=Il/233280-.5;Ne.save(),Ne.translate(Je+Ns*Ds+Ns/2,an+su*6*K),Ne.rotate(su*.035),Ne.fillStyle="rgba(0,0,0,.25)",Ne.fillRect(-Ns/2+dr/2+2*K,-zt/2+3*K,Ns-dr,zt),Ne.drawImage(Xt,Ns*Ds+dr/2,0,Ns-dr,zt,-Ns/2+dr/2,-zt/2,Ns-dr,zt),Ne.restore()}Ne.restore(),ct.image=ve,ct.needsUpdate=!0}catch(P){console.warn("cracha",P)}}J.apelido&&(le.nome=J.apelido,yt(le.tx,le),nn(J.apelido));let he=document.createElement("style");he.textContent=`#e1-mira{position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(240,232,214,.85);box-shadow:0 0 4px rgba(0,0,0,.8);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;z-index:20}
#e1-mira.on{opacity:.9}#e1-mira.perto{transform:scale(1.5)}
#e1-acao{position:fixed;left:0;right:0;top:calc(50% + 34px);text-align:center;font:500 17px "HC Oswald",Oswald,sans-serif;letter-spacing:.06em;color:#efe6d2;text-shadow:0 1px 4px #000,0 0 12px rgba(0,0,0,.8);opacity:0;transition:opacity .2s;pointer-events:none;z-index:20}
#e1-acao.on{opacity:1}#e1-acao .k{display:inline-block;min-width:22px;padding:1px 6px;margin-right:9px;border:1px solid rgba(239,230,210,.75);border-radius:3px;font-weight:700;background:rgba(0,0,0,.35)}#e1-acao .off{opacity:.55}
#e1-aviso{position:fixed;left:0;right:0;bottom:12%;text-align:center;font:400 19px "HC Elite",monospace;color:#e8dcc0;text-shadow:0 1px 5px #000;opacity:0;transition:opacity .6s;pointer-events:none;z-index:20}#e1-aviso.on{opacity:1}
#e1-nome{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);z-index:30}#e1-nome.on{display:flex}
#e1-nome .c{width:min(560px,86vw);padding:30px 36px 26px;background:#ebe2c6;box-shadow:0 14px 50px rgba(0,0,0,.7);color:#2b2520;font:400 20px "HC Elite",monospace;transform:rotate(-1.2deg)}
#e1-nome .t{font:700 30px "HC Oswald",sans-serif;letter-spacing:.05em}#e1-nome .s{margin:6px 0 20px;font-size:16px;opacity:.75}
#e1-nome .l{display:flex;align-items:baseline;gap:12px;border-bottom:2px solid #2b2520;padding-bottom:2px}#e1-nome .v{flex:1;min-height:62px;font:400 58px "HC Grafite",cursive;color:#3c3c40;white-space:nowrap;overflow:hidden}
#e1-nome .v i{display:inline-block;width:2px;height:44px;background:#3c3c40;margin-left:2px;animation:e1p 1s steps(2) infinite}@keyframes e1p{50%{opacity:0}}#e1-nome .d{margin-top:16px;font-size:15px;opacity:.7}
#e1-fim{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#000;opacity:0;pointer-events:none;transition:opacity 2.4s;z-index:40;color:#ddd2b8;font:400 20px "HC Elite",monospace}
#e1-fim.on{opacity:1;pointer-events:auto}#e1-fim .c{width:min(620px,88vw);max-height:94vh;overflow:auto;line-height:1.45;font-size:clamp(14px,2.1vh,19px)}#e1-fim h2{font:700 clamp(28px,5vh,44px) "HC Oswald",sans-serif;letter-spacing:.12em;margin:0 0 6px;color:#efe4c8}
#e1-fim .d{opacity:.65;margin-bottom:2.2vh}#e1-fim .h{margin:2vh 0 .6vh;font-size:16px;opacity:.6;letter-spacing:.08em}#e1-fim li{list-style:none}#e1-fim ul{padding:0;margin:0}
#e1-fim button{margin-top:3vh;font:500 18px "HC Oswald",sans-serif;letter-spacing:.08em;padding:9px 26px;background:#a81f18;border:1px solid #d1402f;color:#fff2d8;cursor:pointer}`,document.head.appendChild(he);let Bt=(d,P="")=>{let A=document.createElement("div");return A.id=d,A.innerHTML=P,document.body.appendChild(A),A},Vt=Bt("e1-mira"),xn=Bt("e1-acao"),Yt=Bt("e1-aviso"),Dn=Bt("e1-nome",'<div class="c"><div class="t">CART\xC3O DE PONTO N\xBA 411</div><div class="s">Escreva seu nome no cart\xE3o. Pode ser um apelido: \xE9 o que vai no crach\xE1.</div><div class="l"><span>NOME</span><div class="v"></div></div><div class="d">Enter confirma \xB7 Backspace apaga</div></div>'),Hn=Bt("e1-fim",'<div class="c"></div>'),tt=0,Tt=(d,P=2.6)=>{Yt.textContent=d,Yt.classList.add("on"),tt=P},Sn="",pn=(d,P,A)=>{let $=P?(d?`<span class="k">${d}</span>`:"")+`<span class="${A?"off":""}">${P}</span>`:"";$!==Sn&&(Sn=$,$&&(xn.innerHTML=$),xn.classList.toggle("on",!!$))},vn=(d,P,A=0,$=1.2)=>{let K=b();K&&K.som&&K.som(d,P?[P.x,P.z,-P.y]:null,{g:A,ref:$})},ee={min:-10,rodando:!1,comecou:!1,fim:!1,seg:0,segAc:0,trava:0,mao:null,ambas:null,lendo:0,lendoAlvo:0,cxDeitada:!1,zonas:{},lant:0,lantT:0,acoes:[],regrasT:0},wn=360,ft=()=>{let d=(ee.min%1440+1440)%1440;return[Math.floor(d/60),d%60]},Zt=mt(0,0,0),It=mt(0,0,0),Bn=new ae;function oi(){Zt.set(g.position.x,-g.position.z,g.position.y),g.getWorldDirection(Bn),It.set(Bn.x,-Bn.z,Bn.y).normalize()}function qt(d,P,A,$){F.copy(d).invert();let K=Zt.clone().applyMatrix4(F),ve=It.clone().transformDirection(F),Ne=mt(0,0,0).setFromMatrixScale(d),Je=[P,A,$],ht=-1e9,Gt=1e9,Ct=[K.x,K.y,K.z],bt=[ve.x,ve.y,ve.z];for(let zt=0;zt<3;zt++){if(Math.abs(bt[zt])<1e-9){if(Math.abs(Ct[zt])>Je[zt])return 1/0;continue}let an=(-Je[zt]-Ct[zt])/bt[zt],Xt=(Je[zt]-Ct[zt])/bt[zt];if(an>Xt&&([an,Xt]=[Xt,an]),ht=Math.max(ht,an),Gt=Math.min(Gt,Xt),ht>Gt)return 1/0}return Gt<0?1/0:mt(0,0,0).copy(ve).multiplyScalar(Math.max(ht,0)).applyMatrix4(d.clone().setPosition(0,0,0)).length()}function M(d){let P=Math.hypot(It.x,It.y);if(P<1e-4)return!1;let A=It.x/P,$=It.y/P,K=d*P-.14;for(let ve=.05;ve<K;ve+=ot*.8){let Ne=Zt.x+A*ve,Je=Zt.y+$*ve,ht=Math.floor((Je-Ve)/ot)*Ce+Math.floor((Ne-Pe)/ot);if(u[ht]===2)return!0}for(let ve of y){if(ve.t!=="swing"&&ve.t!=="lock"||(ve.o||0)>.12&&ve.t!=="lock")continue;let Ne=ve.p[0],Je=ve.p[1],ht=Ne+ve.L[0],Gt=Je+ve.L[1],Ct=A*K,bt=$*K,Pt=Ct*(Gt-Je)-bt*(ht-Ne);if(Math.abs(Pt)<1e-9)continue;let zt=((Ne-Zt.x)*(Gt-Je)-(Je-Zt.y)*(ht-Ne))/Pt,an=((Ne-Zt.x)*bt-(Je-Zt.y)*Ct)/Pt;if(zt>0&&zt<1&&an>=0&&an<=1)return!0}return!1}let z=(d,P,A)=>{let $=mt(...P).normalize(),K=mt(...A);K.addScaledVector($,-K.dot($)).normalize();let ve=mt(0,0,0).crossVectors($,K);return Le(mt(...d),$,K,ve)},pe=(d,P,A,$,K=.09)=>{let ve=mt(...P).normalize(),Ne=mt(...A).normalize(),Je=mt(...$).normalize(),ht=mt(...d).addScaledVector(ve,-K).addScaledVector(Je,-.085).addScaledVector(Ne,-.04);return z([ht.x,ht.y,ht.z],P,A)},j={cartao:pe([-.033,.03,0],[0,0,-1],[1,0,0],[0,1,0]),prancheta:pe([-Wt.w/2+.012,-.04,0],[0,0,-1],[1,0,0],[0,1,0]),pranchetaB:pe([0,Wt.h/2-.014,0],[0,0,1],[0,-1,0],[-1,0,0]),pranchetaF:pe([Wt.w/2-.012,-.02,0],[0,0,1],[-1,0,0],[0,1,0]),caixaE:z([-G.w/2-.016,-.075,-.016],[0,1,-.08],[.7,0,.7]),caixaD:z([G.w/2+.016,-.075,-.016],[0,1,-.08],[-.7,0,.7]),caixaEc:z([-G.w/2-.022,-.135,.048],[0,1,-.3],[.86,0,.5]),caixaDc:z([G.w/2+.022,-.135,.048],[0,1,-.3],[-.86,0,.5])},ue={};for(let d in j)ue[d]=j[d].clone().invert();let Oe=n.alvo;function rt(d,P,A,$,K,ve,Ne=0){let Je=Oe[d];Q.multiplyMatrices(P,A),Je.p.setFromMatrixPosition(Q),Je.f.setFromMatrixColumn(Q,0).normalize(),Je.n.setFromMatrixColumn(Q,1).normalize(),Je.pole.copy(K),Je.w=$,Je.curl=ve,Je.polegar=Ne}let ke=mt(0,0,0),qe=mt(0,0,0),pt=mt(0,0,1);function Ht(){ke.set(-Math.sin(c.yaw),Math.cos(c.yaw),0),qe.set(Math.cos(c.yaw),Math.sin(c.yaw),0)}function kt(d,P){let A=c.pit,$=mt(0,0,0).copy(ke).multiplyScalar(Math.cos(A)).addScaledVector(pt,Math.sin(A)),K=Zt.clone().addScaledVector(ke,.16).addScaledVector(qe,-.19).addScaledVector(pt,-.66),ve=Zt.clone().addScaledVector($,.235).addScaledVector(qe,.012).addScaledVector(pt,-.055),Ne=K.lerp(ve,d),Je=mt(0,0,0).copy(ke).multiplyScalar(-.35).addScaledVector(pt,.85).addScaledVector(qe,.3),ht=$.clone().negate().addScaledVector(pt,.2),Gt=Je.lerp(ht,d).normalize(),Ct=mt(0,0,0).copy(ke).multiplyScalar(.6).addScaledVector(pt,.4).lerp(pt.clone().addScaledVector($,-.2),d).normalize();return ye(Ne,Ct,Gt,P)}function At(d,P){let A=Cl(c.pit,-.9,.5),$=mt(0,0,0).copy(ke).multiplyScalar(Math.cos(A)).addScaledVector(pt,Math.sin(A)),K=Zt.clone().addScaledVector(ke,.1).addScaledVector(qe,-.25).addScaledVector(pt,-.86),ve=ye(K,pt.clone().addScaledVector(ke,.06),qe.clone().addScaledVector(ke,.12)),Ne=Zt.clone().addScaledVector($,.27).addScaledVector(pt,-.065).addScaledVector(qe,-.005),Je=ye(Ne,pt.clone().addScaledVector($,-.25*Math.cos(A)).normalize(),$.clone().negate().addScaledVector(pt,.18));return Me(ve,Je,ln(0,1,d),P)}function jt(d){let P=Cl(c.pit,-1,.6),A=P*.1,$=Zt.clone().addScaledVector(ke,.25+Math.max(0,-P)*.03).addScaledVector(pt,-.54+A),K=.52;for(let ve=.2;ve<.52;ve+=.03){let Ne=Zt.x+ke.x*ve,Je=Zt.y+ke.y*ve,ht=Math.floor((Je-Ve)/ot)*Ce+Math.floor((Ne-Pe)/ot);if(u[ht]===2){K=ve;break}}return $.addScaledVector(ke,-Math.max(0,.48-K)*.6),$.z+=Math.max(0,.48-K)*.3,Le($,qe.clone(),ke.clone(),pt.clone(),d)}let mn=(d,P)=>{for(let $=0;$<6.28;$+=.785){let K=d+Math.cos($)*.22,ve=P+Math.sin($)*.22,Ne=Math.floor((ve-Ve)/ot)*Ce+Math.floor((K-Pe)/ot);if(u[Ne])return!1}let A=Math.floor((P-Ve)/ot)*Ce+Math.floor((d-Pe)/ot);return!u[A]},gn=(d,P,A)=>d+Math.atan2(Math.sin(P-d),Math.cos(P-d))*A,rn=.2,dn=null,st=(d,P)=>{dn={passos:d,i:0,t:0,fim:P},d[0].ini&&d[0].ini()};function Vn(d){if(!dn)return;let P=dn.passos[dn.i];dn.t+=d;let A=Cl(dn.t/P.d,0,1);if(P.ate&&dn.t>(P.min||.12)&&P.ate()&&(A=1),P.f&&P.f(A,d),A>=1)if(P.fim&&P.fim(),dn.i++,dn.t=0,dn.i>=dn.passos.length){let $=dn.fim;dn=null,$&&$()}else{let $=dn.passos[dn.i];$.ini&&$.ini()}}function Ye(d){if(_[d])return;_[d]=ee.min||.001,m.push(d),H(),(ee.mao==="prancheta"||d==="ponto")&&vn("e1_lapis",Zt,-4,.8);let P=_t.find(A=>A.id===d);P&&d!=="saida"&&Tt("\u2713 "+P.curto,2.4)}let Fn=1.8,_n=d=>d.ob.M,kn=[];for(let d of $t)kn.push({ob:d.ob,dist:()=>d.onde==="mao"||d.onde==="relogio"?1/0:qt(_n(d),xt/2+.004,Ut/2,.006),txt:()=>ee.ambas?["","As m\xE3os est\xE3o ocupadas",!0]:ee.mao&&ee.mao!=="cartao"?["",d===le?"Pendure a prancheta antes":"A outra m\xE3o est\xE1 ocupada",!0]:ee.mao==="cartao"?["","Voc\xEA j\xE1 est\xE1 com um cart\xE3o",!0]:["E",d===le?"Pegar seu cart\xE3o":"Ler o cart\xE3o de "+d.rot],usa:()=>En(d)});let Gn=new ut().makeRotationZ(Math.PI/2).setPosition(Qe.p[0]+Qe.D/2,Qe.p[1],Qe.p[2]+(Qe.h0+Qe.H/2));kn.push({ob:null,dist:()=>qt(Gn,Qe.W/2+.01,Qe.D/2+.01,Qe.H/2+.02),txt:()=>ee.mao!=="cartao"||Lt!==le?["",ee.mao==="cartao"?"Este cart\xE3o n\xE3o \xE9 o seu":le.entrada==null?"Rel\xF3gio de ponto \xB7 pegue seu cart\xE3o":ee.min>=wn?"Rel\xF3gio de ponto \xB7 pegue seu cart\xE3o para sair":"Rel\xF3gio de ponto",!0]:le.entrada==null?["E","Bater o ponto \xB7 entrada"]:le.saida!=null?["","O turno j\xE1 foi fechado",!0]:ee.min<wn?["","Sa\xEDda s\xF3 \xE0s 6h \xB7 agora s\xE3o "+Be(ee.min),!0]:["E","Bater o ponto \xB7 sa\xEDda"],usa:()=>{ee.mao==="cartao"&&Lt===le&&(le.entrada==null||ee.min>=wn&&le.saida==null)&&Rn()}});for(let d of["folga","servico"]){let P=re[d],A=P.bolsos[0],$=P.bolsos[4],K=new ut().makeRotationZ(Math.PI/2).setPosition(A.p[0]+.015,P.y,(A.z+$.z)/2+.02);kn.push({ob:null,prio:-.05,dist:()=>ee.mao==="cartao"?qt(K,P.w/2+.01,.03,($.z-A.z)/2+.12):1/0,txt:()=>{let ve=Lt;return ve!==le?ve.onde0===d?["E","Devolver o cart\xE3o"]:["","Esse cart\xE3o fica no outro porta-cart\xF5es",!0]:d==="folga"?le.entrada==null||le.saida!=null?["E","Guardar em DE FOLGA"]:["","Voc\xEA est\xE1 em servi\xE7o",!0]:le.entrada!=null&&le.saida==null?["E","Guardar em EM SERVI\xC7O"]:["",le.entrada==null?"Bata o ponto antes":"O turno acabou",!0]},usa:()=>Kn(d)})}kn.push({ob:ne,dist:()=>ee.mao==="prancheta"||ee.ambas?1/0:qt(ne.M.clone().multiply(new ut().makeTranslation(0,0,.005)),Wt.w/2,Wt.h/2+.03,.02),txt:()=>ee.ambas?["","As m\xE3os est\xE3o ocupadas",!0]:ee.mao==="cartao"?["","Guarde o cart\xE3o antes",!0]:["E","Pegar a prancheta"],usa:()=>zn()}),kn.push({ob:null,dist:()=>ee.mao==="prancheta"&&!ee.ambas?Math.min(qt(new ut().makeRotationZ(Math.PI/2).setPosition(Re.x+.02,Re.y,Re.z-.16),.14,.06,.2),1/0):1/0,txt:()=>["E","Pendurar a prancheta"],usa:()=>Ls()}),kn.push({ob:C,dist:()=>ee.ambas==="caixa"||dn?1/0:qt(C.M.clone().multiply(new ut().makeTranslation(0,0,G.h/2)),G.w/2+.02,G.d/2+.02,G.h/2+.02),txt:()=>ee.mao==="cartao"?["","Guarde o cart\xE3o antes",!0]:["E","Pegar a caixa"],usa:()=>gt()});let An=null,Lt=null;function En(d){let P=d.ob.M.clone();Lt=d,d.onde0=d.onde,ce[d.onde][d.bolso]=0,d.onde="mao",ee.mao="cartao",ee.lendoAlvo=d===le?0:1,vn("e1_cartao_bolso",mt().setFromMatrixPosition(P),-2),st([{d:.32,f:A=>{rt("l",P,j.cartao,ln(0,1,A),me(),0,0)}},{d:.38,f:A=>{let $=kt(ee.lendo,F);Me(P,$,ln(0,1,A),d.ob.M),se(d.ob),rt("l",d.ob.M,j.cartao,1,me(),0,0)}}],()=>{d===le&&!J.apelido?Et():d===le&&!le.nome&&(le.nome=J.apelido,yt(le.tx,le))})}function Kn(d){let P=Lt,A=ce[d].findIndex(Ne=>!Ne);if(P!==le&&P.onde0===d&&!ce[d][P.bolso]&&(A=P.bolso),A<0){Tt("N\xE3o tem bolso livre");return}let $=P.ob.M.clone(),K=vt(d,A),ve=K.clone();ve.elements[14]+=.09,ee.trava=1,vn("e1_cartao_bolso",mt().setFromMatrixPosition(K),-2),st([{d:.36,f:Ne=>{Me($,ve,ln(0,1,Ne),P.ob.M),se(P.ob),rt("l",P.ob.M,j.cartao,1,me(),0,0)}},{d:.22,f:Ne=>{Me(ve,K,ln(0,1,Ne),P.ob.M),se(P.ob),rt("l",P.ob.M,j.cartao,1-ln(.5,1,Ne),me(),0,0)}}],()=>{P.onde=d,P.bolso=A,ce[d][A]=P,Lt=null,ee.mao=null,Oe.l.w=0,ee.trava=0,ee.lendo=ee.lendoAlvo=0,P===le&&d==="servico"&&Te("cartao_bolso","Guardou o cart\xE3o no bolso "+(A+1)+" de EM SERVI\xC7O")})}function Rn(){let d=le,P=d.ob.M.clone(),A=mt(...I.ponto_fenda.p),$=ye(mt(A.x,A.y,A.z+Ut/2+.012),mt(0,0,1),mt(1,0,0)),K=$.clone();K.elements[14]-=.075;let ve=K.clone();ve.elements[14]-=.012;let Ne=le.entrada!=null;ee.trava=1;let Je=Qe.p[0]+Qe.D+.36,ht=Qe.p[1]-.07,Gt=c.x,Ct=c.y,bt=c.yaw,Pt=c.pit,zt=mn(Je,ht),an=(Xt,Ln=0)=>rt("l",Xt,j.cartao,1,me(),Ln,0);st([{d:.55,f:Xt=>{if(zt){let Ln=ln(0,.8,Xt);c.x=ss(Gt,Je,Ln),c.y=ss(Ct,ht,Ln),c.yaw=gn(bt,Math.PI/2,Ln),c.pit=ss(Pt,-.25,Ln),Ht()}Me(P,$,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}},{d:.26,ini:()=>vn("e1_cartao_entra",A,-2),f:Xt=>{Me($,K,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}},{d:.3,ini:()=>{vn("e1_ponto",A,0,1.6),d.onde="relogio"},f:Xt=>{Me(K,ve,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}},{d:.4,ini:()=>{let Xt=Math.floor(Math.max(ee.min,-720)),Ln=d.reg[0]||(d.reg[0]={d:0});Ne?(Ln.s=Be(Xt),d.saida=Xt):(Ln.e=Be(Xt),Ln.ev=Xt>0,d.entrada=Xt),yt(d.tx,d)},f:Xt=>an(d.ob.M)},{d:.3,f:Xt=>{Me(ve,K,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}},{d:.26,ini:()=>vn("e1_cartao_sai",A,-3),f:Xt=>{Me(K,$,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}},{d:.45,f:Xt=>{let Ln=kt(0,F);Me($,Ln,ln(0,1,Xt),d.ob.M),se(d.ob),an(d.ob.M)}}],()=>{d.onde="mao",ee.trava=0,Ne?(Ye("saida"),Nt()):(Ye("ponto"),J.entradas=(J.entradas||0)+1,We(),Tt(d.entrada>0?"Entrada "+Be(d.entrada)+" \xB7 atrasado":"Entrada "+Be(d.entrada)))})}function zn(){let d=ne.M.clone(),P=d.elements[14]<kr+.9,A=mt(0,0,0).setFromMatrixPosition(d);ee.pranchetaBraco=!1,ee.mao="prancheta",ee.lendo=0,ee.lendoAlvo=0,ee.trava=1,vn("e1_prancheta_pega",A,-2);let $=c.pit;st([{d:P?.6:.34,f:K=>{P&&(c.crx=ln(0,.8,K),Oe.dobra=.85*ln(.1,.9,K),c.pit=ss($,-.9,ln(0,1,K)*.5)),rt("l",d,j.prancheta,ln(.1,1,K),me(),0,0)}},{d:P?.6:.45,f:K=>{let ve=At(ee.lendo,F);Me(d,ve,ln(0,1,K),ne.M),se(ne),rt("l",ne.M,Me(j.prancheta,te(),ln(.2,1,K),In),1,me(),0,0),P&&(c.crx=1-ln(.2,1,K),Oe.dobra=.85*(1-ln(0,.8,K)))}}],()=>{ee.trava=0,c.crx=0,Oe.dobra=0,ee.leuPrancheta||Tt("Q ou bot\xE3o direito: ler a prancheta",4)})}let In=new ut;function Qn(d){let P=n.B.spine_03,A=n.Rq[P],$=n.Pg[P],K=mt(0,-1,.35).normalize().applyQuaternion(A),ve=mt(.06,.35,1).normalize().applyQuaternion(A),Ne=mt(0,0,0).crossVectors(K,ve).normalize();ve.crossVectors(Ne,K);let Je=mt(.17,-.085,-.09).applyQuaternion(A).add($);return Le(Je,K,ve,Ne,d||new ut)}let yi=()=>{let d=n.Pg[n.B.hand_l],P=n.Pg[n.B.hand_r];return d.distanceTo(Oe.l.p)<.035&&P.distanceTo(Oe.r.p)<.035},ii=d=>mt(0,0,0).copy(qe).multiplyScalar(d?-.12:-.55).addScaledVector(pt,-.8).addScaledVector(ke,d?-.35:-.25);function Ls(){let d=ne.M.clone(),P=Fe();ee.trava=1,ee.lendoAlvo=0,st([{d:.5,f:A=>{Me(d,P,ln(0,1,A),ne.M),se(ne),rt("l",ne.M,te(),1-ln(.7,1,A),me(),0,0)}}],()=>{ee.mao=null,Oe.l.w=0,ee.trava=0,ee.lendo=0,vn("e1_prancheta_pendura",Re,-2),Te("prancheta","Pendurou a prancheta de volta")})}let te=()=>(Q.copy(j.pranchetaB),Me(j.pranchetaB,j.prancheta,ln(.15,.85,ee.lendo),Ie)),Ie=new ut,me=()=>mt(0,0,0).copy(qe).multiplyScalar(-.55).addScaledVector(pt,-.8).addScaledVector(ke,-.2),at=()=>mt(0,0,0).copy(qe).multiplyScalar(.55).addScaledVector(pt,-.8).addScaledVector(ke,-.2);function gt(){if(ee.mao==="cartao"){Tt("Guarde o cart\xE3o antes");return}let d=ee.mao==="prancheta";ee.lendoAlvo=0,Tt(d?"Prancheta debaixo do bra\xE7o. Sem lanterna com as duas m\xE3os ocupadas.":"Sem lanterna com as duas m\xE3os ocupadas.",3.4),ee.trava=1,ee.ambas="caixa",wt=v.flash,v.flash=0,n.lanterna(!1),ge("caixa");let P=mt(0,0,0).setFromMatrixPosition(C.M),A=mt(0,0,0).setFromMatrixColumn(C.M,1);A.z=0,A.normalize();let $=(c.x-P.x)*A.x+(c.y-P.y)*A.y>0?A.clone():A.clone().negate(),K=mt(P.x+$.x*rn,P.y+$.y*rn,0);mn(K.x,K.y)||($.negate(),K.set(P.x+$.x*rn,P.y+$.y*rn,0),mn(K.x,K.y)||($.set(c.x-P.x,c.y-P.y,0).normalize(),K.set(P.x+$.x*rn,P.y+$.y*rn,0),mn(K.x,K.y)||K.set(c.x,c.y,0)));let ve=Math.atan2($.x,-$.y),Ne=Math.cos(ve),Je=Math.sin(ve);C.M.elements[0]*Ne+C.M.elements[1]*Je<0&&(C.M.multiply(new ut().makeRotationZ(Math.PI)),se(C));let ht=C.M.clone(),Gt=c.pit,Ct=c.x,bt=c.y,Pt=c.yaw,zt=[];if(d){let an=null;zt.push({d:.55,ini:()=>{an=ne.M.clone(),ee.lendo=0},f:Xt=>{let Ln=Qn(F);Me(an,Ln,ln(0,1,Xt),ne.M),se(ne),rt("l",ne.M,Me(te(),j.pranchetaF,ln(0,.6,Xt),In),1,ii(!0),0,0)}}),zt.push({d:.22,ini:()=>{ee.mao=null,ee.pranchetaBraco=!0,vn("e1_papel",Zt,-10,.6)},f:Xt=>{rt("l",Qn(F),j.pranchetaF,1-ln(0,1,Xt),ii(!0),0,0)}})}zt.push({d:.7,ini:()=>{Gt=c.pit,Ct=c.x,bt=c.y,Pt=c.yaw,ee.mao=null},f:an=>{let Xt=ln(0,.75,an);c.x=ss(Ct,K.x,Xt),c.y=ss(bt,K.y,Xt),c.yaw=gn(Pt,ve,Xt),Ht(),c.crx=ln(.1,1,an),Oe.dobra=ln(.2,1,an)*1.75,c.pit=ss(Gt,-.95,ln(0,1,an)*.7),k(ht,ln(.45,1,an),1,ee.pranchetaBraco)}}),zt.push({d:.6,min:.15,ate:yi,f:an=>k(ht,1,1,ee.pranchetaBraco),fim:()=>vn("e1_caixa_pega",mt(0,0,0).setFromMatrixPosition(ht),-1)}),zt.push({d:.7,ini:()=>{ee.caixaSegue=!0},f:an=>{let Xt=jt(F);Me(ht,Xt,ln(0,1,an),C.M),se(C),c.crx=1-ln(.25,1,an),Oe.dobra=1.75*(1-ln(0,.85,an)),c.pit=ss(c.pit,-.35,.04),k(C.M,1,1-ln(0,.35,an),ee.pranchetaBraco)}}),st(zt,()=>{ee.trava=0,c.crx=0,Oe.dobra=0,C.chao=null,ee.caixaSegue=!0,Te("caixa_pega","Pegou a caixa \xE0s "+Be(ee.min))})}let wt=0,fn=new ut,R=new ut,N=new ut,xe=new ut;function k(d,P,A=0,$=!1){let K=A>0?Me(j.caixaE,j.caixaEc,A,fn):j.caixaE,ve=A>0?Me(j.caixaD,j.caixaDc,A,R):j.caixaD;N.copy(K),xe.copy(ve),rt("l",d,K,P,$?ii(!0):mt(0,0,0).copy(qe).multiplyScalar(-.55).addScaledVector(pt,-.75).addScaledVector(ke,-.25),.55,0),rt("r",d,ve,P,mt(0,0,0).copy(qe).multiplyScalar(.55).addScaledVector(pt,-.75).addScaledVector(ke,-.25),.55,0)}function Ee(){let d=Zt.x+ke.x*rn,P=Zt.y+ke.y*rn;if(It.z<-.12){let Pt=(Zt.z-kr)/-It.z,zt=It.x*Pt,an=It.y*Pt,Xt=Math.hypot(zt,an);Xt>.35&&Xt<1.3&&(d=Zt.x+zt,P=Zt.y+an)}let A=c.yaw;if(!be(d,P,A,G.w/2+.02,G.d/2+.02)){Tt("N\xE3o cabe aqui");return}let $=d-ke.x*rn,K=P-ke.y*rn;if(!mn($,K)){$=c.x,K=c.y;let Pt=Math.hypot(d-$,P-K);if(Pt<.42||Pt>.75){Tt("Chegue mais perto");return}}let ve=C.M.clone(),Ne=Ae(d,P,A),Je=c.pit,ht=c.x,Gt=c.y;ee.trava=1;let Ct=ee.pranchetaBraco,bt=[{d:.8,f:Pt=>{ee.caixaSegue=Pt<.82;let zt=ln(0,.6,Pt);c.x=ss(ht,$,zt),c.y=ss(Gt,K,zt),Ht(),c.crx=ln(0,.8,Pt),Oe.dobra=1.75*ln(.1,.9,Pt),c.pit=ss(Je,-.9,ln(0,1,Pt)*.6);let an=jt(Q),Xt=Me(ve,an,1-ln(0,.3,Pt));Me(Xt,Ne,ln(.2,1,Pt),C.M),se(C),k(C.M,1,ln(.6,1,Pt),Ct)}},{d:.16,ini:()=>{ee.caixaSegue=!1,C.M.copy(Ne),se(C),vn("e1_caixa_poe",mt(d,P,kr+.1),0),_e(d,P,A,G.w/2,G.d/2,2,"caixa"),C.chao={x:d,y:P,yaw:A}},f:Pt=>k(C.M,1,1,Ct)},{d:.55,f:Pt=>{k(C.M,1-ln(0,.6,Pt),1,Ct),c.crx=1-ln(.25,1,Pt),Oe.dobra=1.75*(1-ln(0,.85,Pt))}}];if(Ct){let Pt=null;bt.push({d:.25,ini:()=>{Pt=Qn()},f:zt=>rt("l",Qn(F),j.pranchetaF,ln(0,1,zt),ii(!0),0,0)}),bt.push({d:.5,ini:()=>{ee.pranchetaBraco=!1,Pt=Qn(),vn("e1_papel",Zt,-10,.6)},f:zt=>{let an=At(0,F);Me(Pt,an,ln(0,1,zt),ne.M),se(ne),rt("l",ne.M,Me(j.pranchetaF,te(),ln(.3,1,zt),In),1,me(),0,0)}})}st(bt,()=>{ee.trava=0,c.crx=0,Oe.dobra=0,Oe.r.w=0,ee.ambas=null,v.flash=wt,n.lanterna(!0),Ct?(ee.mao="prancheta",ee.pranchetaBraco=!1):Oe.l.w=0;let Pt=d>-6.6&&d<-3&&P>3.6&&P<11.8;Te("caixa","Deixou a caixa "+(Pt?"no corredor 3":"longe do corredor 3")+", "+Xe(d,P,A)),Pt&&Ye("caixa")})}let Xe=(d,P,A)=>{let $=(A%(Math.PI*2)+Math.PI*2)%(Math.PI*2);return(Math.min(Math.abs(Math.sin($)),Math.abs(Math.cos($)))<.17?"alinhada":"torta")+(Math.abs(Math.sin($))>.7?", com a etiqueta para a g\xF4ndola":", com a etiqueta para o fundo da loja")};function Te(d,P){let A=ee.acoes.findIndex(K=>K.tipo===d),$={tipo:d,txt:P,min:Math.round(ee.min)};A>=0?ee.acoes[A]=$:ee.acoes.push($)}let we=!1,je="";function Et(){we=!0,je="",Dn.classList.add("on"),Ze(),ee.trava=2,ee.lendoAlvo=1}function Ze(){Dn.querySelector(".v").innerHTML=je.replace(/[<>&]/g,"")+"<i></i>"}function $e(){we=!1,Dn.classList.remove("on"),ee.trava=0,ee.lendoAlvo=0;let d=je.trim().replace(/\s+/g," ");J.apelido=d,We(),le.nome=d,yt(le.tx,le),H(),nn(d),vn("e1_escreve",Zt,-6,.6)}function Nt(){ee.fim=!0;let d=null,P=0;for(let $ in ee.zonas)ee.zonas[$]>P&&(P=ee.zonas[$],d=$);let A={data:"1994-11-14",noite:1,entrada:le.entrada,saida:le.saida,ordem:m.slice(),acoes:ee.acoes.slice(-3),zonas:Object.fromEntries(Object.entries(ee.zonas).map(([$,K])=>[$,Math.round(K)])),zonaConfortavel:d,lanterna:ee.lantT>0?Math.round(ee.lant/ee.lantT*100):0,caixa:C.chao};(J.turnos||(J.turnos=[])).push(A),J.turnos.length>12&&J.turnos.shift(),We(),setTimeout(()=>{let $={loja:"no sal\xE3o",fundos:"no corredor dos fundos",estoque:"no estoque",camara:"na c\xE2mara fria",escritorio:"no escrit\xF3rio",banheiro:"no banheiro",fora:"no p\xE1tio das bombas"},K=_t.map(Ne=>`<li>${_[Ne.id]?"\u2713":"\u2717"}&nbsp; ${Ne.txt}</li>`).join(""),ve=A.acoes.map(Ne=>`<li>\xB7 ${Ne.txt}</li>`).join("")+(d?`<li>\xB7 Ficou mais tempo ${$[d]||d}</li>`:"");Hn.querySelector(".c").innerHTML=`<h2>FIM DO TURNO</h2><div class="d">Segunda, 14 de novembro de 1994 \xB7 ${J.apelido||""}</div><div>Entrada ${Be(le.entrada)} &nbsp;\xB7&nbsp; Sa\xEDda ${Be(le.saida)}</div><div class="h">TAREFAS</div><ul>${K}</ul><div class="h">O POSTO GUARDOU</div><ul>${ve}</ul><button id="e1-volta">Voltar ao menu</button>`,Hn.classList.add("on"),document.exitPointerLock&&document.exitPointerLock(),Hn.querySelector("#e1-volta").onclick=()=>{Hn.classList.remove("on"),Dt(),i.menu&&i.menu()}},2600)}function Dt(){dn=null,n.lanterna(!0),ee.pranchetaBraco=!1,ee.caixaSegue=!1,ee.min=-10,ee.rodando=!1,ee.comecou=!1,ee.fim=!1,ee.trava=0,ee.mao=null,ee.ambas=null,ee.lendo=ee.lendoAlvo=0,ee.zonas={},ee.lant=ee.lantT=0,ee.acoes=[],ee.regrasT=0;for(let d in _)delete _[d];m.length=0,Lt=null,Oe.l.w=Oe.r.w=0,Oe.dobra=0,c.crx=0,ce.folga.fill(0),ce.servico.fill(0);for(let d of $t)d===le?(d.onde="folga",d.bolso=3,d.reg=[],d.entrada=d.saida=null,d.nome=J.apelido||""):d.onde=d.onde0||d.onde,ce[d.onde][d.bolso]=d,vt(d.onde,d.bolso,d.ob.M),se(d.ob),yt(d.tx,d);Fe(ne.M),se(ne),ge("caixa"),Ae(ie.x,ie.y,ie.yaw,C.M),se(C),C.chao={...ie},_e(ie.x,ie.y,ie.yaw,G.w/2,G.d/2,2,"caixa"),H()}function en(d){if(!ee.comecou){if(ee.comecou=!0,ee.rodando=!0,d){p([4.22,22.62],[4.05,18.6,1.62]);let P=b();P&&P.latch&&P.latch([4.2,1.2,-23.25],"saida")}Tt(J.apelido?"Noite 1. Bata o ponto, "+J.apelido+".":"Noite 1. Bata o ponto.",4.5)}}function Ot(d){return we?(d.preventDefault&&d.preventDefault(),d.repeat&&d.code!=="Backspace"?!0:d.code==="Enter"||d.code==="NumpadEnter"?(je.trim().length>=2?$e():Dn.querySelector(".d").textContent="Pelo menos duas letras \xB7 Enter confirma",!0):d.code==="Backspace"?(je=je.slice(0,-1),Ze(),!0):d.code==="Escape"?!1:(d.key&&d.key.length===1&&/[\p{L}\p{N} .'-]/u.test(d.key)&&je.length<14&&(je+=d.key,Ze(),vn("e1_escreve",Zt,-8,.6)),!0)):ee.fim?d.code!=="Escape":d.code==="KeyE"&&!d.repeat?(ei(),!0):d.code==="KeyQ"&&!d.repeat?(ee.mao==="prancheta"&&!ee.ambas?(ee.lendoAlvo=ee.lendoAlvo>.5?0:1,ee.lendoAlvo&&(vn("e1_papel",Zt,-6,.6),ee.leuPrancheta=!0)):ee.mao==="cartao"&&(ee.lendoAlvo=ee.lendoAlvo>.5?0:1),!0):d.code==="KeyF"&&ee.ambas?(Tt("As duas m\xE3os est\xE3o na caixa"),!0):d.code==="F2"?(d.preventDefault&&d.preventDefault(),ee.comecou&&!ee.fim&&(ee.min=Math.min(wn,ee.min+60),Tt("[teste] rel\xF3gio adiantado: "+Be(ee.min))),!0):!1}function li(d,P){return d===2?(ee.mao==="prancheta"&&!ee.ambas?(ee.lendoAlvo=P?1:0,P&&(vn("e1_papel",Zt,-6,.6),ee.leuPrancheta=!0)):ee.mao==="cartao"&&P&&(ee.lendoAlvo=ee.lendoAlvo>.5?0:1),!0):!1}function ei(){if(!(dn||ee.trava)){if(ee.ambas==="caixa"){Ee();return}if(An){let[d,P,A]=An.txt();d&&!A?An.usa():P&&Tt(P,1.8);return}}}let un=0,Tn=-1,ti=(d,P)=>Math.abs(d)<13.05&&P>0&&P<23.25?P<15.05?"loja":d<-11||d<3.2&&P>20.1?"estoque":d<3.2?"camara":d>5.3&&P>19.1?"escritorio":d>5.3?"banheiro":"fundos":"fora";function Zn(d,P){if(oi(),Ht(),un+=d,tt>0&&(tt-=d,tt<=0&&Yt.classList.remove("on")),ee.rodando&&P&&!ee.fim){ee.min=Math.min(wn,ee.min+d*.3);let Je=ti(c.x,c.y);ee.zonas[Je]=(ee.zonas[Je]||0)+d,ee.lantT+=d,v.flash&&(ee.lant+=d)}let[A,$]=ft(),K=Math.floor(performance.now()/1e3)%60;if(K!==Tn){Tn=K;let Je=Math.hypot(c.x-it.p[0],c.y-it.p[1]);P&&Je<9&&vn("e1_tic",mt(...it.p),-4-Je*1.5,1.4)}for(let Je of Ke)Ue(Je,A,$,K);if(P&&!_.regras&&ee.comecou)for(let Je of[[5.235,18.6,kr+1.54],[12.97,1.75,kr+1.58]]){let ht=Je[0]-Zt.x,Gt=Je[1]-Zt.y,Ct=Je[2]-Zt.z,bt=Math.hypot(ht,Gt,Ct);if(bt<1.7&&(ht*It.x+Gt*It.y+Ct*It.z)/bt>.93&&!M(bt)){ee.regrasT+=d,ee.regrasT>3&&Ye("regras");break}}ee.lendo+=(ee.lendoAlvo-ee.lendo)*Md(ee.lendoAlvo>ee.lendo?6.5:7.5,d),Vn(d),dn||(ee.mao==="cartao"&&Lt?(kt(ee.lendo,Lt.ob.M),se(Lt.ob),rt("l",Lt.ob.M,j.cartao,1,me(),0,0)):ee.mao==="prancheta"&&!ee.ambas&&(At(ee.lendo,ne.M),se(ne),rt("l",ne.M,te(),1,me(),0,0)),ee.ambas==="caixa"?(jt(C.M),se(C),k(C.M,1,0,ee.pranchetaBraco)):ee.mao||(Oe.l.w=0,Oe.r.w=0),ee.ambas!=="caixa"&&(Oe.r.w=0)),An=null;let ve=Fn;if(P&&!dn&&!ee.trava&&!ee.fim)for(let Je of kn){let ht=Je.dist();ht+(Je.prio||0)<ve&&!M(ht)&&(ve=ht+(Je.prio||0),An=Je)}let Ne=null;ee.ambas==="caixa"&&!dn?Ne=["E","P\xF4r a caixa no ch\xE3o"]:An&&(Ne=An.txt()),Ne&&P?pn(Ne[0],Ne[1],Ne[2]):pn(null,null),Vt.classList.toggle("on",!!An&&P),Vt.classList.toggle("perto",!!An&&!(Ne&&Ne[2]));for(let Je of O)Je.alvoReal=An&&An.ob===Je?1:0,Je.real+=(Je.alvoReal-Je.real)*Md(10,d),Je.R.value=Je.real*(.75+.25*Math.sin(un*4.2))}let Un=null;function Ci(){if(!window.__eixos){Un&&(Un.visible=!1);return}if(!Un){let K=new Xn;K.setAttribute("position",new On(new Float32Array(96),3)),K.setAttribute("color",new On(new Float32Array(96),3)),Un=new sa(K,new Ir({vertexColors:!0,depthTest:!1,transparent:!0})),Un.frustumCulled=!1,Un.renderOrder=999,r&&a.int.add(Un)}Un.visible=!0;let d=Un.geometry.attributes.position.array,P=Un.geometry.attributes.color.array,A=0,$=(K,ve,Ne)=>{for(let Je of[K,ve])d[A*3]=Je.x,d[A*3+1]=Je.z,d[A*3+2]=-Je.y,P[A*3]=Ne[0],P[A*3+1]=Ne[1],P[A*3+2]=Ne[2],A++};for(let K of["l","r"]){let ve=n.maoM(K,new ut),Ne=mt(0,0,0).setFromMatrixPosition(ve),Je=mt(0,0,0).setFromMatrixColumn(ve,0),ht=mt(0,0,0).setFromMatrixColumn(ve,1),Gt=K==="l"?mt(0,0,0).crossVectors(ht,Je):mt(0,0,0).crossVectors(Je,ht);$(Ne,Ne.clone().addScaledVector(Je,.09),[0,1,0]),$(Ne,Ne.clone().addScaledVector(ht,.06),[1,0,0]),$(Ne,Ne.clone().addScaledVector(Gt,.05),[0,.4,1]);let Ct=Oe[K];Ct.w>.01?($(Ct.p,Ct.p.clone().addScaledVector(Ct.n,.05),[1,1,0]),$(Ct.p,Ne,[1,1,1])):($(Ne,Ne,[0,0,0]),$(Ne,Ne,[0,0,0]))}for(;A<32;)d[A*3]=d[A*3+1]=d[A*3+2]=0,A++;Un.geometry.attributes.position.needsUpdate=!0,Un.geometry.attributes.color.needsUpdate=!0}function rs(){if(Ci(),ee.pranchetaBraco&&(Qn(ne.M),se(ne)),ee.ambas==="caixa"&&ee.caixaSegue&&n.E.mw.l>.95&&n.E.mw.r>.95){let d=n.maoM("l",new ut).multiply(Q.copy(N).invert()),P=n.maoM("r",new ut).multiply(Q.copy(xe).invert());Me(d,P,.5,C.M),se(C)}dn||(ee.mao==="cartao"&&Lt&&Oe.l.w>.99&&n.E.mw.l>.97?(n.maoM("l",F).multiply(ue.cartao),Lt.ob.M.copy(F),se(Lt.ob)):ee.mao==="prancheta"&&!ee.ambas&&n.E.mw.l>.97&&(n.maoM("l",F).multiply(Q.copy(te()).invert()),ne.M.copy(F),se(ne)))}function ur(d){we&&Dn.classList.toggle("on",!d),d&&(pn(null,null),Vt.classList.remove("on"))}{let d=document.querySelector("#sub");d&&(d.textContent="Noite 1 \xB7 Segunda, 14 de novembro de 1994")}return{passo:Zn,depois:rs,tecla:Ot,botao:li,comeca:en,pausa:ur,reinicia:Dt,S:ee,get trava(){return ee.trava||we},get carrega(){return!!ee.ambas},feito:_,salvo:J,cracha:nn,PESS:$t,caixa:C,prancheta:ne,COISAS:kn,poeCaixa:Ee,pegaCaixa:gt,get alvo(){return An}}}var ri=i=>document.querySelector(i),Ps=(i,e)=>(ri("#bar i").style.width=(e*100|0)+"%",ri("#lt").textContent=i,new Promise(t=>setTimeout(t,16)));async function Is(i){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async function ax(i){return new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+i)).arrayBuffer())}var ox=location.hash.includes("teste");(async()=>{await Ps("Abrindo o cen\xE1rio",.03);let i=ri("#dados"),e=window.__DADOS?window.__DADOS:await ax(i.textContent.trim());i&&i.remove();let t=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+t))),s=4+t,r=R=>{let N=n.blobs[R];return e.subarray(s+N[0],s+N[0]+N[1])},a=n.meta,o=ri("#c"),l;try{l=new Tl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch{ri("#lt").textContent="Seu navegador n\xE3o conseguiu ligar a placa de v\xEDdeo (WebGL 2). Ative a acelera\xE7\xE3o de hardware e recarregue.";return}l.autoClear=!1,l.outputColorSpace=tr,l.toneMapping=Xi,l.info.autoReset=!1;let c=l.getContext(),h=Math.min(8,l.capabilities.getMaxAnisotropy()),g={},u=Object.keys(n.tex),x=0;async function y(R){let N=n.tex[R],xe=await createImageBitmap(new Blob([r("t:"+R)],{type:"image/webp"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),k=new gi(xe);k.flipY=!1,k.wrapS=k.wrapT=N.r?er:Fi,k.colorSpace=N.s?ui:ts,k.generateMipmaps=!N.lm,k.minFilter=N.lm?ni:_i,k.magFilter=ni,k.anisotropy=N.lm?1:h,k.needsUpdate=!0,g[R]=k,l.initTexture(k),xe.close&&xe.close(),x++,x%4===0&&await Ps("Carregando texturas",.05+.5*x/u.length)}for(let R=0;R<u.length;R+=4)await Promise.all(u.slice(R,R+4).map(y));function b(R){let N=v[R],xe=new nr(N.d,N.n[0],N.n[1],N.n[2]);return xe.format=Bi,xe.type=Si,xe.minFilter=xe.magFilter=ni,xe.wrapS=xe.wrapT=xe.wrapR=Fi,xe.unpackAlignment=1,xe.needsUpdate=!0,xe}let v={};for(let R of["extA","extB","intA","intB","extD","intD"])v[R]={d:await Is(r("v:"+R)),n:n.vol[R.slice(0,3)].n};let p=64,S=new Uint8Array(p**3);{let R=[],N=1234567,xe=()=>(N=N*1664525+1013904223>>>0,N/4294967296);for(let Te of[8,16,32]){let we=new Float32Array(Te**3);for(let je=0;je<we.length;je++)we[je]=xe();R.push([Te,we])}let k=Te=>Te*Te*(3-2*Te),Ee=(Te,we,je,Et,Ze)=>{je=je*Te/p,Et=Et*Te/p,Ze=Ze*Te/p;let $e=je|0,Nt=Et|0,Dt=Ze|0,en=k(je-$e),Ot=k(Et-Nt),li=k(Ze-Dt),ei=($e+1)%Te,un=(Nt+1)%Te,Tn=(Dt+1)%Te,ti=(Un,Ci,rs)=>we[Un+Te*(Ci+Te*rs)],Zn=(Un,Ci,rs)=>Un+(Ci-Un)*rs;return Zn(Zn(Zn(ti($e,Nt,Dt),ti(ei,Nt,Dt),en),Zn(ti($e,un,Dt),ti(ei,un,Dt),en),Ot),Zn(Zn(ti($e,Nt,Tn),ti(ei,Nt,Tn),en),Zn(ti($e,un,Tn),ti(ei,un,Tn),en),Ot),li)},Xe=0;for(let Te=0;Te<p;Te++)for(let we=0;we<p;we++)for(let je=0;je<p;je++){let Et=Ee(...R[0],je,we,Te)*.58+Ee(...R[1],je,we,Te)*.28+Ee(...R[2],je,we,Te)*.14;S[Xe++]=Math.max(0,Math.min(255,((Et-.5)*1.75+.5)*255))}}let I=new nr(S,p,p,p);I.format=pa,I.type=Si,I.minFilter=_i,I.magFilter=ni,I.generateMipmaps=!0,I.wrapS=I.wrapT=I.wrapR=er,I.unpackAlignment=1,I.needsUpdate=!0;let w=R=>new Ys(R,{type:Ai,generateMipmaps:!0,minFilter:_i,magFilter:ni}),L=new ir(new Uint8Array([0,0,0,255]),1,1);L.needsUpdate=!0;let T=new Ys(4).texture,f=w(256),E=w(256),q=w(128),O=new pi(2048,2048,{depthTexture:new Wi(2048,2048,Ii)});O.depthTexture.minFilter=O.depthTexture.magFilter=$n;let B=n.vol.ext,X=n.vol.int,F=R=>new tn(...R),Q=R=>new ae(...R),D=R=>({value:R}),V={uT:D(0),uFe:D(1),uFi:D(1),uCam:D(new ae),vExtA:D(b("extA")),vExtB:D(b("extB")),vIntA:D(b("intA")),vIntB:D(b("intB")),vDirE:D(b("extD")),vDirI:D(b("intD")),uNoise:D(I),uVE:D(F([...B.o,B.h])),uVI:D(F([...X.o,X.h])),uVEn:D(Q(B.n)),uVIn:D(Q(X.n)),uVS:D(F([B.sA,B.sB,X.sA,X.sB])),uFlash:D(new tn),uFlashP:D(new ae),uFlashD:D(new ae(0,0,-1)),uFlashM:D(new ut),uFlashT:D(O.depthTexture),uCI:D(new ut),uFM:D(new ut),uSM:D(new ut),uLz:D(new tn),uSK:D(new tn),uSP:D(new ae(8,5.08,10)),uPes:D(new tn(-999,0,-999,0)),uSol:D(new tn),uRef:D(null),eA:D(f.texture),eB:D(E.texture),eC:D(q.texture),uEnv:D(0),uRefl:D(0),uClip:D(new tn(0,0,0,1)),uRes:D(new Jt(1,1)),uSimple:D(0),uPlane:D(new tn(0,1,0,0)),uMir:D(0),uCamB:D(new ae),uPej:D(new tn(-999,0,-999,0)),uHerT:D(null),uHerP:D(new tn)},Y=(R,N,xe,k={})=>new mi({glslVersion:ns,vertexShader:R,fragmentShader:N,uniforms:{...V,...xe},side:vi,...k}),oe=new ki;oe.matrixWorldAutoUpdate=!0;let Z={ext:new Yn,int:new Yn,boh:new Yn,dyn:new Yn};for(let R of Object.values(Z))oe.add(R);let se=[0,1,2,3].map(()=>new pi(288,216,{type:Ai,depthBuffer:!0}));await Ps("Montando a loja",.6);let Le={};function ye(R,N,xe){let k=R+"|"+N+"|"+xe;if(Le[k])return Le[k];let Ee=n.mat[R]||{},Xe={},Te=0;N==="V"&&(Xe.VLIT=1),N==="N"&&(Xe.INST=1,Te=1);let we={uPB:D(Q([Ee.r??.5,Ee.m??0,Ee.n??1])),uDet:D(F(Ee.dt||[1,0,0,1])),det:D(g.det),detn:D(g.detn),rust:D(g.rust),uGain:D(Ee.g??1),uExtSet:D(xe?1:0),uLm:D(new Jt(n.lm[N+"A"]||1,n.lm[N+"B"]||1))};Ee.t&&(Xe.MAP=1,we.map=D(g[Ee.t])),Ee.nt&&(Xe.NMAP=1,we.nmap=D(g[Ee.nt])),Ee.a&&(Xe.ARM=1,we.arm=D(g[Ee.a])),Ee.d&&(Xe.DESAT=1),Te?(we.uPr=D(J),we.uPs=D(new Jt(n.inst.sA,n.inst.sB)),we.uHt=D(new Jt(0,1))):N!=="V"&&(we.lmA=D(g["lm_"+N+"A"]),we.lmB=D(g["lm_"+N+"B"]));for(let Et of Ee.f||[]){let[Ze,$e]=Et.split("=");Xe[Ze]=$e||1}R.startsWith("cctv")&&(Xe.EMIT=1,Xe.MAP=1,Xe.CCTV=1,we.map=D(se[+R[4]].texture));let je;return R==="decal"?je=Y(Qc,Jh,{map:D(g.decal)},{defines:{VLIT:1},transparent:!0,depthWrite:!1,blending:Pi,blendEquation:As,blendSrc:Fo,blendDst:Oi,blendSrcAlpha:Oi,blendDstAlpha:si,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}):je=Y(Qc,$h,we,{defines:Xe,transparent:!!Xe.ALPHA,depthWrite:!Xe.ALPHA}),Le[k]=je}let Me=await Is(r("i:p")),J=new ir(Me,1024,Me.length/4096);J.minFilter=J.magFilter=$n,J.needsUpdate=!0;let We={},De=[],Ge=0;for(let R=0;R<n.mesh.length;R++){let N=n.mesh[R],xe=await Is(r("m:"+R)),k=N.nv,Ee=N.ni,Xe=0,Te=(Ze,$e)=>{let Nt=new Ze(xe.buffer,xe.byteOffset+Xe,$e);return Xe+=Nt.byteLength,Xe=Xe+3&-4,Nt},we=new Xn;we.setAttribute("position",new Ft(Te(Float32Array,k*3),3)),we.setAttribute("uv",new Ft(Te(Float32Array,k*2),2)),we.setAttribute("aN",new Ft(Te(Int8Array,k*4),4,!0)),we.setAttribute("aC",new Ft(Te(Uint8Array,k*4),4,!0)),N.l==="V"?(we.setAttribute("aLa",new Ft(Te(Uint8Array,k*4),4,!0)),we.setAttribute("aLb",new Ft(Te(Uint8Array,k*4),4,!0))):we.setAttribute("aU2",new Ft(Te(Uint16Array,k*2),2,!0)),we.setIndex(new Ft(Te(Uint32Array,Ee),1)),we.computeBoundingSphere(),Ge+=Ee/3;let je=new bn(we,ye(N.m,N.l,N.z==="ext"));N.m.startsWith("cctv")&&De.push(je),je.matrixAutoUpdate=!1;let Et=N.m==="decal"||je.material.transparent;if(je.renderOrder=N.m==="decal"?2:Et?6:0,Et&&je.layers.set(1),N.z.startsWith("dyn:")){let Ze=N.z.slice(4);(We[Ze]=We[Ze]||new Yn).add(je)}else Z[N.z].add(je),N.room&&(je.userData.room=N.room);R%6===0&&await Ps("Montando a loja",.6+.22*R/n.mesh.length)}let Be=await pd({H:n,gun:Is,blob:r,scene:oe,material:ye,u:D});Ge+=Be.tri;let yt=Y(jc,eu,{},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}),Kt=Y(jc,eu,{},{});function xt(R,N){let xe=[],k=[],Ee=[],Xe=[],Te=[];for(let Et of R){let Ze=Et.o,$e=Et.u,Nt=Et.v,Dt=[$e[1]*Nt[2]-$e[2]*Nt[1],$e[2]*Nt[0]-$e[0]*Nt[2],$e[0]*Nt[1]-$e[1]*Nt[0]],en=Math.hypot(...Dt),Ot=xe.length/3;for(let[li,ei]of[[0,0],[1,0],[1,1],[0,1]]){let un=[0,1,2].map(Tn=>Ze[Tn]+$e[Tn]*li+Nt[Tn]*ei);xe.push(un[0],un[2],-un[1]),k.push(Dt[0]/en,Dt[2]/en,-Dt[1]/en),Ee.push(li,ei),Xe.push(Et.k==="mirror"?2:Et.k==="cool"?1:Et.k==="frz"?.75:0)}Te.push(Ot,Ot+1,Ot+2,Ot,Ot+2,Ot+3)}let we=new Xn;we.setAttribute("position",new On(xe,3)),we.setAttribute("normal",new On(k,3)),we.setAttribute("uv",new On(Ee,2)),we.setAttribute("aK",new On(Xe,1)),we.setIndex(Te);let je=new bn(we,N);return je.renderOrder=5,je.matrixAutoUpdate=!1,je}for(let R of["cool","win","frz"]){let N=xt(a.glass.filter(xe=>xe.k===R),yt);N.layers.set(1),N.renderOrder=R==="cool"?4:5,Z.int.add(N)}let Ut=xt(a.glass.filter(R=>R.k==="mirror"),Kt);Z.int.add(Ut);let Qt=a.doors.map(R=>{let N=We[R.n]||new Yn;if(N.matrixAutoUpdate=!1,Z.dyn.add(N),R.glass){let[xe,k,Ee,Xe]=R.glass,Te=xt([{k:"win",o:[xe,0,k],u:[Ee-xe,0,0],v:[0,0,Xe-k]}],yt);Te.layers.set(1),N.add(Te)}return{...R,g:N,o:0,want:0}}),Rt=await fd({H:n,blob:r,gun:Is,TX:g,zones:Z,mk:Y}),$t=new bn(new la(400,32,16),Y("out vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=(projectionMatrix*viewMatrix*w).xyww;}",Qh,{},{depthWrite:!1,depthFunc:zs}));$t.frustumCulled=!1,$t.renderOrder=1,oe.add($t);let re=420,ce=new Xn;{let R=new Float32Array(re*3);for(let N=0;N<R.length;N++)R[N]=Math.random();ce.setAttribute("position",new Ft(R,3))}let le=new Lr(ce,Y(`#define VERTICE
`+fi.replace("precision highp sampler3D;","precision highp sampler3D;")+"out vec3 vL;uniform float uPx;void main(){vec3 s=position;vec3 b;float moth=step(.88,s.y*.5+s.x*.5);vec3 box=vec3(9.,5.,9.);vec3 w=s*box+vec3(sin(uT*.13+s.z*40.)*.4,uT*-.035*(.4+s.x),cos(uT*.11+s.x*40.)*.4);w=mod(w-uCam+box*.5,box)-box*.5+uCam;b=bl(w);bool ins=inBld(b);vL=min(airLight(b,ins),vec3(2.5))*(ins?.55:.35)*smoothstep(4.5,2.,length(w-uCam));vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(uPx*(.0022+.002*s.z)/max(.2,-v.z),1.,5.);}","precision highp float;in vec3 vL;out vec4 o;void main(){vec2 c=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(c));o=vec4(vL*a*.5,0.);}",{uPx:D(900)},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:si}));le.frustumCulled=!1,le.layers.set(1),le.renderOrder=8,oe.add(le);let vt=new Xn;{let R=[];for(let xe of[[-8,5,10],[8,5,10],[0,5,14.3],[8,5,14.3],[19.75,7.6,23.6],[5.6,2.7,-23.7]])for(let k=0;k<9;k++)R.push(xe[0],xe[1],xe[2]);let N=[];for(let xe=0;xe<R.length;xe++)N.push(Math.random());vt.setAttribute("position",new On(R,3)),vt.setAttribute("aS",new On(N,3))}let ze=new Lr(vt,Y("in vec3 aS;uniform float uT,uPx;void main(){float t=uT*(1.6+aS.x*2.)+aS.y*50.;vec3 w=position+vec3(sin(t)*(.25+aS.z*.7)+sin(t*2.7)*.2,-.15-abs(sin(t*1.7+aS.x*9.))*(.2+aS.y*.6),cos(t*1.13)*(.25+aS.x*.7)+cos(t*3.1)*.15);vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(uPx*(.018+.012*abs(sin(uT*31.+aS.y*9.)))/max(.3,-v.z),1.,14.);}","precision highp float;out vec4 o;void main(){float a=smoothstep(.5,.2,length(gl_PointCoord-.5));o=vec4(vec3(.5,.47,.38)*a,a*.8);}",{uPx:D(900)},{transparent:!0,depthWrite:!1,blending:Pi,blendSrc:si,blendDst:qi,blendSrcAlpha:Oi,blendDstAlpha:si}));ze.frustumCulled=!1,ze.layers.set(1),ze.renderOrder=7,Z.ext.add(ze),await Ps("Chamando o cliente",.84);let it=await ud({H:n,blob:r,gun:Is,TX:g,G:V,zones:Z,M:a,R:l,mk:Y,EA:f,EB:E,NILC:T,flashRT:O,cubeRT:w});Ge+=it.tri;let Qe=await md({H:n,blob:r,gun:Is,TX:g,G:V,zones:Z,mk:Y,NILC:T,doors:Qt});Ge+=Qe.tri,await Ps("Vestindo o uniforme",.85);let U=await dd({H:n,blob:r,gun:Is,TX:g,G:V,scene:oe,mk:Y,NILC:T,alto:(R,N)=>Zt[Math.floor((N-qt)/M)*It+Math.floor((R-oi)/M)]===2});Ge+=U.tri,U.on=!1;let nt=new ai(72,1,.06,900);nt.rotation.order="YXZ",nt.layers.enable(1),nt.layers.enable(2),nt.layers.enable(4);let dt=new ai;dt.matrixAutoUpdate=!1,dt.matrixWorldAutoUpdate=!1,dt.layers.enable(1),dt.layers.enable(2),dt.layers.enable(5);let Ke=new ai(62,1,.1,40);Ke.layers.enable(4);let Ue=a.cams.map(R=>{let N=new ai(78,1.3333333333333333,.05,120);return N.position.set(R.p[0],R.p[2],-R.p[1]),N.lookAt(R.t[0],R.t[2],-R.t[1]),N.layers.enable(1),N.layers.enable(2),N.layers.enable(5),N.updateMatrixWorld(),N}),Wt={type:Ai,depthBuffer:!1,minFilter:ni,magFilter:ni},Se={},_t=0,_=0,m=!1,H=0,fe=new ut,ne=new ut,Re=new ut,Fe={scale:1,refl:.5,fog:.5,msaa:4},G=1;function de(){let R=Math.min(devicePixelRatio||1,1.5),N=Math.max(320,Math.round(innerWidth*R*Fe.scale*G)),xe=Math.max(200,Math.round(innerHeight*R*Fe.scale*G));if(N===_t&&xe===_)return;_t=N,_=xe,l.setPixelRatio(1),l.setSize(N,xe,!1),nt.aspect=N/xe,nt.updateProjectionMatrix();for(let Ee in Se)Array.isArray(Se[Ee])?Se[Ee].forEach(Xe=>Xe.dispose()):Se[Ee].dispose();let k=(Ee,Xe,Te={})=>new pi(Math.max(2,Ee|0),Math.max(2,Xe|0),{...Wt,...Te});Se.main=k(N,xe,{samples:Fe.msaa,depthBuffer:!0,depthTexture:new Wi(N,xe,Ii)}),Se.ref=k(N*Fe.refl,xe*Fe.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:_i}),Se.esp=k(N*Math.min(1,Fe.refl*2),xe*Math.min(1,Fe.refl*2),{depthBuffer:!0,samples:Fe.msaa,generateMipmaps:!0,minFilter:_i}),Se.her=k(N*.5,xe*.5,{depthBuffer:!0,samples:Fe.msaa}),V.uHerT.value=Se.her.texture,Se.f1=k(N*Fe.fog,xe*Fe.fog),Se.f2=k(N*Fe.fog,xe*Fe.fog),Se.comp=k(N,xe),Se.h0=k(N,xe),Se.h1=k(N,xe),Se.ao=k(N*.5,xe*.5),Se.ao2=k(N*.5,xe*.5),m=!1,Se.ldr=new pi(N,xe,{depthBuffer:!1}),Se.b=[];for(let Ee=1;Ee<7;Ee++)Se.b.push(k(N>>Ee,xe>>Ee));V.uRef.value=Se.ref.texture,le.material.uniforms.uPx.value=ze.material.uniforms.uPx.value=xe}let He=new ki,et=new Dr(-1,1,1,-1,0,1),C=new bn(new ws(2,2));C.frustumCulled=!1,He.add(C);let ie=(R,N,xe={})=>new mi({glslVersion:ns,vertexShader:jh,fragmentShader:R,uniforms:N,depthTest:!1,depthWrite:!1,...xe}),Ae=D(new Jt(nt.near,nt.far)),Ce=ie(ed,{...V,tD:D(null),uIV:D(new ut),uFr:D(0),uDens:D(1),uFres:D(new Jt)}),Pe=ie(td,{tF:D(null),tD:D(null),uD:D(new Jt),uNF:Ae}),Ve=ie(id,{tD:D(null),uIP:D(new ut),uP:D(new ut),uFr:D(0),uFres:D(new Jt)}),ot=ie(sd,{tC:D(null),tH:D(null),tD:D(null),uIVj:D(new ut),uCu:D(ne),uPu:D(fe),uPx:D(new Jt),uK:D(.09)}),W=ie(nd,{tC:D(null),tF:D(null),tO:D(null),tD:D(null),uNF:Ae,uFres:D(new Jt)}),_e=ie(rd,{tC:D(null),uP:D(new Jt),uFirst:D(0)}),ge=ie(ad,{tC:D(null),uP:D(new Jt),uK:D(1)},{blending:Pi,blendSrc:si,blendDst:si,transparent:!0}),be=ie(od,{tC:D(null),tB:D(null),uT:V.uT,uExp:D(1.5),uCold:D(0),uFade:D(0),uRes:V.uRes}),ct=ie(ld,{tC:D(null),uRes:V.uRes,uT:V.uT}),Mt=(R,N)=>{C.material=R,l.setRenderTarget(N),l.render(He,et)},nn=new mi({glslVersion:ns,vertexShader:"in vec4 iA,iB,iC;void main(){vec4 p=vec4(position,1.);vec4 w=modelMatrix*p;if(dot(abs(iA.xyz)+abs(iB.xyz),vec3(1.))>1e-6){vec3 q=vec3(dot(iA,p),dot(iB,p),dot(iC,p));w=vec4(q.x,q.z,-q.y,1.);}gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"precision highp float;out vec4 o;void main(){o=vec4(1.);}",side:vi,colorWrite:!1}),he={x:-9,y:-24.4,z:0,yaw:0,pit:0,vx:0,vy:0,bob:0,acc:0,run:0,cr:0,eh:1.66,crx:0,dx:0,dy:0,dz:0},Bt=null,Vt={},xn=0,Yt=0,Dn=1,Hn=1,tt=.8,Tt=null,Sn=!1,pn=!1,vn=(R,N)=>Math.abs(R)<13.05&&N>0&&N<23.25,ee=(R,N)=>{if(Math.abs(R)<14.6&&N>-2.3&&N<24.6)return .15;for(let[xe,k]of[[-8,-11.4],[0,-11.4],[8,-11.4],[-8,-17.3],[0,-17.3],[8,-17.3]])if(Math.abs(R-xe)<2.2&&Math.abs(N-k)<.55)return .15;return 0},wn=(R,N)=>vn(R,N)?R>5.3&&N>19.1?"carpet":"piso":ee(R,N)>.1?"piso":"asf";function ft(R,N){he.x=R[0],he.y=R[1],he.z=ee(he.x,he.y);let xe=N[0]-R[0],k=N[1]-R[1],Ee=N[2]-(he.z+1.66);he.yaw=Math.atan2(-xe,k),he.pit=Math.atan2(Ee,Math.hypot(xe,k)),he.vx=he.vy=0}let Zt=await Is(r("c:m")),It=2520,Bn=2680,oi=-31.5,qt=-33.5,M=.025,z=(R,N,xe,k,Ee)=>{let Xe=xe-R,Te=k-N,we=Math.max(0,Math.min(1,((he.x-R)*Xe+(he.y-N)*Te)/(Xe*Xe+Te*Te))),je=he.x-R-Xe*we,Et=he.y-N-Te*we,Ze=Math.hypot(je,Et);return Ze<Ee&&Ze>1e-5?(he.x+=je/Ze*(Ee-Ze),he.y+=Et/Ze*(Ee-Ze),!0):!1},pe=(R,N)=>{let xe=N*N*(3-2*N),k=(R.a||0)*(R.sg||1)*xe,Ee=Math.cos(k),Xe=Math.sin(k);return[R.p[0],R.p[1],R.p[0]+Ee*R.L[0]-Xe*R.L[1],R.p[1]+Xe*R.L[0]+Ee*R.L[1]]};function j(){for(let R of Qt)if(!(Math.abs(he.x-R.c[0])>2.6||Math.abs(he.y-R.c[1])>2.6))if(R.t==="slide"){let N=R.o*R.o*(3-2*R.o)*R.dx;z(R.box[0]+N,0,R.box[2]+N,0,.2)}else z(...pe(R,R.t==="lock"?0:R.o),.2)}function ue(){for(let xe=0;xe<3;xe++){for(let k of a.solids){let Ee=Math.max(k[0],Math.min(he.x,k[2])),Xe=Math.max(k[1],Math.min(he.y,k[3])),Te=he.x-Ee,we=he.y-Xe,je=Te*Te+we*we;if(je<.2*.2)if(je>1e-8)je=Math.sqrt(je),he.x=Ee+Te/je*.2,he.y=Xe+we/je*.2;else{let Et=[he.x-k[0]+.2,k[2]-he.x+.2,he.y-k[1]+.2,k[3]-he.y+.2],Ze=Et.indexOf(Math.min(...Et));Ze===0?he.x=k[0]-.2:Ze===1?he.x=k[2]+.2:Ze===2?he.y=k[1]-.2:he.y=k[3]+.2}}for(let k of a.cir){let Ee=he.x-k[0],Xe=he.y-k[1],Te=k[2]+.17,we=Math.hypot(Ee,Xe);we<Te&&we>1e-6&&(he.x=k[0]+Ee/we*Te,he.y=k[1]+Xe/we*Te)}j();for(let k=0;k<5;k++){let Ee=(he.x-oi)/M,Xe=(he.y-qt)/M,Te=9,we=0,je=0,Et=0,Ze=Math.max(0,Math.floor(Ee)-Te),$e=Math.min(It-1,Math.floor(Ee)+Te),Nt=Math.max(0,Math.floor(Xe)-Te),Dt=Math.min(Bn-1,Math.floor(Xe)+Te);for(let en=Nt;en<=Dt;en++)for(let Ot=Ze;Ot<=$e;Ot++){let li=Zt[en*It+Ot];if(!li)continue;let ei=Math.max(Ot,Math.min(Ee,Ot+1)),un=Math.max(en,Math.min(Xe,en+1)),Tn=(Ee-ei)*M,ti=(Xe-un)*M,Zn=Math.hypot(Tn,ti),Un=li===2?.2:.11,Ci=Un-Zn;if(Ci>we+1e-5){if(Zn<1e-5){let rs=Ee-(Ot+.5),ur=Xe-(en+.5),d=Math.hypot(rs,ur)||1;je=rs/d*Ci,Et=ur/d*Ci}else je=Tn/Zn*Ci,Et=ti/Zn*Ci;we=Ci}}if(!we)break;he.x+=je,he.y+=Et}}let N=a.bounds;he.x=Math.max(N[0],Math.min(N[2],he.x)),he.y=Math.max(N[1],Math.min(N[3],he.y))}function Oe(R){let N=Bt&&Bt.trava,xe=Bt&&Bt.carrega,k=N?0:(Vt.KeyW||Vt.ArrowUp?1:0)-(Vt.KeyS||Vt.ArrowDown?1:0),Ee=N?0:(Vt.KeyD||Vt.ArrowRight?1:0)-(Vt.KeyA||Vt.ArrowLeft?1:0),Xe=Vt.ShiftLeft||Vt.ShiftRight,Te=Math.max(Xe?1:0,he.crx||0);he.cr+=(Te-he.cr)*(1-Math.exp(-R*(Te>he.cr?7.5:6)));let we=he.cr*he.cr*(3-2*he.cr);he.eh=1.66-.49*we;let je=Vt.Space&&!Xe&&he.cr<.25&&!xe,Et=(je?3.7:1.75-.75*we)*(xe?.82:1),Ze=Math.hypot(k,Ee)||1,$e=Math.cos(he.yaw),Nt=Math.sin(he.yaw),Dt=(-Nt*k+$e*Ee)/Ze*Et,en=($e*k+Nt*Ee)/Ze*Et,Ot=1-Math.exp(-R*9);he.vx+=((k||Ee?Dt:0)-he.vx)*Ot,he.vy+=((k||Ee?en:0)-he.vy)*Ot;let li=he.x,ei=he.y,un=Math.max(1,Math.ceil(Math.hypot(he.vx,he.vy)*R/.12));for(let Zn=0;Zn<un;Zn++)he.x+=he.vx*R/un,he.y+=he.vy*R/un,ue();let Tn=Math.hypot(he.x-li,he.y-ei);he.z+=(ee(he.x,he.y)-he.z)*(1-Math.exp(-R*12)),he.acc+=Tn;let ti=je?1.05:.74-.29*we;he.bob+=Tn/ti*Math.PI,he.amp=(he.amp||0)+((Tn/R>.4?1:0)-(he.amp||0))*(1-Math.exp(-R*6)),he.acc>ti&&(he.acc-=ti,Tt&&Tt.step(wn(he.x,he.y),je))}function rt(R,N){let xe=0;for(let k of Qt){if(k.t==="lock")continue;let Ee=Math.hypot(he.x-k.c[0],he.y-k.c[1])<(k.o>.02?k.r+.35:k.r)?1:0;Ee!==k.want&&Tt&&pn&&(k.t==="slide"?k.n==="E"&&(Tt.slide(Ee),Ee&&!vn(he.x,he.y)&&Tt.chime()):Ee?Tt.creak([k.c[0],1.2,-k.c[1]],k.n):setTimeout(()=>Tt.latch([k.c[0],1.2,-k.c[1]],k.n),700)),Ee&&!k.want&&k.t==="swing"&&k.o<.02&&(k.sg=k.L[0]*(he.y-k.p[1])-k.L[1]*(he.x-k.p[0])>0?-1:1),k.want=Ee;let Xe=k.t==="slide"?1.1:1.35,Te=k.o,we=k.o+Math.max(-R*Xe,Math.min(R*Xe,Ee-k.o));if(!N&&we<k.o&&k.t==="swing"){let Et=pe(k,we),Ze=Et[2]-Et[0],$e=Et[3]-Et[1],Nt=Math.max(0,Math.min(1,((he.x-Et[0])*Ze+(he.y-Et[1])*$e)/(Ze*Ze+$e*$e)));Math.hypot(he.x-Et[0]-Ze*Nt,he.y-Et[1]-$e*Nt)<.24&&(we=k.o)}if(k.o=we,k.n==="E"&&(xe=k.o),Te===k.o&&!N)continue;let je=k.o*k.o*(3-2*k.o);if(k.t==="slide")k.g.matrix.makeTranslation(k.dx*je,0,0);else{let Et=new ut().makeTranslation(k.p[0],k.p[2],-k.p[1]);Et.multiply(new ut().makeRotationY(k.a*(k.sg||1)*je)).multiply(new ut().makeTranslation(-k.p[0],-k.p[2],k.p[1])),k.g.matrix.copy(Et)}k.g.matrixWorldNeedsUpdate=!0}return xe}let ke=[{v:1,t:2,b:0},{v:1,t:1,b:0}];function qe(R){ke.forEach((N,xe)=>{N.t-=R,N.t<=0&&(N.b>0?(N.b--,N.v=Math.random()<.5?.04+Math.random()*.25:.8+Math.random()*.3,N.t=.03+Math.random()*.09):(N.v=1,N.t=xe?1.2+Math.random()*4.5:2+Math.random()*7,N.b=4+Math.random()*12|0,Math.random()<.18&&(N.v=.03,N.t=1.2+Math.random()*2,N.b=6)))}),V.uFe.value+=(ke[0].v-V.uFe.value)*.65,V.uFi.value+=(ke[1].v-V.uFi.value)*.65,Tt&&(Tt.canF.gain.value=.1+.2*Math.abs(1-V.uFe.value),Tt.fl.gain.value=.07+.22*Math.abs(1-V.uFi.value))}let pt=new ut,Ht=new tn;function kt(R,N,xe=Se.ref,k=oe){pt.set(1-2*R.x*R.x,-2*R.x*R.y,-2*R.x*R.z,-2*R.x*N,-2*R.x*R.y,1-2*R.y*R.y,-2*R.y*R.z,-2*R.y*N,-2*R.x*R.z,-2*R.y*R.z,1-2*R.z*R.z,-2*R.z*N,0,0,0,1),dt.projectionMatrix.copy(nt.projectionMatrix),dt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),dt.matrixWorld.multiplyMatrices(pt,nt.matrixWorld),dt.matrixWorldInverse.copy(dt.matrixWorld).invert();let Ee=R.dot(nt.position)+N>0?1:-1;V.uClip.value.set(R.x*Ee,R.y*Ee,R.z*Ee,N*Ee-.006),V.uCam.value.setFromMatrixPosition(dt.matrixWorld),V.uSimple.value=1,V.uRefl.value=0,V.uMir.value=0;let Xe=V.uRes.value.clone();V.uRef.value=L,k!==oe&&V.uClip.value.set(0,0,0,1),l.setRenderTarget(xe),l.clear(),l.render(k,dt),V.uRes.value.copy(Xe),V.uRef.value=(xe===Se.her?Se.ref:xe).texture,V.uSimple.value=0,V.uClip.value.set(0,0,0,1),V.uCam.value.copy(nt.position)}let At=new ae(0,1,0),jt=new ae(1,0,0),mn=new ae(0,0,1),gn=new ae,rn=0,dn=0;function st(R,N,xe){let k=vn(R,N);Z.boh.visible=xe||N>11,Z.int.visible=!0;let Ee=k&&N>15.1;Z.ext.visible=!(Ee&&!(R>3&&R<5.4)&&!(N<20&&R<3.2))}let Vn=(R,N)=>{let xe=1,k=0;for(;R>0;)xe/=N,k+=xe*(R%N),R=R/N|0;return k};function Ye(){rn++,Re.copy(nt.projectionMatrix),ne.multiplyMatrices(Re,nt.matrixWorldInverse);{let $e=rn%16+1;nt.projectionMatrix.elements[8]+=(Vn($e,2)-.5)*2/_t,nt.projectionMatrix.elements[9]+=(Vn($e,3)-.5)*2/_,nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}let R=vn(nt.position.x,-nt.position.z);V.uCamB.value.copy(nt.position),Be.atualiza(nt,ne,R,V.uFlash.value.x>0);let N=U.on||pn;if(U.raiz.visible=N,U.cabeca.visible=!0,nt.position.x>4.8&&-nt.position.z>18.5){let $e=(rn/3|0)%4;if(rn%3===0){st(0,20,!0),Z.ext.visible=!0,V.uCam.value.copy(Ue[$e].position),V.uRefl.value=0,V.uMir.value=0,V.uSimple.value=1;let Nt=V.uFlash.value.x;V.uFlash.value.x=0,De.forEach(Dt=>Dt.visible=!1),l.setRenderTarget(se[$e]),l.clear(),Fn=V.uCamB.value,Fn.copy(Ue[$e].position),l.render(oe,Ue[$e]),De.forEach(Dt=>Dt.visible=!0),Fn.copy(nt.position),V.uFlash.value.x=Nt,V.uSimple.value=0}}V.uCam.value.copy(nt.position),st(nt.position.x,-nt.position.z),Rt.lod(nt.position.x,-nt.position.z);{let $e=Z.ext.children.filter(Dt=>Dt.geometry&&(Dt.geometry.attributes.iP&&!Dt.userData.mata||Dt.isPoints||Dt.geometry.attributes.iB&&Dt.layers.mask===2)),Nt=Dt=>{$e.forEach(en=>en.visible=!Dt),$t.visible=!Dt,le.visible=!Dt};if(O.viewport.set(0,0,1024,1024),O.scissor.set(0,0,1024,1024),O.scissorTest=!0,U.raiz.visible=!1,U.som.visible=N,it.extra.s=N?U.som:null,V.uFlash.value.x>0){oe.overrideMaterial=nn,Nt(!0);let Dt=it.homem.visible;it.homem.visible=!1,l.setRenderTarget(O),l.clear(),l.render(oe,Ke),oe.overrideMaterial=null,Nt(!1),it.homem.visible=Dt,Dt&&l.render(it.hSom,Ke)}it.sombras(oe,nn,Nt),U.raiz.visible=N}let xe=R&&nt.position.x>5.3&&nt.position.x<9.2&&-nt.position.z>15.1&&-nt.position.z<19.1,k=R?.15:0,Ee=0,Xe=0;if(xe?(kt(jt,-5.386,Se.esp),Ee=1):(R||nt.position.y-k<2.6)&&(kt(At,-k),Xe=1,V.uPlane.value.set(0,1,0,-k)),V.uHerP.value.set(0,0,0,0),N&&!xe){let $e=nt.position.x,Nt=-nt.position.z,Dt=-nt.getWorldDirection(gn).z,en=null;if(R&&Nt>6.5&&Nt<14.94&&$e<3.6&&Dt>.1?en=14.945:Nt<8&&Nt>-6&&Math.abs($e)<14&&(Nt>0?Dt<-.1:Dt>.1)&&(en=0),en!==null){let Ot=V.uRef.value;U.so.add(U.raiz),l.setClearColor(0,0),kt(mn,en,Se.her,U.so),l.setClearColor(0,1),oe.add(U.raiz),V.uRef.value=Ot,V.uHerP.value.set(en,.062,1,0)}}U.cabeca.visible=!1,V.uMir.value=Ee,V.uRefl.value=Xe,V.uRes.value.set(_t,_),l.setRenderTarget(Se.main),l.clear(),l.render(oe,nt);let Te=Se.main.depthTexture,we=Ce.uniforms.uIV.value.multiplyMatrices(nt.matrixWorld,nt.projectionMatrixInverse);Ce.uniforms.tD.value=Te,Ce.uniforms.uFr.value=rn%64,Mt(Ce,Se.f1),Pe.uniforms.tD.value=Te,Pe.uniforms.tF.value=Se.f1.texture,Pe.uniforms.uD.value.set(1/Se.f1.width,0),Mt(Pe,Se.f2),Pe.uniforms.tF.value=Se.f2.texture,Pe.uniforms.uD.value.set(0,1/Se.f1.height),Mt(Pe,Se.f1),Ve.uniforms.tD.value=Te,Ve.uniforms.uIP.value.copy(nt.projectionMatrixInverse),Ve.uniforms.uP.value.copy(nt.projectionMatrix),Ve.uniforms.uFr.value=rn%64,Ve.uniforms.uFres.value.set(Se.ao.width,Se.ao.height),Mt(Ve,Se.ao),Pe.uniforms.tF.value=Se.ao.texture,Pe.uniforms.uD.value.set(1/Se.ao.width,0),Mt(Pe,Se.ao2),Pe.uniforms.tF.value=Se.ao2.texture,Pe.uniforms.uD.value.set(0,1/Se.ao.height),Mt(Pe,Se.ao),W.uniforms.tO.value=Se.ao.texture,W.uniforms.tC.value=Se.main.texture,W.uniforms.tF.value=Se.f1.texture,W.uniforms.tD.value=Te,W.uniforms.uFres.value.set(Se.f1.width,Se.f1.height),Mt(W,Se.comp);let je=H?Se.h1:Se.h0,Et=H?Se.h0:Se.h1;ot.uniforms.tC.value=Se.comp.texture,ot.uniforms.tH.value=je.texture,ot.uniforms.tD.value=Te,ot.uniforms.uIVj.value.copy(we),ot.uniforms.uPx.value.set(1/_t,1/_),ot.uniforms.uK.value=m?.09:1,Mt(ot,Et),H^=1,m=!0,fe.copy(ne),nt.projectionMatrix.copy(Re),nt.projectionMatrixInverse.copy(Re).invert();let Ze=Et;Se.b.forEach(($e,Nt)=>{_e.uniforms.tC.value=Ze.texture,_e.uniforms.uP.value.set(1/Ze.width,1/Ze.height),_e.uniforms.uFirst.value=Nt?0:1,Mt(_e,$e),Ze=$e});for(let $e=Se.b.length-1;$e>0;$e--)ge.uniforms.tC.value=Se.b[$e].texture,ge.uniforms.uP.value.set(1/Se.b[$e].width,1/Se.b[$e].height),ge.uniforms.uK.value=.92,Mt(ge,Se.b[$e-1]);be.uniforms.tC.value=Et.texture,be.uniforms.tB.value=Se.b[0].texture,Mt(be,Se.ldr),ct.uniforms.tC.value=Se.ldr.texture,Mt(ct,null)}let Fn;await Ps("Calculando reflexos",.86),de(),rt(0,!0),oe.updateMatrixWorld(!0),De.forEach(R=>R.visible=!1),V.uRef.value=L,V.eA.value=V.eB.value=V.eC.value=T;for(let[R,N]of[[f,[0,1.7,6]],[E,[1.2,1.9,-7.4]],[q,[-4.5,1.7,-17.9]]]){let xe=new ds(.05,900,R);xe.position.set(...N),xe.children.forEach(k=>{k.layers.enable(1),k.layers.enable(2),k.layers.enable(5)}),xe.updateMatrixWorld(),V.uCam.value.set(...N),V.uCamB.value.set(...N),V.uEnv.value=0,yt.visible=!1,Z.boh.visible=!0,V.uSimple.value=R===f?1:0,R.texture.generateMipmaps=!0,l.setRenderTarget(null),xe.update(l,oe),yt.visible=!0}De.forEach(R=>R.visible=!0),V.eA.value=f.texture,V.eB.value=E.texture,V.eC.value=q.texture,V.uRef.value=Se.ref.texture,V.uSimple.value=1,De.forEach(R=>R.visible=!1),V.uRef.value=L,it.sonda(oe),V.uRef.value=Se.ref.texture,De.forEach(R=>R.visible=!0),V.uEnv.value=1,V.uSimple.value=0;let _n=0,kn=0,Gn=0,An=0,Lt=0,En=1.35,Kn=14,Rn=2,zn=75,In=!0,Qn=new ae;function yi(R){let N=he.amp||0;nt.position.set(he.x+he.dx+Math.cos(he.yaw)*Math.sin(he.bob)*.012*N,he.z+he.eh+he.dz+Math.abs(Math.cos(he.bob))*-.028*N+Math.sin(V.uT.value*1.1)*.004,-he.y-he.dy),nt.rotation.set(he.pit+Math.sin(V.uT.value*.7)*.0016,he.yaw+Math.sin(V.uT.value*.43)*.0018,Math.sin(he.bob)*.0016*N),nt.updateMatrixWorld(),nt.getWorldDirection(Qn),Ke.position.copy(nt.position).add(new ae(.16,-.18,-.02).applyQuaternion(nt.quaternion)),V.uFlashD.value.lerp(Qn,1-Math.exp(-R*13)).normalize(),Ke.lookAt(Ke.position.x+V.uFlashD.value.x,Ke.position.y+V.uFlashD.value.y,Ke.position.z+V.uFlashD.value.z),Ke.updateMatrixWorld(),V.uFlashM.value.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),V.uFlashP.value.copy(Ke.position)}function ii(R){requestAnimationFrame(ii),R/=1e3;let N=Math.min(.05,R-_n),xe=R-_n;if(_n=R,!(N>0)||document.hidden)return;V.uT.value+=N,de(),In||Oe(N);let k=rt(N);qe(N),it.passo(N,he,pn&&!In,Tt);let Ee=vn(he.x,he.y);Yt+=((xn?1:0)-Yt)*(1-Math.exp(-N*22)),V.uFlash.value.x=Yt>.01?Yt*17*(1-.05*Math.random()):0;let Xe=Ee&&he.y>15.1,Te=(Ee?he.y>20.05||he.x>3.1&&he.y>15.1?2.15:1.9:1.6)*Dn;En+=(Te-En)*(1-Math.exp(-N*1.4)),be.uniforms.uExp.value=En,be.uniforms.uFade.value+=(1-be.uniforms.uFade.value)*(1-Math.exp(-N*1.3)),In&&!pn&&(he.yaw+=Math.sin(R*.12)*N*.012),yi(N),Qe.passo(N,he,nt),Bt&&Bt.passo(N,pn&&!In),U.passo(N,he,nt,V.uFlashD.value,Yt,Ee,Ee&&he.x>5.3&&he.x<9.2&&he.y>15.1&&he.y<19.1),Bt&&Bt.depois();{let we=U.E.dEye,je=1-Math.exp(-N*20);he.dx+=(we.x-he.dx)*je,he.dy+=(we.y-he.dy)*je,he.dz+=(we.z-he.dz)*je}Tt&&(Tt.listen(nt.position,Qn),Tt.zone(Ee,k),Tt.radio(),pn&&(zn-=N,zn<0&&(zn=150+Math.random()*200,Tt.phone()),Kn-=N,Kn<0&&(Kn=11+Math.random()*22,Tt.event(Ee)),Rn-=N,Rn<0&&(Rn=1.6+Math.random()*2.6,Tt.drip()))),Ye(),l.info.reset(),An++,Lt+=xe,Lt>1.2&&(Gn=An/Lt,An=Lt=0,Ls&&pn&&(Gn<42&&G>.55?(kn++,kn>1&&(G=Math.max(.55,G-.1),kn=0)):Gn>58.5&&G<1&&Math.random()<.12?G=Math.min(1,G+.05):kn=0),ri("#fps").textContent=Gn.toFixed(0)+" quadros/s")}let Ls=!0,te=ri("#menu"),Ie=ri("#lugares");a.places.forEach((R,N)=>{let xe=document.createElement("button");xe.textContent=R.n,xe.onclick=()=>{me(N),gt("lugar")},Ie.append(xe)});function me(R){m=!1;let N=a.places[R];ft(N.p,N.l),be.uniforms.uFade.value=0,En=vn(he.x,he.y)?1.9:1.6}function at(){if(!Tt)try{let R={};for(let N in n.blobs)N.startsWith("s:")&&(R[N.slice(2)]=r(N));Tt=iu(R),Tt.portas&&Tt.portas(Qt)}catch(R){console.error(R)}Tt&&(Tt.C.resume(),Tt.vol(tt))}function gt(R){let N=!pn;at(),pn=!0,Bt&&Bt.comeca(N&&R!=="lugar"),Bt&&Bt.pausa(!1),In=!1,te.classList.add("fora"),document.body.classList.add("jogo");let xe=o.requestPointerLock&&o.requestPointerLock();xe&&xe.catch&&xe.catch(()=>{});{let k=ri("#tec");k&&(k.innerHTML="<b>WASD</b> andar, <b>mouse</b> olhar, <b>Shift</b> agachar, <b>Espa\xE7o</b> correr, <b>F</b> lanterna, <b>E</b> usar, <b>Q</b> prancheta, <b>M</b> som, <b>Esc</b> menu")}ri("#dica").innerHTML="WASD andar &nbsp; Shift agachar &nbsp; Espa\xE7o correr &nbsp; F lanterna &nbsp; Esc menu",ri("#dica").classList.add("on"),setTimeout(()=>ri("#dica").classList.remove("on"),7e3),ri("#ir").textContent="Continuar"}function wt(){In=!0,Bt&&Bt.pausa(!0),Tt&&Tt.vol(0);for(let R in Vt)Vt[R]=0;te.classList.remove("fora"),document.body.classList.remove("jogo"),ri("#sub").textContent="Pausado"}ri("#ir").onclick=gt,document.addEventListener("pointerlockchange",()=>{Sn=document.pointerLockElement===o,!Sn&&pn&&!fn&&wt()});let fn=null;o.addEventListener("pointerdown",R=>{Sn&&Bt&&!In&&Bt.botao(R.button,!0),!Sn&&pn&&!In&&(fn=[R.clientX,R.clientY])}),addEventListener("pointerup",R=>{fn=null,Bt&&Bt.botao(R.button,!1)}),o.addEventListener("contextmenu",R=>R.preventDefault()),addEventListener("mousemove",R=>{if(In)return;let N,xe;if(Sn){if(N=R.movementX,xe=R.movementY,Math.abs(N)>400||Math.abs(xe)>400)return}else if(fn)N=(R.clientX-fn[0])*1.6,xe=(R.clientY-fn[1])*1.6,fn=[R.clientX,R.clientY];else return;he.yaw-=N*.0021*Hn,he.pit=Math.max(-1.5,Math.min(1.5,he.pit-xe*.0021*Hn))});{let R=document.querySelector("#tec");R&&(R.innerHTML="<b>WASD</b> andar, <b>mouse</b> olhar, <b>Shift</b> agachar, <b>Espa\xE7o</b> correr, <b>F</b> lanterna, <b>E</b> usar, <b>Q</b> prancheta, <b>M</b> som, <b>Esc</b> menu")}addEventListener("keydown",R=>{if(In){R.code==="Enter"&&document.activeElement===document.body&&gt();return}if(Bt&&Bt.tecla(R)){R.preventDefault();return}if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(R.code)&&R.preventDefault(),R.code==="Escape"){Sn||wt();return}!R.repeat&&R.code==="KeyF"&&(xn^=1,Tt&&Tt.click()),!R.repeat&&R.code==="KeyM"&&(tt=tt>0?0:.8,ri("#som").value=tt*100,Tt&&Tt.vol(tt)),Vt[R.code]=1}),addEventListener("keyup",R=>Vt[R.code]=0),addEventListener("blur",()=>{for(let R in Vt)Vt[R]=0}),ri("#sen").oninput=R=>Hn=R.target.value/100,ri("#som").oninput=R=>{tt=R.target.value/100,Tt&&Tt.vol(In||document.hidden?0:tt)},ri("#bri").oninput=R=>Dn=R.target.value/100,ri("#qua").onchange=R=>{let N=R.target.value;Ls=N==="auto",G=1,Fe={baixa:{scale:.6,refl:.4,fog:.4,msaa:2},media:{scale:.8,refl:.5,fog:.5,msaa:4},alta:{scale:1,refl:.6,fog:.5,msaa:4},auto:{scale:1,refl:.5,fog:.5,msaa:4}}[N],_t=0,de()},document.addEventListener("visibilitychange",()=>{Tt&&Tt.vol(In||document.hidden?0:tt)}),await Ps("Preparando o turno",.97);try{Bt=await Sd({H:n,blob:r,ext:Qe,her:U,TX:g,G:V,zones:Z,mk:Y,NILC:T,P:he,key:Vt,cam:nt,CM:Zt,CMd:{CX:It,CY:Bn,cx0:oi,cy0:qt,CC:M},doors:Qt,getA:()=>Tt,ctl:{get flash(){return xn},set flash(R){xn=R}},look:ft,ground:ee,menu:()=>{pn=!1,wt(),ft(a.places[0].p,a.places[0].l),ri("#ir").textContent="Entrar",ri("#sub").textContent="Noite 1 \xB7 Segunda, 14 de novembro de 1994"}}),Ge+=0}catch(R){console.error("etapa 1",R)}ft(a.places[0].p,a.places[0].l),await Ps("Pronto",1),document.body.classList.add("pronto"),window.__mkAudio=iu,window.__J={get ext(){return Qe},get e1(){return Bt},get A(){return Tt},get H(){return n},blob:r,cli:it,her:U,cam:nt,T:Se,frame:ii,play:gt,P:he,look:ft,go:me,key:Vt,render:Ye,camera:yi,doorStep:rt,G:V,M:a,mZ:be,scene:oe,size:de,R:l,ntri:Ge,set:R=>{m=!1,"flash"in R&&(V.uFlash.value.x=R.flash*17),"exp"in R&&(be.uniforms.uExp.value=R.exp),be.uniforms.uFade.value=1},step:Oe,Q:Fe,T:()=>Se,zones:Z,doors:Qt,inside:vn},ox||requestAnimationFrame(R=>{_n=R/1e3,requestAnimationFrame(ii)})})().catch(i=>{console.error(i);let e=document.querySelector("#lt");e&&(e.textContent="Deu erro ao abrir: "+i.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
