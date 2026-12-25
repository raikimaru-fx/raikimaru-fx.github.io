import{r as Vn,o as as,j as ti}from"./index-3sMPlPbt.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wa="187",Xl=0,Ka=1,Zl=2,Fr=1,ql=2,Wi=3,Yn=0,Ot=1,Vt=2,vi=0,Ki=1,$i=2,$a=3,Ja=4,Yl=5,_i=100,Kl=101,$l=102,Jl=103,Ql=104,jl=200,ec=201,tc=202,nc=203,Qo=204,jo=205,ic=206,rc=207,sc=208,ac=209,oc=210,lc=211,cc=212,uc=213,dc=214,Gs=0,Hs=1,ks=2,ji=3,Vs=4,Ws=5,Xs=6,Zs=7,el=0,fc=1,hc=2,Mn=0,tl=1,nl=2,il=3,rl=4,sl=5,al=6,ol=7,ll=300,Mi=301,er=302,os=303,ls=304,qs=1e3,Qt=1001,Ys=1002,Et=1003,Lc=1004,dr=1005,Ft=1006,cs=1007,Nn=1008,Xt=1009,cl=1010,ul=1011,tr=1012,Ca=1013,dn=1014,ln=1015,fn=1016,Pa=1017,Da=1018,Si=1020,dl=35902,fl=35899,hl=1021,Ll=1022,cn=1023,On=1026,Un=1027,pl=1028,Ia=1029,Kn=1030,Na=1031,Ua=1033,Or=33776,Br=33777,zr=33778,Gr=33779,Ks=35840,$s=35841,Js=35842,Qs=35843,js=36196,ea=37492,ta=37496,na=37488,ia=37489,Wr=37490,ra=37491,sa=37808,aa=37809,oa=37810,la=37811,ca=37812,ua=37813,da=37814,fa=37815,ha=37816,La=37817,pa=37818,ma=37819,ga=37820,_a=37821,va=36492,xa=36494,Ma=36495,Sa=36283,Ea=36284,Xr=36285,ya=36286,pc=3200,Qa=0,mc=1,In="",Ct="srgb",Zr="srgb-linear",qr="linear",et="srgb",us=7680,gc=519,_c=512,vc=513,xc=514,ml=515,Mc=516,Sc=517,gl=518,_l=519,vl=35044,ja="300 es",jt=2e3,Yr=2001;function Ec(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yc(){const i=Kr("canvas");return i.style.display="block",i}const eo={};function $r(...i){const e="THREE."+i.shift();console.log(e,...i)}function xl(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=xl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=xl(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){const e=i.join(" ");e in eo||(eo[e]=!0,Ie(...i))}function Tc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const bc={[Gs]:Gs,[ks]:Xs,[Vs]:Vs,[ji]:Ws,[Hs]:Hs,[Xs]:ks,[Zs]:Zs,[Ws]:ji};class Jn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let to=1234567;const Ji=Math.PI/180,nr=180/Math.PI;function Bn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Fa(i,e){return(i%e+e)%e}function Ac(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Rc(i,e,t){return i!==e?(t-i)/(e-i):0}function Qi(i,e,t){return(1-t)*i+t*e}function wc(i,e,t,n){return Qi(i,e,1-Math.exp(-t*n))}function Cc(i,e=1){return e-Math.abs(Fa(i,e*2)-e)}function Pc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ic(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nc(i,e){return i+Math.random()*(e-i)}function Uc(i){return i*(.5-Math.random())}function Fc(i){i!==void 0&&(to=i);let e=to+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oc(i){return i*Ji}function Bc(i){return i*nr}function zc(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gc(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ml(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hc(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),d=a((e+n)/2),L=s((e-n)/2),u=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(r){case"XYX":i.set(o*d,c*L,c*u,o*l);break;case"YZY":i.set(c*u,o*d,c*L,o*l);break;case"ZXZ":i.set(c*L,c*u,o*d,o*l);break;case"XZX":i.set(o*d,c*v,c*p,o*l);break;case"YXY":i.set(c*p,o*d,c*v,o*l);break;case"ZYZ":i.set(c*v,c*p,o*d,o*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ts(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oa(i,e){if(e.constructor===Float32Array)return i;const t=ts(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ba(i,e){if(e.constructor===Float32Array)return i;const t=ts(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ds={DEG2RAD:Ji,RAD2DEG:nr,generateUUID:Bn,clamp:Xe,euclideanModulo:Fa,mapLinear:Ac,inverseLerp:Rc,lerp:Qi,damp:wc,pingpong:Cc,smoothstep:Pc,smootherstep:Dc,randInt:Ic,randFloat:Nc,randFloatSpread:Uc,seededRandom:Fc,degToRad:Oc,radToDeg:Bc,isPowerOfTwo:zc,ceilPowerOfTwo:Gc,floorPowerOfTwo:Ml,setQuaternionFromProperEuler:Hc,normalize:Ba,denormalize:Oa},Wa=class Wa{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wa.prototype.isVector2=!0;let ke=Wa;class kt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],d=n[r+2],L=n[r+3],u=s[a+0],p=s[a+1],v=s[a+2],x=s[a+3];if(L!==x||c!==u||l!==p||d!==v){let f=c*u+l*p+d*v+L*x;f<0&&(u=-u,p=-p,v=-v,x=-x,f=-f);let h=1-o;if(f<.9995){const E=Math.acos(f),R=Math.sin(E);h=Math.sin(h*E)/R,o=Math.sin(o*E)/R,c=c*h+u*o,l=l*h+p*o,d=d*h+v*o,L=L*h+x*o}else{c=c*h+u*o,l=l*h+p*o,d=d*h+v*o,L=L*h+x*o;const E=1/Math.sqrt(c*c+l*l+d*d+L*L);c*=E,l*=E,d*=E,L*=E}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=L}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],d=n[r+3],L=s[a],u=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+d*L+c*p-l*u,e[t+1]=c*v+d*u+l*L-o*p,e[t+2]=l*v+d*p+o*u-c*L,e[t+3]=d*v-o*L-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(r/2),L=o(s/2),u=c(n/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=u*d*L+l*p*v,this._y=l*p*L-u*d*v,this._z=l*d*v+u*p*L,this._w=l*d*L-u*p*v;break;case"YXZ":this._x=u*d*L+l*p*v,this._y=l*p*L-u*d*v,this._z=l*d*v-u*p*L,this._w=l*d*L+u*p*v;break;case"ZXY":this._x=u*d*L-l*p*v,this._y=l*p*L+u*d*v,this._z=l*d*v+u*p*L,this._w=l*d*L-u*p*v;break;case"ZYX":this._x=u*d*L-l*p*v,this._y=l*p*L+u*d*v,this._z=l*d*v-u*p*L,this._w=l*d*L+u*p*v;break;case"YZX":this._x=u*d*L+l*p*v,this._y=l*p*L+u*d*v,this._z=l*d*v-u*p*L,this._w=l*d*L-u*p*v;break;case"XZY":this._x=u*d*L-l*p*v,this._y=l*p*L-u*d*v,this._z=l*d*v+u*p*L,this._w=l*d*L+u*p*v;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],L=t[10],u=n+o+L;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>L){const p=2*Math.sqrt(1+n-o-L);this._w=(d-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>L){const p=2*Math.sqrt(1+o-n-L);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+L-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-n*l,this._z=s*d+a*l+n*c-r*o,this._w=a*d-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xa=class Xa{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(no.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(no.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),d=2*(o*t-s*r),L=2*(s*n-a*t);return this.x=t+c*l+a*L-o*d,this.y=n+c*d+o*l-s*L,this.z=r+c*L+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fs.copy(this).projectOnVector(e),this.sub(fs)}reflect(e){return this.sub(fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xa.prototype.isVector3=!0;let F=Xa;const fs=new F,no=new kt,Za=class Za{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],L=n[7],u=n[2],p=n[5],v=n[8],x=r[0],f=r[3],h=r[6],E=r[1],R=r[4],y=r[7],C=r[2],b=r[5],m=r[8];return s[0]=a*x+o*E+c*C,s[3]=a*f+o*R+c*b,s[6]=a*h+o*y+c*m,s[1]=l*x+d*E+L*C,s[4]=l*f+d*R+L*b,s[7]=l*h+d*y+L*m,s[2]=u*x+p*E+v*C,s[5]=u*f+p*R+v*b,s[8]=u*h+p*y+v*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*s*d+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],L=d*a-o*l,u=o*c-d*s,p=l*s-a*c,v=t*L+n*u+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=L*x,e[1]=(r*l-d*n)*x,e[2]=(o*n-r*a)*x,e[3]=u*x,e[4]=(d*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hs.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hs.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Za.prototype.isMatrix3=!0;let Fe=Za;const hs=new Fe,io=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kc(){const i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===et&&(r.r=Sn(r.r),r.g=Sn(r.g),r.b=Sn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===In?qr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:et,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}const Ze=kc();function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ni;class Vc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ni===void 0&&(ni=Kr("canvas")),ni.width=e.width,ni.height=e.height;const r=ni.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Sn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wc=0;class za{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ls(r[a].image)):s.push(Ls(r[a]))}else s=Ls(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ls(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let Xc=0;const ps=new F;class Pt extends Jn{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=Qt,r=Qt,s=Ft,a=Nn,o=cn,c=Xt,l=Pt.DEFAULT_ANISOTROPY,d=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Bn(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ps).x}get height(){return this.source.getSize(ps).y}get depth(){return this.source.getSize(ps).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Qt:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Qt:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=ll;Pt.DEFAULT_ANISOTROPY=1;const qa=class qa{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],d=c[4],L=c[8],u=c[1],p=c[5],v=c[9],x=c[2],f=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(L-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(L+x)<.1&&Math.abs(v+f)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(l+1)/2,y=(p+1)/2,C=(h+1)/2,b=(d+u)/4,m=(L+x)/4,S=(v+f)/4;return R>y&&R>C?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=b/n,s=m/n):y>C?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=S/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=m/s,r=S/s),this.set(n,r,s,t),this}let E=Math.sqrt((f-v)*(f-v)+(L-x)*(L-x)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(f-v)/E,this.y=(L-x)/E,this.z=(u-d)/E,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qa.prototype.isVector4=!0;let ht=qa;class Zc extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Pt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new za(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sl extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qc extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const es=class es{constructor(e,t,n,r,s,a,o,c,l,d,L,u,p,v,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,d,L,u,p,v,x,f)}set(e,t,n,r,s,a,o,c,l,d,L,u,p,v,x,f){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=L,h[14]=u,h[3]=p,h[7]=v,h[11]=x,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new es().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ii.setFromMatrixColumn(e,0).length(),s=1/ii.setFromMatrixColumn(e,1).length(),a=1/ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),L=Math.sin(s);if(e.order==="XYZ"){const u=a*d,p=a*L,v=o*d,x=o*L;t[0]=c*d,t[4]=-c*L,t[8]=l,t[1]=p+v*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*d,p=c*L,v=l*d,x=l*L;t[0]=u+x*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*L,t[5]=a*d,t[9]=-o,t[2]=p*o-v,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*d,p=c*L,v=l*d,x=l*L;t[0]=u-x*o,t[4]=-a*L,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*d,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*d,p=a*L,v=o*d,x=o*L;t[0]=c*d,t[4]=v*l-p,t[8]=u*l+x,t[1]=c*L,t[5]=x*l+u,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,p=a*l,v=o*c,x=o*l;t[0]=c*d,t[4]=x-u*L,t[8]=v*L+p,t[1]=L,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*L+v,t[10]=u-x*L}else if(e.order==="XZY"){const u=a*c,p=a*l,v=o*c,x=o*l;t[0]=c*d,t[4]=-L,t[8]=l*d,t[1]=u*L+x,t[5]=a*d,t[9]=p*L-v,t[2]=v*L-p,t[6]=o*d,t[10]=x*L+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yc,e,Kc)}lookAt(e,t,n){const r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),An.crossVectors(n,Gt),An.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),An.crossVectors(n,Gt)),An.normalize(),fr.crossVectors(Gt,An),r[0]=An.x,r[4]=fr.x,r[8]=Gt.x,r[1]=An.y,r[5]=fr.y,r[9]=Gt.y,r[2]=An.z,r[6]=fr.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],L=n[5],u=n[9],p=n[13],v=n[2],x=n[6],f=n[10],h=n[14],E=n[3],R=n[7],y=n[11],C=n[15],b=r[0],m=r[4],S=r[8],z=r[12],I=r[1],U=r[5],G=r[9],Z=r[13],P=r[2],W=r[6],K=r[10],H=r[14],ne=r[3],V=r[7],Q=r[11],j=r[15];return s[0]=a*b+o*I+c*P+l*ne,s[4]=a*m+o*U+c*W+l*V,s[8]=a*S+o*G+c*K+l*Q,s[12]=a*z+o*Z+c*H+l*j,s[1]=d*b+L*I+u*P+p*ne,s[5]=d*m+L*U+u*W+p*V,s[9]=d*S+L*G+u*K+p*Q,s[13]=d*z+L*Z+u*H+p*j,s[2]=v*b+x*I+f*P+h*ne,s[6]=v*m+x*U+f*W+h*V,s[10]=v*S+x*G+f*K+h*Q,s[14]=v*z+x*Z+f*H+h*j,s[3]=E*b+R*I+y*P+C*ne,s[7]=E*m+R*U+y*W+C*V,s[11]=E*S+R*G+y*K+C*Q,s[15]=E*z+R*Z+y*H+C*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],L=e[6],u=e[10],p=e[14],v=e[3],x=e[7],f=e[11],h=e[15],E=c*p-l*u,R=o*p-l*L,y=o*u-c*L,C=a*p-l*d,b=a*u-c*d,m=a*L-o*d;return t*(x*E-f*R+h*y)-n*(v*E-f*C+h*b)+r*(v*R-x*C+h*m)-s*(v*y-x*b+f*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(s*d-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],L=e[9],u=e[10],p=e[11],v=e[12],x=e[13],f=e[14],h=e[15],E=t*o-n*a,R=t*c-r*a,y=t*l-s*a,C=n*c-r*o,b=n*l-s*o,m=r*l-s*c,S=d*x-L*v,z=d*f-u*v,I=d*h-p*v,U=L*f-u*x,G=L*h-p*x,Z=u*h-p*f,P=E*Z-R*G+y*U+C*I-b*z+m*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/P;return e[0]=(o*Z-c*G+l*U)*W,e[1]=(r*G-n*Z-s*U)*W,e[2]=(x*m-f*b+h*C)*W,e[3]=(u*b-L*m-p*C)*W,e[4]=(c*I-a*Z-l*z)*W,e[5]=(t*Z-r*I+s*z)*W,e[6]=(f*y-v*m-h*R)*W,e[7]=(d*m-u*y+p*R)*W,e[8]=(a*G-o*I+l*S)*W,e[9]=(n*I-t*G-s*S)*W,e[10]=(v*b-x*y+h*E)*W,e[11]=(L*y-d*b-p*E)*W,e[12]=(o*z-a*U-c*S)*W,e[13]=(t*U-n*z+r*S)*W,e[14]=(x*R-v*C-f*E)*W,e[15]=(d*C-L*R+u*E)*W,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+n,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,L=o+o,u=s*l,p=s*d,v=s*L,x=a*d,f=a*L,h=o*L,E=c*l,R=c*d,y=c*L,C=n.x,b=n.y,m=n.z;return r[0]=(1-(x+h))*C,r[1]=(p+y)*C,r[2]=(v-R)*C,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(u+h))*b,r[6]=(f+E)*b,r[7]=0,r[8]=(v+R)*m,r[9]=(f-E)*m,r[10]=(1-(u+x))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ii.set(r[0],r[1],r[2]).length();const o=ii.set(r[4],r[5],r[6]).length(),c=ii.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Yt.copy(this);const l=1/a,d=1/o,L=1/c;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=d,Yt.elements[5]*=d,Yt.elements[6]*=d,Yt.elements[8]*=L,Yt.elements[9]*=L,Yt.elements[10]*=L,t.setFromRotationMatrix(Yt),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=jt,c=!1){const l=this.elements,d=2*s/(t-e),L=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let v,x;if(c)v=s/(a-s),x=a*s/(a-s);else if(o===jt)v=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Yr)v=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=L,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=jt,c=!1){const l=this.elements,d=2/(t-e),L=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let v,x;if(c)v=1/(a-s),x=a/(a-s);else if(o===jt)v=-2/(a-s),x=-(a+s)/(a-s);else if(o===Yr)v=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=L,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};es.prototype.isMatrix4=!0;let ot=es;const ii=new F,Yt=new ot,Yc=new F(0,0,0),Kc=new F(1,1,1),An=new F,fr=new F,Gt=new F,so=new ot,ao=new kt;class En{constructor(e=0,t=0,n=0,r=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],L=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-L,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-L,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(L,-1,1)),Math.abs(L)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-L,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ao.setFromEuler(this),this.setFromQuaternion(ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ga{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $c=0;const oo=new F,ri=new kt,pn=new ot,hr=new F,Ni=new F,Jc=new F,Qc=new kt,lo=new F(1,0,0),co=new F(0,1,0),uo=new F(0,0,1),fo={type:"added"},jc={type:"removed"},si={type:"childadded",child:null},ms={type:"childremoved",child:null};class Bt extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new F,t=new En,n=new kt,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Fe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(lo,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(uo,e)}translateOnAxis(e,t){return oo.copy(e).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lo,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(uo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Ni,hr,this.up):pn.lookAt(hr,Ni,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(pn),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fo),si.child=e,this.dispatchEvent(si),si.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jc),ms.child=e,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fo),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,e,Jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Qc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const L=c[l];s(e.shapes,L)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),L=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),L.length>0&&(n.shapes=L),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new F(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xi extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eu={type:"move"};class gs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,n),h=this._getHandJoint(l,x);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}const d=l.joints["index-finger-tip"],L=l.joints["thumb-tip"],u=d.position.distanceTo(L.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function _s(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=Fa(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=_s(a,s,e+1/3),this.g=_s(a,s,e),this.b=_s(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){const n=El[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return Ze.workingToColorSpace(wt.copy(this),e),Math.round(Xe(wt.r*255,0,255))*65536+Math.round(Xe(wt.g*255,0,255))*256+Math.round(Xe(wt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(wt.copy(this),t);const n=wt.r,r=wt.g,s=wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const L=a-o;switch(l=d<=.5?L/(a+o):L/(2-a-o),a){case n:c=(r-s)/L+(r<s?6:0);break;case r:c=(s-n)/L+2;break;case s:c=(n-r)/L+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Ct){Ze.workingToColorSpace(wt.copy(this),e);const t=wt.r,n=wt.g,r=wt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Lr);const n=Qi(Rn.h,Lr.h,t),r=Qi(Rn.s,Lr.s,t),s=Qi(Rn.l,Lr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wt=new je;je.NAMES=El;class tu extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Kt=new F,mn=new F,vs=new F,gn=new F,ai=new F,oi=new F,ho=new F,xs=new F,Ms=new F,Ss=new F,Es=new ht,ys=new ht,Ts=new ht;class Zt{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kt.subVectors(r,t),mn.subVectors(n,t),vs.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(mn),c=Kt.dot(vs),l=mn.dot(mn),d=mn.dot(vs),L=a*l-o*o;if(L===0)return s.set(0,0,0),null;const u=1/L,p=(l*c-o*d)*u,v=(a*d-o*c)*u;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gn.x),c.addScaledVector(a,gn.y),c.addScaledVector(o,gn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Es.setScalar(0),ys.setScalar(0),Ts.setScalar(0),Es.fromBufferAttribute(e,t),ys.fromBufferAttribute(e,n),Ts.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Es,s.x),a.addScaledVector(ys,s.y),a.addScaledVector(Ts,s.z),a}static isFrontFacing(e,t,n,r){return Kt.subVectors(n,t),mn.subVectors(e,t),Kt.cross(mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Kt.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Zt.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Zt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;ai.subVectors(r,n),oi.subVectors(s,n),xs.subVectors(e,n);const c=ai.dot(xs),l=oi.dot(xs);if(c<=0&&l<=0)return t.copy(n);Ms.subVectors(e,r);const d=ai.dot(Ms),L=oi.dot(Ms);if(d>=0&&L<=d)return t.copy(r);const u=c*L-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(ai,a);Ss.subVectors(e,s);const p=ai.dot(Ss),v=oi.dot(Ss);if(v>=0&&p<=v)return t.copy(s);const x=p*l-c*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(oi,o);const f=d*v-p*L;if(f<=0&&L-d>=0&&p-v>=0)return ho.subVectors(s,r),o=(L-d)/(L-d+(p-v)),t.copy(r).addScaledVector(ho,o);const h=1/(f+x+u);return a=x*h,o=u*h,t.copy(n).addScaledVector(ai,a).addScaledVector(oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ir{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(s,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ui),mr.subVectors(this.max,Ui),li.subVectors(e.a,Ui),ci.subVectors(e.b,Ui),ui.subVectors(e.c,Ui),wn.subVectors(ci,li),Cn.subVectors(ui,ci),Wn.subVectors(li,ui);let t=[0,-wn.z,wn.y,0,-Cn.z,Cn.y,0,-Wn.z,Wn.y,wn.z,0,-wn.x,Cn.z,0,-Cn.x,Wn.z,0,-Wn.x,-wn.y,wn.x,0,-Cn.y,Cn.x,0,-Wn.y,Wn.x,0];return!bs(t,li,ci,ui,mr)||(t=[1,0,0,0,1,0,0,0,1],!bs(t,li,ci,ui,mr))?!1:(gr.crossVectors(wn,Cn),t=[gr.x,gr.y,gr.z],bs(t,li,ci,ui,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new F,new F,new F,new F,new F,new F,new F,new F],$t=new F,pr=new ir,li=new F,ci=new F,ui=new F,wn=new F,Cn=new F,Wn=new F,Ui=new F,mr=new F,gr=new F,Xn=new F;function bs(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Xn.fromArray(i,s);const o=r.x*Math.abs(Xn.x)+r.y*Math.abs(Xn.y)+r.z*Math.abs(Xn.z),c=e.dot(Xn),l=t.dot(Xn),d=n.dot(Xn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const gt=new F,_r=new ke;let nu=0;class Fn extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?ts(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oa(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ba(e,this.array)}}class yl extends Fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tl extends Fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class zt extends Fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const iu=new ir,Fi=new F,As=new F;class ns{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):iu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fi.subVectors(e,this.center);const t=Fi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(As.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fi.copy(e.center).add(As)),this.expandByPoint(Fi.copy(e.center).sub(As))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ru=0;const Wt=new ot,Rs=new Bt,di=new F,Ht=new ir,Oi=new ir,Mt=new F;class hn extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ec(e)?Tl:yl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return Rs.lookAt(e),Rs.updateMatrix(),this.applyMatrix4(Rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(Mt.addVectors(Ht.min,Oi.min),Ht.expandByPoint(Mt),Mt.addVectors(Ht.max,Oi.max),Ht.expandByPoint(Mt)):(Ht.expandByPoint(Oi.min),Ht.expandByPoint(Oi.max))}Ht.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Mt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Mt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Mt.fromBufferAttribute(o,l),c&&(di.fromBufferAttribute(e,l),Mt.add(di)),r=Math.max(r,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new F,c[z]=new F;const d=new F,L=new F,u=new F,p=new ke,v=new ke,x=new ke,f=new F,h=new F;function E(z,I,U){l[z]=l[I]=l[U]=1,d.fromBufferAttribute(n,z),L.fromBufferAttribute(n,I),u.fromBufferAttribute(n,U),p.fromBufferAttribute(s,z),v.fromBufferAttribute(s,I),x.fromBufferAttribute(s,U),L.sub(d),u.sub(d),v.sub(p),x.sub(p);const G=1/(v.x*x.y-x.x*v.y);isFinite(G)&&(f.copy(L).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(G),h.copy(u).multiplyScalar(v.x).addScaledVector(L,-x.x).multiplyScalar(G),o[z].add(f),o[I].add(f),o[U].add(f),c[z].add(h),c[I].add(h),c[U].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let z=0,I=R.length;z<I;++z){const U=R[z],G=U.start,Z=U.count;for(let P=G,W=G+Z;P<W;P+=3)E(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new F,C=new F,b=new F,m=new F;function S(z){b.fromBufferAttribute(r,z),m.copy(b);const I=o[z];y.copy(I),y.sub(b.multiplyScalar(b.dot(I))).normalize(),C.crossVectors(m,I);const G=C.dot(c[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,G)}for(let z=0,I=n.count;z<I;++z)l[z]&&S(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,d=new F,L=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){const v=e.getX(u+0),x=e.getX(u+1),f=e.getX(u+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),d.subVectors(a,s),L.subVectors(r,s),d.cross(L),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(d),c.add(d),l.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,s),L.subVectors(r,s),d.cross(L),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,L=o.normalized,u=new l.constructor(c.length*d);let p=0,v=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*d;for(let h=0;h<d;h++)u[v++]=l[p++]}return new Fn(u,d,L)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,L=l.length;d<L;d++){const u=l[d],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let L=0,u=l.length;L<u;L++){const p=l[L];d.push(p.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],L=s[l];for(let u=0,p=L.length;u<p;u++)d.push(L[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const L=a[l];this.addGroup(L.start,L.count,L.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class su{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Lo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Lo(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Nt=new F;class Jr{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?ts(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Jr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oa(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ba(e,this.data.array)}}const ws=new F,au=new F,ou=new Fe;class Dn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ws.subVectors(n,t).cross(au.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ws),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ou.getNormalMatrix(e),r=this.coplanarPoint(ws).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lu=0;class rr extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Ki,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=jo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class bl extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fi;const Bi=new F,hi=new F,Li=new F,pi=new ke,zi=new ke,Al=new ot,vr=new F,Gi=new F,xr=new F,po=new ke,Cs=new ke,mo=new ke;class cu extends Bt{constructor(e=new bl){if(super(),this.isSprite=!0,this.type="Sprite",fi===void 0){fi=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new su(t,5);fi.setIndex([0,1,2,0,2,3]),fi.setAttribute("position",new Jr(n,3,0,!1)),fi.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=fi,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hi.setFromMatrixScale(this.matrixWorld),Al.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hi.multiplyScalar(-Li.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Mr(vr.set(-.5,-.5,0),Li,a,hi,r,s),Mr(Gi.set(.5,-.5,0),Li,a,hi,r,s),Mr(xr.set(.5,.5,0),Li,a,hi,r,s),po.set(0,0),Cs.set(1,0),mo.set(1,1);let o=e.ray.intersectTriangle(vr,Gi,xr,!1,Bi);if(o===null&&(Mr(Gi.set(-.5,.5,0),Li,a,hi,r,s),Cs.set(0,1),o=e.ray.intersectTriangle(vr,xr,Gi,!1,Bi),o===null))return;const c=e.ray.origin.distanceTo(Bi);c<e.near||c>e.far||t.push({distance:c,point:Bi.clone(),uv:Zt.getInterpolation(Bi,vr,Gi,xr,po,Cs,mo,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Mr(i,e,t,n,r,s){pi.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(zi.x=s*pi.x-r*pi.y,zi.y=r*pi.x+s*pi.y):zi.copy(pi),i.copy(e),i.x+=zi.x,i.y+=zi.y,i.applyMatrix4(Al)}const vn=new F,Ps=new F,Sr=new F,Er=new F;class Rl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ps.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Ps);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=Er.dot(this.direction),c=-Er.dot(Sr),l=Er.lengthSq(),d=Math.abs(1-a*a);let L,u,p,v;if(d>0)if(L=a*c-o,u=a*o-c,v=s*d,L>=0)if(u>=-v)if(u<=v){const x=1/d;L*=x,u*=x,p=L*(L+a*u+2*o)+u*(a*L+u+2*c)+l}else u=s,L=Math.max(0,-(a*u+o)),p=-L*L+u*(u+2*c)+l;else u=-s,L=Math.max(0,-(a*u+o)),p=-L*L+u*(u+2*c)+l;else u<=-v?(L=Math.max(0,-(-a*s+o)),u=L>0?-s:Math.min(Math.max(-s,-c),s),p=-L*L+u*(u+2*c)+l):u<=v?(L=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(L=Math.max(0,-(a*s+o)),u=L>0?s:Math.min(Math.max(-s,-c),s),p=-L*L+u*(u+2*c)+l);else u=a>0?-s:s,L=Math.max(0,-(a*u+o)),p=-L*L+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,L),r&&r.copy(Ps).addScaledVector(Sr,u),p}intersectSphere(e,t){if(e.radius<0)return null;vn.subVectors(e.center,this.origin);const n=vn.dot(this.direction),r=vn.dot(vn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,L=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),L>=0?(o=(e.min.z-u.z)*L,c=(e.max.z-u.z)*L):(o=(e.max.z-u.z)*L,c=(e.min.z-u.z)*L),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,L=e.x-a.x,u=e.y-a.y,p=e.z-a.z,v=t.x-a.x,x=t.y-a.y,f=t.z-a.z,h=n.x-a.x,E=n.y-a.y,R=n.z-a.z,y=Math.abs(c),C=Math.abs(l),b=Math.abs(d);let m,S,z,I,U,G,Z,P,W,K,H,ne;if(y>=C&&y>=b?(z=c,G=L,W=v,ne=h,c>=0?(m=l,S=d,I=u,U=p,Z=x,P=f,K=E,H=R):(m=d,S=l,I=p,U=u,Z=f,P=x,K=R,H=E)):C>=b?(z=l,G=u,W=x,ne=E,l>=0?(m=d,S=c,I=p,U=L,Z=f,P=v,K=R,H=h):(m=c,S=d,I=L,U=p,Z=v,P=f,K=h,H=R)):(z=d,G=p,W=f,ne=R,d>=0?(m=c,S=l,I=L,U=u,Z=v,P=x,K=h,H=E):(m=l,S=c,I=u,U=L,Z=x,P=v,K=E,H=h)),z===0)return null;const V=m/z,Q=S/z,j=1/z,xe=I-V*G,we=U-Q*G,q=Z-V*W,me=P-Q*W,ve=K-V*ne,Te=H-Q*ne,ce=ve*me-Te*q,Ne=xe*Te-we*ve,lt=q*we-me*xe;if(r){if(ce<0||Ne<0||lt<0)return null}else if((ce<0||Ne<0||lt<0)&&(ce>0||Ne>0||lt>0))return null;const Ce=ce+Ne+lt;if(Ce===0)return null;const $e=j*(ce*G+Ne*W+lt*ne);return(Ce>0?$e<0:$e>0)?null:this.at($e/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zi extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const go=new ot,Zn=new Rl,yr=new ns,_o=new F,Tr=new F,br=new F,Ar=new F,Ds=new F,Rr=new F,vo=new F,wr=new F;class en extends Bt{constructor(e=new hn,t=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Rr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],L=s[c];d!==0&&(Ds.fromBufferAttribute(L,e),a?Rr.addScaledVector(Ds,d):Rr.addScaledVector(Ds.sub(t),d))}t.add(Rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(yr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(yr,_o)===null||Zn.origin.distanceToSquared(_o)>(e.far-e.near)**2))&&(go.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(go),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,L=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){const f=u[v],h=a[f.materialIndex],E=Math.max(f.start,p.start),R=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,C=R;y<C;y+=3){const b=o.getX(y),m=o.getX(y+1),S=o.getX(y+2);r=Cr(this,h,e,n,l,d,L,b,m,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=v,h=x;f<h;f+=3){const E=o.getX(f),R=o.getX(f+1),y=o.getX(f+2);r=Cr(this,a,e,n,l,d,L,E,R,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){const f=u[v],h=a[f.materialIndex],E=Math.max(f.start,p.start),R=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let y=E,C=R;y<C;y+=3){const b=y,m=y+1,S=y+2;r=Cr(this,h,e,n,l,d,L,b,m,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=v,h=x;f<h;f+=3){const E=f,R=f+1,y=f+2;r=Cr(this,a,e,n,l,d,L,E,R,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function uu(i,e,t,n,r,s,a,o){let c;if(e.side===Ot?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Yn,o),c===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(wr);return l<t.near||l>t.far?null:{distance:l,point:wr.clone(),object:i}}function Cr(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Tr),i.getVertexPosition(c,br),i.getVertexPosition(l,Ar);const d=uu(i,e,t,n,Tr,br,Ar,vo);if(d){const L=new F;Zt.getBarycoord(vo,Tr,br,Ar,L),r&&(d.uv=Zt.getInterpolatedAttribute(r,o,c,l,L,new ke)),s&&(d.uv1=Zt.getInterpolatedAttribute(s,o,c,l,L,new ke)),a&&(d.normal=Zt.getInterpolatedAttribute(a,o,c,l,L,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new F,materialIndex:0};Zt.getNormal(Tr,br,Ar,u.normal),d.face=u,d.barycoord=L}return d}class du extends Pt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Et,d=Et,L,u){super(null,a,o,c,l,d,r,s,L,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qn=new ns,fu=new ke(.5,.5),Pr=new F;class Qr{constructor(e=new Dn,t=new Dn,n=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],L=s[5],u=s[6],p=s[7],v=s[8],x=s[9],f=s[10],h=s[11],E=s[12],R=s[13],y=s[14],C=s[15];if(r[0].setComponents(l-a,p-d,h-v,C-E).normalize(),r[1].setComponents(l+a,p+d,h+v,C+E).normalize(),r[2].setComponents(l+o,p+L,h+x,C+R).normalize(),r[3].setComponents(l-o,p-L,h-x,C-R).normalize(),n)r[4].setComponents(c,u,f,y).normalize(),r[5].setComponents(l-c,p-u,h-f,C-y).normalize();else if(r[4].setComponents(l-c,p-u,h-f,C-y).normalize(),t===jt)r[5].setComponents(l+c,p+u,h+f,C+y).normalize();else if(t===Yr)r[5].setComponents(c,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){qn.center.set(0,0,0);const t=fu.distanceTo(e.center);return qn.radius=.7071067811865476+t,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Pr.x=r.normal.x>0?e.max.x:e.min.x,Pr.y=r.normal.y>0?e.max.y:e.min.y,Pr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xo=new ot;class Ha{constructor(){this.coordinateSystem=jt,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];xo.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Qr),n[r].setFromProjectionMatrix(xo,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Ha().copy(this)}}class wl extends Pt{constructor(e=[],t=Mi,n,r,s,a,o,c,l,d){super(e,t,n,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class is extends Pt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei extends Pt{constructor(e,t,n=dn,r,s,a,o=Et,c=Et,l,d=On,L=1){if(d!==On&&d!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:L};super(u,r,s,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Cl extends Ei{constructor(e,t=dn,n=Mi,r,s,a=Et,o=Et,c,l=On){const d={width:e,height:e,depth:1},L=[d,d,d,d,d,d];super(e,e,t,n,r,s,a,o,c,l),this.image=L,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Pl extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class sr extends hn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],L=[];let u=0,p=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(L,2));function v(x,f,h,E,R,y,C,b,m,S,z){const I=y/m,U=C/S,G=y/2,Z=C/2,P=b/2,W=m+1,K=S+1;let H=0,ne=0;const V=new F;for(let Q=0;Q<K;Q++){const j=Q*U-Z;for(let xe=0;xe<W;xe++){const we=xe*I-G;V[x]=we*E,V[f]=j*R,V[h]=P,l.push(V.x,V.y,V.z),V[x]=0,V[f]=0,V[h]=b>0?1:-1,d.push(V.x,V.y,V.z),L.push(xe/m),L.push(1-Q/S),H+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<m;j++){const xe=u+j+W*Q,we=u+j+W*(Q+1),q=u+(j+1)+W*(Q+1),me=u+(j+1)+W*Q;c.push(xe,we,me),c.push(we,q,me),ne+=6}o.addGroup(p,ne,z),p+=ne,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class yi extends hn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,d=c+1,L=e/o,u=t/c,p=[],v=[],x=[],f=[];for(let h=0;h<d;h++){const E=h*u-a;for(let R=0;R<l;R++){const y=R*L-s;v.push(y,-E,0),x.push(0,0,1),f.push(R/o),f.push(1-h/c)}}for(let h=0;h<c;h++)for(let E=0;E<o;E++){const R=E+l*h,y=E+l*(h+1),C=E+1+l*(h+1),b=E+1+l*h;p.push(R,y,b),p.push(y,C,b)}this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ka extends hn{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],c=[],l=[],d=[];let L=e;const u=(t-e)/r,p=new F,v=new ke;for(let x=0;x<=r;x++){for(let f=0;f<=n;f++){const h=s+f/n*a;p.x=L*Math.cos(h),p.y=L*Math.sin(h),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,d.push(v.x,v.y)}L+=u}for(let x=0;x<r;x++){const f=x*(n+1);for(let h=0;h<n;h++){const E=h+f,R=E,y=E+n+1,C=E+n+2,b=E+1;o.push(R,y,b),o.push(y,C,b)}}this.setIndex(o),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}function Ti(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Mo(r))r.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Mo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Ut(i){const e={};for(let t=0;t<i.length;t++){const n=Ti(i[t]);for(const r in n)e[r]=n[r]}return e}function Mo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Lu={clone:Ti,merge:Ut};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=hu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(r.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[n].value=new F().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gu extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _u extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vu extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dr=new F,Ir=new kt,rn=new F;class Il extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dr,Ir,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Ir,rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dr,Ir,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Ir,rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new F,So=new ke,Eo=new ke;class Jt extends Il{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ji*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,So,Eo),t.subVectors(Eo,So)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ji*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xu extends Il{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const mi=-90,gi=1;class Ta extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(mi,gi,e,t);r.layers=this.layers,this.add(r);const s=new Jt(mi,gi,e,t);s.layers=this.layers,this.add(s);const a=new Jt(mi,gi,e,t);a.layers=this.layers,this.add(a);const o=new Jt(mi,gi,e,t);o.layers=this.layers,this.add(o);const c=new Jt(mi,gi,e,t);c.layers=this.layers,this.add(c);const l=new Jt(mi,gi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,L=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(L,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Mu extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const yo=new ot;class Su{constructor(e,t,n=0,r=1/0){this.ray=new Rl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yo),this}intersectObject(e,t=!0,n=[]){return ba(e,this,n,t),n.sort(To),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ba(e[r],this,n,t);return n.sort(To),n}}function To(i,e){return i.distance-e.distance}function ba(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)ba(s[a],e,t,!0)}}function bo(i,e,t,n){const r=Eu(n);switch(t){case hl:return i*e;case pl:return i*e/r.components*r.byteLength;case Ia:return i*e/r.components*r.byteLength;case Kn:return i*e*2/r.components*r.byteLength;case Na:return i*e*2/r.components*r.byteLength;case Ll:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case Ua:return i*e*4/r.components*r.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $s:case Qs:return Math.max(i,16)*Math.max(e,8)/4;case Ks:case Js:return Math.max(i,8)*Math.max(e,8)/2;case js:case ea:case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case Wr:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case va:case xa:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xr:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Eu(i){switch(i){case Xt:case cl:return{byteLength:1,components:1};case tr:case ul:case fn:return{byteLength:2,components:1};case Pa:case Da:return{byteLength:2,components:4};case dn:case Ca:case ln:return{byteLength:4,components:1};case dl:case fl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nl(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function yu(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,L=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:L}}function n(o,c,l){const d=c.array,L=c.updateRanges;if(i.bindBuffer(l,o),L.length===0)i.bufferSubData(l,0,d);else{L.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<L.length;p++){const v=L[u],x=L[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,L[u]=x)}L.length=u+1;for(let p=0,v=L.length;p<v;p++){const x=L[p];i.bufferSubData(l,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,zu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,md=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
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
#endif`,Sd=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ed=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nd=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bd=`#if defined( USE_MORPHCOLORS )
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
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uf=`float getShadowMask() {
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
}`,df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Df=`#if DEPTH_PACKING == 3200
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
}`,If=`#define DISTANCE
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
}`,Nf=`#define DISTANCE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,Vf=`#define MATCAP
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
}`,Wf=`#define MATCAP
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
}`,Xf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,qf=`#define PHONG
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
}`,Yf=`#define PHONG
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
}`,Kf=`#define STANDARD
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
}`,$f=`#define STANDARD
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
}`,Jf=`#define TOON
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
}`,Qf=`#define TOON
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
}`,jf=`uniform float size;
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
}`,eh=`uniform vec3 diffuse;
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
}`,th=`#include <common>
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
}`,nh=`uniform vec3 color;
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
}`,ih=`uniform float rotation;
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
}`,rh=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Tu,alphahash_pars_fragment:bu,alphamap_fragment:Au,alphamap_pars_fragment:Ru,alphatest_fragment:wu,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:Du,batching_pars_vertex:Iu,batching_vertex:Nu,begin_vertex:Uu,beginnormal_vertex:Fu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:zu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Vu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:Zu,color_vertex:qu,common:Yu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:$u,displacementmap_vertex:Ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:ju,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:rd,envmap_pars_vertex:sd,envmap_physical_pars_fragment:md,envmap_vertex:ad,fog_vertex:od,fog_pars_vertex:ld,fog_fragment:cd,fog_pars_fragment:ud,gradientmap_pars_fragment:dd,lightmap_pars_fragment:fd,lights_lambert_fragment:hd,lights_lambert_pars_fragment:Ld,lights_pars_begin:pd,lights_toon_fragment:gd,lights_toon_pars_fragment:_d,lights_phong_fragment:vd,lights_phong_pars_fragment:xd,lights_physical_fragment:Md,lights_physical_pars_fragment:Sd,lights_fragment_begin:Ed,lights_fragment_maps:yd,lights_fragment_end:Td,lightprobes_pars_fragment:bd,logdepthbuf_fragment:Ad,logdepthbuf_pars_fragment:Rd,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Dd,map_particle_fragment:Id,map_particle_pars_fragment:Nd,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Od,morphcolor_vertex:Bd,morphnormal_vertex:zd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Hd,normal_fragment_begin:kd,normal_fragment_maps:Vd,normal_pars_fragment:Wd,normal_pars_vertex:Xd,normal_vertex:Zd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:Jd,opaque_fragment:Qd,packing:jd,premultiplied_alpha_fragment:ef,project_vertex:tf,dithering_fragment:nf,dithering_pars_fragment:rf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:af,shadowmap_pars_fragment:of,shadowmap_pars_vertex:lf,shadowmap_vertex:cf,shadowmask_pars_fragment:uf,skinbase_vertex:df,skinning_pars_vertex:ff,skinning_vertex:hf,skinnormal_vertex:Lf,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:_f,transmission_fragment:vf,transmission_pars_fragment:xf,uv_pars_fragment:Mf,uv_pars_vertex:Sf,uv_vertex:Ef,worldpos_vertex:yf,background_vert:Tf,background_frag:bf,backgroundCube_vert:Af,backgroundCube_frag:Rf,cube_vert:wf,cube_frag:Cf,depth_vert:Pf,depth_frag:Df,distance_vert:If,distance_frag:Nf,equirect_vert:Uf,equirect_frag:Ff,linedashed_vert:Of,linedashed_frag:Bf,meshbasic_vert:zf,meshbasic_frag:Gf,meshlambert_vert:Hf,meshlambert_frag:kf,meshmatcap_vert:Vf,meshmatcap_frag:Wf,meshnormal_vert:Xf,meshnormal_frag:Zf,meshphong_vert:qf,meshphong_frag:Yf,meshphysical_vert:Kf,meshphysical_frag:$f,meshtoon_vert:Jf,meshtoon_frag:Qf,points_vert:jf,points_frag:eh,shadow_vert:th,shadow_frag:nh,sprite_vert:ih,sprite_frag:rh},ge={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},on={basic:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Ut([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Ut([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Ut([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new je(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Ut([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Ut([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Ut([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Ut([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Ut([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Ut([ge.common,ge.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Ut([ge.lights,ge.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};on.physical={uniforms:Ut([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Nr={r:0,b:0,g:0},sh=new ot,Ul=new Fe;Ul.set(-1,0,0,0,1,0,0,0,1);function ah(i,e,t,n,r,s){const a=new je(0);let o=r===!0?0:1,c,l,d=null,L=0,u=null;function p(E){let R=E.isScene===!0?E.background:null;if(R&&R.isTexture){const y=E.backgroundBlurriness>0;R=e.get(R,y)}return R}function v(E){let R=!1;const y=p(E);y===null?f(a,o):y&&y.isColor&&(f(y,1),R=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,R){const y=p(R);y&&y.isCubeTexture?(l===void 0&&(l=new en(new sr(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ti(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,b,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sh.makeRotationFromEuler(R.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ul),l.material.toneMapped=Ze.getTransfer(y.colorSpace)!==et,(d!==y||L!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,L=y.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new en(new yi(2,2),new $n({name:"BackgroundMaterial",uniforms:Ti(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||L!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,L=y.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,R){E.getRGB(Nr,Dl(i)),t.buffers.color.setClear(Nr.r,Nr.g,Nr.b,R,s)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,R=1){a.set(E),o=R,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,f(a,o)},render:v,addToRenderList:x,dispose:h}}function oh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(U,G,Z,P,W){let K=!1;const H=L(U,P,Z,G);s!==H&&(s=H,l(s.object)),K=p(U,P,Z,W),K&&v(U,P,Z,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(U,G,Z,P),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function L(U,G,Z,P){const W=P.wireframe===!0;let K=n[G.id];K===void 0&&(K={},n[G.id]=K);const H=U.isInstancedMesh===!0?U.id:0;let ne=K[H];ne===void 0&&(ne={},K[H]=ne);let V=ne[Z.id];V===void 0&&(V={},ne[Z.id]=V);let Q=V[W];return Q===void 0&&(Q=u(c()),V[W]=Q),Q}function u(U){const G=[],Z=[],P=[];for(let W=0;W<t;W++)G[W]=0,Z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Z,attributeDivisors:P,object:U,attributes:{},index:null}}function p(U,G,Z,P){const W=s.attributes,K=G.attributes;let H=0;const ne=Z.getAttributes();for(const V in ne)if(ne[V].location>=0){const j=W[V];let xe=K[V];if(xe===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor)),j===void 0||j.attribute!==xe||xe&&j.data!==xe.data)return!0;H++}return s.attributesNum!==H||s.index!==P}function v(U,G,Z,P){const W={},K=G.attributes;let H=0;const ne=Z.getAttributes();for(const V in ne)if(ne[V].location>=0){let j=K[V];j===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));const xe={};xe.attribute=j,j&&j.data&&(xe.data=j.data),W[V]=xe,H++}s.attributes=W,s.attributesNum=H,s.index=P}function x(){const U=s.newAttributes;for(let G=0,Z=U.length;G<Z;G++)U[G]=0}function f(U){h(U,0)}function h(U,G){const Z=s.newAttributes,P=s.enabledAttributes,W=s.attributeDivisors;Z[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),W[U]!==G&&(i.vertexAttribDivisor(U,G),W[U]=G)}function E(){const U=s.newAttributes,G=s.enabledAttributes;for(let Z=0,P=G.length;Z<P;Z++)G[Z]!==U[Z]&&(i.disableVertexAttribArray(Z),G[Z]=0)}function R(U,G,Z,P,W,K,H){H===!0?i.vertexAttribIPointer(U,G,Z,W,K):i.vertexAttribPointer(U,G,Z,P,W,K)}function y(U,G,Z,P){x();const W=P.attributes,K=Z.getAttributes(),H=G.defaultAttributeValues;for(const ne in K){const V=K[ne];if(V.location>=0){let Q=W[ne];if(Q===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){const j=Q.normalized,xe=Q.itemSize,we=e.get(Q);if(we===void 0)continue;const q=we.buffer,me=we.type,ve=we.bytesPerElement,Te=me===i.INT||me===i.UNSIGNED_INT||Q.gpuType===Ca;if(Q.isInterleavedBufferAttribute){const ce=Q.data,Ne=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,lt=Q.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)h(V.location+Ce,ce.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)f(V.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ce=0;Ce<V.locationSize;Ce++)R(V.location+Ce,xe/V.locationSize,me,j,Ne*ve,(lt+xe/V.locationSize*Ce)*ve,Te)}else{if(Q.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)h(V.location+ce,Q.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<V.locationSize;ce++)f(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ce=0;ce<V.locationSize;ce++)R(V.location+ce,xe/V.locationSize,me,j,xe*ve,xe/V.locationSize*ce*ve,Te)}}else if(H!==void 0){const j=H[ne];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(V.location,j);break;case 3:i.vertexAttrib3fv(V.location,j);break;case 4:i.vertexAttrib4fv(V.location,j);break;default:i.vertexAttrib1fv(V.location,j)}}}}E()}function C(){z();for(const U in n){const G=n[U];for(const Z in G){const P=G[Z];for(const W in P){const K=P[W];for(const H in K)d(K[H].object),delete K[H];delete P[W]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;const G=n[U.id];for(const Z in G){const P=G[Z];for(const W in P){const K=P[W];for(const H in K)d(K[H].object),delete K[H];delete P[W]}}delete n[U.id]}function m(U){for(const G in n){const Z=n[G];for(const P in Z){const W=Z[P];if(W[U.id]===void 0)continue;const K=W[U.id];for(const H in K)d(K[H].object),delete K[H];delete W[U.id]}}}function S(U){for(const G in n){const Z=n[G],P=U.isInstancedMesh===!0?U.id:0,W=Z[P];if(W!==void 0){for(const K in W){const H=W[K];for(const ne in H)d(H[ne].object),delete H[ne];delete W[K]}delete Z[P],Object.keys(Z).length===0&&delete n[G]}}}function z(){I(),a=!0,s!==r&&(s=r,l(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:f,disableUnusedAttributes:E}}function lh(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let p=0;p<d;p++)u+=l[p];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ch(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(m){return!(m!==cn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const S=m===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Xt&&m!==ln&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ie("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const L=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&L===!1;t.reversedDepthBuffer===!0&&L===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&L===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:L,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:y,maxSamples:C,samples:b}}function uh(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Dn,o=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(L,u){const p=L.length!==0||u||n!==0||r;return r=u,n=L.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(L,u){t=d(L,u,0)},this.setState=function(L,u,p){const v=L.clippingPlanes,x=L.clipIntersection,f=L.clipShadows,h=i.get(L);if(!r||v===null||v.length===0||s&&!f)s?d(null):l();else{const E=s?0:n,R=E*4;let y=h.clippingState||null;c.value=y,y=d(v,u,R,p);for(let C=0;C!==R;++C)y[C]=t[C];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(L,u,p,v){const x=L!==null?L.length:0;let f=null;if(x!==0){if(f=c.value,v!==!0||f===null){const h=p+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<h)&&(f=new Float32Array(h));for(let R=0,y=p;R!==x;++R,y+=4)a.copy(L[R]).applyMatrix4(E,o),a.normal.toArray(f,y),f[y+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}class Va extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sr(5,5,5),s=new $n({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:vi});s.uniforms.tEquirect.value=t;const a=new en(r,s),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=Ft),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const Ao=256,dh=3,fh=20,Fl=256,Ol=16,hh=3,Lh=new F,ph=new je;class jr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new en(new sr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Lh}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const L=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(ph));const f=new Ta(n,r,d);return f.position.copy(o),f.update(c,e),c.autoClear=L,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Co(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ao,Ml(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===er?this._setSize(e.image.length===0?Ao:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ro(e,!1,!1),n=Math.log2(e)-dh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Mi||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Co()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mh(),this._integrationMaterial=gh());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ol);for(let a=0;a<=n;a++){const o=jr.lodToRoughness(a,n);if(a>n-hh)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Fl*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_h());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function Ro(i,e,t){return new Va(i,{minFilter:Nn,generateMipmaps:e,type:fn,colorSpace:Zr,depthBuffer:t})}function ar(i,e,t){return new $n({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Ot,blending:vi,depthTest:!1,depthWrite:!1})}function mh(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fl}u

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
	`)}function gh(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ol}},`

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
	`)}function _h(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fh}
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
	`)}function wo(){return ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Co(){return ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vh(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===os||p===ls)if(e.has(u)){const v=e.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const x=new Va(v.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,v=p===os||p===ls,x=p===Mi||p===er;if(v||x){let f=t.get(u);const h=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new jr(i)),f=v?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{const E=u.image;return v&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new jr(i)),f=v?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",d),f.texture):null}}}return u}function o(u,p){return p===os?u.mapping=Mi:p===ls&&(u.mapping=er),u}function c(u){let p=0;const v=6;for(let x=0;x<v;x++)u[x]!==void 0&&p++;return p===v}function l(u){const p=u.target;p.removeEventListener("dispose",l);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function L(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:L}}function xh(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Hr("WebGLRenderer: "+n+" extension not supported."),r}}}function Mh(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(const f in v.attributes)e.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete r[v.id],a.unregister(v);const x=s.get(v);x&&(e.remove(x),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(v){const x=v.attributes;for(const f in x)e.update(x[f],i.ARRAY_BUFFER)}function L(v){const x=v.index,f=v.attributes.position;let h=0;if(f===void 0)return;const E=x!==null?x.array.length:f.array.length/3-1,R=f.count>=65535?Tl:yl,y=new R(Math.ceil(E/3)*6,1),C=y.array;if(x!==null){const m=x.array;h=x.version;for(let S=0,z=0;S<E;S+=3){const I=m[S+0],U=m[S+1],G=m[S+2];C[z++]=I,C[z++]=U,C[z++]=U,C[z++]=G,C[z++]=G,C[z++]=I}}else{h=f.version;for(let m=0,S=0;m<E;m+=3){const z=m+0,I=m+1,U=m+2;C[S++]=z,C[S++]=I,C[S++]=I,C[S++]=U,C[S++]=U,C[S++]=z}}y.version=h;const b=s.get(v);b&&e.remove(b),s.set(v,y)}function u(v){const x=s.get(v);if(x){const f=v.index;f!==null&&x.version<f.version&&L(v)}else L(v);return s.get(v)}function p(){for(const v in r){const x=r[v].deref();x!==void 0&&c(x)}}return{get:l,update:d,getWireframeAttribute:u,dispose:p}}function Sh(i,e,t){let n;function r(L){n=L}let s,a;function o(L){s=L.type,a=L.bytesPerElement}function c(L,u){i.drawElements(n,u,s,L*a),t.update(u,n,1)}function l(L,u,p){p!==0&&(i.drawElementsInstanced(n,u,s,L*a,p),t.update(u,n,p))}function d(L,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,L,0,p);let x=0;for(let f=0;f<p;f++)x+=u[f];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Eh(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function yh(i,e,t){const n=new WeakMap,r=new ht;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,L=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==L){let z=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let R=0;p===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let y=o.attributes.position.count*R,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const b=new Float32Array(y*C*4*L),m=new Sl(b,y,C,L);m.type=ln,m.needsUpdate=!0;const S=R*4;for(let I=0;I<L;I++){const U=f[I],G=h[I],Z=E[I],P=y*C*4*I;for(let W=0;W<U.count;W++){const K=W*S;p===!0&&(r.fromBufferAttribute(U,W),b[P+K+0]=r.x,b[P+K+1]=r.y,b[P+K+2]=r.z,b[P+K+3]=0),v===!0&&(r.fromBufferAttribute(G,W),b[P+K+4]=r.x,b[P+K+5]=r.y,b[P+K+6]=r.z,b[P+K+7]=0),x===!0&&(r.fromBufferAttribute(Z,W),b[P+K+8]=r.x,b[P+K+9]=r.y,b[P+K+10]=r.z,b[P+K+11]=Z.itemSize===4?r.w:1)}}u={count:L,texture:m,size:new ke(y,C)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Th(i,e,t,n,r){let s=new WeakMap;function a(l){const d=r.render.frame,L=l.geometry,u=e.get(l,L);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==d&&(p.update(),s.set(p,d))}return u}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const bh={[tl]:"LINEAR_TONE_MAPPING",[nl]:"REINHARD_TONE_MAPPING",[il]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function Ah(i,e,t,n,r,s){const a=new un(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new hn;d.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new zt([0,2,0,0,2,0],2));const L=new gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new en(d,L),p=new xu(-1,1,1,-1,0,1);let v=null,x=null,f=!1,h,E=null,R=[],y=!1;this.setSize=function(C,b){a.setSize(C,b),o!==null&&o.setSize(C,b),c!==null&&c.setSize(C,b);for(let m=0;m<R.length;m++){const S=R[m];S.setSize&&S.setSize(C,b)}},this.setEffects=function(C){R=C,y=R.length>0&&R[0].isRenderPass===!0;const b=a.width,m=a.height;R.length>0&&o===null&&(o=new un(b,m,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new un(b,m,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&R.some(z=>z.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ei(b,m),s===!0&&(l.format=Un,l.type=Si)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let z=0;z<R.length;z++){const I=R[z];I.setSize&&I.setSize(b,m),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(C,b){if(f||C.toneMapping===Mn&&R.length===0)return!1;if(E=b,b!==null){const m=b.width,S=b.height;(a.width!==m||a.height!==S)&&this.setSize(m,S)}return y===!1&&C.setRenderTarget(a),h=C.toneMapping,C.toneMapping=Mn,!0},this.hasRenderPass=function(){return y},this.end=function(C,b){C.toneMapping=h,f=!0;let m=a,S=o;for(let z=0;z<R.length;z++){const I=R[z];I.enabled!==!1&&(I.render(C,S,m,b),I.needsSwap!==!1&&(m=S,S=S===o?c:o))}if(v!==C.outputColorSpace||x!==C.toneMapping){v=C.outputColorSpace,x=C.toneMapping,L.defines={},Ze.getTransfer(v)===et&&(L.defines.SRGB_TRANSFER="");const z=bh[x];z&&(L.defines[z]=""),L.needsUpdate=!0}L.uniforms.tDiffuse.value=m.texture,C.setRenderTarget(E),C.render(u,p),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),L.dispose()}}const Bl=new Pt,zl=new Ei(1,1),Gl=new Cl(1),Hl=new Sl,kl=new qc,Vl=new wl,Po=[],Do=[],Io=new Float32Array(16),No=new Float32Array(9),Uo=new Float32Array(4);function bi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Po[r];if(s===void 0&&(s=new Float32Array(r),Po[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rs(i,e){let t=Do[e];t===void 0&&(t=new Int32Array(e),Do[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Ch(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Ph(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Dh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Uo.set(n),i.uniformMatrix2fv(this.addr,!1,Uo),vt(t,n)}}function Ih(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;No.set(n),i.uniformMatrix3fv(this.addr,!1,No),vt(t,n)}}function Nh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(_t(t,n))return;Io.set(n),i.uniformMatrix4fv(this.addr,!1,Io),vt(t,n)}}function Uh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Oh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Bh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function zh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function Hh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function kh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function ss(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function Vh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ss(zl):s=Bl,t.setTexture2D(e||s,r)}function Wh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||kl,r)}function Xh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ss(Gl):s=Vl,t.setTextureCube(e||s,r)}function Zh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hl,r)}function qh(i){switch(i){case 5126:return Rh;case 35664:return wh;case 35665:return Ch;case 35666:return Ph;case 35674:return Dh;case 35675:return Ih;case 35676:return Nh;case 5124:case 35670:return Uh;case 35667:case 35671:return Fh;case 35668:case 35672:return Oh;case 35669:case 35673:return Bh;case 5125:return zh;case 36294:return Gh;case 36295:return Hh;case 36296:return kh;case 35678:case 36198:case 36298:case 36306:case 35682:return Vh;case 35679:case 36299:case 36307:return Wh;case 35680:case 36300:case 36308:case 36293:return Xh;case 36289:case 36303:case 36311:case 36292:return Zh}}function Yh(i,e){i.uniform1fv(this.addr,e)}function Kh(i,e){const t=bi(e,this.size,2);i.uniform2fv(this.addr,t)}function $h(i,e){const t=bi(e,this.size,3);i.uniform3fv(this.addr,t)}function Jh(i,e){const t=bi(e,this.size,4);i.uniform4fv(this.addr,t)}function Qh(i,e){const t=bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jh(i,e){const t=bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e1(i,e){const t=bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t1(i,e){i.uniform1iv(this.addr,e)}function n1(i,e){i.uniform2iv(this.addr,e)}function i1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function s1(i,e){i.uniform1uiv(this.addr,e)}function a1(i,e){i.uniform2uiv(this.addr,e)}function o1(i,e){i.uniform3uiv(this.addr,e)}function l1(i,e){i.uniform4uiv(this.addr,e)}function c1(i,e,t){const n=this.cache,r=e.length,s=rs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),vt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ss(zl):a=Bl;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function u1(i,e,t){const n=this.cache,r=e.length,s=rs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||kl,s[a])}function d1(i,e,t){const n=this.cache,r=e.length,s=rs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),vt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ss(Gl):a=Vl;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function f1(i,e,t){const n=this.cache,r=e.length,s=rs(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),vt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hl,s[a])}function h1(i){switch(i){case 5126:return Yh;case 35664:return Kh;case 35665:return $h;case 35666:return Jh;case 35674:return Qh;case 35675:return jh;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}class L1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qh(t.type)}}class p1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h1(t.type)}}class m1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Is=/(\w+)(\])?(\[|\.)?/g;function Fo(i,e){i.seq.push(e),i.map[e.id]=e}function g1(i,e,t){const n=i.name,r=n.length;for(Is.lastIndex=0;;){const s=Is.exec(n),a=Is.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Fo(t,l===void 0?new L1(o,i,e):new p1(o,i,e));break}else{let L=t.map[o];L===void 0&&(L=new m1(o),Fo(t,L)),t=L}}}class kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);g1(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Oo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _1=37297;let v1=0;function x1(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Bo=new Fe;function M1(i){Ze._getMatrix(Bo,Ze.workingColorSpace,i);const e=`mat3( ${Bo.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+x1(i.getShaderSource(e),o)}else return s}function S1(i,e){const t=M1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const E1={[tl]:"Linear",[nl]:"Reinhard",[il]:"Cineon",[rl]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[sl]:"Custom"};function y1(i,e){const t=E1[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new F;function T1(){Ze.getLuminanceCoefficients(Ur);const i=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qi).join(`
`)}function A1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qi(i){return i!==""}function Go(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ho(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(i){return i.replace(w1,C1)}function C1(i,e){const t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Aa(t)}const P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ko(i){return i.replace(P1,D1)}function D1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vo(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const I1={[Fr]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function N1(i){return I1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const U1={[er]:"ENVMAP_MODE_REFRACTION"};function F1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const O1={[el]:"ENVMAP_BLENDING_MULTIPLY",[fc]:"ENVMAP_BLENDING_MIX",[hc]:"ENVMAP_BLENDING_ADD"};function B1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O1[i.combine]||"ENVMAP_BLENDING_NONE"}function z1(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=N1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=F1(t),L=B1(t),u=b1(t),p=A1(s),v=r.createProgram();let x,f,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qi).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qi).join(`
`),f.length>0&&(f+=`
`)):(x=[Vo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),f=[Vo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+L:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?He.tonemapping_pars_fragment:"",t.toneMapping!==Mn?y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,S1("linearToOutputTexel",t.outputColorSpace),T1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),a=Aa(a),a=Go(a,t),a=Ho(a,t),o=Aa(o),o=Go(o,t),o=Ho(o,t),a=ko(a),o=ko(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=h+x+a,R=h+f+o,y=Oo(r,r.VERTEX_SHADER,E),C=Oo(r,r.FRAGMENT_SHADER,R);r.attachShader(v,y),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function b(I){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",G=r.getShaderInfoLog(y)||"",Z=r.getShaderInfoLog(C)||"",P=U.trim(),W=G.trim(),K=Z.trim();let H=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,C);else{const V=zo(r,y,"vertex"),Q=zo(r,C,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+V+`
`+Q)}else P!==""?Ie("WebGLProgram: Program Info Log:",P):(W===""||K==="")&&(ne=!1);ne&&(I.diagnostics={runnable:H,programLog:P,vertexShader:{log:W,prefix:x},fragmentShader:{log:K,prefix:f}})}r.deleteShader(y),r.deleteShader(C),m=new kr(r,v),S=R1(r,v)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(v,_1)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=C,this}let G1=0;class H1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new k1(e),t.set(e,n)),n}}class k1{constructor(e){this.id=G1++,this.code=e,this.usedTimes=0}}function V1(i){return i===Kn||i===Wr||i===Xr}function W1(i,e,t,n,r,s){const a=new Ga,o=new H1,c=new Set,l=[],d=new Map,L=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function v(m,S,z,I,U,G){const Z=I.fog,P=U.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||W,K),ne=u[m.type];let V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&Ie("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=Q!==void 0?Q.length:0;let xe=0;P.morphAttributes.position!==void 0&&(xe=1),P.morphAttributes.normal!==void 0&&(xe=2),P.morphAttributes.color!==void 0&&(xe=3);let we,q,me,ve;if(ne){const Le=on[ne];we=Le.vertexShader,q=Le.fragmentShader}else{we=m.vertexShader,q=m.fragmentShader;const Le=o.getVertexShaderStage(m),Je=o.getFragmentShaderStage(m);o.update(m,Le,Je),me=Le.id,ve=Je.id}const Te=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,lt=U.isBatchedMesh===!0,Ce=!!m.map,$e=!!m.matcap,qe=!!H,Ge=qe&&H.isPMREMTexture===!0,ct=!!m.aoMap,it=!!m.lightMap,ut=!!m.bumpMap&&m.wireframe===!1,tt=!!m.normalMap,Dt=!!m.displacementMap,Lt=!!m.emissiveMap,pt=!!m.metalnessMap,yt=!!m.roughnessMap,Be=m.anisotropy>0,w=m.clearcoat>0,Tt=m.diffuseRoughness>0,rt=m.dispersion>0,De=m.retroreflectivity>0,he=m.iridescence>0,at=m.sheen>0,Ae=m.transmission>0,Pe=Be&&!!m.anisotropyMap,M=w&&!!m.clearcoatMap,_=w&&!!m.clearcoatNormalMap,B=w&&!!m.clearcoatRoughnessMap,ee=Tt&&!!m.diffuseRoughnessMap,J=he&&!!m.iridescenceMap,le=he&&!!m.iridescenceThicknessMap,ue=at&&!!m.sheenColorMap,X=at&&!!m.sheenRoughnessMap,Y=!!m.specularMap,de=!!m.specularColorMap,A=!!m.specularIntensityMap,$=Ae&&!!m.transmissionMap,k=Ae&&!!m.thicknessMap,fe=!!m.gradientMap,ie=!!m.alphaMap,oe=m.alphaTest>0,ye=!!m.alphaHash,ze=!!m.extensions;let te=Mn;m.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping);const be=Ge?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:ne,shaderType:m.type,shaderName:m.name,vertexShader:we,fragmentShader:q,defines:m.defines,customVertexShaderID:me,customFragmentShaderID:ve,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:lt,batchingColor:lt&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ce,matcap:$e,envMap:qe,envMapMode:qe&&H.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?be.length-1:null,envMapSize:Ge?be[0].width:null,aoMap:ct,lightMap:it,bumpMap:ut,normalMap:tt,displacementMap:Dt,emissiveMap:Lt,normalMapObjectSpace:tt&&m.normalMapType===mc,normalMapTangentSpace:tt&&m.normalMapType===Qa,packedNormalMap:tt&&m.normalMapType===Qa&&V1(m.normalMap.format),metalnessMap:pt,roughnessMap:yt,anisotropy:Be,anisotropyMap:Pe,clearcoat:w,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:Tt,diffuseRoughnessMap:ee,dispersion:rt,retroreflection:De,iridescence:he,iridescenceMap:J,iridescenceThicknessMap:le,sheen:at,sheenColorMap:ue,sheenRoughnessMap:X,specularMap:Y,specularColorMap:de,specularIntensityMap:A,transmission:Ae,transmissionMap:$,thicknessMap:k,gradientMap:fe,opaque:m.transparent===!1&&m.blending===Ki&&m.alphaToCoverage===!1,alphaMap:ie,alphaTest:oe,alphaHash:ye,combine:m.combine,mapUv:Ce&&p(m.map.channel),aoMapUv:ct&&p(m.aoMap.channel),lightMapUv:it&&p(m.lightMap.channel),bumpMapUv:ut&&p(m.bumpMap.channel),normalMapUv:tt&&p(m.normalMap.channel),displacementMapUv:Dt&&p(m.displacementMap.channel),emissiveMapUv:Lt&&p(m.emissiveMap.channel),metalnessMapUv:pt&&p(m.metalnessMap.channel),roughnessMapUv:yt&&p(m.roughnessMap.channel),anisotropyMapUv:Pe&&p(m.anisotropyMap.channel),clearcoatMapUv:M&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(m.sheenRoughnessMap.channel),specularMapUv:Y&&p(m.specularMap.channel),specularColorMapUv:de&&p(m.specularColorMap.channel),specularIntensityMapUv:A&&p(m.specularIntensityMap.channel),transmissionMapUv:$&&p(m.transmissionMap.channel),thicknessMapUv:k&&p(m.thicknessMap.channel),alphaMapUv:ie&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(tt||Be),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ce||ie),fog:!!Z,useFog:m.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&tt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:L,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ce&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===et,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===et,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Vt,flipSided:m.side===Ot,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ze&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&m.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function x(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const z in m.defines)S.push(z),S.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(f(S,m),h(S,m),S.push(i.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function f(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function h(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function E(m){const S=u[m.type];let z;if(S){const I=on[S];z=Lu.clone(I.uniforms)}else z=m.uniforms;return z}function R(m,S){let z=d.get(S);return z!==void 0?++z.usedTimes:(z=new z1(i,S,m,r),l.push(z),d.set(S,z)),z}function y(m){if(--m.usedTimes===0){const S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),d.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:E,acquireProgram:R,releaseProgram:y,releaseShaderCache:C,programs:l,dispose:b}}function X1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xo(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,x,f,h){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:h},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=v,E.materialVariant=a(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=f,E.group=h),e++,E}function c(u,p,v,x,f,h,E){E.reversedDepth===!0&&(f=-f);const R=o(u,p,v,x,f,h);v.transmission>0?n.push(R):v.transparent===!0?r.push(R):t.push(R)}function l(u,p,v,x,f,h){const E=o(u,p,v,x,f,h);v.transmission>0?n.unshift(E):v.transparent===!0?r.unshift(E):t.unshift(E)}function d(u,p){t.length>1&&t.sort(u||Z1),n.length>1&&n.sort(p||Wo),r.length>1&&r.sort(p||Wo)}function L(){for(let u=e,p=i.length;u<p;u++){const v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:L,sort:d}}function q1(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Xo,i.set(n,[a])):r>=s.length?(a=new Xo,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new je};break;case"SpotLight":t={position:new F,direction:new F,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function K1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let $1=0;function J1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q1(i){const e=new Y1,t=K1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const r=new F,s=new ot,a=new ot;function o(l){let d=0,L=0,u=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let p=0,v=0,x=0,f=0,h=0,E=0,R=0,y=0,C=0,b=0,m=0,S=0,z=0,I=0;l.sort(J1);for(let G=0,Z=l.length;G<Z;G++){const P=l[G],W=P.color,K=P.intensity,H=P.distance;let ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Kn?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=W.r*K,L+=W.g*K,u+=W.b*K;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],K);I++}else if(P.isSunLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,j=t.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[v]=j,n.sunShadowMap[v]=ne;const xe=Q.getViewportCount();for(let we=0;we<xe;we++)n.sunShadowMatrix[x+we]=Q.getMatrix(we),n.sunShadowCascade[x+we]=Q._cascadeData[we];x+=xe,v++}n.sun[p]=V,p++}else if(P.isDirectionalLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,j=t.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=ne,n.directionalShadowMatrix[f]=P.shadow.matrix,C++}n.directional[f]=V,f++}else if(P.isSpotLight){const V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(W).multiplyScalar(K),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[E]=V;const Q=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Q.updateMatrices(P),P.castShadow&&z++),n.spotLightMatrix[E]=Q.matrix,P.castShadow){const j=t.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[E]=j,n.spotShadowMap[E]=ne,m++}E++}else if(P.isRectAreaLight){const V=e.get(P);V.color.copy(W).multiplyScalar(K),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=V,R++}else if(P.isPointLight){const V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const Q=P.shadow,j=t.get(P);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[h]=j,n.pointShadowMap[h]=ne,n.pointShadowMatrix[h]=P.shadow.matrix,b++}n.point[h]=V,h++}else if(P.isHemisphereLight){const V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(K),V.groundColor.copy(P.groundColor).multiplyScalar(K),n.hemi[y]=V,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=L,n.ambient[2]=u;const U=n.hash;(U.sunLength!==p||U.directionalLength!==f||U.pointLength!==h||U.spotLength!==E||U.rectAreaLength!==R||U.hemiLength!==y||U.numSunShadows!==v||U.numDirectionalShadows!==C||U.numPointShadows!==b||U.numSpotShadows!==m||U.numSpotMaps!==S||U.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=f,n.spot.length=E,n.rectArea.length=R,n.point.length=h,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-z,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=I,U.sunLength=p,U.directionalLength=f,U.pointLength=h,U.spotLength=E,U.rectAreaLength=R,U.hemiLength=y,U.numSunShadows=v,U.numDirectionalShadows=C,U.numPointShadows=b,U.numSpotShadows=m,U.numSpotMaps=S,U.numLightProbes=I,n.version=$1++)}function c(l,d){let L=0,u=0,p=0,v=0,x=0,f=0;const h=d.matrixWorldInverse;for(let E=0,R=l.length;E<R;E++){const y=l[E];if(y.isSunLight){const C=n.sun[L];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(h),L++}else if(y.isDirectionalLight){const C=n.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(h),u++}else if(y.isSpotLight){const C=n.spot[v];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(h),C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(h),v++}else if(y.isRectAreaLight){const C=n.rectArea[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const C=n.hemi[f];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(h),f++}}}return{setup:o,setupView:c,state:n}}function Zo(i){const e=new Q1(i),t=[],n=[],r=[];function s(L){d.camera=L,t.length=0,n.length=0,r.length=0}function a(L){L.isLightProbeGrid?r.push(L):t.push(L)}function o(L){n.push(L)}function c(){e.setup(t),r.sort((L,u)=>L.priority-u.priority||L.id-u.id)}function l(L){e.setupView(t,L)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function j1(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Zo(i),e.set(r,[o])):s>=a.length?(o=new Zo(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const eL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tL=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nL=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],iL=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],qo=new ot,Hi=new F,Ns=new F;function rL(i,e,t){let n=new Qr;const r=new ke,s=new ke,a=new ht,o=new _u,c=new vu,l={},d=t.maxTextureSize,L={[Yn]:Ot,[Ot]:Yn,[Vt]:Vt},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:eL,fragmentShader:tL}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new hn;v.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new en(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let h=this.type;this.render=function(b,m,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===ql&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);const z=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(vi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Z=h!==this.type;Z&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=b.length;P<W;P++){const K=b[P],H=K.shadow;if(H===void 0){Ie("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ne=H.getFrameExtents();r.multiply(ne),s.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ne.x),r.x=s.x*ne.x,H.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ne.y),r.y=s.y*ne.y,H.mapSize.y=s.y));const V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||Z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wi){if(K.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new un(r.x,r.y,{format:Kn,type:fn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new Ei(r.x,r.y,ln),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=On,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et}else K.isPointLight?(H.map=new Va(r.x),H.map.depthTexture=new Cl(r.x,dn)):(H.map=new un(r.x,r.y),H.map.depthTexture=new Ei(r.x,r.y,dn)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=On,this.type===Fr?(H.map.depthTexture.compareFunction=V?gl:ml,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,S);const j=H.camera.layers.mask&4294967294?H.camera.layers:S.layers;for(let xe=0;xe<Q;xe++){const we=H.getCamera(xe);if(K.isPointLight){const q=H.camera,me=H.matrix,ve=K.distance||q.far;ve!==q.far&&(q.far=ve,q.updateProjectionMatrix()),Hi.setFromMatrixPosition(K.matrixWorld),q.position.copy(Hi),Ns.copy(q.position),Ns.add(nL[xe]),q.up.copy(iL[xe]),q.lookAt(Ns),q.updateMatrixWorld(),me.makeTranslation(-Hi.x,-Hi.y,-Hi.z),qo.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(qo,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());const q=H.getViewport(xe);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),G.viewport(a)}n=H.getFrustum(xe),y(m,S,we,K,j,this.type)}H.isPointLightShadow!==!0&&this.type===Wi&&E(H,S),H.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(z,I,U)};function E(b,m){const S=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(r.x,r.y,{format:Kn,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,S,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,S,p,x,null)}function R(b,m,S,z){let I=null;const U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const G=I.uuid,Z=m.uuid;let P=l[G];P===void 0&&(P={},l[G]=P);let W=P[Z];W===void 0&&(W=I.clone(),P[Z]=W,m.addEventListener("dispose",C)),I=W}if(I.visible=m.visible,I.wireframe=m.wireframe,z===Wi?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:L[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const G=i.properties.get(I);G.light=S}return I}function y(b,m,S,z,I,U){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Wi)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const P=e.update(b),W=b.material;if(Array.isArray(W)){const K=P.groups;for(let H=0,ne=K.length;H<ne;H++){const V=K[H],Q=W[V.materialIndex];if(Q&&Q.visible){const j=R(b,Q,z,U);b.onBeforeShadow(i,b,m,S,P,j,V),i.renderBufferDirect(S,null,P,j,b,V),b.onAfterShadow(i,b,m,S,P,j,V)}}}else if(W.visible){const K=R(b,W,z,U);b.onBeforeShadow(i,b,m,S,P,K,null),i.renderBufferDirect(S,null,P,K,b,null),b.onAfterShadow(i,b,m,S,P,K,null)}}const Z=b.children;for(let P=0,W=Z.length;P<W;P++)y(Z[P],m,S,z,I,U)}function C(b){b.target.removeEventListener("dispose",C);for(const S in l){const z=l[S],I=b.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function sL(i,e){function t(){let A=!1;const $=new ht;let k=null;const fe=new ht(0,0,0,0);return{setMask:function(ie){k!==ie&&!A&&(i.colorMask(ie,ie,ie,ie),k=ie)},setLocked:function(ie){A=ie},setClear:function(ie,oe,ye,ze,te){te===!0&&(ie*=ze,oe*=ze,ye*=ze),$.set(ie,oe,ye,ze),fe.equals($)===!1&&(i.clearColor(ie,oe,ye,ze),fe.copy($))},reset:function(){A=!1,k=null,fe.set(-1,0,0,0)}}}function n(){let A=!1,$=!1,k=null,fe=null,ie=null;return{setReversed:function(oe){if($!==oe){const ye=e.get("EXT_clip_control");oe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),$=oe;const ze=ie;ie=null,this.setClear(ze)}},getReversed:function(){return $},setTest:function(oe){oe?ce(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(oe){k!==oe&&!A&&(i.depthMask(oe),k=oe)},setFunc:function(oe){if($&&(oe=bc[oe]),fe!==oe){switch(oe){case Gs:i.depthFunc(i.NEVER);break;case Hs:i.depthFunc(i.ALWAYS);break;case ks:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Vs:i.depthFunc(i.EQUAL);break;case Ws:i.depthFunc(i.GEQUAL);break;case Xs:i.depthFunc(i.GREATER);break;case Zs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=oe}},setLocked:function(oe){A=oe},setClear:function(oe){ie!==oe&&(ie=oe,$&&(oe=1-oe),i.clearDepth(oe))},reset:function(){A=!1,k=null,fe=null,ie=null,$=!1}}}function r(){let A=!1,$=null,k=null,fe=null,ie=null,oe=null,ye=null,ze=null,te=null;return{setTest:function(be){A||(be?ce(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(be){$!==be&&!A&&(i.stencilMask(be),$=be)},setFunc:function(be,Ue,Le){(k!==be||fe!==Ue||ie!==Le)&&(i.stencilFunc(be,Ue,Le),k=be,fe=Ue,ie=Le)},setOp:function(be,Ue,Le){(oe!==be||ye!==Ue||ze!==Le)&&(i.stencilOp(be,Ue,Le),oe=be,ye=Ue,ze=Le)},setLocked:function(be){A=be},setClear:function(be){te!==be&&(i.clearStencil(be),te=be)},reset:function(){A=!1,$=null,k=null,fe=null,ie=null,oe=null,ye=null,ze=null,te=null}}}const s=new t,a=new n,o=new r;let c={};const l=new WeakMap;let d={},L={},u={},p=new WeakMap,v=[],x=null,f=!1,h=null,E=null,R=null,y=null,C=null,b=null,m=null,S=new je(0,0,0),z=0,I=!1,U=null,G=null,Z=null,P=null,W=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ne=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=ne>=2);let Q=null,j={};const xe=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),q=new ht().fromArray(xe),me=new ht().fromArray(we);function ve(A,$,k,fe){const ie=new Uint8Array(4),oe=i.createTexture();i.bindTexture(A,oe),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<k;ye++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D($+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return oe}const Te={};Te[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ji),ut(!1),tt(Ka),ce(i.CULL_FACE),ct(vi);function ce(A){d[A]!==!0&&(i.enable(A),d[A]=!0)}function Ne(A){d[A]!==!1&&(i.disable(A),d[A]=!1)}function lt(A,$){return u[A]!==$?(i.bindFramebuffer(A,$),u[A]=$,A===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),A===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Ce(A,$){let k=v,fe=!1;if(A){k=p.get($),k===void 0&&(k=[],p.set($,k));const ie=A.textures;if(k.length!==ie.length||k[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ye=ie.length;oe<ye;oe++)k[oe]=i.COLOR_ATTACHMENT0+oe;k.length=ie.length,fe=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,fe=!0);fe&&i.drawBuffers(k)}function $e(A){return x!==A?(i.useProgram(A),x=A,!0):!1}const qe={[_i]:i.FUNC_ADD,[Kl]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};qe[Jl]=i.MIN,qe[Ql]=i.MAX;const Ge={[jl]:i.ZERO,[ec]:i.ONE,[tc]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[oc]:i.SRC_ALPHA_SATURATE,[sc]:i.DST_COLOR,[ic]:i.DST_ALPHA,[nc]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[ac]:i.ONE_MINUS_DST_COLOR,[rc]:i.ONE_MINUS_DST_ALPHA,[lc]:i.CONSTANT_COLOR,[cc]:i.ONE_MINUS_CONSTANT_COLOR,[uc]:i.CONSTANT_ALPHA,[dc]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(A,$,k,fe,ie,oe,ye,ze,te,be){if(A===vi){f===!0&&(Ne(i.BLEND),f=!1);return}if(f===!1&&(ce(i.BLEND),f=!0),A!==Yl){if(A!==h||be!==I){if((E!==_i||C!==_i)&&(i.blendEquation(i.FUNC_ADD),E=_i,C=_i),be)switch(A){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",A);break}else switch(A){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $a:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ja:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",A);break}R=null,y=null,b=null,m=null,S.set(0,0,0),z=0,h=A,I=be}return}ie=ie||$,oe=oe||k,ye=ye||fe,($!==E||ie!==C)&&(i.blendEquationSeparate(qe[$],qe[ie]),E=$,C=ie),(k!==R||fe!==y||oe!==b||ye!==m)&&(i.blendFuncSeparate(Ge[k],Ge[fe],Ge[oe],Ge[ye]),R=k,y=fe,b=oe,m=ye),(ze.equals(S)===!1||te!==z)&&(i.blendColor(ze.r,ze.g,ze.b,te),S.copy(ze),z=te),h=A,I=!1}function it(A,$){A.side===Vt?Ne(i.CULL_FACE):ce(i.CULL_FACE);let k=A.side===Ot;$&&(k=!k),ut(k),A.blending===Ki&&A.transparent===!1?ct(vi):ct(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),s.setMask(A.colorWrite);const fe=A.stencilWrite;o.setTest(fe),fe&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Lt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(A){U!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),U=A)}function tt(A){A!==Xl?(ce(i.CULL_FACE),A!==G&&(A===Ka?i.cullFace(i.BACK):A===Zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),G=A}function Dt(A){A!==Z&&(H&&i.lineWidth(A),Z=A)}function Lt(A,$,k){A?(ce(i.POLYGON_OFFSET_FILL),(P!==$||W!==k)&&(P=$,W=k,a.getReversed()&&($=-$,k=-k),i.polygonOffset($,k))):Ne(i.POLYGON_OFFSET_FILL)}function pt(A){A?ce(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function yt(A){A===void 0&&(A=i.TEXTURE0+K-1),Q!==A&&(i.activeTexture(A),Q=A)}function Be(A,$,k){k===void 0&&(Q===null?k=i.TEXTURE0+K-1:k=Q);let fe=j[k];fe===void 0&&(fe={type:void 0,texture:void 0},j[k]=fe),(fe.type!==A||fe.texture!==$)&&(Q!==k&&(i.activeTexture(k),Q=k),i.bindTexture(A,$||Te[A]),fe.type=A,fe.texture=$)}function w(){const A=j[Q];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function De(){try{i.texSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function he(){try{i.texSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Pe(){try{i.texStorage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function M(){try{i.texStorage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function _(){try{i.texImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function B(){try{i.texImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ee(A){return L[A]!==void 0?L[A]:i.getParameter(A)}function J(A,$){L[A]!==$&&(i.pixelStorei(A,$),L[A]=$)}function le(A){q.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),q.copy(A))}function ue(A){me.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),me.copy(A))}function X(A,$){let k=l.get($);k===void 0&&(k=new WeakMap,l.set($,k));let fe=k.get(A);fe===void 0&&(fe=i.getUniformBlockIndex($,A.name),i.uniformBlockBinding($,fe,fe),k.set(A,fe))}function Y(A,$,k){const ie=l.get($).get(A);c[ie]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,k),c[ie]=k)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},L={},Q=null,j={},u={},c={},p=new WeakMap,v=[],x=null,f=!1,h=null,E=null,R=null,y=null,C=null,b=null,m=null,S=new je(0,0,0),z=0,I=!1,U=null,G=null,Z=null,P=null,W=null,q.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Ne,bindFramebuffer:lt,drawBuffers:Ce,useProgram:$e,setBlending:ct,setMaterial:it,setFlipSided:ut,setCullFace:tt,setLineWidth:Dt,setPolygonOffset:Lt,setScissorTest:pt,activeTexture:yt,bindTexture:Be,unbindTexture:w,compressedTexImage2D:Tt,compressedTexImage3D:rt,texImage2D:_,texImage3D:B,pixelStorei:J,getParameter:ee,updateUBOMapping:X,uniformBlockBinding:Y,texStorage2D:Pe,texStorage3D:M,texSubImage2D:De,texSubImage3D:he,compressedTexSubImage2D:at,compressedTexSubImage3D:Ae,scissor:le,viewport:ue,reset:de}}function aL(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,d=new WeakMap,L=new Set;let u;const p=new WeakMap,v=new Set,x=new FinalizationRegistry(M=>v.delete(M));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(M,_){return f?new OffscreenCanvas(M,_):Kr("canvas")}function E(M,_,B){let ee=1;const J=Pe(M);if((J.width>B||J.height>B)&&(ee=B/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const le=Math.floor(ee*J.width),ue=Math.floor(ee*J.height);u===void 0&&(u=h(le,ue));const X=_?h(le,ue):u;return X.width=le,X.height=ue,X.getContext("2d").drawImage(M,0,0,le,ue),Ie("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+ue+")."),X}else return"data"in M&&Ie("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),M;return M}function R(M){return M.generateMipmaps}function y(M){i.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(M,_,B,ee,J,le=!1){if(M!==null){if(i[M]!==void 0)return i[M];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=_;if(_===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8),B===i.UNSIGNED_SHORT&&ue&&(X=ue.R16_EXT),B===i.SHORT&&ue&&(X=ue.R16_SNORM_EXT)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),_===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8),B===i.UNSIGNED_SHORT&&ue&&(X=ue.RG16_EXT),B===i.SHORT&&ue&&(X=ue.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_SHORT&&ue&&(X=ue.RGB16_EXT),B===i.SHORT&&ue&&(X=ue.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){const Y=le?qr:Ze.getTransfer(J);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=Y===et?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ue&&(X=ue.RGBA16_EXT),B===i.SHORT&&ue&&(X=ue.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function m(M,_){let B;return M?_===null||_===dn||_===Si?B=i.DEPTH24_STENCIL8:_===ln?B=i.DEPTH32F_STENCIL8:_===tr&&(B=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===dn||_===Si?B=i.DEPTH_COMPONENT24:_===ln?B=i.DEPTH_COMPONENT32F:_===tr&&(B=i.DEPTH_COMPONENT16),B}function S(M,_){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==Et&&M.minFilter!==Ft?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function z(M){const _=new WeakRef(M);n.get(M).__ref=_,v.add(_),x.register(M,_,_)}function I(M){const _=n.get(M).__ref;_!==void 0&&(v.delete(_),x.unregister(_))}function U(M){Z(M.target)}function G(M){P(M.target)}function Z(M){M.removeEventListener("dispose",U),I(M),K(M),M.isVideoTexture&&d.delete(M),M.isHTMLTexture&&L.delete(M)}function P(M){M.removeEventListener("dispose",G),I(M),ne(M)}function W(){for(const M of v){const _=M.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):Z(_))}v.clear(),L.clear()}function K(M){const _=n.get(M);if(_.__webglInit===void 0)return;const B=M.source,ee=p.get(B);if(ee){const J=ee[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(M),Object.keys(ee).length===0&&p.delete(B)}n.remove(M)}function H(M){const _=n.get(M);i.deleteTexture(_.__webglTexture);const B=M.source,ee=p.get(B);delete ee[_.__cacheKey],a.memory.textures--}function ne(M){const _=n.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();const B=M.depthTexture;if(B&&B.renderTarget===M&&Z(B),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let le=0;le<_.__webglFramebuffer[J].length;le++)i.deleteFramebuffer(_.__webglFramebuffer[J][le]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ee=M.textures;for(let J=0,le=ee.length;J<le;J++){const ue=n.get(ee[J]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ee[J])}n.remove(M)}let V=0;function Q(){V=0}function j(){return V}function xe(M){V=M}function we(){const M=V;return M>=r.maxTextures&&Ie("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,M}function q(M){const _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function me(M,_){const B=n.get(M);if(M.isVideoTexture&&at(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){const ee=M.image;if(ee===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{it(B,M,_);return}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function ve(M,_){const B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){it(B,M,_);return}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function Te(M,_){const B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){it(B,M,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function ce(M,_){const B=n.get(M);if(M.version>0&&B.__version!==M.version){ut(B,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}const Ne={[qs]:i.REPEAT,[Qt]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},lt={[Et]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[cs]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Ce={[_c]:i.NEVER,[_l]:i.ALWAYS,[vc]:i.LESS,[ml]:i.LEQUAL,[xc]:i.EQUAL,[gl]:i.GEQUAL,[Mc]:i.GREATER,[Sc]:i.NOTEQUAL};function $e(M,_){if(_.type===ln&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ft||_.magFilter===cs||_.magFilter===dr||_.magFilter===Nn||_.minFilter===Ft||_.minFilter===cs||_.minFilter===dr||_.minFilter===Nn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,Ne[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ne[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ne[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,lt[_.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,lt[_.minFilter]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ce[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Et||_.minFilter!==dr&&_.minFilter!==Nn||_.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function qe(M,_){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",U),z(_));const ee=_.source;let J=p.get(ee);J===void 0&&(J={},p.set(ee,J));const le=q(_);if(le!==M.__cacheKey){J[le]===void 0&&(J[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[le].usedTimes++;const ue=J[M.__cacheKey];ue!==void 0&&(J[M.__cacheKey].usedTimes--,ue.usedTimes===0&&H(_)),M.__cacheKey=le,M.__webglTexture=J[le].texture}return B}function Ge(M,_,B){return Math.floor(Math.floor(M/B)/_)}function ct(M,_,B,ee){const le=M.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,ee,_.data);else{le.sort((A,$)=>A.start-$.start);let ue=0;for(let A=1;A<le.length;A++){const $=le[ue],k=le[A],fe=$.start+$.count,ie=Ge(k.start,_.width,4),oe=Ge($.start,_.width,4);k.start<=fe+1&&ie===oe&&Ge(k.start+k.count-1,_.width,4)===ie?$.count=Math.max($.count,k.start+k.count-$.start):(++ue,le[ue]=k)}le.length=ue+1;const X=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let A=0,$=le.length;A<$;A++){const k=le[A],fe=Math.floor(k.start/4),ie=Math.ceil(k.count/4),oe=fe%_.width,ye=Math.floor(fe/_.width),ze=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,oe,ye,ze,te,B,ee,_.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function it(M,_,B){let ee=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=i.TEXTURE_3D);const J=qe(M,_),le=_.source;t.bindTexture(ee,M.__webglTexture,i.TEXTURE0+B);const ue=n.get(le);if(le.version!==ue.__version||J===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const te=Ze.getPrimaries(Ze.workingColorSpace),be=_.colorSpace===In?null:Ze.getPrimaries(_.colorSpace),Ue=_.colorSpace===In||te===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=E(_.image,!1,r.maxTextureSize);Y=Ae(_,Y);const de=s.convert(_.format,_.colorSpace),A=s.convert(_.type);let $=b(_.internalFormat,de,A,_.normalized,_.colorSpace,_.isVideoTexture);$e(ee,_);let k;const fe=_.mipmaps,ie=_.isVideoTexture!==!0,oe=ue.__version===void 0||J===!0,ye=le.dataReady,ze=S(_,Y);if(_.isDepthTexture)$=m(_.format===Un,_.type),oe&&(ie?t.texStorage2D(i.TEXTURE_2D,1,$,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,de,A,null));else if(_.isDataTexture)if(fe.length>0){ie&&oe&&t.texStorage2D(i.TEXTURE_2D,ze,$,fe[0].width,fe[0].height);for(let te=0,be=fe.length;te<be;te++)k=fe[te],ie?ye&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,k.width,k.height,de,A,k.data):t.texImage2D(i.TEXTURE_2D,te,$,k.width,k.height,0,de,A,k.data);_.generateMipmaps=!1}else ie?(oe&&t.texStorage2D(i.TEXTURE_2D,ze,$,Y.width,Y.height),ye&&ct(_,Y,de,A)):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,de,A,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ie&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,$,fe[0].width,fe[0].height,Y.depth);for(let te=0,be=fe.length;te<be;te++)if(k=fe[te],_.format!==cn)if(de!==null)if(ie){if(ye)if(_.layerUpdates.size>0){const Ue=bo(k.width,k.height,_.format,_.type);for(const Le of _.layerUpdates){const Je=k.data.subarray(Le*Ue/k.data.BYTES_PER_ELEMENT,(Le+1)*Ue/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,k.width,k.height,1,de,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,k.width,k.height,Y.depth,de,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,$,k.width,k.height,Y.depth,0,k.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,k.width,k.height,Y.depth,de,A,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,$,k.width,k.height,Y.depth,0,de,A,k.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ie&&oe&&t.texStorage2D(i.TEXTURE_2D,ze,$,fe[0].width,fe[0].height);for(let te=0,be=fe.length;te<be;te++)k=fe[te],_.format!==cn?de!==null?ie?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,k.width,k.height,de,k.data):t.compressedTexImage2D(i.TEXTURE_2D,te,$,k.width,k.height,0,k.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?ye&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,k.width,k.height,de,A,k.data):t.texImage2D(i.TEXTURE_2D,te,$,k.width,k.height,0,de,A,k.data)}else if(_.isDataArrayTexture)if(ie){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,$,Y.width,Y.height,Y.depth),ye)if(_.layerUpdates.size>0){const te=bo(Y.width,Y.height,_.format,_.type);for(const be of _.layerUpdates){const Ue=Y.data.subarray(be*te/Y.data.BYTES_PER_ELEMENT,(be+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,Y.width,Y.height,1,de,A,Ue)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,de,A,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Y.width,Y.height,Y.depth,0,de,A,Y.data);else if(_.isData3DTexture)ie?(oe&&t.texStorage3D(i.TEXTURE_3D,ze,$,Y.width,Y.height,Y.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,de,A,Y.data)):t.texImage3D(i.TEXTURE_3D,0,$,Y.width,Y.height,Y.depth,0,de,A,Y.data);else if(_.isFramebufferTexture){if(oe)if(ie)t.texStorage2D(i.TEXTURE_2D,ze,$,Y.width,Y.height);else{let te=Y.width,be=Y.height;for(let Ue=0;Ue<ze;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,$,te,be,0,de,A,null),te>>=1,be>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),Y.parentNode!==te){te.appendChild(Y),L.add(_),te.onpaint=be=>{const Ue=be.changedElements;for(const Le of L)Ue.includes(Le.image)&&(Le.needsUpdate=!0)},te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{const Ue=i.RGBA,Le=i.RGBA,Je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,Le,Je,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ie&&oe){const te=Pe(fe[0]);t.texStorage2D(i.TEXTURE_2D,ze,$,te.width,te.height)}for(let te=0,be=fe.length;te<be;te++)k=fe[te],ie?ye&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,de,A,k):t.texImage2D(i.TEXTURE_2D,te,$,de,A,k);_.generateMipmaps=!1}else if(ie){if(oe){const te=Pe(Y);t.texStorage2D(i.TEXTURE_2D,ze,$,te.width,te.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,A,Y)}else t.texImage2D(i.TEXTURE_2D,0,$,de,A,Y);R(_)&&_.mipmapsAutoUpdate===!0&&y(ee),ue.__version=le.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ut(M,_,B){if(_.image.length!==6)return;const ee=qe(M,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+B);const le=n.get(J);if(J.version!==le.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);const ue=Ze.getPrimaries(Ze.workingColorSpace),X=_.colorSpace===In?null:Ze.getPrimaries(_.colorSpace),Y=_.colorSpace===In||ue===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const de=_.isCompressedTexture||_.image[0].isCompressedTexture,A=_.image[0]&&_.image[0].isDataTexture,$=[];for(let Le=0;Le<6;Le++)!de&&!A?$[Le]=E(_.image[Le],!0,r.maxCubemapSize):$[Le]=A?_.image[Le].image:_.image[Le],$[Le]=Ae(_,$[Le]);const k=$[0],fe=s.convert(_.format,_.colorSpace),ie=s.convert(_.type);let oe=b(_.internalFormat,fe,ie,_.normalized,_.colorSpace);const ye=_.isVideoTexture!==!0,ze=le.__version===void 0||ee===!0,te=J.dataReady;let be=S(_,k);$e(i.TEXTURE_CUBE_MAP,_);let Ue;if(_.isDepthTexture){if(oe=m(_.format===Un,_.type),ze)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,k.width,k.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,oe,k.width,k.height,0,fe,ie,null)}else if(de){ye&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,oe,k.width,k.height);for(let Le=0;Le<6;Le++){Ue=$[Le].mipmaps;for(let Je=0;Je<Ue.length;Je++){const ft=Ue[Je];_.format!==cn?fe!==null?ye?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je,0,0,ft.width,ft.height,fe,ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je,oe,ft.width,ft.height,0,ft.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je,0,0,ft.width,ft.height,fe,ie,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je,oe,ft.width,ft.height,0,fe,ie,ft.data)}}}else{if(Ue=_.mipmaps,ye&&ze){Ue.length>0&&be++;const Le=Pe($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,oe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(A){ye?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,$[Le].width,$[Le].height,fe,ie,$[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,oe,$[Le].width,$[Le].height,0,fe,ie,$[Le].data);for(let Je=0;Je<Ue.length;Je++){const tn=Ue[Je].image[Le].image;ye?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je+1,0,0,tn.width,tn.height,fe,ie,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je+1,oe,tn.width,tn.height,0,fe,ie,tn.data)}}else{ye?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,fe,ie,$[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,oe,fe,ie,$[Le]);for(let Je=0;Je<Ue.length;Je++){const ft=Ue[Je];ye?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je+1,0,0,fe,ie,ft.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Je+1,oe,fe,ie,ft.image[Le])}}}R(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),le.__version=J.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function tt(M,_,B,ee,J,le){const ue=s.convert(B.format,B.colorSpace),X=s.convert(B.type),Y=b(B.internalFormat,ue,X,B.normalized,B.colorSpace),de=n.get(_),A=n.get(B);if(A.__renderTarget=_,!de.__hasExternalTextures){const $=Math.max(1,_.width>>le),k=Math.max(1,_.height>>le);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,le,Y,$,k,_.depth,0,ue,X,null):t.texImage2D(J,le,Y,$,k,0,ue,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),he(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,A.__webglTexture,0,De(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,A.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(M,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){const ee=_.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,le=m(_.stencilBuffer,J),ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(_),le,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(_),le,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,le,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,M)}else{const ee=_.textures;for(let J=0;J<ee.length;J++){const le=ee[J],ue=s.convert(le.format,le.colorSpace),X=s.convert(le.type),Y=b(le.internalFormat,ue,X,le.normalized,le.colorSpace);he(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(_),Y,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(M,_,B){const ee=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(_.depthTexture);J.__renderTarget=_;const le=ee?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||le.width!==_.width||le.height!==_.height)&&(le.width=_.width,le.height=_.height,_.depthTexture.needsUpdate=!0),ee?ce(_.depthTexture,0):me(_.depthTexture,0);const ue=J.__webglTexture,X=De(_),Y=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,de=_.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===On)he(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Y,ue,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,de,Y,ue,0);else if(_.depthTexture.format===Un)he(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Y,ue,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,de,Y,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(M){const _=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){const ee=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=ee}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let ee=0;ee<6;ee++)Lt(_.__webglFramebuffer[ee],M,ee);else M.texture.mipmaps.length>0?Lt(_.__webglFramebuffer[0],M,0):Lt(_.__webglFramebuffer,M,0);else if(B){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=i.createRenderbuffer(),Dt(_.__webglDepthbuffer[ee],M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Dt(_.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(M,_,B){const ee=n.get(M);_!==void 0&&tt(ee.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&pt(M)}function Be(M){const _=M.texture,B=n.get(M),ee=n.get(_);M.addEventListener("dispose",G),z(M);const J=M.textures,le=M.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=_.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let Y=0;Y<_.mipmaps.length;Y++)B.__webglFramebuffer[X][Y]=i.createFramebuffer()}else B.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)B.__webglFramebuffer[X]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ue)for(let X=0,Y=J.length;X<Y;X++){const de=n.get(J[X]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&he(M)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<J.length;X++){const Y=J[X];B.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[X]);const de=s.convert(Y.format,Y.colorSpace),A=s.convert(Y.type),$=b(Y.internalFormat,de,A,Y.normalized,Y.colorSpace,M.isXRRenderTarget===!0),k=De(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,B.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(B.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),$e(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)tt(B.__webglFramebuffer[X][Y],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else tt(B.__webglFramebuffer[X],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);R(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let X=0,Y=J.length;X<Y;X++){const de=J[X],A=n.get(de);let $=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&($=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,A.__webglTexture),$e($,de),tt(B.__webglFramebuffer,M,de,i.COLOR_ATTACHMENT0+X,$,0),R(de)&&y($)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(X=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,ee.__webglTexture),$e(X,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)tt(B.__webglFramebuffer[Y],M,_,i.COLOR_ATTACHMENT0,X,Y);else tt(B.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,X,0);R(_)?y(X):_.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&pt(M)}function w(M){const _=M.textures;for(let B=0,ee=_.length;B<ee;B++){const J=_[B];if(R(J)&&J.mipmapsAutoUpdate===!0){const le=C(M),ue=n.get(J).__webglTexture;t.bindTexture(le,ue),y(le),t.unbindTexture()}}}const Tt=[];function rt(M){if(M.samples>0){if(he(M)===!1){const _=M.textures,B=M.width,ee=M.height;let J=i.COLOR_BUFFER_BIT;const le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(M),X=_.length>1;if(X)for(let de=0;de<_.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<_.length;de++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);const A=n.get(_[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0)}i.blitFramebuffer(0,0,B,ee,0,0,B,ee,J,i.NEAREST),c===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+de),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Tt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let de=0;de<_.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);const A=n.get(_[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,A,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){const _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function De(M){return Math.min(r.maxSamples,M.samples)}function he(M){const _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function at(M){const _=a.render.frame;d.get(M)!==_&&(d.set(M,_),M.update())}function Ae(M,_){const B=M.colorSpace,ee=M.format,J=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==Zr&&B!==In&&(Ze.getTransfer(B)===et?(ee!==cn||J!==Xt)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",B)),_}function Pe(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=we,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=xe,this.setTexture2D=me,this.setTexture2DArray=ve,this.setTexture3D=Te,this.setTextureCube=ce,this.rebindTextures=yt,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=he,this.dispose=W}function oL(i,e){function t(n,r=In){let s;const a=Ze.getTransfer(r);if(n===Xt)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===ul)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Ca)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===Ll)return i.RGB;if(n===cn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===Ia)return i.RED_INTEGER;if(n===Kn)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===Or||n===Br||n===zr||n===Gr)if(a===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Or)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Or)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ks||n===$s||n===Js||n===Qs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ks)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$s)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Js)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===js||n===ea||n===ta||n===na||n===ia||n===Wr||n===ra)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===js||n===ea)return a===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ta)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===na)return s.COMPRESSED_R11_EAC;if(n===ia)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return s.COMPRESSED_RG11_EAC;if(n===ra)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sa||n===aa||n===oa||n===la||n===ca||n===ua||n===da||n===fa||n===ha||n===La||n===pa||n===ma||n===ga||n===_a)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===sa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ha)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===xa||n===Ma)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===va)return a===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===Ea||n===Xr||n===ya)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ea)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cL=`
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

}`;class uL{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new $n({vertexShader:lL,fragmentShader:cL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dL extends Jn{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,L=null,u=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",f=new uL,h={},E=t.getContextAttributes();let R=null,y=null;const C=[],b=[],m=new ke;let S=null,z=null;const I=new Jt;I.viewport=new ht;const U=new Jt;U.viewport=new ht;const G=[I,U],Z=new Mu;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let me=C[q];return me===void 0&&(me=new gs,C[q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(q){let me=C[q];return me===void 0&&(me=new gs,C[q]=me),me.getGripSpace()},this.getHand=function(q){let me=C[q];return me===void 0&&(me=new gs,C[q]=me),me.getHandSpace()};function K(q){const me=b.indexOf(q.inputSource);if(me===-1)return;const ve=C[me];ve!==void 0&&(ve.update(q.inputSource,q.frame,l||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",ne);for(let q=0;q<C.length;q++){const me=b[q];me!==null&&(b[q]=null,C[q].disconnect(me))}P=null,W=null,f.reset();for(const q in h)delete h[q];if(e.setRenderTarget(R),p=null,u=null,L=null,r=null,y=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),z!==null){const q=z.camera;q.fov=z.fov,q.zoom=z.zoom,q.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return L===null&&x&&(L=new XRWebGLBinding(r,t)),L},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",H),r.addEventListener("inputsourceschange",ne),E.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Te=null,ce=null;E.depth&&(ce=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=E.stencil?Un:On,Te=E.stencil?Si:dn);const Ne={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};L=this.getBinding(),u=L.createProjectionLayer(Ne),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new un(u.textureWidth,u.textureHeight,{format:cn,type:Xt,depthTexture:new Ei(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new un(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(q){for(let me=0;me<q.removed.length;me++){const ve=q.removed[me],Te=b.indexOf(ve);Te>=0&&(b[Te]=null,C[Te].disconnect(ve))}for(let me=0;me<q.added.length;me++){const ve=q.added[me];let Te=b.indexOf(ve);if(Te===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=b.length){b.push(ve),Te=Ne;break}else if(b[Ne]===null){b[Ne]=ve,Te=Ne;break}if(Te===-1)break}const ce=C[Te];ce&&ce.connect(ve)}}function V(q,me){me===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(me.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let me=q.near,ve=q.far;f.texture!==null&&(f.depthNear>0&&(me=f.depthNear),f.depthFar>0&&(ve=f.depthFar)),Z.near=U.near=I.near=me,Z.far=U.far=I.far=ve,(P!==Z.near||W!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,W=Z.far),Z.layers.mask=q.layers.mask|6,I.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;const Te=q.parent,ce=Z.cameras;V(Z,Te);for(let Ne=0;Ne<ce.length;Ne++)V(ce[Ne],Te);Z.projectionMatrix.copy(I.projectionMatrix),Z.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&q.isPerspectiveCamera&&(z={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,Z,Te)};function Q(q,me,ve){ve===null?q.matrix.copy(me.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(me.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(me.projectionMatrix),q.projectionMatrixInverse.copy(me.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=nr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(q){return h[q]};let j=null;function xe(q,me){if(d=me.getViewerPose(l||a),v=me,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Te=!1;ve.length!==Z.cameras.length&&(Z.cameras.length=0,Te=!0);for(let Ce=0;Ce<ve.length;Ce++){const $e=ve[Ce];let qe=null;if(p!==null)qe=p.getViewport($e);else{const ct=L.getViewSubImage(u,$e);qe=ct.viewport,Ce===0&&(e.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(y))}let Ge=G[Ce];Ge===void 0&&(Ge=new Jt,Ge.layers.enable(Ce),Ge.viewport=new ht,G[Ce]=Ge),Ge.matrix.fromArray($e.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray($e.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(qe.x,qe.y,qe.width,qe.height),Ce===0&&(Z.matrix.copy(Ge.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Te===!0&&Z.cameras.push(Ge)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){L=n.getBinding();const Ce=L.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,r.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),L=n.getBinding();for(let Ce=0;Ce<ve.length;Ce++){const $e=ve[Ce].camera;if($e){let qe=h[$e];qe||(qe=new Pl,h[$e]=qe);const Ge=L.getCameraImage($e);qe.sourceTexture=Ge}}}}for(let ve=0;ve<C.length;ve++){const Te=b[ve],ce=C[ve];Te!==null&&ce!==void 0&&ce.update(Te,me,l||a)}j&&j(q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),v=null}const we=new Nl;we.setAnimationLoop(xe),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}}const fL=new ot,Wl=new Fe;Wl.set(-1,0,0,0,1,0,0,0,1);function hL(i,e){function t(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,Dl(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function r(f,h,E,R,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(f,h):h.isMeshLambertMaterial?(s(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(f,h),L(f,h)):h.isMeshPhongMaterial?(s(f,h),d(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(f,h),u(f,h),h.isMeshPhysicalMaterial&&p(f,h,y)):h.isMeshMatcapMaterial?(s(f,h),v(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),x(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?c(f,h,E,R):h.isSpriteMaterial?l(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,t(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===Ot&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,t(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===Ot&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,t(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,t(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);const E=e.get(h),R=E.envMap,y=E.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(fL.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Wl),f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function c(f,h,E,R){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*E,f.scale.value=R*.5,h.map&&(f.map.value=h.map,t(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function l(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,t(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,t(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function d(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function L(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function u(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function p(f,h,E){f.ior.value=h.ior,h.diffuseRoughness>0&&(f.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ot&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.retroreflectivity>0&&(f.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,h){h.matcap&&(f.matcap.value=h.matcap)}function x(f,h){const E=e.get(h).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function LL(i,e,t,n){let r={},s={};function a(E,R){const y=R.program;n.uniformBlockBinding(E,y,r[E.id])}function o(E,R){let y=r[E.id];y===void 0&&(v(E),y=c(E),r[E.id]=y,E.addEventListener("dispose",f));const C=R.program;n.updateUBOMapping(E,C);const b=e.render.frame;s[E.id]!==b&&(l(E),s[E.id]=b)}function c(E){const R=i.createBuffer(),y=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(E){const R=r[E.id],y=E.uniforms,C=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,m=y.length;b<m;b++){const S=y[b];if(Array.isArray(S))for(let z=0,I=S.length;z<I;z++)d(S[z],b,z,C);else d(S,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,R,y,C){if(u(E,R,y,C)===!0){const b=E.__offset,m=E.value;if(Array.isArray(m)){let S=0;for(let z=0;z<m.length;z++){const I=m[z],U=x(I,!0);L(I,E.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else L(m,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function L(E,R,y){typeof E=="number"||typeof E=="boolean"?R[y]=E:E.isMatrix3?(R[y]=E.elements[0],R[y+1]=E.elements[1],R[y+2]=E.elements[2],R[y+3]=0,R[y+4]=E.elements[3],R[y+5]=E.elements[4],R[y+6]=E.elements[5],R[y+7]=0,R[y+8]=E.elements[6],R[y+9]=E.elements[7],R[y+10]=E.elements[8],R[y+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-y),y):E.toArray(R,y)}function u(E,R,y,C){const b=E.value,m=R+"_"+y;if(Array.isArray(b)){C[m]===void 0&&(C[m]=[]);const S=C[m];let z=!1;for(let I=0;I<b.length;I++)p(b[I],S,I)===!0&&(z=!0);return z}return p(b,C,m)}function p(E,R,y){if(R[y]===void 0)return typeof E=="number"||typeof E=="boolean"?R[y]=E:ArrayBuffer.isView(E)?R[y]=E.slice():R[y]=E.clone(),!0;{const C=R[y];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[y]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function v(E){const R=E.uniforms;let y=0;const C=16;for(let m=0,S=R.length;m<S;m++){const z=Array.isArray(R[m])?R[m]:[R[m]];for(let I=0,U=z.length;I<U;I++){const G=z[I],Z=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(R[m])||Array.isArray(G.value);let W=y;for(let H=0,ne=Z.length;H<ne;H++){const V=Z[H],Q=x(V,P),j=y%C,xe=j%Q.boundary,we=j+xe;y+=xe,we!==0&&C-we<Q.storage&&(y+=C-we),H===0&&(W=y),y+=Q.storage}const K=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new K((y-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}const b=y%C;return b>0&&(y+=C-b),E.__size=y,E.__cache={},this}function x(E,R){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=16,y.storage=48):E.isMatrix4?(y.boundary=16,y.storage=64):E.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(y.boundary=16,y.storage=E.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(E){const R=E.target;R.removeEventListener("dispose",f),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function h(){for(const E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:a,update:o,dispose:h}}const pL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let sn=null;function mL(){return sn===null&&(sn=new du(pL,16,16,Kn,fn),sn.name="DFG_LUT",sn.minFilter=Ft,sn.magFilter=Ft,sn.wrapS=Qt,sn.wrapT=Qt,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}class gL{constructor(e={}){const{canvas:t=yc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:L=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const x=p,f=new Set([Ua,Na,Ia]),h=new Set([Xt,dn,tr,Si,Pa,Da]),E=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let C=null,b=null;const m=[],S=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let U=!1,G=null,Z=null,P=null,W=null;this._outputColorSpace=Ct;let K=0,H=0,ne=null,V=-1,Q=null;const j=new ht,xe=new ht;let we=null;const q=new je(0);let me=0,ve=t.width,Te=t.height,ce=1,Ne=null,lt=null;const Ce=new ht(0,0,ve,Te),$e=new ht(0,0,ve,Te);let qe=!1;const Ge=new Qr,ct=new Ha;let it=!1,ut=!1;const tt=new ot,Dt=new F,Lt=new ht,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Be(){return ne===null?ce:1}let w=n;function Tt(g,T){return t.getContext(g,T)}let rt,De,he,at,Ae,Pe,M,_,B,ee,J,le,ue,X,Y,de,A,$,k,fe,ie,oe,ye;try{const g={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:L};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wa}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Le,!1),w===null){const T="webgl2";if(w=Tt(T,g),w===null)throw Tt(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(g){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ke("WebGLRenderer: "+g.message),g}function ze(){rt=new xh(w),rt.init(),ie=new oL(w,rt),De=new ch(w,rt,e,ie),he=new sL(w,rt),De.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),Z=w.createFramebuffer(),P=w.createFramebuffer(),W=w.createFramebuffer(),at=new Eh(w),Ae=new X1,Pe=new aL(w,rt,he,Ae,De,ie,at),M=new vh(I),_=new yu(w),oe=new oh(w,_),B=new Mh(w,_,at,oe),ee=new Th(w,B,_,oe,at),$=new yh(w,De,Pe),Y=new uh(Ae),J=new W1(I,M,rt,De,oe,Y),le=new hL(I,Ae),ue=new q1,X=new j1(rt),A=new ah(I,M,he,ee,v,c),de=new rL(I,ee,De),ye=new LL(w,at,De,he),k=new lh(w,rt,at),fe=new Sh(w,rt,at),at.programs=J.programs,I.capabilities=De,I.extensions=rt,I.properties=Ae,I.renderLists=ue,I.shadowMap=de,I.state=he,I.info=at}x!==Xt&&(z=new Ah(x,t.width,t.height,o,r,s));const te=new dL(I,w);this.xr=te,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const g=rt.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=rt.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(g){g!==void 0&&(ce=g,this.setSize(ve,Te,!1))},this.getSize=function(g){return g.set(ve,Te)},this.setSize=function(g,T,D=!0){if(te.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=g,Te=T,t.width=Math.floor(g*ce),t.height=Math.floor(T*ce),D===!0&&(t.style.width=g+"px",t.style.height=T+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,g,T)},this.getDrawingBufferSize=function(g){return g.set(ve*ce,Te*ce).floor()},this.setDrawingBufferSize=function(g,T,D){ve=g,Te=T,ce=D,t.width=Math.floor(g*D),t.height=Math.floor(T*D),this.setViewport(0,0,g,T)},this.setEffects=function(g){if(x===Xt){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let T=0;T<g.length;T++)if(g[T].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(j)},this.getViewport=function(g){return g.copy(Ce)},this.setViewport=function(g,T,D,N){g.isVector4?Ce.set(g.x,g.y,g.z,g.w):Ce.set(g,T,D,N),he.viewport(j.copy(Ce).multiplyScalar(Be()).round())},this.getScissor=function(g){return g.copy($e)},this.setScissor=function(g,T,D,N){g.isVector4?$e.set(g.x,g.y,g.z,g.w):$e.set(g,T,D,N),he.scissor(xe.copy($e).multiplyScalar(Be()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(g){he.setScissorTest(qe=g)},this.setOpaqueSort=function(g){Ne=g},this.setTransparentSort=function(g){lt=g},this.getClearColor=function(g){return g.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(g=!0,T=!0,D=!0){let N=0;if(g){let O=!1;if(ne!==null){const se=ne.texture.format;O=f.has(se)}if(O){const se=ne.texture.type,_e=h.has(se),ae=A.getClearColor(),pe=A.getClearAlpha(),Me=ae.r,Oe=ae.g,Ve=ae.b;_e?(E[0]=Me,E[1]=Oe,E[2]=Ve,E[3]=pe,w.clearBufferuiv(w.COLOR,0,E)):(R[0]=Me,R[1]=Oe,R[2]=Ve,R[3]=pe,w.clearBufferiv(w.COLOR,0,R))}else N|=w.COLOR_BUFFER_BIT}T&&(N|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(N|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&w.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),G=g},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),A.dispose(),ue.dispose(),X.dispose(),Pe.dispose(),Ae.dispose(),M.dispose(),ee.dispose(),B.dispose(),oe.dispose(),ye.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",jn),te.removeEventListener("sessionend",Ri),nn.stop()};function be(g){g.preventDefault(),$r("WebGLRenderer: Context Lost."),U=!0}function Ue(){$r("WebGLRenderer: Context Restored."),U=!1;const g=at.autoReset,T=de.enabled,D=de.autoUpdate,N=de.needsUpdate,O=de.type;ze(),at.autoReset=g,de.enabled=T,de.autoUpdate=D,de.needsUpdate=N,de.type=O}function Le(g){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Je(g){const T=g.target;T.removeEventListener("dispose",Je),ft(T)}function ft(g){tn(g),Ae.remove(g)}function tn(g){const T=Ae.get(g).programs;T!==void 0&&(T.forEach(function(D){J.releaseProgram(D)}),g.isShaderMaterial&&J.releaseShaderCache(g))}this.renderBufferDirect=function(g,T,D,N,O,se){T===null&&(T=pt);const _e=O.isMesh&&O.matrixWorld.determinantAffine()<0,ae=lr(g,T,D,N,O);he.setMaterial(N,_e);let pe=D.index,Me=1;if(N.wireframe===!0){if(pe=B.getWireframeAttribute(D),pe===void 0)return;Me=2}const Oe=D.drawRange,Ve=D.attributes.position;let Se=Oe.start*Me,We=(Oe.start+Oe.count)*Me;se!==null&&(Se=Math.max(Se,se.start*Me),We=Math.min(We,(se.start+se.count)*Me)),pe!==null?(Se=Math.max(Se,0),We=Math.min(We,pe.count)):Ve!=null&&(Se=Math.max(Se,0),We=Math.min(We,Ve.count));const mt=We-Se;if(mt<0||mt===1/0)return;oe.setup(O,N,ae,D,pe);let st,nt=k;if(pe!==null&&(st=_.get(pe),nt=fe,nt.setIndex(st)),O.isMesh)N.wireframe===!0?(he.setLineWidth(N.wireframeLinewidth*Be()),nt.setMode(w.LINES)):nt.setMode(w.TRIANGLES);else if(O.isLine){let bt=N.linewidth;bt===void 0&&(bt=1),he.setLineWidth(bt*Be()),O.isLineSegments?nt.setMode(w.LINES):O.isLineLoop?nt.setMode(w.LINE_LOOP):nt.setMode(w.LINE_STRIP)}else O.isPoints?nt.setMode(w.POINTS):O.isSprite&&nt.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))nt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const bt=O._multiDrawStarts,Ee=O._multiDrawCounts,It=O._multiDrawCount,Qe=pe?_.get(pe).bytesPerElement:1,Hn=Ae.get(N).currentProgram.getUniforms();for(let At=0;At<It;At++)Hn.setValue(w,"_gl_DrawID",At),nt.render(bt[At]/Qe,Ee[At])}else if(O.isInstancedMesh)nt.renderInstances(Se,mt,O.count);else if(D.isInstancedBufferGeometry){const bt=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ee=Math.min(D.instanceCount,bt);nt.renderInstances(Se,mt,Ee)}else nt.render(Se,mt)};function Qn(g,T,D,N){G!==null&&g.isNodeMaterial&&G.setObject(N,g),it===!0&&Y.setState(g,D,!1),g.transparent===!0&&g.side===Vt&&g.forceSinglePass===!1?(g.side=Ot,g.needsUpdate=!0,Tn(g,T,N),g.side=Yn,g.needsUpdate=!0,Tn(g,T,N),g.side=Vt):Tn(g,T,N)}this.compile=function(g,T,D=null){D===null&&(D=g),G!==null&&G.renderStart(g,T,D),b=X.get(D),b.init(T),S.push(b),D.traverseVisible(function(O){O.isLight&&O.layers.test(T.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),g!==D&&g.traverseVisible(function(O){O.isLight&&O.layers.test(T.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),ut=this.localClippingEnabled,it=Y.init(this.clippingPlanes,ut),it===!0&&Y.setGlobalState(this.clippingPlanes,T),G!==null&&de.render(b.state.shadowsArray,D,T);const N=new Set;return g.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const se=O.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){const ae=se[_e];Qn(ae,D,T,O),N.add(ae)}else Qn(se,D,T,O),N.add(se)}),b=S.pop(),G!==null&&G.renderEnd(),N},this.compileAsync=function(g,T,D=null){const N=this.compile(g,T,D);return new Promise(O=>{function se(){if(N.forEach(function(_e){const pe=Ae.get(_e).currentProgram;(pe===void 0||pe.isReady())&&N.delete(_e)}),N.size===0){O(g);return}setTimeout(se,10)}rt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ai=null;function yn(g){Ai&&Ai(g)}function jn(){nn.stop()}function Ri(){nn.start()}const nn=new Nl;nn.setAnimationLoop(yn),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(g){Ai=g,te.setAnimationLoop(g),g===null?nn.stop():nn.start()},te.addEventListener("sessionstart",jn),te.addEventListener("sessionend",Ri),this.render=function(g,T){if(T!==void 0&&T.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(g,T);const D=te.enabled===!0&&te.isPresenting===!0,N=z!==null&&(ne===null||D)&&z.begin(I,ne);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(T),T=te.getCamera()),g.isScene===!0&&g.onBeforeRender(I,g,T,ne),b=X.get(g,S.length),b.init(T),b.state.textureUnits=Pe.getTextureUnits(),S.push(b),tt.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?ct.setFromArrayCamera(T):Ge.setFromProjectionMatrix(tt,jt,T.reversedDepth),ut=this.localClippingEnabled,it=Y.init(this.clippingPlanes,ut),C=ue.get(g,m.length),C.init(),m.push(C),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const _e=I.xr.getDepthSensingMesh();_e!==null&&wi(_e,T,-1/0,I.sortObjects)}wi(g,T,0,I.sortObjects),C.finish(),G!==null&&G.updateLights(b.state.lightsArray),I.sortObjects===!0&&C.sort(Ne,lt),yt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,yt&&A.addToRenderList(C,g),this.info.autoReset===!0&&this.info.reset(),it===!0&&Y.beginShadows();const O=b.state.shadowsArray;if(de.render(O,g,T),it===!0&&Y.endShadows(),(N&&z.hasRenderPass())===!1){const _e=C.opaque,ae=C.transmissive;if(b.setupLights(),T.isArrayCamera){const pe=T.cameras;if(ae.length>0)for(let Me=0,Oe=pe.length;Me<Oe;Me++){const Ve=pe[Me];Pi(_e,ae,g,Ve)}yt&&A.render(g);for(let Me=0,Oe=pe.length;Me<Oe;Me++){const Ve=pe[Me];Ci(C,g,Ve,Ve.viewport)}}else ae.length>0&&Pi(_e,ae,g,T),yt&&A.render(g),Ci(C,g,T)}ne!==null&&H===0&&(Pe.updateMultisampleRenderTarget(ne),Pe.updateRenderTargetMipmap(ne)),N&&z.end(I),g.isScene===!0&&g.onAfterRender(I,g,T),oe.resetDefaultState(),V=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Pe.setTextureUnits(b.state.textureUnits),it===!0&&Y.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,G!==null&&G.renderEnd()};function wi(g,T,D,N){if(g.visible===!1)return;if(g.layers.test(T.layers)){if(g.isGroup)D=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(T);else if(g.isLight)b.pushLight(g),g.castShadow&&b.pushShadow(g);else if(g.isSprite){const _e=T.isArrayCamera?ct:Ge;if(!g.frustumCulled||g.intersectsFrustum(_e)){N&&Lt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(tt);const ae=ee.update(g),pe=g.material;pe.visible&&C.push(g,ae,pe,D,Lt.z,null,T)}}else if(g.isMesh||g.isLine||g.isPoints){const _e=T.isArrayCamera?ct:Ge;if(!g.frustumCulled||g.intersectsFrustum(_e)){const ae=ee.update(g),pe=g.material;if(N&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Lt.copy(g.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Lt.copy(ae.boundingSphere.center)),Lt.applyMatrix4(g.matrixWorld).applyMatrix4(tt)),Array.isArray(pe)){const Me=ae.groups;for(let Oe=0,Ve=Me.length;Oe<Ve;Oe++){const Se=Me[Oe],We=pe[Se.materialIndex];We&&We.visible&&C.push(g,ae,We,D,Lt.z,Se,T)}}else pe.visible&&C.push(g,ae,pe,D,Lt.z,null,T)}}}const se=g.children;for(let _e=0,ae=se.length;_e<ae;_e++)wi(se[_e],T,D,N)}function Ci(g,T,D,N){const{opaque:O,transmissive:se,transparent:_e}=g;b.setupLightsView(D),it===!0&&Y.setGlobalState(I.clippingPlanes,D),N&&he.viewport(j.copy(N)),O.length>0&&zn(O,T,D),se.length>0&&zn(se,T,D),_e.length>0&&zn(_e,T,D),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Pi(g,T,D,N){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[N.id]===void 0){const Se=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[N.id]=new un(1,1,{generateMipmaps:!0,type:Se?fn:Xt,minFilter:Nn,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const se=b.state.transmissionRenderTarget[N.id],_e=N.viewport||j;se.setSize(_e.z*I.transmissionResolutionScale,_e.w*I.transmissionResolutionScale);const ae=I.getRenderTarget(),pe=I.getActiveCubeFace(),Me=I.getActiveMipmapLevel();I.setRenderTarget(se),I.getClearColor(q),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),yt&&A.render(D);const Oe=I.toneMapping;I.toneMapping=Mn;const Ve=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),b.setupLightsView(N),it===!0&&Y.setGlobalState(I.clippingPlanes,N),zn(g,D,N),Pe.updateMultisampleRenderTarget(se),Pe.updateRenderTargetMipmap(se),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let We=0,mt=T.length;We<mt;We++){const st=T[We],{object:nt,geometry:bt,material:Ee,group:It}=st;if(Ee.side===Vt&&nt.layers.test(N.layers)){const Qe=Ee.side;Ee.side=Ot,Ee.needsUpdate=!0,Gn(nt,D,N,bt,Ee,It),Ee.side=Qe,Ee.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(se),Pe.updateRenderTargetMipmap(se))}I.setRenderTarget(ae,pe,Me),I.setClearColor(q,me),Ve!==void 0&&(N.viewport=Ve),I.toneMapping=Oe}function zn(g,T,D){const N=T.isScene===!0?T.overrideMaterial:null;for(let O=0,se=g.length;O<se;O++){const _e=g[O],{object:ae,geometry:pe,group:Me}=_e;let Oe=_e.material;Oe.allowOverride===!0&&N!==null&&(Oe=N),ae.layers.test(D.layers)&&Gn(ae,T,D,pe,Oe,Me)}}function Gn(g,T,D,N,O,se){G!==null&&O.isNodeMaterial&&G.setObject(g,O),g.onBeforeRender(I,T,D,N,O,se),g.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),O.onBeforeRender(I,T,D,N,g,se),O.transparent===!0&&O.side===Vt&&O.forceSinglePass===!1?(O.side=Ot,O.needsUpdate=!0,I.renderBufferDirect(D,T,N,O,g,se),O.side=Yn,O.needsUpdate=!0,I.renderBufferDirect(D,T,N,O,g,se),O.side=Vt):I.renderBufferDirect(D,T,N,O,g,se),g.onAfterRender(I,T,D,N,O,se)}function Di(g){let T=0;for(const D of g)D.texture!==null&&T++;return T}function Tn(g,T,D){T.isScene!==!0&&(T=pt);const N=Ae.get(g),O=b.state.lights,se=b.state.shadowsArray,_e=O.state.version,ae=J.getParameters(g,O.state,se,T,D,b.state.lightProbeGridArray),pe=J.getProgramCacheKey(ae);let Me=N.programs;N.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,N.fog=T.fog;const Oe=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;N.envMap=M.get(g.envMap||N.environment,Oe),N.envMapRotation=N.environment!==null&&g.envMap===null?T.environmentRotation:g.envMapRotation,Me===void 0&&(g.addEventListener("dispose",Je),Me=new Map,N.programs=Me,N.programVariants=new Map);let Ve=Me.get(pe);if(Ve!==void 0){if(N.currentProgram===Ve&&N.lightsStateVersion===_e)return ei(g,ae),Ve}else ae.uniforms=J.getUniforms(g),G!==null&&g.isNodeMaterial&&G.build(g,D,ae),g.onBeforeCompile(ae,I),Ve=J.acquireProgram(ae,pe),Me.set(pe,Ve),N.uniforms=ae.uniforms;const Se=N.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Se.clippingPlanes=Y.uniform),ei(g,ae),N.needsLights=re(g),N.lightsStateVersion=_e,N.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.sunLights.value=O.state.sun,Se.sunLightShadows.value=O.state.sunShadow,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.sunShadowMatrix.value=O.state.sunShadowMatrix,Se.sunShadowCascade.value=O.state.sunShadowCascade,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),N.numLightProbeGrids=Di(b.state.lightProbeGridArray),N.currentProgram=Ve,N.uniformsList=null,Ve}function or(g,T,D,N,O){const se=Ae.get(g),_e=se.currentProgram.id+","+N+","+O;let ae=se.programVariants.get(_e);return ae===void 0?(ae=Tn(g,T,D),se.programVariants.set(_e,ae)):(se.currentProgram=ae,se.uniformsList=null,se.outputColorSpace=N,se.toneMapping=O),ae}function Ii(g){if(g.uniformsList===null){const T=g.currentProgram.getUniforms();g.uniformsList=kr.seqWithValue(T.seq,g.uniforms)}return g.uniformsList}function ei(g,T){const D=Ae.get(g);D.outputColorSpace=T.outputColorSpace,D.batching=T.batching,D.batchingColor=T.batchingColor,D.instancing=T.instancing,D.instancingColor=T.instancingColor,D.instancingMorph=T.instancingMorph,D.skinning=T.skinning,D.morphTargets=T.morphTargets,D.morphNormals=T.morphNormals,D.morphColors=T.morphColors,D.morphTargetsCount=T.morphTargetsCount,D.numClippingPlanes=T.numClippingPlanes,D.numIntersection=T.numClipIntersection,D.vertexAlphas=T.vertexAlphas,D.vertexTangents=T.vertexTangents,D.toneMapping=T.toneMapping}function lr(g,T,D,N,O){T.isScene!==!0&&(T=pt),Pe.resetTextureUnits();const se=T.fog,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?T.environment:null,ae=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ze.workingColorSpace,pe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Me=M.get(N.envMap||_e,pe),Oe=N.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Ve=!!D.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Se=!!D.morphAttributes.position,We=!!D.morphAttributes.normal,mt=!!D.morphAttributes.color;let st=Mn;N.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(st=I.toneMapping);const nt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,bt=nt!==void 0?nt.length:0,Ee=Ae.get(N),It=b.state.lights;if(it===!0&&(ut===!0||g!==Q)){const dt=g===Q&&N.id===V;Y.setState(N,g,dt)}let Qe=!1,Hn=!1;N.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==It.state.version||O.isBatchedMesh&&Ee.batching===!1||!O.isBatchedMesh&&Ee.batching===!0||O.isBatchedMesh&&Ee.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Ee.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Ee.instancing===!1||!O.isInstancedMesh&&Ee.instancing===!0||O.isSkinnedMesh&&Ee.skinning===!1||!O.isSkinnedMesh&&Ee.skinning===!0||O.isInstancedMesh&&Ee.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ee.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ee.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ee.instancingMorph===!1&&O.morphTexture!==null||Ee.envMap!==Me||N.fog===!0&&Ee.fog!==se||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Y.numPlanes||Ee.numIntersection!==Y.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==Ve||Ee.morphTargets!==Se||Ee.morphNormals!==We||Ee.morphColors!==mt||Ee.morphTargetsCount!==bt||Ee.numLightProbeGrids!==Di(b.state.lightProbeGridArray)?Qe=!0:(Ee.outputColorSpace!==ae||Ee.toneMapping!==st)&&(Hn=!0):(Qe=!0,Ee.__version=N.version);let At=Ee.currentProgram;(Qe===!0||Hn===!0)&&(At=Hn===!0?or(N,T,O,ae,st):Tn(N,T,O),G&&N.isNodeMaterial&&G.onUpdateProgram(N,At,Ee));let ur=!1,bn=!1,kn=!1;const Ye=At.getUniforms(),St=Ee.uniforms;if(he.useProgram(At.program)&&(ur=!0,bn=!0,kn=!0),N.id!==V&&(V=N.id,bn=!0),ur||Q!==g){he.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),Ye.setValue(w,"projectionMatrix",g.projectionMatrix),Ye.setValue(w,"viewMatrix",g.matrixWorldInverse);const xt=Ye.map.cameraPosition;xt!==void 0&&xt.setValue(w,Dt.setFromMatrixPosition(g.matrixWorld)),De.logarithmicDepthBuffer&&Ye.setValue(w,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ye.setValue(w,"isOrthographic",g.isOrthographicCamera===!0),Q!==g&&(Q=g,bn=!0,kn=!0)}if(Ee.needsLights&&(It.state.sunShadowMap.length>0&&Ye.setValue(w,"sunShadowMap",It.state.sunShadowMap,Pe),It.state.directionalShadowMap.length>0&&Ye.setValue(w,"directionalShadowMap",It.state.directionalShadowMap,Pe),It.state.spotShadowMap.length>0&&Ye.setValue(w,"spotShadowMap",It.state.spotShadowMap,Pe),It.state.pointShadowMap.length>0&&Ye.setValue(w,"pointShadowMap",It.state.pointShadowMap,Pe)),O.isSkinnedMesh){Ye.setOptional(w,O,"bindMatrix"),Ye.setOptional(w,O,"bindMatrixInverse");const dt=O.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Ye.setValue(w,"boneTexture",dt.boneTexture,Pe))}O.isBatchedMesh&&(Ye.setOptional(w,O,"batchingTexture"),Ye.setValue(w,"batchingTexture",O._matricesTexture,Pe),Ye.setOptional(w,O,"batchingIdTexture"),Ye.setValue(w,"batchingIdTexture",O._indirectTexture,Pe),Ye.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&Ye.setValue(w,"batchingColorTexture",O._colorsTexture,Pe));const qt=D.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&$.update(O,D,At),(bn||Ee.receiveShadow!==O.receiveShadow)&&(Ee.receiveShadow=O.receiveShadow,Ye.setValue(w,"receiveShadow",O.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&T.environment!==null&&(St.envMapIntensity.value=T.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=mL()),bn){if(Ye.setValue(w,"toneMappingExposure",I.toneMappingExposure),Ee.needsLights&&cr(St,kn),se&&N.fog===!0&&le.refreshFogUniforms(St,se),le.refreshMaterialUniforms(St,N,ce,Te,b.state.transmissionRenderTarget[g.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const dt=y;let xt=0;for(const Ln of b.state.lightProbeGridArray)Ln.texture!==null&&(dt.textures[xt]=Ln.texture,dt.min[xt]=Ln.boundingBox.min,dt.max[xt]=Ln.boundingBox.max,dt.resolution[xt]=Ln.resolution,xt++);for(const Ln in dt)dt[Ln].length=xt;St.probesSH.value=dt.textures,St.probesMin.value=dt.min,St.probesMax.value=dt.max,St.probesResolution.value=dt.resolution}kr.upload(w,Ii(Ee),St,Pe)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(kr.upload(w,Ii(Ee),St,Pe),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ye.setValue(w,"center",O.center),Ye.setValue(w,"modelViewMatrix",O.modelViewMatrix),Ye.setValue(w,"normalMatrix",O.normalMatrix),Ye.setValue(w,"modelMatrix",O.matrixWorld),N.uniformsGroups!==void 0){const dt=N.uniformsGroups;for(let xt=0,Ln=dt.length;xt<Ln;xt++){const Ya=dt[xt];ye.update(Ya,At),ye.bind(Ya,At)}}return At}function cr(g,T){g.ambientLightColor.needsUpdate=T,g.lightProbe.needsUpdate=T,g.sunLights.needsUpdate=T,g.sunLightShadows.needsUpdate=T,g.directionalLights.needsUpdate=T,g.directionalLightShadows.needsUpdate=T,g.pointLights.needsUpdate=T,g.pointLightShadows.needsUpdate=T,g.spotLights.needsUpdate=T,g.spotLightShadows.needsUpdate=T,g.rectAreaLights.needsUpdate=T,g.hemisphereLights.needsUpdate=T}function re(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(g,T,D){const N=Ae.get(g);N.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Ae.get(g.texture).__webglTexture=T,Ae.get(g.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:D,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,T){const D=Ae.get(g);D.__webglFramebuffer=T,D.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(g,T=0,D=0){ne=g,K=T,H=D;let N=null,O=!1,se=!1;if(g){const ae=Ae.get(g);if(ae.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(w.FRAMEBUFFER,ae.__webglFramebuffer),j.copy(g.viewport),xe.copy(g.scissor),we=g.scissorTest,he.viewport(j),he.scissor(xe),he.setScissorTest(we),V=-1;return}else if(ae.__webglFramebuffer===void 0)Pe.setupRenderTarget(g);else if(ae.__hasExternalTextures)Pe.rebindTextures(g,Ae.get(g.texture).__webglTexture,Ae.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Oe=g.depthTexture;if(ae.__boundDepthTexture!==Oe){if(Oe!==null&&Ae.has(Oe)&&(g.width!==Oe.image.width||g.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(g)}}const pe=g.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(se=!0);const Me=Ae.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Me[T])?N=Me[T][D]:N=Me[T],O=!0):g.samples>0&&Pe.useMultisampledRTT(g)===!1?N=Ae.get(g).__webglMultisampledFramebuffer:Array.isArray(Me)?N=Me[D]:N=Me,j.copy(g.viewport),xe.copy(g.scissor),we=g.scissorTest}else j.copy(Ce).multiplyScalar(ce).floor(),xe.copy($e).multiplyScalar(ce).floor(),we=qe;if(D!==0&&(N=Z),he.bindFramebuffer(w.FRAMEBUFFER,N)&&he.drawBuffers(g,N),he.viewport(j),he.scissor(xe),he.setScissorTest(we),O){const ae=Ae.get(g.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+T,ae.__webglTexture,D)}else if(se){const ae=T;for(let pe=0;pe<g.textures.length;pe++){const Me=Ae.get(g.textures[pe]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+pe,Me.__webglTexture,D,ae)}}else if(g!==null&&D!==0){const ae=Ae.get(g.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ae.__webglTexture,D)}V=-1};function Re(g){const T=Ae.get(g);return(T.__readFormat!==g.format||T.__readType!==g.type)&&(T.__readFormat=g.format,T.__readType=g.type,T.__formatReadable=De.textureFormatReadable(g.format),T.__typeReadable=De.textureTypeReadable(g.type)),T}this.readRenderTargetPixels=function(g,T,D,N,O,se,_e,ae=0){if(!(g&&g.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ae.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe){he.bindFramebuffer(w.FRAMEBUFFER,pe);try{const Me=g.textures[ae],Oe=Me.format,Ve=Me.type;g.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ae);const Se=Re(Me);if(Se.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=g.width-N&&D>=0&&D<=g.height-O&&w.readPixels(T,D,N,O,ie.convert(Oe),ie.convert(Ve),se)}finally{const Me=ne!==null?Ae.get(ne).__webglFramebuffer:null;he.bindFramebuffer(w.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(g,T,D,N,O,se,_e,ae=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ae.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&_e!==void 0&&(pe=pe[_e],Array.isArray(pe)&&(pe=pe[0])),pe)if(T>=0&&T<=g.width-N&&D>=0&&D<=g.height-O){he.bindFramebuffer(w.FRAMEBUFFER,pe);const Me=g.textures[ae],Oe=Me.format,Ve=Me.type;g.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ae);const Se=Re(Me);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,We),w.bufferData(w.PIXEL_PACK_BUFFER,se.byteLength,w.STREAM_READ),w.readPixels(T,D,N,O,ie.convert(Oe),ie.convert(Ve),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);const mt=ne!==null?Ae.get(ne).__webglFramebuffer:null;he.bindFramebuffer(w.FRAMEBUFFER,mt);const st=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Tc(w,st,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,We),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,se),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(We),w.deleteSync(st),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,T=null,D=0){const N=Math.pow(2,-D),O=Math.floor(g.image.width*N),se=Math.floor(g.image.height*N),_e=T!==null?T.x:0,ae=T!==null?T.y:0;Pe.setTexture2D(g,0),w.copyTexSubImage2D(w.TEXTURE_2D,D,0,0,_e,ae,O,se),he.unbindTexture()},this.copyTextureToTexture=function(g,T,D=null,N=null,O=0,se=0){let _e,ae,pe,Me,Oe,Ve,Se,We,mt;const st=g.isCompressedTexture?g.mipmaps[se]:g.image;if(D!==null)_e=D.max.x-D.min.x,ae=D.max.y-D.min.y,pe=D.isBox3?D.max.z-D.min.z:1,Me=D.min.x,Oe=D.min.y,Ve=D.isBox3?D.min.z:0;else{const Ye=Math.pow(2,-O);_e=Math.floor(st.width*Ye),ae=Math.floor(st.height*Ye),g.isDataArrayTexture?pe=st.depth:g.isData3DTexture?pe=Math.floor(st.depth*Ye):pe=1,Me=0,Oe=0,Ve=0}N!==null?(Se=N.x,We=N.y,mt=N.z):(Se=0,We=0,mt=0);const nt=ie.convert(T.format),bt=ie.convert(T.type);let Ee;T.isData3DTexture?(Pe.setTexture3D(T,0),Ee=w.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(Pe.setTexture2DArray(T,0),Ee=w.TEXTURE_2D_ARRAY):(Pe.setTexture2D(T,0),Ee=w.TEXTURE_2D),he.activeTexture(w.TEXTURE0),he.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,T.flipY),he.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),he.pixelStorei(w.UNPACK_ALIGNMENT,T.unpackAlignment);const It=he.getParameter(w.UNPACK_ROW_LENGTH),Qe=he.getParameter(w.UNPACK_IMAGE_HEIGHT),Hn=he.getParameter(w.UNPACK_SKIP_PIXELS),At=he.getParameter(w.UNPACK_SKIP_ROWS),ur=he.getParameter(w.UNPACK_SKIP_IMAGES);he.pixelStorei(w.UNPACK_ROW_LENGTH,st.width),he.pixelStorei(w.UNPACK_IMAGE_HEIGHT,st.height),he.pixelStorei(w.UNPACK_SKIP_PIXELS,Me),he.pixelStorei(w.UNPACK_SKIP_ROWS,Oe),he.pixelStorei(w.UNPACK_SKIP_IMAGES,Ve);const bn=g.isDataArrayTexture||g.isData3DTexture,kn=T.isDataArrayTexture||T.isData3DTexture;if(g.isDepthTexture){const Ye=Ae.get(g),St=Ae.get(T),qt=Ae.get(Ye.__renderTarget),dt=Ae.get(St.__renderTarget);he.bindFramebuffer(w.READ_FRAMEBUFFER,qt.__webglFramebuffer),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<pe;xt++)bn&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ae.get(g).__webglTexture,O,Ve+xt),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ae.get(T).__webglTexture,se,mt+xt)),w.blitFramebuffer(Me,Oe,Me+_e,Oe+ae,Se,We,Se+_e,We+ae,w.DEPTH_BUFFER_BIT,w.NEAREST);he.bindFramebuffer(w.READ_FRAMEBUFFER,null),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||g.isRenderTargetTexture||Ae.has(g)){const Ye=Ae.get(g),St=Ae.get(T);he.bindFramebuffer(w.READ_FRAMEBUFFER,P),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,W);for(let qt=0;qt<pe;qt++)bn?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ye.__webglTexture,O,Ve+qt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ye.__webglTexture,O),kn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,St.__webglTexture,se,mt+qt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,St.__webglTexture,se),O!==0?w.blitFramebuffer(Me,Oe,Me+_e,Oe+ae,Se,We,Se+_e,We+ae,w.COLOR_BUFFER_BIT,w.NEAREST):kn?w.copyTexSubImage3D(Ee,se,Se,We,mt+qt,Me,Oe,_e,ae):w.copyTexSubImage2D(Ee,se,Se,We,Me,Oe,_e,ae);he.bindFramebuffer(w.READ_FRAMEBUFFER,null),he.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else kn?g.isDataTexture||g.isData3DTexture?w.texSubImage3D(Ee,se,Se,We,mt,_e,ae,pe,nt,bt,st.data):T.isCompressedArrayTexture?w.compressedTexSubImage3D(Ee,se,Se,We,mt,_e,ae,pe,nt,st.data):w.texSubImage3D(Ee,se,Se,We,mt,_e,ae,pe,nt,bt,st):g.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,se,Se,We,_e,ae,nt,bt,st.data):g.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,se,Se,We,st.width,st.height,nt,st.data):w.texSubImage2D(w.TEXTURE_2D,se,Se,We,_e,ae,nt,bt,st);he.pixelStorei(w.UNPACK_ROW_LENGTH,It),he.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Qe),he.pixelStorei(w.UNPACK_SKIP_PIXELS,Hn),he.pixelStorei(w.UNPACK_SKIP_ROWS,At),he.pixelStorei(w.UNPACK_SKIP_IMAGES,ur),se===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&w.generateMipmap(Ee),he.unbindTexture()},this.initRenderTarget=function(g){Ae.get(g).__webglFramebuffer===void 0&&Pe.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Pe.setTextureCube(g,0):g.isData3DTexture?Pe.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Pe.setTexture2DArray(g,0):Pe.setTexture2D(g,0),he.unbindTexture()},this.resetState=function(){K=0,H=0,ne=null,he.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Yi={cx:650.4,cy:433.3,rc:653.3},_L=[{a:"belgorodskaya_obl",g:0,d:"M144.6 516.5L142.5 516.5L143.2 523.3L140.2 524.8L140.2 528.3L137.8 528.4L138.5 530.9L135 532.7L133.3 527.5L130.3 525.7L127.1 522.1L128.3 518L127.1 511.8L119 505.7L117.6 501.1L114.6 498.7L113.6 495.9L116.2 493L123.7 493.9L125.1 492.5L127.9 495.5L127.9 497.7L133.4 498.8L136.2 498.2L140.6 501L143.7 504.1L145.4 509.7L143.6 511.1L146.1 513.6Z"},{a:"bryanskaya_obl",g:0,d:"M136 467.2L135.9 463.6L140 462.9L141.6 464.5L144.6 459.7L144.2 456.8L142.2 454.9L142.2 452.6L143.7 451.1L144.6 445.1L143 443.6L143.2 441.7L141.3 438.7L138.3 440.2L135.5 439.4L132.6 440.2L131.9 441.6L128.9 440L125.1 441.2L113.9 438.2L107.5 444.9L105.7 448.1L109.6 453.2L112.3 450.9L116.2 455.8L119.2 456.2L121.4 458.4L123 462.4L121.2 470.9L123.4 471L124.7 468.9L127.6 468L129.3 469.3L131.8 469.3L134 467.2Z"},{a:"volgogradskaya_obl",g:0,d:"M156.7 595.7L154.2 596.6L152 594.4L148.3 597.8L143.8 593.6L142.8 589.8L144.1 586.4L144.1 582.6L139.4 579.3L142 576.7L142 574.1L145.5 572.7L148.3 575.4L152.6 574.7L155.5 569.1L153.6 561.7L158.6 556.9L160.3 552.4L157.4 547.9L157.1 545.2L162 540.4L163.5 535.4L169.4 535.4L172.3 532.8L175.4 533.4L176.1 535.7L179.3 537.4L183.5 537.4L183.2 541L184.5 545.9L189.1 546.5L191.9 547.9L191.9 550.4L196.1 550.2L201 555L201.6 560.7L197.8 564.3L200.6 566.9L202.1 565.4L205.1 566.5L206 570.7L207.9 572.6L210.9 572.6L211.5 575.7L214 578.2L214.2 582.4L212.7 585.7L210 587.6L205.9 587.6L200 593.5L200 597.3L196.5 598.7L192.7 598.5L190 601.2L188.6 596.9L186.2 594.5L183.2 596.5L179 596.3L176.8 594.2L171.9 595.4L170.4 599.2L166.7 598.3L164.5 596.2L164.5 593.6L162.5 592.9L161 596.9L158.9 597.8Z"},{a:"vologodskaya_obl",g:0,d:"M253.9 368.4L256.5 370L256.7 371.8L259.5 374.9L256.5 380.9L256.9 382.8L255.4 384.3L256.4 389.9L258.7 391.2L258.7 393.7L261.8 395.3L262.6 397.3L265.7 399.9L267.7 399.9L269.4 401.6L270.1 403.9L277 404.8L278.4 406.2L280.9 406.8L281.9 409.3L285.7 412.8L285.7 414.8L290.8 415.4L290.8 414.1L294.6 414.6L294.6 417.1L295.9 418.5L297 418.5L297 420.1L300.9 422.8L303.6 418.9L305.8 419.9L307.2 422.5L305.6 424.2L307.8 425.5L307.8 426.7L311.7 427.6L310.7 428.6L313.2 431.7L306.2 438.7L302.4 437.1L300.3 439L304.7 443.5L301.9 444.9L301.9 448.6L300.6 449.9L296 445.8L293.6 449.6L289.2 448.6L287.4 450.4L284.7 446.5L277.4 442.6L276 438.8L272.1 434.9L267 433.9L264.4 428.4L260.4 430.3L256 428.4L246.8 431.5L242.1 426.8L242.1 419L238.4 415.2L236.5 417.1L229.4 411.7L223.4 412.4L223.4 408.5L224.4 405.1L221.6 404.2L218.4 404.9L214.3 402.9L215.7 401.5L216.2 398.6L213.6 394.5L210.8 393.5L212.9 389.2L215 387.1L218.8 387.7L220 385.9L222.5 385.2L225.1 381.9L228 375.9L232.4 373.4L235.4 369.1L237.6 370.3L244.5 367.2L250.7 369.1Z"},{a:"voronegskaya_obl",g:0,d:"M170.1 514.9L172 516.9L171.1 520L173.4 522.3L177.2 523.8L180.8 528.7L183.6 536.6L182.1 538.1L178.1 538.1L175.1 536.4L174.4 534.2L171.5 533.7L168.7 536.1L163.1 536.1L161.6 540.9L157 545.6L151.9 545.6L150.1 547.4L147.3 547.4L146 545.4L142.5 545.4L142.5 542.9L137.6 539.8L137.6 535.6L135 532.7L138.5 530.9L137.8 528.4L140.2 528.3L140.2 524.8L143.2 523.3L142.5 516.5L144.6 516.5L146.1 513.6L143.6 511.1L145.4 509.7L144.6 507.1L146.6 506.1L146.6 503.2L148.6 501.3L151.5 502.3L154 499.9L157.4 500.5L158.9 503.5L162.5 504.8L161.8 508.3L164.2 510.7L167.2 511Z"},{a:"kaliningrad_obl",g:0,d:"M61.6 284.9L66.4 283.5L68.2 280L72.5 280.7L76.5 284.7L76.7 290.2L80 291.2L80.7 295.5L85.8 296.5L86.9 292.4L84.2 289.6L86.5 287.2L93 292.8L92.3 304.3L95.1 308.9L98 310.9L99 317.8L96.5 323L84.5 329L66.5 307.6L56 283.6Z"},{a:"kalugskaya_obl",g:0,d:"M171.5 457.4L171.5 459.6L168.8 460.1L164.6 456.7L161.2 457.6L159.5 459.3L157.7 458.6L155 462.4L144.6 459.7L144.2 456.8L142.2 454.9L142.2 452.6L143.7 451.1L144.6 445.1L143 443.6L143.2 441.7L141.3 438.7L144 438.1L146.8 435.2L149.5 435.2L151.5 437.2L152.1 439.6L155 439.9L155.9 438.9L160.2 441.4L162.6 439.9L169 439.1L171.8 439.9L175.1 444.6L178.4 444.6L180.8 449.1L178.4 453.3L178.4 456.2L175.4 458.2L172.5 456.3Z"},{a:"kamchatka",g:0,d:"M1280.3 556.2L1276.8 556.8L1277.9 563.8L1279.2 564.3ZM1288.7 558.8L1288.7 560.4L1290.9 561.6L1290.9 559ZM1282.2 536.4L1281.3 539.8L1281.6 544.9L1283.7 545.8L1284.4 543L1283.4 537.5L1285.2 535.6L1284.9 531.7L1282 530.8L1281.1 535.3ZM1286.8 522.3L1285.9 523.1L1286.6 526L1288 524ZM1288.8 511.8L1289.7 507.3L1288.5 504.6L1289.2 501.6L1291.5 499.3L1292.3 509.5L1291.1 512.3ZM1292.8 473.3L1291.1 473.5L1291.1 480.3L1293.5 480.3ZM1195.4 350.9L1198 355.6L1203.3 359.2L1208.9 362.2L1221.4 365.6L1224.9 367.9L1227.1 370.9L1248.1 380.8L1251.7 384.4L1255.6 384.4L1258.5 387.3L1262.2 389.2L1267.9 389.2L1270.1 392.2L1270.1 388.2L1266.3 368.2L1257.4 359.5L1254.1 358.1L1252.1 350.9L1253.7 347.3L1253.7 343.8L1258 343.2L1258 340.8L1252.3 339.4L1250.6 337.7L1247.1 336.4L1243.2 330.3L1241.8 322.3L1243.8 318L1249.5 314.2L1248.1 310.6L1244.1 307.4L1237.4 308.2L1234.5 305.4L1230.9 304.5L1226.7 297.5L1225.5 292.8L1229.5 291.6L1231.1 287.8L1227.2 283.9L1223.9 283.9L1221.9 286L1216.8 284.8L1211.6 281.2L1210.7 276.7L1205.5 271.5L1202.2 276.4L1203.7 281.5L1198.2 281.5L1194.9 278.2L1189.5 275.3L1188.1 265.4L1179.2 256.4L1176.2 251.5L1178.4 249.3L1178.4 244.1L1180.7 244.1L1184.4 240.5L1180.7 238.8L1180.7 235L1178.6 229.2L1180.9 229L1183.7 231.8L1187.5 233.6L1187.5 230.4L1184.1 225.2L1185.7 216.7L1183.5 214.5L1187.7 208.6L1190.3 202.6L1195.2 201L1198.8 202.8L1202.2 199.8L1196.6 193.9L1194.6 185.9L1194.6 180.2L1190.9 176.9L1184.7 154L1182.6 157.1L1179.1 157.4L1176.6 154.9L1173.7 155.9L1171.3 165.9L1168.3 170.5L1170 173.1L1166.1 183.7L1162.7 185.7L1160.5 183.4L1157.6 184.4L1154.8 187.2L1151.3 187.8L1148.3 191.8L1145.9 189.5L1142 178.9L1139.5 178.2L1134 182.6L1131.2 181.4L1126.4 182.2L1127.4 185.2L1125.8 187.5L1123.7 186.9L1119 188.4L1119 191.9L1116.8 193.4L1115.5 197.5L1112.2 197.2L1108.2 200.2L1109.7 201.7L1104.5 205.4L1102.8 209L1102.8 212.5L1104.3 214.1L1109.3 214.6L1109.4 216.7L1110.7 217.9L1109.7 220.7L1114.5 222.8L1115.1 225.8L1119.8 224.9L1121.3 228.4L1124.6 229.8L1124.9 232.9L1127.2 234.9L1133.5 234.1L1134.1 236.5L1136.3 236.5L1138 238.4L1136.8 242.7L1138.6 242.7L1139.9 240.7L1141.3 242L1141.3 244.7L1145.4 245.2L1147.2 242.5L1149 242.7L1149.4 240.1L1145.5 240.1L1136.3 231.2L1137.5 228L1137.5 223.8L1141.9 221.5L1145 218.4L1146.2 219.7L1142.5 223.2L1142.5 227.9L1146.6 230.5L1151.7 236.3L1156.7 237.2L1159.3 242.2L1161.7 244.5L1160.5 259.4L1162.9 261.4L1170.6 286.4L1174.4 291.4L1179.7 311.1L1176.5 314.2L1178.4 317.5L1175.3 322.1L1175.3 323.8L1178.9 324.6L1182.3 329.4L1182.9 334L1185.7 336.7L1185.7 341ZM1191 259L1194.4 262.1L1194.6 265.2L1197.3 266.2L1195.4 260.7L1196.6 256.8L1196.6 252L1193.4 250.6L1191.3 251.8ZM1255.6 270.7L1256.8 273.3L1265 273.3L1267.6 270.7L1264.3 269.7L1261.1 271L1258 269.8ZM1271.5 398.1L1269.8 396.4L1268.8 399.5L1267.2 401.1L1270.2 405.3L1269.6 412.4L1271.4 414.2L1273.4 413L1273.4 408.9L1275.2 407.1L1273.8 403.6L1271.4 401.2ZM1280.1 425.1L1277.2 423.2L1277.2 425.7L1278.9 426.6ZM1274.8 260.4L1270.3 262.4L1271.5 263.6Z"},{a:"kemerovskaya_obl",g:0,d:"M620.6 675.3L621.8 678.6L625.7 682L629.6 682L633 683.8L634.9 683.8L635.1 687.4L637.8 687.4L637.8 684.1L644 677.8L640.9 673.6L641.3 671.4L642.8 669.9L639 665.4L642.5 660.1L642.5 654.3L643.8 653L643.8 650.5L640.4 649.9L638.1 652.2L635.3 649.5L638.9 648.5L639.8 641.6L636.4 633.7L642.9 627.5L645.3 626.5L645.3 621.4L642.9 616.8L638.6 614.4L638 611.2L639 607.1L635.2 608.7L631 612.8L628.9 610.6L624.5 613L620.9 611.4L616.8 611.4L610 617.4L603.1 617.4L599.1 619.5L599.7 626L601 628.9L602.1 634.8L601.3 643.3L606.2 651.6L609.8 651.6L612.3 656.5L614.5 658.8L615.3 662.5L618.4 664.4L621.4 664.4L621.5 667.1L618.6 668.4L620.2 671.4Z"},{a:"kirovckaya_obl",g:0,d:"M319.9 437L321.7 437.9L322.1 440.9L319.6 443.3L319.6 447.3L315.8 448.2L315.8 450.8L313.2 453.4L313.2 456.4L315.3 458.5L316.2 464.6L314.9 467.4L316.3 468.7L318.6 466L320 462L323.5 461.1L327.1 462.8L329.4 465.1L332.5 462.1L335.1 466L338.1 465.6L339.9 463.8L343.1 463.8L353.4 471.9L352.8 475.4L349.5 478.1L346.4 479.4L342.9 482.9L342.9 486.2L344.9 488.2L343.8 491.4L343.8 494.7L339.5 497.5L336 497.5L335.8 493.5L331.8 493.6L327.1 489.1L323.5 491.7L320.2 499L317.6 501.6L314.3 501.6L312.3 499.6L308.7 503.4L308.7 509.1L303 514.9L301.2 519.4L297.9 515.6L295.8 504.6L295.8 498.3L292.5 496.4L291.1 491.7L286.8 490.9L283.5 488.9L282.1 491.4L279.9 489.1L276.2 491.2L273.1 489.1L270.8 485.6L276 479.2L279.3 478.5L283.6 481L289.1 475.5L279.8 467.2L282.9 464.1L287.7 462.5L289.7 464.5L292 462L297.6 462L298.3 452.6L301.9 448.6L301.9 444.9L304.7 443.5L300.3 439L302.4 437.1L306.2 438.7L315.4 429.8L316.9 430.3L320.6 434.8Z"},{a:"kostromskaya_obl",g:0,d:"M238.3 449.1L241.1 446.3L242.6 446.6L243.9 450.3L248.2 453.1L250.8 453.1L250.8 457.6L254.6 459.5L254.6 463.2L259.3 464.2L265.4 462.7L267.7 460.4L271.2 460.4L272.6 463.7L274.7 465.9L278.5 465.9L279.8 467.2L282.9 464.1L287.7 462.5L289.7 464.5L292 462L297.6 462L298.3 452.6L300.6 449.9L296 445.8L293.6 449.6L289.2 448.6L287.4 450.4L284.7 446.5L277.4 442.6L276 438.8L272.1 434.9L267 433.9L264.4 428.4L260.4 430.3L256 428.4L251.2 429.6L246.8 431.5L246.8 435L241.6 435.2L240.4 437.9L237.8 437.9L234 441.9L231.5 441.9L230.5 444.7L233.1 447.3L236.6 447.3Z"},{a:"krasnodarskiy_kray",g:0,d:"M111.6 593.9L110.1 591.9L107.9 590.9L104.1 585.9L106.8 583.7L106.2 580.6L108.4 580L101.5 572.7L99.2 574L97.1 572L98 567.4L95.2 566.2L93.4 568L88.9 564.3L85.7 566.5L87.3 569.4L86.7 574.4L83.7 573.4L76.8 573.6L73.4 575L72 578L69.1 577L65.9 573L63.5 573.4L61.3 575.6L62.3 579.5L61.1 583.1L62.7 586.3L65.1 588.5L64.7 594.4L68.3 600.8L69.1 607.5L68.5 616.7L70.1 621.4L72.6 621L76.2 625.8L78.4 626.2L80.8 623.8L83.6 623.4L85.6 621.4L87.5 621.4L90.4 626.3L94.2 626.3L98.3 620.4L97.5 617.6L102.9 614.5L100.9 612.5L102.6 609.9L99.9 606.2L101.5 603.9L101.5 601.5L103 599.8L104.6 600.3L105.6 601.9L108.4 601.6L110.1 599.8L109.8 595.8ZM91 604.8L91 609.2L90 611.4L89.2 608.7L87.3 609.6L79.8 617.7L79.8 619.2L76.9 620.5L72.7 614.7L74.4 613L80.3 613.7L80.8 612.1L80.1 606.9L81.9 606.9L83.1 604.6L85.3 604.8L86.6 603.5L85.4 600.7L83.2 599.4L82.6 600.1L80.6 600.1L76.5 595.8L75.5 592.1L76.7 591.6L80.2 595.7L86.2 596.8L86.8 598.9L91.1 602Z"},{a:"kurganskaya_obl",g:0,d:"M429.2 610.8L419.7 609.1L413.7 606.1L410.9 605.7L406 607.9L403 605.5L399.8 604.5L388.5 603.3L389.5 600.4L392.4 597.5L390.8 593.6L386.9 593.6L386.4 591.8L383.9 591.7L381.6 589.4L382.3 586.6L384.9 586.6L386.8 584.7L385.6 581L387.6 579L391 579L392.9 576.1L392.2 566.6L397.4 563.1L406 565.8L408.1 565L410.8 569.6L415.5 566L419.8 566L421.4 568.1L419.1 572.2L422.5 577.1L424.9 577.9L424.9 582.4L427.9 583L430.2 585.2L433.7 585.2L434.9 587.8L437.6 588.2L436.9 591.9L444.8 596.8L450.6 610.8L442.9 609.7Z"},{a:"kurskaya_obl",g:0,d:"M148.6 497.7L151.2 498.1L154 499.9L151.5 502.3L148.6 501.3L146.6 503.2L146.6 506.1L144.6 507.1L143.7 504.1L140.6 501L136.2 498.2L133.4 498.8L127.9 497.7L127.9 495.5L125.1 492.5L123.7 493.9L120.3 493.9L111.7 496.5L108.8 493.6L106.4 484L108.2 478.7L110.6 476.9L111.7 474.5L117 472.5L119.4 472.5L121.2 470.9L123.4 471L124.7 468.9L127.6 468L129.3 469.3L131.8 469.3L132.9 471L136.4 473L136.4 476.3L138.7 476.9L139.3 478.8L141.4 479.8L142 484.1L144.2 487.8L144.9 492.4L147 492.8L148.6 494.4Z"},{a:"lenengradskaya_obl",g:0,d:"M193.1 328.2L190.5 325.3L208.7 325.3L208.7 331.1L218.3 360.2L223 362.3L225.8 367.6L228 375.9L225.1 381.9L222.5 385.2L220 385.5L218.8 387.7L215 387.1L212.9 389.2L211.3 383.3L207.5 380.9L208.7 378.4L208.7 376.1L206.2 375L205.9 372.6L203 372.4L201.3 374.1L199.2 371.4L199.8 366.2L198.1 365.8L196 363.8L192.1 365.9L189.1 364.7L181.3 364.4L179.9 361.6L176.8 363.8L174.2 363.6L173.4 359.7L174.5 356.1L173 350.4L170.5 347.8L171.7 345.1L169.3 342.3L173.3 339.9L178.6 341.1L179.4 338.2L181.2 336.4L184.6 338L187.4 340.9L191.7 342.3L193.3 345.9L191.7 351.3L193.1 351L194.9 352.2L198.3 350.9L199.2 346.7L198.7 346L197.3 347.5L196.9 341.7L193.3 338.5L193.3 331.8L197.5 330Z"},{a:"lipetskaya_obl",g:0,d:"M172.6 513.3L174.8 513.3L175.5 510.1L173.3 507.9L173.8 505.1L172.6 503.5L173.3 501.4L176 500.5L183.3 494.4L182.5 489.1L179.8 486.4L177.4 488.1L176.1 486L177.1 484L176.1 482.4L173.2 482.6L172.2 484.4L169.2 484.4L168.1 486.7L165.9 486.7L162.5 482.4L159.3 483.5L158.2 486.3L154.3 488.6L155.3 490.7L153.6 492.5L151 492.5L148.6 494.4L148.6 497.7L157.4 500.5L158.9 503.5L162.5 504.8L161.8 508.3L164.2 510.7L167.2 511L170.3 515.2Z"},{a:"moskva",g:0,d:"M190.4 441.7L189.2 442.8L189.6 443.9L188.4 445.7L186.5 445.4L183.5 447.4L179 445.5L180.8 449.3L179.3 452L183.9 450.4L185.7 451.6L188.1 451.4L189.5 449.9L191.1 451.5L193.8 451.5L193.4 449.4L196.2 446.3L192.9 444.1L192.2 441.2Z"},{a:"moskovskaya_obl",g:0,d:"M204.5 457.7L203.5 453.2L201.7 452.4L200.7 449.8L203 448.1L202.8 445.5L204.4 443.9L205.2 441.3L207.4 440.3L206.8 437.9L208.2 436.2L203 433.9L199.6 433.9L197.6 431.8L194.5 431.8L190.3 429.2L187.3 429.2L187 427.1L185.9 427L185.9 424.3L182.9 425.5L181.3 427.8L179 427.8L176.7 432.7L173.1 434.2L169 439L171.8 439.8L175.1 444.6L178.3 444.6L180.8 449.1L178.3 453.3L178.3 456.3L180.1 459.2L182.5 459.7L181.8 472.6L184.9 472.2L185.3 470L187.7 469.5L188.5 470.3L192.1 470.2L193.1 469.1L198 470.3L201 469L205.6 469.2L205.6 466.3L206.9 465.7L207.8 459.9ZM194.7 447.6L193.4 449.4L193.9 451.5L191.2 451.5L189.6 449.9L188.2 451.3L186.2 451.4L187 445.5L188.4 445.7L189.7 443.9L189.2 442.8L190.5 441.7L192.2 441.2L192.9 444.1L196.2 446.2Z"},{a:"murmanskaya_obl",g:0,d:"M345.5 278.2L343.9 272.7L340.6 269.4L340.6 264.7L337.8 263.3L337.8 259.2L331.8 254.8L330.8 247.3L332.9 245.2L337.4 248.8L336.4 242.1L328.3 242.3L329.1 238.1L325.7 240.5L322.9 237.7L319.5 237.7L313.8 235.5L299.1 242.9L299.1 253.6L296 259.2L285.8 259.2L279.8 265.2L279.3 268.9L288.8 277.5L287.3 284L289.5 286.1L292.8 285.3L294.9 286.5L297.3 286.4L296.5 282L298.4 280.1L299.7 276.6L302.5 279.4L300.2 281.7L299.3 286.2L302.1 287.3L303.5 294.7L309.2 307.2L313 311L313 316.3L316.7 320L327.9 325.2L334 324.1L339.5 324.1L344.8 318.8L348.3 312.7L349.3 301.2L345.8 297.8L345.7 291.7L344.5 288.9Z"},{a:"neneckiy_ao",g:0,d:"M497.2 363.6L492.5 369.2L494.9 372.5L496.3 373L496.3 379.7L489.9 378.5L485.9 381.8L482.5 382L480.9 385.8L475.6 384.9L472 389.5L461.4 393.2L457 391L454.6 391.5L451.9 389.2L446.7 387.1L441.3 383.7L430.9 379.6L427.7 376.4L423.9 376L417.6 372L414.5 368.8L409.8 366.7L405 362.6L400.6 363.1L397.4 365.3L376.8 365.4L371.3 362L370.9 363.2L367.5 364.4L365.6 363.7L361.5 359.1L360.7 355.7L355.8 350.4L354.7 346.2L351.6 341L356.4 340L360.4 334.3L360.4 329.3L361.9 325.9L367.1 323.3L367.1 320.2L372 317.2L371.2 307.4L374.6 307.4L375.7 309.9L380.2 314.4L383.5 319.5L383.5 326.5L382.3 330.1L380.6 331.8L377.6 328.9L373.4 327.9L367.1 330.1L367.1 335.2L368.7 340L368.7 343.9L377.6 347.1L382.5 344.7L382.5 341.2L387.7 340L392.6 342.4L391.9 339.2L399.6 340.6L403.7 339.8L415.6 340.8L417.8 344.7L419.8 344.7L419.8 341.2L426.1 339.2L429.5 339.2L430.9 344.3L427.1 344.3L426 347.9L423 348.9L427.5 353.1L430.7 353.1L436.7 350.5L442.3 351.6L448.4 357.7L450.5 355.6L454.7 355.6L459.9 353.9L462 356L461.4 358.8L458.3 361L458.3 364.4L462 367.5L462.3 363.9L464 362.2L468 363.2L468 360L471.7 359.4L472.5 354.7L471.9 348.9L478.6 346.3L482.2 349.9L483.8 348.3Z"},{a:"novgorodskaya_obl",g:0,d:"M181.3 364.4L179.9 361.6L176.8 363.8L170.9 363.9L169.4 365.3L169.4 367.9L168 369.4L168.6 371L170.7 372.5L169.8 375.4L163.5 379.4L163.5 382.2L160.1 384.7L163 389L164.8 390.8L168.2 390.8L170 392.5L173 392.3L175.3 393.7L179.5 393.7L181.8 396L184.5 396.3L186.2 394.6L189.5 394.6L191.6 392.5L194.3 392.5L198 395.2L198.8 398.1L201.6 398.1L203.5 400.4L206.1 400.4L206.6 398.7L208.2 400.4L214.3 402.9L215.7 401.5L216.2 398.6L213.6 394.5L210.8 393.5L212.9 389.2L211.3 383.3L207.5 380.9L208.7 378.4L208.7 376.1L206.2 375L205.9 372.6L203 372.4L201.3 374.1L199.2 371.4L199.8 366.2L198.1 365.8L196 363.8L192.1 365.9L189.1 364.7Z"},{a:"novosibirskaya_obl",g:0,d:"M520.2 600.8L523.4 597.6L523.4 588.1L527.7 589.1L530.1 591.5L540.4 592.2L550.2 596.9L556.2 602.9L560.1 608.3L568.8 608.3L572.2 613.1L581 611.9L583.8 609.1L586.3 610.3L587.1 619L588.6 620.6L586.8 622.5L588.9 624.6L594 619.2L599.1 619.5L599.7 626L601 628.9L602.1 634.8L601.3 643.3L603.8 647L597.3 650.7L593.4 650.7L590.8 652.8L588.1 651.3L585.4 654L583 651.6L579.2 655.4L577.5 660L574.9 661.2L572.2 657.3L570 657.3L568.2 654.6L568.2 651.8L562.8 646.3L558.7 646.6L552.9 648.5L547.1 652.8L540.5 652.8L533.7 655.5L531.5 653.3L530.1 655.2L527 656.7L502.3 674.6L496.4 658.5L490.4 654.9L492.2 647.2L507.1 639.5L508.8 634.8L511 632.6L511 630.3L509 628.3L508.1 617.2L510.4 611.7L514.1 607.4L516.6 606.4L519.4 607.4L520.9 605.9Z"},{a:"omskaya_obl",g:0,d:"M465.1 604.4L467.1 602.4L467.1 599.7L468.8 599.4L470.8 597.3L471.6 591.7L476.6 586.7L480.4 586.1L481.8 584.6L481.8 582L478.9 580.3L476 576.2L473.4 574.8L473.4 572.6L476.5 571.1L475.1 567.1L475.4 564L479.6 558.6L482.6 556.5L485.7 559.6L483.8 561.6L483.8 564L489.9 565.9L494.6 568.6L498.6 568.6L500 566.6L506.3 569.3L511.1 569.3L515 567.5L520 561.7L520.6 563.7L518.4 568.9L518.4 572.9L520.7 575.2L520 580.2L523.4 588.1L523.4 597.6L520.2 600.8L520.9 605.9L519.4 607.4L516.6 606.4L514.1 607.4L510.4 611.7L508.1 617.2L509 628.3L511 630.3L511 632.6L508.8 634.8L507.1 639.5L503.8 642.8L498.3 644.4L493.5 647L489.8 656.1L473.8 658.5L471.4 652.5L472.6 647.2L455.1 635.5L455.4 632.3L458.3 628.1L459.5 623.3L460.1 614.4L464 609.1Z"},{a:"orinburgskaya_obl",g:0,d:"M298.7 624.1L294.6 624.7L291.2 623.7L288.8 619.2L285.5 616.2L283.1 620.2L280.5 620.2L280.6 611.4L275.8 602.5L270.8 595.4L266.3 593.6L262.1 590.2L259.3 590.2L256.2 587.6L253.2 581.7L258 580.2L265.1 580.2L267.1 576.1L270.9 573.4L273.1 574L274.3 571.3L279.8 570.3L282.5 564L287 561.5L290.4 558.1L291.7 552.5L294.9 552.5L298.3 555.8L295.9 558.2L299.3 562.3L299.1 567.4L300.6 568.9L299.5 574.4L304.3 578.4L306 582.8L306 587.1L307.3 589.9L305.4 598.3L307.7 599.6L309.8 597.6L313.1 597.6L314.3 599.7L313.1 602.7L309.9 604.1L310.6 605.6L312.7 606.1L312.1 610L310.9 611.3L311.5 614.3L313.4 614.3L313.8 616L316.2 618.4L320.3 615.5L322.4 616.5L323.2 618.6L325.3 620.1L327.8 620.8L330.3 618.9L332 614.9L339.1 614.9L341.4 614L346.6 615.4L348 617.9L347 620.5L343.3 622.3L343.6 624.8L345.7 624.8L346.3 627.9L351.9 633.5L356.7 641.2L350.5 648L341.6 648.2L339.3 646L337.8 642.7L335.7 642.7L333.6 644.9L330.1 644.9L322.6 635.9L322.6 630.8L320.1 628.3L315.6 628.3L311.8 629.7L310.4 626.7L303.3 622Z"},{a:"orlovskaya_obl",g:0,d:"M156.4 469.2L155 462.4L144.6 459.7L141.6 464.5L140 462.9L135.9 463.6L136 467.2L134 467.2L131.8 469.3L132.9 471L136.4 473L136.4 476.3L138.7 476.9L139.3 478.8L141.4 479.8L142 484.1L144.2 487.8L144.9 492.4L147 492.8L148.6 494.4L151 492.5L153.6 492.5L155.3 490.7L154.3 488.6L158.2 486.3L159.3 483.5L162.5 482.4L161.1 478.1L162.5 476.7L158.9 474.3Z"},{a:"penzenskaya_obl",g:0,d:"M222.9 543.6L211.5 537.6L210.5 534.1L206.3 534.3L203.3 531.5L201.1 530.7L199.3 528.9L199 526.6L196 524.9L197.1 522.9L200.5 522.9L200.9 516.7L199.3 513.8L200 508.5L199.3 505.4L203.4 501L205.3 501.9L205.6 504.4L207.8 503.6L209.6 505.4L213.1 506.9L215.5 506.9L218.7 510L218.7 513.9L222.7 517.5L223.8 516.4L227.8 516.4L232.8 521.4L235.6 521.7L237.5 524.6L237.5 529.6L235.6 531.5L235.6 534.2L237.2 535.8L230.6 545.6L228.3 542.8Z"},{a:"permskiy_kray",g:0,d:"M364.9 535.7L365.8 532L367.8 528.5L370.5 528.5L372.9 532.1L376.5 528.5L375 526.9L374.8 525L378.4 522.6L381.8 523.3L386.7 518.9L384.6 516.6L387.9 508.7L385.4 504.7L385.4 499.7L388.6 496.8L392.1 496.8L397.7 489.7L401.7 486.1L404 480.6L404 476.6L408 474.5L408 471.4L401.1 470.3L396.1 468.4L387 462.9L384.9 462.9L383.7 465.4L381.7 466.1L378.3 464L376.3 466L372.7 464.7L369.6 466.3L366.8 463.5L362.5 461.5L360 462.4L357.9 459.9L358.3 457.4L357.3 455.7L354.8 454.9L352.8 456.8L351.4 455.4L350 456.8L346 454.6L344.1 458.2L346.1 460.2L346.1 462.6L343.1 463.8L353.4 471.9L352.8 475.4L349.5 478.1L346.4 479.4L342.9 482.9L342.9 486.2L344.9 488.2L343.8 491.4L343.8 494.7L339.5 497.5L338.4 506.9L336 511.2L335.3 516.1L333 521.1L326.6 524.5L326.6 526.7L329.1 530.6L331.6 531.6L331.6 533.9L335.7 537.2L339.7 537.2L341.5 540.8L344.7 541.4L346.3 546.8L348.8 547.7L351 546.7L355.2 542.2L355.2 538.8L356.5 536.1L357.7 537.3L361.6 537.3Z"},{a:"primorskiy_kray",g:0,d:"M1152.4 687.9L1151.6 694.8L1152.4 698.2L1151.3 702L1149.6 703.7L1149.6 708.9L1145.9 708.7L1144.3 707.1L1148 697.8L1148 693.8L1146 689.1L1139.5 682.7L1137.7 678.1L1134 674.3L1130.4 673.2L1130.3 669.3L1135 664.6L1135 660.7L1137.7 657.9L1140.9 656.3L1144.2 657.4L1147.1 654.5L1148.8 650.9L1145.7 646L1147.2 641.8L1145.3 637.4L1144.9 632.9L1142.1 629.1L1142.9 625.9L1140.7 622.2L1144.6 621.6L1144.6 620L1142.4 617.8L1142.9 614L1146.4 609.3L1150 610.9L1152.7 610.8L1153.6 609.4L1157.7 610L1158 608.7L1162.1 608.2L1165.2 604.2L1165.2 598.6L1162.8 597.9L1163.5 594.6L1168.3 592.9L1169.9 586.2L1168.3 582.4L1166.8 581.9L1165.5 584.4L1162.2 584.7L1161.3 581.9L1157.7 581.5L1157 578.8L1161 575.5L1162.4 570.1L1164.8 569.7L1169.7 574.1L1172.5 573.9L1173.7 576.3L1172.7 578.4L1176.1 580.8L1179.3 578.1L1179.2 585.4L1182.9 597.5L1185.3 611L1185.3 618.6L1184.1 622.6L1184.1 639.8L1182.9 647L1184.1 654.3L1183.7 668.4L1174.2 686.1L1171.6 686.1L1162.5 690.4L1159.6 689.2L1159.6 686.6L1158.1 685.1L1156.7 688.4L1156.7 692.1Z"},{a:"pskovskaya_obl",g:0,d:"M174.5 356.1L173 350.4L170.5 347.8L171.7 345.1L169.3 342.3L164.8 342.1L161.4 346.7L157.2 348.3L157 351.3L154.9 353.8L149.9 354L147.9 356.4L147.9 360.6L143.2 363.6L140 364.4L141 367.9L138.8 371.9L135 375.7L134.5 378.4L136.2 382.4L139 385.2L136.8 391.3L140.6 392.3L144 395.5L144 402.3L147.3 402L150 405.2L151.2 401.9L154 401.9L156.2 397.4L156.7 393.2L158.4 391.4L158.7 389L161.8 386.4L160.1 384.7L163.5 382.2L163.5 379.4L169.8 375.4L170.7 372.5L168.6 371L168 369.4L169.4 367.9L169.4 365.3L170.9 363.9L174.2 363.6L173.4 359.7Z"},{a:"adygeya",g:0,d:"M79.8 617.8L87.3 609.6L89.2 608.8L90 611.4L91 609.2L91 602L86.7 598.9L86.1 596.8L80.1 595.7L76.7 591.6L75.5 592.1L76.5 595.8L80.6 600.1L82.6 600.1L83.2 599.4L85.4 600.7L86.5 603.4L85.2 604.7L83.1 604.6L81.9 606.9L80 606.9L80.8 612.1L80.3 613.7L74.4 613L72.7 614.7L76.8 620.5L79.8 619.3Z"},{a:"res_altay",g:0,d:"M609.8 687.8L613.5 690.2L615.4 687.7L617.5 687.7L619.1 685.3L616.9 683.2L618.7 680.1L621.8 678.6L625.7 682L629.5 682L633 683.8L634.9 683.8L635.1 687.4L629.7 692.7L630.6 696.6L628.7 698.5L632.7 702.6L635.9 702.6L637.9 698.7L639.9 698.7L641.9 707.6L650.1 715.6L649.2 718.5L645.9 719.2L644.4 720.7L647.4 723.7L647.4 726.9L648.9 729.7L644.2 730.8L640.9 734.1L635 733.9L630 736.7L627.5 739.2L621.7 738.3L617.8 731.3L616.7 727.2L613.6 730.3L608.4 732.3L598.3 729.3L598.3 724.6L594.2 722L592.6 718.4L589.2 716.2L588.4 711.5L592.3 711.2L592.3 707.7L587.9 703.3L589.9 701.3L599.2 698.1L602.7 698.1L607.4 693.2L607.4 690.2Z"},{a:"buryatiya",g:0,d:"M746.8 668.6L755.2 660.2L758 661.9L757.4 664.6L763.3 668.4L768.2 669.9L775.8 676.3L782.2 675L787.5 680.1L790.7 680.1L790.7 682.9L792.9 686.5L798.5 686.5L799.6 690L804 687.5L807.3 687.5L807.3 681.7L817.3 670.7L819.9 663.8L834.9 647.2L836.1 633L839 623.6L834.7 622.3L830.5 602.8L834.1 597.9L830.6 595.5L827.4 594.5L826.2 589.1L832.4 584.5L835.5 584.5L835.5 580.5L838.5 579.1L842.8 580.6L847.3 579L847.3 575.1L850.4 572.9L852 574.7L857.1 574.7L860.1 572.6L861.9 574.5L868.1 575.7L870.6 573.2L873.3 574.7L877.2 570.7L880.3 570.7L880.3 562.9L883.8 561.1L886.1 556.5L889.8 557.4L891.6 559.2L887.3 563.2L887.3 568.6L891 570.5L892.5 575.3L894.8 578.1L896.3 583.2L899.7 586.9L902.9 585.7L907.2 587.9L910.3 590.9L911.5 594L909.7 600.1L905.2 601.5L901.5 605.2L896.6 614.4L893.4 617.7L890.8 622.6L892.3 627.5L895.4 628.4L895.4 630.8L897.8 633.2L896.5 638.1L888.9 645.5L878.5 651.5L877.6 657.1L874.9 659.8L871.9 661L870 667.7L863 667.1L857.8 672.3L855.2 673.7L850.7 672.8L848.5 675L848.5 678.7L850.1 680.6L847.6 681.7L847.6 688.7L851.1 688.2L853.4 690.6L847 697L847.8 700.7L833.4 699.7L830.6 698L815.8 699.3L811.2 703.9L801.1 706.5L793.9 705.9L789.1 703.8L786 700.7L783.1 694.7L779.5 691L774.3 689L769.4 689L763.7 690.5L759.8 686.7L752.1 686.7L747.6 683.3L745.3 685.6L745 681.8L743.1 679.9L742.4 676.5L744.5 674.4L744.5 670.9Z"},{a:"astana",g:2,d:"M293.8 691.9L292.1 696.5L289.6 693.1L292.6 692.3L294.1 690.6ZM361.8 685.1L362.8 689.7L343.9 691.9L340 689.2L339.6 686L337.3 683.1L336.4 679.6L330.3 677.6L320.6 682.8L318.1 681.6L315.7 683.3L312.8 682.6L305.6 684L296.7 687.7L294.8 690.6L289.5 690.1L288.1 691.6L265.3 687.1L267.7 676.6L267.6 671.9L267.2 670.5L260 662.8L258.5 660.1L257.2 654.2L261.3 646.8L261.7 643.2L261.1 641.7L264 632.9L261.9 630.9L259.6 632.3L255.8 629.7L256.9 627.5L257.1 623.9L255.6 624.1L254.1 621.7L254.6 620.3L256.1 618.2L260.2 617.6L263.6 618.5L267.7 615.9L268.7 614.7L268 612.6L268.8 609.6L273.4 607.7L274.7 603.7L273.5 602.4L274.5 601.6L276 602L279.2 605.7L279 607L280.7 609.9L282.5 610.8L283.8 613.4L289.6 612.9L291.6 610.8L293.1 611.9L296.1 610.1L297.8 612.5L298.7 611.2L303.7 613L305.4 617.7L307 617.4L308.8 618.3L310.6 615.7L314.6 618.5L316.7 617.9L317 619.3L319.1 621L317.9 622.6L318.5 624.5L320.7 627.3L326.1 630.4L327.2 631.7L325.7 631.8L326.1 632.9L329.9 633.2L333.9 630.2L335.1 630.9L334.9 632.5L335.9 633.9L340.4 636.4L348.3 637.8L352.7 632.8L356.9 633.2L357.3 637.1L358.9 637.1L360 638.8L358.9 639.8L359.8 641.7L358.2 643.5L359.5 644.4L359.1 648.1L360.6 655.3L360.1 657.1L356.6 656.2L352.9 659.9L351.1 660.3L351.5 663.9L349 663.4L350 664.2L351.5 669.3L355.5 671.3L354.5 673.5L360.2 679.5ZM417.3 607L416.4 612.6L415 612.5L416.6 616.1L413.7 615.9L413.7 616.8L412 617.5L412.9 620.6L410.7 622.5L410.6 623.9L411.8 624.7L410.7 628.1L411.5 630.5L408 629.9L407 630.7L406.8 633.2L405.1 634.6L401.1 642.1L397.6 645.3L395.4 646.1L392.6 645.4L392.1 646.2L393.4 649L391.9 651.7L390.2 652.5L389.9 653.9L390.5 657.3L389.6 659.8L393.6 659.9L396.4 664.9L399.5 667.5L402.6 668.4L403.3 669.6L402.1 671.2L403 673.2L411.6 674.2L412.9 676.3L410.4 677.5L406.4 677L405.5 679.1L390.5 683.6L389.4 684.6L378.4 685.6L368.3 681.5L366.2 683.4L364.9 682.9L364.5 685.1L360.6 684.9L359.9 686.2L356.7 687.1L355.4 681.6L350.4 675.9L351.4 673.7L347.8 671.9L346.5 666.8L345.7 666.1L348 666.5L347.5 662.2L349.4 662.5L349.4 661.3L354.9 657.4L355.9 654.2L356.1 647L354.9 646.1L356.4 644.3L355.6 642.4L356.7 641.4L355.8 639.8L354.3 639.9L354.1 636L351.6 635.5L350.9 632.5L346.7 629.7L346.6 627.6L341.1 624.1L343.1 623.1L340.3 620.2L339.3 620.3L339.3 618.4L341.6 619L345.6 618.1L347.2 618.9L352.1 617.9L351.9 615.3L351 614.3L351.5 612.7L350.5 611.5L355.9 609.7L355.4 608.6L360.4 610L361.5 611.7L363.8 612.2L365 613.5L366.7 613.2L367.1 611.1L364.5 609.3L363.8 607.7L362.3 607.6L359.3 604.7L361.3 602.1L362.7 603.9L364.5 603.5L364.5 602.1L362 601.8L358.6 598.7L359.9 599.2L362.8 597.7L361.2 595.5L362 594.7L363.7 596.2L364.2 594.5L365.9 594.4L367.6 597.2L370 597.3L370.6 598.7L371.7 599.3L372.3 598L376.4 599.7L375.7 600.9L376.6 602.5L377.8 600.3L378.9 600L383.5 601.8L384.5 600.7L386.9 601.9L390.9 602.1L392.4 603.8L393.7 603.8L394.3 602.4L400.4 604L401.5 605.4L403.9 605.2L406 607.8L407.5 604.8L410.3 605.3L410.7 604.2L413.5 605.9L416 605.3L415.9 606.8ZM294.7 696.8L295.4 688.8L298.9 693.2L300.6 693.7L298.4 696.4L297.1 700.6ZM339.3 685.1L340.5 689.4L343.2 691.4L340.5 692.8L343.2 693.6L345.4 696.5L354.8 704.4L369.1 718.9L371.6 719.9L370.9 722.5L371.3 725.1L367.6 729.9L369.3 733.3L365.4 742.6L368.9 749L368.6 749.7L366.9 749.8L365.8 752L365.2 751.1L361.7 754.4L361.3 755.6L362.4 754.8L362.8 757.3L348.8 759.3L346.5 758.7L342.6 760.1L341.2 759.2L345.1 752.4L341.8 752.5L341.6 748.3L341.5 749.4L339.4 749L336.5 750.2L331.1 760.9L326.4 760.3L321 758.6L317.1 742.8L315.7 731.7L311.1 730.3L308.3 722L299.6 728.7L294.8 727L296 719.8L291.9 714.4L301 706.6L302.1 704.2L298.4 697.2L300.6 693.7L298.9 693.2L295.4 688.8L296.7 687.6L310.2 682.4L315.4 682.3L317.6 680.4L319.6 681.5L328.1 675.6L333.1 677.2L336.2 679.6ZM295.4 688.8L294.7 696.8L297.1 700.6L298.4 696.4ZM295.4 688.8L298.9 693.2L300.6 693.7ZM295.4 688.8L296.7 687.6L310.2 682.4L315.4 682.3L317.6 680.4L319.6 681.5L328.1 675.6L333.1 677.2L336.2 679.6L339.3 685.1L340.5 689.4L343.2 691.4L340.5 692.8L343.2 693.6L345.4 696.5L354.8 704.4L369.1 718.9L371.6 719.9L370.9 722.5L371.3 725.1L367.6 729.9L369.3 733.3L365.4 742.6L368.9 749L368.6 749.7L366.9 749.8L365.8 752L365.2 751.1L361.7 754.4L361.3 755.6L362.4 754.8L362.8 757.3L348.8 759.3L346.5 758.7L342.6 760.1L341.2 759.2L345.1 752.4L341.8 752.5L341.6 748.3L341.5 749.4L339.4 749L336.5 750.2L331.1 760.9L321 758.6L317.1 742.8L315.7 731.7L311.1 730.3L308.3 722L299.6 728.7L294.8 727L296 719.8L291.9 714.4L301 706.6L302.1 704.2L298.4 697.2ZM300.6 693.7L298.4 696.4ZM300.6 693.7L304.6 692.8L310.1 695.7L314.6 693.8L318 693.8L318.9 690.6L317.1 687.5ZM266.7 670L262.4 665.7L262.6 663.4L261.9 663.5L261 662L258.6 662.6L255.5 661.1L247 659.7L243.7 661.6L243.9 662.5L241.5 663L237.1 662.4L235.8 661.4L238.9 659L241.1 655.7L241.9 652.3L241.2 652.1L243.7 650.8L244 647.1L243.2 645.7L239.6 643.4L238.3 644.6L236.9 644.1L236.9 645.3L235.9 644.8L235.9 642.8L234.9 643.3L233.6 641.9L233.8 640L232.7 640.6L232.6 639.5L230.5 637.4L227 637.3L225.4 638.7L225.9 637.8L224.5 637.8L223.5 639.1L223.9 638.5L222.8 637.7L220.2 639.3L219.8 638.7L215.8 640.3L215 639.6L214.7 640.2L214.4 639L213.6 640L213.2 638.6L212.9 639.7L211.9 637.9L211.4 640.6L210.6 639.1L210.7 640.4L209.8 639.7L209.7 641.1L205.6 635.4L205.5 633.9L206.9 632.9L208.1 634.6L210.6 634.4L208.1 628.7L206.2 627.8L204 617.7L203.6 607.9L204.1 607.6L217.5 616.4L221 620L221.7 619L225.5 620.2L236.5 617.8L239.1 616.5L241 616.8L244.4 619.1L243.6 620.6L244.6 621.7L246.4 622.1L248.8 624.4L252.8 620.6L253.4 618.9L255.4 617.7L259.7 619.4L262.8 617.6L263.9 620.2L264.9 619.5L263.1 625.6L265.8 627.7L267.8 626.1L269.1 627.9L265.8 637.1L265.3 642.3L261.1 650.4L261.1 654.2L262.2 658.9L267.3 664.3ZM204 611.2L204 617.7L206.2 627.8L208.1 628.7L210.6 634.4L208.1 634.6L206.9 632.9L205.5 633.9L205.6 635.4L209.7 641.1L209.8 639.7L210.7 640.4L210.6 639.1L211.4 640.6L211.9 637.9L212.9 639.7L213.2 638.6L213.6 640L214.4 639L214.7 640.2L215 639.6L215.8 640.3L219.8 638.7L220.2 639.3L222.8 637.7L223.9 638.5L223.5 639.1L224.5 637.8L225.9 637.8L225.4 638.7L227 637.3L230.5 637.4L232.6 639.5L232.7 640.6L233.8 640L233.6 641.9L234.9 643.3L235.9 642.8L235.9 644.8L236.9 645.3L236.9 644.1L238.3 644.6L239.6 643.4L243.2 645.7L244 647.1L243.7 650.8L241.2 652.1L241.9 652.3L241.1 655.7L238.9 659L235.8 661.4L237.1 662.4L241.5 663L243.9 662.5L243.7 661.6L247 659.7L255.5 661.1L259.2 662.6L261 662L261.9 663.5L262.6 663.4L262.4 665.7L266.7 670L267.3 664.3L262.2 658.9L261.1 654.2L261.1 650.4L265.3 642.3L265.8 637.1L269.1 627.9L267.8 626.1L265.8 627.7L263.1 625.6L264.9 619.5L263.9 620.2L262.8 617.6L259.7 619.4L255.4 617.7L253.4 618.9L252.8 620.6L248.8 624.4L246.4 622.1L244.6 621.7L243.6 620.6L244.4 619.1L241 616.8L239.1 616.5L236.5 617.8L225.5 620.2L221.7 619L221 620L217.5 616.4L204.1 607.6L203.2 609.4ZM204 611.2L204 610.5ZM277 614.1L274.4 615.4L273.2 618.1L273.5 620.2L271.1 622.4L268.6 623.6L265.9 622.5L262.3 623L260 626.1L257 627.2L252 624.7L249.9 625.4L249.1 626.9L244.7 629.6L240.2 626.2L239.2 624.9L240.1 623.7L236.4 620.8L234.3 620.2L231.5 620.9L219.5 620.9L215.4 619L214.6 619.7L200 602.6L198.6 603.3L196.9 602.4L197.9 599L196.2 596.6L200.5 589.1L205.8 584.3L210.8 583.7L212.2 580.9L215.8 580.4L217.4 585.7L217.3 590.8L218.6 592.4L222.5 592.7L224.1 592L223.8 590.5L226.1 584.2L225.6 583L227.6 584.8L231.6 584L233.9 584.6L236.5 581.4L239.4 583.2L242.2 582.7L245.8 583.4L246.7 582.2L248.6 582.3L250.2 580.5L251.1 581.4L250.5 581.8L251.8 582L252.8 579.9L253.5 581.7L256.3 583.1L257.1 584.5L256.7 585.3L255.2 585L255.4 586.2L258.2 586.8L258.6 588.3L261.8 586.5L263.6 587.8L266.3 587.4L266.2 592.6L268.5 593.1L269.5 594.6L271.8 594.9L273.8 596.5L274.9 598.7L274.2 601.2L276.3 602.9L277.2 608.1L278.7 609.7L276.1 612.1ZM473.1 667.1L469.8 676.7L468 677.2L466.1 679.8L467.9 680.3L469.5 682.7L465 682.8L462.9 684.3L461.3 683.4L458.7 683.4L458.7 685.3L460 685L461 686.1L454.6 687.4L453.3 686.4L451.4 687.8L448.9 687.7L447.7 689.5L446.8 688.6L445.8 688.8L445 690.1L441.2 688.7L442.8 686.5L440.5 684.8L441.8 683.5L441.4 683L438.5 684.3L433.2 685L431.5 687.4L431.1 686.4L429.7 686.3L428.2 688.2L424.8 688.1L424.9 686.9L426.1 686.1L425.8 684.8L421.8 683.8L420.5 680.6L418.1 681.7L417.5 681.2L416.6 682.1L412.9 679.7L414 678.6L412.7 676.9L415.9 671.9L407.5 672.8L400.6 671.9L399.8 670L400.6 669.5L394.9 664.1L393.2 660.2L391.1 661L389 659.3L389.9 656.8L389.5 653.5L389.8 652.1L391.4 651.3L392.8 648.6L391.8 645.8L392.3 645.1L394.8 645.6L396.8 644.8L400.1 641.5L401.7 638.4L403.3 640.9L406.4 641.8L406.4 643L410.2 645.4L415.1 644.4L418.4 648.1L419.2 645.7L421 645L424.2 645.4L427.7 643.8L427.6 642.3L429.7 641.3L428.6 636.4L430.5 635.5L430.4 634.1L432.7 633.6L432.6 632.8L434.2 633.1L434.3 632L435 632.1L436.6 633.1L437.9 632.8L439.2 635.1L441.8 634.2L443.4 634.9L443.3 638.3L445.3 639.3L443.8 640.6L445.5 641.3L446.8 644.1L449 642.3L452.5 643.6L452.3 645L454 646.4L457.2 646.2L458 649.7L456 652L456.1 653.2L459.8 655.5L462.2 655.1L466 655.9L465.4 660.4L470.5 665.6ZM462.6 680.8L465 683.8L461.3 690.1L461.9 691.5L465.5 692L467 693.8L466.7 695.7L467.8 695.4L468.7 696.8L469.4 700.4L466.1 701.2L466.9 702.9L470.8 702.3L478.4 704.4L479.3 705.3L481.4 704.7L483.3 705.9L485.2 703.2L488 702L492.7 706.9L492.1 710.8L491.1 711.6L485.5 712.7L483.8 716L479.4 716.5L477.3 717.8L479.3 723.4L477.5 723.7L476.8 725.2L477.2 726.3L480.8 727.7L479.5 730.3L475.9 730.7L474.4 731.6L475 733.4L476.5 734.6L475.5 734.6L475.3 735.6L476.9 737.5L475.4 737.6L471.4 741.9L471.1 744.8L469.4 744.5L467.6 746L470.2 749.5L471.1 748.7L473.5 749.6L470.9 756L466.2 755.8L465.9 754.4L464.2 752.8L464.3 754.8L463.1 752.4L460.8 752.5L458.1 750.3L451.3 747.3L444.1 748.3L436.5 751.5L375.1 724.4L375.4 723.1L361.6 713.6L358.7 709.1L349 699.4L344.4 696L342.7 693.5L339.9 692.8L358.3 688.3L357.8 683.9L360.7 682.9L361.4 681.6L364.9 681.6L365.4 679.5L366.5 679.9L368.6 677.9L377.5 681.6L387.5 680.1L388.6 679L402.3 674.1L402.8 672.8L401.7 671.9L408.1 671.8L409.1 670.9L408.2 667.3L411.3 668.6L415.7 668.3L417.3 669.9L412.7 676.1L416.4 678.5L417.3 677.6L417.9 678.1L420.3 677L421.6 680.3L425.6 681.2L425.9 682.5L424.7 683.3L424.6 684.5L428 684.6L429.5 682.7L430.9 682.8L431.3 683.8L433 681.4L438.3 680.7L441.2 679.4L443.2 682.1L441 685.2L444.8 686.6L445.6 685.2L447.5 685.9L448.7 684.1L451.1 684.2L453.1 682.9L454.4 683.9L460.7 682.5L459.7 681.4L458.4 681.7L458.9 679.1ZM472.5 653.7L472.6 656.5L471.3 656.5L470.8 658.5L472.9 657.8L473.7 658.7L470.1 661.3L471.4 661.7L470.3 663.4L471.3 664.1L473.6 663.4L473.9 664.5L471.5 667.1L470.4 665.3L470.2 666.5L471.6 668.3L468.9 666.9L463.8 661.6L464.5 657.2L460.6 656.3L458.3 656.7L454.5 654.5L454.4 653.3L456.4 651L455.7 647.5L452.5 647.6L450.8 646.3L451 644.9L447.4 643.6L445.2 645.3L444 642.6L442.2 641.9L443.7 640.6L441.7 639.6L442.2 636.7L440.3 635.5L437.9 636L437.6 637.5L436.3 634L435 634.3L432.7 633.2L432.6 634.3L431 634L430.7 636.8L428.9 636.8L430.1 640.8L428.2 642.6L427.5 645L424.4 645.4L422.6 646.6L419.4 646.3L419.4 648.1L416.8 649.3L413.6 645.7L412.6 645.5L411.5 647.5L408.6 646.7L404.9 644.3L404.8 643.1L401.7 642.2L400.1 639.6L404 633.7L404.4 631.2L407.9 629.7L408.9 625.2L407.9 624.5L408.1 623.1L410.1 621.1L409.3 619.7L409.8 616.7L413.7 616.5L412.4 613.1L413.6 613.1L414.7 607.5L425.3 609.5L426.9 609L430.4 610.4L432.7 609.6L435.2 610.9L437.2 609.7L436.7 607.7L440.6 609L442.6 606.9L444.5 609.2L445.1 606.7L446.6 608L446.7 609.3L448.4 609L451.1 611.1L454.5 616.3L457.6 614.9L460.7 615.8L461 620.1L459.3 624.7L460.8 627.4L459.3 628L457.9 632.2L455.9 631.5L456.3 635.3L458.3 634.4L459.4 635.2L459.1 636.4L460.7 637.1L462.6 635.5L464.5 636.7L465.3 638.8L465.9 634.6L467.6 637.6L466.9 638.6L468.3 640L466.8 640.1L466 642.9L467.9 642.6L469 643.4L469 641.7L467.9 641.3L469.5 640.5L472.4 642.1L472.4 644.5L474.8 646.3L476.3 646.6L477.8 645.3L478.9 646L477.3 648.4L475 647.6L471.9 649.8L471.3 651.1L472.4 652.5L471.6 653.2ZM507.2 702.8L503.5 705.5L500.9 705.3L499.9 706.7L495.9 705.9L492.9 706.3L493.3 709.7L495.8 713.9L494.6 717.2L494.8 719.1L489.8 722.1L484.3 716.9L484.9 713L480.2 708.1L477.4 709.2L475.5 712L473.6 710.7L471.5 711.4L466.3 709L465.5 709.4L463 708.3L459.1 709L458.5 708.4L458.3 707.2L461.6 706.4L460.9 702.9L460 701.4L458.9 701.8L459.2 699.8L457.6 698.1L454 697.5L453.5 696.2L457.2 689.8L454.8 686.8L456.9 685.2L461.5 685.1L459.9 682.8L458.1 682.2L459.9 679.6L461.7 679.1L465 671.2L465.1 669.6L463.7 667.7L464 666.5L465 668.3L467.4 665.7L467.1 664.6L464.8 665.3L463.8 664.6L464.9 662.9L463.6 662.6L467.2 659.9L466.4 659L464.3 659.7L464.8 657.7L466.1 657.7L466 654.9L468.9 653.4L471.2 654L472.4 654.6L472.3 655.7L473.8 655.9L474.4 658.4L476.4 655.5L477.8 656.2L480.2 654.6L482.3 655.9L487.1 654.9L486.9 653.5L488.1 653.3L489.6 654.1L495.5 653.9L496.5 652.7L498.5 654L500 654.1L501 653.2L503.2 653.6L501.3 654.3L501.6 655.8L499 657.6L496.5 656.1L496.6 659L504.2 674.8Z"},{a:"res_kareliya",g:0,d:"M267.6 354.2L269.1 347.1L271.6 345.8L272.8 343L272.6 339.9L273.8 338.5L275.3 340.5L276.1 339.6L278.2 341L283.7 332.4L280.7 323.1L284.4 319.4L285.8 312.4L289.7 308.5L294.6 307L297.3 300.8L298.1 296.5L295.3 293.6L297.4 291.4L297.3 286.4L294.9 286.5L292.8 285.3L289.5 286.1L287.3 284L288.8 277.5L279.3 268.9L272 282.6L268.6 281L261.7 286.6L258.5 286.8L258.5 293.5L254.9 294.9L254.9 300.1L250.2 303.8L244.6 303.8L243.2 322.1L234.9 325.1L208.7 325.3L208.7 331.1L218.3 360.2L223 362.3L225.8 367.6L228 375.9L232.4 373.4L235.4 369.1L237.6 370.3L244.5 367.2L250.7 369.1L253.9 368.4L256.5 370L256.7 371.8L259.5 374.9L266.3 368.9L266.6 363.1L269.9 362.1L271.4 358.1Z"},{a:"res_komi",g:0,d:"M397.3 365.2L376.7 365.3L374.5 367.5L372 371.9L372 373.3L368.9 376.5L372.9 382.3L371.7 385L372.2 387.7L373.7 389.2L370.2 394L369 392.7L367.2 392.7L364.7 390.8L360.1 388.9L355.1 391.1L354.5 388L351.3 384.8L348.5 383.1L345.1 382.4L338.3 377.8L335.8 377.8L336.3 382.9L340.4 388L339.6 393.6L337 395.3L336.2 398.3L337.7 399.8L338.1 402.9L337.6 404.7L334.8 404L332.5 404.6L330.8 407.5L331.2 409.7L328.8 410.9L329.1 414.4L333.1 415.9L334.8 417.6L336.6 415.1L337.9 415.6L339 413L343.3 412.5L344.6 413.8L346.6 412.8L346.8 415.5L348.5 417.1L338.6 424.9L338.3 426.7L334.4 429.7L336.6 431.9L334.9 434.8L331.2 438.3L329.2 437.9L328.8 436.3L324 435.8L324.2 437.2L321.7 437.9L322.1 440.9L319.6 443.3L319.6 447.3L315.8 448.2L315.8 450.8L313.2 453.4L313.2 456.4L315.3 458.5L316.2 464.6L315 467.4L316.3 468.7L318.6 466L320 462L323.5 461.1L327.1 462.8L329.4 465.1L332.5 462.1L335.1 466L338.1 465.6L339.9 463.8L343.1 463.8L346.1 462.6L346.1 460.2L344.1 458.2L346 454.6L350 456.8L351.4 455.4L352.8 456.8L354.8 454.9L357.3 455.7L358.3 457.4L357.9 459.9L360 462.4L362.5 461.5L366.8 463.5L369.6 466.3L372.7 464.7L376.3 466L378.3 464L381.7 466.1L383.7 465.4L384.9 462.9L387 462.9L396.1 468.4L401.1 470.3L408 471.4L409 468.5L410.9 466.7L411.5 463.2L416.4 458.3L416.4 455.6L418.1 452.5L417.3 449L420 444L424 441.5L424.5 437.9L429.2 434.9L428.5 430.6L430.3 427.2L437.4 420L439.9 420.9L439.9 424L443.3 423.6L452.8 415.6L461.8 415.2L461.8 410.8L468.2 407.2L474.5 405.8L481.2 405.8L482.6 401.5L486.4 401.5L490 397.9L494.7 395.5L491.6 392.4L495.3 390.9L495.3 388.4L491.3 386.4L491.9 382.7L493.5 381.9L494.4 379.7L492.1 378.4L489.9 378.4L485.9 381.8L482.4 382L480.8 385.8L475.6 384.9L471.9 389.5L461.4 393.2L457 390.9L454.6 391.4L451.9 389.2L446.7 387.1L441.3 383.6L430.9 379.5L427.7 376.4L423.9 376L417.6 371.9L414.5 368.8L409.7 366.6L404.9 362.6L400.6 363.1Z"},{a:"res_mordoviay",g:0,d:"M230.2 518.8L227.8 516.4L223.8 516.4L222.7 517.5L218.7 513.9L218.7 510L215.5 506.9L213.1 506.9L209.6 505.4L207.8 503.6L205.6 504.4L205.3 501.9L209.3 498.6L209.3 497L211.6 497L214.6 493.9L217 493.3L219 491.4L221.1 493.6L224.8 493.6L225.7 496.4L227.6 498.3L227.6 502.1L230.1 504.6L231.1 507.8L234.3 508.7L235.8 506.3L240.6 506.2L241.6 505.2L244.9 505L244.4 507.4L245.8 508.9L247.9 508.9L249 511.3L247 514.2L248 516.3L246.3 518L245.8 520.8L240.7 521.5L238.8 519.5L235.6 521.7L232.8 521.4Z"},{a:"saha_yakutia",g:0,d:"M910.2 170.8L908.6 175.3L908.6 177.9L906.7 179.7L900.5 182.4L897.2 182.4L894.8 184.8L890.9 183.4L888.1 179.3L887.7 177.9L890.4 179.1L896.4 173.1L898.1 175.2L899 175.2L903.4 170.5L907.3 168.7ZM874.3 209.8L877.6 203.8L880.8 200.6L882.1 202L885 199.1L885.9 196.4L882.7 195.3L880.5 197.5L871.3 191.2L874.1 187.1L875.5 191.7L877.6 193.8L881 194.4L885 193.5L886.8 191.7L885.9 187.9L883 187.9L883.7 182.4L875.7 183.1L870.8 187L868.6 184.9L863.4 186.5L863.8 189.7L868.5 194.4L866.5 196L863.8 193.7L862.4 195.1L860.4 193.2L855.9 194.1L853.9 193L853 195.3L854.4 196.8L851.7 198.2L851.7 201.6L853.9 203.8L853.4 206.3L855.3 206.3L857.8 208.8L857.1 211.7L860.4 213.3L864.7 213.5L866.5 215.3L869.7 215.3L873.5 214.2L873.5 211.4L871.2 209.2L872.4 207.9ZM882.9 216.2L884.1 219.8L886.2 221.9L887.9 218.6L887.9 215.9L886.6 214.6L884.5 214.8ZM892.9 224.9L891.7 227.7L892.7 228.8L894.4 225.4L902.1 223.1L907 220.2L904.4 215.5L901 215.5L896.2 213.9L889.8 220.1L890.9 222.9ZM849.8 208.7L846.9 208.5L848.8 210.4L849.9 214.6L852.3 214.6L852.3 212.3ZM760.9 285.9L761.8 288.1L766.9 284.3L766.9 280L761.5 280.3L758.1 283.7L758.1 285.9ZM880.1 155.5L878.7 153.5L877.6 155.5L878.8 156.7ZM869.7 233.9L868.6 232.2L865.2 231.5L864.1 232.4L868.6 235.3ZM1027.8 174L1024 177.9L1024 180.6L1025.9 182.5L1022 182.5L1018.4 185.4L1013.5 187.6L1005.3 179.3L993.3 180.6L985.4 189.3L980.4 196.7L980.4 202.4L976.4 207.4L972.7 211.2L968.5 211.4L964.7 209.4L959.4 212.4L960 216.9L956.2 213L953.5 216.2L947.9 215.6L947.4 214.6L950.7 210.4L947.1 207.8L937 212.4L934.4 220.1L935.6 230.2L932.2 233.4L933.2 225.7L929.5 224.5L926.5 227.5L923.1 229.1L924.5 223.7L928.3 221.1L927.5 219.1L914.4 224.4L912.8 229.1L907.3 231.8L903.5 231.8L900.9 234.4L905.1 237L905.7 239.8L901.3 243.7L901.3 247.9L903.7 249.5L905.7 244.3L907.1 245.5L907.1 249.9L914.8 255.5L911.8 258.4L908.1 258.2L904.2 262.3L908.9 264.4L908.9 267.4L904.5 266.2L895.6 267.6L892.8 272.7L893.8 277.9L888.8 277.9L884.5 279.1L881.7 276.3L876.8 275.7L876.8 279.3L879.3 281.9L879.3 284.6L882.5 294.2L882.1 297.9L877.6 295.6L875.8 297.3L871.6 296.5L864.8 290.7L860.7 290.8L860.7 287.6L859.1 285.6L856.8 287.8L854 285L855.6 283.4L858.1 282.6L858.1 278.3L856.1 276.3L852.4 278.7L852.4 274.9L850.1 272.6L847.8 272.6L849.4 267.7L844.6 266.2L843.3 267.5L838.9 264.1L838.2 265.5L836.4 266.2L835.8 269.6L834.2 270.8L832.6 269L831 269.4L830.2 271.8L825 267.6L822.5 269.5L820.1 267.2L818.7 274.1L821.7 278.7L822.6 285.9L816.9 287L812.8 290.6L808.6 292.2L806.2 288.4L805.4 292.1L799.3 292.1L796 288.9L797.4 287.5L795.9 285.2L782.4 288.4L777.5 291L771.9 296.5L774.7 299.1L771.9 299.1L769.6 295.7L769.6 291.8L767.5 289.7L764.2 295.6L756.9 293.2L757.4 296.7L759 297.9L757.2 301.3L761.6 307.9L760.9 311.9L762.3 314.9L766.3 316.4L766.3 318.4L774.2 324.8L774.2 329.7L777 335L780.2 335L780.4 339.1L778.8 339.1L778 341.8L770.9 347.9L771.1 355L768.1 356.1L767.1 359.9L769.3 362.2L769.3 365.4L768.1 368.1L764.1 366.9L761.2 367.8L756.8 373.9L752.7 375.6L755.2 383.4L758.7 385.7L759.1 392.3L762.5 398.6L764.5 413.9L761.5 414.7L757.7 419.7L758.8 423.1L759.9 422L763.6 423.5L763.6 426.7L765 428.1L763.6 429.3L763.6 432.8L767.1 434.6L768.2 440.1L772.3 444.2L768.5 451.7L769.5 457.3L768.3 458.5L768.3 462.5L770.4 463.5L773.7 463.5L775.3 461.8L777.1 461.8L778.9 464L782.4 462.6L785.1 463.8L787.3 461.6L790.2 461.8L790.4 464.2L793.1 467L793.1 469.6L790.5 470.3L790.5 474.2L797 473L800 475.1L802.5 479.5L803.6 483.9L805 485.2L803.8 486.4L803.8 489.3L806.9 490.8L809.7 490.8L811.9 492.9L811.5 496.6L809.9 498.1L809.9 500.8L812.2 503.1L813.7 508.1L819.7 510.5L818.3 531.8L818.8 541.7L823.6 546.5L827.8 546.2L831 539.5L834.1 539.5L840.7 537L841.3 533.8L843.7 532.7L846.4 535.3L846.4 538.8L848.6 541.9L848.6 537.8L853.8 534.2L853.8 527.2L857.5 523.5L859 519L857.8 515.2L860.6 512.4L861.8 508.5L864.2 505.7L868.4 506.3L872.6 505.8L877.1 507.9L880.9 508.4L880.9 512L882.8 513.6L882.8 516.4L887.1 517L889.9 514.2L889.9 511.3L893 511.3L897.9 516.4L897.9 519.2L900.3 519.5L901.9 523.9L907.6 529.6L906.9 531.7L909 533.8L909.9 538.3L914.2 539.9L917.3 544L920.3 545L920.3 548.5L923.5 549.3L930.7 542.6L934.5 542.6L936.3 540.8L938.5 542.9L941.5 543.6L942.8 542.2L946.8 542.2L948.4 544.3L950.9 544.3L951.6 541.3L956.6 542.3L958.3 540.6L961.9 539.9L965.2 541.3L969.4 545.6L976.2 543.2L977.8 541L980.5 542.2L982.5 540.2L984.8 540.2L986.9 542.3L994.7 534.4L999 535.1L999 532.4L1004.3 530.4L1008.2 531.1L1012.1 528.6L1011.9 524.5L1018.3 520.7L1024.4 515.7L1022.1 510.5L1022.1 506.6L1019.5 504L1021.9 501.7L1022.5 496.6L1017.1 494.2L1012.6 494.2L1012.1 491.6L1015.2 491L1013.6 487.8L1014.5 481.7L1010.8 481.1L1007.1 477.2L1010.3 476.5L1010.7 471.7L1008.3 467.8L1009.5 464.7L1007 462.2L1009.1 459.3L1007.4 457.6L1007.4 453.3L1014.1 449.7L1017.3 450.1L1020 447.4L1023.5 446L1024 442.5L1021.8 440.2L1023 437L1027.6 436.1L1033.7 430L1033.4 423.2L1037.8 421.7L1037.8 419.5L1033.5 415.2L1032.6 412.2L1027.8 407.4L1024.8 406.7L1024.2 402.9L1024.9 398.3L1022.5 395.9L1026.2 391.2L1026.4 381.8L1024.6 379.9L1023.6 376.2L1021.8 374.3L1021.7 369.7L1025.1 369L1032 371.9L1038.9 368.9L1042 365.8L1044.2 361.8L1047.2 361.9L1048.9 360.8L1050.2 362.1L1051.9 361.6L1052.2 349.1L1045.9 341.1L1041.2 338.7L1036.8 331.5L1036.8 329.1L1035.2 328.3L1035.9 324.4L1037.2 323.1L1035 320.9L1035.6 317.4L1040.7 315.3L1040.7 313.5L1044.7 313.6L1044.3 309.1L1041.4 308.3L1039.4 305.7L1041.9 303.3L1044.3 303.3L1044.3 300.2L1046.8 298.4L1046.8 296.2L1049.9 295.5L1051.7 297.7L1054.4 297.3L1055.7 294.5L1054.9 292L1058.4 284.8L1061.2 284.3L1059.8 278.3L1053.5 273.3L1053.2 265.8L1050.3 264.3L1048.2 261.5L1048.2 258.1L1050.5 257.6L1049.4 254.4L1046.1 253.4L1046.7 250.4L1050.2 249.1L1050.2 245.6L1051.8 244L1055.6 244L1056 239.9L1060.9 239.9L1062.8 237.9L1061.7 233.8L1063.4 230.5L1061 226.6L1058.8 226.6L1056.7 222.4L1054.3 220L1051.1 220L1047 221.4L1039.3 219.2L1039.3 214.6L1036.2 212.8L1034.7 208.8L1037.1 205.1L1037.1 201L1039.8 199.2L1039.8 195.2L1041.7 190.5L1045.7 187.4L1042.7 182.2L1039.1 180.8L1038.1 178.3L1029.4 176.2Z"},{a:"alania",g:0,d:"M98.2 657.7L99 664L101.8 666.8L106.1 667.4L108.6 669.9L109.3 672L111.2 668.8L114.2 668.8L113.6 663.6L114.5 658.9L117.1 657.9L121.2 658L120.4 654.6L116.6 651.2L115.1 652.5L115.1 654.9L113.6 656.3L110 656.5L108.8 657.7L106.9 656.1L104.3 656.1L102.6 657.2L100.8 656.8Z"},{a:"res_tatarstan",g:0,d:"M274.8 537.1L271.9 534.2L270.8 529.6L269.2 528L266.2 529.1L260.3 523.6L257.2 522.2L253.2 523.2L253.2 519.9L257.1 518.4L260.6 519.8L264.4 518.4L264.4 513.5L268.9 510.9L280.2 507.9L284.8 505.2L286.6 507L291 507L293.4 509.5L296.9 507.6L297.9 515.6L301.2 519.4L305.3 519.8L307.2 522.5L310.6 524.1L312 526L314.3 526.1L314.7 529.7L317.4 531.7L314.8 533.3L315 535L318.1 536.2L319.7 538.7L319.7 541.4L315.6 544.5L312.7 544.5L310.3 545.6L309.2 544.4L307.1 545.5L307.8 549.9L309.1 551.2L305 555.3L302.8 555.3L300.6 559.5L298.2 560.4L295.9 558.2L298.3 555.8L294.9 552.5L291.7 552.5L290.3 549.2L291.3 546.7L286.4 542.5L283.2 542.5L280.9 544.7L275.8 539.6Z"},{a:"res_tyva",g:0,d:"M669.3 717.4L664.1 717.4L657.6 721.6L653.6 725.6L649.7 725.6L648.9 729.7L647.4 726.9L647.4 723.7L644.4 720.7L645.9 719.2L649.2 718.5L650.1 715.6L641.9 707.6L640 698.7L641.7 696.9L649 698.1L652.8 694.3L652.8 689.9L657 687.7L660.5 691.1L665.1 692.7L669.5 692.7L673.5 694.8L676.7 694.8L680.8 693L686.6 687.9L690.8 686.8L690.8 681.7L693.8 678.7L693.8 675.4L698.4 674.3L699.6 667.1L701.5 665.2L706.7 666.1L710.5 662.3L714.9 662.5L716.6 660.8L718.7 661.6L719.8 659.1L723.3 659.1L726.3 661.3L730.8 661.9L734.5 665.5L737 666.7L741.3 666.7L743.1 664.9L746.8 668.6L744.5 670.9L744.5 674.4L742.4 676.5L743.1 679.9L745 681.8L745.3 685.6L742.2 688.6L739.7 693.7L737.1 696.4L736.3 701.5L738.7 704.5L738.7 709L742.2 712.5L742.2 717.2L737.6 720.3L733.1 724.8L723.6 724.8L718.2 723.4L712.7 724.4L703 721.2L696 714.2L691.5 712.9L686.1 715L682.8 711.7L678.5 709.8L675 713.3L670.7 713.3Z"},{a:"res_hakasiya",g:0,d:"M640 698.7L637.9 698.7L635.9 702.6L632.8 702.6L628.7 698.5L630.6 696.6L629.7 692.7L635.1 687.4L637.8 687.4L637.8 684.1L644 677.8L640.9 673.6L641.3 671.4L642.8 669.9L639 665.4L642.2 660.5L642.5 654.3L643.8 653L643.8 650.5L640.4 649.9L638.1 652.2L635.3 649.5L638.9 648L639.8 641.6L636.4 633.7L639.4 631.1L645.3 639L649.2 639.8L651 638L656.8 638.6L660.6 637.2L661.8 639.7L660.5 645L664.5 649L665.8 653.7L669.9 657.9L669.9 661.7L671.1 664.9L669.9 669L666.6 672.3L667.1 676.3L663.9 679.6L660.3 681.2L657 687.7L652.8 689.9L652.8 694.3L649 698.1L641.7 696.9Z"},{a:"rostovskaya_obl",g:0,d:"M118.8 563.8L110.9 555.3L107.5 556.7L103.7 555.1L99.4 557.1L96.4 560.2L106.7 565.8L105.9 569.4L98 567.4L97.1 571.9L99.2 574.1L101.5 572.7L108.4 580L106.2 580.7L106.8 583.8L104.1 585.9L107.9 590.9L110.1 591.9L111.6 593.9L109.8 595.8L110.1 599.8L112.3 599.8L113.7 601.3L116.2 599.3L118.2 600.7L121.8 600.7L123.2 599.2L123.2 597.3L125.5 597.3L126.5 602.7L128.4 604.6L130.9 605.3L132.3 611.2L135.9 613.5L136.9 612.6L139.3 613.2L143.4 608.8L147.9 608.8L152 605.9L154 601.8L154 598.9L151.1 600.5L148.6 600.3L148.6 596L144.3 592L143.3 588.4L144.6 585.1L144.6 581.5L140.2 578.3L142.6 575.8L142.6 573.3L146 572L148.6 574.6L152.7 573.9L155.5 568.5L153.7 561.5L158.4 556.8L160 552.5L157.3 548.2L157 545.6L151.9 545.6L150.1 547.4L147.3 547.4L146 545.4L142.5 545.4L142.5 542.9L141 541.4L138 546.7L130.7 547.7L130.9 550.9L128.1 550.5L125.3 553.3L126.1 557.7Z"},{a:"samarskaya_obl",g:0,d:"M256.7 578.1L258 580.2L265.1 580.2L267.1 576.1L270.9 573.4L273.1 574L274.3 571.3L279.8 570.3L282.5 564L287 561.5L290.4 558.1L291.7 552.5L290.3 549.2L291.3 546.7L286.4 542.5L283.2 542.5L280.9 544.7L275.8 539.6L273.1 543.8L269.4 545.5L267.6 547.3L264.6 543.1L260.4 541.5L258.5 543.4L254.9 539.4L252.3 542L249 541.1L246.4 543.7L246.4 548.2L248.1 549.9L247.5 553.1L243.9 553.6L245.8 557.2L245.8 560.7L249.8 561.9L251 567.3L254.6 570.9L253.8 575.2Z"},{a:"saratovskaya_obl",g:0,d:"M208.2 571.9L205.4 571.9L203.5 570L202.7 566L199.9 565L198.4 566.4L195.8 564L199.4 560.5L198.8 555L194.1 550.4L190.1 550.5L190.1 548.2L187.5 546.8L183.1 546.2L181.9 541.5L182.1 538.1L183.6 536.6L182 532.6L186.7 531.2L196 524.9L199 526.6L199.3 528.9L201.1 530.7L203.3 531.5L206.3 534.3L210.5 534.1L211.5 537.6L214.2 539.4L222.9 543.6L228.3 542.8L234.6 551.2L241.6 551.2L245.8 557.2L245.8 560.7L249.8 561.9L251 567.3L254.6 570.9L253.8 575.2L258 580.2L257.9 582.5L253.1 581.6L250.6 584.1L246 585.6L242.1 583.5L237.9 583.5L235.9 586.4L227.2 586.4L223.6 591.2L223.2 595L218.4 594.1L215.5 591.2L215.5 587.2L216.8 583.4L214.7 581.3L211.3 581.3L211.2 577.3L208.8 574.9Z"},{a:"sverdlovskaya_obl",g:0,d:"M353.6 543.8L355.2 542.2L355.2 538.8L356.5 536.1L357.7 537.3L361.6 537.3L364.9 535.7L365.8 532L367.8 528.5L370.5 528.5L372.9 532.1L376.5 528.5L375 526.9L374.8 525L378.4 522.6L381.8 523.3L386.7 518.9L384.6 516.6L387.9 508.7L385.4 504.7L385.4 499.7L388.6 496.8L392.1 496.8L397.7 489.7L401.7 486.1L404 480.6L404 476.6L408 474.5L409 468.5L410.9 466.7L413.6 468.5L413.6 470.9L424.3 481.1L427.2 486.5L429.6 488.9L429.6 494.3L427.6 496.9L428.6 503.1L427.4 508L430 510.6L430 514.6L427.6 516.9L428.5 521.5L431.8 523.2L434.1 526.1L434.3 529.3L436.6 529.3L438.9 531.5L437.6 533.8L437.6 538.4L439.8 540.6L438.7 544.4L439.6 550.4L435 552.7L432.3 551.7L430 554.1L427 553.3L423.6 556.7L424.4 561.1L422.8 562.6L423.9 566.2L421.4 568.1L419.8 566L415.5 566L410.8 569.6L408.1 565L406 565.8L397.4 563.1L392.2 566.6L388 562.4L385.2 560.8L382.6 563.2L380 560.6L377.3 560.3L376.6 558.8L373 557.6L371.9 555.5L368.6 553.3L365.9 554.4L363.4 557L361 553.5L358.2 553.5L353.6 550.2L351 546.7Z"},{a:"stavropolskii_krai",g:0,d:"M101.4 607.5L99.9 606.2L101.5 603.8L101.5 601.5L103 599.8L104.6 600.3L105.6 601.9L108.3 601.5L110.1 599.8L112.3 599.8L115.9 602.4L116.8 605L120.5 604.4L121.4 607L122.9 608.6L126.5 608L128.7 609L129.1 611.8L133.5 618.4L134.8 622L133.4 624.6L138.4 631.5L138.4 633.9L140.5 636L141.1 639L142.8 641.5L142.8 646.1L136.6 649L134.1 648.2L132.5 649.7L133.5 651.3L132.1 652.6L129.6 652.6L129.6 654.3L131.7 655.3L130.5 658.5L127.2 658.5L125.7 657L125.7 655.6L121.2 658L120.4 654.6L116.6 651.2L117.4 649.6L113.7 646.6L110.9 647.2L107.3 643.6L106.6 641.2L100.4 639.6L101.4 637.4L98.9 633.8L99.9 632L103.4 632L101.7 627.9L99.6 626.4L99.6 623.3L97.2 622.5L98.2 620.4L97.5 617.5L102.9 614.4L100.9 612.5L102.6 609.9Z"},{a:"tambovskaya_obl",g:0,d:"M172.6 503.5L173.8 505.1L173.3 507.9L175.5 510.1L174.8 513.3L172.6 513.3L170.3 515.2L172.1 516.9L171.1 520L173.4 522.3L177.2 523.8L180.8 528.7L182 532.6L186.7 531.2L196 524.9L197.1 522.9L200.5 522.9L200.9 516.7L199.3 513.8L200 508.5L199.3 505.4L203.4 501L201.1 498.6L199.3 498.7L196.9 496.5L194.7 499L191.1 498.5L189.8 495.3L186.2 494.1L183.3 494.4L176 500.5L173.3 501.4Z"},{a:"tverskaya_obl",g:0,d:"M185.9 424.3L185.9 426.9L187 427L187.3 429.2L190.3 429.2L194.5 431.8L197.6 431.8L199.7 433.9L203 433.9L208.2 436.2L214.4 431.6L213 428.4L213 426.5L215.1 424.3L214.3 420.8L215.5 418.2L218.3 418.2L219.6 414.1L223.4 412.4L223.4 408.4L224.5 405.1L221.7 404.2L218.4 404.9L208.3 400.3L206.6 398.7L206.1 400.3L203.5 400.3L201.6 398L198.8 398L198.3 395.4L194.3 392.4L191.6 392.4L189.5 394.6L186.2 394.6L184.5 396.2L181.8 395.9L179.5 393.7L175.3 393.7L173 392.3L170 392.4L168.2 390.7L164.8 390.7L161.8 386.3L158.7 388.9L158.4 391.4L156.7 393.2L156.3 397.4L154 401.8L151.2 401.8L150 405.2L150.3 406.4L153 407.9L153.7 411.9L160.8 417.8L164.8 418.8L167.9 417.9L171.2 418.8L171.2 420.9L177.6 429.4L179 427.8L181.3 427.8L182.8 425.6Z"},{a:"tulskaya_obl",g:0,d:"M181.9 472.7L180.3 475.4L180.3 477.8L176.1 482.4L173.2 482.6L172.2 484.4L169.5 484.2L168.1 486.7L165.9 486.7L162.5 482.5L161.1 478.1L162.5 476.2L158.9 474.4L156.3 469.3L155 462.5L157.7 458.7L159.5 459.4L161.2 457.7L164.6 456.8L168.8 460.2L171.5 459.7L171.5 457.4L172.5 456.4L175.4 458.3L178.4 456.3L180.1 459.2L182.6 459.7Z"},{a:"udmurtskaya",g:0,d:"M317.4 531.7L314.7 529.7L314.3 526.1L312 526L310.6 524.1L307.2 522.5L305.3 519.8L301.2 519.4L303 514.9L308.7 509.1L308.7 503.4L312.3 499.6L314.3 501.6L317.6 501.6L320.2 499L323.5 491.7L327.1 489.1L331.8 493.6L335.8 493.5L336 497.5L339.5 497.5L338.4 506.9L336 511.2L335.3 516.1L333 521.1L326.6 524.5L326.6 526.7L329.1 530.6L327 532.7L319.3 534.9L318.1 536.2L315 535L314.8 533.3Z"},{a:"ulyanovskaya_obl",g:0,d:"M243.9 553.6L241.6 551.2L234.6 551.2L232.1 548.7L230.6 545.6L237.2 535.8L235.6 534.2L235.6 531.5L237.5 529.6L237.5 524.6L235.6 521.7L238.7 519.5L240.7 521.5L245.8 520.8L246.3 518L248 516.3L253.2 519.9L253.2 523.2L257.2 522.2L260.3 523.6L266.2 529.1L269.2 528L270.8 529.6L271.9 534.2L274.8 537.1L275.8 539.6L273.1 543.8L269.4 545.5L267.6 547.3L264.6 543.1L260.4 541.5L258.5 543.4L254.9 539.4L252.3 542L249 541.1L246.4 543.7L246.4 548.2L248.1 549.9L247.5 553.1Z"},{a:"habarovskiy_kray",g:0,d:"M1087 492L1088.8 490.3L1089.4 486.9L1087.6 484.1L1084.3 484.8L1082.6 486.7L1082.6 491.7L1085.5 490.5ZM1024.4 515.8L1022.1 510.6L1022.1 506.6L1019.5 504L1021.8 501.7L1022.5 496.6L1017.1 494.2L1012.6 494.2L1012.1 491.6L1015.2 491L1013.6 487.8L1014.5 481.7L1010.8 481.1L1007 477.2L1010.3 476.5L1010.6 471.7L1008.3 467.7L1009.5 464.7L1007 462.2L1009.1 459.3L1007.4 457.6L1007.4 453.3L1014.1 449.7L1017.3 450.1L1020 447.4L1023.5 446L1024 442.5L1021.8 440.2L1023 436.9L1027.6 436.1L1033.7 430L1033.4 423.2L1037.8 421.7L1037.8 419.5L1033.5 415.2L1032.6 412.2L1027.8 407.4L1024.8 406.7L1024.2 402.9L1024.9 398.3L1022.5 395.9L1026.2 391.2L1026.4 381.7L1024.6 379.9L1023.6 376.2L1021.8 374.3L1021.7 369.7L1025.1 369L1031.9 371.9L1038.9 368.9L1042 365.8L1044.2 361.8L1047.1 361.9L1048.9 360.8L1050.2 362.1L1051.9 361.6L1051.6 352.8L1054.8 352.9L1058.8 348.1L1066.4 348.6L1076.2 353.6L1076.2 356.6L1079.2 360.6L1075.4 362.7L1075.4 367.2L1077.7 370.5L1080.4 370.3L1083.3 366.7L1086.8 366.9L1089.1 368.1L1090.9 366.5L1093.3 366.5L1097.6 370.8L1098.5 373.9L1096.2 373.9L1093.8 376.1L1096.6 379.9L1093.2 382L1088.6 382L1081.3 389.4L1078.1 394.8L1074.7 398.1L1071.4 404.9L1070.8 411.4L1073.9 417.8L1071 420.8L1070 427.1L1071.8 431.7L1074.5 434.5L1072.2 438.4L1072.2 450.9L1071 455.9L1071 462.6L1073 464.8L1073 474.9L1071.2 481.7L1071.2 487.3L1068.2 492.2L1068.2 497.2L1066.6 501.6L1068.4 505.6L1071.4 505.6L1073.8 503.2L1077.1 503.2L1082.5 497.7L1086.9 500.9L1086.9 503.5L1091.1 509.4L1093.2 507.3L1093.2 504.1L1090.5 502.9L1090.5 500L1092.6 497.6L1092.6 499.6L1097.4 502.2L1097.4 508.3L1101.4 506.7L1101.4 504.7L1104.9 500.6L1107.1 502.2L1107.6 498.9L1105.6 497L1101.7 489.6L1107.4 485.5L1116.9 484.5L1121.2 485L1123.1 486.9L1132.4 484.9L1134.9 487.4L1130.4 492.8L1137.3 492.8L1138.1 495.4L1141.1 498.4L1144.8 497.9L1146.6 499.8L1148.6 503.5L1149.2 511.1L1151.8 519L1155.9 524.9L1162.9 531.9L1163.9 535.3L1167.9 539.3L1171.6 546.8L1175.3 552.4L1178.3 555.5L1178.3 563.9L1177.2 571L1179.3 578.1L1176.1 580.9L1172.7 578.4L1173.7 576.4L1172.5 573.9L1169.7 574.1L1164.7 569.8L1162.4 570.1L1160.9 575.5L1156.9 578.8L1157.6 581.6L1161.3 582L1162.2 584.8L1165.5 584.4L1166.8 582L1168.3 582.4L1169.8 586.2L1168.2 592.9L1163.4 594.6L1162.8 597.9L1165.2 598.6L1165.2 604.2L1162 608.1L1157.9 608.7L1157.6 610L1153.5 609.4L1152.6 610.8L1149.9 610.9L1146.4 609.2L1142.9 614L1142.4 617.8L1144.5 620L1144.5 621.6L1140.7 622.1L1139.7 617.8L1135.8 613.7L1138.7 610.7L1138.7 606.3L1133.4 600.9L1132.6 598.3L1133 596L1131.7 594.7L1132.1 591.5L1124.6 593.4L1122.6 597.1L1117.2 598.3L1114.6 601.8L1110.8 597.1L1107.6 595.6L1103.1 597.7L1096.5 597.6L1096.7 601.9L1094.7 603.6L1093.1 607L1090.8 606.4L1090.6 601.6L1086.8 599.5L1086.4 596.7L1082.7 594L1081.9 590.8L1077.6 590.4L1075.9 592.1L1073.6 588.7L1071.6 588.7L1069.4 586.5L1068.6 578.5L1070.5 575.1L1068.1 571.5L1070.8 568.3L1070.9 565.6L1074.3 562.4L1074.8 556.7L1078.3 552.7L1078.2 550.1L1074.1 546L1075.7 543.9L1079.2 543.9L1085.6 541.6L1087 536.6L1083.4 534.2L1082.4 528.2L1079 524.7L1075.3 525.1L1071.1 530.9L1067.3 531.6L1066.3 534.8L1067.1 538.5L1062 541.2L1058.4 546.6L1055.9 546.5L1053.6 548.6L1048.1 541.1L1044.9 542.2L1043.2 543.7L1038.4 543L1035.9 539.9L1037.3 536.6L1039.7 535.3L1039.7 532.6L1037.6 529L1038.7 526.3L1040 526.4L1040 520.3L1042.5 516.9L1042.4 514.2L1043.8 510.7L1040.2 508.7L1036.6 509.4L1033.9 512.2L1030.7 512.6L1028.5 515.4L1026 516.7Z"},{a:"chelyabinskaya_obl",g:0,d:"M347 620.5L348 617.9L346.6 615.4L341.4 614L339.1 614.9L332 614.9L333.2 612.8L336.4 611.4L336.9 608.5L339.6 603.6L341.7 603.6L341.7 600.1L344.3 596.6L344.3 594.4L348.4 590.3L351.4 589.3L351.4 587.9L354.7 587.6L356.1 589.5L358.5 589.5L358.5 585.6L357.1 581.3L352.2 579.8L350.1 581.2L345.2 580.7L342.7 576.7L342.1 571.3L340.2 569.4L339.4 565.6L343.7 562.4L346.7 563.3L352.1 567.1L352.1 569.8L356.2 571.3L358.9 568.7L363.4 567.6L363.4 565.2L366.7 557.8L365.9 554.4L368.6 553.3L371.9 555.5L373 557.6L376.6 558.8L377.3 560.3L380 560.6L382.6 563.2L385.2 560.8L388 562.4L392.2 566.6L392.9 576.1L391 579L387.6 579L385.6 581L386.8 584.7L384.9 586.6L382.3 586.6L381.6 589.4L383.9 591.7L386.4 591.8L386.9 593.6L390.8 593.6L392.4 597.5L389.5 600.4L388.5 603.3L383.5 602.3L380 603.3L376.3 601.9L372.1 598.9L369.2 599.5L366.7 602.5L368.1 605.5L365.3 608.3L372.3 614.5L369.9 617L367.1 617L363.7 613.6L358.6 613.8L355.2 615.2L356.6 620.2L355.2 623.7L351.8 624.7L347.9 623.7L343.6 624.8L343.3 622.3Z"},{a:"res_chuvashskaya",g:0,d:"M253.3 498L259 494.7L262.5 496.4L269.8 496.4L270.3 500.1L272.6 502.3L271.5 505.5L273.8 509.7L268.9 510.9L264.4 513.5L264.4 518.4L260.6 519.8L257.1 518.4L253.2 519.9L248 516.3L247 514.2L249 511.3L247.9 508.9L249.6 506L253.3 502.9Z"},{a:"yaroslavskaya_obl",g:0,d:"M207.4 440.3L206.8 437.9L210.5 434L214.4 431.6L213 428.4L213 426.4L215.1 424.3L214.3 420.8L215.4 418.2L218.2 418.2L219.5 414.1L223.4 412.4L229.4 411.7L236.5 417.1L238.4 415.2L242.1 419L242.1 426.8L246.8 431.5L246.8 435L241.6 435.2L240.4 437.9L237.8 437.9L234 441.9L231.5 441.9L230.5 444.7L226.5 443.9L224.6 441.9L220.1 441.9L217.3 444.7L214 444.7L212.3 446.4L207.7 442.3Z"},{a:"altayskii_krai",g:0,d:"M529.4 655.5L531.5 653.3L533.7 655.5L540.5 652.8L547.1 652.8L552.9 648.5L558.7 646.6L562.8 646.3L568.2 651.8L568.2 654.6L570 657.3L572.2 657.3L574.9 661.2L577.5 660L579.2 655.4L583 651.6L585.4 654L588.1 651.3L590.8 652.8L593.4 650.7L597.3 650.7L603.8 647L606.2 651.6L609.8 651.6L612.3 656.5L614.5 658.8L615.3 662.5L618.4 664.4L621.4 664.4L621.5 667.1L618.6 668.4L620.6 672.2L620.6 675.3L621.8 678.6L618.7 680.1L616.9 683.2L619.1 685.3L617.5 687.7L615.4 687.7L613.5 690.2L609.8 687.8L607.4 690.2L607.4 693.2L602.7 698.1L599.2 698.1L589.9 701.3L587.9 703.3L592.3 707.7L592.3 711.2L588.4 711.5L585.7 708.9L582 707.3L576 715.6L557 759.1L549.9 756.1L540.4 735.3L532 729.9L507.1 719.8L507.1 715L505.3 704.5L505.3 691.8L503.5 686.5L502.3 674.6Z"},{a:"arhangelskaya_obl",g:0,d:"M295.2 337.4L294.2 342.3L289.2 345.9L280.8 337.5L278.2 341L276.1 339.6L275.3 340.5L273.8 338.5L272.6 339.9L272.8 343L271.6 345.8L269.1 347.1L267.6 354.2L271.4 358.1L269.9 362.1L266.6 363.1L266.3 368.9L259.5 374.9L256.5 380.9L256.9 382.8L255.4 384.3L256.4 389.9L258.7 391.2L258.7 393.7L261.8 395.3L262.6 397.3L265.7 399.9L267.7 399.9L269.4 401.6L270.1 403.9L277 404.8L278.4 406.2L280.9 406.8L281.9 409.3L285.7 412.8L285.7 414.8L290.8 415.4L290.8 414.1L294.6 414.6L294.6 417.1L295.9 418.5L297 418.5L297 420.1L300.9 422.8L303.6 418.9L305.8 419.9L307.2 422.5L305.6 424.2L307.8 425.5L307.8 426.7L311.7 427.6L310.7 428.6L313.2 431.7L315.4 429.8L316.9 430.3L320.6 434.8L319.9 437L321.7 437.9L324.2 437.2L324 435.8L328.8 436.3L329.2 437.9L331.2 438.3L334.9 434.8L336.6 431.9L334.4 429.7L338.3 426.7L338.6 424.9L348.5 417.1L346.8 415.5L346.6 412.8L344.6 413.8L343.3 412.5L339 413L337.9 415.6L336.6 415.1L334.8 417.6L333.1 415.9L329.1 414.4L328.8 410.9L331.2 409.7L330.8 407.5L332.5 404.6L334.8 404L337.6 404.7L338.1 402.9L337.7 399.8L336.2 398.3L337 395.3L339.6 393.6L340.4 388L336.3 382.9L335.8 377.8L338.3 377.8L345.1 382.4L348.5 383.1L351.3 384.8L354.5 388L355.1 391.1L360.1 388.9L364.7 390.8L367.2 392.7L369 392.7L370.2 394L373.7 389.2L372.2 387.7L371.7 385L372.9 382.3L368.9 376.5L372 373.3L372 371.9L374.5 367.5L376.7 365.3L371.3 362L370.9 363.2L367.5 364.4L365.6 363.7L361.4 359.1L360.7 355.7L355.8 350.4L354.7 346.2L351.6 340.9L345.7 347.5L345.7 343.1L348.5 340.3L342.8 332.9L339.2 332.9L333.8 334.6L329.1 332L323.3 334.2L317.2 333.2L317 340.1L313.6 342.9L315 346.3L313.3 348L307.6 346.3L305.5 341.7L302 338.3L299.7 323.5L296.4 323.5L293 327L292.6 334.8ZM464 276.9L464.9 271.5L469 271.5L471 273.5L473.1 271.4L473.5 269.5L478 268.6L476.5 267.1L472.6 265.7L472.6 264.3L481.8 261.8L484.1 259.4L487.2 259.4L487.2 257.3L491.5 257.1L489.2 254.8L493 254.6L494.4 256L494.2 252.4L496 250.6L494 248.3L495.3 246.3L497.5 248.5L500.2 248.5L500.2 245.8L504.1 247.2L508.1 242.7L510.6 242.7L514.9 240.7L518 241.8L522.5 241.8L525.4 238.8L528.9 239.1L530.5 241.4L534.3 241.4L536.1 243.2L543.8 242.3L546.8 239.4L555 235.7L559.3 235.7L561.8 239.6L561.8 244L554.6 250.6L550.1 251L544.8 253.5L539.9 251.7L537.6 254L524.8 253.9L522.1 256.7L516.5 256.7L512.4 259.1L513.6 262L510.8 263L504.3 262.7L503.9 264.7L500.7 263.8L500.7 267L494.8 271.3L494.8 268.3L492.6 270.2L493.1 273.9L491 273.9L489.5 272.3L489.5 276.7L487.9 275.2L484.1 278.9L481.8 278.9L477.7 285.2L473.9 285.2L470.8 287.7L470.8 291.1L467.8 292.4L466.7 296L464.2 298.5L464.2 303L462.9 306.3L464.5 311L463.1 315.6L466 321.9L461.8 324.5L461.8 322.1L459 320.5L457 320.5L454.8 317.3L453.6 318L446.9 311.3L448 308.1L450.9 307.2L452 305.4L450 303.8L450.2 299.4L448.9 299.1L447.6 295.8L444.9 295.6L442.8 292.6L443.5 288.6L446.4 284.7L449.8 285L452.1 286.8L452.7 284.5L456.8 283.2L460 279.8L457.9 277.5L460.8 275.7ZM468.7 332.6L466.5 333.3L467.4 340.5L469.4 341L470.1 344.8L473.9 345.2L475.2 342.1L473.4 339L473.5 335.6L471.6 331.1ZM407.9 315.5L403.9 316.5L399.8 321.9L401.1 325.4L406.6 327.5L409.2 325.7L412.2 326.3L413.8 322.5L411.3 319.2L411.1 316.5Z"},{a:"vladimirovskaya_obl",g:0,d:"M206.4 458.5L204.4 457.7L203.5 453.2L201.7 452.4L200.7 449.8L202.9 448.2L202.8 445.5L204.4 443.9L205.2 441.4L207.4 440.3L207.7 442.3L212.3 446.4L214 444.7L217.3 444.7L219.4 448L217.6 451.2L217.6 454L222.7 455.7L230.8 463.9L227 475.4L223 476.1L220.6 478.5L217.3 479.2L215 481.5L212.5 477.3L210.4 476.7L209.9 474.1L206.9 473.1L207.7 470.8L205.8 469.2L205.7 466.4L207 465.8L207.9 460Z"},{a:"evreyskaya_avtomomnaya_obl",g:0,d:"M1129.2 598.3L1124.5 600.9L1123.3 604.9L1116.5 614.7L1118.1 619.6L1114 623L1106.2 626.6L1105.2 630.1L1101.5 630.1L1094.9 627L1094.9 622.4L1089.2 617L1088.8 612.7L1089.7 610.3L1088.8 607.2L1090.8 606.4L1092.9 606.8L1096.8 601.7L1096.4 597.6L1103.1 597.7L1107.5 595.6L1110.8 597.1L1114.7 601.8L1117.2 598.3L1122.7 597.1L1124.7 593.4L1132.1 591.5L1131.8 594.7L1133.1 596L1132.7 598.3Z"},{a:"zabaykalsky",g:0,d:"M946.4 564L944 563.1L943.8 559.7L942.3 558.2L939.9 557.5L937.5 559.9L936.3 562.9L932.2 561.8L931 559.3L933.3 556.4L931.9 554.1L929.3 555L925.8 554.1L923.4 551.7L923.4 549.3L920.1 548.4L920.1 544.9L917.2 543.9L914.1 539.9L909.8 538.2L908.8 533.7L906.8 531.7L904.3 533.5L901.9 533.5L900 531.7L896.8 531.4L893.4 534.9L894.8 536.3L893.4 539.7L895.1 541.5L893.6 545.6L899.3 551.3L902.5 550L902.5 552.4L903.9 553.8L903.2 557.7L900 559.6L898.3 563.1L893.8 561.9L890.8 563.5L887.3 563.2L887.3 568.6L891 570.5L892.5 575.3L894.8 578.1L896.3 583.2L899.7 586.9L902.9 585.7L907.2 587.9L910.3 590.9L911.5 594L909.7 600.1L905.2 601.5L901.5 605.2L896.6 614.4L893.4 617.7L890.8 622.6L892.3 627.5L895.4 628.4L895.4 630.8L897.8 633.2L896.5 638.1L888.9 645.5L878.5 651.5L877.6 657.1L874.9 659.8L871.9 661L870 667.7L863 667.1L857.8 672.3L855.2 673.7L850.7 672.8L848.5 675L848.5 678.7L850.1 680.6L847.6 681.7L847.6 688.7L851.1 688.2L853.4 690.6L847 697L847.8 700.7L852.2 706.5L857.5 708.3L871.6 707.5L877.3 705.7L883.7 705.7L891 698.4L901.9 692.2L905.4 688.7L907.1 682.9L914.2 675.7L919.2 673.6L927.1 677.1L936.6 671.6L949.3 673.2L955.8 670.8L959.7 666.9L962.4 660.7L966.5 659.5L966.5 653.9L964.7 652.1L961.8 646.4L964 640.8L965.1 626.9L966.7 623.5L965.1 617.2L959.9 611.9L956.8 614.4L954.6 611.6L958.4 601.1L961.5 598L967.7 594.4L963.5 586.8L960.2 586.8L959.2 582.6L957.5 580L960.5 578.2L960.5 576.8L958.9 576.8L956.2 573.9L954 573.6L954.5 568.6L951.9 562.4L948.7 560.8Z"},{a:"sahalin_island",g:0,d:"M1132 467.1L1130.6 467.5L1129.6 462L1136.3 464.2L1137.5 466.9L1139.8 469.3L1144.1 470.2L1145.1 472.9L1149.9 476L1152.5 476L1156.2 483.6L1163.9 491.5L1171.7 494L1185.5 504.3L1197.5 511.7L1202.3 513.6L1201.6 515.8L1199.9 517.6L1194.1 518.6L1194.7 522.2L1194.1 526.8L1199.2 534.4L1199.4 540.1L1208 547.7L1212.4 547.7L1215 550.3L1217.9 550.3L1219.4 553.6L1223.2 553.7L1225.5 551.4L1229.6 553.7L1232 557L1231.9 558.9L1226.5 556.7L1224.5 558.6L1220.1 558.6L1218.7 562.2L1219.6 565.6L1222.6 568.4L1224.6 572.9L1221.9 575.1L1211.6 564.7L1211.6 561.4L1204.9 554.7L1199.9 546.5L1196.5 543.2L1189.5 540.1L1186.5 533.9L1180.1 525.1L1170.7 515.7L1164.6 506.6L1152.9 501.5L1149.8 501.1L1145.7 495.5L1145.7 492.9L1141.2 488.4L1138.9 484L1134.1 482.4L1135.3 476.4L1139.2 477.6L1139.9 474.2L1135.3 468.3Z"},{a:"astrahanskaya_obl",g:0,d:"M188.4 599.4L187 595.2L184.7 592.9L181.9 594.8L177.9 594.6L175.8 592.6L171.1 593.8L169.7 597.3L170.9 601.2L173.2 602.8L172 609.1L172.4 612.9L174.3 615.4L178.7 615.6L177.7 620.4L175.4 621.7L173.9 626.8L175.9 628.8L174.6 632L170.4 631.6L170.1 634.1L168.7 634.1L168.3 632.6L166.1 631.7L164.5 633.2L165.9 635.2L167.2 640.7L160.7 645.2L161.3 646.8L164 646.8L166.1 648.3L169.7 648.9L171.1 650.3L174.1 651.1L174.8 652.5L189.9 651.9L191.9 649.9L189.4 647.5L187.7 644L187.4 640.4L190.3 640.8L192.3 643L194.4 640.9L193.3 628.7L194.3 623.5L185.6 616.1L188.2 613.5L189.3 608.3L186.5 605.3L185.2 601.5Z"},{a:"tomskaya_obl",g:0,d:"M635.2 608.7L631 612.8L628.9 610.6L624.5 613L620.9 611.4L616.8 611.4L610 617.4L603.1 617.4L599.1 619.5L594 619.2L588.9 624.6L586.8 622.5L588.6 620.6L587.1 619L586.3 610.3L583.8 609.1L581 611.9L572.2 613.1L568.8 608.3L560.1 608.3L556.2 602.9L550.2 596.9L540.4 592.2L530.1 591.5L527.7 589.1L523.4 588.1L520 580.2L520.7 575.2L518.4 572.9L518.4 568.9L520.6 563.7L520 561.7L525.6 558.4L526.2 554.3L531.6 550.4L538.2 548.5L537.8 542.3L542.5 531.9L548.8 530.9L553.6 533L560.4 533L562.1 535.6L568.5 536.3L573.4 534.4L578 539L581.8 538L587 540.7L588.5 535.8L596.3 532.5L603.6 537.9L607.5 545.9L603.9 549.5L605.1 553.5L609.4 554.9L614.8 553.5L621.1 553.5L625.9 554.7L632 562L633.2 566.6L639 566.2L640.9 568.2L634.5 575L632.6 580.1L636.6 588L640 588L645.3 589.8L645.9 594.4L641.5 596.6L639 601.1L639 607.1Z"},{a:"ivanovskaya_obl",g:0,d:"M228.8 469.1L230.8 463.9L222.7 455.7L217.6 454L217.6 451.2L219.4 448L217.3 444.7L220.1 441.9L224.6 441.9L226.5 443.9L230.5 444.7L233.1 447.3L236.6 447.3L238.3 449.1L241.1 446.3L242.7 446.6L243.9 450.3L248.2 453.1L250.8 453.1L250.8 457.6L254.6 459.5L254.6 463.2L250.7 463.2L249.1 467.2L245.1 467.2L242.3 464.4L240 466.7L239 470.8L236.5 473.4L227 475.4Z"},{a:"kabardinka",g:0,d:"M92.8 648.4L91.1 643.8L93.3 642.8L95.7 640.5L97.6 640.7L100.4 639.6L106.6 641.2L107.3 643.6L110.9 647.2L113.7 646.6L117.4 649.6L115.1 652.5L115.1 654.9L113.6 656.3L110 656.5L108.8 657.7L107.1 656.1L104.3 656.1L102.6 657.2L100.8 656.8L98.2 657.7L95.4 655.1L96.2 651.1Z"},{a:"karachaevo_cherkesskaya_res",g:0,d:"M95.7 640.5L93.3 642.8L91.1 643.8L83.7 639.4L82.3 634.7L79.4 630.1L78.4 626.1L80.8 623.7L83.6 623.3L85.6 621.3L87.5 621.3L90.4 626.3L94.2 626.3L97.2 622.5L99.6 623.3L99.6 626.4L101.7 627.9L103.4 632L99.9 632L98.9 633.8L101.5 637.1L100.4 639.6L97.6 640.7Z"},{a:"krasnoyarskiy",g:0,d:"M699.6 207L698.3 210.5L698.5 203.4L697.2 200.9L695.4 201.1L692.9 204.1L693.1 206.8L692 208.7L692.8 213.5L690.6 215.7L690.8 220.5L688.8 228.8L690.4 229.7L700.3 223.4L703.9 223.1L708.4 219.6L710.5 215.5L707.5 209.2L705.3 210.1L701.6 204.7ZM682.1 191.2L679.1 195.9L677.8 195.3L678.7 188.3L668.7 191.4L665.1 198.5L665.6 200.8L662.6 203.2L664 204.5L666.1 203.8L669.7 210.7L673.9 211L674.4 213.4L677.3 211.6L678.7 214L682.7 215.4L686.5 213.6L688.3 211.1L684.4 205L686.2 203.7L686.9 200.7L686 197.2L686.4 193.8ZM677.1 248.5L674.8 249L676.9 250.6L679.1 248.5L678.9 246.3ZM648.9 245.6L648 247L649.2 248.1L650.9 245.8ZM630.4 294.9L628.2 296L629.1 298.4L630.7 297.7ZM614.9 278.7L612.9 280.3L614 282.5L615.8 282.1ZM618.7 303.2L614.2 302.3L613.8 304.3L616.9 304.3L618.5 305.9ZM602.7 196.6L605.9 198.8L606.4 196.9L603.7 195.5ZM591.5 322.7L593.5 326.4L595.3 324.5L596 322.1L594.4 320.5ZM619.9 174.3L621.1 173.1L618.9 172.2L616.4 173.5L617.9 174.9ZM656 170.6L656 169.1L652.9 169.2L651.6 170.6L653.7 172.7ZM660 174.1L660 177.8L661.7 179.5L658.1 184.4L660.8 189.7L664.2 192.7L667.3 189.7L669.4 189.7L676.2 186.8L675.2 183.2L675.2 178.7L677.4 176.8L671.8 171.1L670.4 168.2L667.2 167.3L666.7 170.3ZM660.9 199.3L662.9 197.3L664 194.4L662.1 192.9L655.9 191.7L656.3 197L659.6 197.9ZM618.7 268.2L617.7 269.2L619 270.3L621.1 269.7ZM752.6 377.2L755.2 383.3L758.6 385.7L759 392.3L762.5 398.6L764.4 413.8L761.5 414.7L757.7 419.7L758.8 423.1L759.9 422L763.6 423.5L763.6 426.7L765 428.1L763.6 429.3L763.6 432.8L767.1 434.6L768.2 440.1L772.3 444.2L768.5 451.7L769.5 457.3L768.3 458.5L768.3 462.5L770.4 463.5L773.7 463.5L775.3 461.8L777.1 461.8L778.9 464L782.4 462.6L785.1 463.8L787.3 461.6L790.2 461.8L790.4 464.2L789.3 466.4L787.6 468.1L785.2 467.5L782.6 470.2L780 471.2L778.4 474.8L778.4 478.5L779.8 482.3L778.6 488.4L784.2 494.1L781.8 499.4L784.4 501.9L780.2 505.6L780.2 510.8L778.1 512.1L777.3 515.7L773.9 517.1L774.8 521.8L773.3 523.3L772.7 527.7L773.6 531.7L778.9 535.9L780.2 534.6L783.4 535.7L783.4 539.2L784.5 542.2L782.3 541.9L779.6 546.9L780.3 548.8L783.4 548.8L786 554.8L782.4 559.6L781.4 564.4L778.4 564.4L776.1 562L772.7 562L771.4 559.8L768.3 558.4L767.7 556.3L765.1 555.7L761.5 557.7L760.7 561.6L762.5 565.7L752.5 578.1L750 586.1L752.8 588.9L750 590.8L746.2 588.2L744.3 583.6L741 580.4L738 582L736.6 586.3L731.7 588.1L727.7 587.4L723.5 588.4L723.5 594.4L721.1 596.8L721.1 602.4L723.8 605.1L725.8 609.7L725.8 612.3L722.7 613.8L721.2 617.4L718.4 617.4L716.3 624.3L718.4 627.5L718.5 630.6L717 631.8L717.7 638.9L716.4 641.4L716.8 644.6L711.1 644.9L711.1 647.4L708.6 646.9L707.7 649.4L719.7 659L718.7 661.6L716.5 660.7L714.9 662.5L710.5 662.3L706.7 666.1L701.5 665.2L699.6 667.1L698.4 674.3L693.8 675.5L693.8 678.7L690.8 681.7L690.8 686.8L686.6 688L680.8 693L676.7 694.8L673.6 694.8L669.6 692.7L665.1 692.7L660.5 691.1L657.1 687.7L660.3 681.2L663.8 679.6L667.1 676.4L666.6 672.3L669.9 669L671.1 664.9L669.9 661.7L669.9 657.9L665.7 653.7L664.4 649L660.4 644.9L661.7 639.6L660.5 637.2L656.8 638.6L651 637.9L649.2 639.8L645.3 639L639.3 631.1L642.9 627.5L645.3 626.5L645 620.8L642.9 616.8L638.5 614.4L637.9 611.2L638.9 607.1L638.9 601.1L641.5 596.6L645.9 594.4L645.3 589.8L639.9 588L636.6 588L632.6 580.1L634.5 575L640.9 568.2L638.9 566.2L633.2 566.6L632 562L625.9 554.7L621.1 553.5L614.8 553.5L609.4 554.9L605.1 553.5L603.9 549.5L607.4 545.9L603.6 537.9L608.1 533.4L615.2 530.3L618.2 525.4L607.6 519.7L607.5 513.6L613.8 507.2L614.1 502.8L617 499.9L617 494.9L614 490.7L616 487L621.6 480.6L620.2 477.4L621 473.3L620.2 468.5L617.9 470.8L615.6 468.5L611 467.5L610 463.3L612 461.4L611.6 456.8L609.9 453.2L607.5 450.8L605.1 450.8L602.9 447L604.7 445.6L604.7 442L603.3 439.6L603.3 437.6L606 435.2L604.3 431.6L599.9 429.1L599.9 426.3L598.1 424.5L599.8 421.6L599.2 418L597.3 416L597.3 412.8L600.1 413.4L600.9 411L603 408.9L604.3 405.1L602.7 402.2L604.2 402.2L605.3 399.3L603.4 394.6L603.4 391.5L600.3 390.9L600.4 387L598.1 389.3L596.9 388.1L594.5 390.2L593.2 388.9L592.7 386.3L588.9 385.8L584.2 379.4L584 375.8L590.5 370.1L592 367.7L596 367.7L596.4 356.1L592.1 353.7L590.8 351.3L590 352.4L588.8 349.7L591.6 347L595.3 346.4L594.9 344.3L596.8 342.4L596.1 339.8L590.9 337.9L588.3 334L586.5 334L586.3 331.7L590.2 332.5L593.5 332L596.2 334.6L601.3 337.4L599.9 341.4L604.7 346.1L610 346.1L610.8 343L608.7 340L608.9 337.2L605.1 335.8L600.7 329.6L603.7 320.9L602.1 319.3L601.1 314.3L605.1 310.8L614.4 310.8L619.2 312.6L619.2 311.4L626.9 311.4L632 309.2L635.8 309.2L637.8 307.2L635.8 304.2L633.4 303.4L631.4 301.4L634.3 298.7L635.2 300.6L637.6 300L636 298.3L637.1 295.8L635.4 294.1L640.2 289.1L637.4 288.9L637.2 286L642.7 286.2L644.9 281.6L650.4 279.5L652.4 277.4L659.9 276.3L661.8 274.4L667.1 272.9L668.3 271.5L664.7 270.3L666.7 268.4L676.2 266.6L677.2 264.4L680.8 263.8L678.9 267.4L678.9 270.2L681.4 267.8L687.5 268L688.1 264.8L692.1 264L696 264.8L690.7 258.4L695 258.4L701 257.1L700.6 253.7L699 252.5L699 247.7L700 244.5L703 237.2L709.7 231.2L713.7 233.6L716.6 233.2L717.5 237.3L711.9 243.8L718.2 244.1L719.4 242.9L723.2 242.9L726.2 245.7L723.6 248.3L723.8 250.2L728.9 252.3L729.9 248.9L728.1 247.1L732.5 244.8L736.5 244.8L740.5 241.9L742.8 244.2L745.9 242.7L748.2 245L750.1 248.9L752.5 250.9L753.9 249.3L758.7 254.1L758.3 258.3L754.3 257.5L759.9 261.2L762.3 265.5L760 267.7L760 271.7L756.2 278.3L749.9 285.4L748.8 293L745.8 295.9L744.6 302.1L739.8 303.3L738.3 307.6L735.1 311L733.3 319.7L736.9 318.1L736.1 314.2L739.6 312L745.4 310.7L747 307.4L750.3 304.6L753.5 303.4L755.4 299.8L753.9 298.3L751.5 298.1L751.5 293.3L756.9 293.1L757.4 296.6L759 297.9L757.2 301.2L761.6 307.9L760.9 311.9L762.3 314.8L766.3 316.3L766.3 318.4L774.2 324.8L774.2 329.7L777 335L780.1 335L780.4 339.1L778.8 339.1L778 341.8L770.9 347.9L771.1 355L768.1 356.1L767.1 359.9L769.3 362.2L769.3 365.4L768.1 368.1L764.1 366.9L761.1 367.8L756.8 373.9L752.7 375.6Z"},{a:"magadanskaya_obl",g:0,d:"M1145.4 245.2L1147.8 247.7L1147.8 254.1L1149.8 258.8L1150.2 266.4L1148.8 270.9L1147.3 266.9L1143.7 265.1L1143.7 270.1L1138.7 265.1L1137.2 261.8L1131.6 256.6L1133.2 261L1131.6 265.7L1126.2 265.7L1126.2 268.9L1124.5 275.5L1122.3 278L1122.5 286.8L1126.1 289.2L1125.5 294.7L1129 300.3L1130.1 314.1L1133.4 317.3L1133.4 320.9L1136.2 323.7L1138.7 323.3L1142.7 319.5L1145.7 319.5L1145.5 323.3L1142.3 324.3L1142.3 329.6L1136.4 330.6L1137.8 337.6L1137.2 340.6L1133.4 342.2L1133.4 346.3L1132 350.1L1128.2 350.6L1128.2 349.5L1126.4 348.5L1127.2 343.4L1130.5 342.3L1129 340.8L1121.7 342.8L1121.7 344.6L1116.1 347.1L1113.4 350.5L1110.2 351.3L1107.6 353.9L1106.6 356.9L1107.6 360.7L1109.8 362.8L1107.2 365.5L1103.1 364L1104.3 368.2L1098.5 373.9L1097.6 370.8L1093.3 366.4L1090.9 366.4L1089.1 368.1L1086.7 366.9L1083.3 366.8L1080.3 370.3L1077.7 370.5L1075.4 367.2L1075.4 362.7L1079.1 360.6L1076.2 356.6L1076.2 353.6L1066.4 348.6L1058.8 348.2L1054.8 352.9L1051.6 352.8L1052.2 349.1L1049.3 346.1L1048.5 343.8L1045.9 341.1L1041.2 338.7L1036.8 331.5L1036.8 329.1L1035.2 328.3L1035.9 324.4L1037.7 322.5L1035 320.9L1035.5 317.4L1040.7 315.3L1040.7 313.5L1044.7 313.6L1044.3 309.1L1041.3 308.3L1039.3 305.7L1041.8 303.3L1044.3 303.3L1044.3 300.2L1046.8 298.4L1046.8 296.2L1049.9 295.5L1051.7 297.7L1054.3 297.3L1055.7 294.5L1054.8 292L1058.4 284.8L1061.1 284.3L1059.8 278.3L1053.4 273.3L1053.2 265.8L1050.2 264.3L1048.1 261.4L1048.1 258.1L1050.5 257.6L1049.4 254.4L1046 253.4L1046.7 250.4L1050.1 249L1050.1 245.6L1051.7 244L1055.6 244L1055.9 239.9L1060.9 239.9L1062.8 237.9L1061.7 233.8L1063.4 230.4L1061 226.6L1065.5 224.7L1069.9 230.2L1073.2 230.2L1077.2 228.7L1078.4 226.2L1082.5 227.1L1087.2 226.6L1091.4 220.8L1097.7 221.8L1104.3 214.1L1109.3 214.6L1109.4 216.7L1110.7 217.9L1109.7 220.7L1114.5 222.8L1115.1 225.8L1119.9 224.9L1121.3 228.4L1124.6 229.8L1124.8 232.5L1127.2 234.9L1133.5 234.1L1134.1 236.5L1136.4 236.5L1138 238.4L1136.8 242.7L1138.6 242.7L1139.9 240.7L1141.3 242L1141.3 244.7Z"},{a:"nijegorodckaya_obl",g:0,d:"M286 478.6L283.6 481L279.3 478.5L276 479.2L270.8 485.6L265.4 482.3L262.9 484.8L258.8 484.8L259.2 489.1L257.1 491.2L259 494.7L253.3 498L253.3 502.9L249.6 506L247.9 508.9L245.8 508.9L244.4 507.4L244.9 505L241.6 505.2L240.6 506.2L235.8 506.3L234.3 508.7L231.1 507.8L230.1 504.6L227.6 502.1L227.6 498.3L225.7 496.4L224.8 493.6L221.1 493.6L219 491.4L218.3 487.7L215 485.1L215 481.5L217.3 479.2L220.6 478.5L223 476.1L236.5 473.4L239 470.8L240 466.7L242.3 464.4L245.1 467.2L249.1 467.2L250.7 463.2L259.3 464.2L265.4 462.7L267.7 460.4L271.2 460.4L272.6 463.7L274.7 465.9L278.5 465.9L284 470.3L289.1 475.5Z"},{a:"demo_region",g:0,d:"M190.4 441.7L189.2 442.8L189.6 443.9L188.4 445.7L186.5 445.4L183.5 447.4L179 445.5L180.8 449.3L179.3 452L183.9 450.4L185.7 451.6L188.1 451.4L189.5 449.9L191.1 451.5L193.8 451.5L193.4 449.4L196.2 446.3L192.9 444.1L192.2 441.2Z"},{a:"bashkortostan_res",g:0,d:"M307.8 548.1L307.8 549.9L309.1 551.2L305 555.3L302.8 555.3L300.6 559.5L298.2 560.4L299.3 562.3L299.1 567.4L300.6 568.9L299.5 574.4L304.3 578.4L306 582.8L306 587.1L307.3 589.9L305.4 598.3L307.7 599.6L309.8 597.6L313.1 597.6L314.3 599.7L313.1 602.7L309.9 604.1L310.6 605.6L312.7 606.1L312.1 610L310.9 611.3L311.5 614.3L313.4 614.3L313.8 616L316.2 618.4L320.3 615.5L322.4 616.5L323.2 618.5L325.3 620.1L327.8 620.8L330.3 618.9L333.2 612.8L336.4 611.4L336.9 608.5L339.6 603.6L341.7 603.6L341.7 600.1L344.3 596.6L344.3 594.4L348.4 590.3L351.4 589.3L351.4 587.9L354.7 587.6L356.1 589.5L358.5 589.5L358.5 585.6L357.1 581.3L352.2 579.8L350.1 581.2L345.2 580.7L342.7 576.7L342.1 571.3L340.2 569.4L339.4 565.6L343.7 562.4L346.7 563.3L352.1 567.1L352.1 569.8L356.2 571.3L358.9 568.7L363.4 567.6L363.4 565.2L366.7 557.8L365.9 554.4L363.4 557L361 553.5L358.2 553.5L353.6 550.2L351 546.7L348.8 547.7L346.3 546.8L344.7 541.4L341.5 540.8L339.7 537.2L335.7 537.2L331.6 533.9L331.6 531.6L329.1 530.6L327 532.7L319.3 534.9L318.1 536.2L319.7 538.7L319.7 541.4L315.6 544.5L312.7 544.5L310.3 545.6L309.2 544.4L307.1 545.5Z"},{a:"belarus",g:1,d:"M47 442.9L47.5 445.2L46 447L49.5 449.3L47.8 451.1L48.6 454L49.1 454.6L50.8 453.1L53.7 455.3L56.4 455.4L57.5 457.1L58.9 457.2L59.2 458.3L57.4 459.1L59.2 461.7L58.9 462.6L64.7 466.3L64.9 469.6L65.9 470.6L65.1 472.4L65.6 479.1L62.5 480.2L62.5 478.8L61.3 478.6L60.6 476.7L56.8 477.3L45.9 475L33.9 475.2L28.6 477.2L24 477.8L22.7 481.3L19.5 484.4L16.3 483.5L14.8 484L14.7 486.4L13.5 483.5L14.7 476.2L14 474.3L12.2 473.6L11.8 472.4L7.8 471.5L7.3 470.5L9.8 465.5L15.7 461.4L16.2 459.1L19.2 458.2L24.4 458.9L24.5 456.2L25.5 455.1L24.8 454.6L25.7 454L27.8 454.4L29 453.6L29.5 454.9L30.8 454.6L31.2 456.3L33.4 455.3L34.4 455.8L33.9 453.9L36.7 451.3L37.4 448.9L36.6 448.2L37.2 447.3L36.8 446.2L38.2 443.2ZM112.8 441.8L111.5 444.3L116.1 448.8L116.1 450.6L117.6 451.7L118.6 455.2L121.5 458.5L123.3 462.7L121.5 471L119.7 472.8L112 474.6L110.8 476.9L108.4 478.7L106.6 483.5L103.5 482.1L102.8 480.1L100.4 478.6L96.3 480.2L93.7 479.1L91.7 481.6L89.8 482.2L87.2 477.4L86.2 476.9L82.7 479.3L82 482.2L80.7 481.3L80 479.1L78.1 478.9L76.6 480L75 477.6L73.1 479.8L69.8 478.9L68.6 482.2L67.9 481.7L68.1 479.6L65.6 479.1L65.1 472.4L65.9 470.6L64.9 469.6L64.7 466.3L60.9 463.6L62.3 460.1L64.8 459.5L65.1 460.8L66.4 461.4L69.5 461L69.9 459.3L71.8 460.2L74.6 459.7L75.8 455.2L80.4 453.9L80 453L82.1 452L82.1 450.3L83.6 450.1L84.6 448.4L87 449L87.5 448.1L88.2 448.6L91.7 447.7L90.2 444.5L91.8 443.6L91.9 438.7L94.4 438.7L97.2 440.8L100.8 438.6L103.4 439.3L107.5 438.3L109.3 440.4L109.3 441.9ZM107.5 412.3L109.9 417.2L116.8 420.5L117.2 422.5L116.3 426.4L120.7 425.6L123.5 426.5L125.9 427.4L126.2 428.4L128.6 428.7L131.6 431.7L129.2 440L120.3 441.8L118.5 441.4L117.8 439.8L115.6 439.5L113.3 440L112.8 441.8L110.9 442.3L109.2 441.8L109.3 440.4L107.5 438.3L103.4 439.3L100.8 438.6L97.2 440.8L94.4 438.7L91.9 438.7L91.8 443.6L90.2 444.5L91.7 447.7L88.3 448.6L87.5 448.1L87 449L84.6 448.4L83.6 450.1L82.1 450.3L82.1 452L80 453L80.4 453.9L78.5 454.7L75.9 455.2L73.7 453.8L76.1 447.8L75.6 444.9L74.3 445.2L73.6 444L71.6 444.3L69.6 442.4L73.2 442.5L74.3 441.8L73 440.5L73.3 438L75.4 436.3L75.8 434.5L79.1 434.7L80.4 436.2L80.2 434.9L81.6 434.5L82.1 432.7L83.5 432.8L86.2 430.9L85.7 430.4L86.7 429.3L85.1 428.9L85.6 428.3L84.4 425.2L85.3 423.5L85.6 420.6L84.9 419.6L85.7 418.5L86.7 417.5L89.8 417.4L90.1 416.6L92.8 417.9L93.4 415.5L94.5 416.3L96.2 415.2L95.8 416.7L97.7 415.8L99.2 416.9L101.1 413.8L103.5 413.9L104.3 413.1L105.9 413.6ZM107.5 412.3L105.9 413.6L104.3 413.1L103.5 413.9L101.1 413.8L99.2 416.9L97.6 415.8L95.8 416.7L96.2 415.2L94.5 416.3L93.5 415.5L92.8 417.9L90 416.6L89.8 417.4L86.7 417.5L84.4 419.8L84.8 410.9L82.6 412L80.3 410.5L79.1 411.6L77 411.5L76.7 413.1L74.3 412.7L73.9 411.1L72.8 411L71.7 411.5L70.8 413.8L68.4 411.7L64.3 413L63.9 412.2L62.3 412.6L61 410.2L58.9 409.7L57.3 407.7L56 407.8L54.8 405.1L52.9 405.1L52.4 406.3L50.3 406L48.1 406.9L43.5 406.5L42.3 407.9L40.7 406.5L41.6 403L46.1 403L46.6 400.8L48.3 399.3L43.5 398.2L45 389.9L47.6 389.2L49.4 386.1L51.6 385.8L53.2 386.7L54.2 385.6L57.5 386.1L57.9 383L61.1 378.3L63.4 376.9L66.3 379.4L67.2 378.2L70.1 377.9L72 381.1L73.4 381.2L75.8 378.9L80.7 380.2L81.5 381.1L80.6 384.5L82.5 386.3L84.9 384L86.5 383.8L87.7 382L90.3 382.2L91.5 381.3L95.1 382.4L99.2 386.7L101 386.4L101.9 391.3L100.5 393.8L103 396.4L103.9 399.6L102.7 399.7L103.1 400.8L101.6 402L101.2 405L106.9 408.5L105.9 411.6ZM43.2 407.4L43.3 409.5L46.1 411.6L48.4 415.3L47.9 416.5L47.2 416.2L47.7 418.2L46.2 422.4L41.7 424.7L41.4 426.1L42.7 426.1L43.2 428.2L44.9 427.6L46.4 428.7L43.9 432.8L45.2 433.4L44.8 435.1L47.8 437.1L49.5 441.8L45.7 443.3L38.2 443.2L36.8 446.2L37.2 447.3L36.6 448.2L37.4 448.9L36.7 451.3L33.9 453.9L34.4 455.8L33.4 455.3L31.2 456.3L30.8 454.6L29.5 454.9L29 453.6L27.8 454.4L25.8 454L24.8 454.6L25.5 455.1L24.5 456.2L24.4 458.9L19.2 458.2L16.2 459.1L15 450.8L10 441.1L7.9 433.9L9.9 434.6L16.9 432.6L18.1 433.9L19.7 433.9L22.2 431.7L25.2 431.4L25 427.8L28.3 427.5L29.8 424.5L31.9 424.5L33 423.2L34.4 424.6L33.7 424.9L34.1 426.6L37 426.3L37.4 424.2L36 422.4L33.8 422.7L34.7 418.3L36.1 416.8L35.4 412.3L35.9 409.9L36.9 408.2L40.7 406.5L42.2 407.8ZM84.9 419.6L85.6 420.7L84.4 425.2L85.6 428.3L85.1 428.9L86.7 429.3L85.7 430.4L86.2 430.9L83.5 432.8L82.1 432.7L81.6 434.5L80.2 434.9L80.4 436.2L79.1 434.7L75.8 434.5L75.4 436.3L73.3 438L73 440.5L74.3 441.8L73.2 442.5L69.6 442.4L71.6 444.3L73.6 444L74.3 445.2L75.6 444.9L75.6 449.8L73.4 453.5L75.9 455.2L75.2 456.3L75.4 458.8L72 460.2L69.9 459.3L69.5 461L66.4 461.4L63.9 459.4L61.5 461.1L60.9 463.6L59.1 462.8L57.4 459.1L59.2 458.3L58.9 457.2L57.5 457.1L56.4 455.4L53.7 455.3L50.8 453.1L49 454.6L47.8 451.1L49.5 449.3L46 447L47.5 445.2L47 442.9L49.5 441.8L47.8 437.1L44.8 435.1L45.2 433.4L43.9 432.8L46.4 428.7L44.9 427.6L43.2 428.2L42.7 426.1L41.4 426L41.7 424.7L46.2 422.4L47.7 418.2L47.2 416.2L47.9 416.5L48.4 415.3L46.1 411.6L43.2 409.3L43.3 406.7L51.5 406.5L52.6 406.3L52.9 405.1L54.8 405.1L56 407.8L57.3 407.7L58.9 409.7L61 410.2L62.3 412.6L63.9 412.2L64.3 413L68.4 411.7L70.8 413.8L71.7 411.5L72.8 411L73.9 411.1L74.3 412.7L76.7 413.1L77 411.5L79.1 411.6L80.3 410.5L82.6 412L84.8 410.9L84 417.1L84.6 417.9L84.1 419.5ZM64.7 426.5L59.1 427.5L59.2 431.1L61.5 432.1L64.7 431.2L64.2 429ZM64.7 426.5L64.2 429L64.7 431.2L61.5 432.1L59.2 431.1L59.1 427.5Z"},{a:"ingushetia",g:0,d:"M125.7 657L127.2 658.5L130.5 658.5L135.6 664.6L139.7 664.9L140 669.5L134.3 672.1L130.9 676.4L129.7 681L126.4 679.1L124.3 680.7L121 680.4L118.8 682.1L115.4 682.5L116.6 679.1L113.6 675.9L116.6 673.8L119 670.1L121.7 662.9L118.5 660.5L117.1 657.9L121.2 658L123.2 657.3L124.3 655.7L125.7 655.6Z"},{a:"kalmykiya",g:0,d:"M178.6 615.7L174.3 615.5L172.3 613L172 609.2L173.1 602.9L170.8 601.3L169.7 597.4L166.1 596.6L164 594.5L164 592L162.1 591.3L160.7 595.2L158.7 596L156.7 594L154.2 594.9L152.1 592.8L148.6 596L148.6 600.3L151.1 600.5L154 598.9L154 601.8L152 605.9L147.9 608.8L143.4 608.8L139.3 613.2L136.9 612.6L135.9 613.5L132.3 611.2L130.9 605.3L128.4 604.6L126.5 602.7L125.5 597.3L123.2 597.3L123.2 599.2L121.8 600.7L118.2 600.7L116.2 599.3L113.7 601.3L115.9 602.4L116.8 605L120.5 604.4L121.4 607L122.9 608.6L126.5 608L128.7 609L129.1 611.8L133.5 618.4L134.8 622L133.4 624.6L138.4 631.5L138.4 633.9L140.5 636L141.1 639L142.8 641.5L142.8 646.1L146.8 650.1L149 650.8L149.9 653.4L149.7 656.8L152.1 657.5L156.2 656.3L160 656.3L163.4 652.3L166.2 651.1L166.2 648.4L164 646.9L161.3 646.8L160.7 645.2L167.2 640.7L165.9 635.2L164.5 633.2L166.1 631.7L168.3 632.6L168.7 634.1L170.1 634.1L170.5 631.6L174.6 632L175.9 628.8L173.9 626.8L175.3 621.8L177.6 620.5Z"},{a:"res_mariy_el",g:0,d:"M259 494.7L257.1 491.2L259.2 489.1L258.8 484.8L262.9 484.8L265.4 482.3L270.8 485.6L273.1 489.1L276.2 491.2L279.9 489.1L282.1 491.4L283.5 488.9L286.8 490.9L291.1 491.7L292.5 496.4L295.8 498.3L295.8 504.6L296.9 507.6L293.4 509.5L291 507L286.6 507L284.8 505.2L280.2 507.9L273.8 509.7L271.5 505.5L272.6 502.3L270.3 500.1L269.8 496.4L262.5 496.4Z"},{a:"uzbek",g:3,d:"M321.3 755.2L321.8 759.6L324.9 762.7L309.3 776.6L307 780.9L307 785.8L302.5 786.9L305 806.7L300.5 806.9L298.1 797.3L294.7 794.5L292.1 795.8L291.3 795.1L291 792.9L287.3 785.2L287.3 782.3L286.1 781.3L286.5 776.6L284.8 775.2L282.4 775.4L281.6 776.9L279.4 773.9L280.9 773.2L282 770.4L283.1 769.9L281.9 766.5L275.9 764.2L274.5 762.4L274.4 757.7L271.3 755.7L269.5 748.9L267.6 751.4L264.2 749.1L261.9 749.6L263.4 752.6L263.5 758.5L262.4 758.1L262.8 754.7L259.6 751.6L257.3 752.3L256.9 754L253.9 756.9L251.2 756.4L251.5 754L249.9 751L247 751.1L241.6 757.5L239.5 758L236.8 766.5L237.7 769.3L235 770.6L221.7 763.2L256.7 686.3L266.2 685.9L274.1 687.2L278 688.7L295.3 690.6L303 704.9L295.8 711.9L295.6 714.9L298.1 722.8L294.8 726.4L298.1 727.4L300.4 727L301.5 724.6L302.7 725.1L304.1 723.5L305.1 719.1L310.1 718.1L316.7 730.4L316.3 735.6ZM358.7 825.5L356.4 825.9L355.6 828.4L356.8 830L356.4 832L352.1 835.6L351.8 832.9L350 833L348.1 832L345.4 836.7L343.4 838.5L344 839.4L342.4 840L339.1 839L335.9 835.2L333.3 838.7L331.6 837.5L329.1 837.7L329.5 839.3L328.1 842.2L328.1 844.4L326.4 844.2L326.3 839.5L323.9 837.5L323 834L328.8 831.4L329.4 828.2L332.8 830L335.6 827.5L336.7 828L338.4 825.2L333 822.3L332.5 821.3L333 817.9L328.9 817.6L327.4 819L324.3 817.1L324.1 813.6L320.3 816L318.5 815.9L318.4 814.3L315.8 810.3L311.9 806L310.6 797.1L309.6 796.6L303.8 797.8L302 787.1L302.7 786.1L306.7 785.5L306.5 781.4L310.3 775.2L320.2 766.6L313.9 754.9L318.5 755.6L325.5 759.3L334.1 761.6L335.9 765.2L348.4 772.3L355.8 772.1L357.7 779.2L359.8 782.6L359.9 791.3L364.5 791.1L355.9 807.3L361.9 810.1L358.2 824.4Z"},{a:"ryzanskaya_obl",g:0,d:"M209.9 474.1L210.4 476.7L212.5 477.3L215 481.5L215 485.1L218.3 487.7L219 491.4L217 493.3L214.6 493.9L211.6 497L209.3 497L209.3 498.6L205.3 501.9L201.1 498.6L199.3 498.7L196.9 496.5L194.7 499L191.1 498.5L189.8 495.3L186.2 494.1L183.3 494.4L182.5 489.1L179.8 486.4L177.4 488.1L176.1 486L177.1 484L176.1 482.4L180.3 477.8L180.3 475.4L181.9 472.7L184.9 472.2L185.4 470.1L187.8 469.6L188.6 470.4L192.2 470.2L193.3 469.2L198.2 470.4L201.1 469L205.8 469.2L207.7 470.8L206.9 473.1Z"},{a:"saint_petersburg",g:0,d:"M193.1 328.2L190.5 325.3L208.7 325.3L208.7 331.1L218.3 360.2L223 362.3L225.8 367.6L228 375.9L225.1 381.9L222.5 385.2L220 385.5L218.8 387.7L215 387.1L212.9 389.2L211.3 383.3L207.5 380.9L208.7 378.4L208.7 376.1L206.2 375L205.9 372.6L203 372.4L201.3 374.1L199.2 371.4L199.8 366.2L198.1 365.8L196 363.8L192.1 365.9L189.1 364.7L181.3 364.4L179.9 361.6L176.8 363.8L174.2 363.6L173.4 359.7L174.5 356.1L173 350.4L170.5 347.8L171.7 345.1L169.3 342.3L173.3 339.9L178.6 341.1L179.4 338.2L181.2 336.4L184.6 338L187.4 340.9L191.7 342.3L193.3 345.9L191.7 351.3L193.1 351L194.9 352.2L198.3 350.9L199.2 346.7L198.7 346L197.3 347.5L196.9 341.7L193.3 338.5L193.3 331.8L197.5 330Z"},{a:"smolenskaya_obl",g:0,d:"M160.4 441.6L162.6 439.9L169 439.1L173.1 434.2L176.7 432.7L177.7 429.5L171.2 420.9L171.2 418.8L167.8 417.9L164.8 418.8L160.8 417.8L153.7 411.9L153 407.9L150.3 406.4L147.3 402L144 402.3L140.2 405.4L138.8 408.4L134.8 409.6L131.1 419.1L129.9 423.9L130.1 427.3L128.1 428.7L131.1 431.6L128.9 440L131.9 441.6L131.9 445L135.7 440L138.3 440.2L144 438.1L146.8 435.2L149.5 435.2L151.5 437.2L152.1 439.6L155 439.9L155.9 438.9Z"},{a:"tumenskaya_obl",g:0,d:"M439.6 550.4L438.7 544.4L439.8 540.6L442.6 542.8L446.8 542.8L449.9 541.9L449.9 539.2L451.4 537.8L456.9 539.2L459.1 537L465 537L466.7 535.3L473.2 533L474.8 531.4L474.5 528.2L476.8 528.2L484.5 534.3L491.3 535.4L494.5 538.5L499.4 546.8L499.4 550.4L503.4 551L503.4 554.4L505.4 556.4L508.7 557.6L510.7 559.5L514.2 559.5L516.8 561.7L520 561.7L515 567.5L511.1 569.3L506.3 569.3L500 566.6L497.9 568.6L494.6 568.6L489.9 565.9L483.8 564L483.8 561.6L485.7 559.6L482.6 556.5L479.6 558.6L475.4 564L475.1 567.1L476.5 571.1L473.4 572.6L473.4 574.8L476 576.2L478.9 580.3L481.8 582L481.8 584.6L480.4 586.1L476.6 586.7L471.6 591.7L470.8 597.3L468.8 599.4L467.1 599.7L467.1 602.4L464 606.7L464 609.1L459.5 615L454.8 616.2L449.4 611.4L445.4 602.7L444.8 596.8L436.9 591.9L437.6 588.2L434.9 587.8L433.7 585.2L430.2 585.2L427.9 583L424.9 582.4L424.9 577.9L422.5 577.1L419.1 572.2L421.4 568.1L423.9 566.2L422.8 562.6L424.4 561.1L423.6 556.7L427 553.3L430 554.1L432.3 551.7L435 552.7Z"},{a:"hanty_mansiyskiy",g:0,d:"M456.7 415L456.3 421.5L457.1 426.9L455.6 431.7L451.9 435.4L461 444.6L466.4 443.4L470.5 445.2L474.7 443.4L479.3 445.8L483.7 449.6L480.2 453.1L483.2 456.5L488.6 457.5L491.3 454.7L494.3 457.7L496.5 455.5L501.8 455.5L506.6 460.3L507.7 469.1L512.1 473.6L511.2 477.5L512.5 481.5L522.8 480.7L525.8 485.5L529.2 485.5L533.1 489.6L536.5 488.8L541.4 490.1L544.5 493.3L546.4 491.4L551.8 493.6L550.4 497.4L554.5 499.6L557.7 502.7L572 502.7L573.5 500L581.3 495.2L582.9 499.4L587 504.6L588.8 502.7L594.6 504.5L597.6 509.5L603.3 508.5L607.5 513.7L607.5 519.8L618.1 525.5L615.2 530.3L608.1 533.4L603.6 537.9L596.2 532.5L588.4 535.8L587 540.7L581.7 538L577.9 539L573.4 534.4L568.5 536.3L562.1 535.6L560.4 533L553.6 533L548.8 530.9L542.5 531.9L537.7 542.3L538.1 548.5L531.5 550.3L526.1 554.2L525.5 558.4L519.9 561.7L516.6 561.7L514.1 559.5L510.6 559.5L508.6 557.5L505.3 556.4L503.3 554.4L503.3 551L499.3 550.4L499.3 546.8L494.4 538.5L491.3 535.4L484.5 534.3L476.8 528.2L474.6 528.2L474.8 531.4L473.2 533L466.8 535.3L465 537L459.1 537L456.9 539.2L451.4 537.8L449.9 539.2L449.9 541.9L442.6 542.8L437.6 538.4L437.6 533.9L438.8 531.6L436.5 529.3L434.3 529.3L434.1 526.1L431.8 523.2L428.5 521.4L427.6 516.9L430 514.5L430.3 511.8L430 510.5L427.4 508L428.5 503.9L427.6 496.8L429.9 493.5L429.6 488.8L427.3 486.4L424.4 481L413.7 470.8L413.7 468.4L410.9 466.6L411.6 463.1L416.4 458.3L416.4 455.6L418.1 452.5L417.3 449.1L420 444L424 441.5L424.5 437.9L429.2 434.9L428.5 430.6L430.3 427.2L437.4 420L439.9 420.9L439.9 424.1L443.4 423.6L452.9 415.6Z"},{a:"demo_chekhov",g:0,d:"M204.5 457.7L203.5 453.2L201.7 452.4L200.7 449.8L203 448.1L202.8 445.5L204.4 443.9L205.2 441.3L207.4 440.3L206.8 437.9L208.2 436.2L203 433.9L199.6 433.9L197.6 431.8L194.5 431.8L190.3 429.2L187.3 429.2L187 427.1L185.9 427L185.9 424.3L182.9 425.5L181.3 427.8L179 427.8L176.7 432.7L173.1 434.2L169 439L171.8 439.8L175.1 444.6L178.3 444.6L180.8 449.1L178.3 453.3L178.3 456.3L180.1 459.2L182.5 459.7L181.8 472.6L184.9 472.2L185.3 470L187.7 469.5L188.5 470.3L192.1 470.2L193.1 469.1L198 470.3L201 469L205.6 469.2L205.6 466.3L206.9 465.7L207.8 459.9ZM194.7 447.6L193.4 449.4L193.9 451.5L191.2 451.5L189.6 449.9L188.2 451.3L186.2 451.4L187 445.5L188.4 445.7L189.7 443.9L189.2 442.8L190.5 441.7L192.2 441.2L192.9 444.1L196.2 446.2Z"},{a:"chcenskaya",g:0,d:"M114.5 658.9L117.1 657.9L118.5 660.5L121.7 662.9L119 670.1L116.6 673.8L113.6 675.9L112.7 672.4L109.3 672L111.2 668.8L114.2 668.8L113.6 663.6Z"},{a:"yamalo_nemeckiy",g:0,d:"M568.9 314.4L567.9 316.7L569.4 318L571 316ZM552.3 302.1L549.6 302.7L547.6 304.1L548.4 305.7L546.9 307.7L547.3 309L550.5 309.9L553.6 308.4L555.4 308.6L555.4 306.8L552.5 306.1L553.9 304.5ZM491.7 384.9L492 382.7L493.6 381.9L494.5 379.7L496.4 379.7L496.4 373L494.9 372.5L492.5 369.2L497.3 363.7L498.8 366.8L503.5 371.5L510 381L510 385L512.8 389.4L516.8 387L516.8 382.9L521.3 378.7L518.1 377.7L516 372.6L516.8 367L513 364.4L510.9 360L516.8 356.2L517.8 348.2L519.6 345.8L519.6 342.9L517 342.1L518.4 338.1L520.5 335.3L528.8 331.9L533.6 327L540.4 311.7L544.1 309.7L546.5 313.1L551.3 313.1L553.6 315.5L557.8 315.5L559.6 322.2L557.6 324.3L556.7 331.5L551.1 337.1L549.5 342.3L552.9 345.3L550.7 357.4L546.7 363.3L545.3 372L541.6 383.3L543.1 388.5L546.5 392L545.9 395.2L541.6 398.6L540.8 405.9L536.4 407.1L531.3 412.2L528.3 416.6L525.5 418.2L520.6 417.2L517.6 419.2L512.2 415L509.3 414L509.3 417.8L512.2 422.4L519.2 426.5L522.5 426.3L524.9 429.7L528.5 429.7L529.1 425.8L529.9 424.9L533.8 424.2L535 423L540 421.6L543.9 419.4L543.9 415.2L551.3 407.9L552.5 403.1L551.1 395.2L556.4 389.8L565.1 389.2L570.7 401.1L567.5 404.3L567.7 412.1L571.7 416L576.2 417L576.2 414.2L571.8 412.9L570.1 411.2L569.7 405.3L572.9 404.3L574.1 401.7L572.9 397.9L574.3 394.8L572.3 390.8L568.1 386.8L563.3 385L560.5 382.3L558.2 384.6L555.2 386L553.7 383.9L550.1 383.9L549.5 380.1L551.9 377.7L551.3 371.4L554 367L555.8 361.8L559.8 357.9L557.2 349.7L557.7 345.6L554.8 342.8L563 334.6L567.1 334.6L571.1 326.7L569.7 323.3L571.1 320.3L574.3 320.3L572.5 335.4L568.9 339L568.9 347.5L575.4 352.7L578.5 350.8L584.9 357.1L583.7 351.6L581.4 349.3L577.8 347.5L577.8 346L574.9 343L573.5 338.6L577.6 335.8L582.8 341L585.2 338.8L584.1 333.8L586.4 331.6L586.6 333.9L588.4 333.9L590.7 337.6L596.2 339.8L596.9 342.4L595 344.3L595.4 346.3L591.6 346.9L588.9 349.7L590.1 352.3L591 351.4L592.2 353.7L596.5 356.1L596.1 367.7L592.1 367.7L590.6 370.1L584.1 375.8L584.3 379.4L589 385.8L592.8 386.4L593.3 389L594.6 390.2L597 388.2L598.2 389.3L600.5 387.1L600.4 390.9L603.5 391.5L603.5 394.6L605.4 399.1L604.3 402L602.8 402L604.4 405L603.1 408.9L601 411L600.2 413.4L597.5 412.8L597.4 416L599.3 417.9L600 421.5L598.3 424.5L600 426.2L600 429.1L604.4 431.7L606.1 435.2L603.4 437.6L603.4 439.6L604.8 442L604.8 445.6L603 447L605.2 450.9L607.6 450.9L610 453.3L611.7 456.9L612.1 461.5L610.2 463.5L611.1 467.6L615.7 468.6L618 470.9L620.3 468.6L621.1 473.4L620.3 477.5L621.7 480.7L616.1 487.1L614.1 490.8L617.1 495L617.1 500L614.2 502.9L613.9 507.3L607.6 513.7L603.4 508.5L597.6 509.5L594.7 504.5L588.9 502.7L587 504.6L583 499.4L581.4 495.2L573.7 500L572.1 502.7L557.8 502.7L554.6 499.6L550.5 497.4L551.9 493.6L546.5 491.4L544.6 493.3L541.5 490.1L536.6 488.8L533.3 489.6L529.3 485.5L525.9 485.5L523 480.7L512.7 481.5L511.3 477.5L512.3 473.6L507.8 469.1L506.7 460.3L501.9 455.5L496.6 455.5L494.4 457.7L491.4 454.7L488.7 457.5L483.3 456.5L480.3 453.1L483.8 449.6L479.3 445.8L474.8 443.4L470.6 445.2L466.5 443.4L461.1 444.6L452 435.5L455.7 431.7L457.2 426.9L456.4 421.5L456.8 415L461.9 415.2L461.9 410.8L468.2 407.2L474.6 405.8L481.3 405.8L482.7 401.5L486.5 401.5L490 397.9L494.8 395.5L491.7 392.4L495.4 390.9L495.4 388.4L491.4 386.4Z"},{a:"amurskaya_obl",g:0,d:"M1084.9 615.9L1082.6 618.2L1074.3 616L1063.2 616.8L1061.1 619L1055.1 621.2L1049.2 620L1046.7 615.1L1038.6 607.3L1036.7 605.7L1031.9 604.9L1029.9 600.1L1022.2 593.4L1017.9 592.2L1016.3 588.1L1012.3 586.3L1009.9 583.9L997.8 583.1L993.1 585.7L987.1 584.7L982.6 586.3L977.6 586.3L967.7 594.4L963.6 586.9L960.2 586.9L959.2 582.6L957.5 580.1L960.5 578.3L960.5 576.8L958.9 576.8L956.2 573.9L954 573.6L954.5 568.6L951.9 562.5L948.7 560.9L946.4 564.1L944 563.2L943.8 559.8L942.2 558.2L939.9 557.6L937.5 560L936.3 562.9L932.2 561.8L930.9 559.4L933.3 556.4L931.9 554.1L929.3 555L925.8 554.1L923.4 551.8L923.4 549.4L930.7 542.7L934.6 542.7L936.4 540.9L938.5 543.1L941.5 543.7L942.9 542.3L946.7 542.3L948.3 544.4L950.1 544.6L951.5 541.4L956.5 542.4L958.2 540.7L961.8 540L965.1 541.4L969.3 545.7L976.1 543.3L977.7 541.1L980.4 542.3L982.4 540.3L984.8 540.3L986.9 542.4L994.7 534.5L999 535.1L999 532.4L1004.4 530.4L1008.2 531.1L1012.2 528.6L1011.9 524.5L1018.3 520.7L1024.4 515.7L1026 516.6L1028.5 515.4L1030.7 512.6L1033.9 512.1L1036.6 509.3L1040.2 508.7L1043.8 510.7L1042.4 514.2L1042.6 516.7L1040 520.3L1040 526.4L1038.7 526.2L1037.6 528.9L1039.7 532.5L1039.7 535.2L1037.3 536.6L1035.9 539.9L1038.4 543L1043.3 543.7L1044.9 542.1L1048.1 541.1L1053.6 548.6L1056 546.5L1058.4 546.6L1062.1 541.2L1067.1 538.5L1066.3 534.7L1067.3 531.6L1071.2 530.9L1075.4 525.1L1079 524.7L1082.5 528.1L1083.5 534.1L1087.1 536.7L1085.7 541.6L1079.3 544L1075.8 543.9L1074.2 546.1L1078.2 550.1L1078.4 552.7L1074.8 556.7L1074.4 562.5L1071 565.6L1070.8 568.4L1068.1 571.7L1070.5 575.2L1068.6 578.6L1069.5 586.6L1071.6 588.7L1073.6 588.7L1075.8 592.1L1077.5 590.4L1081.8 590.8L1082.6 593.9L1086.3 596.7L1086.6 599.5L1090.5 601.6L1090.7 606.4L1088.7 607.1L1089.6 610.2L1088.7 612.6L1089.1 617Z"},{a:"chukotskiy",g:0,d:"M1184.7 154L1184.7 146.9L1183.3 140.5L1180 135.3L1181.4 133.8L1176.8 130.8L1178 129L1182.1 129L1184.7 123.4L1188.7 121.9L1188.7 117.7L1185.8 114.7L1184.3 111.3L1181.1 113.6L1179 111.9L1176.4 112.3L1174.3 114.3L1170.8 114.3L1169.8 116.2L1166.3 116.2L1166.3 113.6L1156.6 113.9L1152.9 118.3L1148.6 118.4L1146.3 120.2L1146.3 124L1143.7 125L1141.7 123.1L1144.9 119.3L1139.3 120.7L1140.7 117.5L1144.9 115.7L1147.9 115.7L1151 110.6L1148.6 100.3L1142.3 93.8L1140.5 95.7L1140.3 91.9L1133 93.1L1130.3 90.4L1130.3 87.7L1126.8 87.1L1129.8 85.1L1128.3 83.6L1128.6 81.7L1132.8 84.7L1136.5 84.7L1139.1 82.7L1141.7 84.7L1145 81.4L1145 76.4L1143.5 73.4L1146.9 68.4L1150.6 68.4L1153.6 69.6L1157.8 68.3L1159.9 63.5L1164.1 59L1168.6 58.6L1170.4 53.4L1167.1 52.4L1167.1 50.8L1171.2 50.8L1169.8 47.6L1169.8 45L1167.7 47.8L1165.5 48.4L1159.2 40.8L1159.2 42.9L1154.6 41.1L1152.4 43.3L1148.8 42.7L1153.4 39.7L1153.9 33.3L1149.2 34.4L1151.4 29.8L1146.9 25.6L1147.3 22.1L1142.3 24.4L1138.7 29.4L1132.6 31.2L1127.8 36.7L1127.4 40.3L1125.3 40.1L1125.3 41.8L1128.4 42.6L1124.7 45.2L1123.5 48.8L1132.6 50.2L1137.4 49.2L1137.4 51.6L1132.6 54.2L1129.9 56.8L1125.9 53.8L1121.3 55.2L1118.1 52L1111 55.6L1107.4 59.4L1100.7 61.4L1097.1 66.5L1092.1 68.5L1084.1 76.5L1073.9 81.6L1058.1 97.3L1056.5 103L1053.1 108L1051.9 111.6L1053.1 114.9L1050.4 114.9L1047.2 116.7L1046.8 120.9L1043.2 122.7L1042.2 128.6L1046.2 128.6L1047.4 131.4L1052.4 130.6L1061.3 134L1062.5 137.2L1061.5 140.3L1050 144.5L1045.4 144.5L1042.4 141.5L1045.3 138.7L1041.5 134.9L1037.3 140.9L1040 144.9L1039.3 147.3L1041.2 149.3L1040 154L1035.1 157.6L1035.1 161.6L1032.5 164.2L1029.5 164.2L1027.8 167.5L1027.8 174.1L1029.3 176.3L1038 178.4L1039 180.9L1042.6 182.3L1045.7 187.5L1041.6 190.6L1039.7 195.4L1039.7 199.3L1037 201.2L1037 205.3L1034.6 209L1036.2 212.9L1039.3 214.7L1039.3 219.3L1047 221.5L1051.1 220.1L1054.3 220.1L1056.7 222.5L1058.8 226.7L1061 226.7L1065.5 224.9L1069.9 230.3L1073.2 230.3L1077.2 228.8L1078.4 226.4L1082.5 227.2L1087.2 226.7L1091.4 220.9L1097.7 221.9L1100.5 219.1L1104.3 214.2L1102.8 212.6L1102.8 209.1L1104.5 205.6L1109.8 201.8L1108.3 200.3L1109.3 199.4L1112.2 197.4L1115.6 197.6L1116.4 193.9L1119 191.9L1119 188.5L1123.8 187L1125.9 187.6L1127.5 185.2L1126.5 182.2L1131.3 181.5L1134.1 182.7L1139.6 178.2L1142 179L1145.9 189.5L1148.3 191.9L1151.4 187.9L1154.8 187.3L1157.5 184.5L1160.5 183.6L1162.7 185.8L1166.1 183.8L1170 173.3L1168.3 170.6L1171.3 166.1L1173.6 155.9L1176.6 154.9L1179.1 157.4L1182.5 157.1ZM1044.1 76.2L1047.8 71.2L1046.1 69.3L1048.7 65.4L1048.2 56.4L1044.1 53.8L1037.2 59.2L1037.5 63.5L1036.4 64.5L1036.9 67.9L1040.9 75.6Z"},{a:"dagestan",g:0,d:"M113.6 685.5L115.4 682.5L118.8 682.1L121 680.4L124.3 680.7L126.4 679.1L129.7 681L130.9 676.4L134.3 672.1L140 669.5L139.7 664.9L135.6 664.6L130.5 658.5L131.7 655.3L129.6 654.3L129.6 652.6L132.1 652.6L133.5 651.3L132.5 649.7L134.1 648.2L136.6 649L142.8 646.1L146.8 650.1L149 650.8L149.9 653.4L149.7 656.8L147.6 658.9L147.6 662.1L149.7 664.2L150.9 668L149 675.2L146.7 677.5L146.7 678.9L144.8 680.7L140.4 687.8L141.6 700.2L140.8 705.3L141.2 711.7L136.4 713.8L133.3 712.5L128.7 714L124.3 713.1L121.6 702.7L121.2 698L118 695.8L118 693.2L116.4 689Z"},{a:"irkutskaya",g:0,d:"M848.5 541.8L846.3 538.7L846.3 535.3L843.7 532.7L841.2 533.8L840.6 537L834 539.5L830.9 539.5L827.7 546.2L823.4 546.5L818.7 541.7L818.2 531.8L819.5 510.5L813.6 508.1L812.1 503.1L809.8 500.8L809.8 498.1L811.4 496.6L811.8 492.9L809.6 490.8L806.8 490.8L803.7 489.3L803.7 486.4L804.9 485.2L803.6 483.8L802.4 479.5L800 475L797 472.9L790.4 474.2L790.4 470.3L793.1 469.6L793.1 467L790.3 464.2L787.6 468.2L785.3 467.6L782.6 470.2L780 471.2L778.4 474.8L778.4 478.5L779.8 482.3L778.6 488.4L784.2 494.1L781.8 499.3L784.4 501.8L780.2 505.6L780.2 510.8L778.1 512.1L777.3 515.7L773.8 517.1L774.7 521.8L773.2 523.3L772.6 527.7L773.5 531.7L778.8 535.9L780.2 534.5L783.3 535.7L783.3 539.2L784.4 542.2L782.2 541.9L779.6 546.8L780.3 548.7L783.4 548.7L786 554.8L782.3 559.5L781.3 564.4L778.4 564.4L776 561.9L772.6 561.9L771.3 559.6L768.3 558.2L767.6 556.2L765 555.6L761.5 557.8L760.7 561.7L762.4 565.8L752.5 578.2L750 586.1L752.7 588.9L750 590.8L746.2 588.2L744.3 583.7L741 580.4L738 582L736.6 586.3L731.7 588.1L727.7 587.4L723.5 588.5L723.4 594.4L721.1 596.7L721.1 602.3L723.9 605.1L725.8 609.6L725.8 612.2L722.7 613.8L721.3 617.4L718.5 617.4L716.3 624.3L718.5 627.4L718.6 630.6L717 631.7L717.8 639L716.4 641.4L716.9 644.6L711.1 644.9L711.1 647.4L708.6 647L707.7 649.5L719.8 659.1L723.3 659.1L726.3 661.3L730.8 661.9L734.5 665.5L737 666.7L741.3 666.7L743.1 664.9L746.8 668.6L755.2 660.2L758.4 662.3L757.4 664.6L763.3 668.4L768.2 669.9L775.8 676.3L782.2 675L787.5 680.1L790.7 680.1L790.7 682.9L792.9 686.5L798.5 686.5L799.6 690L804 687.5L807.3 687.5L807.3 681.7L817.3 670.7L819.9 663.8L834.9 647.2L836.1 633L839 623.6L834.7 622.3L830.5 602.8L834.1 597.9L830.6 595.5L827.4 594.5L826.2 589.1L832.4 584.5L835.5 584.5L835.5 580.5L838.5 579.1L842.8 580.6L847.3 579L847.3 575.1L850.4 572.9L852 574.7L857.1 574.7L860.1 572.6L861.9 574.5L868.1 575.7L870.6 573.2L873.3 574.7L877.2 570.7L880.3 570.7L880.3 562.9L883.8 561.1L886.1 556.5L889.8 557.4L891.6 559.2L887.3 563.2L890.8 563.5L893.8 561.9L898.3 563.1L900 559.6L903.2 557.7L903.9 553.8L902.5 552.4L902.5 550L899.3 551.3L893.6 545.6L895.1 541.5L893.4 539.7L894.8 536.3L893.4 534.9L896.8 531.4L900 531.7L901.9 533.5L904.3 533.5L906.8 531.7L907.5 529.5L901.8 523.9L900.2 519.4L897.8 519.2L897.8 516.3L892.9 511.2L889.8 511.2L889.8 514.3L887 517L882.7 516.4L882.7 513.6L880.8 512L880.8 508.4L877 507.9L872.5 505.8L868.3 506.3L864.1 505.6L861.7 508.5L860.6 512.4L857.8 515.2L858.9 519L857.4 523.5L853.7 527.2L853.7 534.2L848.5 537.7Z"}],Yo=28,an=2,Vr=.99,xn=(an*an+Vr*Vr)/(2*Vr),Us=xn-Vr,vL=.5,Ko=new kt,Ra=.9,ki=.56,xL=.37,Fs=-.05,Os=typeof window<"u"&&window.innerWidth<900?1024:2048,$o={dot:22,hover:38,active:50},Vi={dot:5,hover:5,active:64},ML=10,Bs=22,Jo=28;function zs(i){const n=document.createElement("canvas");n.width=128,n.height=128;const r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);i==="dot"?(s.addColorStop(0,"rgba(214, 255, 242, 0.72)"),s.addColorStop(.22,"rgba(88, 211, 168, 0.34)"),s.addColorStop(.56,"rgba(88, 211, 168, 0.08)"),s.addColorStop(1,"rgba(88, 211, 168, 0)"),r.fillStyle=s,r.fillRect(0,0,128,128),r.beginPath(),r.arc(64,64,11,0,Math.PI*2),r.lineWidth=3.5,r.strokeStyle="rgba(116, 226, 188, 0.95)",r.stroke(),r.beginPath(),r.arc(64,64,6.5,0,Math.PI*2),r.fillStyle="#eafff6",r.fill()):i==="hover"?(s.addColorStop(0,"rgba(224, 255, 245, 0.9)"),s.addColorStop(.28,"rgba(143, 233, 201, 0.45)"),s.addColorStop(.62,"rgba(88, 211, 168, 0.1)"),s.addColorStop(1,"rgba(88, 211, 168, 0)"),r.fillStyle=s,r.fillRect(0,0,128,128),r.beginPath(),r.arc(64,64,21,0,Math.PI*2),r.fillStyle="rgba(143, 233, 201, 0.26)",r.fill(),r.beginPath(),r.arc(64,64,22,0,Math.PI*2),r.lineWidth=4.5,r.strokeStyle="#d6fbee",r.stroke(),r.beginPath(),r.arc(64,64,9.5,0,Math.PI*2),r.fillStyle="#f6fffc",r.fill()):(s.addColorStop(0,"rgba(234, 255, 249, 1)"),s.addColorStop(.3,"rgba(143, 233, 201, 0.55)"),s.addColorStop(.66,"rgba(88, 211, 168, 0.14)"),s.addColorStop(1,"rgba(88, 211, 168, 0)"),r.fillStyle=s,r.fillRect(0,0,128,128),r.beginPath(),r.arc(64,64,42,0,Math.PI*2),r.lineWidth=3,r.strokeStyle="rgba(143, 233, 201, 0.45)",r.stroke(),r.beginPath(),r.arc(64,64,29,0,Math.PI*2),r.lineWidth=5.5,r.strokeStyle="#d6fbee",r.stroke(),r.beginPath(),r.arc(64,64,10.5,0,Math.PI*2),r.fillStyle="#ffffff",r.fill());const a=new is(n);return a.colorSpace=Ct,a}function SL(){const t=document.createElement("canvas");t.width=64,t.height=128;const n=t.getContext("2d"),r=n.createImageData(64,128);for(let a=0;a<128;a++){const o=1-a/127,c=Math.pow(o,1.35);for(let l=0;l<64;l++){const d=l/63*2-1,L=Math.pow(Math.max(0,1-Math.abs(d)),1.8),u=Math.pow(Math.max(0,1-Math.abs(d)),7),p=Math.min(1,c*(L*.8+u*.35)),v=(a*64+l)*4;r.data[v]=178+Math.round(u*70),r.data[v+1]=245,r.data[v+2]=224,r.data[v+3]=Math.round(p*255)}}n.putImageData(r,0,0);const s=new is(t);return s.colorSpace=Ct,s}function EL(i,e,t,n,r){const s=e/2,{rc:a}=Yi,o=an/xn,c=Ra*o*s/a;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,e,e),i.fillStyle="#07110d",i.fillRect(0,0,e,e);const l=i.createRadialGradient(s+(e*.4-s)*o,s+(e*.32-s)*o,e*.02*o,s,s,s*o*1.04);l.addColorStop(0,"#275b4a"),l.addColorStop(.4,"#173d30"),l.addColorStop(.78,"#0d201a"),l.addColorStop(1,"#081511"),i.fillStyle=l,i.fillRect(0,0,e,e),i.save(),i.beginPath(),i.arc(s,s,s,0,Math.PI*2),i.clip(),i.strokeStyle="rgba(201, 248, 230, 0.07)",i.lineWidth=Math.max(1,e/1300);for(const L of[.34,.67,.985])i.beginPath(),i.arc(s,s,s*L*o,0,Math.PI*2),i.stroke();for(let L=0;L<12;L++){const u=L*Math.PI/6;i.beginPath(),i.moveTo(s+Math.cos(u)*s*.12*o,s+Math.sin(u)*s*.12*o),i.lineTo(s+Math.cos(u)*s,s+Math.sin(u)*s),i.stroke()}i.restore(),i.save(),i.translate(s,s),i.scale(c,c),i.translate(-650.4,-433.3),i.lineJoin="round",i.lineCap="round",i.save(),i.shadowColor="rgba(0, 0, 0, 0.55)",i.shadowBlur=14/c,i.shadowOffsetY=3/c,i.fillStyle="rgba(9, 26, 20, 0.55)";for(const L of t)i.fill(L.path);i.restore();for(const L of t){const u=L.alias===r,p=L.alias===n&&!u;let v="rgba(126, 232, 190, 0.26)",x="rgba(212, 252, 238, 0.64)",f=2.2;L.group===1?(v="rgba(172, 242, 200, 0.32)",x="rgba(230, 255, 240, 0.72)"):L.group===2?(v="rgba(100, 206, 178, 0.18)",x="rgba(194, 246, 228, 0.52)"):L.group===3&&(v="rgba(150, 192, 182, 0.09)",x="rgba(200, 232, 222, 0.4)"),p&&(v="rgba(143, 233, 201, 0.62)",x="#f0fff9",f=2.8),u&&(v="rgba(172, 248, 218, 0.84)",x="#ffffff",f=3.2),(u||p)&&(i.lineWidth=(u?22:15)/c,i.strokeStyle=u?"rgba(143, 233, 201, 0.34)":"rgba(143, 233, 201, 0.24)",i.stroke(L.path)),i.fillStyle=v,i.fill(L.path),i.lineWidth=f/c,i.strokeStyle=x,i.stroke(L.path)}i.restore(),i.save(),i.beginPath(),i.arc(s,s,s,0,Math.PI*2),i.clip();const d=i.createRadialGradient(s+(e*.42-s)*o,s+(e*.28-s)*o,e*.02*o,s+(e*.44-s)*o,s+(e*.4-s)*o,e*.74*o);d.addColorStop(0,"rgba(220, 255, 244, 0.12)"),d.addColorStop(.28,"rgba(164, 242, 215, 0.04)"),d.addColorStop(.58,"rgba(0, 0, 0, 0)"),d.addColorStop(.84,"rgba(2, 10, 8, 0.34)"),d.addColorStop(1,"rgba(2, 8, 6, 0.7)"),i.fillStyle=d,i.fillRect(0,0,e,e),i.restore()}function yL(i){const n=[],r=[],s=[];for(let o=0;o<=72;o++){const c=o/72*Math.PI,l=i*Math.sin(c),d=i*Math.cos(c);for(let L=0;L<144;L++){const u=L/144*Math.PI*2,p=l*Math.cos(u),v=l*Math.sin(u);n.push(p,d,v),r.push(.5+p/(2*i),.5-v/(2*i))}}for(let o=0;o<72;o++){const c=o*144,l=(o+1)*144;for(let d=0;d<144;d++){const L=(d+1)%144,u=c+d,p=c+L,v=l+d,x=l+L;s.push(u,v,x,u,x,p)}}const a=new hn;return a.setAttribute("position",new zt(n,3)),a.setAttribute("uv",new zt(r,2)),a.setIndex(s),a}function TL(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=512/2,r=t.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,"rgba(88, 211, 168, 0)"),r.addColorStop(.62,"rgba(88, 211, 168, 0)"),r.addColorStop(.8,"rgba(88, 211, 168, 0.12)"),r.addColorStop(.9,"rgba(143, 233, 201, 0.34)"),r.addColorStop(.96,"rgba(88, 211, 168, 0.1)"),r.addColorStop(1,"rgba(88, 211, 168, 0)"),t.fillStyle=r,t.fillRect(0,0,512,512);const s=new is(e);return s.colorSpace=Ct,s}function AL({selectedId:i,onSelect:e,stageRef:t,reduce:n}){const r=Vn.useRef(null),s=Vn.useRef(null),a=Vn.useRef({selectedId:i,reduce:n,onSelect:e}),o=Vn.useRef(null),[c,l]=Vn.useState(!1);return Vn.useEffect(()=>{var d;a.current.selectedId=i,a.current.reduce=n,a.current.onSelect=e,(d=o.current)==null||d.refresh()},[i,n,e]),Vn.useEffect(()=>{const d=r.current,L=t.current;if(!d||!L)return;let u;try{u=new gL({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{l(!0);return}if(!u.getContext()){l(!0);return}u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.setClearColor(0,0);const p=u.domElement;p.setAttribute("aria-hidden","true"),p.style.position="absolute",p.style.inset="0",p.style.width="100%",p.style.height="100%",p.style.display="block",p.style.touchAction="manipulation",d.insertBefore(p,d.firstChild);const v=new tu,x=new Jt(Yo,1,.1,120),f=new Xi;f.rotation.order="YXZ",f.rotation.set(ki,0,0),v.add(f);const h=document.createElement("canvas");h.width=Os,h.height=Os;const E=h.getContext("2d");if(!E){u.dispose(),p.parentElement===d&&d.removeChild(p),l(!0);return}const R=new is(h);R.colorSpace=Ct,R.anisotropy=Math.min(8,u.capabilities.getMaxAnisotropy()),R.wrapS=Qt,R.wrapT=Qt;const y=_L.map(re=>({alias:re.a,group:re.g,path:new Path2D(re.d)})),C=(re,Re)=>{EL(E,Os,y,re,Re),R.needsUpdate=!0};C(null,null);const b=yL(xn),m=new Zi({map:R,side:Vt}),S={value:new ot};m.onBeforeCompile=re=>{Object.assign(re.uniforms,{uDomeMatrix:S}),re.vertexShader=re.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDomeMatrix;
varying float vRootY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRootY = (uDomeMatrix * vec4(position, 1.0)).y;`),re.fragmentShader=re.fragmentShader.replace("void main() {",`varying float vRootY;
        void main() {
          // Only the part of the sphere above the base plane is visible.
          if (vRootY < 0.0) discard;`)};const z=new en(b,m);z.position.set(0,-Us,0),f.add(z);const I=TL(),U=new yi(an*2.24,an*2.24),G=new Zi({map:I,transparent:!0,opacity:.9,blending:$i,depthWrite:!1,side:Vt}),Z=new en(U,G);Z.rotation.x=-Math.PI/2,Z.position.y=-.004,f.add(Z);const P=new ka(an*1.001,an*1.014,192),W=new Zi({color:12450022,transparent:!0,opacity:.5,blending:$i,depthWrite:!1,side:Vt}),K=new en(P,W);K.rotation.x=-Math.PI/2,K.position.y=.004,f.add(K);const H={dot:zs("dot"),hover:zs("hover"),active:zs("active")},ne=SL(),V=new yi(1,1).translate(0,.5,0),Q=new Zi({map:ne,transparent:!0,opacity:0,blending:$i,depthTest:!1,depthWrite:!1,side:Vt}),j=as.map(re=>{const Re=(re.mapX-Yi.cx)/Yi.rc,g=(re.mapY-Yi.cy)/Yi.rc,T=Re*Ra*an,D=g*Ra*an,N=Math.sqrt(Math.max(0,xn*xn-T*T-D*D)),O=new F(T,N-Us,D),se=new F(T,N,D).normalize(),_e=new bl({map:H.dot,transparent:!0,depthTest:!1,depthWrite:!1}),ae=new cu(_e);ae.position.copy(O),ae.renderOrder=10,f.add(ae);const pe=Q.clone(),Me=new en(V,pe);return Me.matrixAutoUpdate=!1,Me.frustumCulled=!1,Me.visible=!1,Me.renderOrder=9,f.add(Me),{city:re,sprite:ae,mat:_e,beam:Me,beamMat:pe,anchor:O,normal:se,anchorAim:O.clone(),kind:"dot",lift:Vi.dot,sx:0,sy:0,ax:0,ay:0}});Q.dispose();let xe=0,we=0,q=8,me=3,ve=1,Te=null,ce=null,Ne,lt,Ce=null,$e=null,qe=!1,Ge=!1,ct=0,it=0,ut="mouse",tt=Bs,Dt=1,Lt=0,pt=!0,yt=!0;const Be={yaw:0,pitch:0,roll:0,x:0,y:0},w={yaw:0,pitch:0,roll:0,x:0,y:0},Tt=new F(0,-Us,0),rt=new F(0,Fs,0),De={active:!1,pointerHit:!1,targetAngle:0,currentAngle:0,target:new kt,current:new kt},he=new En(ki,0,0,"YXZ"),at=new kt,Ae=new kt,Pe=new F(0,0,0),M=new F,_=new Su,B=new ke,ee=new ns(new F,xn),J=new F,le=new F,ue=new F,X=new F,Y=new F,de=new F,A=new F,$=new F,k=new F,fe=new kt,ie=new kt,oe=new F,ye=new F,ze=new F,te=new F,be=new F,Ue=new F,Le=new F,Je=new F,ft=new ot,tn=re=>{const Re=a.current.reduce;if(he.set(ki+w.pitch,w.yaw,w.roll),at.setFromEuler(he),Pe.set(w.x,w.y,0),Ae.copy(at).invert(),M.copy(Tt).applyQuaternion(at).add(Pe),De.active=!1,De.pointerHit=!1,Re)De.target.identity();else if(De.target.identity(),qe&&!Ge&&ut!=="touch"&&xe>0&&we>0&&(B.set(ct/xe*2-1,-(it/we)*2+1),_.setFromCamera(B,x),ee.center.copy(M),ee.radius=xn,_.ray.intersectSphere(ee,J)&&(le.copy(J).sub(Pe).applyQuaternion(Ae),le.y>=0))){De.pointerHit=!0,ue.copy(rt).sub(x.position).normalize();const D=Y.copy(M).sub(x.position).dot(ue);X.copy(x.position).addScaledVector(ue,D),de.copy(X).sub(M);const N=Math.sqrt(Math.max(0,xn*xn-de.lengthSq()));A.copy(X).addScaledVector(ue,-N),$.copy(J).sub(M).normalize(),k.copy(A).sub(M).normalize(),fe.setFromUnitVectors($,k),De.target.copy(Ko).slerp(fe,vL),De.active=!0}if(Re)De.current.identity();else{const D=1-Math.exp(-re*7);De.current.slerp(De.target,D),!De.active&&De.current.angleTo(Ko)<1e-4&&De.current.identity()}De.targetAngle=2*Math.acos(Math.min(1,Math.abs(De.target.w))),De.currentAngle=2*Math.acos(Math.min(1,Math.abs(De.current.w))),ie.copy(Ae).multiply(De.current).multiply(at),z.quaternion.copy(ie),ye.copy(x.position).sub(Pe).applyQuaternion(Ae);const g=Re?1:1-Math.exp(-re*12);let T=!1;for(const D of j){D.anchorAim.copy(D.anchor).sub(Tt).applyQuaternion(ie).add(Tt),oe.copy(D.normal).applyQuaternion(ie);const N=D.anchorAim.y>=0,O=Vi[D.kind];Re?D.lift=O:(D.lift+=(O-D.lift)*g,Math.abs(O-D.lift)>.05&&(T=!0));const se=D.lift*ve,_e=Math.min(1,Math.max(0,(D.lift-Vi.dot)/(Vi.active-Vi.dot)));D.sprite.position.copy(D.anchorAim).addScaledVector(oe,se),D.sprite.visible=N;const ae=_e;if(D.beam.visible=N&&ae>.02,D.beam.visible){be.copy(oe),Ue.copy(ye).sub(D.anchorAim),te.crossVectors(be,Ue),te.lengthSq()<1e-10&&te.set(1,0,0),te.normalize(),Ue.crossVectors(te,be).normalize();const pe=ML*ve*(.62+.38*ae);Le.copy(te).multiplyScalar(pe),Je.copy(be).multiplyScalar(Math.max(1e-4,se)),ft.makeBasis(Le,Je,Ue),ze.copy(D.anchorAim).addScaledVector(oe,.004),ft.setPosition(ze),D.beam.matrix.copy(ft),D.beamMat.opacity=.94*Math.min(1,ae*1.3),D.beam.renderOrder=D.kind==="active"?29:D.kind==="hover"?19:9}}T&&(pt=!0)},Qn=re=>{const Re=re.city.id===lt?"active":re.city.id===Te?"hover":"dot";Re!==re.kind&&(re.kind=Re,re.mat.map=H[Re],re.mat.needsUpdate=!0,re.sprite.renderOrder=Re==="active"?30:Re==="hover"?20:10);const g=$o[Re]*(Re==="active"?Dt:1);re.sprite.scale.set(g*ve,g*ve,1)},Ai=()=>{var g,T;let re=!1;const Re=a.current.selectedId;if(Re!==lt&&(lt=Re,$e=Re?((g=as.find(D=>D.id===Re))==null?void 0:g.region)??null:null,re=!0),Te!==Ne&&(Ne=Te,Ce=Te?((T=as.find(D=>D.id===Te))==null?void 0:T.region)??null:null,re=!0),re){for(const D of j)Qn(D);C(Ce,$e),pt=!0}},yn=new F,jn=()=>{f.updateMatrixWorld(!0);for(const re of j)yn.copy(re.sprite.position).applyMatrix4(f.matrixWorld).project(x),re.sx=(yn.x*.5+.5)*xe,re.sy=(-yn.y*.5+.5)*we,yn.copy(re.anchorAim).applyMatrix4(f.matrixWorld).project(x),re.ax=(yn.x*.5+.5)*xe,re.ay=(-yn.y*.5+.5)*we},Ri=(re,Re,g)=>{let T=g*g,D=null;for(const N of j){if(!N.sprite.visible)continue;const O=N.sx-re,se=N.sy-Re,_e=O*O+se*se;_e<T&&(T=_e,D=N)}return D},nn=()=>{jn();let re=null;qe&&!Ge&&ut!=="touch"&&xe>0&&we>0&&(re=Ri(ct,it,tt));const Re=re?re.city.id:null;Re!==Te?(Te=Re,ce=re,pt=!0):re!==ce&&(ce=re)},wi=()=>{const re=s.current;if(re)if(ce&&ce.sprite.visible&&qe&&!Ge){re.textContent!==ce.city.name&&(re.textContent=ce.city.name),re.style.opacity="1";const Re=ce.kind==="active"?34:ce.kind==="hover"?30:22;re.style.transform=`translate3d(${ce.sx.toFixed(1)}px, ${ce.sy.toFixed(1)}px, 0) translate(-50%, calc(-100% - ${Re}px))`}else re.style.opacity!=="0"&&(re.style.opacity="0")},Ci=()=>{const re=d.clientWidth,Re=d.clientHeight;if(!re||!Re)return;xe=re,we=Re,u.setSize(re,Re,!1),x.aspect=re/Re;const g=Math.tan(ds.degToRad(Yo/2)),T=re/Re,D=T<1?.94:T<1.6?.8:.72,N=an*2*1.1/(D*2*g*T),O=3.55/(.9*2*g);q=Math.max(N,O),me=Fs+q*Math.tan(xL),x.position.set(0,me,q),x.lookAt(0,Fs,0),x.updateProjectionMatrix(),x.updateMatrixWorld(),ve=2*q*g/Re;for(const se of j)Qn(se);pt=!0},Pi=re=>{const Re=d.getBoundingClientRect();ct=re.clientX-Re.left,it=re.clientY-Re.top,ut=re.pointerType||"mouse",tt=ut==="touch"?Jo:Bs;const g=re.target instanceof Element&&!!re.target.closest("[data-dome-ui]");if(Ge=g,qe=!g&&ct>=0&&it>=0&&ct<=Re.width&&it<=Re.height,a.current.reduce||ut==="touch"||g){Be.yaw=0,Be.pitch=0,Be.roll=0,Be.x=0,Be.y=0;return}if(qe){const T=L.getBoundingClientRect();if(T.width>0&&T.height>0){const D=ds.clamp((re.clientX-T.left)/T.width*2-1,-1,1),N=ds.clamp((re.clientY-T.top)/T.height*2-1,-1,1);Be.yaw=-D*.1,Be.pitch=-N*.048,Be.roll=D*.0375,Be.x=D*.158,Be.y=N*.096}}},zn=re=>{ut=re.pointerType||"mouse",tt=ut==="touch"?Jo:Bs},Gn=()=>{qe=!1,Ge=!1,Be.yaw=0,Be.pitch=0,Be.roll=0,Be.x=0,Be.y=0},Di=re=>{if(re.target instanceof Element&&re.target.closest("[data-dome-ui]"))return;const Re=d.getBoundingClientRect(),g=re.clientX-Re.left,T=re.clientY-Re.top;if(g<0||T<0||g>Re.width||T>Re.height)return;let D;ut==="touch"?(jn(),D=Ri(g,T,tt)):(ct=g,it=T,nn(),D=ce),D?a.current.onSelect(D.city.id):a.current.selectedId&&a.current.onSelect(null)},Tn=re=>{re.preventDefault(),l(!0)};o.current={refresh:()=>{a.current.reduce&&(Be.yaw=0,Be.pitch=0,Be.roll=0,Be.x=0,Be.y=0,w.yaw=0,w.pitch=0,w.roll=0,w.x=0,w.y=0,De.current.identity(),De.target.identity(),De.active=!1,De.pointerHit=!1,De.targetAngle=0,De.currentAngle=0,f.quaternion.setFromEuler(new En(ki,0,0,"YXZ")),f.position.set(0,0,0));for(const re of j)Qn(re);pt=!0}};const or=new ResizeObserver(()=>Ci());or.observe(d);const Ii=new IntersectionObserver(re=>{var Re;yt=((Re=re[0])==null?void 0:Re.isIntersecting)??!0,yt&&(pt=!0)},{threshold:.02});Ii.observe(d),L.addEventListener("pointermove",Pi),L.addEventListener("pointerdown",zn),L.addEventListener("pointerleave",Gn),L.addEventListener("pointercancel",Gn),L.addEventListener("click",Di),p.addEventListener("webglcontextlost",Tn),Ci();let ei=0,lr=performance.now();const cr=re=>{ei=requestAnimationFrame(cr);const Re=Math.min(.05,Math.max(0,(re-lr)/1e3));if(lr=re,!yt||!xe||!we)return;const g=a.current;if(g.reduce)Be.yaw=0,Be.pitch=0,Be.roll=0,Be.x=0,Be.y=0,w.yaw=0,w.pitch=0,w.roll=0,w.x=0,w.y=0;else{const T=1-Math.exp(-Re*6.5);w.yaw+=(Be.yaw-w.yaw)*T,w.pitch+=(Be.pitch-w.pitch)*T,w.roll+=(Be.roll-w.roll)*T,w.x+=(Be.x-w.x)*T,w.y+=(Be.y-w.y)*T}f.quaternion.setFromEuler(he.set(ki+w.pitch,w.yaw,w.roll)),f.position.set(w.x,w.y,0),f.updateMatrixWorld(!0),nn(),Ai(),tn(Re),f.quaternion.copy(at),f.position.copy(Pe),f.updateMatrixWorld(!0),S.value.copy(z.matrix),g.reduce?Dt=1:(Lt+=Re,Dt=1+.05*Math.sin(Lt*2.6));for(const T of j)if(T.kind==="active"){const D=$o.active*Dt*ve;T.sprite.scale.set(D,D,1)}jn(),wi(),(!g.reduce||pt)&&(u.render(v,x),pt=!1)};return ei=requestAnimationFrame(cr),()=>{cancelAnimationFrame(ei),or.disconnect(),Ii.disconnect(),L.removeEventListener("pointermove",Pi),L.removeEventListener("pointerdown",zn),L.removeEventListener("pointerleave",Gn),L.removeEventListener("pointercancel",Gn),L.removeEventListener("click",Di),p.removeEventListener("webglcontextlost",Tn),o.current=null,b.dispose(),m.dispose(),R.dispose(),U.dispose(),G.dispose(),I.dispose(),P.dispose(),W.dispose(),V.dispose(),ne.dispose();for(const re of j)re.mat.dispose(),re.beamMat.dispose();for(const re of Object.values(H))re.dispose();u.dispose(),u.forceContextLoss(),p.parentElement===d&&d.removeChild(p)}},[t]),ti.jsxs("div",{ref:r,className:"absolute inset-0","aria-hidden":"true",children:[c?ti.jsx("div",{className:"flex h-full items-center justify-center px-6",children:ti.jsxs("div",{className:"max-w-xs text-center",children:[ti.jsx("div",{className:"dome-fallback mx-auto h-36 w-36"}),ti.jsx("p",{className:"mt-5 text-sm leading-relaxed text-bone/50",children:"3D-карта недоступна на этом устройстве. Выберите город в списке — покажем офис и его команду."})]})}):null,ti.jsx("div",{ref:s,className:"dome-tooltip pointer-events-none absolute left-0 top-0 z-10 opacity-0"})]})}export{AL as default};
